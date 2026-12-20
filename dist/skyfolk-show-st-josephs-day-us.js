// Skyfolk 0.3.2, show file "st-josephs-day-us": built from src/seasons/st-josephs-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "st-josephs-day-us";
export const helpers = ["diary","doors","props","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, TURN, WILD, boxesOf, breath, cardSpots, castPass, cell, defineSeason, diaryMark, diaryOf, doorStop, evening, fadeFrame, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, groupPass, lazyArt, legDir, legOnCard, line, lineAt, mirror, nod, onActor, onCardEl, onLeg, out, ownCard, paint, pen, pickCard, propLeg, propLive, propSet, px, rise, route, routeStepIn, routeStepOut, routeToCard, routeVia, safe, setFrame, shadesAt, shadesOn, snowTop, spotFrame, stamp, steadyGlowHtml, stretchLeg, throughDoor, tint, walkOff, walkRoute, wearFrame } = K;
{ // the show's own code
// st-josephs-day-us: St. Joseph's Day in Louisiana, 19 March (a three-tier St. Joseph altar on one card all day; before dawn its candles are lit and lucky fava beans go into little bags; from dawn visitors file past the altar, each leaves with a bean, one tucks it into a wallet; in the afternoon a meatless meal at a long table; at dusk bread from the altar is boxed and carried to a neighbour's door; in the evening the last visitor before the thinner altar)
//
// The altar stands still on its card in every scene: three tiers in white
// cloth, palms and white flowers round a small statue of Saint Joseph on
// top, shaped breads (crosses, hearts, wreaths, a fish, a hammer, a
// sandal), a lamb cake and an open-book cake, fig cookies and pignolati,
// lemons, oranges, grapes, peppers and artichokes, four candles with a
// steady glow. Nothing on it is meat. A basket of little paper bags, a
// dried fava bean in each, stands beside it.
//
// The story (plan() decides from the time of day and what the date has
// seen; the unit tests pin it):
//   the small hours "bags": the host lights the four candles (once a date),
//     then drops beans into the bags the child hands her; both look.
//   dawn and morning "visit" (with PAGEANT, "knock" first): four children (Joseph with his
//     stick, Mary, two angels) knock at a door, the neighbour shakes their
//     head; the same at a second door; at the third, on the altar's card,
//     they are waved in and handed bread first. Once the date has seen it,
//     the visit: visitors look up at the altar, the host gives each a bean
//     on the way out, the last tucks it into a wallet.
//   afternoon "visit" and "meal" in turn: the long table on another card,
//     the visitors sit down, the host brings a bowl of pasta, the child bread.
//   dusk "share", then "visit": the host lifts three breads off the altar
//     into a box the child holds; both carry it (and the last bags) to a
//     neighbour's door and set it on the step.
//   the evening "last": the thinner altar, one last visitor (later a parent
//     and child) gets a bean; the host and the child nod at the door.
// Weather: the shared looks outdoors (umbrellas, snow, shades, breath, the
// hurry, one slip on ice for the second visitor on the way in); at the
// altar and the table the indoor look. Storms: two visitors (one angel), the
// box carried one card; the exceptional: no walk with the box.

// ---- the reader's choices (one constant each)
const PAGEANT = false; // true: the knocking at dawn and in the morning (the about file then gives dawn and morning as ["knock", "visit"], with a knock scene)
const STAFF = true; // false: Joseph's player carries no stick
const TOP = "statue"; // the altar's top tier: "statue", "picture" (a small framed picture) or "palms" (greenery only)

// ---- art
const SJ_PAL = {
  ...PAL,
  C: "#f6f4ee", c: "#d5dae2", Q: "#c8873a", q: "#e8b866", Z: "#f2d23c", O: "#e8902c", P: "#3f8a4a", p: "#2c6336", // cloth and its shade; bread and its crust light; lemon, orange; palm and dark leaf
  A: "#7d9a5a", V: "#c8402c", M: "#6b4a8a", F: "#7a5230", f: "#a47848", W: "#f1ead8", E: "#ffcf5a", // artichoke, pepper, grape; the bean; candle wax, flame
  T: "#b08a5a", t: "#8a6a40", S: "#9db89a", G: "#e2b84a", 5: "#efe2c0", // Joseph's robe and its shade; Mary's dress; wing gold; the shawl
  1: "#a9a9ad", 2: "#4f7d5a", 3: "#4a6a9a", 4: "#4a4a52", 6: "#3f4a5a", 7: "#f0d890", 8: "#2f7f7a", 9: "#9aa3ab", 0: "#8a3a4a", L: "#c8a03a", // grey hair, the host's dress, jeans, leggings, trousers, pasta, coats, cans
  U: "#e8e0cc", X: "#2b2430", B: "#c49a62", K: "#9a6c3e", // a door's frame, an open doorway; paper and cardboard
  h: "#4f7a52", i: "#3c5e3f", j: "#8a5a32", m: "#6a4424", x: "#5f6f7f", z: "#4a5764", // the three doors and their seams
};
const sheet = (top, legs, list) => list.map(([arms, leg]) => [...fr(top, arms), ...legs[leg]]);

// The host, 12 × 18, facing right: grey hair in a bun, a green dress, a
// white apron. Frames: walk 0-3, jump 4, slip 5, stand 6, reach 7 (a loaf
// lifted), give 8 (the arm out, palm up), hold 9 (both hands forward: a box,
// a bowl), wave 10, light 11 (a lit taper raised to a candle).
const HOST_TOP = [
  ".11.........", ".111.1111...", "..1111111...", "..111sssss..", "...1ssskss..", "....sssss...", ".....ss.....",
  "...222222...", "..2222nnn2..", "..2222nnn2..", "..2222nnn2..", "..s222nnns..", "...22nnnnn..", "...22nnnnn..", "..222nnnnn..",
];
const HOST_LEGS = {
  w0: ["..22222222..", "...s....s...", "..kk....kk.."], w1: ["...2222222..", ".....ss.....", ".....kk....."],
  w2: ["..22222222..", "....s...s...", "...kk...kk.."], w3: ["...2222222..", "......s.....", "......kk...."],
  jump: ["..22222222..", "..s......s..", ".kk......kk."], slip: [".222222222..", ".s.......s..", "kk.......kk."],
  stand: ["...2222222..", "....s..s....", "....kk.kk..."],
};
const H_ARMS = {
  swing: { 11: "...222nnnss." }, jump: { 7: ".s.222222.s.", 11: "...222nnn..." }, slip: { 10: "s.2222nnn2.s", 11: "...222nnn..." },
  reach: { 5: "....sssss.s.", 6: ".....ss..s..", 7: "...222222s..", 11: "..s222nnn..." },
  give: { 9: "..2222nnn2ss", 11: "..s222nnn..." },
  hold: { 10: "..2222nnn2s.", 11: "...222nnnss." },
  wave: { 2: "..1111111.s.", 3: "..111sssss.s", 4: "...1ssskss.s", 5: "....sssss.s.", 6: ".....ss..s..", 7: "...222222s..", 11: "..s222nnn..." },
  light: { 3: "..111sssss.E", 4: "...1ssskss.W", 5: "....sssss.s.", 6: ".....ss..s..", 7: "...222222s..", 11: "..s222nnn..." },
};
const HF = { stand: 6, reach: 7, give: 8, hold: 9, wave: 10, light: 11 };
const HOST = sheet(HOST_TOP, HOST_LEGS, [
  [{}, "w0"], [H_ARMS.swing, "w1"], [{}, "w2"], [H_ARMS.swing, "w3"], [H_ARMS.jump, "jump"], [H_ARMS.slip, "slip"], [{}, "stand"],
  [H_ARMS.reach, "stand"], [H_ARMS.give, "stand"], [H_ARMS.hold, "stand"], [H_ARMS.wave, "stand"], [H_ARMS.light, "stand"],
]);

// A grown-up visitor, 12 × 18 (H hair, J jacket, R trousers), and a child,
// 10 × 14 (the same letters: the host's child, a visiting child). Frames
// of both: walk 0-3, jump 4, slip 5, stand 6, look 7 (head up to the
// altar), take 8 (palm out), tuck 9 (a wallet at the hip, the bean going
// in), eat 10, reach 11 (an arm up: a knock), hold 12 (both hands forward).
const VIS_TOP = [
  "....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssskss..", "...HHssss...", ".....ss.....", "...JJJJJJ...",
  "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...RRRRRR...",
];
const VIS_LEGS = {
  w0: ["...RR..RR...", "..RR....RR..", "..RR....RR..", ".RR......RR.", ".kk......kkk"], w1: ["....RRRR....", "....RRR.....", "....RR......", "....RR......", "....kkk....."],
  w2: ["...RR..RR...", "...RR...RR..", "..RR.....RR.", "..RR.....RR.", "..kk.....kkk"], w3: ["....RRRR....", ".....RR.....", ".....RR.....", ".....RR.....", ".....kkk...."],
  jump: ["..RR...RR...", ".RR.....RR..", ".kk......kk.", "............", "............"], slip: [".RR......RR.", "RR........RR", "kk........kk", "............", "............"],
  stand: ["...RR..RR...", "...RR..RR...", "...RR..RR...", "...RR..RR...", "...kkk.kkk.."],
};
const V_ARMS = {
  swing: { 10: "..JJJJJJJJs." }, jump: { 6: ".s.JJJJJJ.s.", 10: "..JJJJJJJJ.." }, slip: { 9: "sJJJJJJJJJJs", 10: "..JJJJJJJJ.." },
  look: { 2: "...HHsskss..", 3: "...Hssssss.." }, take: { 9: "..JJJJJJJJss", 10: "..sJJJJJJ..." }, tuck: { 10: "..sJJJJJJkk." },
  eat: { 4: "...HHssss.s.", 5: ".....ss..s..", 6: "...JJJJJJs..", 10: "..sJJJJJJ..." },
  reach: { 1: "...HHHHHH.s.", 2: "...HHsssss.s", 3: "...Hssskss.s", 4: "...HHssss.s.", 5: ".....ss..s..", 6: "...JJJJJJs..", 10: "..sJJJJJJ..." },
  hold: { 10: "..JJJJJJJsss" },
};
const KID_TOP = ["...HHH....", "..HHHHH...", "..HHssss..", "..Hsssks..", "...ssss...", "...JJJJ...", "..JJJJJJ..", "..JJJJJJ..", "..sJJJJs..", "...RRRR..."];
const KID_LEGS = {
  w0: ["...R..R...", "..R....R..", ".R......R.", ".kk.....kk"], w1: ["....RR....", "....RR....", "....R.....", "....kk...."],
  w2: ["...R..R...", "...R...R..", "..R.....R.", "..kk....kk"], w3: ["....RR....", ".....R....", ".....R....", ".....kk..."],
  jump: ["..R....R..", ".R......R.", ".kk....kk.", ".........."], slip: [".R......R.", "R........R", "k........k", ".........."],
  stand: ["...R..R...", "...R..R...", "...R..R...", "...kk.kk.."],
};
const K_ARMS = {
  swing: { 8: "...JJJJss." }, jump: { 5: ".s.JJJJ.s.", 8: "...JJJJ..." }, slip: { 7: "s.JJJJJJ.s", 8: "...JJJJ..." },
  look: { 2: "..HHssks..", 3: "..Hsssss.." }, take: { 7: "..JJJJJJss", 8: "..sJJJJ..." }, tuck: { 8: "..sJJJJkk." },
  eat: { 4: "...ssss.s.", 5: "...JJJJs..", 8: "..sJJJJ..." },
  reach: { 2: "..HHssss.s", 3: "..Hsssks.s", 4: "...ssss.s.", 5: "...JJJJs..", 8: "..sJJJJ..." },
  hold: { 8: "...JJJJsss" },
};
const VF = { stand: 6, look: 7, take: 8, tuck: 9, eat: 10, reach: 11, hold: 12 };
const ORDER = [[{}, "w0"], ["swing", "w1"], [{}, "w2"], ["swing", "w3"], ["jump", "jump"], ["slip", "slip"], [{}, "stand"], ...["look", "take", "tuck", "eat", "reach", "hold"].map((k) => [k, "stand"])];
const VISITOR = sheet(VIS_TOP, VIS_LEGS, ORDER.map(([a, l]) => [typeof a === "string" ? V_ARMS[a] : a, l]));
const KID = sheet(KID_TOP, KID_LEGS, ORDER.map(([a, l]) => [typeof a === "string" ? K_ARMS[a] : a, l]));
const VISITORS = { visitor0: { H: "k", J: "8", R: "4" }, visitor1: { H: "1", J: "0", R: "6" }, visitor2: { H: "l", J: "L", R: "3" } };
const KIDS = { kid: { H: "a", J: "y", R: "6" }, visitorKid: { H: "b", J: "r", R: "3" } };

// The players, children in home-made costume with sneakers showing.
// Joseph and Mary, 10 × 17: a tan robe to the shin with a rope belt, jeans
// and sneakers, a plain stick taller than his head in the far hand (rows 0
// and 1 are its top); a sage dress and a cream shawl over the hair. The
// angels, 9 × 13: a white gown to the shin, flat gold card wings on the
// back. Frames: walk 0-3, jump 4, slip 5, stand 6; Joseph and Mary knock 7
// (Joseph's fist up; Mary stands), turn 8 (head down, half turned away),
// eat 9; the angels eat 7, turn 8.
const JOSEPH_TOP = [
  ".........b", ".........b", "...aaa...b", "..aaaaa..b", "..aassss.b", "..asssks.b", "...ssss..b",
  "..TTTTTT.b", ".TTTTTTTTb", ".TTTTTTTsb", ".TllllllTb", ".TTTTTTT.b", ".tTTTTTt.b", ".tTTTTTt.b",
];
const MARY_TOP = [
  "..........", "..........", "...5555...", "..555555..", "..55ssss..", "..5sssks..", "..55sss...",
  "..55SSSS..", "..5SSSSSS.", "..5SSSSSS.", "..SSSSSSs.", "..SSSSSSS.", ".SSSSSSSS.", ".SSSSSSSS.",
];
const P_LEGS = (c) => ({
  w0: [`..${c}....${c}..`, `.${c}......${c}.`, ".vv.....vv"], w1: [`....${c}${c}....`, `....${c}.....`, "....vv...."],
  w2: [`...${c}...${c}..`, `..${c}.....${c}.`, "..vv....vv"], w3: [`....${c}${c}....`, `.....${c}....`, ".....vv..."],
  jump: [`..${c}....${c}..`, ".vv....vv.", ".........."], slip: [`.${c}......${c}.`, `${c}........${c}`, "v........v"],
  stand: [`...${c}..${c}...`, `...${c}..${c}...`, "...vv.vv.."],
});
const PF = { stand: 6, knock: 7, turn: 8, eat: 9 };
const J_ARMS = {
  knock: { 6: "...ssss.sb", 7: "..TTTTTTTb" },
  turn: { 2: ".........b", 3: "...aaa...b", 4: "..aaaaa..b", 5: "..aaasss.b", 6: "...asss..b" },
  eat: { 6: "...sssss.b", 7: "..TTTTTs.b" },
};
const M_ARMS = { turn: { 2: "..........", 3: "...5555...", 4: "..555555..", 5: "..555sss..", 6: "..55sss..." }, eat: { 6: "..55sssss.", 10: "..SSSSSSS." } };
const PLAYER_ORDER = (arms) => [[{}, "w0"], [{}, "w1"], [{}, "w2"], [{}, "w3"], [{}, "jump"], [{}, "slip"], [{}, "stand"], [arms.knock || {}, "stand"], [arms.turn, "stand"], [arms.eat, "stand"]];
const unstaff = (frames) => frames.map((f) => f.map((r) => r.slice(0, 9) + (r[9] === "b" ? "." : r[9])));
const JOSEPH0 = sheet(JOSEPH_TOP, P_LEGS("3"), PLAYER_ORDER(J_ARMS));
const JOSEPH = STAFF ? JOSEPH0 : unstaff(JOSEPH0);
const MARY = sheet(MARY_TOP, P_LEGS("4"), PLAYER_ORDER(M_ARMS));
const ANGEL_TOP = ["...aaa...", "..aaaaa..", "..aassss.", "..asssks.", "...sss...", "GGnnnnn..", "GGnnnnnn.", "GGnnnnns.", "GGnnnnn..", "..nnnnn..", ".nnnnnnn."];
const ANGEL_LEGS = {
  w0: ["..s...s..", ".vv...vv."], w1: ["....s....", "....vv..."], w2: ["...s..s..", "..vv..vv."], w3: ["....s....", ".....vv.."],
  jump: ["..vv.vv..", "........."], slip: [".s.....s.", "vv.....vv"], stand: ["...s.s...", "..vv.vv.."],
};
const AF = { stand: 6, eat: 7, turn: 8 };
const ANGEL = sheet(ANGEL_TOP, ANGEL_LEGS, [
  [{}, "w0"], [{}, "w1"], [{}, "w2"], [{}, "w3"], [{}, "jump"], [{}, "slip"], [{}, "stand"],
  [{ 4: "...sss.s.", 7: "GGnnnnn.." }, "stand"], [{ 1: "...aaa...", 2: "..aaaaa..", 3: "..aaass..", 4: "...ss...." }, "stand"],
]);

// The altar, 46 × 38: three stepped tiers (46, 34 and 22 wide) in white
// cloth; on top Saint Joseph's statue (5 × 9: brown robe, a white lily, no
// face but skin and beard) between two palm fans and white flowers; on the
// second tier a wreath, a heart and a cross of bread, a lamb cake on a
// plate, two candles; on the third a fish, a hammer and a sandal of bread,
// an open-book cake, fig cookies, pignolati; along the front edge lemons,
// oranges, grapes, peppers and artichokes, two candles. Frames: 0 full, the
// candles unlit; 1 lit; 2 thinned (about half the bread and fruit given
// away), lit.
const CANDLES = [[8, 17], [37, 17], [2, 23], [43, 23]]; // each flame (art px)
const PALM = [ // a palm: arching fronds on a thin stem, white flowers at its foot
  "..PP.PP..", ".PPPPPPP.", "PP.PpP.PP", "P..ppp..P", "..P.p.P..", "....p....", "....p....", "....p....", "....p....", "....p....", "....p....", "...npn...", "..nnpnn..",
];
const ITEMS = {
  wreath: [".QQQ.", "Qq.QQ", "QQ.qQ", ".QQQ."], heart: ["QQ.QQ", "QqQQQ", ".QQQ.", "..Q.."], cross: [".Q.", "QqQ", ".Q.", ".Q."],
  lamb: [".nn.nn", "nnnnnn", "nnnnn.", "cccccc"], fish: [".QQQQ.Q", "QQqQQQQ", ".QQQQ.Q"], hammer: ["QQQ", ".Q.", ".Q.", ".Q."],
  sandal: [".q.q.", "QQQQ.", "QqQQQ"], book: ["nnn.nnn", "nnnnnnn", "ccccccc"], cookies: ["..Q..", ".QbQ.", "QQbQQ"], pignolati: ["..q..", ".qQq.", "qQqQq"],
};
// [item, x, bottom row, kept on the thinned altar]
const LAYOUT = [
  ["wreath", 10, 20, true], ["heart", 15, 20, false], ["cross", 27, 20, true], ["lamb", 30, 20, true],
  ["fish", 4, 25, true], ["hammer", 12, 25, false], ["sandal", 15, 25, false], ["book", 20, 25, true], ["cookies", 28, 25, true], ["pignolati", 34, 25, false],
];
const FRUIT = [["Z", 6, true], ["O", 9, false], ["V", 13, true], ["A", 17, false], ["Z", 25, false], ["O", 29, true], ["M", 33, false], ["V", 37, false], ["A", 40, true]];
// rows drawn onto grid g at (x, y), "." clear: drawn in turn with the
// pen's lines, so later strokes go over (the palms under the tiers, the
// candles over the items), which the core's stamp on finished rows cannot
const put = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") px(g, x + i, y + j, ch); }));
function altar(f) {
  const g = grid(46, 38), [P, H, V] = pen(g);
  // the palms behind the top tier, white flowers at their foot
  put(g, PALM, 11, 2);
  put(g, PALM, 27, 2);
  const tier = (x0, x1, y0, y1) => {
    for (let y = y0; y <= y1; y++) H(x0, x1, y, "C");
    for (let x = x0 + 3; x < x1 - 1; x += 5) V(x, y0 + 2, y1, "c");
    H(x0, x1, y1, "c");
  };
  tier(12, 33, 15, 20);
  tier(6, 39, 21, 26);
  tier(0, 45, 27, 37);
  H(0, 45, 27, "C");
  if (TOP === "statue") {
    H(22, 24, 6, "a"); H(22, 24, 7, "s"); H(22, 24, 8, "a");
    for (let y = 9; y <= 13; y++) H(21, 24, y, "b");
    P(25, 6, "n"); P(25, 7, "n"); P(25, 8, "e"); P(25, 9, "e"); P(25, 10, "s"); V(25, 11, 13, "b");
    H(20, 26, 14, "l");
  } else if (TOP === "picture") {
    for (let y = 7; y <= 14; y++) H(20, 26, y, "b");
    for (let y = 8; y <= 13; y++) H(21, 25, y, "q");
  } else put(g, PALM, 19, 2);
  for (const [k, x, bottom, kept] of LAYOUT) if (f < 2 || kept) put(g, ITEMS[k], x, bottom - ITEMS[k].length + 1);
  for (const [ch, x, kept] of FRUIT) if (f < 2 || kept) { H(x, x + 1, 26, ch); H(x, x + 1, 27, ch); if (ch === "M") P(x, 28, ch); }
  for (const [x, y] of CANDLES) { V(x, y + 1, y + 3, "W"); P(x, y, f >= 1 ? "E" : "k"); }
  return out(g);
}
// The basket of bags, 12 × 8: 0 empty, 1 half, 2 full of small paper bags.
function basket(f) {
  const g = grid(12, 8), [P, H] = pen(g);
  if (f >= 1) { P(3, 1, "K"); H(2, 4, 2, "B"); P(7, 1, "K"); H(6, 8, 2, "B"); }
  if (f >= 2) { P(5, 0, "K"); H(4, 6, 1, "B"); P(9, 1, "K"); H(8, 10, 2, "B"); H(1, 10, 2, "B"); }
  H(0, 11, 3, "l");
  H(1, 10, 4, "b"); [2, 4, 6, 8].forEach((x) => P(x, 4, "l"));
  H(1, 10, 5, "l");
  H(2, 9, 6, "b"); [3, 5, 7].forEach((x) => P(x, 6, "l"));
  H(3, 8, 7, "l");
  return out(g);
}
// The bean, 5 × 6: 0 the bean alone, 1 a small paper bag.
const BEAN = [[".....", ".....", ".....", ".....", ".FFf.", ".fFF."], ["..K..", ".BBB.", "BBBBB", "BBKBB", "BBBBB", "BBBBB"]];
// Bread carried or handed, 8 × 6: a cross, a heart, a wreath, a fish, a piece.
const BREAD = [
  ["...QQ...", "..QqQQ..", "QQQQQQQQ", "QqQQQQQQ", "...QQ...", "...QQ..."],
  [".QQ..QQ.", "QqQQQQQQ", "QQQQQQQQ", ".QQQQQQ.", "..QQQQ..", "...QQ..."],
  ["..QQQQ..", ".QqQQQQ.", "QQ....QQ", "QQ....QQ", ".QQQQQQ.", "..QQQQ.."],
  ["......Q.", ".QQQQ.QQ", "QqQQQQQ.", "QQQQQQQ.", ".QQQQ.QQ", "......Q."],
  ["........", "........", "........", "..QQq...", ".QQQQQ..", "..QQQ..."],
];
const PIECE = 4;
const BOWL = [".7777.", "CCCCCC", ".cccc."];
// The box for the neighbour, 9 × 7: 0 empty, 1 packed (two loaf tops, two plain cans).
const BOX = [
  [".........", ".........", "B.......B", "BKKKKKKKB", "BBBBBBBBB", "BBBKBBBBB", "BBBBBBBBB"],
  [".QQ......", "QqQQ.99..", "BQQQQ99QB", "BKKKKKKKB", "BBBBBBBBB", "BBBKBBBBB", "BBBBBBBBB"],
];
// A knock's small marks, 5 × 5.
const TICK = [["...k.", "....k", "....k", "....k", "...k."], ["..k..", "...k.", "...k.", "...k.", "..k.."]];
// A plank door in its frame with a step, no wall, 14 × 21: 0 shut, 1 ajar,
// 2 open with the neighbour in it, 3 the neighbour's arm out, 4 a wave in,
// 5 and 6 a slow shake of the head, the palm raised. D the door, Y its
// seams, N the neighbour's clothes (three paints). The neighbour's arm
// points right: mirror the picture for a caller on its left.
function door(f) {
  const g = grid(14, 21), [P, H, V] = pen(g);
  H(0, 13, 0, "U"); H(0, 13, 1, "U");
  for (let y = 2; y <= 19; y++) { H(0, 1, y, "U"); H(12, 13, y, "U"); }
  H(0, 13, 20, "9");
  const leaf = (x0) => { for (let y = 2; y <= 19; y++) H(x0, 11, y, "D"); V(x0 + 3, 2, 19, "Y"); V(x0 + 6, 2, 19, "Y"); };
  if (f === 0) { leaf(2); P(10, 11, "y"); return out(g); }
  for (let y = 2; y <= 19; y++) H(2, 11, y, "X");
  if (f === 1) { for (let y = 2; y <= 19; y++) H(6, 11, y, "D"); V(8, 2, 19, "Y"); P(7, 11, "y"); return out(g); }
  const dx = f === 5 ? -1 : f === 6 ? 1 : 0;
  H(5 + dx, 8 + dx, 3, "a"); H(4 + dx, 9 + dx, 4, "a");
  H(4 + dx, 9 + dx, 5, "s"); P(5 + dx, 5, "k"); P(8 + dx, 5, "k");
  H(4 + dx, 9 + dx, 6, "s"); H(5 + dx, 8 + dx, 7, "s");
  for (let y = 8; y <= 15; y++) H(4, 9, y, "N");
  for (let y = 9; y <= 13; y++) { P(3, y, "N"); P(10, y, "N"); }
  P(3, 14, "s"); P(10, 14, "s");
  V(5, 16, 18, "4"); V(8, 16, 18, "4"); H(4, 5, 19, "k"); H(8, 9, 19, "k");
  if (f === 3) { V(10, 12, 14, "X"); H(10, 11, 11, "N"); H(12, 13, 11, "s"); }
  if (f === 4) { V(10, 10, 14, "X"); V(10, 5, 8, "s"); P(10, 9, "N"); }
  if (f >= 5) { V(10, 12, 14, "X"); P(10, 11, "N"); P(10, 10, "s"); P(10, 9, "s"); }
  return out(g);
}
const DOOR_PAINT = [{ D: "h", Y: "i", N: "0" }, { D: "j", Y: "m", N: "8" }, { D: "x", Y: "z", N: "L" }];
const DOORS = DOOR_PAINT.map((map) => tint([0, 1, 2, 3, 4, 5, 6].map(door), map, true));
// The long table, 64 × 16: the white cloth, pasta bowls, bread, lemons,
// and the diners behind it (head and shoulders), each in a seat of their
// own: the three visitors in seats 0 to 2, the child in seat 3. A frame is
// who sits (a mask of seats, TABLE_SEATED) and, in the last two, forks up.
const SEATS = [4, 19, 34, 49], DINERS = [["k", "8"], ["1", "0"], ["l", "L"], ["a", "y"]];
const KID_SEAT = 8, FORKS = 16;
const TABLE_SEATED = [0, 1, 3, 7, 3 | KID_SEAT, 15, 3 | KID_SEAT | FORKS, 15 | FORKS];
// the frame for the visitors seated (0 to 3), the child, forks up
const tableFrame = (v, kid = false, forks = false) => Math.max(0, TABLE_SEATED.indexOf(((1 << Math.min(v, 3)) - 1) | (kid ? KID_SEAT : 0) | (forks ? FORKS : 0)));
function table(f) {
  const g = grid(64, 16), [P, H, V] = pen(g), m = TABLE_SEATED[f];
  for (let i = 0; i < 4; i++) {
    if (!(m & (1 << i))) continue;
    const x = SEATS[i], [hc, jc] = DINERS[i];
    H(x + 1, x + 4, 0, hc); P(x, 1, hc); H(x + 1, x + 4, 1, "s"); P(x + 5, 1, hc);
    H(x + 1, x + 4, 2, "s"); P(x + 1, 2, "k"); P(x + 4, 2, "k");
    H(x + 2, x + 3, 3, "s");
    for (let y = 4; y <= 7; y++) H(x, x + 5, y, jc);
    if (m & FORKS) { P(x + 6, 4, "s"); V(x + 6, 1, 3, "9"); }
  }
  for (const x of SEATS) put(g, BOWL, x, 5);
  for (const x of [11, 26, 41]) { H(x + 1, x + 3, 6, "Q"); H(x, x + 4, 7, "Q"); P(x + 1, 7, "q"); }
  H(57, 58, 6, "Z"); H(57, 58, 7, "Z"); H(59, 60, 7, "O");
  for (let y = 8; y <= 10; y++) H(0, 63, y, "C");
  for (let x = 6; x < 63; x += 9) V(x, 9, 10, "c");
  H(0, 63, 11, "c");
  V(3, 12, 15, "a"); V(60, 12, 15, "a");
  return out(g);
}

const A = (frames, o) => ({ frames, pal: SJ_PAL, ...o });
const over = (frames) => A(frames, { ring: false });
const ART = {
  host: A(HOST), hostSnow: over(snowTop(HOST, { rel: true })),
  ...Object.fromEntries(Object.entries(VISITORS).map(([k, map]) => [k, A(tint(VISITOR, map, true))])),
  visitorSnow: over(snowTop(VISITOR, { rel: true })), visitorShades: over(shadesOn(VISITOR, shadesAt([], true))),
  ...Object.fromEntries(Object.entries(KIDS).map(([k, map]) => [k, A(tint(KID, map, true))])),
  kidSnow: over(snowTop(KID, { rel: true })), kidShades: over(shadesOn(KID, shadesAt([], true))),
  joseph: A(JOSEPH), josephSnow: over(snowTop(JOSEPH, { rel: true, skip: "b" })),
  mary: A(MARY), marySnow: over(snowTop(MARY, { rel: true })),
  angel: A(ANGEL), angelSnow: over(snowTop(ANGEL, { rel: true })),
  altar: A([0, 1, 2].map(altar)), basket: A([0, 1, 2].map(basket)), bean: A(BEAN), bread: A(BREAD), bowl: A([BOWL]), box: A(BOX), tick: A(TICK),
  door0: A(DOORS[0]), door1: A(DOORS[1]), door2: A(DOORS[2]), table: A(TABLE_SEATED.map((m, f) => table(f))),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The altar's frame as a sequence starts: unlit in the small hours until
// the date has seen the candles lit; lit by day; thinned once the bread has
// gone to the neighbour at dusk, and in the evening.
function altarFrame(ctx, st = {}) {
  const c = cell(ctx);
  st = st || {};
  return c === 0 ? (st.lit ? 1 : 0) : c === 4 ? (st.shared ? 2 : 1) : c === 5 ? 2 : 1;
}
// The scene of a sequence from the time of day, what the date has seen
// (st: lit, knocked, shared) and the window's sequence count (seq, 0
// first); pageant: the knocking plays (PAGEANT). → { scene, opener (played
// first), now (this sequence), ... }
function plan(ctx, st = {}, seq = 0, pageant = PAGEANT) {
  st = st || {};
  const c = cell(ctx), f = ctx.family, wild = WILD(f);
  const base = {
    cell: c, altar: altarFrame(ctx, st), basket: c === 0 ? 0 : c === 5 || (c === 4 && st.shared) ? 1 : 2,
    visitors: wild ? 2 : 3, angels: wild ? 1 : 2, shareCards: f === "storm" ? 1 : 2, shareWalk: f !== "exceptional", light: !st.lit, pair: false,
  };
  let s;
  if (c === 0) s = { scene: "bags" };
  else if (c === 1 || c === 2) s = pageant ? { opener: "knock", scene: "visit", now: st.knocked ? "visit" : "knock" } : { scene: "visit" };
  else if (c === 3) s = { opener: "meal", scene: "visit", now: seq % 2 ? "visit" : "meal" };
  else if (c === 4) s = { opener: "share", scene: "visit", now: st.shared ? "visit" : "share", visitors: 2 };
  else s = { scene: "last", pair: seq > 0 };
  return { ...base, ...s, now: s.now || s.scene };
}

// ---- the people
const KIND = {
  host: { sp: "host", snow: "hostSnow", fit: "adult", name: "host" },
  kid: { sp: "kid", snow: "kidSnow", fit: "kid", name: "child" },
  visitor0: { sp: "visitor0", snow: "visitorSnow", shades: "visitorShades", fit: "adult", name: "visitor" },
  visitor1: { sp: "visitor1", snow: "visitorSnow", shades: "visitorShades", fit: "adult", name: "visitor" },
  visitor2: { sp: "visitor2", snow: "visitorSnow", shades: "visitorShades", fit: "adult", name: "visitor" },
  visitorKid: { sp: "visitorKid", snow: "kidSnow", shades: "kidShades", fit: "kid", name: "visitor" },
  joseph: { sp: "joseph", snow: "josephSnow", fit: "player", name: "joseph" },
  mary: { sp: "mary", snow: "marySnow", fit: "player", name: "mary" },
  angel: { sp: "angel", snow: "angelSnow", fit: "angel", name: "angel" },
};
// the actors' names (data-sf-actor), written out for the self-test
const ACTORS = { host: { name: "host" }, kid: { name: "child" }, visitor: { name: "visitor" }, joseph: { name: "joseph" }, mary: { name: "mary" }, angel: { name: "angel" } };
const FIT = {
  adult: { umbrella: [2, -16], glow: 80, mouth: [5, 10], hand: [23, 19], hold: [16, 12] },
  kid: { umbrella: [-2, -18], glow: 64, mouth: [4, 8], hand: [19, 15], hold: [13, 9] },
  player: { umbrella: [-2, -16], glow: 64, mouth: [4, 12], hand: [17, 20] },
  angel: { umbrella: [-4, -20], glow: 56, mouth: [3, 8], hand: [15, 15] },
};
const EAT = { joseph: PF.eat, mary: PF.eat, angel: AF.eat };
const TURN = { joseph: PF.turn, mary: PF.turn, angel: AF.turn };
function person(X, C, kind, o = {}) {
  const K = KIND[kind], fit = FIT[K.fit], look = o.look || X.look, k = look.hurry ? LOOKS.HURRY : 1, S = X.S;
  const a = C.actor(S[K.sp], ACTORS[K.name === "child" ? "kid" : K.name].name, {
    speed: (o.speed || 56) * k, cycle: 460 / k,
    dress: (el) => LOOKS.dress(X.run, el, look, { umbrella: fit.umbrella, strips: { snow: S[K.snow], shades: K.shades ? S[K.shades] : null }, glow: fit.glow, mouth: fit.mouth }),
  });
  a.kind = kind;
  a.fit = fit;
  return a;
}
const hand = (a, p = a.fit.hand) => onActor(a, p);
// A small picture passed from one hand to another (a bean, a piece of
// bread, the box to the step): frame f of sp slid from `from` to `to` (its
// bottom centre), a toss with no lift. Removed when it arrives, or kept
// there (keep: → the element, taken away by the scene); removed on a halt.
const handOver = (C, sp, f, from, to, ms = 420, keep = false) => C.toss(sp, f, from, to, 0, ms, { keep, attrs: 'data-sj="hand"' });
// A pass starts only while the page is calm (a scene's own waits before it
// do not see a scroll or a dialog: no pass begins under one).
const onCards = (X, legs, script, o = {}) => !X.run.calm() ? Promise.resolve(false) : castPass(X.run, { side: X.side, legs, stand: VF.stand, ...o }, script);
// a leg made long enough to reach lo … hi (viewport px), its way kept
const reach = (L, lo, hi) => (legDir(L) > 0 ? stretchLeg(L, lo, hi, 14) : stretchLeg(L, hi, lo, 14));
// Where the altar stands on leg k of legs: its box, the side a walker comes
// to (near) and leaves by (far), its middle, the basket's middle (or null).
function altarAt(X, legs) {
  const b = propLive(X.U.altar) && firstBox(X.U.altar), k = b ? legOnCard(legs, X.U.altarEl) : -1;
  if (k < 0) return null;
  const L = reach(legs[k], b.x - 90, b.x + b.w + 90), d = legDir(L), bk = propLive(X.U.basket) && firstBox(X.U.basket);
  return { k, L, d, b, mid: b.x + b.w / 2, near: d > 0 ? b.x : b.x + b.w, far: d > 0 ? b.x + b.w : b.x, basket: bk && bk.card.el === b.card.el ? bk : null };
}
const hold = (C, a, f, ms, d = a.d) => $(C.hold([[a, f, d]], ms, 360));
function tick(X, x, y, i, dir) { rise(X.run, X.run.stage, X.S.tick, x, y, { up: 8, ms: 650, dx: dir * 5, frame: i % 2, clear: true }); }

// ---- the props
// The altar: one card for the window, kept by its element (and the basket
// beside it on a card 150 px wide or more).
function altarOn(X) {
  const { run, U, S, P } = X;
  if (propLive(U.altar)) {
    if (U.altar.data.f !== P.altar) fadeFrame(run, U.altar, P.altar, 1200);
    if (propLive(U.basket) && U.basket.data.f !== P.basket) propSet(run, U.basket, P.basket);
    return false;
  }
  const cards = DECOR.forDecor(run.owner), own = ownCard(run);
  const c = pickCard(cards, 150, { room: 84, own }) || pickCard(cards, S.altar.w + 12, { room: 84, own });
  if (!c) { U.altar = null; return false; }
  U.altarEl = c.el;
  U.altar = run.decorate({
    id: "sj-altar", zone: "centre-top", at: 0.4, inset: 6, sink: 2, w: S.altar.w, h: S.altar.h, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data: { f: P.altar },
    draw: (box) => {
      const f = box.data.f;
      box.el.innerHTML = frameHtml(S.altar, f, 0, 0, { attrs: `data-sj="altar" data-f="${f}"` })
        + (f >= 1 ? CANDLES.map(([x, y]) => steadyGlowHtml(20, x * 2 + 1, y * 2 + 1, { opacity: 0.3, attrs: 'data-sj="glow"' })).join("") : "");
    },
  });
  U.basket = c.width >= 150 ? run.decorate({
    id: "sj-basket", zone: "centre-top", at: Math.min(0.95, 0.4 + (S.altar.w / 2 + 6 + S.basket.w / 2) / c.width), follow: U.altar, inset: 6, sink: 2,
    w: S.basket.w, h: S.basket.h, pick: (list) => list.filter((k) => k.el === c.el), grow: fadeIn, leave: fadeOut, data: { f: P.basket },
    draw: (box) => { box.el.innerHTML = frameHtml(S.basket, box.data.f, 0, 0, { attrs: `data-sj="basket" data-f="${box.data.f}"` }); },
  }) : null;
  return true;
}
// The candles lit: the altar to frame 1, the glows fading in once (600 ms).
function light(X) {
  const { run, U } = X;
  if (!propLive(U.altar) || U.altar.data.f >= 1) return;
  propSet(run, U.altar, 1, false);
  for (const b of boxesOf(U.altar)) for (const el of b.el.querySelectorAll('[data-sj="glow"]')) run.fx(el, [{ opacity: 0 }, { opacity: 0.3 }], { duration: 600, easing: "ease-out" });
}
// The long table: one card that is not the altar's, wide enough, kept for the window.
function tableOn(X) {
  const { run, U, S } = X;
  if (propLive(U.table)) return U.table;
  if (U.tableTried) return null;
  U.tableTried = true;
  const c = pickCard(DECOR.forDecor(run.owner), X.narrow ? 150 : S.table.w + 40, { room: 40, own: ownCard(run), avoid: [U.altarEl] });
  if (!c || c.width < Math.max(150, S.table.w + 8)) return null;
  U.tableEl = c.el;
  return (U.table = run.decorate({
    id: "sj-table", zone: "centre-top", at: 0.5, inset: 6, sink: 2, w: S.table.w, h: S.table.h, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut, data: { f: 0 },
    draw: (box) => { box.el.innerHTML = frameHtml(S.table, box.data.f, 0, 0, { attrs: `data-sj="table" data-f="${box.data.f}"` }); },
  }));
}
// The doors of a scene, each its own decoration ([{ el, frac, paint }]);
// those of the last scene go. → the decorations.
function doorsOn(X, list) {
  const { run, U, S } = X;
  (U.doors || []).forEach((d) => propLive(d) && DECOR.retire(d));
  U.doors = list.map((p, i) => cardSpots(run, `sj-door${i}`, [{ el: p.el, frac: p.frac, frame: 0 }], { h: S.door0.h, sprite: () => S[`door${p.paint}`] }));
  return U.doors;
}
const doorSpot = (d) => { const s = propLive(d) && d.data.spots[0]; return s && s.cx != null ? s : null; };

// ---- the scenes
// The small hours: the host lights the candles (once a date), then drops
// beans into the bags the child hands her at the basket; both look.
async function bags(X) {
  const { run, U, D, P } = X, pl = propLive(U.altar) && propLeg(run, U.altar, 56);
  if (!pl || !pl.box) return stroll(X, "visit");
  const look = LOOKS.of(X.ctx, { indoor: true });
  return onCards(X, [pl.leg], async (C, legs) => {
    const L = reach(legs[0], pl.box.x - 60, pl.box.x + pl.box.w + 80), Y = { C, L }, b = pl.box, bk = propLive(U.basket) && firstBox(U.basket);
    const h = person(X, C, "host", { look, speed: 44 }), k = person(X, C, "kid", { look, speed: 44 });
    const lx = onLeg(L, b.x - 12), rx = onLeg(L, (bk ? bk.x + bk.w : b.x + b.w) + 12);
    if (P.light) {
      await routeStepIn(Y, h, lx, 1, 800, L.y, HF.stand);
      for (let i = 0; i < 4; i++) {
        if (i === 2) { await $(C.walk(h, L, rx)); C.pose(h, HF.stand, -1); }
        await hold(C, h, HF.light, 1000, i < 2 ? 1 : -1);
        if (i === 0) { light(X); diaryMark(D, "lit"); }
        await hold(C, h, HF.stand, 300);
      }
    } else await routeStepIn(Y, h, rx, -1, 800, L.y, HF.stand);
    await routeStepIn(Y, k, onLeg(L, rx + 22), -1, 700, L.y, VF.hold);
    for (let n = 1; n <= 2; n++) {
      await hold(C, k, VF.take, 600);
      await hold(C, h, HF.reach, 500, 1);
      C.pose(k, VF.stand);
      await hold(C, h, HF.give, 300, -1);
      if (bk) {
        await $(handOver(C, X.S.bean, 0, hand(h), { x: bk.x + bk.w / 2, y: bk.y + 6 }, 380));
        propSet(run, U.basket, n);
      }
      nod(run, h);
      await hold(C, h, HF.stand, 400);
    }
    await $(C.hold([[h, HF.stand, -1], [k, VF.look, -1]], 1500));
    nod(run, h);
    await hold(C, k, VF.stand, 600);
    await routeStepOut(Y, k, 1);
    return routeStepOut(Y, h, 1);
  });
}

const PLAYERS = (X) => ["joseph", "mary", "angel", "angel"].slice(0, 2 + X.P.angels);
// Dawn and morning, once a date: the knocking. Doors 1 and 2 on the cards
// before the altar's, door 3 on the altar's card when it is 170 px wide or
// more (else the host waves them in at the altar's edge).
async function knock(X) {
  const { run, U, D, S } = X, el = U.altarEl;
  // a route that ends on the altar's card with as many cards before it as
  // can be had (two: a door on each), from either side
  const way = (side) => {
    const legs = routeVia(run, { side, start: (c) => c.el !== el, room: 56, max: 4, tries: 12, enough: 2, score: (L) => Math.min(2, legOnCard(L, el)) });
    const k = legOnCard(legs, el);
    return k > 0 ? { legs: legs.slice(0, k + 1), k, card: legs[k].c } : null;
  };
  let r = null;
  for (const side of [X.side, -X.side]) {
    const w = el && propLive(U.altar) ? way(side) : null;
    if (w && (!r || w.k > r.k)) { r = w; X.side = side; }
    if (r && r.k >= 2) break;
  }
  if (!r) r = el && propLive(U.altar) ? routeToCard(run, el, X.side, { room: 56 }) : null;
  if (!r) { diaryMark(D, "knocked"); return stroll(X, "knock"); }
  const { legs, k } = r, d = legDir(legs[k]), w = (g) => legs[g].c.width;
  const places = k >= 2 ? [{ el: legs[k - 2].c.el, frac: 0.5, paint: 0 }, { el: legs[k - 1].c.el, frac: 0.5, paint: 1 }]
    : k === 1 && w(0) >= 200 ? [{ el: legs[0].c.el, frac: d > 0 ? 0.22 : 0.78, paint: 0 }, { el: legs[0].c.el, frac: d > 0 ? 0.78 : 0.22, paint: 1 }] : null;
  if (!places) { diaryMark(D, "knocked"); return visit(X); }
  // two doors on one card: a second decoration of its own on that card
  if (r.card.width >= 170) places.push({ el: U.altarEl, frac: d > 0 ? 0.06 : 0.94, paint: 2 });
  const ds = doorsOn(X, places);
  if (!(await run.sleep(900))) return;
  const sp = ds.map(doorSpot);
  if (!sp[0] || !sp[1]) { diaryMark(D, "knocked"); return visit(X); }
  const third = sp[2] || null;
  return onCards(X, legs, async (C) => {
    const g = altarAt(X, legs);
    if (!g) return;
    const kinds = PLAYERS(X), M = kinds.map((kind, i) => ({ i, kind, a: person(X, C, kind, { speed: 50 }) }));
    const host = person(X, C, "host", { look: LOOKS.of(X.ctx, { indoor: true }) });
    const legOf = (s) => legOnCard(legs, s.el), n = M.length;
    const stops = [0, 1].map((i) => ({ ...lineAt(legs, legOf(sp[i]), sp[i].cx, 20, n, 16), action: () => safe(() => refuse(X, C, M, ds[i], sp[i])) }));
    // the third door: on the altar's side they come to, or beside the altar
    const side3 = third ? Math.sign(third.cx - g.mid) || -g.d : -g.d, edge = side3 < 0 ? g.b.x : g.b.x + g.b.w;
    const at3 = third ? third.cx : edge;
    stops.push({ ...lineAt(legs, g.k, at3, third ? 20 : 32, n, 16), end: true, action: () => safe(() => welcome(X, C, M, host, third && ds[2], third, g, edge, side3)) });
    if (!(await groupPass(C, legs, M, { side: X.side, gap: 16, stops, stand: PF.stand, formation: "line", beat: "all" }))) return false;
    // inside, beside the altar: bread for each, they eat first
    const Y = { C, L: g.L };
    if (third) {
      M.forEach((m) => LOOKS.inside(m.a.el));
      await routeStepIn(Y, host, onLeg(g.L, edge + side3 * 12), side3, 600, g.L.y, HF.stand);
      for (const m of M) { await routeStepIn(Y, m.a, onLeg(g.L, edge + side3 * (32 + 16 * m.i)), -side3, 400, g.L.y, PF.stand); }
    }
    for (const m of M) {
      await hold(C, host, HF.give, 350, side3);
      await $(handOver(C, S.bread, PIECE, hand(host), hand(m.a), 380));
      C.pose(host, HF.stand, side3);
    }
    await $(C.hold(M.map((m) => [m.a, [EAT[m.kind], PF.stand], -side3]), 2400, 500));
    nod(run, host);
    await $(C.hold(M.map((m) => [m.a, PF.stand, -side3]), 500));
    for (const m of [...M].reverse()) routeStepOut(Y, m.a, side3, 10);
    await $(C.wait(900));
    return routeStepOut(Y, host, -side3, 0);
  });
}
// A door that stays shut to them: three knocks, the door opens, the
// neighbour slowly shakes the head, it shuts; the four turn away.
async function refuse(X, C, M, d, s) {
  const j = M[0].a, face = Math.sign(s.cx - j.x) || 1, frame = (f) => spotFrame(d, s, f, face > 0);
  frame(0);
  await knocks(X, C, j, face, s, frame);
  frame(1); await $(C.wait(450));
  frame(2); await $(C.wait(700));
  for (const f of [5, 6, 5]) { frame(f); await $(C.wait(560)); }
  frame(2); await $(C.wait(300));
  frame(1); await $(C.wait(300));
  frame(0);
  await $(C.hold(M.map((m) => [m.a, TURN[m.kind], face]), 1100));
  return true;
}
// Joseph's three knocks: his fist up, the marks, the door's small nod.
async function knocks(X, C, a, face, s, frame, f = PF.knock, rest = PF.stand) {
  for (let i = 0; i < 3; i++) {
    await hold(C, a, f, 280, face);
    tick(X, s.x0 + (face > 0 ? 3 : X.S.door0.w - 3), s.y0 + 22, i, -face);
    const el = frame(0);
    if (el) nod(X.run, el);
    await hold(C, a, rest, 280, face);
  }
  return true;
}
// The third door opens: a wave in, each goes in (the date has seen the
// knocking now). Without a door on the altar's card: the host steps in at
// the altar's edge and waves them in there.
async function welcome(X, C, M, host, d, s, g, edge, side3) {
  const { D } = X, j = M[0].a, Y = { C, L: g.L };
  if (!d || !s) {
    await routeStepIn(Y, host, onLeg(g.L, edge + side3 * 12), side3, 700, g.L.y, HF.stand);
    await hold(C, host, HF.wave, 1100, side3);
    diaryMark(D, "knocked");
    C.pose(host, HF.stand, side3);
    M.forEach((m) => LOOKS.inside(m.a.el));
    return true;
  }
  const face = Math.sign(s.cx - j.x) || 1, frame = (f) => spotFrame(d, s, f, face > 0);
  return $(doorStop(C, frame, {
    hold: () => knocks(X, C, j, face, s, frame),
    after: async () => {
      diaryMark(D, "knocked");
      await $(C.wait(700));
      for (const m of M) { await $(throughDoor(C, m.a, s.cx, false, { L: g.L, step: 8, ms: 320 })); }
      return true;
    },
    close: 500,
  }));
}

// The visit: visitors file past the altar, look up at it, and on the way out
// the host gives each a bean (or, o.gift "bread", a piece of bread); the
// last one tucks the bean into a wallet. o: kinds, kid (the host's child
// stands with her; they nod as the last one goes).
const VISITOR_KINDS = ["visitor0", "visitor1", "visitor2"];
async function visit(X, o = {}) {
  const { run, U, P } = X, r = U.altarEl && propLive(U.altar) ? routeToCard(run, U.altarEl, X.side, { room: 56, whole: true }) : null;
  if (!r) return stroll(X, "visit");
  const kinds = o.kinds || VISITOR_KINDS.slice(0, X.narrow ? Math.min(2, P.visitors) : P.visitors), legs = r.legs;
  return onCards(X, legs, async (C) => {
    const g = altarAt(X, legs);
    if (!g) return;
    const inLook = LOOKS.of(X.ctx, { indoor: true }), Y = { C, L: g.L }, n = kinds.length;
    const M = kinds.map((kind, i) => ({ i, kind, a: person(X, C, kind, { speed: kind === "visitorKid" ? 58 : 54 }) }));
    const h = person(X, C, "host", { look: inLook }), kid = o.kid ? person(X, C, "kid", { look: inLook }) : null;
    // the host stands past the altar, or before it where the card ends at the altar's side
    const cd = g.b.card, roomy = cd ? (g.d > 0 ? cd.left + cd.width - g.far : g.far - cd.left) >= 24 : true;
    const hostX = onLeg(g.L, roomy ? g.far + g.d * 14 : g.near - g.d * 14), giveX = onLeg(g.L, hostX - g.d * 20);
    routeStepIn(Y, h, hostX, -g.d, 800, g.L.y, HF.stand).catch(() => {});
    if (kid) routeStepIn(Y, kid, onLeg(g.L, hostX + g.d * 20), -g.d, 900, g.L.y, VF.stand).catch(() => {});
    const stops = [
      { ...lineAt(legs, g.k, g.near, 14, n, 22), inn: true, action: () => C.hold(M.map((m) => [m.a, VF.look, g.d]), 1500) },
      { ...lineAt(legs, g.k, hostX, 20, n, 22), inn: true, end: true, action: () => C.wait(50) },
    ];
    const ok = await groupPass(C, legs, M, {
      side: X.side, gap: 22, stops, formation: "line", beat: "all",
      arrive: (m, s) => { if (s.inn) LOOKS.inside(m.a.el); C.pose(m.a, VF.stand, g.d); },
      slip: X.look.slip && { who: (m, leg) => m.i === 1 && leg <= g.k, min: 60, frame: 5 },
    });
    if (!ok) return false;
    const walking = [];
    for (const m of M) {
      if (Math.abs(m.a.x - giveX) > 2) await $(C.walk(m.a, g.L, giveX));
      C.pose(m.a, VF.stand, g.d);
      await $(C.hold([[h, HF.give, -g.d], [m.a, VF.take, g.d]], 300));
      const bread = o.gift === "bread";
      await $(handOver(C, bread ? X.S.bread : X.S.bean, bread ? PIECE : 1, hand(h), hand(m.a), 420));
      C.pose(h, HF.stand, -g.d);
      if (bread) await hold(C, m.a, VF.eat, 900);
      else if (m === M[n - 1]) await hold(C, m.a, VF.tuck, 1200);
      else wearFrame(m.a.el, X.S.bean, ...m.a.fit.hold, "bean", 1);
      LOOKS.inside(m.a.el, false);
      m.g = g.k;
      walking.push(walkOff(C, legs, m));
      await $(C.wait(500));
    }
    if (kid) {
      await $(C.hold([[h, HF.stand, -g.d], [kid, VF.stand, -g.d]], 600));
      nod(run, h); await $(C.wait(700)); nod(run, kid); await $(C.wait(900)); nod(run, h);
      await $(C.wait(700));
    }
    await Promise.all(walking);
    if (kid) routeStepOut(Y, kid, g.d, 0);
    return routeStepOut(Y, h, g.d, 0);
  });
}

// The afternoon's meal at the long table: the visitors come from the
// altar's card and sit down, the host brings a bowl of pasta, the child a
// loaf; they eat. Without a table: the visit with bread instead of the bean.
async function meal(X) {
  const { run, U, S, P } = X, t = tableOn(X);
  if (!t || !U.altarEl) return visit(X, { gift: "bread" });
  if (!(await run.sleep(700))) return;
  const tb = firstBox(t);
  if (!tb) return visit(X, { gift: "bread" });
  const want = new Set([U.altarEl, U.tableEl]);
  let legs = routeVia(run, { side: X.side, start: U.altarEl, want, room: 56, max: 4 }), k = legOnCard(legs, U.tableEl), a0 = legOnCard(legs, U.altarEl);
  if (k < 0) { const r = routeToCard(run, U.tableEl, X.side, { room: 56 }); if (!r) return visit(X, { gift: "bread" }); legs = r.legs; k = r.k; a0 = -1; } else legs = legs.slice(0, k + 1);
  if (a0 > k) a0 = -1;
  propSet(run, t, 0, false);
  return onCards(X, legs, async (C) => {
    const L = reach(legs[k], tb.x - 80, tb.x + tb.w + 40), d = legDir(L), end = d > 0 ? tb.x : tb.x + tb.w, Y = { C, L };
    const n = X.narrow ? 2 : P.visitors, M = VISITOR_KINDS.slice(0, n).map((kind, i) => ({ i, kind, a: person(X, C, kind, { speed: 54 }) }));
    const host = person(X, C, "host", { speed: 46 }), kid = person(X, C, "kid", { speed: 50 });
    const bowl = wearFrame(host.el, S.bowl, ...host.fit.hold, "bowl");
    host.still = HF.hold;
    const loaf = wearFrame(kid.el, S.bread, ...kid.fit.hold, "loaf", 2);
    kid.still = VF.hold;
    // the host and the child on the route behind the visitors
    const bring = async (a, lag, x) => {
      if (!(await C.wait(lag))) return false;
      const m = { a };
      if (a0 >= 0) { m.g = a0; const ab = firstBox(U.altar); if (!(await C.drop(a, legs[a0], onLeg(legs[a0], ab ? ab.x + ab.w / 2 : legs[a0].x0), legDir(legs[a0])))) return false; }
      if (!(await walkRoute(C, legs, m, k, x))) return false;
      LOOKS.inside(a.el);
      return true;
    };
    const seat = lineAt(legs, k, end, 10, n, 20);
    const go = groupPass(C, legs, M, {
      side: X.side, gap: 20, formation: "line", beat: "all", stops: [{ ...seat, end: true, action: () => C.wait(200) }],
      arrive: (m) => { LOOKS.inside(m.a.el); C.pose(m.a, VF.stand, d); },
      slip: X.look.slip && { who: (m, leg) => m.i === 1 && leg <= k, min: 60, frame: 5 },
    });
    const hx = onLeg(L, end - d * (n * 20 + 16)), kx = onLeg(L, hx - d * 20);
    const [ok, hOk, kOk] = await Promise.all([go, bring(host, 1800, hx), bring(kid, 3000, kx)]);
    if (!ok) return false;
    for (const m of M) {
      if (!(await routeStepOut(Y, m.a, d, Math.max(0, Math.abs(end - m.a.x) - 4)))) return false;
      propSet(run, t, tableFrame(m.i + 1));
    }
    if (!hOk || !kOk) return false;
    await hold(C, host, HF.give, 500, d);
    bowl.remove(); host.still = null;
    nod(run, host);
    await hold(C, kid, VF.take, 500, d);
    loaf.remove(); kid.still = null;
    await $(C.wait(400));
    await routeStepOut(Y, kid, d, Math.abs(end - kid.x) - 4);
    const sat = tableFrame(n, true), forks = tableFrame(n, true, true);
    propSet(run, t, sat);
    // the host stays standing at the table's end while they eat, then goes
    if (!(await C.walk(host, L, onLeg(L, end - d * 8)))) return false;
    C.pose(host, HF.stand, d);
    for (let i = 0; i < 5; i++) { if (!(await C.wait(900))) return false; propSet(run, t, i % 2 ? sat : forks, false); }
    propSet(run, t, sat, false);
    nod(run, host);
    await C.wait(600);
    return routeStepOut(Y, host, -d, 20);
  });
}

// Dusk, once a date: the host lifts three breads off the lower tiers into
// the box the child holds (the altar thins), takes the box; the child takes
// the last bags from the basket; both carry them to a neighbour's door, the
// child knocks, they are set on the step, a wave, the door shuts.
async function share(X) {
  const { run, U, D, S, P } = X, pl = propLive(U.altar) && propLeg(run, U.altar, 56);
  if (!pl || !pl.box) { diaryMark(D, "shared"); return stroll(X, "visit"); }
  let legs = P.shareWalk ? routeVia(run, { side: X.side, start: U.altarEl, room: 56, max: P.shareCards + 1 }) : null;
  if (legs && (!legs[0].c || legs[0].c.el !== U.altarEl || legs.length < 2)) legs = null;
  let dd = null, s = null;
  if (legs) {
    const last = legs[legs.length - 1];
    [dd] = doorsOn(X, [{ el: last.c.el, frac: legDir(last) > 0 ? 0.6 : 0.4, paint: 2 }]);
    if (!(await run.sleep(800))) return;
    s = doorSpot(dd);
    if (!s) legs = null;
  }
  if (!legs) legs = [pl.leg];
  return onCards(X, legs, async (C) => {
    const g = altarAt(X, legs) || { L: legs[0], d: legDir(legs[0]), b: pl.box, far: legDir(legs[0]) > 0 ? pl.box.x + pl.box.w : pl.box.x, basket: null };
    const L = g.L, Y = { C, L }, d = g.d, bk = propLive(U.basket) && firstBox(U.basket);
    const h = person(X, C, "host", { speed: 46 }), kid = person(X, C, "kid", { speed: 46 });
    const out = bk && (d > 0) === (bk.x > g.b.x) ? (d > 0 ? bk.x + bk.w : bk.x) : g.far;
    const hx = onLeg(L, g.far + d * 12), kx = onLeg(L, out + d * 34);
    LOOKS.inside(h.el); LOOKS.inside(kid.el);
    await routeStepIn(Y, h, hx, -d, 700, L.y, HF.stand);
    await routeStepIn(Y, kid, kx, -d, 600, L.y, VF.hold);
    let box = wearFrame(kid.el, S.box, ...kid.fit.hold, "box", 0);
    kid.still = VF.hold;
    for (let i = 0; i < 3; i++) {
      await hold(C, h, HF.reach, 600, -d);
      if (i === 0) { propSet(run, U.altar, 2); diaryMark(D, "shared"); }
      const from = { x: g.far - d * (10 + 8 * i), y: g.b.y + 52 };
      await hold(C, h, HF.give, 200, d);
      await $(handOver(C, S.bread, [0, 3, 2][i], from, hand(kid), 520));
      if (i === 2) setFrame(box, S.box, 1);
      await hold(C, h, HF.stand, 250, d);
    }
    // the box to the host, the last bags to the child
    await hold(C, h, HF.hold, 400, d);
    box.remove();
    box = wearFrame(h.el, S.box, ...h.fit.hold, "box", 1);
    h.still = HF.hold;
    kid.still = null;
    let bag = null;
    if (bk) {
      await hold(C, kid, VF.reach, 500, -d);
      propSet(run, U.basket, 0);
      bag = wearFrame(kid.el, S.bean, ...kid.fit.hold, "bean", 1);
      kid.still = VF.hold;
    }
    LOOKS.inside(h.el, false); LOOKS.inside(kid.el, false);
    if (!s) { // no walk: the box is set down inside the house door
      await hold(C, h, HF.give, 400, d);
      box.remove();
      const el = await $(handOver(C, S.box, 1, hand(h), { x: hx + d * 22, y: L.y }, 400, true));
      nod(run, h);
      await $(C.wait(1400));
      await $(C.move(el, [{ opacity: 1 }, { opacity: 0 }], 700));
      if (el) el.remove();
      routeStepOut(Y, kid, d, 10);
      return routeStepOut(Y, h, d, 10);
    }
    const last = legs.length - 1, Ld = legs[last], dl = legDir(Ld), kidAt = onLeg(Ld, s.cx - dl * 18), hostAt = onLeg(Ld, kidAt - dl * 22);
    const mk = { a: kid, g: 0 }, mh = { a: h, g: 0 };
    const walked = await Promise.all([walkRoute(C, legs, mk, last, kidAt), C.wait(500).then((go) => go && walkRoute(C, legs, mh, last, hostAt))]);
    if (!walked.every(Boolean)) return false;
    const face = Math.sign(s.cx - kid.x) || 1, frame = (f) => spotFrame(dd, s, f, face > 0);
    C.pose(h, HF.hold, face);
    let left = [];
    const done = await doorStop(C, frame, {
      hold: () => knocks(X, C, kid, face, s, frame, VF.reach, VF.hold),
      gifts: 1,
      give: async () => {
        const step = { x: s.cx - face * 8, y: s.y0 + S.door0.h };
        await hold(C, h, HF.give, 300, face);
        box.remove(); h.still = null;
        left.push(await $(handOver(C, S.box, 1, hand(h), step, 460, true)));
        if (bag) { bag.remove(); kid.still = null; left.push(await $(handOver(C, S.bean, 1, hand(kid), { x: step.x - face * 12, y: step.y }, 360, true))); }
        C.pose(h, HF.stand, face); C.pose(kid, VF.stand, face);
        return C.wait(400);
      },
      after: async () => { await hold(C, kid, VF.reach, 900, face); C.pose(kid, VF.stand, face); return C.wait(300); },
      close: 700,
    });
    if (!done) return false;
    await $(C.wait(1300));
    await Promise.all(left.map((el) => C.move(el, [{ opacity: 1 }, { opacity: 0 }], 500)));
    left.forEach((el) => el && el.remove());
    left = [];
    await Promise.all([walkOff(C, legs, mk), C.wait(400).then((go) => go && walkOff(C, legs, mh))]);
    return true;
  });
}

// The evening: the last visitor (later a parent and child) before the
// thinner altar; the host and the child nod at the door as they go.
const last = (X) => visit(X, { kinds: X.P.pair ? ["visitor1", "visitorKid"] : ["visitor2"], kid: true });

// No altar to walk to, or no cards: visitors stroll along the bottom of the
// screen with a bag in the hand; the players walk across in file.
function stroll(X, what) {
  const kinds = what === "knock" && PAGEANT ? PLAYERS(X) : VISITOR_KINDS.slice(0, X.narrow ? 2 : X.P.visitors);
  return onCards(X, null, async (C) => {
    const M = kinds.map((kind, i) => ({ i, kind, a: person(X, C, kind, { speed: 52 }) }));
    if (what !== "knock") M.forEach((m) => wearFrame(m.a.el, X.S.bean, ...m.a.fit.hold, "bean", 1));
    return groupPass(C, null, M, { side: X.side, gap: what === "knock" ? 16 : 30, stand: VF.stand });
  });
}
const SCENES = { bags, knock, visit: (X) => visit(X), meal, share, last };

// ---- one sequence
async function show(run, ctx) {
  const U = run.sj || (run.sj = { seq: 0, side: 1, altar: null, basket: null, table: null, doors: [] }), seq = U.seq++;
  U.side = -U.side;
  const D = diaryOf(run, "sjDate");
  if (!(await run.settle(1500))) return;
  const narrow = innerWidth < 600, P0 = plan(ctx, D.st, seq);
  const P = narrow ? { ...P0, angels: 1, visitors: Math.min(2, P0.visitors) } : P0;
  const X = { run, ctx, P, U, D, S: sprites(), side: U.side, narrow, look: LOOKS.of(ctx) };
  if (altarOn(X) && !(await run.sleep(900))) return;
  await SCENES[P.now](X);
  await run.sleep(1200);
}

defineSeason({
  id: "st-josephs-day-us",
  name: "St. Joseph's Day",
  since: "0.3.2",
  cultures: ["usa"],
  region: "Louisiana",
  date: DATE.fixed(3, 19),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a visitor", select: '[data-sf-actor="visitor"]' },
    decor: { name: "the altar", id: "sj-altar", min: 1 },
  },
  internals: {
    ART, SJ_PAL, HOST, VISITOR, KID, JOSEPH, MARY, ANGEL, DOORS, BEAN, BREAD, BOX, CANDLES, LAYOUT, FRUIT, HF, VF, PF, AF, SCENES, ACTORS,
    PAGEANT, STAFF, TOP, sprites, plan, altarFrame, altar, basket, door, table, tableFrame, TABLE_SEATED,
  },
});
} // end of the show's own code
}

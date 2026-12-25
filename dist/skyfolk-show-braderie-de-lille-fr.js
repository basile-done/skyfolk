// Skyfolk 0.3.3, show file "braderie-de-lille-fr": built from src/seasons/braderie-de-lille-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "braderie-de-lille-fr";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, boxesOf, cast, castPass, defineSeason, dots, evening, firstBox, fr, frameHtml, grid, groupPass, hl, keepChoice, lazyArt, mirror, nod, out, px, routeVia, settleIn, shadesAt, shadesOn, snowTop, steadyGlowHtml, tint, wearFrame, windOf } = K;
{ // the show's own code
// braderie-de-lille-fr: the Braderie de Lille, the weekend of the first Sunday of September: chalk marks and boxes on the Friday, a pavement stall all Saturday and through the night, and by Sunday afternoon a heap of black mussel shells taller than the diners, while a bargain hunter carries off far too much
//
// The street market of Lille (research braderie-de-lille): stalls of old
// things on the pavements from Saturday morning to Sunday evening without a
// break, mussels and chips, and the empty shells heaped outside a restaurant
// door. Original characters: the bargain hunter (auburn bun, mustard coat), a
// stallholder, a cook and two diners. No sign, brand, letter, flag or stand;
// no drink. The story, by part and phase (sceneOf(); the unit tests pin it):
//   Friday: a quiet pavement (small hours), chalk marks and boxes carried out
//     (dawn to afternoon), a first stall by lamplight (dusk, evening);
//   Saturday: the keenest before light (small hours, dawn), a bargain and a
//     floor lamp carried off (morning), mussels, chips and the first shells
//     (afternoon), the stalls by lamplight (dusk, evening);
//   Sunday: still lamplit (small hours), a chair and a birdcage more (dawn,
//     morning), the heap taller than the diners (afternoon), the stall packed
//     up (dusk), the walk home past the heap (evening).
// Weather (plan()): in rain plastic roofs over the stalls, a parasol over the
// diners and a lampshade for a hat; in wind pages and the tablecloth flutter
// and the stallholder keeps hold of the cloth; in heat a parasol goes up at the
// stall and the chips wait.

// ---- art
// Q q mustard coat and brass, T teal, G grey hair, K shell black, B shell sheen,
// P pearl (inside a shell), D door green, M pink chalk, t stone, x steel, O mussel
// flesh, c cream (lampshades, tape), j J cardboard
const BL_PAL = {
  ...PAL, Q: "#e0a31d", q: "#a87410", T: "#1f7f78", G: "#a9adb3", K: "#141a30", B: "#4b6496", P: "#bfd0ee",
  D: "#245c46", M: "#e8559a", t: "#b7b0a4", x: "#9aa3ad", O: "#f08a2c", c: "#f7e6bb", j: "#dcb47c", J: "#b98c54",
};

// people, 18 × 22 (the body in the middle 14): capitals H hair, C coat, F coat shade, L trousers, A apron
const HEAD = ["....HH........", "...HHHHHHH....", "..HHHHHHHHH...", "..HHHHssssH...", "..HHHsksks....", "...HHsssss....", "....Hssss.....", "......ss......"];
const HEAD_UP = ["....HH........", "...HHHHHHH....", "..HHHHsksk....", "..HHHsssss....", "..HHHsssss....", "...HHssss.....", "....Hss.......", "......ss......"];
const HEAD_SMILE = ["....HH........", "...HHHHHHH....", "..HHHHHHHHH...", "..HHHsksksH...", "..HHHsssss....", "...HHdsssd....", "....Hsddds....", ".....ssss....."];
const TORSO = ["....CCCCCC....", "....CCFCCC....", "....CCFCCC....", "....CCFCCC....", "....CCFCCC....", "....CCFCCC....", "....CCCCCC....", "....CCCCCC...."];
const L3 = [[3, 1, "C"], [3, 2, "C"], [3, 3, "C"], [3, 4, "s"]];
const R3 = [[10, 1, "C"], [10, 2, "C"], [10, 3, "C"], [10, 4, "s"]];
const ARMS = {
  down: [...L3, ...R3],
  carry: [...L3, [10, 1, "C"], [11, 2, "C"], [12, 2, "C"], [13, 2, "C"], [14, 2, "s"]],
  both: [[3, 1, "C"], [2, 2, "C"], [1, 2, "C"], [0, 3, "s"], [10, 1, "C"], [11, 2, "C"], [12, 2, "C"], [13, 2, "C"], [14, 2, "s"]],
  shrug: [[3, 2, "C"], [2, 2, "C"], [1, 1, "C"], [1, 0, "s"], [10, 2, "C"], [11, 2, "C"], [12, 1, "C"], [12, 0, "s"]],
  smile: [...L3, [10, 1, "C"], [11, 0, "C"], [12, -1, "C"], [12, -2, "s"]],
  up: [[3, 1, "C"], [2, 0, "C"], [1, -1, "C"], [1, -2, "s"], [10, 1, "C"], [11, 0, "C"], [12, -1, "C"], [12, -2, "s"]],
  wide: [[3, 1, "C"], [2, 2, "C"], [1, 3, "s"], [10, 1, "C"], [11, 2, "C"], [12, 3, "s"]],
  reach: [...L3, [10, 1, "C"], [11, 2, "C"], [12, 3, "C"], [13, 4, "s"]],
};
function legs(feet) {
  const g = grid(14, 6), tuck = feet === "tuck", n = tuck ? 3 : 5;
  hl(g, 5, 9, 0, "L");
  [5, 8].forEach((h, k) => {
    const f = tuck ? h + (k ? 1 : -1) : feet[k];
    for (let y = 1; y < n; y++) { const x = Math.round(h + ((f - h) * y) / (n - 1)); hl(g, x, x + 1, y, "L"); }
    hl(g, f, f + 2, n, "k");
  });
  return out(g);
}
const FEET = { a: [3, 10], p: [6, 7], b: [4, 9], s: [1, 11] };
const PAD = 2, wide = (rows) => rows.map((r) => "..".concat(r, ".."));
const figure = (arm, feet, head = HEAD, apron = false, lean = 0) => {
  const upper = dots(wide([...head, ...TORSO]), ARMS[arm], PAD, 8);
  if (apron) for (let y = 10; y < 16; y++) upper[y] = upper[y].slice(0, 7) + upper[y].slice(7, 12).replace(/[CF]/g, "A") + upper[y].slice(12);
  const bent = lean ? [".".repeat(18), ...upper.slice(0, 7).map((r) => "." + r.slice(0, -1)), ...upper.slice(8)] : upper;
  return [...bent, ...wide(legs(feet))];
};
// 0–3 walk, 4 jump, 5 slip, 6 rummage, 7 shrug, 8 smile, 9 stand, 10 look up, 11 arms held wide
const sheet = (apron) => {
  const F = (arm, feet, head, lean) => figure(arm, feet, head, apron, lean);
  return [F("down", FEET.a), F("down", FEET.p), F("down", FEET.b), F("down", FEET.p), F("up", "tuck"), F("wide", FEET.s),
    F("reach", FEET.p, HEAD, 1), F("shrug", FEET.p), F("smile", FEET.p, HEAD_SMILE), F("down", FEET.p), F("carry", FEET.p, HEAD_UP), F("wide", FEET.b, HEAD, 1)];
};
// a stallholder's frames: hers, and 12 arms held wide with the smile (the cloth in the wind)
const seller = [...sheet(true), figure("wide", FEET.b, HEAD_SMILE, true, 1)];
// with a find in one hand or in both, pleased with it: the same frames, the arms as they are
const laden = (arm) => [FEET.a, FEET.p, FEET.b, FEET.p, "tuck", FEET.s, FEET.p, FEET.p, FEET.p, FEET.p, FEET.p, FEET.b]
  .map((f, i) => figure(arm, f, i === 10 ? HEAD_UP : HEAD_SMILE));
const HERS = { H: "b", C: "Q", F: "q", L: "T", A: "n" };
const HUNTER = tint(sheet(), HERS, true);
const HUNTER_LADEN = tint(laden("carry"), HERS, true);
const HUNTER_FULL = tint(laden("both"), HERS, true);
const HOLDER = tint(seller, { H: "G", C: "r", F: "d", L: "a", A: "u" }, true);
// the other stall's: dark hair under a flat cap, a green jacket, a pale apron
const CAP = ["....VVVVVV....", "..VVVVVVVVV...", "..HHHHVVVVVV.."];
const HOLDER_B = tint(seller.map((f, i) => {
  const low = f[0].includes("H") ? 0 : 1, cap = i === 10 ? CAP.slice(0, 2) : CAP; // a bent figure is a row lower
  return f.map((row, y) => (cap[y - low] ? (".".repeat(PAD + low) + cap[y - low] + "..").slice(0, 18) : row));
}),
  { H: "a", V: "q", C: "D", F: "K", L: "u", A: "c" }, true);
const COOK = tint(sheet(true), { H: "k", C: "n", F: "g", L: "k", A: "n" }, true);

// the diners, 11 × 17, seated, facing right: 0 sitting, 1 a chip to the mouth, 2–3 fanning
const DINER = [".HHHHH.....", "HHHHHHH....", "HHHssss....", "HHsssks....", ".Hsssss....", "..ssss.....", "...ss......",
  "..CCCC.....", ".CCCCCC....", ".CCCCCCCs..", ".CCCCCC....", ".CCCCC.....", ".LLLLLLL...", "bbLLLLLLL..", "b.....LL...", "b.....LL...", "b.....kkk.."];
const DINER_EAT = dots(DINER, [[7, 9, "."], [8, 9, "."], [7, 8, "C"], [7, 7, "C"], [7, 6, "s"], [7, 5, "y"]]);
const DINER_FAN = [dots(DINER, [[7, 9, "."], [8, 9, "."], [7, 8, "C"], [8, 7, "s"], [8, 6, "n"], [9, 5, "n"], [10, 5, "n"], [9, 6, "n"], [10, 6, "n"]]),
  dots(DINER, [[7, 9, "."], [8, 9, "."], [7, 8, "C"], [8, 8, "s"], [9, 8, "n"], [10, 7, "n"], [10, 8, "n"], [9, 7, "n"]])];
const DINERS = [DINER, DINER_EAT, ...DINER_FAN];
const DINER_A = tint(DINERS, { H: "l", C: "u", L: "a" }, true);
const DINER_B = tint(DINERS.map((f) => f.map((r) => r.replace(/H/g, "M").replace(/C/g, "N"))), { M: "k", N: "e", L: "u" }, true);

// mussel shells: long, black-blue, rounded at one end, pointed at the other;
// some lie open, pearly inside
const SHELL_A = ["KKKK....", "KBPBKK..", "KKBBBPK.", ".KKBBBKK", "...KKKKK"];
const SHELL_OPEN = [".KKKKK..", "KPPPPPK.", "KPPnnPPK", ".KPPPKK.", "..KKKK.."];
const SHELL_UP = [".KKK.", "KBPBK", "KBPBK", "KBBBK", "KKBBK", ".KBK.", "..KK."];
const SHELLS = [SHELL_A, mirror(SHELL_A), SHELL_A, mirror(SHELL_A), SHELL_OPEN, SHELL_UP, mirror(SHELL_UP)];
const HEAP_W = 54, HEAP_H = 40;
const HEAPS = [[24, 8], [32, 15], [40, 24], [48, 37]]; // width × height of the four sizes
function heapRows([w, h], snow) {
  const g = grid(HEAP_W, HEAP_H), cx = HEAP_W / 2, base = HEAP_H - 1;
  let n = 7;
  const rnd = () => (n = (n * 75 + 74) % 65537) / 65537;
  const put = (s, x, y) => s.forEach((r, j) => [...r].forEach((c, i) => c !== "." && px(g, x + i, y + j, c)));
  for (let up = 0; up < h - 3; up += 3) {
    const hw = (w / 2) * Math.pow(1 - up / h, 0.6), y = base - up - 4;
    hl(g, Math.round(cx - hw + 3), Math.round(cx + hw - 4), y + 3, "K");
    for (let x = cx - hw; x < cx + hw - 6; x += 6) put(SHELLS[Math.floor(rnd() * SHELLS.length)], Math.round(x + rnd() * 3 - 1), y - Math.floor(rnd() * 2));
  }
  put(SHELL_A, cx - 5, base - h + 1);
  put(mirror(SHELL_A), cx - 2, base - h + 3);
  // shells that slid off
  [[cx - w / 2 - 3, 4], [cx + w / 2 - 4, 0], [cx + 4, 2]].forEach(([x, k]) => put(SHELLS[k], Math.round(Math.max(0, Math.min(HEAP_W - 8, x))), base - 4));
  if (snow) for (let x = 0; x < HEAP_W; x++) for (let y = 0; y < HEAP_H; y++) if (g[y][x] !== ".") { g[y][x] = "n"; if (y + 1 < HEAP_H) g[y + 1][x] = "n"; break; }
  return out(g);
}
const HEAP = [...HEAPS.map((s) => heapRows(s)), ...HEAPS.map((s) => heapRows(s, true))];

// a plain door under a plain striped awning
const DOOR = (lit) => {
  const g = grid(22, 36);
  for (let y = 0; y < 7; y++) for (let x = 0; x < 22; x++) if (y < 5 || x % 4 < 2 || (y === 5 && x % 4 === 2)) px(g, x, y, Math.floor(x / 4) % 2 ? "n" : "r");
  for (let y = 7; y < 36; y++) { hl(g, 3, 18, y, "t"); hl(g, 5, 16, y, "D"); }
  for (let y = 10; y < 19; y++) hl(g, 7, 14, y, lit ? "y" : "g");
  hl(g, 7, 14, 14, "D"); for (let y = 10; y < 19; y++) px(g, 10, y, "D");
  for (let y = 23; y < 32; y++) { px(g, 7, y, "k"); px(g, 14, y, "k"); }
  hl(g, 7, 14, 23, "k"); hl(g, 7, 14, 31, "k"); px(g, 15, 21, "y"); px(g, 15, 22, "y");
  return out(g);
};
// the street table, its cloth checked
const TABLE = (() => {
  const g = grid(26, 10);
  for (let y = 0; y < 4; y++) for (let x = 0; x < 26; x++) px(g, x, y, (Math.floor(x / 2) + Math.floor(y / 2)) % 2 ? "r" : "n");
  for (let y = 4; y < 10; y++) { hl(g, 3, 4, y, "a"); hl(g, 21, 22, y, "a"); }
  return out(g);
})();
// the pot of mussels: a red pot heaped above its rim, open shells and their flesh
const POT = [
  "....KK...KK.....", "...KBPK.KPBK....", "..KKPOOKKOPKKK..", ".KBPKKPBKKKPBKK.", ".KKOPKBBPKOOPBK.",
  "nnnnnnnnnnnnnnnn", "krrrrrrrrrrrrrrk", "kkrwrrrrrrrrrrkk", "k.rwrrrrrrrrrr.k", "..rrrrrrrrrrrr..", "...dddddddddd...",
];
// the cone of chips: white paper, the chips standing out of it
const CONE = [".y...y.y..", ".yy.yy.y.y", ".yy.yyyy.y", "yyyyyyyyyy", "yyyyyyyyyy", "nnyyyyyynn", "nnnnnnnnnn", ".nnnnnnnn.", ".gnnnnnng.", "..nnnnnn..", "..gnnnng..", "...nnnn...", "....nn...."];

// the stall
const STALL = (() => [0, 1].map((flap) => {
  const g = grid(38, 12);
  hl(g, 0, 37, 0, "l"); hl(g, 0, 37, 1, "b");
  for (let y = 2; y < 8; y++) for (let x = 1; x < 37; x++) px(g, x, y, x % 7 === 0 ? "u" : "v");
  for (let x = 1; x < 37; x++) if ((x + flap * 3) % 6 < 3) px(g, x, 8, "v");
  if (flap) for (let y = 4; y < 10; y++) hl(g, 33 + (y > 6 ? 1 : 0), 37, y, "v");
  for (let y = 8; y < 12; y++) { px(g, 3, y, "a"); px(g, 34, y, "a"); }
  return out(g);
}))();
const STALL_B = STALL.map((f) => f.map((r) => r.replace(/v/g, "T").replace(/u/g, "D"))); // the other stall's cloth
const TABLE_LAMP = [["...ccc...", "..ccccc..", ".ccccccc.", "qqqqqqqqq", "....Q....", "...vvv...", "..vvvvv..", "..vvvvv..", "...vvv...", "..qqqqq.."]];
const BOOKS = [
  ["..........", "..........", "...rrrrrr.", "...rnnnnr.", ".uuuuuuuu.", ".unnnnnnu.", "eeeeeeeeee", "ennnnnnnne"],
  ["..n...n...", ".nnn.nnn..", ".nnnnnnnr.", "...rnnnnr.", ".uuuuuuuu.", ".unnnnnnu.", "eeeeeeeeee", "ennnnnnnne"],
  [".....nn...", "....nnn...", ".nnnnnrrr.", "...rnnnnr.", ".uuuuuuuu.", ".unnnnnnu.", "eeeeeeeeee", "ennnnnnnne"],
];
// the other stall's: books standing in a row, a toy horse on wheels, a jug, a lamp with a red shade on a stool
const BOOKS_B = [
  ["..........", ".rr.......", ".rr.ee.QQ.", "urryeevQQ.", "urryeevQQk", "uccyccvcck", "urryeevQQk", "urryeevQQk"],
  ["...n......", "nrrn......", ".rr.ee.QQ.", "urryeevQQ.", "urryeevQQk", "uccyccvcck", "urryeevQQk", "urryeevQQk"],
  [".......n..", ".rr...nn..", ".rr.ee.QQ.", "urryeevQQ.", "urryeevQQk", "uccyccvcck", "urryeevQQk", "urryeevQQk"],
];
const HORSE = [[".......b..", ".b....bbbb", "bb....bkbb", "bbbbbbbb..", ".brrrrbb..", ".bbbbbbb..", ".bb...bb..", "yyyyyyyyyy", ".kk....kk."]];
const JUG = [["..vvvv...", "..v..vvv.", "...vv..v.", "..vvvv.v.", ".vvvvvvv.", ".nnnnnn..", ".vvvvvv..", ".uvvvvv..", "..uvvv..."]];
const RED_LAMP = [["...rrr...", "..rrrrr..", "..rrrrr..", ".rrrrrrr.", "ddddddddd", "....x....", "....x....", "...xxx...", "..xxxxx.."]];
const STOOL = [["qqqqqqqqqqq", "bbbbbbbbbbb", ".bb.....bb.", ".bb.....bb.", ".bbbbbbbbb.", ".bb.....bb.", ".bb.....bb."]];
const TEDDY = [[".ll..ll.", "llllllll", ".lkllkl.", ".llaall.", "..llll..", "llllllll", ".llyyll.", ".ll..ll."]];
// the birdcage: a ring to carry it by, bars, an empty perch
const CAGE = [["...kkkk...", "...k..k...", "...kkkk...", "..kPPPPk..", ".kPkPPkPk.", "kPPkPPkPPk", "kPPkPPkPPk", "kaaaaaaaak", "kPPkPPkPPk", "kPPkPPkPPk", "kkkkkkkkkk"]];
// the floor lamp, with its shade and bare (the shade is on the hunter's head)
const SHADE = [["...ccccc...", "...ccccc...", "..ccccccc..", "..ccccccc..", ".ccccccccc.", ".ccccccccc.", "qqqqqqqqqqq"]];
const POLE = [...Array(13).fill(".....Q....."), "...QQQQQ...", "..qqqqqqq.."];
const FLOOR_LAMP = [
  [...SHADE[0], ...POLE],
  [...blank(11, 3), "....yyy....", "....yyy....", ".....y.....", ".....Q.....", ...POLE],
];
const CHAIR = [["aa.........", "aabbbbbbb..", "aa.........", "aabbbbbbb..", "aa.........", "aa.........", "aa.........", "aallllllll.", "aaaaaaaaaaa", ".aa.....aa.", ".aa.....aa.", ".aa.....aa.", ".aa.....aa.", ".aa.....aa."]];
// the same chair the way she carries it: upside down on her head, its back down behind her
const CHAIR_UP = [[".aa.......aa.", ".aa.......aa.", ".aa.......aa.", ".aa.......aa.", ".aabbbbbbbaa.", ".aa.......aa.", "aaaaaaaaaaaaa", "lllllllllllll", "aab..........", "aa...........", "aab..........", "aa...........", "aab.........."]];
const PARASOL = (() => {
  const g = grid(28, 34);
  for (let y = 0; y < 8; y++) { const hw = 4 + Math.round(y * 1.4); for (let x = 14 - hw; x < 14 + hw; x++) px(g, x, y, Math.floor((x + 28) / 4) % 2 ? "Q" : "n"); }
  for (let x = 1; x < 27; x += 4) hl(g, x, x + 1, 8, "Q");
  for (let y = 8; y < 34; y++) px(g, 14, y, "k");
  return [out(g)];
})();
// a plastic roof on two poles, over the whole stall (1: with snow on it)
const SHEET = (() => {
  const g = grid(60, 33);
  for (let y = 5; y < 33; y++) { px(g, 1, y, "x"); px(g, 58, y, "x"); }
  for (let y = 0; y < 6; y++) hl(g, Math.max(0, 3 - y), 59 - Math.max(0, 3 - y), y, "g");
  for (let x = 5; x < 58; x += 9) for (let y = 0; y < 5; y++) px(g, x - y, y, "n");
  for (let x = 1; x < 59; x++) if (x % 6 < 3) px(g, x, 6, "g");
  return [out(g), out(g).map((r, y) => (y < 2 ? r.replace(/g/g, "n") : r))];
})();
// Friday: two pitches chalked flat on the pavement, and cardboard boxes
const CHALK = (() => {
  const g = grid(54, 6);
  [[0, "M"], [27, "v"]].forEach(([x, c]) => {
    for (let k = 0; k < 20; k++) if (k < 8 || k > 11) { px(g, x + 6 + k, 0, c); px(g, x + k, 5, c); }
    for (let y = 1; y < 5; y++) { hl(g, x + 5 - y, x + 6 - y, y, c); hl(g, x + 24 - y, x + 25 - y, y, c); }
  });
  return [out(g)];
})();
// 0 open, 1 taped shut
const BOX = (() => {
  const low = ["jjjjjccjjjjj", "jjjjjccjjjjj", "jjjjjjjjjjjj", "jjjjjjjjjjjj", "jJJjjjjjjjjj", "jjjjjjjjjjjj"];
  return [["jj........jj", ".jj......jj.", "JJJJJJJJJJJJ", ...low], [...blank(12, 2), "JJJJJccJJJJJ", ...low]];
})();
const TORCH = [[".....cc", "kkkyycc", "kkkyycc", ".....cc"]]; // her pocket lamp, its light ahead of it
const BOWL = [["..KK.KK..", ".KBPKPBK.", "nnnnnnnnn", ".ggggggg.", "..ggggg.."], [...blank(9, 2), "nnnnnnnnn", ".ggggggg.", "..ggggg.."]]; // full, empty
// a wisp of steam, shaded so that it reads on a white card and on the sky
const WISP = [["...xn..", "..xnn..", ".xnn...", ".xnn...", "..xnn..", "...xnn.", "...xnn.", "..xnn..", "..xn..."]];
const LITTLE = [["KKK..", "KPBK.", ".KKKK"], ["..KKK", ".KBPK", "KKKK."]];
const COIN = [["yyy", "ywy", "yyy"], [".y.", ".y.", ".y."]];

const BL = (frames, o) => ({ frames, pal: BL_PAL, ...o });
// a figure with its snow and shades overlays
const body = (name, frames) => ({
  [name]: BL(frames), [name + "Snow"]: BL(snowTop(frames, { rel: true }), { ring: false }),
  [name + "Shades"]: BL(shadesOn(frames, shadesAt([10])), { ring: false }),
});
const ART = {
  ...body("hunter", HUNTER), ...body("hunterLaden", HUNTER_LADEN), ...body("hunterFull", HUNTER_FULL), ...body("holder", HOLDER), ...body("holderB", HOLDER_B), ...body("cook", COOK),
  dinerA: BL(DINER_A), dinerB: BL(DINER_B),
  dinerASnow: BL(snowTop(DINER_A, { rel: true }), { ring: false }), dinerBSnow: BL(snowTop(DINER_B, { rel: true }), { ring: false }),
  heap: BL(HEAP), door: BL([DOOR(false), DOOR(true)]), table: BL([TABLE]), pot: BL([POT]), cone: BL([CONE]),
  stall: BL(STALL), tableLamp: BL(TABLE_LAMP), books: BL(BOOKS), stallB: BL(STALL_B), booksB: BL(BOOKS_B), horse: BL(HORSE), jug: BL(JUG), redLamp: BL(RED_LAMP), stool: BL(STOOL), teddy: BL(TEDDY), cage: BL(CAGE, { ring: false }), floorLamp: BL(FLOOR_LAMP), chair: BL(CHAIR), chairUp: BL(CHAIR_UP),
  shade: BL(SHADE), parasol: BL(PARASOL), sheet: BL(SHEET), chalk: BL(CHALK, { ring: false }), box: BL(BOX),
  torch: BL(TORCH, { ring: false }), bowl: BL(BOWL), wisp: BL(WISP, { ring: false }), shell: BL(LITTLE), coin: BL(COIN),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// dayIndex: 0 Saturday, 1 Sunday
function sceneOf(ctx) {
  const ph = ctx.phase, night = ph === "night", small = night && ctx.rising === true;
  if (ctx.part === "lead") return small ? "quiet" : night || ph === "dusk" ? "early" : "mark";
  if (!ctx.dayIndex) return small || ph === "dawn" ? "keen" : night || ph === "dusk" ? "lamps" : ph === "morning" ? "rummage" : "mussels";
  return small ? "lamps" : ph === "dawn" || ph === "morning" ? "finds" : ph === "afternoon" ? "heap" : ph === "dusk" ? "fold" : "home";
}
// the heap's size, 0 (none) to 4 (far over the diners' heads)
function heapOf(ctx) {
  const s = sceneOf(ctx);
  if (ctx.part === "lead" || s === "keen" || s === "rummage") return 0;
  if (s === "mussels" || s === "lamps" || (s === "finds" && ctx.phase === "dawn")) return 2;
  return s === "finds" ? 3 : 4;
}
const STALLS = { quiet: 0, mark: 0, early: 2, keen: 1, rummage: 1, mussels: 1, lamps: 2, finds: 2, heap: 1, fold: 1, home: 0 };
function plan(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm" || f === "exceptional", snow = f === "snow", scene = sceneOf(ctx), wind = windOf(ctx);
  const has = { quiet: 0, mark: 0, early: 0, keen: 0, rummage: 0, mussels: 1, lamps: 1, finds: 1, heap: 3, fold: 3, home: 3 }[scene];
  return {
    scene, look: { snow: "Snow", shades: "Shades" }[LOOKS.of(ctx).acc] || "", heap: heapOf(ctx), stalls: STALLS[scene],
    table: ["mussels", "lamps", "finds", "heap", "fold"].includes(scene),
    has, // of her three things, how many she carries as the scene opens
    sheet: wet || snow, snow, wind,
    pages: wind >= 2 && !wet && !snow,
    parasol: ctx.band === "hot" && !wet && !snow,
    hat: wet, // the lampshade, once she has the lamp
    lamps: ctx.phase === "night" || ctx.phase === "dusk" || f === "fog" || scene === "keen",
    steam: ctx.band === "freezing" || ctx.band === "cold" || ctx.band === "cool" ? 2 : ctx.band === "hot" ? 0 : 1,
  };
}

// ---- the cards
// max cards for a decoration, those already chosen first, of the first width
// in widths that any card has
const keep = (cards, set, max, ...widths) => {
  for (const w of widths) { const got = keepChoice(cards, set, max, (c) => c.width >= w); if (got.length) return got; }
  return [];
};
const atHeap = (scene) => ["heap", "home", "mussels"].includes(scene); // she goes to the heap, not to a stall
const SHARED_W = 284; // the heap, the table and room for her beside them
// close under or over it
const under = (c, q) => { const y = Math.abs(c.top - q.top); return y >= 8 && y < 84 && c.l < q.r && c.r > q.l; };
function refresh(run, K) {
  const cards = DECOR.forDecor(run.owner), P = K.P;
  const t = P.heap ? keep(cards, K.terraceSet, 1, SHARED_W, 190, 138)[0] : null;
  K.terrace = t ? t.el : null;
  // the table stands on the heap's card where there is room, else on a card of its own, in the same row if it can
  const others = cards.filter((c) => c.el !== K.terrace), table = (list) => (keep(list, K.tableSet, 1, 140)[0] || {}).el || null;
  K.tableEl = !P.table ? null : t && t.width >= SHARED_W ? t.el : table(others.filter((c) => t && Math.abs(c.top - t.top) < 8)) || table(others);
  let rest = cards.filter((c) => c.el !== K.terrace && c.el !== K.tableEl), pools = [];
  if (P.stalls && !K.folded) {
    // one card wide enough and no more: the thing the scene is about stands on it
    const alone = () => { K.terrace = K.tableEl = null; return rest = cards; }, toStall = !atHeap(P.scene);
    if (toStall && !rest.some((c) => c.width >= 138)) alone();
    // not close under or over the heap or the table, nor right beside a heap
    // on a narrow card: she needs the room next to it
    const taken = cards.filter((c) => c.el === K.terrace || c.el === K.tableEl);
    let apart = rest.filter((c) => !taken.some((q) => under(c, q)) && (!t || t.width >= SHARED_W || Math.abs(c.top - t.top) >= 76 || c.l > t.r + 60 || c.r < t.l - 60));
    // no such card: a scene at the heap goes without a stall, one at the stall without the heap and the table
    if (toStall && P.scene !== "fold" && !apart.some((c) => c.width >= 138)) apart = alone();
    pools = [[apart, 190], [apart, 138], ...(P.scene === "fold" ? [[rest, 138]] : [])];
  }
  // the stall she goes to, then a second where there is room for one
  const main = pools.reduce((got, [list, w]) => got || keep(list, K.stallSet, 1, w)[0], null);
  K.stallEls = main ? [main, ...(P.stalls > 1 ? keep(rest.filter((c) => c !== main && !under(c, main)), K.moreSet, P.stalls - 1, 138) : [])].map((c) => c.el) : [];
  const m = P.scene === "mark" ? keep(cards, K.markSet, 1, 190, 138)[0] : null;
  K.mark = m ? m.el : null;
}

// ---- decorations
const STALL_W = 126, STALL_H = 70;
const HEAP_BOX = 126, CHALK_BOX = 126, TABLE_BOX = 92;
const glow = (on, size, x, y) => (on ? steadyGlowHtml(size, x, y, { opacity: 0.8 }) : "");
// Endless animations of what a decoration draws: those of a picture that a
// later draw replaced are cancelled at the next draw, so they never pile up.
function endless(K, ...list) {
  for (const a of K.loops) if (!a.effect.target.isConnected) { a.cancel(); K.loops.delete(a); }
  for (const a of list) K.loops.add(a);
}
// a figure on a decoration (frame f at x, y), with the snow or the shades of the weather
const figureHtml = (S, name, f, x, y, look, o) => frameHtml(S[name], f, x, y, o) + (look && S[name + look] ? frameHtml(S[name + look], f, x, y, { flip: o.flip }) : "");
function decorate(run, S, K) {
  const P = () => K.P;
  const drawn = [K.stallD, K.heapD, K.tableD, K.markD];
  if (!K.stallD && K.stallEls.length) K.stallD = run.decorate({
    id: "stall", zone: "top-left", w: STALL_W, h: STALL_H, inset: 6, sink: 4, reach: 16,
    pick: (cards) => cards.filter((c) => K.stallEls.includes(c.el)),
    draw: (box) => drawStall(run, S, K, box),
    grow: (box) => settleIn(run, box),
  });
  if (!K.heapD && K.P.heap) K.heapD = run.decorate({
    id: "heap", zone: "top-left", w: HEAP_BOX, h: S.door.h, inset: 4, sink: 3, reach: 10,
    pick: (cards) => cards.filter((c) => c.el === K.terrace),
    draw: (box) => {
      const h = box.h, p = P(), size = K.size, tipping = K.cook === 10;
      box.el.dataset.size = size;
      // the cook stands under the awning, before the door
      box.el.innerHTML = glow(p.lamps, 70, 24, h - 42) + frameHtml(S.door, p.lamps ? 1 : 0, 0, h - S.door.h)
        + frameHtml(S.heap, size - 1 + (p.snow ? 4 : 0), HEAP_BOX - S.heap.w, h - S.heap.h, { attrs: 'data-k="shells"', foot: true })
        + (K.cook ? figureHtml(S, "cook", K.cook, -2, h - S.cook.h, p.look, { attrs: 'data-k="cook"' })
          + frameHtml(S.bowl, K.bowl, tipping ? 26 : 22, h - (tipping ? 38 : 30), { attrs: 'data-k="bowl"', style: tipping ? "transform:rotate(40deg)" : "" }) : "");
    },
    grow: (box) => settleIn(run, box),
  });
  if (!K.tableD && K.P.table) K.tableD = run.decorate({
    id: "table", zone: "top-right", w: TABLE_BOX, h: 54, inset: 4, sink: 3, reach: 30,
    pick: (cards) => cards.filter((c) => c.el === K.tableEl),
    draw: (box) => {
      const h = box.h, p = P(), hot = p.parasol, from = hot ? 2 : 0;
      const top = h - S.table.h, snow = p.snow ? "Snow" : "";
      // in the wet a parasol goes up over the diners
      box.el.innerHTML = (p.hat ? frameHtml(S.parasol, 0, TABLE_BOX / 2 - S.parasol.w / 2, h - S.parasol.h + 2, { attrs: 'data-k="umbrella"' }) : "")
        + figureHtml(S, "dinerA", from, 0, h - S.dinerA.h, snow, { attrs: 'data-k="diner"' })
        + figureHtml(S, "dinerB", from, TABLE_BOX - S.dinerB.w, h - S.dinerB.h, snow, { attrs: 'data-k="diner"', flip: true })
        + glow(p.lamps, 70, 46, top - 4) + frameHtml(S.table, 0, 18, top)
        + frameHtml(S.pot, 0, 22, top - S.pot.h + 4, { attrs: 'data-k="pot"' })
        + frameHtml(S.cone, 0, 52, top - S.cone.h + 4, { attrs: 'data-k="cone"' })
        + [26, 38, 32, 44].slice(0, p.steam * 2).map((x) => frameHtml(S.wisp, 0, x, top - S.pot.h - 12, { attrs: 'data-k="steam"', style: "opacity:0" })).join("");
      endless(K, ...[...box.el.querySelectorAll('[data-k="diner"] img')].map((img, i) => run.loop(img, S.dinerA.w, hot ? 700 + i * 90 : 2200 + i * 500, 2, from)),
        // steam off the pot, a wisp at a time
        ...[...box.el.querySelectorAll('[data-k="steam"]')].map((el, i) => run.fx(el, [{ transform: "translate(0px,8px)", opacity: 0 }, { transform: "translate(1px,2px)", opacity: 0.95, offset: 0.3 }, { transform: "translate(-1px,-8px)", opacity: 0.8, offset: 0.7 }, { transform: "translate(1px,-14px)", opacity: 0 }],
          { duration: 2600, delay: i * 650, iterations: Infinity })));
    },
    grow: (box) => settleIn(run, box),
  });
  if (!K.markD && K.P.scene === "mark") K.markD = run.decorate({
    id: "chalk", zone: "top-left", w: CHALK_BOX, h: 40, inset: 6, sink: 3,
    pick: (cards) => cards.filter((c) => c.el === K.mark),
    draw: (box) => {
      const h = box.h;
      box.el.dataset.boxes = K.boxes;
      // flat on the pavement; the boxes from the end where they are set down
      box.el.innerHTML = frameHtml(S.chalk, 0, 9, h - S.chalk.h + 3, { attrs: 'data-k="chalk"' })
        + [[68, 0, 1], [72, 16, 0], [32, 0, 0]].slice(0, K.boxes).map(([x, y, f]) => frameHtml(S.box, f, K.ends.mark < 0 ? CHALK_BOX - x - S.box.w : x, h - S.box.h - y, { attrs: 'data-k="box"' })).join("");
    },
    grow: (box) => settleIn(run, box),
  });
  for (const d of drawn) redraw(d);
}
// The stall, from the end where she stands (K.ends.stall: 1 its left, -1 its
// right, all of it mirrored): books, the stallholder behind the trestle with
// nothing before him, the birdcage, then the floor lamp and the chair with a
// bear on it on the pavement until she buys them. Any other stall has goods, a
// cloth and a seller of its own. A plastic roof in the wet, a parasol in the
// heat. Packing up: 1 the goods in boxes, 2 the trestle gone.
function drawStall(run, S, K, box) {
  const h = box.h, p = K.P, first = box.card.el === K.stallEls[0], sold = K.sold, packed = K.packed, foot = h - S.stall.h, on = foot + 4;
  const back = first && K.ends.stall < 0;
  const put = (sp, f, x, y, k, o = {}) => frameHtml(sp, f, back ? STALL_W - x - sp.w : x, y, { attrs: `data-k="${k}"`, flip: back, ...o });
  const lampX = back ? STALL_W - 93 : 93, tall = first && !sold.lamp;
  let html = "";
  if (p.sheet && packed < 2) html += put(S.sheet, p.snow ? 1 : 0, 1, h - S.sheet.h, "sheet", { style: "opacity:.85" });
  if (p.parasol && packed < 1) html += put(S.parasol, 0, 12, h - S.parasol.h, "parasol");
  html += glow(p.lamps && packed < 1, 80, lampX, h - (tall ? 40 : 28));
  if (!K.gone || !first) html += figureHtml(S, first ? "holder" : "holderB", first ? K.holder : K.rest, back ? STALL_W - 21 - S.holder.w : 21, h - S.holder.h - 6, p.look, { attrs: 'data-k="holder"', flip: !back });
  if (packed < 2) html += put(first ? S.stall : S.stallB, 0, 0, foot, "trestle");
  if (!first) {
    html += put(S.booksB, 0, 1, on - S.booksB.h, "books") + put(S.horse, 0, 58, on - S.horse.h, "horse")
      + put(S.stool, 0, 80, h - S.stool.h, "stool") + put(S.redLamp, 0, 82, h - S.stool.h - S.redLamp.h + 4, "tlamp") + put(S.jug, 0, 105, h - S.jug.h, "jug");
  } else if (packed < 1) {
    html += put(S.books, 0, 1, on - S.books.h, "books");
    // the cage she has not bought yet, else the bear, which sits on the chair until then
    if (!sold.cage) html += put(S.cage, 0, 59, on - S.cage.h, "cage");
    // the floor lamp, else a small one on a box
    html += tall ? put(S.floorLamp, 0, 80, h - S.floorLamp.h, "flamp") : put(S.box, 1, 79, h - S.box.h, "stand") + put(S.tableLamp, 0, 82, h - S.box.h - S.tableLamp.h + 6, "tlamp");
    if (!sold.chair) html += put(S.chair, 0, 101, h - S.chair.h, "chair");
    html += sold.cage ? put(S.teddy, 0, 59, on - S.teddy.h, "teddy") : put(S.teddy, 0, 106, h - S.teddy.h - (sold.chair ? 0 : 12), "teddy");
  } else if (packed < 2) html += put(S.box, 0, 0, on - S.box.h, "packed") + put(S.box, 1, 53, on - S.box.h, "packed") + put(S.box, 1, 90, h - S.box.h, "packed");
  else if (!K.gone) html += put(S.box, 0, 66, h - S.box.h, "packed") + put(S.box, 1, 66, h - S.box.h - 16, "packed");
  box.el.innerHTML = html;
  const pics = (k) => [...box.el.querySelectorAll(`[data-k="${k}"] img`)];
  endless(K, ...(p.pages ? pics("books").map((img) => run.loop(img, S.books.w, 600, 3)) : []), ...(p.wind >= 2 ? pics("trestle").map((img) => run.loop(img, S.stall.w, 500, 2)) : []));
}
const redraw = (d) => d && !d.dead && DECOR.redraw(d);
const boxOn = (d, el) => (d && !d.dead ? boxesOf(d).find((b) => b.card.el === el) : null);

// ---- the cast
const PEOPLE = { hunter: { name: "hunter", speed: 85 }, holder: { name: "holder", speed: 65 } };
function person(run, S, C, ctx, kind, o = {}) {
  const look = LOOKS.of(ctx), D = PEOPLE[kind], sp = o.sprite || kind, k = look.hurry ? LOOKS.HURRY : 1;
  const a = C.actor(S[sp], D.name, {
    speed: D.speed * k, cycle: 460 / k, stand: 9,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: o.bare ? undefined : [8, -14], strips: { snow: S[sp + "Snow"], shades: S[sp + "Shades"] }, glow: 70, mouth: [8, 12] }),
  });
  return { a };
}
const pin = (m, sp, x, y, look, f = 0) => wearFrame(m.a.el, sp, x, y, look, f);
const unpin = (m, look) => m.a.el.querySelectorAll(`[data-look="${look}"]`).forEach((e) => e.remove());
// What she has: 1 the floor lamp in her hand, 2 the chair too, upside down on
// her head, 3 the birdcage too, by its ring from the other hand. In the wet
// the lampshade is her hat, under the chair.
const LADEN = [null, "hunterLaden", "hunterLaden", "hunterFull"];
function load(S, m, n, P) {
  for (const k of ["lamp", "chair", "cage", "hat"]) unpin(m, k);
  if (!n) return;
  if (n > 1) { const c = pin(m, S.chairUp, -2, P.hat ? -28 : -16, "chair"); c.parentNode.insertBefore(c, m.a.el.fr); }
  pin(m, S.floorLamp, 24, P.hat ? -10 : -16, "lamp", P.hat ? 1 : 0);
  if (P.hat) pin(m, S.shade, 6, -10, "hat");
  if (n > 2) pin(m, S.cage, -6, 25, "cage");
}
const hunterOf = (run, S, C, ctx, P, n) => {
  const m = person(run, S, C, ctx, "hunter", { sprite: n ? LADEN[n] : "hunter", bare: n > 0 && P.hat });
  load(S, m, n, P);
  if (!n && P.lamps) { pin(m, S.torch, 26, 22, "torch"); run.glow(m.a.el, 44, 36, 26); }
  return m;
};

// ---- the walk
const via = (run, side) => routeVia(run, { side, room: 56 });
// how far she reaches from her middle, px: before her and behind her, by what she will carry
const REACH = [[18, 16], [32, 18], [32, 22], [32, 26]];
// Whether a figure from l to r on a card whose top is at y, tall px up, is in
// front of any of held ({ l, r, top, foot }, px). A thing on a card below may
// touch her shoes.
const hides = (held, l, r, y, tall) => held.some((h) => r > h.l && l < h.r && y - tall < h.foot - 4 && y > h.top + (h.foot > y + 8 ? 12 : 0));
// Where to stand beside the thing it ({ l, r, y: its card's top }): { c, x, end
// (1: to the left of it, -1: to its right), near } on its own card, on her
// side first, else on the closest card (each { l, r, top }) with a spot
// where she covers nothing of held; null without one.
function standBy(cards, it, held, side, [fore, aft], tall) {
  let best = null;
  for (const c of cards) for (const end of [side, -side]) {
    const want = end > 0 ? it.l - fore - 2 : it.r + fore + 2, x = Math.min(c.r - 12, Math.max(c.l + 12, want)), dx = (want - x) * end, dy = Math.abs(c.top - it.y);
    if (dx < 0 || dx > 160 || dy > 150 || hides(held, x - (end > 0 ? aft : fore), x + (end > 0 ? fore : aft), c.top, tall)) continue;
    const cost = dx + 2 * dy + (end === side ? 0 : 40);
    if (!best || cost < best.cost) best = { c, x, end, near: dx <= 60 && dy <= 30, cost };
  }
  return best;
}
// every decoration as a thing she must not hide, from its top painted row (its roof or parasol too)
function things(K) {
  const P = K.P, roof = P.sheet || P.parasol;
  return [[K.stallD, roof ? 68 : 52], [K.heapD, 78], [K.tableD, P.hat ? 68 : 44], [K.markD, 40]]
    .flatMap(([d, tall]) => boxesOf(d).map((b) => ({ b, l: b.x, r: b.x + b.w, top: b.y + b.h - tall, foot: b.y + b.h })));
}
// how many of the boxes in all reach into the frame l to r, t to b
const inFront = (all, l, r, t, b) => all.filter((q) => q.x < r && q.x + q.w > l && q.y < b && q.y + q.h > t).length;
// Up to two more legs from (x, y) over the cards in free, none of them or of
// the jumps to them in front of a decoration (all: their boxes); the last
// one heads for the side of the screen with the clearer way out.
function onward(legs, free, all, x, y) {
  for (let n = 0; n < 2; n++) {
    let best = null;
    for (const c of free) for (const d of [1, -1]) {
      const at = c.top - (c.cap ? 2 : 0), x0 = Math.min(c.r - 26, Math.max(c.l + 26, x + d * 20)), x1 = Math.min(c.r - 26, Math.max(c.l + 26, x0 + d * 150));
      if ((x1 - x0) * d < 40 || legs.some((g) => g.c === c) || Math.abs(x0 - x) > Math.max(300, innerWidth / 2)) continue;
      if (inFront(all, Math.min(x, x0) - 30, Math.max(x, x0) + 30, Math.min(y, at) - 110, Math.max(y, at) - 4) || inFront(all, Math.min(x0, x1) - 30, Math.max(x0, x1) + 30, at - 76, at)) continue;
      const cost = Math.hypot(x0 - x, at - y) + 300 * inFront(all, d > 0 ? x1 : 0, d > 0 ? innerWidth : x1, at - 120, at + 60);
      if (!best || cost < best.cost) best = { cost, leg: { c, x0, x1, y: at } };
    }
    if (!best) return;
    legs.push(best.leg);
    x = best.leg.x1; y = best.leg.y;
  }
}
// A visit to the thing d on card el: she drops in beside it, on its card or,
// where that has no free end, on the next one (standBy), walks up to it and
// never passes in front of it or of another; afterwards she turns round, back
// along the card, and goes on over cards with nothing on them. flat: the thing
// lies on the pavement, she may stand on its edge.
// → { legs, x (the stop, on leg 0), end, near, boxed, low }, or null without such a place.
function visitTo(run, K, d, el, side, reach, flat) {
  const cards = DECOR.forPass(run.owner), it = boxOn(d, el), tall = K.P.hat ? 74 : 62;
  if (!it) return null;
  const all = things(K), held = flat ? all.filter((t) => t.b !== it) : all, boxes = all.map((t) => t.b);
  const on = cards.filter((q) => q.el === el || q.room >= 56), edge = (q) => ({ q, top: q.top, l: Math.max(q.l, 14), r: Math.min(q.r, innerWidth - 14) });
  let s = standBy(on.map(edge), { l: it.x, r: it.x + it.w, y: it.card.top }, held, side, reach, tall);
  const own = cards.find((q) => q.el === el);
  if (flat && own && (!s || s.c.q !== own)) s = { c: edge(own), x: side > 0 ? Math.max(own.l + 12, it.x) : Math.min(own.r - 12, it.x + it.w), end: side, near: true };
  if (!s) return null;
  const { x, end, near } = s, c = s.c.q;
  // back from the stop as far as the card or the next thing lets her turn round
  const fore = reach[0];
  const back = held.filter((h) => h.top < c.top && h.foot > c.top - tall && (end > 0 ? h.r <= x : h.l >= x)).map((h) => (end > 0 ? h.r + fore : h.l - fore));
  const stopAt = end > 0 ? Math.max(c.l + 20, ...back) : Math.min(c.r - 20, ...back);
  const x0 = end > 0 ? Math.min(x, Math.max(stopAt, x - 150)) : Math.max(x, Math.min(stopAt, x + 150));
  const y = c.top - (c.cap ? 2 : 0), legs = [{ c, x0, x1: x, y }];
  if (Math.abs(x - x0) > 24) legs.push({ c, x0: x, x1: x0, y });
  onward(legs, cards.filter((q) => q.room >= 56 && !boxes.some((b) => b.card.el === q.el)), boxes, x0, y);
  // no way on but in front of something: she hops down off the card where she
  // stands, or fades out there when something is right below (low)
  const last = legs[legs.length - 1], boxed = last.c === c && inFront(boxes, end > 0 ? 0 : last.x1, end > 0 ? last.x1 : innerWidth, y - 110, y) > 0;
  return { legs, x, end, near, boxed, low: hides(held, x - fore, x + fore, c.top + 34, tall) };
}

// m walks the visit v: to the stop, action there, and on. → false once halted.
async function visit(C, v, m, action, o = {}) {
  const a = m.a, ok = await groupPass(C, v.legs, [m], { side: v.end, stops: [{ leg: 0, x: v.x, action, end: v.boxed }], stand: 9, ...o });
  return ok && v.boxed ? C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y + (v.low ? 0 : 34)), opacity: 0 }], 560, "ease-in") : ok;
}

// ---- the beats
// the stallholder's frame f; in the wind his hands stay on the cloth
const holderDoes = (K, f) => { K.holder = K.rest === 9 ? f : f === 8 ? 12 : K.rest; redraw(K.stallD); };
// She bends over the books and lifts one; from the next card she only looks.
async function browse(run, C, h, box, d, near) {
  C.pose(h.a, near ? 6 : 9, d);
  if (!(await C.wait(700))) return false;
  const t = near && box && box.el.querySelector('[data-k="books"]');
  if (t) run.fx(t, [{ transform: "none" }, { transform: "translateY(-8px)" }, { transform: "none" }], { duration: 600 });
  return C.wait(700);
}
// They haggle over it (his shrug, hers), and both smile.
async function haggle(run, K, C, h, d) {
  const holds = async (hers, his, ms) => { C.pose(h.a, hers, d); holderDoes(K, his); return C.wait(ms); };
  if (!(await holds(9, 7, 900)) || !(await holds(7, 9, 900)) || !(await holds(8, 8, 300))) return false;
  nod(run, h.a);
  return C.wait(1100);
}
// A coin to the stallholder, and the thing hops from the stall into her hands.
async function buy(run, S, K, C, h, box, what, n) {
  if (box) {
    const at = (x) => (K.ends.stall < 0 ? box.x + STALL_W - x : box.x + x), foot = box.y + box.h, c = C.actor(S.coin, "coin");
    C.place(c, h.a.x + h.a.d * 8, h.a.y - 20, 1);
    C.pose(c, { from: 0, n: 2, ms: 180 });
    const ok = await C.lob(c, at(40), foot - 28, 18, { up: 300, down: 300 });
    C.pose(c, 0); // its spin ends with it
    c.el.remove();
    if (!ok) return false;
    const from = { x: at(what === "chair" ? 113 : what === "cage" ? 69 : 93), y: what === "cage" ? foot - 24 : foot };
    K.sold[what] = true; holderDoes(K, 9); // paid: he stands easy again
    if (!(await C.toss(what === "lamp" ? S.floorLamp : S[what], 0, from, { x: h.a.x + h.a.d * { lamp: 16, chair: -4, cage: -16 }[what], y: h.a.y - { lamp: 16, chair: 42, cage: 0 }[what] }, 30, 600))) return false;
  }
  C.swap(h.a, S[LADEN[n]]);
  unpin(h, "torch");
  if (K.P.hat) unpin(h, "umbrella");
  load(S, h, n, K.P);
  C.pose(h.a, 8);
  return C.wait(700);
}
// The cook tips a bowlful onto the heap; the shells fly up and settle. The
// cook stands easy again afterwards, also when a scroll cuts the tip short.
async function tip(run, S, K, C, size) {
  const cook = (f, bowl) => { K.cook = f; K.bowl = bowl; redraw(K.heapD); };
  const done = await (async () => {
    if (!(await C.wait(1400))) return false;
    cook(10, 0);
    const box = firstBox(K.heapD);
    if (box) {
      const top = box.y + box.h - 2 * HEAPS[size - 1][1];
      for (let k = 0; k < 4; k++) {
        C.toss(S.shell, k % 2, { x: box.x + 40, y: box.y + box.h - 30 }, { x: box.x + HEAP_BOX - 54 + k * 8 - 12, y: top + 8 }, 22, 500, { wait: k * 140, spin: 180 });
      }
    }
    return C.wait(1000);
  })();
  K.size = size;
  cook(done ? 7 : 9, 1);
  if (!done) return;
  const s = boxOn(K.heapD, K.terrace), el = s && s.el.querySelector('[data-k="shells"]');
  if (el) run.fx(el, [{ transform: "scale(1)" }, { transform: "scale(1.04,.96)" }, { transform: "scale(1)" }], { duration: 400 });
  await C.wait(700);
  cook(9, 1);
}
// Friday: the stallholder sets a box down on the chalked pitch, and once he
// has gone on the hunter comes to look, shrugs and smiles.
async function markScene(run, S, K, ctx, side) {
  const v = visitTo(run, K, K.markD, K.mark, K.ends.mark || side, [30, 20], true);
  if (!v) return stroll(run, S, K, ctx, side);
  if (v.end !== K.ends.mark) { K.ends.mark = v.end; redraw(K.markD); }
  return castPass(run, { side, legs: v.legs }, async (C) => {
    const s = person(run, S, C, ctx, "holder"), go = (m, action) => visit(C, v, m, action);
    pin(s, S.box, 24, 22, "box");
    const walked = go(s, async () => {
      C.pose(s.a, 6, v.end);
      if (!(await C.wait(500))) return false;
      unpin(s, "box");
      K.boxes = Math.min(3, K.boxes + 1); redraw(K.markD);
      return C.wait(800);
    });
    if (!(await C.wait(6000))) return;
    const h = hunterOf(run, S, C, ctx, K.P, 0);
    await Promise.all([walked, go(h, async () => {
      C.pose(h.a, 7, v.end);
      if (!(await C.wait(1100))) return false;
      C.pose(h.a, 8);
      return C.wait(1200);
    })]);
  });
}
// The hunter's visit: the stall or the heap, by scene.
async function visitScene(run, S, K, ctx, side) {
  const P = K.P, sc = P.scene, el = K.stallEls[0], toStall = !!el && !atHeap(sc), n = sc === "rummage" ? 1 : sc === "finds" ? 3 : P.has;
  const v = toStall ? visitTo(run, K, K.stallD, el, K.ends.stall || side, REACH[n]) : visitTo(run, K, K.heapD, K.terrace, side, REACH[n]);
  if (!v) return stroll(run, S, K, ctx, side);
  if (toStall && v.end !== K.ends.stall) { K.ends.stall = v.end; redraw(K.stallD); }
  return castPass(run, { side, legs: v.legs }, async (C) => {
    const h = hunterOf(run, S, C, ctx, P, P.has), d = v.end, stall = () => boxOn(K.stallD, el);
    // empty-handed she goes right up to the stall, and a step back with a lamp in her hand
    const step = n && !P.has && v.near ? d * (REACH[n][0] - REACH[0][0]) : 0;
    const trade = async (...finds) => {
      if (step && !(await C.walk(h.a, v.legs[0], h.a.x + step))) return false;
      if (!(await browse(run, C, h, stall(), d, v.near)) || !(await haggle(run, K, C, h, d))) return false;
      if (step) {
        const x0 = h.a.x;
        C.pose(h.a, -1, d);
        h.a.x -= step;
        if (!(await C.move(h.a.el, [C.at(h.a, x0, h.a.y), C.at(h.a, h.a.x, h.a.y)], 450))) return false;
        C.pose(h.a, 8, d);
      }
      for (const [what, k] of finds) if (!(await buy(run, S, K, C, h, stall(), what, k))) return false;
      return true;
    };
    const look = async (ms) => { C.pose(h.a, 10, d); return C.wait(ms); };
    const beats = {
      // no bargain yet: she only looks, by hand, by her pocket lamp, at a lamp like her own
      early: async () => (await browse(run, C, h, stall(), d, v.near)) && (C.pose(h.a, 9, d), nod(run, h.a), C.wait(1300)),
      keen: async () => {
        const t = h.a.el.querySelector('[data-look="torch"]');
        C.pose(h.a, 9, d);
        if (t) { t.style.transformOrigin = "0 50%"; run.fx(t, [0, 26, -20, 18, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 2800, easing: "ease-in-out" }); }
        return (await C.wait(2900)) && browse(run, C, h, stall(), d, v.near);
      },
      lamps: async () => (await look(2000)) && (C.pose(h.a, 9, d), nod(run, h.a), C.wait(1300)),
      rummage: () => trade(["lamp", 1]), finds: () => trade(["chair", 2], ["cage", 3]),
      mussels: async () => (await look(2600)) && (C.pose(h.a, 8, d), C.wait(900)),
      heap: async () => {
        if (!(await look(2200))) return false;
        // so far up that the chair on her head sways
        const c = h.a.el.querySelector('[data-look="chair"]');
        if (c) run.fx(c, [0, -8, 6, -3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 900 });
        return (await C.wait(1600)) && (C.pose(h.a, 8, d), C.wait(900));
      },
      home: () => look(2400),
      fold: async () => { C.pose(h.a, toStall ? 7 : 10, d); return (await C.wait(1600)) && (C.pose(h.a, 8, d), C.wait(1200)); },
    };
    const work = sc === "mussels" || sc === "heap" ? tip(run, S, K, C, sc === "heap" ? 4 : 2) : sc === "fold" && toStall ? pack(run, S, K, C, ctx, stall()) : null;
    // the tip and the packing are played to their end, also when her visit is the shorter
    const [ok] = await Promise.all([visit(C, v, h, beats[sc], { slip: LOOKS.of(ctx).slip && !P.has && { frame: 5, min: 100 } }), work]);
    if (ok) await C.wait(1200);
  });
}
// Sunday dusk: the goods go into boxes, the trestle goes, and the stallholder
// carries the last box off. The stall stays away while the scene repeats.
async function pack(run, S, K, C, ctx, box) {
  for (let k = 1; k <= 2; k++) {
    K.holder = 6; redraw(K.stallD);
    if (!(await C.wait(k === 1 ? 3000 : 1800))) return;
    K.packed = k; K.holder = 9; redraw(K.stallD);
    if (k === 2) K.folded = true;
    if (!(await C.wait(700))) return;
  }
  const d = K.ends.stall, m = person(run, S, C, ctx, "holder"), c = box.card, y = box.y + box.h - 2;
  C.place(m.a, d > 0 ? box.x + 41 : box.x + STALL_W - 41, y, d);
  K.gone = true; redraw(K.stallD);
  pin(m, S.box, 24, 22, "box");
  pin(m, S.box, 24, 4, "box", 1);
  // away from her, down off the end of the card
  if (await C.walk(m.a, { c, y }, d > 0 ? Math.max(m.a.x, c.r - 16) : Math.min(m.a.x, c.l + 16))) {
    await C.move(m.a.el, [{ ...C.at(m.a, m.a.x, y), opacity: 1 }, { ...C.at(m.a, m.a.x + d * 30, y + 26), opacity: 0 }], 600, "ease-in");
  }
}
// no cards: along the bottom edge with what she has
function stroll(run, S, K, ctx, side) {
  return castPass(run, { side, legs: null }, async (C) => {
    const h = hunterOf(run, S, C, ctx, K.P, K.P.has || (K.P.scene === "rummage" ? 1 : 0));
    await C.stroll(h.a, side, 9000);
  });
}

async function play(run, ctx) {
  const S = sprites(), P = plan(ctx);
  const K = run.bl || (run.bl = { terraceSet: new Set(), tableSet: new Set(), stallSet: new Set(), moreSet: new Set(), markSet: new Set(), loops: new Set(), ends: {}, n: 0 });
  K.n++;
  if (P.scene !== "fold") K.folded = false;
  Object.assign(K, {
    P, size: P.scene === "heap" ? 4 : P.scene === "mussels" ? 1 : P.heap, cook: P.scene === "heap" || P.scene === "mussels" ? 9 : 0, bowl: 0,
    rest: P.wind >= 2 ? 11 : 9, holder: P.wind >= 2 ? 11 : 9, sold: { lamp: P.has > 0, chair: P.has > 1, cage: P.has > 2 }, packed: 0, gone: false, boxes: (K.boxes || 0) % 3 || 1,
  });
  if (!(await run.settle(1500))) return;
  refresh(run, K);
  decorate(run, S, K);
  if (!(await run.sleep(600))) return;
  const side = K.n % 2 ? 1 : -1;
  if (P.scene === "quiet") {
    const lg = via(run, side);
    await castPass(run, { side, legs: lg }, async (C) => {
      const h = hunterOf(run, S, C, ctx, P, 0);
      if (!lg) return C.stroll(h.a, side, 9000);
      return groupPass(C, lg, [h], { side, stand: 9 });
    });
  } else if (P.scene === "mark") await markScene(run, S, K, ctx, side);
  else await visitScene(run, S, K, ctx, side);
  await run.sleep(1500);
}

defineSeason({
  id: "braderie-de-lille-fr",
  name: "Braderie de Lille",
  since: "0.3.4",
  aka: ["la Grande Braderie"],
  cultures: ["france"],
  region: ["Hauts-de-France"],
  // the Saturday before the first Sunday of September, and that Sunday
  date: DATE.weekdayOnOrAfter(9, 1, 0, 2, -1),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    actor: { name: "the bargain hunter", select: '[data-sf-actor="hunter"]' },
    decor: { name: "the pavement stall", id: "stall", min: 1 },
  },
  internals: { ART, BL_PAL, sceneOf, heapOf, plan, standBy, REACH },
});
} // end of the show's own code
}

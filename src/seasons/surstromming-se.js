// surstromming-se: the third Thursday of August (a garden table; the host opens a small round tin, a green-grey cloud comes out, the old woman breathes it in, a polite guest from the south leans out behind his flowers, takes a bite and ends by folding his own)
//
// The dish is loved and the joke is on politeness: the guest always ends by
// liking it. The fish is fermented, the tin is flat and never bulges, there
// is no fly, nobody is sick or runs, no glass is lifted. The garden, the
// guest and the cat are the show's own. No umbrellas: hands fold bread, so a
// canopy stands over the table when it is wet. With no card for it three
// walk in file along the bottom with the shut tin.

// ---- art
const SS_PAL = {
  ...PAL,
  H: "#8d5a3b", B: "#2a1a12", m: "#b0605a", F: "#f0c85c", f: "#b9872c", Z: "#e9ebef", z: "#989ead",
  J: "#474a5c", G: "#3f8f55", I: "#f1e2b4", i: "#c3a566", W: "#a4703f", T: "#f6f1e2", t: "#d3c9ae",
  O: "#e8862e", D: "#b35a17", V: "#dfe3ec", P: "#fbfbf7", q: "#8fa0bd", M: "#e2679c", N: "#7a63c9",
  1: "#6d4f86", 2: "#4a5d80", 3: "#3d716c", 4: "#8a6a48",
  5: "#a3ae7e", 6: "#66744a", 7: "#8fbf62", 8: "#477a30", h: "#5a6273",
  X: "#4a2a18", Y: "#a86a48", U: "#e0a577", // closed eyes: a skin shade, dark and light skin
};
const KW = 40, KH = 34, KC = 20; // a figure's grid, its middle column; the ground is the last row
const FOLK = {
  host: { skin: "s", hair: "F", sh: 18, hip: 26, head: 9, half: 6, up: 4, low: 4, coat: "1" },
  old: { skin: "s", hair: "Z", sh: 22, hip: 28, head: 8, half: 4, up: 3, low: 4, coat: "2" },
  child: { skin: "s", hair: "F", sh: 23, hip: 28, head: 8, half: 3, up: 3, low: 4, coat: "3" },
  guest: { name: "guest", skin: "H", hair: "B", sh: 13, hip: 23, head: 9, half: 5, up: 5, low: 5, coat: "4" },
};

// ---- things in hands (rows; the anchor is the pixel that sits in the hand)
const TIN_SHUT = [".........", "yyyyyyyyy", "hhhhhhhhh", "rrrrrrrrr"];
const TIN_AJAR = [".......yy", "....yyy..", ".kkk.....", "hhhhhhhhh", "rrrrrrrrr"];
const TIN_OPEN = ["......yyy", ".....yy..", "zZqzZqzZh", "hhhhhhhhh", "rrrrrrrrr"];
const TIN_EMPTY = ["......yyy", ".....yy..", "kkkkkkkkh", "hhhhhhhhh", "rrrrrrrrr"];
const OPENER = ["hh.....", "..hh...", "....ZZ.", "..hhZhZ", "hh..ZZ."];
const FLOWERS = [".MM.nn...", "MyMMnynN.", ".MMvvnNNN", "nnvyv.NN.", "nynvyy.y.", ".nGGGGG..", "..GGGG...", "...GG....", "...GG...."];
const DROOP = [".........", ".........", ".GGG.GGG.", "G..G.G..G", "MM.GGG.NN", "MyM.G.NyN", "MM..G..NN", "....G....", "....G...."];
const BREAD = ["....IIIIIII....", "..IIIIiIIIIII..", ".IIiIIIIIIiIII.", "IIIIIIIiIIIIIII", ".IIIiIIIIIiIII.", "..IIIIIiIIIII..", "....IIIIIII...."];
const FILL = [
  BREAD,
  stamp(BREAD, [".yy.yy.", "yllyyly", ".yy.yy."], 4, 2),
  stamp(BREAD, [".yy.yy..", "yZZZZzz.", ".zzzzz.Z", ".yy.yy.."], 3, 2),
  stamp(BREAD, [".nV.nn..", "nZZnVzn.", "Vzzznzn.", ".yn.ny.."], 3, 2),
];
const HEAP_ON = stamp(FILL[2].map((r) => r), ["....nn.....", "..nnVnnn...", ".nVnnnVnn..", "nnnVnnnVnn.", "nVnnnnnnVn."], 2, -1);
const HEAPED = ["......nn.......", "....nnVnnn.....", "...nVnnnVnn....", ...HEAP_ON.slice(2)];
const KLAMMA = ["..IIIIII..", ".IIiIIIII.", "IIIIIIiIII", "nzZnzZynzn", ".IIIIIIII."];
const KLAMMA_FULL = [".nzVnznn..", "nVznnzVnz.", "IIIIIIiIII", "nyZznZyznn", ".IIIIIIII."];
const BIT = ["..IIIII...", ".IIiIII...", "IIIIIIiI..", "nyZZnZyn..", ".IIIIII..."];
const SMALL = ["..III.....", ".IIiI.....", "IIIII.....", "nyZZn.....", ".III......"];
const HALF = [".III.", "IIIII", "nyZyn", ".III."];
const BAG = [".aaaaa.", "lllllll", "lllllll", "lllllll", "lllllll", "lllllll", ".lllll."];
const POTATOES = ["..yy..yy..", ".yllyyyly.", "yyyylyyyyy", "vvvvvvvvvv", ".vvvvvvvv."];
const STACK = [...Array.from({ length: 17 }, (_, i) => (i % 2 ? ".iiiiiiiiiiii." : i % 4 ? "IIIIIIIIIIIIII" : ".IIIIIIIIIIII.")), "..vvvvvvvvvv.."];
const CLOTH = ["TTTTTT", "tttttt", "TTTTTT", "TTTTTT"];
const TRAY = ["..nnn.....gg.....", "..nnn.gg..gg.....", "..nnn.gg..gg.....", "aaaaaaaaaaaaaaaaa", ".aaaaaaaaaaaaaaa."];
const FORK = ["ZZZZz.", "....h.", "....h."];
const ITEMS = {
  tin: [TIN_SHUT, 4, 2], ajar: [TIN_AJAR, 4, 3], open: [TIN_OPEN, 4, 3], opener: [OPENER, 1, 3],
  flowers: [FLOWERS, 4, 7], droop: [DROOP, 4, 8],
  bread: [FILL[0], 7, 3], fill1: [FILL[1], 7, 3], fill2: [FILL[2], 7, 3], fill3: [FILL[3], 7, 3], heaped: [HEAPED, 7, 5],
  klamma: [KLAMMA, 4, 3], full: [KLAMMA_FULL, 4, 3], bit: [BIT, 3, 3], small: [SMALL, 2, 3], half: [HALF, 2, 2],
  bag: [BAG, 3, 0], potatoes: [POTATOES, 5, 3], stack: [STACK, 6, 15], cloth: [CLOTH, 2, 0], tray: [TRAY, 8, 3], fork: [FORK, 2, 1],
};

// ---- poses. Front view unless v "s" (side, facing right: the walks). L/R: [elbow dx, dy, hand dx, dy] from
// the shoulder (side view: R the near arm, L the far one). items: [name, "L"|"R", dx, dy, behind].
const rest = { L: [-1, 3, -1, 7], R: [1, 3, 1, 7] };
const POSES = { host: {}, old: {}, child: {}, guest: {} };
const fp = (who, name, o = {}) => { POSES[who][name] = { v: "f", ...rest, items: [], ...o }; };
const sp = (who, name, o = {}) => { POSES[who][name] = { v: "s", R: [0, 4, 1, 7], items: [], ...o }; };
const walks = (who, name, o = {}) => { for (let i = 0; i < 4; i++) sp(who, name + i, { leg: i, ...o }); };
for (const who of Object.keys(POSES)) {
  walks(who, "walk");
  sp(who, "still");
  fp(who, "stand");
  fp(who, "look", { dx: 1, eyes: "r" });
  fp(who, "lookL", { dx: -1, eyes: "l" });
  fp(who, "elbows", { dy: 1, L: [-2, 3, 1, 4], R: [2, 3, -1, 4] });
}
// the host
const CARRY = { R: [2, 3, 6, 3], L: [2, 3, 6, 3], items: [["tin", "R", 1, -1]] };
walks("host", "bag", { R: [0, 4, 1, 7], items: [["bag", "R", 0, 0]] });
sp("host", "bagStill", { R: [0, 4, 1, 7], items: [["bag", "R", 0, 0]] });
sp("host", "setBag", { lean: 4, dy: 1, R: [2, 3, 4, 7], items: [["bag", "R", 0, 0]] });
sp("host", "inBag", { lean: 4, dy: 1, R: [2, 3, 4, 7] });
sp("host", "liftTin", { lean: 4, dy: 1, R: [2, 3, 4, 6], L: [2, 3, 4, 6], items: [["tin", "R", 1, -1]] });
sp("host", "gaze", { dy: 1, R: [1, 4, 5, 2], L: [1, 4, 5, 2], items: [["tin", "R", 1, -2]] });
fp("host", "gazeF", { dy: 1, eyes: "x", mouth: "smile", L: [-1, 4, 3, 4], R: [1, 4, -3, 4], items: [["tin", "L", 1, -1]] });
walks("host", "carry", CARRY);
walks("host", "open", { R: [5, 2, 10, 1], items: [["open", "R", 1, -1]] });
sp("host", "carryStill", CARRY);
sp("host", "liftHigh", { R: [3, 0, 6, -3], L: [3, 0, 6, -3], items: [["tin", "R", 1, -1]] });
sp("host", "out", { R: [5, 2, 10, 1], L: [2, 3, 3, 5], items: [["tin", "R", 1, -1], ["opener", "L", 0, 0]] });
sp("host", "set", { R: [5, 2, 10, 1], L: [3, 3, 8, 0], items: [["tin", "R", 1, -1], ["opener", "L", 0, -1]] });
sp("host", "turn", { R: [5, 2, 10, 1], L: [3, 3, 8, -1], items: [["ajar", "R", 1, -1], ["opener", "L", 0, -1]] });
sp("host", "lifted", { dx: -1, R: [5, 2, 10, 1], L: [1, 4, 2, 6], items: [["open", "R", 1, -1], ["opener", "L", 0, 0]] });
sp("host", "setDown", { lean: 3, R: [4, 3, 8, 4], L: [1, 4, 2, 6], items: [["open", "R", 1, -1], ["opener", "L", 0, 0]] });
sp("host", "freed", { lean: 3, R: [4, 3, 8, 4], L: [1, 4, 2, 6], items: [["opener", "L", 0, 0]] });
walks("host", "cloth", { R: [1, 4, 4, 3], L: [1, 4, 4, 3], items: [["cloth", "R", 0, -1]] });
sp("host", "clothStill", { R: [1, 4, 4, 3], L: [1, 4, 4, 3], items: [["cloth", "R", 0, -1]] });
sp("host", "spread", { lean: 3, R: [4, 1, 8, 1], L: [3, 3, 7, 3] });
walks("host", "tray", { R: [2, 3, 6, 3], L: [2, 3, 6, 3], items: [["tray", "R", 2, 0]] });
sp("host", "trayStill", { R: [2, 3, 6, 3], L: [2, 3, 6, 3], items: [["tray", "R", 2, 0]] });
walks("host", "pots", { R: [2, 3, 5, 3], L: [2, 3, 5, 3], items: [["potatoes", "R", 2, -1]] });
sp("host", "potsStill", { R: [2, 3, 5, 3], L: [2, 3, 5, 3], items: [["potatoes", "R", 2, -1]] });
// the child
walks("child", "pots", { R: [1, 3, 5, 2], L: [1, 3, 5, 2], items: [["potatoes", "R", 2, -1]] });
sp("child", "potsStill", { R: [1, 3, 5, 2], L: [1, 3, 5, 2], items: [["potatoes", "R", 2, -1]] });
fp("child", "nose", { dx: -1, eyes: "x", pinch: true, L: rest.L, R: [4, 2, -2, -3] });
fp("child", "noseLook", { dx: 1, eyes: "r", pinch: true, R: [4, 2, -1, -3] });
fp("child", "watch", { dx: 1, dy: 1, eyes: "r", mouth: "o" });
// the old woman
walks("old", "stack", { R: [1, 3, 5, 2], L: [1, 3, 5, 2], items: [["stack", "R", 3, 0]] });
sp("old", "stackStill", { R: [1, 3, 5, 2], L: [1, 3, 5, 2], items: [["stack", "R", 3, 0]] });
fp("old", "leanIn", { lean: -6, eyes: "l", mouth: "smile" });
fp("old", "breathe", { lean: -6, dy: -1, eyes: "x", mouth: "smile", L: [-2, 2, 1, 3], R: [2, 3, -1, 3] });
fp("old", "breathe2", { lean: -7, dy: -2, eyes: "x", mouth: "smile", L: [-2, 2, 1, 3], R: [2, 3, -1, 3] });
fp("old", "after", { dx: 2, eyes: "r", mouth: "o", R: [3, 1, 6, -1] });
fp("old", "takeBread", { lean: -2, eyes: "l", L: [-3, 2, -7, 3], R: [-1, 3, -8, 4] });
const bread = (name, item, o = {}) => fp("old", name, { dy: 1, L: [-2, 2, 0, 1], R: [2, 2, 1, 1], items: [[item, "L", 4, 0]], ...o });
bread("holdBread", "bread");
bread("putPotato", "fill1", { R: [3, 1, 3, -1] });
fp("old", "forkFish", { dy: 1, L: [-2, 2, 0, 1], R: [3, 1, 5, -2], items: [["fill1", "L", 4, 0], ["fork", "R", 0, 0]] });
bread("putFish", "fill2", { R: [2, 2, 0, 0] });
bread("putOnion", "fill3", { R: [2, 1, 1, -1] });
bread("fold", "klamma", { L: [-2, 2, 1, 1], R: [2, 2, 0, 1] });
fp("old", "give", { lean: 3, dx: 1, eyes: "r", mouth: "smile", L: [3, 3, 7, 3], R: [3, 2, 4, 2] });
fp("old", "watch", { dx: 1, eyes: "r", mouth: "smile" });
fp("old", "touch", { lean: 3, dx: 1, eyes: "r", mouth: "smile", R: [4, 1, 9, 0] });
// no, no, no: the whole head turns; then the open hand on the bread, moving it back to him
fp("old", "no", { dx: -1, turn: -1, eyes: "o", mouth: "flat" });
fp("old", "no2", { dx: 1, turn: 1, eyes: "o", mouth: "flat" });
[[2, 2, 2, 1], [3, 2, 5, 1], [4, 1, 8, 1]].forEach((R, i) => fp("old", `push${i}`, { lean: 3, dx: 1, eyes: "r", mouth: "smile", palm: true, R }));
// the guest: standing with his flowers, and on his chair (seated)
const posy = (hand, f = "flowers") => [[f, hand, 0, 0]];
walks("guest", "flw", { R: [2, 4, 5, 3], items: posy("R") });
sp("guest", "flwStill", { R: [2, 4, 5, 3], items: posy("R") });
sp("guest", "back", { lean: -3, R: [1, 4, 3, 5] });
fp("guest", "flwStand", { mouth: "smile", R: [3, 3, 4, 1], items: posy("R") });
const sit = (name, o) => fp("guest", name, { seat: true, ...o });
for (const [tag, f] of [["", "flowers"], ["D", "droop"]]) {
  const lap = f === "droop" ? { R: [2, 4, 1, 6], items: [["droop", "R", 0, 3]] } : { R: [2, 4, 3, 5], items: [["flowers", "R", 1, 0]] };
  sit("sit" + tag, { ...lap });
  sit("glad" + tag, { mouth: "smile", ...lap });
  sit("lean" + tag, { lean: 10, dx: 1, mouth: "smile", eyes: "w", brow: 2, ...lap });
  sit("smell" + tag, { dy: 1, eyes: "x", mouth: "smile", L: [-3, 3, -2, 1], items: posy("L", f) });
  sit("shield" + tag, { lean: 8, eyes: "w", brow: 2, mouth: "flat", L: [-1, 4, f === "droop" ? 5 : 4, f === "droop" ? 2 : 2], items: f === "droop" ? [["droop", "L", 1, 0]] : posy("L") });
}
// with a klämma in the hand toward her; the flowers wilt in the other, on his knee
const knee = [["droop", "R", 0, 3]];
const eat = (name, item, o = {}) => sit(name, { R: [2, 4, 1, 6], L: [-4, 3, -7, 3], items: [...knee, [item, "L", 0, 0]], ...o });
sit("reachFor", { dx: -1, eyes: "l", L: [-4, 3, -8, 2], R: [2, 4, 1, 6], items: knee });
eat("take", "klamma", { dx: -1, eyes: "l", L: [-4, 3, -8, 2] });
sit("taking", { dx: -1, eyes: "l", mouth: "smile", L: [-4, 3, -8, 2], R: [2, 4, 1, 6], items: knee });
eat("lookIt", "klamma", { dy: 2, dx: -1, eyes: "d" });
eat("lookHer", "klamma", { dx: -2, eyes: "l", mouth: "smile" });
eat("bite", "klamma", { dy: 1, mouth: "o", L: [-5, 3, -2, -2] });
eat("chew", "bit", { mouth: "chew" });
eat("chew2", "bit", { mouth: "o", dy: 1 });
eat("brow1", "bit", { brow: 1, mouth: "chew" });
eat("brow2", "bit", { brow: 2, eyes: "w", mouth: "o" });
eat("nodUp", "bit", { brow: 2, mouth: "smile", dy: -1 });
eat("nodDn", "bit", { mouth: "smile", eyes: "x", dy: 3 });
eat("bigBite", "bit", { dy: 1, mouth: "O", eyes: "x", L: [-5, 3, -2, -2] });
eat("happy", "small", { mouth: "smile", eyes: "x", L: [-3, 4, 2, 3] });
// folding his own: both hands
const own = (name, item, o = {}) => sit(name, { dy: 1, eyes: "d", L: [-3, 4, -2, 5], R: [2, 4, -4, 5], items: [[item, "L", 2, -1]], ...o });
sit("putFlowers", { dx: -1, eyes: "l", L: [-4, 4, -8, 3], items: [["droop", "L", 0, 1]] });
sit("handsEmpty", { dx: -1, eyes: "l", L: [-4, 4, -8, 3] });
sit("reachBread", { dy: 1, eyes: "l", L: [-4, 4, -8, 3] });
own("ownBread", "bread");
own("ownPotato", "fill1");
own("ownFish", "fill2");
own("ownOnion", "heaped", { mouth: "smile" });
own("ownFold", "full", { mouth: "smile" });
sit("explain", { dx: -2, eyes: "l", mouth: "o", L: [-5, 1, -6, -4], R: [2, 4, 0, 4], items: [["full", "R", 0, 0]] });
sit("explain2", { dx: -2, eyes: "l", mouth: "smile", L: [-4, 3, -9, 0], R: [2, 4, 0, 4], items: [["full", "R", 0, 0]] });
sit("ownBite", { dy: 1, mouth: "O", eyes: "x", L: [-5, 3, -2, -2], R: [2, 4, 1, 6], items: [["full", "L", 0, 0]] });
sit("ownChew", { mouth: "smile", eyes: "x", L: [-3, 4, -4, 5], R: [2, 4, 1, 6], items: [["full", "L", 0, 0]] });
// the last one
sit("lastHold", { mouth: "smile", eyes: "d", dy: 1, L: [-3, 4, -2, 4], R: [2, 4, -4, 4], items: [["klamma", "L", 2, 0]] });
sit("seen", { eyes: "w", brow: 2, dx: -1, L: [-3, 4, -2, 4], R: [2, 4, -4, 4], items: [["klamma", "L", 2, 0]] });
sit("broken", { dx: -1, eyes: "l", L: [-4, 3, -6, 3], R: [2, 4, 0, 4], items: [["half", "L", 0, 0], ["half", "R", 0, 0]] });
sit("offer", { dx: -2, lean: -3, eyes: "l", mouth: "smile", L: [-5, 2, -9, 2], R: [2, 4, 0, 4], items: [["half", "L", 0, 0], ["half", "R", 0, 0]] });
[[-4, 2, -6, 2], [-3, 3, -3, 3]].forEach((L, i) => sit(`back${i + 1}`, { dx: -1, eyes: "d", mouth: "smile", L, R: [2, 4, 0, 4], items: [["half", "L", 0, 0], ["half", "R", 0, 0]] }));
sit("kept", { mouth: "smile", eyes: "x", L: [-3, 4, -4, 4], R: [2, 4, 0, 4], items: [["half", "L", 0, 0], ["half", "R", 0, 0]] });
sit("yumA", { dy: 1, eyes: "x", mouth: "O", L: [-5, 3, -2, -2], R: [2, 4, 0, 4], items: [["half", "L", 0, 0], ["half", "R", 0, 0]] });

const EDGED = ["klamma", "full", "bit", "small", "half"];

// ---- one figure. o: FOLK entry, p a pose, w: { hot, coat, snow, hood }.
function ssFigure(who, p, w = {}) {
  const o = FOLK[who], g = grid(KW, KH), [P, H] = pen(g), sk = o.skin, side = p.v === "s";
  const seat = !!p.seat, sh = o.sh + (seat ? 2 : 0), hip = o.hip + (seat ? 1 : 0), top = sh - o.head;
  const lean = p.lean || 0, sx = (y) => Math.round((lean * Math.max(0, hip - y)) / Math.max(1, hip - top));
  const half = side ? Math.max(2, o.half - 2) : o.half;
  const coat = w.coat || w.snow || w.hood;
  const shirt = who === "host" ? "u" : who === "old" ? "r" : who === "guest" ? "n" : "G";
  const cloth = coat ? o.coat : shirt, leg = who === "old" ? "a" : who === "guest" ? "J" : who === "host" ? "J" : "u";
  // legs
  if (seat) {
    for (const c of [-4, 2]) { for (let y = hip + 1; y <= KH - 2; y++) H(KC + c, KC + c + 2, y, leg); H(KC + c - 1, KC + c + 2, KH - 1, "k"); }
    H(KC - half + 1, KC + half - 2, hip, leg); H(KC - half + 1, KC + half - 2, hip + 1, leg);
  } else if (side) {
    const i = p.leg == null ? -1 : p.leg;
    const feet = i < 0 ? [-1, 1] : [[-4, 3], [-1, 0], [3, -4], [0, -1]][i];
    feet.forEach((fx) => {
      for (let y = hip; y <= KH - 2; y++) { const k = Math.round((fx * (y - hip)) / (KH - 1 - hip)); H(KC + k - 1, KC + k, y, leg); }
      H(KC + fx - 1, KC + fx + 1, KH - 1, "k");
    });
  } else {
    for (const c of [-3, 1]) { for (let y = hip; y <= KH - 2; y++) H(KC + c, KC + c + 1, y, leg); H(KC + c - (c < 0 ? 1 : 0), KC + c + 1 + (c < 0 ? 0 : 1), KH - 1, "k"); }
  }
  // torso
  for (let y = sh; y < hip; y++) {
    const x = KC + sx(y), inset = y === sh ? 1 : 0;
    H(x - half + inset, x + half - 1 - inset, y, who === "child" && !coat && (y - sh) % 2 ? "n" : cloth);
  }
  if (who === "host") for (let y = sh + 3; y <= hip + 3; y++) { const x = KC + sx(y); H(x - (side ? 0 : 3), x + (side ? half : 3), y, "P"); P(x + (side ? half : 3), y, "q"); }
  if (who === "old") {
    if (!side && !coat) for (let y = sh + 1; y < hip; y += 2) P(KC + sx(y), y, "d");
    for (let y = hip; y <= hip + 2; y++) H(KC - half - (side ? 0 : y - hip > 0 ? 1 : 0), KC + half - 1 + (side ? 0 : y - hip > 0 ? 1 : 0), y, "a");
  }
  if (who === "guest") {
    const x = KC + sx(sh);
    if (!side) { P(x - 2, sh, "q"); P(x + 1, sh, "q"); P(x - 1, sh, sk); P(x, sh, sk); if (!coat) for (let y = sh + 2; y < hip; y += 2) P(KC + sx(y), y, "q"); }
    else P(x + 1, sh, "q");
    H(KC - half + (seat ? 0 : 1), KC + half - (seat ? 1 : 2), hip - 1, "h");
  }
  // the head
  const turn = p.turn || 0, hx = KC + sx(top + 4) + (p.dx || 0) + turn + (side ? 1 : 0), T = top + (p.dy || 0), Y = (y) => T + y, n = o.head;
  const x0 = hx - (side ? 3 : 4), x1 = hx + (side ? 3 : 4);
  H(x0 + 2, x1 - 2, Y(0), sk); H(x0 + 1, x1 - 1, Y(1), sk);
  for (let y = 2; y <= n - 3; y++) H(x0, x1, Y(y), sk);
  H(x0 + 1, x1 - 1, Y(n - 2), sk); H(x0 + 2, x1 - 2, Y(n - 1), sk);
  const hr = o.hair, eyeY = who === "guest" ? 4 : who === "host" ? 4 : 3, mouthY = n - 3;
  if (who === "guest") {
    H(x0 + 2, x1 - 2, Y(0), hr); H(x0 + 1, x0 + 1, Y(1), hr); P(x1 - 1, Y(1), hr); P(x0, Y(2), hr); P(x1, Y(2), hr); H(x0 + 2, x1 - 2, Y(-1), hr);
    if (side) for (let y = 0; y <= 4; y++) H(x0, x0 + (y < 3 ? 2 : 1), Y(y), hr);
    // a neat small beard round the chin, the mouth clear in it
    H(x0 + 2, x1 - 2, Y(n - 1), hr); P(x0 + 1, Y(n - 2), hr); P(x0 + 2, Y(n - 2), hr); P(x1 - 1, Y(n - 2), hr); P(x1 - 2, Y(n - 2), hr);
  } else {
    H(x0 + 2, x1 - 2, Y(0), hr); H(x0 + 1, x1 - 1, Y(1), hr);
    for (let y = 2; y <= 4; y++) { P(x0, Y(y), hr); if (!side) P(x1, Y(y), hr); }
    if (side) for (let y = 1; y <= 5; y++) H(x0, x0 + 2, Y(y), hr);
    if (who === "host") {
      H(x0 + 1, hx, Y(2), hr);
      for (let y = 4; y <= n + 5; y++) { const a = side ? x0 - 1 : x0 - 1 + (y > n - 1 ? 1 : 0); P(a, Y(y), y % 2 ? "F" : "f"); P(a + 1, Y(y), y % 2 ? "f" : "F"); }
      P(side ? x0 - 1 : x0, Y(n + 6), "r");
    }
    if (who === "old") { H(hx - 2, hx + 1, Y(-2), hr); H(hx - 3, hx + 2, Y(-1), hr); H(hx - 2, hx + 1, Y(0), "z"); }
    if (who === "child") {
      for (const [a, b] of [[x0, 0], [x0 - 1, 2], [x0 + 1, -1], [x0 + 3, -2], [x0 + 3, -1], [x0 + 5, -1], [x0 + 7, -2], [x0 + 6, -1], [x1, 0], [x1 + 1, 2], [x0 - 1, 4]]) P(a, Y(b), hr);
      H(x0 + 2, x1 - 2, Y(0), hr); H(x0 + 2, x0 + 5, Y(2), hr);
    }
  }
  // the face; a turned head shows hair on the side it turns from
  if (turn) for (let y = 1; y <= n - 3; y++) H(turn > 0 ? x0 : x1 - 1, turn > 0 ? x0 + 1 : x1, Y(y), hr);
  const eyes = p.eyes || "o", dark = sk === "H", fx = hx + turn;
  const eyeAt = side ? [x1 - 2] : [fx - 2, fx + 2];
  eyeAt.forEach((ex, i) => {
    const k = side ? 1 : i ? 1 : -1, y = Y(eyeY), up = who === "guest" && (p.brow === 2 || (p.brow === 1 && i === 1));
    if (eyes === "x") { H(ex - (side || k < 0 ? 1 : 0), ex + (!side && k > 0 ? 1 : 0), y, dark ? "X" : "Y"); return; }
    if (eyes === "w" || (up && eyes === "o")) { P(ex, y, "k"); P(ex + k, y, "n"); P(ex, y - 1, "n"); P(ex + k, y - 1, "n"); return; }
    const q = eyes === "l" ? -1 : eyes === "r" ? 1 : 0, yy = eyes === "d" ? y + 1 : y;
    P(ex + q, yy, "k");
    if (dark) P(ex + q + (q ? -q : k), yy, "n");
  });
  if (who === "old") for (const ex of eyeAt) { const y = Y(eyeY); P(ex - 1, y, "h"); P(ex + 1, y, "h"); P(ex, y - 1, "h"); P(ex, y + 1, "h"); if (!side) P(hx, y, "h"); }
  if (who === "guest" && !side) {
    const b = p.brow || 0;
    const brow = (a, up) => { const y = Y(up ? 0 : eyeY - (eyes === "x" ? 2 : 1)); H(a - 1, a + 1, y, "B"); if (up) H(a - 1, a + 1, y + 1, "H"); };
    brow(hx - 2, b === 2); brow(hx + 2, b >= 1);
  }
  const mc = dark ? "m" : "d", my = Y(mouthY);
  const mouth = p.mouth || "flat";
  if (side) { if (mouth === "o" || mouth === "O") P(x1, my, "k"); else P(x1, my, mc); P(x1 + 1, Y(eyeY + 1), sk); }
  else if (mouth === "smile") { P(fx - 2, my - 1, mc); H(fx - 1, fx + 1, my, mc); P(fx + 2, my - 1, mc); }
  else if (mouth === "o") { H(fx - 1, fx, my, "k"); H(fx - 1, fx, my + 1, mc); }
  else if (mouth === "O") { H(fx - 1, fx + 1, my - 1, "k"); H(fx - 1, fx + 1, my, "k"); H(fx - 1, fx + 1, my + 1, mc); }
  else if (mouth === "chew") { H(fx, fx + 2, my, mc); P(fx + 2, my + 1, mc); }
  else H(fx - 1, fx, my, mc);
  if (w.hood) for (let y = -1; y <= n - 2; y++) { P(x0 - 1, Y(y), o.coat); if (!side) P(x1 + 1, Y(y), o.coat); if (y < 1) H(x0, x1, Y(y), o.coat); if (side) H(x0 - 1, x0 + 1, Y(y), o.coat); }
  if (w.snow) { const ty = who === "old" ? -2 : who === "child" ? -1 : who === "guest" ? -1 : 0; H(x0 + 1, x1 - 1, Y(ty), "n"); H(x0 + 2, x1 - 2, Y(ty - 1), "q"); H(KC + sx(sh) - half, KC + sx(sh) - half + 2, sh, "n"); H(KC + sx(sh) + half - 3, KC + sx(sh) + half - 1, sh, "n"); }
  // arms and what they hold
  const hands = {};
  const armOf = (key, shx, a) => {
    const [ex, ey, ax, ay] = a, s = [shx + sx(sh + 1), sh + 1];
    const el = [s[0] + ex, s[1] + ey], hd = [s[0] + ax, s[1] + ay];
    hands[key] = { s, el, hd, c: w.hot ? sk : cloth === "n" ? "n" : cloth };
  };
  if (side) { armOf("L", KC - 1, p.L || [0, 4, 1, 7]); armOf("R", KC, p.R || [0, 4, 1, 7]); }
  else { armOf("L", KC - half, p.L || rest.L); armOf("R", KC + half - 1, p.R || rest.R); }
  const limb = (key) => {
    const h = hands[key], edge = cloth === "n" && !w.hot ? "q" : key === "L" && side ? "h" : null;
    const c2 = w.hot ? sk : h.c;
    line(g, h.s[0], h.s[1], h.el[0], h.el[1], h.c === sk ? cloth : h.c); line(g, h.s[0] + 1, h.s[1], h.el[0] + 1, h.el[1], h.c === sk ? cloth : h.c);
    line(g, h.el[0], h.el[1], h.hd[0], h.hd[1], c2); line(g, h.el[0] + 1, h.el[1], h.hd[0] + 1, h.hd[1], c2);
    if (edge === "q") { line(g, h.s[0], h.s[1] + 1, h.el[0], h.el[1] + 1, "q"); line(g, h.el[0], h.el[1] + 1, h.hd[0], h.hd[1] + 1, "q"); }
  };
  const hand = (key) => { const [x, y] = hands[key].hd; H(x, x + 1, y, sk); H(x, x + 1, y + 1, sk); };
  if (side && p.L) { limb("L"); hand("L"); }
  if (side && p.R) limb("R");
  if (!side) { limb("L"); limb("R"); }
  for (const [name, key, ix, iy] of p.items) {
    const [rows, ax, ay] = ITEMS[name], [hxp, hyp] = hands[key].hd;
    if (EDGED.includes(name)) rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") for (const [u, v] of [[-1, 0], [1, 0], [0, -1], [0, 1]]) P(hxp + ix - ax + i + u, hyp + iy - ay + j + v, "a"); }));
    rows.forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") P(hxp + ix - ax + i, hyp + iy - ay + j, ch); }));
  }
  // hands last, over what they hold
  if (p.pinch) { // finger and thumb on the nose: a dark edge round the hand, so that it is one on a face, the cuff under it
    const y = Y(eyeY + 1);
    [".oo.oo.", "oUUYUUo", "oUUUUUo", ".oUUUo.", "..oGGGo", "...oGGGo", "....oGGGo", ".....oGGo"].forEach((row, j) => [...row].forEach((ch, i) => { if (ch !== ".") P(hx - 3 + i, y + j, ch); }));
  } else hand("R");
  if (p.palm) { const [x, y] = hands.R.hd; H(x, x + 1, y - 1, sk); }
  if (!side || p.L) hand("L");
  return out(g);
}

// ---- things on their own
const tinSheet = [TIN_SHUT, TIN_OPEN, TIN_EMPTY].map((r) => Array(5 - r.length).fill(".........").concat(r));
// The table, w art px: bare boards, half spread, laid; laid in a gale (two frames).
function ssTable(w, state, flap = 0) {
  const g = grid(w, 11), [P, H, V] = pen(g);
  H(0, w - 1, 2, "W"); H(0, w - 1, 3, "a");
  for (const x of [3, w - 5]) for (let y = 4; y <= 10; y++) H(x, x + 1, y, "a");
  const to = state === 2 ? w : state === 1 ? w >> 1 : 0;
  if (to) {
    H(0, to - 1, 1, "T"); H(0, to - 1, 2, "T");
    for (let y = 3; y <= 8; y++) H(1, to - 2, y, "T");
    for (let x = 6; x < to - 3; x += 9) V(x, 4, 8, "t");
    H(1, to - 2, 8, "v");
    if (flap) for (let i = 0; i < 4; i++) { H(0, 3 - i, (flap > 1 ? 8 : 7) - i, "T"); H(w - 4 + i, w - 1, (flap > 1 ? 7 : 8) - i, "T"); }
  }
  return out(g);
}
// What lies on the table at his end: a plate of onion, a plate of small silver fillets.
const PLATE = [".....nn......ZZZZ..", "...nnVnnn...zzzzZZ.", "..nVnnnVnn..ZZZzzz.", "PPPPPPPPPPP.PPPPPPP", ".qqqqqqqqq...qqqqq."];
const ROUND = ["...IIIIIIII...", ".IIIiIIIIiIII.", "PPIIIIIIIIIIPP", ".qqqqqqqqqqqq."];
const ONE = ["...IIIIIIII...", "..IIiIIIIIII..", "..PPPPPPPPPP..", "...qqqqqqqq..."];
// A plain garden chair seen from the front: a slatted back, the seat at hip height, four legs.
const CHAIR = [
  "bbbbbbbbbbbbbb", "bllllllllllllb", "bbbbbbbbbbbbbb", "bb..........bb", "bb..........bb", "bbbbbbbbbbbbbb", "bllllllllllllb", "bbbbbbbbbbbbbb",
  "bb..........bb", "bb..........bb", "llllllllllllll", "aaaaaaaaaaaaaa", ".bb........bb.", ".bb........bb.", ".bb........bb.",
  ".bb........bb.", ".bb........bb.", ".bb........bb.", ".bb........bb.", ".bb........bb.",
];
// The orange cat, 18 × 14, facing right.
const CAT_WALK = [
  ["..O...............", ".O............O.O.", ".O............OOOk", ".O...........OOkOm", "..O..........OOOO.", "..OOOOOOOOOOOOOO..", "...ODOODOODOOOO...", "...OOOOOOOOOOOO...", "...OOOOOOOOOOO....", "...O.O.....O.O....", "...O..O....O..O...", "..O...O...O...O...", "..O...O...O...O...", "..n...n...n...n..."],
  ["..O...............", "..O...........O.O.", ".O............OOOk", ".O...........OOkOm", "..O..........OOOO.", "..OOOOOOOOOOOOOO..", "...ODOODOODOOOO...", "...OOOOOOOOOOOO...", "...OOOOOOOOOOO....", "....OO......OO....", "....OO......OO....", "....OO......OO....", "....OO......OO....", "....nn......nn...."],
];
const SIT = [".......O.O........", "......OOOOO.......", "......OkOkO.......", "......OOmOO.......", ".......OOO........", "......ODOOO.......", ".....OOnnOOO......", ".....OOnnOOO......", "....OOOnnOOO......", "....OOOOOOOO......", "OO..OOOOOOOO......", ".OOOOOnOOnOO......", "..................", ".................."];
const SIT_UP = [...SIT.slice(12), ...SIT.slice(0, 12)];
// Looking down and forward (mirrored: down to the left), at the tin's place.
const LOOKDOWN = fr(SIT_UP, { 2: "..................", 3: "..................", 4: "..................", 5: "..........O...O...", 6: "..........OOOOO...", 7: "......OOOOOkOOk...", 8: ".....OOnnOOOOOmO.." });
// Washing: the eyes shut, a paw with a white tip going up beside the cheek.
const WASH1 = fr(SIT_UP, { 4: "......aaOaa.......", 5: "...nn.OOmOO.......", 6: "...OO..OOO........", 7: "....OOODOOO......." });
const WASH2 = fr(SIT_UP, { 2: "...nn..O.O........", 3: "...OO.OOOOO.......", 4: "...OO.aaOaa.......", 5: "....O.OOmOO.......", 6: "....OO.OOO........" });
// On tiptoe: the body low, the nose stretched forward, one paw lifted after the other.
const TIP = [3, 12, 6, 9].map((up) => {
  const g = grid(18, 14), [P, H, V] = pen(g);
  V(0, 1, 4, "O"); P(1, 5, "O"); P(2, 6, "O"); P(3, 7, "O");
  P(13, 5, "O"); P(15, 5, "O"); H(13, 15, 6, "O"); H(3, 17, 7, "O"); P(15, 7, "k"); P(17, 7, "n");
  H(3, 16, 8, "O"); for (const x of [5, 8, 11]) P(x, 8, "D"); H(3, 13, 9, "O"); H(4, 12, 10, "O");
  for (const x of [3, 6, 9, 12]) if (x === up) { P(x + 1, 11, "O"); H(x + 2, x + 3, 11, "n"); } else { V(x, 11, 12, "O"); P(x, 13, "n"); }
  return out(g);
});
const CAT = [CAT_WALK[0], CAT_WALK[1], SIT_UP, LOOKDOWN, WASH1, WASH2, ...TIP];
const CAT_F = { walk: 0, sit: 2, look: 3, wash: 4, tip: 6 };
// The smell leaving the tin: a short wisp, three lines growing, then a small cloud on them.
const REEK = [3, 7, 11, 13].map((len, f) => {
  const g = grid(14, 20), [P] = pen(g);
  for (const [i, bx] of [2, 6, 10].entries()) if (f || i === 1) for (let y = 19; y > 19 - len + (i === 1 ? 0 : 2); y--) { const x = bx + [0, 1, 1, 0][(y + i) % 4]; P(x, y, "6"); P(x + 1, y, "5"); }
  if (f > 1) { const rx = f * 2, ry = f; const cy = 20 - len - ry + 2; for (let y = -ry; y <= ry; y++) for (let x = -rx; x <= rx; x++) if ((x / rx) ** 2 + (y / ry) ** 2 <= 1) { if ((x / (rx - 1)) ** 2 + (y / (ry - 1 || 1)) ** 2 > 1) P(7 + x, cy + y, "6"); else if ((x + y + 20) % 3) P(7 + x, cy + y, "5"); } }
  return out(g);
});
// Two hands of hers under one half of the klämma, then his hand on the other.
const MEET = [false, true].map((his) => [
  "...IIIIIIII...", "..IIiIIIIIII..", "..IIIIIIIiIII.", "..nzZnzZynzn..", "..IIIIIIIIIII.", "..aaaaaaaaaaa.",
  his ? "rrssassaaHHHnn" : "rrssass.......", his ? "rrssass.aHHHnn" : "rrssass.......",
]);
// Her hand on his arm: the red sleeve from her side, the fingers on his.
const PAT = [["rrrraass.", "rrrrasssa", "rrrraassa", ".....aaa."]];
// The cloud: three wavy lines over a small see-through cloud (dithered), r its half width.
function ssCloud(size, f, green, low) {
  const w = size, h = size + (low ? 1 : 7), g = grid(w, h), [P] = pen(g), c = green ? "7" : "5", d = green ? "8" : "6";
  const cx = (w - 1) / 2, cy = h - 5, rx = w / 2 - 0.5, ry = 4 + (size > 15 ? 1 : 0);
  const blob = (x, y) => ((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1 || (x - cx + rx / 2.2) ** 2 + (y - cy + ry - 1) ** 2 <= 9 || (x - cx - rx / 3) ** 2 + (y - cy + ry) ** 2 <= 7;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (blob(x, y)) { const edge = !blob(x - 1, y) || !blob(x + 1, y) || !blob(x, y - 1) || !blob(x, y + 1); if (edge) P(x, y, d); else if ((x + y) % 3) P(x, y, c); }
  for (const [i, bx] of [1, Math.round(cx) - 1, w - 4].entries()) for (let y = i === 1 ? 0 : 2; y < h - 10; y++) { const x = bx + [0, 1, 2, 2, 1, 0][(y + f * 2 + i * 2) % 6]; P(x, y, d); P(x + 1, y, d); }
  return out(g);
}
// In a storm: two forearms lying on the cloth, the elbows out, holding it down (C: the sleeve).
const ELBOWS = ["CC..............CC", "CCC............CCC", "CCCCCCss..ssCCCCCC", ".CCCCCss..ssCCCCC."];
const WISP = [["..6.", ".6..", "..6.", "...6", "..6.", ".6.."], [".6..", "..6.", "...6", "..6.", ".6..", "..6."]];
// Half the canopy, w wide: a front post and a back one; the other half is this one mirrored.
function ssCanopy(w) {
  const g = grid(w, 42), [, , V] = pen(g);
  V(1, 9, 41, "q"); V(2, 9, 41, "P"); V(6, 9, 33, "q");
  return out(g);
}
// Its roof, shown see-through so that the card's text stays readable; the edge lifts in a gale; snow on top.
function ssRoof(w, f, snow) {
  const g = grid(w, 42), [P, H] = pen(g);
  for (let y = 3; y <= 7; y++) { H(Math.max(0, 7 - y), w - 1, y, "P"); P(Math.max(0, 7 - y), y, "q"); }
  H(4, w - 1, 2, "q"); H(0, w - 1, 7, "q");
  for (let x = 0; x < w; x++) { const s = (w - 1 - x + (f ? 3 : 0)) % 8; if (s < 6) P(x, 8, "P"); if (s > 0 && s < 5) P(x, 9 + (f && x % 16 < 8 ? 1 : 0), "q"); }
  if (snow) { H(5, w - 1, 2, "n"); H(6, w - 1, 1, "n"); }
  return out(g);
}
const GRASS = (snow) => (snow ? ["..n......n......n...", ".nqn..n.nqn.n..nqn..", "nnnnnnnnnnnnnnnnnnnn"] : ["..G......G......e...", ".GeG..e.eGe.G..eGe.y", "GeGeGGeGeGeGeGGeGeGe"]);
const BREATH = [["..qqq..", "qqnnnqq", ".qqqqq."]];

const art = (frames, o = {}) => ({ frames, pal: SS_PAL, ...o });
const WHO = Object.keys(FOLK);
const NAMES = Object.fromEntries(WHO.map((w) => [w, Object.keys(POSES[w])]));
const OUTFITS = { plain: {}, hot: { hot: true }, coat: { coat: true }, snow: { snow: true }, rain: { hood: true } };
const sheet = (who, outfit) => NAMES[who].map((n) => ssFigure(who, POSES[who][n], OUTFITS[outfit]));
const TW = { wide: 74, narrow: 46 };
const CW = { wide: 81, narrow: 50 };
const ART = {
  ...Object.fromEntries(WHO.flatMap((who) => Object.keys(OUTFITS).map((of) => [`${who}-${of}`, art(sheet(who, of))]))),
  ...Object.fromEntries(Object.entries(TW).map(([k, w]) => [`table-${k}`, art([ssTable(w, 0), ssTable(w, 1), ssTable(w, 2), ssTable(w, 2, 1), ssTable(w, 2, 2)])])),
  ...Object.fromEntries(Object.entries(CW).map(([k, w]) => [`canopy-${k}`, art([ssCanopy(w)], { ring: false })])),
  ...Object.fromEntries(Object.entries(CW).map(([k, w]) => [`roof-${k}`, art([ssRoof(w, 0), ssRoof(w, 1), ssRoof(w, 0, true)], { ring: false })])),
  chair: art([CHAIR]), cat: art(CAT), tin: art(tinSheet), tray: art([TRAY]), stack: art([STACK]), potatoes: art([POTATOES]), bag: art([BAG]),
  plate: art([PLATE]), elbowsOld: art([ELBOWS.map((r) => r.replace(/C/g, "r"))]), elbowsChild: art([ELBOWS.map((r) => r.replace(/C/g, "G"))]), round: art([ROUND, ONE]), flowers: art([FLOWERS, DROOP]),
  cloud: art([0, 1].map((f) => ssCloud(16, f)), { ring: false }), cloudBig: art([0, 1].map((f) => ssCloud(21, f)), { ring: false }),
  cloudFog: art([0, 1].map((f) => ssCloud(16, f, true)), { ring: false }), wisp: art(WISP, { ring: false }),
  reek: art(REEK, { ring: false }), meet: art(MEET), pat: art(PAT),
  cloudLow: art([0, 1].map((f) => ssCloud(16, f, false, true)), { ring: false }), cloudBigLow: art([0, 1].map((f) => ssCloud(21, f, false, true)), { ring: false }),
  cloudFogLow: art([0, 1].map((f) => ssCloud(16, f, true, true)), { ring: false }),
  grass: art([GRASS(false), GRASS(true)]), breath: art(BREATH, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; the unit tests check it)
// The scenes of a time of day, in order, the one that opens first; the last
// one stays. Where the date has no dusk its last light lays, opens and eats.
function sceneOf(ctx) {
  if (smallHours(ctx) || ctx.phase === "dawn") return ["still"];
  if (ctx.phase === "night") return ["eat", "late"];
  if (ctx.phase === "dusk") return ["open", "eat"];
  if (ctx.phase === ctx.lastPhase) return ["lay", "open", "eat"];
  return ctx.phase === "morning" ? ["fetch"] : ["lay"];
}
// The n-th sequence (0, 1, …) of this time of day: the night eats three times before the last one.
function sceneAt(ctx, n) {
  const list = sceneOf(ctx);
  if (ctx.phase === "night" && !smallHours(ctx)) return n < 3 ? "eat" : "late";
  return list[Math.min(n, list.length - 1)];
}
function planOf(ctx) {
  const f = ctx.family, storm = f === "storm", wet = f === "rain" || storm, snow = f === "snow", cold = ctx.band === "freezing";
  const hot = Number.isFinite(ctx.temperature) ? ctx.temperature >= 25 : ctx.band === "hot";
  return {
    canopy: wet || snow, storm, snow, fog: f === "fog", wind: !wet && !snow && windOf(ctx) >= 2, hot, cold,
    outfit: snow ? "snow" : cold ? "coat" : hot ? "hot" : "plain", // at the table
    walk: snow ? "snow" : wet ? "rain" : cold ? "coat" : hot ? "hot" : "plain", // out in the open
    cloud: hot ? "cloudBig" : f === "fog" ? "cloudFog" : "cloud",
  };
}
// The stage on a card w px wide (pure): null when it is too narrow; x from the card's middle.
function stageOn(w) {
  if (w < 200) return null;
  return w >= 320
    ? { size: "wide", half: 160, table: -4, child: -142, host: -106, old: -30, give: 46, near: 60, kid: 42, guest: 96, chair: 96, empty: 140, tin: -62, stack: 6, pots: -20, plate: 48, ware: -42, left: -128, right: 156, canopy: -4 }
    : { size: "narrow", half: 100, table: -16, host: -84, old: -6, give: 8, near: 18, guest: 56, chair: 56, empty: 90, tin: -48, stack: -34, pots: -16, plate: 14, ware: -24, left: -98, right: 100, canopy: -2 };
}

// ---- the pieces of a scene
const TOP = 18; // the table top above the card's edge
const LIFT = { old: 12, child: 14 }; // who stands behind the laid table stands higher, so that hands show over it
const show = (X, a, to = 1, ms = 500, delay = 0) => X.C.move(a.el, [{ opacity: +a.el.style.opacity || 0 }, { opacity: to }], ms, "linear", delay);
function thing(X, key, name, x, y, f = 0, hidden = true) {
  const a = X.C.actor(X.S[key], name);
  X.C.place(a, x, y, 1);
  X.C.pose(a, f, 1);
  a.el.dataset.f = f;
  if (hidden) a.el.style.opacity = "0";
  X.all.push(a);
  return a;
}
const frameTo = (X, a, f) => { X.C.pose(a, f, a.d); a.el.dataset.f = f; };
function set(X, a, name, dir = a.d) {
  X.C.pose(a, NAMES[a.who].indexOf(name), dir);
  a.el.dataset.pose = name;
}
// A person on the card at x (from its middle), in a pose; behind: lifted behind the table.
function person(X, who, x, pose, o = {}) {
  const a = X.C.actor(X.S[`${who}-${o.outfit || X.P.outfit}`], who);
  a.who = who;
  a.el.dataset.outfit = o.outfit || X.P.outfit;
  X.C.place(a, X.mid + x, X.y - (o.behind ? LIFT[who] : 0), 1);
  set(X, a, pose, o.dir || 1);
  a.el.style.opacity = "0";
  X.all.push(a);
  if (X.P.cold) breathe(X, a);
  return a;
}
// Breath beside the mouth, on the side the person looks to, in the freezing band.
function breathe(X, a) {
  const { run, S, C } = X;
  const puffOut = () => {
    if (C.done || C.halted || run.dead || !a.el.isConnected) return;
    const at = actorAt(a.el);
    if (at && shown(a.el)) {
      const o = FOLK[a.who], p = POSES[a.who][a.el.dataset.pose] || POSES[a.who].stand;
      const d = p.v === "s" ? at.d : p.eyes === "l" || (p.dx || 0) < 0 ? -1 : a.who === "guest" ? -1 : 1;
      const up = (KH - (o.sh - 3 + (p.seat ? 2 : 0) + (p.dy || 0))) * 2;
      rise(run, run.stage, S.breath, at.x + d * 15 + (p.lean || 0) * 2, at.y - up + 2, { up: 6, ms: 1300, dx: d * 8, cls: "ss-breath" });
    }
    run.later(1600, puffOut);
  };
  run.later(500 + Math.random() * 900, puffOut);
}
// Walk to x (from the card's middle) in the frames name0 … name3, then stand in `stand`.
async function go(X, a, name, x, stand, speed = 44, y = a.y) {
  const { C } = X, to = X.mid + x, d = Math.sign(to - a.x) || a.d, x0 = a.x, y0 = a.y, ms = (Math.abs(to - x0) / speed) * 1000;
  C.cycle(a, NAMES[a.who].indexOf(`${name}0`), 4, 520, d);
  a.el.dataset.pose = `${name}1`;
  a.x = to;
  a.y = y;
  const ok = await C.move(a.el, [C.at(a, x0, y0), C.at(a, to, y)], Math.max(1, ms));
  if (ok) set(X, a, stand, d);
  return ok;
}
// Somebody comes in: faded in standing at an end of the card, then walks on.
async function enter(X, who, end, name, stand, o = {}) {
  const a = person(X, who, end, stand, { outfit: o.outfit, dir: end < 0 ? 1 : -1 });
  await $(show(X, a, 1, 500));
  return a;
}
const fadeOutAll = (X, ms = 700) => Promise.all(X.all.map((a) => show(X, a, 0, ms)));
const fadeInAll = (X, list, ms = 600) => Promise.all(list.filter(Boolean).map((a) => show(X, a, a.to || 1, ms)));
const ROOF = 0.45; // how solid the roof is: the card's text is read through it
const takeAway = (X, a) => { a.el.remove(); const i = X.all.indexOf(a); if (i >= 0) X.all.splice(i, 1); };
// A thing that is put down: the actor is there the moment the hand's picture loses it.
const setOn = (X, key, name, x, y, f = 0) => thing(X, key, name, X.mid + x, y, f, false);

// The canopy, the chairs, the table and what stands on it. o: state 0 bare, 2 laid; tin: 0 shut, 1 open, 2 empty.
function setTable(X) {
  const { P, at, mid, y } = X, T = {};
  if (P.canopy) {
    const half = X.S[`canopy-${at.size}`].w / 2, halves = (key, name, f) => [1, -1].map((d) => {
      const a = thing(X, key, name, mid + at.canopy - d * half, y, f);
      X.C.pose(a, f, d);
      return a;
    });
    [T.canopy, T.canopy2] = halves(`canopy-${at.size}`, "canopy", 0);
    [T.roof, T.roof2] = halves(`roof-${at.size}`, "roof", P.snow ? 2 : 0);
    T.roof.to = T.roof2.to = ROOF;
    if (P.storm) [T.roof, T.roof2].forEach((a, i) => X.C.cycle(a, 0, 2, 420, i ? -1 : 1));
  }
  T.chair = thing(X, "chair", "chair", mid + at.chair, y);
  T.empty = thing(X, "chair", "chair-empty", mid + at.empty, y);
  return T;
}
// Made after who stands behind it, so that its cloth hides their legs.
function layTable(X, T, o = {}) {
  const { P, at, mid, y } = X, state = o.state != null ? o.state : 2;
  T.table = thing(X, `table-${at.size}`, "table", mid + at.table, y, state === 2 && P.storm ? 3 : state);
  if (state === 2 && P.storm) X.C.cycle(T.table, 3, 2, 360, 1);
  if (o.things) {
    T.tray = thing(X, "tray", "tray", mid + at.ware, y - TOP);
    T.stack = thing(X, "stack", "stack", mid + at.stack, y - TOP);
    T.pots = thing(X, "potatoes", "potatoes", mid + at.pots, y - TOP);
    T.plate = thing(X, "plate", "plate", mid + at.plate, y - TOP);
  }
  if (o.tin != null) T.tin = thing(X, "tin", "tin", mid + at.tin, y - TOP, o.tin);
  return T;
}
function wispOver(X, T) {
  const w = thing(X, "wisp", "wisp", X.mid + X.at.tin, X.y - TOP - 12);
  X.C.cycle(w, 0, 2, 600, 1);
  T.wisp = w;
  return w;
}
// The cat, its feet at (x, y).
const cat = (X, x, y, pose, dir = -1) => { const a = thing(X, "cat", "cat", X.mid + x, y, CAT_F[pose]); X.C.pose(a, CAT_F[pose], dir); a.el.dataset.pose = pose; return a; };
const catSet = (X, c, pose, dir = c.d) => { X.C.pose(c, CAT_F[pose], dir); c.el.dataset.pose = pose; };
async function catGo(X, c, x, y, speed = 40, tip = false) {
  const { C } = X, to = X.mid + x, d = Math.sign(to - c.x) || c.d, x0 = c.x, y0 = c.y, ms = (Math.abs(to - x0) / speed) * 1000;
  C.cycle(c, tip ? CAT_F.tip : 0, tip ? 4 : 2, tip ? 1100 : 420, d);
  c.el.dataset.pose = tip ? "tip" : "walk";
  c.x = to; c.y = y;
  const ok = await C.move(c.el, [C.at(c, x0, y0), C.at(c, to, y)], Math.max(1, ms));
  if (ok) catSet(X, c, "sit", d);
  return ok;
}
const SEAT = 20; // the empty chair's seat above the card's edge

// ---- the scenes
// The small hours and dawn: the bare table, the cat on it looks at the tin's place.
async function still(X) {
  const { C, at, y } = X;
  layTable(X, setTable(X), { state: 0 });
  const c = cat(X, at.tin + 34, y - TOP, "sit", -1);
  await $(fadeInAll(X, X.all));
  for (let i = 0; i < 2; i++) {
    await $(C.wait(1800)); catSet(X, c, "look");
    await $(C.wait(3200)); catSet(X, c, "sit");
    await $(C.wait(1200));
  }
  catSet(X, c, "look");
  await $(C.wait(2600));
  return fadeOutAll(X);
}
// The morning of the first day of sale: the host walks in with a paper bag, takes the tin out, the cat after her.
async function errand(X) {
  const { C, at, y } = X, o = X.P.walk;
  const h = await enter(X, "host", at.left, "bag", "bagStill", { outfit: o });
  const c = cat(X, at.left - 6, y - 6, "sit", 1);
  const spot = Math.round(at.half * 0.12);
  await $(Promise.all([go(X, h, "bag", spot, "bagStill", 30), (async () => { if (!(await C.wait(1200))) return false; await $(show(X, c)); return catGo(X, c, spot - 52, y - 6, 22, true); })()]));
  await $(C.wait(500));
  set(X, h, "setBag", 1);
  await $(C.wait(700));
  const bag = setOn(X, "bag", "bag", spot + 20, y);
  bag.x = X.mid + spot + 16; C.place(bag, bag.x, y, 1);
  set(X, h, "inBag", 1);
  await $(C.wait(800));
  set(X, h, "liftTin", 1);
  await $(C.wait(700));
  set(X, h, "gaze", 1);
  await $(C.wait(1500));
  set(X, h, "gazeF", 1);
  await $(C.wait(3000));
  set(X, h, "gaze", 1);
  await $(C.wait(900));
  set(X, h, "liftTin", 1);
  await $(C.wait(600));
  set(X, h, "inBag", 1);
  await $(C.wait(600));
  takeAway(X, bag);
  set(X, h, "setBag", 1);
  await $(C.wait(500));
  set(X, h, "bagStill", 1);
  await $(Promise.all([go(X, h, "bag", at.right, "bagStill", 46), (async () => { if (!(await C.wait(900))) return false; return catGo(X, c, at.right - 46, y - 6, 34, true); })()]));
  await $(Promise.all([show(X, h, 0, 500), show(X, c, 0, 500)]));
  return true;
}
// Out at the card's end and in again, with something in her hands.
async function again(X, a, pose) {
  await $(show(X, a, 0, 500));
  set(X, a, pose, 1);
  return show(X, a, 1, 500);
}
// The afternoon: the cloth, the glasses, the potatoes, the bread higher than the old woman, the guest with flowers.
async function lay(X) {
  const { C, P, at, mid, y, D } = X, wide = at.size === "wide", o = P.outfit;
  const T = setTable(X);
  // the walkers that pass behind the table are made before it
  const k = wide ? person(X, "child", at.left, "potsStill", { dir: 1 }) : null;
  const old = person(X, "old", at.right, "stackStill", { dir: -1 });
  layTable(X, T, { state: 0 });
  await $(fadeInAll(X, [T.canopy, T.canopy2, T.roof, T.roof2, T.chair, T.empty, T.table]));
  const h = person(X, "host", at.left, "clothStill", { dir: 1 }), end = at.host + 8;
  await $(show(X, h));
  await $(go(X, h, "cloth", end, "clothStill", 50));
  set(X, h, "spread", 1);
  frameTo(X, T.table, 1);
  await $(C.wait(700));
  frameTo(X, T.table, P.storm ? 3 : 2);
  if (P.storm) C.cycle(T.table, 3, 2, 360, 1);
  await $(C.wait(700));
  // the tray with the glasses and the shut tin
  await $(go(X, h, "walk", at.left, "stand", 70));
  await $(again(X, h, "trayStill"));
  await $(go(X, h, "tray", end, "trayStill", 60));
  set(X, h, "spread", 1);
  T.tray = setOn(X, "tray", "tray", at.ware, y - TOP);
  T.tin = setOn(X, "tin", "tin", at.tin, y - TOP, D.st.opened ? 1 : 0);
  T.plate = setOn(X, "plate", "plate", at.plate, y - TOP);
  if (D.st.opened) { wispOver(X, T); await $(show(X, T.wisp)); }
  await $(C.wait(600));
  // the potatoes: the child, or the host on a short table
  const carrier = wide ? k : h;
  if (wide) { await $(go(X, h, "walk", at.host, "stand", 50)); await $(show(X, k)); } else { await $(go(X, h, "walk", at.left, "stand", 70)); await $(again(X, h, "potsStill")); }
  const potsX = at.pots;
  if (wide) {
    await $(show(X, old));
    await $(Promise.all([
      (async () => { if (!(await go(X, old, "stack", at.right - 36, "stackStill", 40))) return false; return go(X, old, "stack", at.stack + 26, "stackStill", 44, y - LIFT.old); })(),
      go(X, k, "pots", potsX - 18, "potsStill", 60, y - LIFT.child),
    ]));
  } else {
    await $(go(X, h, "pots", at.host + 8, "potsStill", 60));
    await $(show(X, old));
    await $(go(X, old, "stack", at.stack + 26, "stackStill", 50, y - LIFT.old));
  }
  set(X, carrier, "potsStill", 1);
  T.pots = setOn(X, "potatoes", "potatoes", potsX, y - TOP);
  set(X, carrier, "stand", 1);
  set(X, old, "stackStill", -1);
  await $(C.wait(300));
  T.stack = setOn(X, "stack", "stack", at.stack, y - TOP);
  set(X, old, "stand", 1);
  // the guest, glad to be there
  const g = person(X, "guest", at.right, "flwStill", { dir: -1 });
  await $(show(X, g));
  await $(Promise.all([go(X, g, "flw", at.chair, "flwStand", 48), go(X, old, "walk", at.give, "stand", 50), wide ? go(X, h, "walk", at.host, "stand", 30) : Promise.resolve(true)]));
  await $(C.wait(900));
  const tag = D.st.opened ? "D" : "";
  set(X, g, "glad" + tag, 1);
  await $(C.wait(1400));
  set(X, g, "smell" + tag, 1);
  await $(C.wait(2400));
  set(X, g, "glad" + tag, 1);
  await $(C.wait(1400));
  return fadeOutAll(X);
}
// The people round the laid table, already in their places.
function seated(X, o = {}) {
  const { at } = X, wide = at.size === "wide", T = setTable(X), who = {};
  if (wide && o.kidBehind) who.k = person(X, "child", at.kid, "stand", { behind: true });
  who.old = person(X, "old", o.oldAt != null ? o.oldAt : at.old, "stand", { behind: true });
  layTable(X, T, { things: true, tin: o.tin });
  if (wide && !o.kidBehind) who.k = person(X, "child", at.child, o.kid || "stand");
  who.h = o.noHost ? null : person(X, "host", at.host, o.host || "stand");
  who.g = person(X, "guest", at.guest, o.guest || "sit");
  return { T, ...who };
}
// In a storm those behind the table lay their elbows on the cloth.
function elbows(X, who) {
  if (!X.P.storm) return [];
  return [who.old, who.k].filter((a) => a && a.y < X.y).map((a) => {
    set(X, a, "elbows", 1);
    const e = thing(X, a === who.old ? "elbowsOld" : "elbowsChild", "elbows", a.x, X.y - TOP + 2);
    return e;
  });
}
// Under the canopy the cloud goes no higher than the roof lets it.
const underRoof = (X, y) => (X.P.canopy ? Math.max(y, X.y - (X.P.hot ? 20 : 28)) : y);
// The cloud: on its way from the tin to him, round everybody else in a wind, gone at once in a storm.
async function cloudTo(X, cl, x, y, ms) {
  const { C } = X, x0 = cl.x, y0 = cl.y, to = X.mid + x;
  y = underRoof(X, y);
  cl.x = to; cl.y = y;
  return C.move(cl.el, [C.at(cl, x0, y0), C.at(cl, to, y)], ms, "linear");
}
// Dusk: the tin is opened.
async function open(X) {
  const { C, P, at, mid, y, D } = X, wide = at.size === "wide";
  const { T, k, old, h, g } = seated(X, { host: "out", guest: "glad", kid: "nose" });
  const c = cat(X, at.empty - 4, y, "sit", -1);
  const arms = elbows(X, { old, k });
  for (const e of arms) e.el.style.opacity = "0";
  await $(fadeInAll(X, X.all.filter((a) => a !== c && !arms.includes(a))));
  await $(show(X, c, 1, 300));
  // 1: the tin held out at arm's length, the opener set to it
  await $(C.wait(900));
  set(X, h, "set", 1);
  if (P.storm) await $(fadeInAll(X, arms, 200));
  else { set(X, old, "leanIn", 1); if (k) set(X, k, "nose", 1); }
  await $(C.wait(2400));
  // 2: the lid lifts, three wavy lines and a small cloud
  set(X, h, "turn", 1);
  await $(C.wait(900));
  set(X, h, "lifted", 1);
  h.el.dataset.tin = "open";
  // out of the tin: a wisp at the lid, three lines growing, the cloud on top of them, then it drifts
  const low = P.cold ? 12 : 0, cy = y - 36 + low, mouth = at.host + 22;
  const reek = thing(X, "reek", "reek", mid + mouth, y - 28);
  await $(show(X, reek, 0.95, 300));
  for (let f = 1; f < 4; f++) { await $(C.wait(P.cold ? 700 : 450)); frameTo(X, reek, f); }
  await $(C.wait(500));
  const cl = thing(X, P.canopy ? `${P.cloud}Low` : P.cloud, "cloud", mid + mouth, underRoof(X, y - 42 + low));
  cl.el.dataset.size = P.cloud;
  X.C.cycle(cl, 0, 2, 520, 1);
  await $(Promise.all([show(X, cl, 0.92, P.cold ? 1600 : 800), show(X, reek, 0, P.cold ? 1600 : 900)]));
  takeAway(X, reek);
  await $(cloudTo(X, cl, at.tin + 8, cy - 14, P.cold ? 2400 : 1200));
  // 3: she breathes it in; he smiles, and the smile stays while the rest of him goes
  if (P.storm) {
    set(X, g, "shieldD", 1);
    await $(cloudTo(X, cl, at.empty + 80, y - 66, 1300));
    await $(show(X, cl, 0, 300));
    for (const e of arms) takeAway(X, e);
    set(X, old, "after", 1);
    takeAway(X, cl);
    await $(C.wait(4200));
    set(X, g, "leanD", 1);
    await $(C.wait(2600));
  } else {
    set(X, old, "breathe", 1);
    await $(C.wait(1000));
    set(X, g, "lean", 1);
    for (let i = 0; i < 4; i++) { set(X, old, i % 2 ? "breathe" : "breathe2", 1); await $(C.wait(1200)); }
    // 4: the cloud goes along the table, stops before him and waits
    const stop = at.guest - 34, slow = P.cold ? 1.7 : 1;
    if (P.wind) {
      await $(cloudTo(X, cl, at.tin - 34, y - 58, 1400));
      await $(cloudTo(X, cl, at.old, y - 78, 1400));
      await $(cloudTo(X, cl, at.give, y - 76, 1200));
      await $(cloudTo(X, cl, stop, y - 44 + low, 1100));
    } else {
      await $(cloudTo(X, cl, at.old + 26, y - 66 + low, 2200 * slow));
      await $(cloudTo(X, cl, stop, y - 44 + low, 2000 * slow));
    }
    set(X, old, "watch", 1);
    await $(C.wait(1200));
    set(X, g, "shield", 1);
    await $(C.wait(900));
    set(X, g, "shieldD", 1);
    await $(C.wait(4200));
  }
  D.st = { ...D.st, opened: true };
  // 5: the tin is set down, the cloud thins, the cat comes up on the empty chair
  await $(go(X, h, "open", at.tin - 22, "lifted", 24));
  h.d = 1;
  set(X, h, "setDown", 1);
  await $(C.wait(700));
  set(X, h, "freed", 1);
  T.tin = setOn(X, "tin", "tin", at.tin, y - TOP, 1);
  wispOver(X, T);
  await $(Promise.all([show(X, T.wisp, 1, 600), P.storm ? true : show(X, cl, 0.3, 1500), (async () => {
    await $(C.wait(400));
    set(X, h, "stand", 1);
    return true;
  })()]));
  if (!P.storm) await $(show(X, cl, 0, 1400));
  set(X, g, "sitD", 1);
  const from = { x: c.x, y: c.y };
  c.x = mid + at.empty; c.y = y - SEAT;
  catSet(X, c, "walk", -1);
  await $(C.move(c.el, arcFrames(from, c, 14, (px1, py) => C.at(c, px1, py)), 650, "linear"));
  catSet(X, c, "sit", -1);
  await $(C.wait(1800));
  return fadeOutAll(X);
}
// The others turn to him.
const lookAt = (X, who, how) => { if (who.h) set(X, who.h, how ? "look" : "stand", 1); if (who.k && how) set(X, who.k, who.k.x > who.g.x ? "lookL" : "noseLook", 1); };
// Dusk again and night: he is handed one (and later folds his own).
async function eatScene(X) {
  const { C, P, at, y, D } = X, wide = at.size === "wide";
  const won = !!D.st.ate;
  const who = seated(X, { host: "stand", guest: "sitD", kid: "nose", kidBehind: won, tin: 1, oldAt: won ? at.old : at.give });
  const { T, k, old, h, g } = who;
  wispOver(X, T);
  const bun = won ? setOn(X, "round", "round", at.guest - 40, y - TOP, 1) : null;
  if (bun) bun.el.style.opacity = "0";
  cat(X, at.empty, y - SEAT, "sit", -1);
  if (k && won) elbows(X, { k });
  await $(fadeInAll(X, X.all));
  await $(C.wait(900));
  if (won) {
    if (k) set(X, k, "watch", 1);
    set(X, g, "putFlowers", 1);
    await $(C.wait(1000));
    setOn(X, "flowers", "flowers", at.guest - 28, y - TOP, 1);
    set(X, g, "handsEmpty", 1);
    await $(C.wait(500));
    set(X, g, "reachBread", 1);
    await $(C.wait(800));
    takeAway(X, bun);
    set(X, g, "ownBread", 1);
    await $(C.wait(1500));
    for (const p of ["ownPotato", "ownFish"]) { set(X, g, p, 1); await $(C.wait(1500)); }
    set(X, g, "ownOnion", 1);
    await $(C.wait(2400));
    set(X, g, "ownFold", 1);
    await $(C.wait(1800));
    // he explains how it is done
    if (k) set(X, k, "watch", 1);
    for (let i = 0; i < 6; i++) { set(X, g, i % 2 ? "explain2" : "explain", 1); await $(C.wait(800)); }
    set(X, g, "ownBite", 1);
    await $(C.wait(900));
    for (let i = 0; i < 2; i++) { set(X, g, "ownChew", 1); await $(C.wait(700)); set(X, g, "ownBite", 1); await $(C.wait(700)); }
    set(X, g, "ownChew", 1);
    set(X, old, P.storm ? "elbows" : "watch", 1);
    await $(C.wait(2200));
    return fadeOutAll(X);
  }
  // 1: bread, potato, fillet, onion, folded, and handed over, hands meeting
  set(X, old, "takeBread", 1);
  await $(C.wait(900));
  set(X, old, "holdBread", 1);
  await $(C.wait(1100));
  set(X, old, "putPotato", 1);
  await $(C.wait(1100));
  set(X, old, "forkFish", 1);
  await $(C.wait(900));
  set(X, old, "putFish", 1);
  await $(C.wait(1000));
  set(X, old, "putOnion", 1);
  await $(C.wait(1200));
  set(X, old, "fold", 1);
  await $(C.wait(1100));
  set(X, old, "give", 1);
  const meet = setOn(X, "meet", "meet", at.give + 18, y - 24, 0);
  set(X, g, "reachFor", 1);
  await $(C.wait(900));
  set(X, g, "taking", 1);
  frameTo(X, meet, 1);
  await $(C.wait(2200));
  takeAway(X, meet);
  set(X, g, "take", 1);
  set(X, old, "watch", 1);
  await $(C.wait(900));
  // 2: he looks at it, at her; all look at him
  set(X, g, "lookIt", 1);
  await $(C.wait(1600));
  set(X, g, "lookHer", 1);
  await $(C.wait(1500));
  lookAt(X, who, true);
  set(X, g, "lookIt", 1);
  await $(C.wait(1600));
  // 3: quite a small bite; one eyebrow, then the other
  set(X, g, "bite", 1);
  await $(C.wait(1100));
  for (let i = 0; i < 4; i++) { set(X, g, i % 2 ? "chew2" : "chew", 1); await $(C.wait(550)); }
  set(X, g, "brow1", 1);
  await $(C.wait(1800));
  set(X, g, "brow2", 1);
  await $(C.wait(1600));
  // 4: he nods, slowly then faster, a big bite; her hand on his arm, the nose let go
  for (const ms of [600, 600, 300, 300, 300]) { set(X, g, "nodDn", 1); await $(C.wait(ms)); set(X, g, "nodUp", 1); await $(C.wait(ms)); }
  set(X, g, "bigBite", 1);
  await $(C.wait(1100));
  set(X, g, "happy", 1);
  D.st = { ...D.st, ate: true };
  await $(go(X, old, "walk", at.near, "watch", 30));
  old.d = 1;
  set(X, old, "touch", 1);
  const pat = setOn(X, "pat", "pat", at.guest - 22, y - 30);
  pat.el.style.opacity = "0";
  if (k) set(X, k, "stand", 1);
  await $(show(X, pat, 1, 250));
  await $(C.wait(3000));
  return fadeOutAll(X);
}
// Night, late: the last one.
async function late(X) {
  const { C, P, at, y } = X;
  const who = seated(X, { host: "stand", guest: "sit", kid: "stand", tin: 2, oldAt: at.give });
  const { T, k, old, h, g } = who;
  T.stack.el.remove(); X.all.splice(X.all.indexOf(T.stack), 1);
  const one = thing(X, "round", "round", X.mid + at.guest - 40, y - TOP, 1);
  thing(X, "flowers", "flowers", X.mid + at.stack, y - TOP, 1);
  set(X, g, "handsEmpty", 1);
  const c = cat(X, at.empty, y - SEAT, "wash", -1);
  let washing = true;
  const wash = async () => { for (let i = 0; washing && (await C.wait(450)); i++) X.C.pose(c, CAT_F.wash + (i % 2), -1); };
  await $(fadeInAll(X, X.all));
  const washed = wash();
  await $(C.wait(1500));
  set(X, g, "reachBread", 1);
  await $(C.wait(800));
  takeAway(X, one);
  set(X, g, "ownBread", 1);
  await $(C.wait(1200));
  set(X, g, "ownFish", 1);
  await $(C.wait(1200));
  set(X, g, "lastHold", 1);
  await $(C.wait(1500));
  lookAt(X, who, true);
  set(X, old, "watch", 1);
  set(X, g, "seen", 1);
  await $(C.wait(1800));
  set(X, g, "broken", 1);
  await $(C.wait(1500));
  set(X, g, "offer", 1);
  await $(C.wait(1500));
  for (let i = 0; i < 4; i++) { set(X, old, i % 2 ? "no2" : "no", 1); await $(C.wait(650)); }
  set(X, old, "push0", 1);
  await $(C.wait(800));
  for (const i of [1, 2]) { set(X, old, `push${i}`, 1); set(X, g, `back${i}`, 1); await $(C.wait(700)); }
  await $(C.wait(500));
  set(X, g, "kept", 1);
  set(X, old, "watch", 1);
  await $(C.wait(1200));
  set(X, g, "yumA", 1);
  await $(C.wait(900));
  set(X, g, "kept", 1);
  await $(C.wait(1500));
  washing = false;
  await washed;
  return fadeOutAll(X);
}
// No card for it: the host with the shut tin, the old woman close behind, the guest some way behind.
async function march(X) {
  const { C, P, L } = X, w = innerWidth, dir = -1;
  X.y = L.y;
  X.mid = 0;
  const poses = { host: "carry", old: "walk", guest: "walk" }, gap = { host: 0, old: 40, guest: 112 };
  const list = Object.keys(poses).map((who) => {
    const a = person(X, who, w + 30 + gap[who], `${who === "host" ? "carryStill" : "still"}`, { outfit: P.walk, dir });
    a.el.style.opacity = "1";
    return a;
  });
  const [h, o, g] = list, mid = Math.round(w * 0.22);
  const walk = (a, x) => go(X, a, poses[a.who], x, a.who === "host" ? "carryStill" : "still", 52);
  if ((await Promise.all(list.map((a) => walk(a, mid + gap[a.who])))).some((ok) => !ok)) throw STOP;
  await $(C.wait(700));
  set(X, h, "liftHigh", -1);
  await $(C.wait(1200));
  set(X, g, "back", -1);
  const x0 = g.x;
  g.x += 16;
  await $(C.move(g.el, [C.at(g, x0, g.y), C.at(g, g.x, g.y)], 600));
  await $(C.wait(2200));
  set(X, h, "carryStill", -1);
  await $(C.wait(500));
  if ((await Promise.all(list.map((a) => walk(a, -40 - (112 - gap[a.who]))))).some((ok) => !ok)) throw STOP;
  return true;
}
// The grass under it all.
function garden(run, card, P) {
  const d = run.ssGarden;
  if (d && !d.dead) return d;
  return (run.ssGarden = run.decorate({
    id: "ss-garden", zone: "top", h: 6, inset: 0, sink: 2, data: { snow: P.snow },
    pick: onCardEl(card.el),
    draw: (box) => {
      const S = sprites(), g = S.grass;
      let html = "";
      for (let x = 2; x + g.w <= box.w - 2; x += g.w) html += frameHtml(g, box.data.snow ? 1 : 0, x, box.h - g.h);
      box.el.innerHTML = html;
    },
    grow: (box) => fadeIn(box, 600), leave: fadeOut,
  }));
}
function pickStage(run) {
  const els = run.ssEls || (run.ssEls = new Set());
  const cards = DECOR.forPass(run.owner), spot = { w: 240, up: 86 };
  for (const min of [320, 200]) {
    let pool = upperCards(cards, min, 0.95);
    const roomy = pool.filter((c) => c.room >= 88);
    if (roomy.length) pool = roomy;
    pool = blankFirst(pool, spot);
    const list = keepChoice(pool, els, 1, (c) => pool.some((k) => k.el === c.el), spot);
    if (list.length) return list[0];
  }
  return null;
}

const SCENES = { still, fetch: errand, lay, open, eat: eatScene, late };
async function surstromming(run, ctx) {
  if (!(await run.settle(1200))) return;
  const P = planOf(ctx), D = diaryOf(run, "ssDate", { turns: {} });
  const S = sprites(), card = pickStage(run), at = card && stageOn(card.width);
  const part = smallHours(ctx) ? "small" : ctx.phase;
  const n = D.turns[part] || 0, scene = sceneAt(ctx, n);
  const L = at ? cardLeg(card, -1, 14) : edgeLeg(-1, 40);
  return castPass(run, { legs: at ? [L] : null, speed: 60, stand: 0 }, async (C) => {
    const X = { run, ctx, P, S, C, L, D, at, all: [] };
    D.turns[part] = n + 1;
    if (!at) return march(X);
    garden(run, card, P);
    X.mid = Math.round(card.left + card.width / 2);
    X.y = card.top - (card.cap ? 2 : 0);
    await $(C.wait(200));
    await SCENES[scene](X);
    return true;
  });
}

defineSeason({
  id: "surstromming-se",
  name: "Surströmmingspremiär",
  since: "0.3.7",
  aka: ["Surströmmingsskiva"],
  cultures: ["sweden"],
  date: DATE.nthWeekday(8, 4, 3),
  region: ["Ångermanland", "Medelpad", "Hälsingland", "Västerbotten", "Norrbotten", "Jämtland"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: surstromming,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "partlycloudy", phase: "dusk" },
    actor: { name: "the guest", select: '[data-sf-actor="guest"]' },
    decor: { name: "the grass", id: "ss-garden", min: 1 },
  },
  internals: { ART, SS_PAL, POSES, NAMES, FOLK, ITEMS, TIN_SHUT, TIN_OPEN, TIN_EMPTY, ROOF, sceneOf, sceneAt, planOf, stageOn, ssFigure, sprites },
});

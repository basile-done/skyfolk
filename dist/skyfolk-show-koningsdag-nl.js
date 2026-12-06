// Skyfolk 0.2.8, show file "koningsdag-nl": built from src/seasons/koningsdag-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "koningsdag-nl";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, boxesOf, cardLeg, cast, castPass, defineSeason, dots, evening, firstBox, fr, frameHtml, glowHtml, grid, groupPass, hl, keepChoice, lazyArt, legDir, legOnCard, line, out, puff, px, rise, route, routeVia, setFrame, shadesOn, shown, snowTop, sway, wearFrame, windOf } = K;
{ // the show's own code
// koningsdag-nl: Koningsdag (King's Day), 27 April (the 26th when the 27th is a Sunday): spots claimed with tape and chalk on the eve and a blanket guarded by lamplight; on the day children in orange sell old toys from blankets on the card tops, a flag with its orange pennant on a house, tompouces and koekhappen; at dusk the blankets go home
//
// King's Day is the street market (the vrijmarkt): the one day anybody may
// sell on the street, and children sell their old toys from a blanket.
// Original characters, all in orange: the seller (a girl of about nine,
// orange hairband) and two more girls selling (seller2, seller3: other hair);
// the buyer (a boy of about six, orange cap); buyer2 (a girl with a ponytail:
// a seller, or the second child at koekhappen); the neighbour (a grown-up).
// No royalty, no crown, no fireworks; the national flag only as a small flag
// on one house (docs/DECISIONS.md, the Netherlands calendar).
// The story, by part and phase (sceneOf(); the unit tests pin it down):
//   the eve: a quiet street (its small hours come before its dawn), claiming
//     spots (dawn to afternoon), the blanket down with a chair and a lamp
//     (dusk), keeping watch by lamplight (evening);
//   the day: the night market, the neighbour dozing on the chair (small
//     hours, the night after the eve's evening), setting out (dawn), a trade
//     and a tompouce (morning), a trade and koekhappen (afternoon), packing up
//     (dusk), the walk home (evening).
// Weather (plan()): rain brings the tarpaulin and washes the chalk away (the
// tape holds), wind bricks, a storm stops the trading, snow lies on the
// tarpaulin, heat brings parasols, cold hands are rubbed; fog and the dark
// light the lamps and the windows.

// ---- art
const KD_PAL = {
  ...PAL, O: "#ff7a00", P: "#ffb366", F: "#ae1c28", B: "#21468b", T: "#5d6570", t: "#b4bcc6", C: "#e8559a",
  K: "#9a4a32", j: "#5b2c1e", Q: "#2f6fc0", q: "#79aae6", M: "#a5672e", x: "#9aa3ad",
};
// Legs: a waist row, two 2-px legs from the hips to the feet, a 3-px shoe
// on the last row; "tuck": short legs (a jump).
function legRows(W, R, hips, feet, col, shoe) {
  const g = grid(W, R), tuck = feet === "tuck", n = tuck ? R - 3 : R - 1;
  hl(g, hips[0], hips[1] + 1, 0, col(0));
  hips.forEach((h, k) => {
    const f = tuck ? h + (k ? 1 : -1) : feet[k];
    for (let y = 1; y < n; y++) { const x = Math.round(h + ((f - h) * y) / (n - 1)); hl(g, x, x + 1, y, col(y)); }
    hl(g, f, f + 2, n, shoe);
  });
  return out(g);
}
// A figure from a head, a torso (arm poses as pixel changes) and legs; low():
// a sitting or kneeling body (blank rows on top).
function figure(D) {
  const W = D.head[0].length, R = D.H - D.head.length - D.torso.length, F = D.feet;
  const up = (arm, lean) => dots([...D.head, ...D.torso], D.arms[arm] || []).map((r, y) => (lean && y < D.head.length ? "." + r.slice(0, -1) : r));
  const st = (arm, feet, lean) => [...up(arm, lean), ...legRows(W, R, D.hips, feet, D.col, D.shoe)];
  const low = (rows, base) => [...blank(W, D.H - rows.length - base.length), ...rows, ...base];
  return { up, st, low, F, walk: (arm) => [st(arm, F.a), st(arm, F.p), st(arm, F.b), st(arm, F.p), st("jump", "tuck"), st("slip", F.s)] };
}
// the seller, 14 × 18: walk 0–3, jump 4, slip 5, sit 6, sit calling 7, sit
// giving 8, sit rubbing hands 9, kneel 10, carrying 11
const SG = figure({
  H: 18, hips: [4, 8], col: () => "u", shoe: "k", feet: { a: [2, 10], p: [6, 6], b: [3, 9], s: [0, 11] },
  head: [".....OOOO.....", "....bbbbbb....", "...bbbbssss...", "...bbbssskss..", "...bbbsssss...", "...bb.ssss...."],
  torso: ["......ss......", "....OOOOOO....", "...OOOPPOOO...", "...sOOPPOOs...", "....OOOOOO...."],
  arms: {
    out: [[10, 9, "."], [10, 8, "O"], [11, 8, "O"], [12, 8, "s"]],
    call: [[10, 9, "."], [10, 7, "O"], [11, 6, "O"], [11, 5, "s"]],
    rub: [[3, 9, "."], [10, 9, "O"], [11, 9, "s"], [12, 9, "s"]],
    carry: [[3, 9, "."], [10, 9, "."], [11, 8, "O"], [12, 8, "s"], [11, 9, "s"]],
    jump: [[3, 9, "."], [10, 9, "."], [3, 7, "O"], [2, 6, "s"], [10, 7, "O"], [11, 6, "s"]],
    slip: [[3, 9, "."], [10, 9, "."], [2, 8, "O"], [1, 8, "s"], [11, 8, "O"], [12, 8, "s"]],
  },
});
const SIT14 = ["....uuuuuu....", "..uuuuuuuuuu..", ".kkuuuuuuuukk."];
const KNEEL14 = ["....uuuuuu....", "....uuuuuuu...", "..kkuuuuuu...."];
const SELLER = [...SG.walk(), ...["", "call", "out", "rub"].map((a) => SG.low(SG.up(a), SIT14)),
  dots(SG.low(SG.up(null, true), KNEEL14), [[11, 13, "."], [11, 12, "O"], [12, 13, "O"], [12, 14, "s"], [12, 15, "s"]]), SG.st("carry", SG.F.p)];
const SELLER_CARRY = SG.walk("carry"), UP_S = [0, 1, 2, 3, 4, 5, 11];
// two more girls selling (light and dark hair): a seller at every blanket
const hair = (c) => SELLER.map((f) => f.map((r) => r.replace(/b/g, c)));
// the children, 12 × 16: walk 0–3, jump 4, slip 5, hands out 6, cheer 7,
// hands behind the back 8, hop with the mouth open 9, eating 10 (buyer2:
// sit 11, sit giving 12)
const KID_ARMS = {
  out: [[2, 8, "."], [8, 8, "O"], [9, 8, "s"], [10, 8, "s"]],
  cheer: [[2, 8, "."], [8, 8, "."], [1, 6, "O"], [1, 5, "s"], [9, 6, "O"], [9, 5, "s"]],
  behind: [[8, 8, "."], [1, 8, "s"]],
  eat: [[8, 8, "."], [9, 7, "O"], [9, 6, "s"]],
  slip: [[2, 8, "."], [8, 8, "."], [1, 7, "O"], [0, 7, "s"], [9, 7, "O"], [10, 7, "s"]],
};
KID_ARMS.jump = KID_ARMS.cheer;
const kid = (head, torso, col) => figure({ H: 16, hips: [3, 7], col, shoe: "k", feet: { a: [1, 8], p: [5, 5], b: [2, 8], s: [0, 9] }, head, torso, arms: KID_ARMS });
const kidFrames = (K) => [...K.walk(), K.st("out", K.F.p), K.st("cheer", K.F.p), K.st("behind", K.F.p, true), dots(K.st("behind", "tuck", true), [[9, 4, "k"]]), K.st("eat", K.F.p)];
const BY = kid(["...OOOOO....", "..OOOOOOPP..", "..kkssss....", "..ksssks....", "..kssssss...", "...ssss....."],
  ["...OOOOO....", "..OOOPOOO...", "..sOOPOOs...", "...OOPOO...."], (y) => (y < 2 ? "l" : y < 3 ? "s" : "n"));
const BUYER = kidFrames(BY);
const B2 = kid(["...lllll....", "..lllllll...", ".bllssss....", "bb.lsssks...", "b..lssssss..", "....ssss...."],
  ["...nOOOn....", "..nOOOOOn...", "..sOOOOOs...", "..OOOOOOO..."], (y) => (y < 1 ? "O" : y < 3 ? "s" : "n"));
const SIT12 = ["...OOOOOO...", ".ssssssssss.", ".kk......kk."];
const BUYER2 = [...kidFrames(B2), B2.low(B2.up(), SIT12), B2.low(B2.up("out"), SIT12)];
// the neighbour, 14 × 22: walk 0–3, jump 4, slip 5, kneel 6, sit 7, doze 8, carrying 9
const NB = figure({
  H: 22, hips: [4, 8], col: () => "k", shoe: "a", feet: { a: [2, 10], p: [6, 6], b: [3, 9], s: [0, 11] },
  head: [".....xxxx.....", "....xxxxxx....", "....xxsssss...", "....xsskskss..", "....xsssssss..", ".....sssss....", "......ss......"],
  torso: ["....OOnnOO....", "...OOOnnOOO...", "...OOOnnOOO...", "...OPOnnOPO...", "...sOOnnOOs...", "....OOnnOO....", "....OOOOOO...."],
  arms: {
    carry: [[3, 11, "."], [10, 11, "."], [11, 10, "O"], [12, 10, "s"], [11, 11, "s"]],
    jump: [[3, 11, "."], [10, 11, "."], [2, 7, "O"], [2, 6, "s"], [11, 7, "O"], [11, 6, "s"]],
    slip: [[3, 11, "."], [10, 11, "."], [2, 9, "O"], [1, 9, "s"], [11, 9, "O"], [12, 9, "s"]],
  },
});
const SIT_N = ["....kkkkkkkk..", "..........kk..", "..........kk..", "..........kk..", "..........kk..", "..........aaa."];
const NUP = NB.up();
const NEIGHBOUR = [...NB.walk(),
  dots(NB.low(NUP, ["....kkkkkk....", "....kkkkkkk...", "....kkkkkkk...", "..aakkkkkk...."]), [[10, 15, "."], [11, 15, "O"], [11, 16, "O"], [12, 17, "O"], [12, 18, "s"], [12, 19, "s"], [12, 20, "s"]]),
  NB.low(NUP, SIT_N), NB.low([".".repeat(14), ...NUP.slice(0, 6).map((r) => "." + r.slice(0, -1)), ...NUP.slice(7)], SIT_N), NB.st("carry", NB.F.p)];
const NEIGHBOUR_CARRY = NB.walk("carry");
// the eyes (dark glasses in the heat) on the upright frames
const eyes = (f) => { for (let y = 0; y < 10; y++) { const m = /sk(?:sk)?s/.exec(f[y]); if (m) return [y, m.index, m.index + m[0].length - 1]; } return null; };

// props carried or lobbed
const TOYS = [
  [".bb.bb.", ".bbbbb.", ".bkbkb.", ".bblbb.", "..bbb..", ".bbbbb.", ".bb.bb."], // a teddy bear
  [".......", ".......", "..rrr..", ".rvvrr.", "rrrrrrr", "rrrrrrr", ".k...k."], // a toy car
  ["..OOO..", ".OOOOO.", "nnnnnnn", "OOOOOOO", "nnnnnnn", ".OOOOO.", "..OOO.."], // a ball
  [".......", "uuuuuu.", "uuuuuu.", ".yyyyyy", ".yyyyyy", "eeeeee.", "eeeeee."], // books
  ["...n...", "...nn..", "...nnn.", "...nnnn", "...k...", "lllllll", ".lllll."], // a sailing boat
  [".......", "..yyy..", "..ykyOO", "..yyy..", "yyyyyy.", "yyyyyyy", ".yyyyy."], // a rubber duck
];
const COIN = [["yyy", "ywy", "yyy"], [".y.", ".y.", ".y."]];
const TAPE = [[".TTT.", "TtTTT", "TT.TT", "TTTtT", ".TTT."]];
const CHALK = [["CCCO", "CCCO"]];
const rolledOf = (c) => [".XnnXXnnXXnnXXn.", "XkkXnnXXnnXXnnXX", "XkXkXXnnXXnnXXnn", "XkkXnnXXnnXXnnXX", ".XnnXXnnXXnnXXn."].map((r) => r.replace(/X/g, c));
const CRATE = [".........", "OOOOOOOOO", "OkPkPkPkO", "OOOOOOOOO", "OkPkPkPkO", "OOOOOOOOO"];
const TOMPOUCE = [["OOOOOOO", "nnnnnnn", "yyyyyyy", "nnnnnnn"], ["OOOOO..", "nnnnnn.", "yyyyy..", "nnnnnn."]];
const LAMP_HAND = [[".kk.", "k..k", "kkkk", "kwwk", "kwwk", "kkkk"]];
const ZED = [["nnn", ".n.", "nnn"]];

// decorations
const CLAIM = (() => {
  const c = grid(34, 6), t = grid(34, 6);
  hl(c, 0, 33, 0, "C"); hl(c, 0, 33, 5, "C");
  for (let y = 1; y < 5; y++) { px(c, 0, y, "C"); px(c, 33, y, "C"); }
  [[9, 1], [8, 2], [9, 2], [10, 2], [7, 2], [11, 2], [9, 3], [8, 4], [10, 4]].forEach(([x, y]) => px(c, x, y, "C")); // a star
  for (let x = 17; x <= 28; x++) px(c, x, x % 4 < 2 ? 2 : 3, "C"); // a squiggle
  for (const y of [0, 5]) for (let x = 3; x <= 30; x++) px(t, x, y, x % 6 === 0 ? "t" : "T");
  for (const [x, y] of [[0, 0], [1, 1], [2, 2], [2, 0], [0, 2], [33, 5], [32, 4], [31, 3], [31, 5], [33, 3], [33, 0], [32, 1], [31, 2], [31, 0], [33, 2], [0, 5], [1, 4], [2, 3], [2, 5], [0, 3]]) px(t, x, y, "T");
  const both = out(c).map((r, y) => [...r].map((ch, x) => (t[y][x] !== "." ? t[y][x] : ch)).join(""));
  return [out(c), both, out(t)];
})();
const BLANKET = (() => {
  const rug = (c) => { const g = grid(28, 5); for (let y = 2; y < 5; y++) for (let x = 1; x < 27; x++) px(g, x, y, ((x >> 1) + y) % 2 ? c : "n"); [[0, 2], [0, 4], [27, 2], [27, 4]].forEach(([x, y]) => px(g, x, y, c)); return out(g); };
  const tarp = (snow, lift) => {
    const g = grid(28, 5);
    for (let x = 0; x < 28; x++) { const up = lift && x > 20 ? Math.min(2, x - 20) : 0; for (let y = 2 - up; y < 5 - up; y++) px(g, x, y, (x + y) % 5 ? "Q" : "q"); }
    hl(g, 4, 10, 1, "Q"); hl(g, 5, 9, 0, snow ? "n" : "Q"); hl(g, 15, 22, 1, "Q"); hl(g, 16, 21, 0, snow ? "n" : "Q");
    if (snow) { hl(g, 0, 3, 2, "n"); hl(g, 11, 14, 2, "n"); hl(g, 23, 27, 2, "n"); }
    return out(g);
  };
  return [rug("O"), rug("u"), rug("r"), tarp(), tarp(true), tarp(false, true)];
})();
const TIN = [["......", "xxxxxx", "xvxxxx", "xvxxxx", "xxxxxx"], ["..y...", "xyxyxx", "xvxxxx", "xvxxxx", "xxxxxx"], [".yyy..", "xyyyyx", "xvxxxx", "xvxxxx", "xxxxxx"]];
const BRICK = [["rrrrr", "ddddd", "ddddd"]];
const PARASOL = [(() => {
  const g = grid(18, 16);
  for (let y = 0; y < 5; y++) { const hw = 3 + Math.round(y * 1.6); for (let x = 9 - hw; x < 9 + hw; x++) px(g, x, y, Math.floor((x + 18) / 3) % 2 ? "O" : "n"); }
  for (let y = 5; y < 16; y++) px(g, 9, y, "k");
  return out(g);
})()];
const LAMP = [[".kkk.", "..k..", "kkkkk", "kwwwk", "kwywk", "kwwwk", "kkkkk"]];
const CHAIR = [["x.........", "x.........", "xO........", "xO........", "xOOOOOOOOx", ".x......x.", "..x....x..", "...xxxx...", "..x....x.."]];
// a narrow house front with a step gable (x 8–21) and a flagpole slanting up
// to the left from its first floor (the pole's tip at (1, 3))
const HOUSE = (() => {
  const g = grid(22, 22);
  [[13, 16, 0], [13, 16, 1], [11, 18, 2], [11, 18, 3], [9, 20, 4]].forEach(([a, b, y]) => hl(g, a, b, y, "K"));
  for (let y = 5; y < 22; y++) { hl(g, 8, 21, y, y % 4 === 3 ? "j" : "K"); px(g, 21, y, "j"); }
  hl(g, 8, 21, 21, "j");
  const win = (x, y, h) => { for (let r = 0; r < h; r++) hl(g, x, x + 2, y + r, r && r < h - 1 ? "." : "n"); for (let r = 1; r < h - 1; r++) { px(g, x, y + r, "n"); px(g, x + 1, y + r, "k"); px(g, x + 2, y + r, "n"); } };
  win(14, 1, 3); win(10, 7, 5); win(16, 7, 5); win(10, 14, 5);
  for (let y = 15; y < 21; y++) hl(g, 16, 18, y, "e");
  px(g, 18, 18, "y");
  for (let k = 0; k < 7; k++) px(g, 7 - k, 9 - k, "n");
  px(g, 0, 2, "y");
  const day = out(g);
  return [day, day.map((r) => r.replace(/k/g, "w"))];
})();
// the flag at the pole's tip (its top right, (11, 0)): the orange pennant
// above the tricolour; 0 limp along the pole (wet), 1 a breeze, 2–3 flutter, 4 streaming
const FLAG = (() => {
  const make = (dy) => {
    const g = grid(12, 10);
    for (let x = 0; x < 12; x++) { const d = dy(x); px(g, x, d, "O"); if (x >= 6) px(g, x, d + 1, "O"); if (x >= 4) ["F", "F", "n", "n", "B", "B"].forEach((c, k) => px(g, x, d + 2 + k, c)); }
    return out(g);
  };
  const limp = grid(12, 10);
  for (let y = 0; y < 10; y++) { px(limp, 11, y, "O"); if (y < 5) px(limp, 10, y, "O"); }
  for (let y = 1; y < 9; y++) hl(limp, 4, 9, y, y < 4 ? "F" : y < 6 ? "n" : "B");
  return [out(limp), make((x) => Math.round((11 - x) / 5)), make((x) => (x % 4 < 2 ? 0 : 1) * (x < 9)), make((x) => ((x + 2) % 4 < 2 ? 0 : 1) * (x < 9)), make(() => 0)];
})();
// the koekhappen line: two posts, a sagging string; the slices hang from it
const SLICE_AT = [6, 17, 28];
const sagOf = (x) => 1 + Math.round(8 * (x / 33) * (1 - x / 33));
const LINE = (() => { const g = grid(34, 22); for (let y = 0; y < 22; y++) { px(g, 0, y, "b"); px(g, 33, y, "b"); } for (let x = 1; x < 33; x++) px(g, x, sagOf(x), "k"); return [out(g)]; })();
const SLICE = [[".k..", ".k..", "aaaa", "aMMa", "aMMa", "aMMa", "aaaa"], [".k..", ".k..", "aaaa", "aMMa", "aM..", "a...", "...."]];
const TRAY = [0, 1, 2, 3, 4].map((gone) => {
  const g = grid(20, 8);
  for (let k = gone; k < 4; k++) { hl(g, 1 + k * 5, 4 + k * 5, 0, "O"); hl(g, 1 + k * 5, 4 + k * 5, 1, "y"); hl(g, 1 + k * 5, 4 + k * 5, 2, "n"); }
  if (gone === 4) [[3, 2], [9, 2], [14, 2]].forEach(([x, y]) => px(g, x, y, "l"));
  hl(g, 0, 19, 3, "n"); hl(g, 0, 19, 4, "x");
  for (let y = 5; y < 8; y++) { px(g, 4 + (y - 5), y, "b"); px(g, 15 - (y - 5), y, "b"); }
  return out(g);
});

const KD = (frames, o) => ({ frames, pal: KD_PAL, ...o });
const body = (name, frames, upright) => ({
  [name]: KD(frames), [name + "Snow"]: KD(snowTop(frames, { rel: true }), { ring: false }),
  [name + "Shades"]: KD(shadesOn(frames, (f, i) => (upright.includes(i) ? eyes(f) : null)), { ring: false }),
});
const ART = {
  ...body("seller", SELLER, UP_S), ...body("seller2", hair("l"), UP_S), ...body("seller3", hair("o"), UP_S), ...body("buyer", BUYER, [0, 1, 2, 3, 4, 5, 6, 7, 10]),
  ...body("buyer2", BUYER2, [0, 1, 2, 3, 4, 5, 6, 7, 10]), ...body("neighbour", NEIGHBOUR, [0, 1, 2, 3, 4, 5, 9]),
  sellerCarry: KD(SELLER_CARRY), neighbourCarry: KD(NEIGHBOUR_CARRY),
  toys: KD(TOYS), coin: KD(COIN), tape: KD(TAPE), chalk: KD(CHALK), rolled: KD(["O", "u", "r"].map(rolledOf)), crate: KD([CRATE, fr(CRATE, { 0: "..bb.rr.." })]),
  tompouce: KD(TOMPOUCE), lampHand: KD(LAMP_HAND), zed: KD(ZED),
  claim: KD(CLAIM, { ring: false }), blanket: KD(BLANKET), tin: KD(TIN), brick: KD(BRICK), parasol: KD(PARASOL), lamp: KD(LAMP), chair: KD(CHAIR),
  house: KD(HOUSE), flag: KD(FLAG), line: KD(LINE), slice: KD(SLICE), tray: KD(TRAY),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
function sceneOf(ctx) {
  const day = ctx.part !== "lead", ph = ctx.phase;
  if (ph === "night") return ctx.rising === true ? (day ? "nightMarket" : "quiet") : day ? "home" : "guard";
  if (ph === "dusk") return day ? "pack" : "unroll";
  if (!day) return "claim";
  return ph === "dawn" ? "setout" : ph === "morning" ? "market" : "koek";
}
const TRADES = { nightMarket: 1, market: 1, koek: 1 };
function plan(ctx) {
  const f = ctx.family, wet = f === "rain" || f === "storm", wild = f === "storm" || f === "exceptional", scene = sceneOf(ctx);
  return {
    scene, wind: windOf(ctx),
    cover: f === "rain" || wild ? "tarp" : f === "snow" ? "tarpSnow" : "none",
    bricks: f === "storm" ? 3 : windOf(ctx) >= 2 ? 2 : 0,
    trades: wild ? 0 : TRADES[scene] || 0,
    koek: !wild,
    chalk: wet ? "wash" : "keep",
    parasol: ctx.band === "hot" && !wet && f !== "snow",
    lamps: ctx.phase === "night" || ctx.phase === "dusk" || f === "fog",
    cold: ctx.band === "freezing" || ctx.band === "cold",
    frost: ctx.band === "freezing",
    storm: f === "storm", wave: f === "exceptional",
    sweet: ctx.band === "warm" || ctx.band === "hot",
  };
}
// The toys on stall i when the scene starts; the toys set out during it;
// the tompouces on the tray.
const STOCK = { nightMarket: 0, setout: 0, market: 4, koek: 2, pack: 1, home: 0, unroll: 0, guard: 2, quiet: 0, claim: 0 };
function stockOf(ctx, i = 0) {
  const s = sceneOf(ctx);
  return (s === "nightMarket" || s === "setout") && i ? 2 : STOCK[s];
}
const setOutOf = (scene) => ({ nightMarket: 3, setout: 3, unroll: 2 })[scene] || 0;
function trayOf(ctx) {
  return ctx.part === "lead" ? 0 : ({ dawn: 4, morning: 3, afternoon: 1 })[ctx.phase] || 0;
}
// The claims done when a window of the eve opens (later ones are claimed in it).
function claimedOf(ctx) {
  const s = sceneOf(ctx);
  return s === "quiet" ? 0 : s !== "claim" ? 3 : ({ dawn: 0, morning: 1 })[ctx.phase] ?? 2;
}

// ---- the cast
const KINDS = {
  seller: { name: "seller", sit: 6, call: 7, out: 8, rub: 9, kneel: 10, carry: 11, stand: 1, um: [4, -14], seat: 8, mouth: [6, 8], hand: [18, 18] },
  buyer2: { name: "buyer2", sit: 11, call: 12, out: 12, rub: 11, kneel: 11, stand: 1, um: [0, -16], seat: 6, mouth: [5, 9], hand: [13, 8] },
  buyer: { name: "buyer", out: 6, cheer: 7, lean: 8, hop: 9, eat: 10, stand: 1, um: [0, -16], mouth: [5, 9], hand: [13, 8] },
  neighbour: { name: "neighbour", kneel: 6, sit: 7, doze: 8, carry: 9, stand: 1, um: [4, -10], mouth: [6, 8], hand: [18, 22] },
};
for (const n of ["seller2", "seller3"]) KINDS[n] = { ...KINDS.seller, name: n };
const ROOM = 72;
function member(run, S, C, ctx, kind, o = {}) {
  const D = KINDS[kind], look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const um = o.seated ? [D.um[0], D.um[1] + D.seat] : D.um;
  const a = C.actor(S[kind], D.name, {
    speed: 70 * k * (kind === "neighbour" ? 0.85 : 1), cycle: 480 / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: um, strips: o.seated ? { snow: S[kind + "Snow"] } : { snow: S[kind + "Snow"], shades: S[kind + "Shades"] }, glow: 70, mouth: D.mouth }),
  });
  return { a, K: D, kind };
}
const pin = (m, sp, x, y, look, f = 0) => wearFrame(m.a.el, sp, x, y, look, f);
const lampOn = (run, S, m) => { pin(m, S.lampHand, 2, 22, "lamp"); run.glow(m.a.el, 50, 8, 30); };
const unpin = (m, look) => m.a.el.querySelectorAll(`[data-look="${look}"]`).forEach((e) => e.remove());

// ---- the cards: up to three spots (claims, then blankets), a card for the
// house and one for the tray or the line, kept for the window
const atOf = (K, el) => K.at.get(el) || 0.55;
function refresh(run, K) {
  const cards = DECOR.forDecor(run.owner);
  K.spots = keepChoice(cards, K.spotSet, 3, (c) => c.width >= 140).map((c) => c.el);
  const free = (c) => !K.spotSet.has(c.el) && !K.houseSet.has(c.el) && !K.extraSet.has(c.el);
  const h = keepChoice(cards, K.houseSet, 1, (c) => c.width >= 120 && free(c))[0];
  const e = keepChoice(cards, K.extraSet, 1, (c) => c.width >= 140 && free(c))[0];
  const wide = (el) => { const c = cards.find((q) => q.el === el); return c && c.width; };
  K.house = h ? h.el : K.spots.length ? K.spots[K.spots.length - 1] : null;
  if (!h && K.house) K.at.set(K.house, 0.3);
  K.extra = e ? e.el : K.spots[0] && K.spots[0] !== K.house && wide(K.spots[0]) >= 260 ? K.spots[0] : null;
  if (!e && K.extra) { K.at.set(K.extra, 0.3); K.extraAt = 0.85; } else K.extraAt = 0.5;
}
const toysFor = (n, i) => Array.from({ length: n }, (_, k) => (i * 2 + k * 5) % 6);

// ---- decorations
function decorate(run, S, K, ctx) {
  const P = K.P, lead = ctx.part === "lead";
  if (!K.claims) K.claims = run.decorate({
    id: "claims", zone: "top", inset: 0, sink: 14, h: 12,
    pick: (cards) => cards.filter((c) => K.claim.get(c.el)),
    draw: (box) => {
      const s = K.claim.get(box.card.el), x = Math.round(box.w * atOf(K, box.card.el)) - 34, op = K.P.scene === "home" ? 0.35 : 1;
      box.el.innerHTML = (s >= 1 && !K.washed ? frameHtml(S.claim, 0, x, 0, { attrs: 'data-k="chalk"', style: `opacity:${0.85 * op}` }) : "") // the tape on top
        + (s >= 2 ? frameHtml(S.claim, 2, x, 0, { attrs: 'data-k="claim"', style: `opacity:${op};transform-origin:0 50%` }) : "");
    },
  });
  if (!K.stalls) K.stalls = run.decorate({
    id: "stalls", zone: "top", inset: 0, sink: 2, h: 44,
    pick: (cards) => cards.filter((c) => K.stall.has(c.el) && !K.gone.has(c.el)),
    draw: (box) => drawStall(S, K, box),
  });
  // the chair (and on the eve its lamp; the day's stall has its own)
  if ((lead || P.scene === "nightMarket") && !K.guardD) K.guardD = run.decorate({
    id: "guard", zone: "top", inset: 0, sink: 2, h: 24,
    pick: (cards) => cards.filter((c) => c.el === K.guard && K.stall.has(c.el)),
    draw: (box) => {
      // by the blanket's end (s.near; the seller sits on the blanket), or on the
      // day beyond the seller where it fits
      const s = K.stall.get(box.card.el), cx = Math.round(box.w * atOf(K, box.card.el)), f = cx + s.e * 88, lx = cx - s.e * 38 - 7;
      s.near = K.lead || f < 14 || f > box.w - 14;
      const ch = (s.near ? cx + s.e * 46 : f) - 12;
      box.el.innerHTML = frameHtml(S.chair, 0, ch, box.h - 22, { flip: s.e > 0 }) + (K.lead ? (K.P.lamps ? glowHtml(60, lx + 7, box.h - 10) : "") + frameHtml(S.lamp, 0, lx, box.h - 20) : "");
      s.chair = box.x + ch + 12;
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 }),
  });
  if (!lead && !K.houseD) {
    K.raise = ["nightMarket", "setout", "market"].includes(P.scene);
    K.houseD = run.decorate({
      id: "house", zone: "top-right", w: S.house.w + 22, h: S.house.h, inset: 6, sink: 0,
      pick: (cards) => cards.filter((c) => c.el === K.house),
      draw: (box) => {
        const lit = K.P.lamps ? 1 : 0, f = [0, 1, 2, 4][K.P.wind];
        box.el.innerHTML = (lit ? glowHtml(40, 50, 22) + glowHtml(40, 50, 36) : "") + frameHtml(S.house, lit, 22, 0)
          + `<div data-k="flag" style="position:absolute;left:2px;top:6px;width:${S.flag.w}px;height:${S.flag.h}px;transform-origin:100% 0">${frameHtml(S.flag, f, 0, 0, { style: "transform-origin:100% 0" })}</div>`;
        const w = box.el.querySelector('[data-k="flag"]'), img = w.querySelector("img"), wd = K.P.wind;
        if (K.fl) K.fl.cancel(); // the loop of the last drawing
        K.fl = wd > 0 && run.loop(img, S.flag.w, [0, 1400, 520, 320][wd], 2, wd);
        sway(w, wd, { origin: "100% 0%", k: 0.5 });
      },
      // the flag runs up the pole when the day's first window opens in the morning
      grow: (box) => {
        const w = box.el.querySelector('[data-k="flag"]');
        if (K.raise && w) run.fx(w.firstElementChild, [{ transform: "translate(14px,14px) scaleX(.2)" }, { transform: "none" }], { duration: 1400, easing: "ease-out", fill: "backwards" });
        else run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 });
      },
    });
  }
  if (!lead && !K.trayD) K.trayD = run.decorate({
    id: "tray", zone: "top", inset: 0, sink: 2, h: 22,
    pick: (cards) => cards.filter((c) => c.el === K.extra && K.tray > 0 && ["setout", "market"].includes(K.P.scene)),
    draw: (box) => { box.el.innerHTML = frameHtml(S.tray, 4 - K.tray, Math.round(box.w * K.extraAt) - 22, 0, { attrs: 'data-k="tray"' }); },
  });
  if (!lead && !K.koekD) K.koekD = run.decorate({
    id: "koek", zone: "top", inset: 0, sink: 2, h: 48,
    pick: (cards) => cards.filter((c) => c.el === K.extra && K.P.scene === "koek" && K.P.koek),
    draw: (box) => {
      const x = Math.round(box.w * K.extraAt) - 36, y = box.h - 46;
      box.el.dataset.bitten = K.bitten.size;
      box.el.innerHTML = frameHtml(S.line, 0, x, y) + SLICE_AT.map((c, i) => frameHtml(S.slice, K.bitten.has(i) ? 1 : 0, x + (c + 1) * 2 - 5, y + (sagOf(c) + 1) * 2, { attrs: `data-slice="${i}"`, style: "transform-origin:50% 0" })).join("");
      K.line = { x: box.x + x, y: box.y + y, top: box.y + box.h - 2 };
    },
  });
}
// A stall: the blanket (or the tarpaulin) with its toys, the tin at the
// seller's end, bricks in the wind, a parasol in the heat, a lamp by night.
function drawStall(S, K, box) {
  const s = K.stall.get(box.card.el), P = K.P, h = box.h;
  if (!s) return;
  const cx = Math.round(box.w * atOf(K, box.card.el)), bx = cx - 30, e = s.e, tarp = P.cover !== "none";
  let html = "";
  if (P.parasol && !K.lead) html += frameHtml(S.parasol, 0, e > 0 ? bx - 22 : bx + 42, h - 36, { attrs: 'data-k="parasol"' });
  if (P.lamps && !K.lead) html += glowHtml(60, e > 0 ? bx - 6 : bx + 66, h - 12) + frameHtml(S.lamp, 0, e > 0 ? bx - 13 : bx + 59, h - 20, { attrs: 'data-k="lamp"' });
  html += frameHtml(S.blanket, tarp ? (P.cover === "tarpSnow" ? 4 : s.lift ? 5 : 3) : s.col, bx, h - 14, { attrs: 'data-k="blanket"', style: "transform-origin:0 100%" });
  if (!tarp) s.stock.forEach((f, i) => { html += frameHtml(S.toys, f, bx + (e > 0 ? 2 + i * 13 : 40 - i * 13), h - 24, { attrs: `data-k="toy" data-i="${i}"` }); });
  if (!K.lead) html += frameHtml(S.tin, s.tin, e > 0 ? bx + 58 : bx - 14, h - 14, { attrs: `data-k="tin" data-f="${s.tin}"`, style: s.noTin ? "opacity:0" : "" });
  const bricks = P.storm ? 3 : P.bricks ? 1 + (s.brick || 0) : 0;
  [bx, bx + 46, bx + 22].slice(0, bricks).forEach((x, i) => { html += frameHtml(S.brick, 0, x, h - (i === 2 && tarp ? 22 : 16), { attrs: 'data-k="brick"' }); });
  box.el.innerHTML = html;
}
// One stall as the scene sees it, on leg L of the route (or on its card):
// X its centre, sx where the seller sits (its far end, the way the route
// goes, room permitting), bx where a buyer stops, tin, top (the card's top).
function stallOn(run, K, legs, el) {
  const box = boxesOf(K.stalls).find((b) => b.card.el === el), s = K.stall.get(el);
  if (!box || !s) return null;
  const k = legOnCard(legs, el);
  let L = k >= 0 ? legs[k] : null;
  if (!L) { const c = DECOR.forPass(run.owner).find((q) => q.el === el && q.room >= ROOM); if (!c) return null; L = cardLeg(c, 1); }
  const d = legDir(L), X = box.x + Math.round(box.w * atOf(K, el)), c = L.c, fit = (x) => x > c.l + 14 && x < c.r - 14;
  const e = fit(X + d * 60) || !fit(X - d * 60) ? d : -d;
  if (s.e !== e) { s.e = e; DECOR.redraw(K.stalls); if (K.guardD) DECOR.redraw(K.guardD); }
  const cl = (x) => Math.min(c.r - 10, Math.max(c.l + 10, x));
  return { el, k, L, d, s, e, X, sx: cl(X + e * 58), bx: cl(X - e * (K.lead ? 56 : 44)), tin: X + e * 37, top: box.y + box.h - 2, box };
}
const redraw = (d) => d && !d.dead && DECOR.redraw(d);
const elOf = (K, el, sel) => { const b = boxesOf(K.stalls).find((q) => q.card.el === el); return b ? b.el.querySelector(sel) : null; };
// toys popping onto a blanket one by one
async function setOut(run, C, K, st, n, ms) {
  for (let k = 0; k < n; k++) {
    if (st.s.stock.length < 4) st.s.stock.push((st.s.stock.length * 5 + K.n) % 6);
    redraw(K.stalls);
    const t = elOf(K, st.el, `[data-k="toy"][data-i="${st.s.stock.length - 1}"]`);
    if (t) run.fx(t, [{ transform: "translateY(-6px) scale(.4)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 300, easing: "cubic-bezier(.3,1.5,.6,1)" });
    if (!(await C.wait(ms))) return false;
  }
  return true;
}

// ---- the beats inside a scene
// A trade: a toy is lobbed to the buyer, a coin back into the tin, both cheer.
async function trade(run, S, K, C, sel, buy, st) {
  const P = K.P, a = buy.a, s = st.s, d = Math.sign(st.X - a.x) || 1;
  if (sel) sel.busy = true;
  C.pose(a, buy.K.out, d);
  if (sel) C.pose(sel.a, sel.K.out, -st.e);
  if (P.cover !== "none") { s.lift = true; redraw(K.stalls); if (P.cover === "tarpSnow") puff(run, st.X + st.e * 20, st.top - 10, { n: 4, spread: 12, colour: "#ffffff" }); }
  if (!(await C.wait(250))) return false;
  if (s.stock.length) {
    const i = s.stock.length - 1, f = s.stock.pop(), x0 = st.X - 21 + (st.e > 0 ? 2 + i * 13 : 40 - i * 13);
    redraw(K.stalls);
    const t = C.actor(sprites().toys, "toy");
    C.place(t, x0 + 9, st.top - 6, 1);
    C.pose(t, f, 1);
    const ok = await C.lob(t, a.x + d * 6, a.y - 10, 18, { up: 380, down: 420 });
    t.el.remove();
    if (!ok) return false;
    unpin(buy, "toy");
    pin(buy, S.toys, buy.K.hand[0], buy.K.hand[1], "toy", f);
  }
  if (!(await C.wait(500))) return false;
  const c = C.actor(S.coin, "coin");
  C.place(c, a.x + d * 6, a.y - 16, 1);
  C.pose(c, { from: 0, n: 2, ms: 180 });
  const ok = await C.lob(c, st.tin, st.top - 8, 14, { up: 320, down: 320 });
  c.el.remove();
  if (!ok) return false;
  s.tin = Math.min(2, s.tin + 1);
  s.lift = false;
  redraw(K.stalls);
  puff(run, st.tin, st.top - 10, { n: 2, spread: 6, colour: P.frost ? "#7cc4f5" : "#ffd23f" });
  C.pose(a, buy.K.cheer || 7, d);
  if (sel) C.pose(sel.a, sel.K.call, -st.e);
  if (!(await C.wait(1000))) return false;
  if (sel) { C.pose(sel.a, P.storm ? sel.K.rub : sel.K.sit, -st.e); sel.busy = false; }
  C.pose(a, 1, d);
  return true;
}
// A look: the buyer bends to the blanket, the seller calls.
async function look(C, K, sel, buy, st, ms = 1500) {
  if (sel) { sel.busy = true; C.pose(sel.a, sel.K.call, -st.e); }
  C.pose(buy.a, K.P.wave ? 7 : buy.K.out, Math.sign(st.X - buy.a.x) || buy.a.d);
  const ok = await C.wait(K.P.wave ? 500 : ms);
  if (sel) { C.pose(sel.a, K.P.storm ? sel.K.rub : sel.K.sit, -st.e); sel.busy = false; }
  C.pose(buy.a, 1);
  return ok;
}
// Sitting at a stall (dropped at its far end); cold hands are rubbed between customers.
async function sitAt(run, C, K, m, st) {
  if (!(await C.drop(m.a, st.L, st.sx, -st.e))) return false;
  C.pose(m.a, K.P.storm ? m.K.rub : m.K.sit, -st.e);
  m.st = st;
  if (K.P.cold && !K.P.storm) (async () => {
    for (let k = 0; ; k++) {
      if (!(await C.wait(900)) || C.done) return;
      if (!m.busy && m.a.el.isConnected) C.pose(m.a, k % 3 ? m.K.sit : m.K.rub, -st.e);
    }
  })();
  return true;
}
// A walk from where the actor is to the end of leg g, the legs after it, and off.
async function walkFrom(C, a, legs, g) {
  for (let k = g; k < legs.length; k++) {
    const L = legs[k];
    if (k > g) { if (!(await C.jump(a, L.x0, L.y, 30 + Math.abs(L.x0 - a.x) * 0.15))) return false; C.land(a, L); }
    if (!(await C.walk(a, L, L.x1))) return false;
  }
  return C.exit(a, legDir(legs[legs.length - 1]));
}
const leave = (C, list) => Promise.all(list.filter(Boolean).map((m, i) => C.wait(i * 250).then((go) => go && C.exit(m.a, m.a.d))));
const via = (run, side, want, start) => routeVia(run, { side, room: ROOM, want: new Set(want.filter(Boolean)), start: start || undefined });
const slipOf = (ctx) => LOOKS.of(ctx).slip && { frame: 5, min: 100 };
const onCard = (L, x) => Math.min(L.c.r - 10, Math.max(L.c.l + 10, x));

// ---- no cards: two children in orange along the bottom edge, the blanket
// rolled up and a bought toy
function edgeWalk(C, a, d, u0, u1, ms, off) {
  const at = (u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w - d * off)}px),calc(100vh - ${a.h}px))` });
  const p = (u) => (d > 0 ? u : 1 - u);
  C.pose(a, -1, d);
  return C.move(a.el, [at(p(u0)), at(p(u1))], ms);
}
function stroll(run, S, K, ctx, side) {
  return castPass(run, { side, legs: null }, async (C) => {
    const s = member(run, S, C, ctx, "seller"), b = member(run, S, C, ctx, "buyer");
    C.swap(s.a, S.sellerCarry);
    pin(s, S.rolled, 8, 14, "rolled", K.n % 3);
    pin(b, S.toys, 13, 8, "toy", K.n % 6);
    const both = (u0, u1, ms) => Promise.all([edgeWalk(C, s.a, side, u0, u1, ms, 0), edgeWalk(C, b.a, side, u0, u1, ms, 34)]);
    if (K.P.scene !== "koek") return both(0, 1, 9000);
    if (!(await both(0, 0.5, 4500))) return;
    C.pose(s.a, 1, side);
    if (!(await C.hold([[b.a, [8, 9], side]], 1300, 320))) return;
    await both(0.5, 1, 4500);
  });
}

// ---- the eve
// Claiming: the neighbour tapes, the girl chalks; a second spot on the
// route gets its chalk (its tape follows next time).
async function claimScene(run, S, K, ctx, side) {
  const open = K.spots.filter((el) => (K.claim.get(el) || 0) < 2);
  const target = open.length ? open : K.spots.slice(-1);
  const legs = via(run, side, target, target[0]);
  if (!legs) return stroll(run, S, K, ctx, side);
  return castPass(run, { side, legs }, async (C) => {
    const n = member(run, S, C, ctx, "neighbour"), g = member(run, S, C, ctx, "seller");
    pin(n, S.tape, 18, 18, "tape");
    pin(g, S.chalk, 18, 18, "chalk");
    const on = target.map((el) => [el, legOnCard(legs, el)]).filter(([, k]) => k >= 0).slice(0, 2);
    const stops = on.map(([el, k], i) => {
      const box = boxesOf(K.claims).find((b) => b.card.el === el), L = legs[k];
      const c = L.c, cx = box ? box.x + Math.round(box.w * atOf(K, el)) : (c.l + c.r) / 2;
      return { leg: k, x: onCard(L, cx + legDir(L) * 14), action: async () => {
        const full = i === 0 || K.P.chalk === "wash";
        C.pose(n.a, full ? 6 : 1); C.pose(g.a, 10);
        K.claim.set(el, Math.max(K.claim.get(el) || 0, full ? 2 : 1));
        redraw(K.claims);
        const b = boxesOf(K.claims).find((q) => q.card.el === el);
        if (b) {
          const tp = b.el.querySelector('[data-k="claim"]'), ch = b.el.querySelector('[data-k="chalk"]');
          if (tp && full) run.fx(tp, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 1600, easing: "steps(8, end)", fill: "backwards" });
          if (ch) run.fx(ch, [{ opacity: 0 }, { opacity: 0.85 }], { duration: 1200 });
        }
        const ok = await C.wait(full ? 2400 : 1400);
        C.pose(n.a, 1); C.pose(g.a, 1);
        return ok;
      } };
    });
    return groupPass(C, legs, [n, g], { side, stops, stand: 1, gap: 30, slip: slipOf(ctx) });
  });
}
// Rain: the chalk runs and is gone; the tape holds.
async function washChalk(run, K) {
  const d = K.claims;
  if (!d || d.dead || K.washed) return;
  if (!boxesOf(d).some((b) => b.el.querySelector('[data-k="chalk"]'))) { K.washed = true; return; } // no chalk will hold
  if (!(await run.sleep(1200))) return;
  for (const b of boxesOf(d)) b.el.querySelectorAll('[data-k="chalk"]').forEach((el) => {
    run.fx(el, [{ opacity: 0.85, transform: "none" }, { opacity: 0, transform: "translateY(3px)" }], { duration: 2400, easing: "ease-in", fill: "forwards" });
    const x = b.x + Math.round(b.w * atOf(K, b.card.el)) - 34; // the claim's place in its box, as drawn
    for (let k = 0; k < 3; k++) run.later(300 + k * 600, () => !d.dead && puff(run, x + Math.random() * 68, b.y + 12, { parent: d.g, n: 3, spread: 10, colour: "#9fd3f7" }));
  });
  if (!(await run.sleep(2500))) return;
  K.washed = true;
  redraw(d);
}
// Dusk: the blanket is unrolled on the claimed spot, the chair and the lamp
// put by it, two toys set out.
async function unrollScene(run, S, K, ctx, side) {
  const el = K.spots[0], legs = via(run, side, [el], el);
  if (!legs || legOnCard(legs, el) < 0) return stroll(run, S, K, ctx, side);
  const k = legOnCard(legs, el), L = legs[k], box = boxesOf(K.claims).find((b) => b.card.el === el);
  const cx = box ? box.x + Math.round(box.w * atOf(K, el)) : (L.c.l + L.c.r) / 2;
  return castPass(run, { side, legs }, async (C) => {
    const g = member(run, S, C, ctx, "seller"), n = member(run, S, C, ctx, "neighbour");
    pin(g, S.rolled, 8, 14, "rolled", 0);
    C.swap(g.a, S.sellerCarry);
    const lay = async () => {
      unpin(g, "rolled");
      C.swap(g.a, S.seller);
      C.pose(g.a, 10, legDir(L));
      if (!K.stall.has(el)) K.stall.set(el, { stock: [], tin: 0, e: legDir(L), col: 0 });
      redraw(K.stalls);
      const bl = elOf(K, el, '[data-k="blanket"]');
      if (bl) run.fx(bl, [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 1200, easing: "steps(6, end)" });
      if (!(await C.wait(1300))) return false;
      C.pose(n.a, 6);
      K.guard = el;
      redraw(K.guardD);
      if (!(await C.wait(700))) return false;
      C.pose(n.a, 1);
      const st = stallOn(run, K, legs, el);
      if (st && !(await setOut(run, C, K, st, Math.max(0, 2 - st.s.stock.length), 300))) return false;
      C.pose(g.a, 6, -legDir(L));
      return C.wait(1500);
    };
    const stops = [{ leg: k, x: onCard(L, cx - legDir(L) * 36), action: lay }];
    return groupPass(C, legs, [g, n], { side, stops, stand: 1, gap: 30, slip: slipOf(ctx) });
  });
}
// The eve's small hours (before its dawn): a quiet street, nothing claimed
// yet; the neighbour passes by with her lamp.
function quietScene(run, S, K, ctx, side) {
  const legs = via(run, side, []);
  return castPass(run, { side, legs }, async (C) => {
    const n = member(run, S, C, ctx, "neighbour");
    lampOn(run, S, n);
    if (!legs) return edgeWalk(C, n.a, side, 0, 1, 11000, 0);
    return groupPass(C, legs, [n], { side, stand: 1, slip: slipOf(ctx) });
  });
}
// The eve's evening: keeping watch by the lamp (a passer-by looks).
async function guardScene(run, S, K, ctx, side) {
  const el = K.spots[0], legs = via(run, side, [el], el);
  if (!legs || !boxesOf(K.stalls).some((b) => b.card.el === el)) return stroll(run, S, K, ctx, side);
  return castPass(run, { side, legs }, async (C) => {
    const st = stallOn(run, K, legs, el);
    if (!st || !K.stall.has(el)) return;
    redraw(K.guardD);
    const n = member(run, S, C, ctx, "neighbour"), cx = onCard(st.L, st.s.chair || st.X + st.e * 46);
    lampOn(run, S, n);
    if (!(await C.drop(n.a, st.L, cx, -st.e))) return;
    C.pose(n.a, 7, -st.e);
    const g = member(run, S, C, ctx, "seller", { seated: true });
    st.sx = onCard(st.L, st.X + st.e * 16);
    if (!(await sitAt(run, C, K, g, st))) return;
    const b = member(run, S, C, ctx, "buyer");
    const stops = st.k >= 0 ? [{ leg: st.k, x: st.bx, action: () => look(C, K, g, b, st) }] : [];
    if (!(await groupPass(C, legs, [b], { side, stops, stand: 1, slip: slipOf(ctx) }))) return;
    if (!(await C.wait(1500))) return;
    await leave(C, [g, n]);
  });
}

// ---- the day
// The neighbour dozes on the chair: a Z rises three times, then she wakes.
async function doze(run, S, C, n, d) {
  C.pose(n.a, 8, d);
  for (let k = 0; k < 3; k++) { rise(run, n.a.el, S.zed, n.a.w / 2 + 6, 6, { up: 22, ms: 2000, cls: "zed" }); if (!(await C.wait(2500))) return; }
  C.pose(n.a, 7, d);
  await C.wait(800);
}
// The market (small hours, dawn, morning, afternoon): a seller at every
// blanket, the buyer walks the route and trades or looks; the night market
// and the dawn set out first; the tray and the koekhappen line on the way.
async function marketScene(run, S, K, ctx, side) {
  const P = K.P, els = K.spots.filter((el) => K.stall.has(el) && !K.gone.has(el));
  const extra = (P.scene === "koek" && P.koek) || (["setout", "market"].includes(P.scene) && K.tray > 0) ? K.extra : null;
  const legs = P.scene === "koek" && extra ? via(run, side, [extra, els[0]], extra) : via(run, side, [els[0], P.scene === "market" && els[1], extra], els[0]);
  if (!legs) return stroll(run, S, K, ctx, side);
  return castPass(run, { side, legs }, async (C) => {
    const stalls = els.map((el) => stallOn(run, K, legs, el)).filter(Boolean);
    const b = member(run, S, C, ctx, "buyer"), sellers = [];
    let dz;
    if (P.sweet && P.scene === "koek") pin(b, S.tompouce, 12, 8, "tompouce", 0);
    // a girl at every other blanket (buyer2 is at the line in the afternoon)
    const pool = P.scene === "koek" ? ["seller2", "seller3"] : ["buyer2", "seller2"];
    for (const st of stalls.slice(1)) { const m = member(run, S, C, ctx, pool.shift(), { seated: true }); if (!(await sitAt(run, C, K, m, st))) return; st.m = m; sellers.push(m); }
    // the girl at the first (setting out at night and dawn)
    const setting = setOutOf(P.scene);
    if (stalls[0]) {
      const st = stalls[0], g = member(run, S, C, ctx, "seller", { seated: !setting });
      if (setting) {
        const n = member(run, S, C, ctx, "neighbour"), ch = P.scene === "nightMarket" && st.s.chair;
        if (P.scene === "nightMarket") lampOn(run, S, n);
        if (ch && st.s.near) st.sx = onCard(st.L, st.X + st.e * 16);
        if (P.scene === "setout") { st.s.noTin = true; redraw(K.stalls); }
        if (!(await C.drop(g.a, st.L, st.sx, -st.e))) return;
        if (!(await C.drop(n.a, st.L, onCard(st.L, ch || st.sx + st.e * 24), -st.e))) return;
        C.pose(g.a, 10, -st.e);
        if (ch) dz = doze(run, S, C, n, -st.e); else C.pose(n.a, 6, -st.e);
        if (P.scene === "setout") { st.s.noTin = false; redraw(K.stalls); const t = elOf(K, st.el, '[data-k="tin"]'); if (t) run.fx(t, [{ opacity: 0 }, { opacity: 1 }], { duration: 600 }); }
        if (!(await setOut(run, C, K, st, setting, 400))) return;
        C.pose(g.a, P.storm ? 9 : 6, -st.e);
        if (!ch) C.pose(n.a, 1, st.e);
        if (P.scene === "setout") walkFrom(C, n.a, [{ ...st.L, x0: n.a.x, x1: st.e > 0 ? st.L.c.r - 10 : st.L.c.l + 10 }], 0);
        else sellers.push(n);
      } else if (!(await sitAt(run, C, K, g, st))) return;
      sellers.unshift(g);
      st.m = g;
      if (P.bricks === 2 && !st.s.brick && P.cover === "none") {
        const bl = elOf(K, st.el, '[data-k="blanket"]');
        if (bl) run.fx(bl, [{ transform: "rotate(0)" }, { transform: `rotate(${-st.e * 20}deg)` }, { transform: "rotate(0)" }], { duration: 600 });
        if (!(await C.wait(600))) return;
        C.pose(g.a, 10, -st.e);
        st.s.brick = 1; redraw(K.stalls);
        if (!(await C.wait(500))) return;
        C.pose(g.a, 6, -st.e);
      }
    }
    // the buyer's stops (stalls on his route): a trade at one, looks
    const route = stalls.filter((st) => st.k >= 0);
    const pickT = route.length ? (K.n + (Math.random() < 0.5 ? 0 : 1)) % Math.min(2, route.length) : -1;
    const stops = P.storm ? [] : route.map((st, i) => ({ leg: st.k, x: st.bx, action: () => (i === pickT && P.trades ? trade(run, S, K, C, st.m, b, st) : look(C, K, st.m, b, st)) }));
    if (P.scene === "setout" && stops.length) stops.splice(1);
    const kk = extra ? legOnCard(legs, extra) : -1;
    if (kk >= 0 && P.scene === "koek" && K.line) {
      const x = K.line.x + (SLICE_AT[1] + 1) * 2 + 1;
      stops.push({ leg: kk, x, action: () => koekhappen(run, S, K, C, ctx, b, legs[kk], x) });
    } else if (kk >= 0 && !P.storm) {
      const tb = firstBox(K.trayD);
      if (tb) stops.push({ leg: kk, x: onCard(legs[kk], tb.x + Math.round(tb.w * K.extraAt) - legDir(legs[kk]) * 34), action: () => tompouce(run, S, K, C, b, tb) });
    }
    if (!(await groupPass(C, legs, [b], { side, stops, stand: 1, slip: slipOf(ctx), legStart: (m, g) => { b.leg = g; if (b.eat === g) eat(C, b); } }))) return;
    await dz;
    await leave(C, sellers);
  });
}
// The tray: a tompouce hops into the buyer's hand; he eats it on the next leg.
async function tompouce(run, S, K, C, b, tb) {
  const tp = C.actor(S.tompouce, "tompouce"), x = tb.x + Math.round(tb.w * K.extraAt);
  C.place(tp, x, tb.y + 6, 1);
  K.tray = Math.max(0, K.tray - 1);
  redraw(K.trayD);
  const ok = await C.lob(tp, b.a.x + b.a.d * 6, b.a.y - 12, 16, { up: 360, down: 360 });
  tp.el.remove();
  if (!ok) return false;
  C.pose(b.a, 10);
  pin(b, S.tompouce, 12, 8, "tompouce", 0);
  b.eat = (b.leg || 0) + 1; // eaten on the next leg
  return C.wait(500);
}
async function eat(C, b) {
  C.pose(b.a, 10);
  if (!(await C.wait(1000))) return;
  b.a.el.querySelectorAll('[data-look="tompouce"]').forEach((el) => setFrame(el, sprites().tompouce, 1));
  C.pose(b.a, -1);
}
// Koekhappen: hands behind their backs, the two bite in turn at the spice
// cake on the string; the third try of each takes a bite.
async function koekhappen(run, S, K, C, ctx, b, L, x) {
  const x2 = onCard(L, K.line.x + (SLICE_AT[2] + 1) * 2 + 1), d = Math.sign(x2 - x) || 1;
  const g = member(run, S, C, ctx, "buyer2");
  if (b.a.el.querySelector('[data-look="tompouce"]')) { C.pose(b.a, 10); if (!(await C.wait(1000))) return false; unpin(b, "tompouce"); }
  if (!(await C.drop(g.a, L, onCard(L, x2 + d * 30), -d)) || !(await C.walk(g.a, L, x2))) return false;
  C.pose(b.a, 1, d);
  C.pose(b.a, 8, d); C.pose(g.a, 8, -d);
  if (!(await C.wait(600))) return false;
  const swing = () => { const db = firstBox(K.koekD); if (db) db.el.querySelectorAll("[data-slice]").forEach((el, i) => run.fx(el, [{ transform: "rotate(0)" }, { transform: `rotate(${i % 2 ? 8 : -8}deg)` }, { transform: `rotate(${i % 2 ? -6 : 6}deg)` }, { transform: "rotate(0)" }], { duration: 500 })); };
  const first = K.n % 2 ? [b, g] : [g, b];
  for (let t = 0; t < 3; t++) for (const m of first) {
    swing();
    if (!(await C.jump(m.a, m.a.x, m.a.y, 10, 9, 480))) return false;
    C.land(m.a, L);
    if (t === 2) { K.bitten.add(m === b ? 1 : 2); redraw(K.koekD); C.pose(m.a, 7); } else C.pose(m.a, 8);
    if (!(await C.wait(220))) return false;
  }
  if (!(await C.wait(900))) return false;
  await C.exit(g.a, -d);
  return true;
}
// Dusk: the last toy into the crate, the blanket rolled up, the tin shaken,
// and the two carry everything home along the rest of the route.
async function packScene(run, S, K, ctx, side) {
  const el = K.spots.find((q) => K.stall.has(q) && !K.gone.has(q));
  if (!el) return homeScene(run, S, K, ctx, side);
  const legs = via(run, side, [el], el);
  if (!legs || legOnCard(legs, el) < 0) return stroll(run, S, K, ctx, side);
  return castPass(run, { side, legs }, async (C) => {
    const st = stallOn(run, K, legs, el);
    if (!st) return;
    const g = member(run, S, C, ctx, "seller"), n = member(run, S, C, ctx, "neighbour");
    pin(n, S.crate, 12, 16, "crate", 0);
    if (!(await C.drop(g.a, st.L, st.sx, -st.e))) return;
    if (!(await C.drop(n.a, st.L, st.bx, st.e))) return;
    C.pose(g.a, 10, -st.e); C.pose(n.a, 9, st.e);
    st.s.lift = true; redraw(K.stalls);
    if (!(await C.wait(500))) return;
    if (st.s.stock.length) {
      const f = st.s.stock.pop(), t = C.actor(S.toys, "toy");
      redraw(K.stalls);
      C.place(t, st.X, st.top - 6, 1); C.pose(t, f, 1);
      const ok = await C.lob(t, n.a.x + st.e * 8, n.a.y - 20, 14, { up: 360, down: 360 });
      t.el.remove();
      if (!ok) return;
      n.a.el.querySelectorAll('[data-look="crate"]').forEach((q) => setFrame(q, S.crate, 1));
    }
    const bl = elOf(K, el, '[data-k="blanket"]');
    if (bl) run.fx(bl, [{ transform: "scaleX(1)" }, { transform: "scaleX(0)" }], { duration: 1200, easing: "steps(6, end)", fill: "forwards" });
    elOf(K, el, '[data-k="tin"]') && elOf(K, el, '[data-k="tin"]').remove();
    if (!(await C.wait(1300))) return;
    K.gone.add(el); redraw(K.stalls);
    C.swap(g.a, S.sellerCarry);
    pin(g, S.rolled, 8, 14, "rolled", st.s.col);
    C.pose(g.a, 11, -st.e);
    puff(run, g.a.x, g.a.y - 20, { n: 3, spread: 8, colour: "#ffd23f" });
    if (!(await C.wait(900))) return;
    C.swap(n.a, S.neighbourCarry);
    const k = st.k;
    await Promise.all([walkFrom(C, n.a, legs, k), C.wait(500).then((go) => go && walkFrom(C, g.a, legs, k))]);
  });
}
// The evening of the day: no blankets left; the two walk home by lamplight
// with the rolled blanket and the crate; one coin jingles up from the tin.
async function homeScene(run, S, K, ctx, side) {
  const legs = via(run, side, [K.house]);
  if (!legs) return stroll(run, S, K, ctx, side);
  return castPass(run, { side, legs }, async (C) => {
    const g = member(run, S, C, ctx, "seller"), n = member(run, S, C, ctx, "neighbour");
    C.swap(g.a, S.sellerCarry); C.swap(n.a, S.neighbourCarry);
    pin(g, S.rolled, 8, 14, "rolled", K.n % 3);
    pin(n, S.crate, 12, 16, "crate", 1);
    lampOn(run, S, n);
    run.later(3500, () => { if (shown(g.a.el)) rise(run, g.a.el, S.coin, g.a.w / 2, 4, { up: 18, ms: 1500 }); });
    return groupPass(C, legs, [g, n], { side, stand: 1, gap: 30, slip: slipOf(ctx) });
  });
}

// ---- one sequence
const SCENES = {
  claim: claimScene, unroll: unrollScene, guard: guardScene, quiet: quietScene,
  nightMarket: marketScene, setout: marketScene, market: marketScene, koek: marketScene, pack: packScene, home: homeScene,
};
async function play(run, ctx) {
  const S = sprites(), P = plan(ctx);
  const K = run.kd || (run.kd = { n: 0, spotSet: new Set(), houseSet: new Set(), extraSet: new Set(), stall: new Map(), claim: new Map(), at: new Map(), gone: new Set(), bitten: new Set(), tray: trayOf(ctx) });
  K.n++;
  K.P = P;
  K.lead = ctx.part === "lead";
  refresh(run, K);
  if (K.scene !== P.scene) {
    // a new scene (the first of the window, or the phase moved on): its stock
    K.scene = P.scene;
    K.stall.forEach((s, el) => { if (K.lead || P.scene === "home") K.stall.delete(el); });
    const n = K.lead ? claimedOf(ctx) : 3;
    K.spots.forEach((el, i) => { if (i < n) K.claim.set(el, 2); });
    if (P.scene === "quiet") K.claim.clear();
    if (!K.lead) K.guard = P.scene === "nightMarket" && K.spots[0]; // the chair from the eve's evening
    if (P.scene === "guard" && K.spots[0]) { K.stall.set(K.spots[0], { stock: toysFor(stockOf(ctx), 0), tin: 0, e: 1, col: 0 }); K.guard = K.spots[0]; }
    if (!K.lead && P.scene !== "home") K.spots.forEach((el, i) => { if (!K.gone.has(el)) K.stall.set(el, { stock: toysFor(stockOf(ctx, i), i), tin: 0, e: 1, col: i % 3 }); });
    K.tray = trayOf(ctx);
  }
  if (!K.lead) K.spots.forEach((el) => (P.scene === "home" ? K.claim.set(el, 2) : K.claim.delete(el)));
  [K.claims, K.stalls, K.guardD, K.houseD, K.trayD, K.koekD].forEach(redraw); // those of earlier sequences
  decorate(run, S, K, ctx);
  if (K.lead && P.chalk === "wash") washChalk(run, K);
  if (!(await run.settle(1500))) return;
  await SCENES[P.scene](run, S, K, ctx, K.n % 2 ? 1 : -1);
}

defineSeason({
  id: "koningsdag-nl",
  name: "Koningsdag",
  since: "0.2.6",
  about: "King's Day is the Dutch king's birthday and the whole country dresses in orange. Anyone may sell on the street that day, and children sell their old toys from a blanket.",
  cultures: ["netherlands"],
  date: DATE.fixedMoved(4, 27, 0, -1), // 27 April; the 26th when the 27th is a Sunday
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } }, // the eve (spots are claimed, Utrecht's market opens at 18:00); nothing after
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child selling toys", select: '[data-sf-actor="seller"]' },
    decor: { name: "the blankets of toys", id: "stalls", min: 1 },
  },
  internals: { ART, KD_PAL, plan, sceneOf, stockOf, trayOf, claimedOf, setOutOf, KINDS },
});
} // end of the show's own code
}

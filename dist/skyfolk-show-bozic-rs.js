// Skyfolk 0.2.8, show file "bozic-rs": built from src/seasons/bozic-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "bozic-rs";
export const helpers = ["church","route","tiles","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, SEASONS, blank, breath, byTop, cardLeg, cardPass, cast, castPass, defineSeason, dots, edgeStrip, evening, fadeIn, firstBox, fr, frameEl, frameHtml, grid, groupPass, hl, lazyArt, legDir, legOnCard, line, onLeg, out, plainCross, puff, px, rise, roofSnow, route, routeVia, setFrame, shadesOn, shown, smallHours, snowTop, stamp, steadyGlowHtml, stretchLeg, sway, upperCards, windOf } = K;
{ // the show's own code
// bozic-rs: Božić, the Serbian Christmas (7–9 January, lead-up Badnji dan): the oak badnjak, the straw, the fire, the townspeople's churchyard fire and the first visitor
//
// One household and its hearth over four days, and on Christmas Eve the
// town's shared fire. Lead (6 Jan): at dawn the oak is cut (three slow
// strokes) and goes on the grandfather's shoulder; by day it leans at "the
// door" (a card's top-right corner) and the grandmother brings straw; at
// dusk it is carried in right foot first under thrown grain, laid on the
// hearth, the fire lit, the straw spread. Then, still at dusk and in turn
// with the straw hunt, the churchyard: a small Serbian Orthodox church seen
// from outside on another card (pale stone, brick bands, a lead dome with
// a plain cross) and the town's badnjak fire before it, where three
// townspeople (a man, a woman, a child) each put an oak twig tied with
// straw on the one fire, from close by in a small arc, and stand round it a
// while. The churchyard needs a card about 224 px wide with room above it
// for the church; without one, the straw hunt plays instead. In the evening the children
// hunt in the straw, cheeping. Day 0: the first visitor (a neighbour in a
// grey-green coat) steps in right foot first, stirs the fire (more embers,
// never brighter), wishes luck, is given a towel; the round bread is broken
// and the coin found. Day 1: the neighbours at the table. Day 2: the straw
// tied in bundles to the fruit tree, five in all.
// Every fire is steady: its flames flicker by a few pixels and its glow
// never pulses; a twig on the churchyard fire makes the pile bigger and
// sends up one ember, never a brighter flame.
// What stays out, and why: the service and the blessing of the churchyard
// fire (the rite is not acted out, so no clergy is drawn); the sacred story
// of the feast; the icon corner of the house (it waits until a Serbian
// reader has seen it); celebratory shots and the roast (recorded, but the
// research leaves them out). The dish on the neighbours' table is a covered
// one. No drink is drawn at the churchyard fire: the sources record none
// there.
// Weather: snow on Christmas Day is the punchline (palm out, a small jump);
// rain and storm keep the fires low; wind sways the oak and the bundles;
// snow and frost settle on things and on the church's roofs; no slip while
// the oak or a twig is carried.

// ---- art
const BZ_PAL = {
  ...PAL,
  h: "#e3c46a", // straw
  H: "#b39446", // wet or shaded straw
  O: "#8a5a2b", // oak leaf brown
  Q: "#b9813f", // dry leaf, light
  t: "#5b4636", // oak bark
  f: "#f28c28", // flame
  F: "#ffd36b", // flame core
  E: "#c8462a", // ember red
  S: "#8d8a84", // hearth stone
  z: "#c9ccd1", // coin silver
  c: "#5f6b5a", // overcoat grey-green
  j: "#3f6ea8", // scarf blue
  m: "#2c3e66", // headscarf dark blue
  x: "#b03a2e", // apron red
  q: "#d8c8a8", // sheepskin
  p: "#4a3a3a", // plum bark
  i: "#dff1f5", // frost
  A: "#9aa3ad", // axe steel
  C: "#d8cdb4", // church wall, pale stone
  D: "#b0a690", // church wall, wet
  R: "#a4553b", // church brick band
  G: "#68737e", // church roof, lead grey
};
// The neighbour woman: the grandmother's drawing with a green headscarf and
// a brown apron.
const NB_PAL = { ...BZ_PAL, m: "#3f7a3a", x: "#7a5230" };
// The townspeople at the churchyard fire, recoloured from the household's
// drawings: a man in a navy coat and a red scarf (the visitor's drawing), a
// woman with a plum headscarf and a grey apron (the grandmother's), a child
// in a red cap and a green coat (the grandson's).
const TOWN_PAL = { ...BZ_PAL, c: "#3d4f6e", j: "#a8322d" };
const TOWNW_PAL = { ...BZ_PAL, m: "#6b2f4a", x: "#6c7783" };
const TOWNK_PAL = { ...BZ_PAL, y: "#b03a2e", m: "#3f6e4a" };

// The figures are 14 px wide (the children 10), facing right. Arms hang at
// columns 2 and 10; the pose builders below take them off and draw them
// where a pose needs them.
const W14 = ".".repeat(14);
const noArm = (rows, col, y0, y1) => rows.map((r, y) => (y >= y0 && y <= y1 ? r.slice(0, col) + "." + r.slice(col + 1) : r));
const noArms = (rows, y0, y1) => noArm(noArm(rows, 2, y0, y1), 10, y0, y1);
const shift = (rows, dx) => rows.map((r) => (dx > 0 ? ".".repeat(dx) + r.slice(0, r.length - dx) : r.slice(-dx) + ".".repeat(-dx)));
const line = (x, y0, y1, ch) => Array.from({ length: y1 - y0 + 1 }, (_, k) => [x, y0 + k, ch]);

// The grandfather (14 × 21): a dark sheepskin cap, a grey moustache, a
// sheepskin collar, a brown homespun coat with a dark belt, red-patterned
// socks and opanci with the turned-up toe.
const D_HEAD = ["....aaaaaa....", "...aaaaaaaa...", "...aaaaaaaa...", "....sssskss...", "....sssssss...", "....swwwww...."];
const D_BODY = ["...qqqqqqq....", "..bbbbbbbbb...", "..bbbbbbbbb...", "..bbbbbbbbb...", "..bbbbbbbbb...", "..baaaaaaab...", "..sbbbbbbbs...", "...bbbbbbb....", "...bbbbbbb....", "...bbbbbbb...."];
const D_BODY2 = fr(D_BODY, { 5: "..aaaaaaaab...", 6: "...bbbbbbbs..." });
const OPANCI = { stand: ["....kk...kk...", "....kk...kk...", "....rr...rr...", "....aa.a.aa.a.", "....aaaa.aaaa."], stride: ["...kk....kk...", "..kk......kk..", "..rr......rr..", "..aa.a....aa.a", "..aaaa....aaaa"] };
// The first visitor (14 × 21): a flat grey cap with a short peak, clean
// shaven, a grey-green overcoat to the knee with two buttons, a long blue
// scarf with one end hanging to the waist, dark trousers and boots.
const P_HEAD = ["....kkkkkk....", "...kkkkkkkkkk.", "....sssskss...", "....sssssss...", "....ssssss....", "...jjjjjjj...."];
const P_BODY = ["..ccccccjcc...", "..ccccccjcc...", "..cccckcjcc...", "..ccccccjcc...", "..ccccccjjc...", "..cccckcccc...", "..scccccccs...", "...ccccccc....", "...ccccccc....", "...ccccccc...."];
const P_BODY2 = fr(P_BODY, { 6: "...cccccccs..." });
const BOOTS = { stand: ["....kk...kk...", "....kk...kk...", "....kk...kk...", "....kkk..kkk..", "....kkkk.kkkk."], stride: ["...kk....kk...", "..kk......kk..", "..kk......kk..", "..kkk.....kkk.", "..kkkk....kkkk"] };
// The grandmother (14 × 20): a dark blue headscarf with a white edge at the
// face, white blouse sleeves, a black woollen vest, an apron striped red,
// white, red over a dark skirt, opanci.
const B_HEAD = [".....mmmm.....", "....mmmmmmm...", "...mmnsskss...", "...mmnsssss...", "...mmnnsss....", "....mm.nn....."];
const B_BODY = ["...nkkkkkn....", "..nnkkkkknn...", "..nnkkkkknn...", "..n.kkkkk.n...", "..n.xxxxx.n...", "..s.nnnnn.s...", "....xxxxx.....", "...kkkkkkk....", "...kkkkkkk....", "..kkkkkkkkk...", "..kkkkkkkkk..."];
const B_BODY2 = fr(B_BODY, { 4: "..n.xxxxx.s...", 5: "..s.nnnnn....." });
const B_FEET = { stand: [".....kk...kk..", ".....aa.a.aa.a", ".....aaaa.aaaa"], stride: ["...kk.....kk..", "...aa.a...aa.a", "...aaaa...aaaa"] };

// Every pose of a grown-up from its parts: H head (6 rows), B body (arms at
// columns 2 and 10 on rows a0…a1 of the figure), feet.
function poses(H, B, B2, F, a0, a1) {
  const st = [...H, ...B, ...F.stand], wk = [...H, ...B, ...F.stride], bare = noArms(st, a0, a1), n = st.length, hn = H.length;
  const low = (k, dx, rows) => [...Array(k).fill(W14), ...shift(H, dx), ...noArms(B, a0 - hn, a1 - hn).slice(0, n - k - hn - F.stand.length), ...rows];
  return {
    walk: [st, wk, [...H, ...B2, ...F.stand], [...H, ...B2, ...F.stride]],
    jump: dots(bare, [[1, 2, "s"], ...line(2, 3, 6, B[1][3]), [12, 2, "s"], ...line(11, 3, 6, B[1][3])]),
    slip: dots(noArms(wk, a0, a1), [[0, a0 + 1, "s"], [1, a0 + 1, B[1][3]], [2, a0 + 1, B[1][3]], [10, a0 + 1, B[1][3]], [11, a0 + 1, B[1][3]], [12, a0 + 1, B[1][3]], [13, a0 + 1, "s"]]),
    stand: st,
    up: dots(bare, [[1, 2, "s"], [2, 2, "s"], ...line(2, 3, a0, B[1][3]), [3, a0, B[1][3]]]),
    stoop: dots(low(2, 1, F.stand), [...line(10, a0 + 2, a0 + 3, B[1][3]), [11, a0 + 4, B[1][3]], [12, a0 + 5, "s"]]),
    bend: dots(low(3, 1, F.stand), [[10, a0 + 3, B[1][3]], [11, a0 + 5, B[1][3]], [11, a0 + 7, "s"], [12, a0 + 7, "s"], [11, a0 + 6, B[1][3]]]),
    step: dots(noArms([...H, ...B, ...F.stand.map((r, k) => (k < 2 ? r.slice(0, 7) + (k ? ".kk" : "kkk") + r.slice(10) : k === 2 ? r.slice(0, 9) + F.stand[2][5] + r.slice(10) : r))], a0, a1), [[1, a0 + 3, "s"], [2, a0 + 2, B[1][3]], [11, a0 + 2, B[1][3]], [12, a0 + 3, "s"]]),
    palm: dots(noArm(st, 10, a0, a1), [[11, a0 + 1, B[1][3]], [12, a0, B[1][3]], [13, a0 - 1, "s"]]),
    reach: dots(noArm(st, 10, a0, a1), [[11, a0 + 3, B[1][3]], [12, a0 + 3, B[1][3]], [13, a0 + 3, "s"]]),
    give: dots(bare, [[11, a0 + 3, B[1][3]], [12, a0 + 3, "s"], [11, a0 + 2, B[1][3]], [12, a0 + 2, "s"], [3, a0 + 3, B[1][3]]]),
    wide: dots(bare, [[0, a0, "s"], [1, a0 + 1, B[1][3]], [2, a0 + 1, B[1][3]], [11, a0 + 1, B[1][3]], [12, a0 + 1, B[1][3]], [13, a0, "s"]]),
    shoulders: dots(bare, [[1, a0 - 1, "s"], [2, a0, B[1][3]], [11, a0, B[1][3]], [12, a0 - 1, "s"]]),
    sit: [...Array(4).fill(W14), ...H, ...B.slice(0, n - 8 - H.length), "...bbbbbbbkkk.".replace(/b/g, B[8][4]), "...bbbbbbb..k.".replace(/b/g, B[8][4]), "...........ra.".replace("r", F.stand[2][5]).replace("a", F.stand[F.stand.length - 1][5]), "..........aaaa".replace(/a/g, F.stand[F.stand.length - 1][5])],
  };
}
const DP = poses(D_HEAD, D_BODY, D_BODY2, OPANCI, 7, 12);
const PP = poses(P_HEAD, P_BODY, P_BODY2, BOOTS, 6, 12);
const BP = poses(B_HEAD, B_BODY, B_BODY2, B_FEET, 7, 11);
// Frames of each grown-up (cardPass's 0–3 walk, 4 jump, 5 slip first).
const DEDA = [...DP.walk, DP.jump, DP.slip, DP.up, DP.stoop, DP.stand, DP.step, DP.palm, DP.sit, DP.reach, DP.bend];
const D = { stand: 8, axeUp: 6, axeDown: 7, step: 9, palm: 10, sit: 11, clasp: 12, stoop: 13, jump: 4 };
// The visitor crouched: the poker up, then down at the fire.
const crouch = (k) => dots(PP.bend, k ? [[12, 10, "k"], [13, 11, "k"], [13, 12, "k"]] : [[12, 6, "k"], [12, 7, "k"], [12, 8, "k"], [12, 9, "k"]]);
const POLO = [...PP.walk, PP.jump, PP.slip, PP.step, crouch(0), crouch(1), PP.wide, PP.sit, PP.reach];
const PO = { step: 6, strikeUp: 7, strikeDown: 8, wish: 9, sit: 10, clasp: 11 };
// The grandmother: 6 throw (the sieve arm out), 7 cluck (bent, hands on
// knees), 8 give, 9 sit, 10 the armful of straw, 11 tie (hands up).
const armful = dots(BP.give, [...[3, 4, 5, 6, 7, 8, 9, 10, 11].flatMap((x) => [9, 10, 11, 12].map((y) => [x, y, (x + y) % 3 ? "h" : "H"])), [5, 8, "h"], [9, 8, "h"]]);
const BAKA = [...BP.walk, BP.jump, BP.slip, BP.reach, BP.bend, BP.give, BP.sit, armful, BP.shoulders];
const BK = { throw: 6, cluck: 7, give: 8, sit: 9, armful: 10, tie: 11 };
// The neighbour woman: the grandmother recoloured (NB_PAL), no new drawing.
const KOMSINICA = BAKA;

// The grandson (10 × 15): a mustard knitted cap with a turned-up brim, a
// dark blue coat, dark trousers, opanci. 6 peck (bent double, head in the
// straw), 7 found (one arm up), 8 stand, 9 carry (arms up at the shoulders).
const K_HEAD = ["...yyyy...", "..yyyyyy..", "..llllll..", "..sssks...", "..sssss..."];
const K_BODY = ["..mmmmm...", ".mmmmmmm..", ".mmmmmmm..", ".smmmmms..", "..mmmmm...", "..mmmmm..."];
const K_LEGS = { stand: ["..kk.kk...", "..kk.kk...", "..aa.aa.a.", "..aaa.aaaa"], stride: ["..kk..kk..", ".kk....kk.", ".aa....aa.", "aaa....aaa"] };
const kidArms = (rows) => rows.map((r, y) => (y >= 6 && y <= 8 ? r[0] + "." + r.slice(2, 7) + "." + r.slice(8) : r));
const K_STAND = [...K_HEAD, ...K_BODY, ...K_LEGS.stand];
const UNUK = [
  K_STAND, [...K_HEAD, ...K_BODY, ...K_LEGS.stride], [...K_HEAD, ...fr(K_BODY, { 3: "..mmmmms.." }), ...K_LEGS.stand], [...K_HEAD, ...fr(K_BODY, { 3: "..mmmmms.." }), ...K_LEGS.stride],
  dots(kidArms(K_STAND), [[0, 3, "s"], [1, 4, "m"], [8, 3, "s"], [7, 4, "m"]]),
  dots(kidArms([...K_HEAD, ...K_BODY, ...K_LEGS.stride]), [[0, 6, "s"], [1, 6, "m"], [8, 6, "m"], [9, 6, "s"]]),
  [...Array(6).fill(".........."), "...yyyy...", "..mmmyyy..", ".mmmmmlls.", ".mmmmsss..", "..mmmm....", "..kk..kk..", "..kk...kk.", ".aa....aa.", "aaa....aaa"],
  dots(kidArms(K_STAND), [[8, 2, "s"], [8, 3, "m"], [8, 4, "m"], [7, 5, "m"], [0, 8, "s"]]),
  K_STAND,
  dots(kidArms(K_STAND), [[0, 4, "s"], [1, 5, "m"], [8, 4, "s"], [7, 5, "m"]]),
];
const KF = { peck: 6, found: 7, stand: 8, carry: 9 };
// The granddaughter: a white headscarf tied under the chin, a red skirt hem
// in place of the trousers' top: built from the grandson by letter mapping.
const UNUKA = UNUK.map((f) => {
  const last = f.reduce((k, r, y) => (r.includes("m") ? y : k), -1);
  return f.map((r, y) => (y === last ? r.replace(/m/g, "x") : r.replace(/[yl]/g, "n")));
});

// Overlays on a figure's outlined grid (ring: false): one pixel wider each side.
const over = (f, pts) => dots(blank(f[0].length + 2, f.length + 2), pts, 1, 1);
// The eyes of a frame, for the dark glasses: the first row with a face.
const eyes = (f) => { const y = f.findIndex((r) => r.includes("k") && r.includes("s")); if (y < 0) return null; const x = f[y].indexOf("k"); return [y, Math.max(0, x - 2), x + 1]; };
// The grandfather's axe: hanging from the hand when he walks, raised behind
// his cap (frame 6), at the foot of the tree (frame 7).
const DEDA_AXE = DEDA.map((f, i) => over(f, i === D.axeUp ? [[0, 0, "A"], [1, 0, "A"], [0, 1, "A"], ...line(1, 1, 3, "l")]
  : i === D.axeDown ? [...[11, 12, 13].map((x, k) => [x, 13 + k, "l"]), [13, 16, "A"], [13, 17, "A"], [12, 17, "A"]]
  : [...line(10, 13, 15, "l"), [10, 16, "A"], [11, 16, "A"], [11, 15, "A"]]));
// The visitor's gift: a folded white towel over his left shoulder, two red
// stripes at its end.
const TOWEL = POLO.map((f) => { const y = f.findIndex((r) => r.includes("j")); return over(f, y < 0 ? [] : [3, 4].flatMap((x) => [0, 1, 2, 3, 4].map((k) => [x, y + 1 + k, k === 2 || k === 4 ? "x" : "n"]))); });

// The young oak growing (9 × 26): a narrow crown of brown leaves, a slender
// trunk, two side twigs, a small mound. 0 plain, 1 snow, 2 frost.
function leafy(g, cx, y0, widths, skip = 7) {
  widths.forEach((w, k) => { for (let x = cx - w; x <= cx + w; x++) if ((x * 3 + k * 5) % skip) px(g, x, y0 + k, (x + k) % 3 ? "O" : "Q"); });
}
const topWhite = (rows, ch = "n", maxY = 99) => { const g = rows.map((r) => [...r]); for (let x = 0; x < g[0].length; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y <= maxY) g[y][x] = ch; } return g.map((r) => r.join("")); };
const edges = (rows, ch, maxY = 99) => rows.map((r, y) => { if (y > maxY) return r; const a = r.search(/[^.]/), b = r.length - 1 - [...r].reverse().join("").search(/[^.]/); return a < 0 ? r : [...r].map((c, x) => (x === a || x === b ? ch : c)).join(""); });
const SAP0 = (() => {
  const g = grid(9, 26);
  leafy(g, 4, 0, [1, 2, 3, 3, 4, 4, 3, 3, 2, 1]);
  for (let y = 8; y <= 24; y++) { px(g, 4, y, "t"); px(g, 5, y, "l"); }
  [[3, 12, "t"], [2, 11, "O"], [1, 11, "Q"], [6, 16, "t"], [7, 15, "O"], [8, 15, "Q"]].forEach(([x, y, c]) => px(g, x, y, c));
  hl(g, 2, 6, 25, "a");
  return out(g);
})();
const SAPLING = [SAP0, topWhite(SAP0), edges(SAP0, "i", 10)];
// The oak lying on the shoulder (28 × 8): the slanting cut in front (right),
// the leafy crown behind (left).
const OAK_CARRIED = (() => {
  const g = grid(28, 8);
  for (let x = 7; x <= 27; x++) { px(g, x, 4, "l"); px(g, x, 5, "t"); }
  px(g, 27, 4, "q");
  [0, 1, 2, 3, 4, 5, 6, 7].forEach((y) => { const w = [2, 4, 6, 8, 9, 8, 6, 3][y]; for (let x = 9 - w; x <= 9; x++) if ((x * 3 + y * 5) % 7) px(g, x, y, (x + y) % 3 ? "O" : "Q"); });
  return out(g);
})();
// The oak leaning by the door (10 × 28), about 12° to the left, its foot at
// the bottom right. 0 plain, 1 wind (leaves swept, two lifted off), 2 wet,
// 3 snow (on the crown and at the foot), 4 frost.
const OAK0 = (() => {
  const g = grid(10, 28);
  for (let y = 9; y <= 27; y++) { const x = 6 - Math.floor((27 - y) / 5); px(g, x, y, "t"); px(g, x + 1, y, "l"); }
  leafy(g, 3, 0, [1, 2, 3, 3, 3, 3, 3, 2, 2, 1], 5);
  [[5, 13, "O"], [6, 12, "Q"], [1, 15, "O"], [2, 16, "t"]].forEach(([x, y, c]) => px(g, x, y, c));
  return out(g);
})();
const OAK = [
  OAK0,
  dots(OAK0.map((r, y) => (y < 10 && y % 2 ? "." + r.slice(0, 9) : r)), [[8, 1, "Q"], [9, 4, "O"]]),
  OAK0.map((r) => r.replace(/Q/g, "H")),
  dots(topWhite(OAK0, "n", 12), [[4, 27, "n"], [5, 27, "n"], [8, 27, "n"], [9, 27, "n"]]),
  edges(OAK0, "i", 10),
];
// The hearth (20 × 14): five rounded stones with dark gaps, two split logs.
// 0 laid; 1 with the badnjak's end across the logs (three leaves at its
// tip); 2–3 the same with snow on the stones; 4–5 with frost.
const HEARTH0 = [
  ...blank(20, 7),
  ".....ab......ba.....",
  "......abb..bba......",
  "........abba........",
  "..SS..SSS..SSS..SS..",
  ".SSSSkSSSSkSSSSkSSS.",
  "SSSSSkSSSSkSSSSkSSSS",
  ".SSSkkSSSkkSSSkkSSS.",
];
const HEARTH1 = dots(HEARTH0, [...[9, 10, 11, 12, 13, 14, 15].flatMap((x) => [[x, 8, "t"], [x, 9, "t"]]), [9, 8, "l"], [16, 7, "O"], [17, 6, "Q"], [17, 8, "O"], [18, 7, "Q"]]);
const stonesTop = (rows, ch) => rows.map((r, y) => (y === 10 ? r.replace(/S/g, ch) : r));
const HEARTH = [HEARTH0, HEARTH1, stonesTop(HEARTH0, "n"), stonesTop(HEARTH1, "n"), stonesTop(HEARTH0, "i"), stonesTop(HEARTH1, "i")];
// The flames (20 × 9, no outline), drawn over the hearth: 0–2 the fire
// (three outlines, the same colours), 3–5 low (rain, heat).
function flame(hs) {
  return Array.from({ length: 9 }, (_, y) => Array.from({ length: 20 }, (_, x) => {
    const h = hs[x - 5] || 0, up = 8 - y;
    return up < h ? (up < h - 2 && x > 6 && x < 13 ? "F" : "f") : ".";
  }).join(""));
}
const FLAMES = [[1, 3, 4, 6, 7, 5, 6, 4, 2, 1], [2, 3, 5, 7, 6, 6, 4, 5, 3, 1], [1, 4, 5, 5, 7, 6, 5, 3, 3, 2]];
const FLAME = [...FLAMES.map(flame), ...FLAMES.map((hs) => flame(hs.map((v) => Math.ceil(v / 2))))];
// An ember (2 × 2, outlined): 0 a hot core, 1 cooling.
const EMBER = [["FF", "FE"], ["EE", "EE"]];
// Loose straw along a card top (8 × 4 tiles, no outline): 0 dry, 1 wet,
// 2 snow-dusted, 3 frosted.
const STRAW0 = [".h...H.h", "hHhhHhhH", "HhhHhhHh", "hhHhhHhh"];
const STRAW = [STRAW0, STRAW0.map((r) => r.replace(/h/g, "H").replace(/HH/g, "Hb")), dots(STRAW0, [[1, 0, "n"], [5, 0, "n"], [0, 1, "n"], [3, 1, "n"], [6, 1, "n"]]), dots(STRAW0, [[1, 0, "i"], [7, 0, "i"], [2, 1, "i"], [5, 2, "i"]])];
// An armful of straw standing, tied at the middle (9 × 10): 0 dry, 1 wet, 2 snow.
const SHEAF0 = ["..h.h.h..", ".hhhhhhh.", ".hhHhhhh.", "..hhhhh..", "..HHHHH..", "..hhhhh..", ".hhhhHhh.", ".hhhhhhh.", "hhHhhhhhh", "hhhhhhHhh"];
const SHEAF = [SHEAF0, SHEAF0.map((r) => r.replace(/h/g, "H")), topWhite(SHEAF0)];
// Small things: the straw an arm carries while walking, the sieve, a
// walnut, a wrapped sweet, the chicks' cheep (it stands for the sound), the
// coin, a little straw bundle (0 dry, 1 wet, 2 snow-topped).
const ARMFUL = ["..h.h...", ".hhhhHh.", "hhHhhhhh", ".hhhHhh.", "..h..h.."];
const SIEVE = [".lllll.", "lbbbbbl", ".lllll."];
const WALNUT = [".a.", "aal", ".a."];
const SWEET = ["x...x", "xyyyx", "x...x"];
const PEEP = ["y..y.", ".y..y"];
const COIN = [".z.", "znz", ".z."];
const BUNDLE0 = [".H.", "hhh", "hHh", "hhh", "h.h"];
const BUNDLE = [BUNDLE0, BUNDLE0.map((r) => r.replace(/h/g, "H")), fr(BUNDLE0, { 0: "nHn" })];
// The round bread (9 × 5): a dome with a ring of four golden dots.
const BREAD = ["..lllll..", ".lFlllFl.", "lllFlFlll", "lllllllll", ".bbbbbbb."];
// The table (24 × 8): a white cloth with woven red end stripes, laid on the
// card top. 0 the bread and a bowl of walnuts; 1 the bread broken; 2 the
// neighbours' table (a covered clay dish, a plain jug, two plain cups, half
// the bread); 3 the same with a dusting of snow.
const CLOTH = ["nnxnnnnnnnnnnnnnnnnnnxnn", "nnxnnnnnnnnnnnnnnnnnnxnn"];
const BOWL = ["a.a.", "bbbb", ".bb."];
const DISH = ["..www..", ".wwwww.", "wwwwwww", "lllllll"];
const JUG = ["bb.", "bbb", "bbb", "bbb", ".b."];
const CUP = ["bb", "bb"];
const TB = (items) => [...items.reduce((g, [rows, x, y]) => stamp(g, rows, x, y), blank(24, 6)), ...CLOTH];
const TABLE2 = TB([[DISH, 1, 2], [JUG, 10, 1], [CUP, 14, 4], [CUP, 17, 4], [BREAD.map((r) => r.slice(0, 4)), 20, 1]]);
const TABLE = [
  TB([[BREAD, 6, 1], [BOWL, 17, 3]]),
  TB([[BREAD.map((r) => r.slice(0, 4) + "." + r.slice(4)), 5, 1], [BOWL, 18, 3]]),
  TABLE2,
  topWhite(TABLE2),
];
const T_BREAD = [10, 1], T_BOWL = [19, 3]; // art px of the bread's top and the bowl
// A small bare plum tree (18 × 28): the trunk, four forked branches, a
// mound; 0 bare, 1 snow on the branches, 2 frost, 3 wet. Five spots on the
// branch ends where the bundles hang.
const TREE0 = (() => {
  const g = grid(18, 28), seg = (x0, y0, x1, y1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)); for (let k = 0; k <= n; k++) px(g, Math.round(x0 + ((x1 - x0) * k) / n), Math.round(y0 + ((y1 - y0) * k) / n), "p"); };
  for (let y = 12; y <= 25; y++) { px(g, 8, y, "p"); px(g, 9, y, "p"); }
  seg(8, 12, 4, 6); seg(4, 6, 1, 3); seg(4, 6, 5, 2); seg(9, 12, 13, 6); seg(13, 6, 16, 3); seg(13, 6, 12, 2); seg(9, 12, 9, 5); seg(8, 15, 3, 11); seg(9, 15, 14, 11);
  hl(g, 6, 12, 26, "a"); hl(g, 5, 13, 27, "a"); hl(g, 7, 11, 25, "a");
  return out(g);
})();
const TREE = [TREE0, dots(TREE0, TREE0.flatMap((r, y) => [...r].map((c, x) => (c === "p" && y > 0 && y < 16 && TREE0[y - 1][x] === "." ? [x, y - 1, "n"] : null)).filter(Boolean))), edges(TREE0, "i", 12), TREE0.map((r) => r.replace(/p/g, "k"))];
const TREE_SPOTS = [[1, 4], [5, 3], [12, 3], [16, 4], [3, 12]];

// The church in the town's churchyard (22 × 28): a small Serbian Orthodox
// church of the Morava kind, pale stone with bands of brick, a lead-grey
// dome on its drum with a plain cross, the nave's roof, the apse at the
// right, an arched door. Seen from outside only; nothing inside is drawn.
// 0 plain, 1 snow on the roofs, 2 frost, 3 wet. The cross is the plain
// cross every church in the shows carries (plainCross, helper family church).
const CHURCH0 = ((rows) => { const g = rows.map((r) => [...r]); plainCross(g, 10, 0, "k"); return out(g); })([
  "......................",
  "......................",
  "......................",
  ".........GGG..........",
  "........GGGGG.........",
  ".......GGGGGGG........",
  ".......GGGGGGG........",
  ".......CCCCCCC........",
  ".......CkCkCkC........",
  ".......CkCkCkC........",
  ".......RRRRRRR........",
  "...GGGGGGGGGGGGGGG....",
  "..GGGGGGGGGGGGGGGGG...",
  "..CCCCCCCCCCCCCCCCC...",
  "..RRRRRRRRRRRRRRRRR...",
  "..CCCCCCCCCCCCCCCCCGG.",
  "..CCkkCCCCCCCCkkCCCGGG",
  "..CCkkCCCCCCCCkkCCCCCC",
  "..CCkkCCCCCCCCkkCCCkCC",
  "..RRRRRRRRRRRRRRRRRRRR",
  "..CCCCCCkkkCCCCCCCCCCC",
  "..CCCCCkkkkkCCCCCCCCCC",
  "..CCCCCkkkkkCCCCCCCCCC",
  "..RRRRRkkkkkRRRRRRRRRR",
  "..CCCCCkkkkkCCCCCCCCCC",
  "..CCCCCkkkkkCCCCCCCCCC",
  "..CCCCCkkkkkCCCCCCCCCC",
  ".aaaaaaaaaaaaaaaaaaaaa",
]);
// Snow lies on the dome and on every roof (roofSnow, helper family church:
// the top roof pixel of each column under the cross).
const CHURCH = [CHURCH0, roofSnow(CHURCH0, "G", 3), edges(CHURCH0, "i", 15), CHURCH0.map((r) => r.replace(/C/g, "D"))];
// The churchyard's badnjak fire (20 × 14, drawn like the hearth: the flames
// go over its top rows): oak branches leaning together on a bed of logs,
// dry leaves at their ends. 0 as it was lit; 1–4 with one, two, three, four
// more twigs laid on it (the pile grows; the flames do not).
const PILE0 = [
  ...blank(20, 8),
  "......t......t......",
  ".....Qtt....ttQ.....",
  "....OQ.tt..tt.QO....",
  "...OOtttlttlttttOO..",
  "..QOtlatlatlatlatOQ.",
  ".tttttttlttttltttttt",
];
const SPRIGS = [[[1, 11, "O"], [2, 10, "Q"], [2, 11, "t"]], [[18, 11, "O"], [17, 10, "Q"], [17, 11, "t"]], [[4, 8, "O"], [3, 9, "Q"], [5, 9, "t"]], [[15, 8, "O"], [16, 9, "Q"], [14, 9, "t"]]];
const PILE = [0, 1, 2, 3, 4].map((k) => dots(PILE0, SPRIGS.slice(0, k).flat()));
// A twig of oak tied with straw, as townspeople bring it (6 × 7).
const TWIG = [".O.Q..", "OQOQO.", ".OtQO.", "..tt..", "..hh..", "..tt..", "..t..."];

const ART = {
  deda: { frames: DEDA, pal: BZ_PAL },
  dedaSnow: { frames: snowTop(DEDA, { rel: true }), ring: false, pal: BZ_PAL },
  dedaShades: { frames: shadesOn(DEDA, (f) => eyes(f)), ring: false, pal: BZ_PAL },
  dedaAxe: { frames: DEDA_AXE, ring: false, pal: BZ_PAL },
  polozajnik: { frames: POLO, pal: BZ_PAL },
  polozajnikSnow: { frames: snowTop(POLO, { rel: true }), ring: false, pal: BZ_PAL },
  polozajnikShades: { frames: shadesOn(POLO, (f) => eyes(f)), ring: false, pal: BZ_PAL },
  towel: { frames: TOWEL, ring: false, pal: BZ_PAL },
  baka: { frames: BAKA, pal: BZ_PAL },
  bakaSnow: { frames: snowTop(BAKA, { rel: true }), ring: false, pal: BZ_PAL },
  bakaShades: { frames: shadesOn(BAKA, (f) => eyes(f)), ring: false, pal: BZ_PAL },
  komsinica: { frames: KOMSINICA, pal: NB_PAL },
  unuk: { frames: UNUK, pal: BZ_PAL },
  unukSnow: { frames: snowTop(UNUK, { rel: true }), ring: false, pal: BZ_PAL },
  unukShades: { frames: shadesOn(UNUK, (f) => eyes(f)), ring: false, pal: BZ_PAL },
  unuka: { frames: UNUKA, pal: BZ_PAL },
  unukaSnow: { frames: snowTop(UNUKA, { rel: true }), ring: false, pal: BZ_PAL },
  sapling: { frames: SAPLING, pal: BZ_PAL },
  oakCarried: { frames: [OAK_CARRIED], pal: BZ_PAL },
  oak: { frames: OAK, pal: BZ_PAL },
  hearth: { frames: HEARTH, pal: BZ_PAL },
  flame: { frames: FLAME, ring: false, pal: BZ_PAL },
  ember: { frames: EMBER, pal: BZ_PAL },
  straw: { frames: STRAW, ring: false, pal: BZ_PAL },
  sheaf: { frames: SHEAF, pal: BZ_PAL },
  armful: { frames: [ARMFUL], pal: BZ_PAL },
  sieve: { frames: [SIEVE], pal: BZ_PAL },
  walnut: { frames: [WALNUT], pal: BZ_PAL },
  sweet: { frames: [SWEET], pal: BZ_PAL },
  peep: { frames: [PEEP], pal: BZ_PAL },
  coin: { frames: [COIN], pal: BZ_PAL },
  bundle: { frames: BUNDLE, pal: BZ_PAL },
  table: { frames: TABLE, pal: BZ_PAL },
  tree: { frames: TREE, pal: BZ_PAL },
  gradjanin: { frames: POLO, pal: TOWN_PAL },
  gradjanka: { frames: BAKA, pal: TOWNW_PAL },
  dete: { frames: UNUK, pal: TOWNK_PAL },
  church: { frames: CHURCH, pal: BZ_PAL },
  pile: { frames: PILE, pal: BZ_PAL },
  twig: { frames: [TWIG], pal: BZ_PAL },
};
const sprites = lazyArt(ART);
// ---- the story's choices (pure; unit-tested)
const smallHours = (ctx) => ctx.phase === "night" && ctx.rising === true;
const evening = (ctx) => ctx.phase === "night" && ctx.rising !== true;
// The scene of one sequence, from the part and day, the phase (and, at
// night, whether it is the evening or the small hours), the window's
// sequence number and what the window already did (mem.lit: the fire is lit;
// mem.cut: the oak is felled, once a window). At dusk on the lead-up, once
// the household's fire is lit, the town's churchyard fire and the straw hunt
// take turns.
function sceneOf(ctx, seq = 0, mem = null) {
  const s = Number(seq) || 0, i = ctx.dayIndex || 0;
  if (ctx.family === "exceptional") return "calm";
  if (ctx.part === "lead") {
    if (ctx.phase === "dawn" || smallHours(ctx)) return mem && mem.cut ? "toDoor" : "cutting";
    if (ctx.phase === "morning" || ctx.phase === "afternoon") return "toDoor";
    if (ctx.phase === "dusk") return mem && mem.lit ? (s % 2 ? "churchyard" : "strawHunt") : "carryIn";
    return "strawHunt";
  }
  if (ctx.part === "day" && i === 0) {
    const early = ctx.phase === "dawn" || ctx.phase === "morning" || smallHours(ctx);
    return early ? (s % 2 ? "bread" : "visitor") : s % 2 ? "farewell" : "bread";
  }
  if (ctx.part === "day" && i === 1) return "neighbours";
  if (ctx.part === "day") return "strawOut";
  return "calm";
}
// The hearth's look: lit (on the main days; on the lead-up only once the
// oak is in, i.e. for the straw hunt), low (rain, storm, heat, warm by day,
// and the third day), the stones' cover (snow, frost), and whether the glow
// breathes (dusk, night, fog) or stays low and still (by day).
function hearthFrame(ctx, scene = sceneOf(ctx), lit = null) {
  const late = ctx.phase === "dusk" || ctx.phase === "night";
  const on = lit != null ? !!lit : ctx.part !== "lead" || scene === "strawHunt" || scene === "churchyard" || (scene === "calm" && (ctx.phase === "dusk" || evening(ctx)));
  const low = ctx.family === "rain" || ctx.family === "storm" || ctx.band === "hot" || (ctx.band === "warm" && !late) || (ctx.part === "day" && ctx.dayIndex === 2);
  return { lit: on, low, cover: ctx.family === "snow" ? "snow" : ctx.band === "freezing" ? "frost" : null, breathe: late || ctx.family === "fog" };
}
// One ember every so many ms; a stir brings it to STIR for 3 s, never lower.
const STIR = 300;
function emberGap(ctx) {
  if (ctx.family === "storm") return 1200;
  return ctx.family === "rain" || ctx.band === "hot" || (ctx.part === "day" && ctx.dayIndex === 2) ? 1400 : 900;
}
// How far an ember rises (less in fog) and drifts (with the wind).
const DRIFT = [0, 6, 14, 22];
const emberRise = (ctx) => ({ up: ctx.family === "fog" ? 14 : 18 + Math.round(Math.random() * 6), dx: DRIFT[windOf(ctx)] || 0 });
// The shared slip on ice, but never while the oak is carried, nor on the
// visitor's arrival (his step in must stay a deliberate step).
const slipFor = (ctx, scene, carrying = false) => !carrying && !["cutting", "carryIn", "visitor", "churchyard"].includes(scene) && !!LOOKS.of(ctx).slip;
// Snow on Christmas Day promises a fruitful year: palm up, then a small jump;
// in rain or a storm only the look up (the bad sign is not drawn).
function punchline(ctx) {
  if (ctx.part !== "day" || (ctx.dayIndex || 0) !== 0) return null;
  if (ctx.family === "snow") return [D.palm, D.jump];
  return ctx.family === "rain" || ctx.family === "storm" ? [D.palm] : null;
}
// The things' looks: snow > rain (wet) > storm (wind) > frost > plain.
const frosty = (ctx) => ctx.band === "freezing";
function oakFrame(ctx) {
  if (ctx.family === "snow") return 3;
  if (ctx.family === "rain") return 2;
  if (ctx.family === "storm" || windOf(ctx) >= 2) return 1;
  return frosty(ctx) ? 4 : 0;
}
const saplingFrame = (ctx) => (ctx.family === "snow" ? 1 : frosty(ctx) ? 2 : 0);
const strawFrame = (ctx) => (ctx.family === "snow" ? 2 : ctx.family === "rain" ? 1 : frosty(ctx) ? 3 : 0);
const sheafFrame = (ctx) => (ctx.family === "snow" ? 2 : ctx.family === "rain" ? 1 : 0);
const treeFrame = (ctx) => (ctx.family === "snow" ? 1 : ctx.family === "rain" ? 3 : frosty(ctx) ? 2 : 0);
const bundleFrame = (ctx) => (ctx.family === "snow" ? 2 : ctx.family === "rain" ? 1 : 0);
// The table: the bread (broken once the family has sat), or the neighbours'
// table on the second day (snow-dusted in snow).
const tableFrame = (ctx, broken = false) => ((ctx.dayIndex || 0) >= 1 ? (ctx.family === "snow" ? 3 : 2) : broken === true ? 1 : 0);
// The fruit tree: bundles already tied when a window opens (later in the
// day), and how many a sequence ties (one by lantern or in a storm).
const bundlesAt = (ctx) => (ctx.phase === "afternoon" || ctx.phase === "dusk" ? 2 : 0);
const bundlesPer = (ctx) => (ctx.phase === "night" || ctx.family === "storm" ? 1 : 2);
const strokes = (ctx) => (ctx.family === "storm" ? 2 : 3);
// The churchyard: the church's look (snow > wet > frost > plain), and the
// fire's: low in rain, storm and heat; its glow a fixed, faint opacity that
// never changes (a little more in fog and after dark, never pulsing), and
// one ember every so many ms.
const churchFrame = (ctx) => (ctx.family === "snow" ? 1 : ctx.family === "rain" ? 3 : frosty(ctx) ? 2 : 0);
function yardFire(ctx) {
  const low = ctx.family === "rain" || ctx.family === "storm" || ctx.band === "hot";
  return { low, glow: ctx.phase === "night" || ctx.family === "fog" ? 0.5 : 0.4, gap: low ? 2200 : 1600 };
}
// The townspeople who bring a twig each, in the order they come: the man,
// the woman, the child.
const TOWN = ["gradjanin", "gradjanka", "dete"];
// What a window starts with, from its first scene: the fire, the oak
// ("none" still growing, "leaning" by the door, "in" the fire), the straw
// (0–1, how far it is spread) and the bundles on the tree.
function memOf(ctx, scene = sceneOf(ctx)) {
  const lead = ctx.part === "lead", lit = hearthFrame(ctx, scene).lit, third = ctx.part === "day" && ctx.dayIndex === 2;
  const oak = !lead || lit ? "in" : scene === "carryIn" || (scene === "calm" && (ctx.phase === "morning" || ctx.phase === "afternoon")) ? "leaning" : "none";
  return { lit, oak, straw: !lit ? 0 : third && bundlesAt(ctx) ? 0.66 : 1, bundles: third ? bundlesAt(ctx) : 0, broken: false };
}

// ---- the cards
// The hearth's card (the widest platform in the upper screen), the door's
// (another; its top-right corner) and a third one (the sapling, the table,
// the tree), kept by card element for the window. Platforms a figure can
// walk come first.
function chooseRoles(cards, st, pass) {
  const ok = pass ? cards.filter((c) => pass.has(c.el)) : [], pool = ok.length ? ok : cards, has = (el) => !!el && cards.some((c) => c.el === el);
  if (!has(st.hearthEl)) {
    const up = upperCards(pool, 200), list = up.length ? up : upperCards(pool, 90).length ? upperCards(pool, 90) : pool;
    const c = list.slice().sort((a, b) => b.width - a.width)[0];
    st.hearthEl = c ? c.el : null;
  }
  // the nearest cards to the hearth's, so that a walk over the cards (which
  // goes from a card to a near one) passes both
  const h = cards.find((c) => c.el === st.hearthEl), mid = (c) => [c.left + c.width / 2, c.top];
  const dist = (c) => (h ? Math.hypot(mid(c)[0] - mid(h)[0], 2 * (mid(c)[1] - mid(h)[1])) : 0);
  const others = byTop(pool, (c) => c.el !== st.hearthEl && c.width >= 90).sort((a, b) => dist(a) - dist(b));
  if (!has(st.doorEl)) st.doorEl = others.length ? others[0].el : st.hearthEl;
  if (!has(st.thirdEl)) st.thirdEl = (others.find((c) => c.el !== st.doorEl) || others[0] || {}).el || st.hearthEl;
  // the churchyard: another card, wide and with room enough above it for the
  // church: no card over it within YARD_H, and the room the card measured
  // under the keep-clear line when it knows it (none: the town's fire is
  // not shown this window, and the straw hunt plays instead)
  if (!has(st.churchEl)) {
    const around = DECOR.all && DECOR.all.length ? [...cards, ...DECOR.all] : cards; // every measured card, platform or not
    const wide = others.filter((c) => c.width >= YARD_W + YARD_ROOM && yardRoom(c, around));
    st.churchEl = (wide.find((c) => c.el !== st.doorEl && c.el !== st.thirdEl) || wide.find((c) => c.el !== st.doorEl) || wide[0] || {}).el || null;
  }
}
// Is there room above card c for the churchyard (YARD_H and a little)? No
// other card's body in the strip above it, and its own measured room (when
// the card carries one) at least as tall.
function yardRoom(c, cards, h = YARD_H + 4) {
  if (c.room != null && c.room < h) return false;
  return !cards.some((o) => o !== c && o.el !== c.el && o.top + (o.height || 0) > c.top - h && o.top < c.top - 2 && o.left < c.left + c.width && o.left + o.width > c.left);
}
const onRole = (st, role) => (cards) => {
  if (!cards.some((c) => c.el === st[role])) chooseRoles(cards, st, null);
  const c = cards.find((q) => q.el === st[role]);
  return c ? [c] : [];
};
// Where a decoration's first box is (viewport px), or null.
function where(d) {
  const b = d && !d.dead && firstBox(d);
  return b ? { l: b.x, r: b.x + b.w, x: b.x + b.w / 2, y: b.y, w: b.w, h: b.h, el: b.card.el, b } : null;
}
// A stop just before a thing on a leg, on the side the walk comes from.
const before = (L, w, gap) => onLeg(L, legDir(L) > 0 ? w.l - gap : w.r + gap);
// A thing's near and far edge on a leg; the leg made long enough to walk up
// to it and past it (back, ahead px), inside its card; the door's corner.
const nearOf = (L, w) => (legDir(L) > 0 ? w.l : w.r), farOf = (L, w) => (legDir(L) > 0 ? w.r : w.l);
const reach = (L, w, back = 70, ahead = 70, pad = 26) => stretchLeg(L, nearOf(L, w) - legDir(L) * back, farOf(L, w) + legDir(L) * ahead, pad);
// Two spots going out from edge e (s: ±1), 30 px apart, at least 22 when the card ends: [inner, outer].
const pair = (L, e, s) => { const o = onLeg(L, e + s * 46), i = onLeg(L, e + s * 16); return [Math.abs(o - i) < 22 ? o - s * 22 : i, o]; };
const toCorner = (L) => { const x = L.c ? L.c.r - 26 : Math.max(L.x0, L.x1); stretchLeg(L, x, x); return onLeg(L, x); };
const face = (a, x) => Math.sign(x - a.x) || a.d;
const fadeIn = (ms) => (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ms, easing: "ease-out" });

// ---- decorations
const HEARTH_W = 56, EMBER_ROOM = 30;
// The hearth on the hearth card: the stones and logs, the badnjak's end
// once it is in, the flames (cycling at 380 ms a frame, never brighter or
// dimmer) and a glow that only breathes, like a lantern's.
function hearthDecor(run, st, S, data) {
  return run.decorate({
    id: "bozic-hearth", zone: "centre-top", at: st.doorEl === st.hearthEl ? 0.45 : 0.62, w: HEARTH_W, h: S.hearth.h + EMBER_ROOM, inset: 8, sink: 2,
    data, pick: onRole(st, "hearthEl"),
    draw: (box) => {
      const dt = box.data, hx = Math.round((box.w - S.hearth.w) / 2), hy = box.h - S.hearth.h;
      const f = (dt.lit ? 1 : 0) + (dt.cover === "snow" ? 2 : dt.cover === "frost" ? 4 : 0);
      box.el.innerHTML = (dt.lit ? `<div class="lt" style="position:absolute;inset:0"><div class="hg" style="position:absolute;inset:0;opacity:${dt.breathe ? 0.62 : 0.25}">${steadyGlowHtml(46, box.w / 2, hy + 14)}</div></div>` : "")
        + frameHtml(S.hearth, f, hx, hy, { cls: "hb" })
        + (dt.lit ? frameHtml(S.flame, dt.low ? 3 : 0, hx + 2, hy + 2, { cls: "hf" }) : "");
      const hg = box.el.querySelector(".hg"), img = box.el.querySelector(".hf img"); // the glow steady: only the slow breath below
      if (hg && dt.breathe) hg.animate([{ opacity: 0.55 }, { opacity: 0.7 }], { duration: 2400, direction: "alternate", iterations: Infinity, easing: "ease-in-out" });
      if (img) run.loop(img, S.flame.w, 1140, 3, dt.low ? 3 : 0);
      if (dt.fade && performance.now() - dt.fade < 300) for (const el of box.el.querySelectorAll(".lt, .hf")) el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 2000, easing: "ease-in" });
    },
    grow: fadeIn(data.lit ? 2000 : 600),
  });
}
// The straw along the hearth card's top, as far as it is spread (st.straw:
// the strip's width); spreading grows it from its left end.
function strawDecor(run, st, S, grow) {
  return edgeStrip(run, "bozic-straw", {
    h: S.straw.h, inset: 12, sink: 2, pick: onRole(st, "hearthEl"),
    sprite: () => S.straw, frames: (box) => strawFrame(box.ctx || st.ctx),
    drawn: (box, strip) => { strip.style.transformOrigin = "0 50%"; strip.style.width = `${Math.max(0, Math.round(box.w * st.straw))}px`; },
    grow: grow ? (box) => box.el.firstChild.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 1600, easing: "ease-out" }) : undefined,
  });
}
// One picture standing on a card (sheaf, oak, sapling, table): draw(box) → [sprite, frame] or null.
function standing(run, st, S, id, role, sp, o, pic) {
  return run.decorate({
    id, zone: o.zone || "centre-top", at: o.at, w: sp.w, h: sp.h, inset: o.inset || 8, sink: 2, pick: onRole(st, role),
    draw: (box) => {
      const f = pic(box.ctx || st.ctx);
      box.el.innerHTML = f == null ? "" : frameHtml(sp, f, 0, 0, { cls: "pc", foot: true });
      if (f != null && o.sway) sway(box.el.firstChild, windOf(box.ctx || st.ctx), { k: o.sway, origin: "50% 100%" });
    },
    grow: fadeIn(o.grow || 600),
  });
}
const sheafDecor = (run, st, S) => standing(run, st, S, "bozic-sheaf", "hearthEl", S.sheaf, { zone: "top-left", inset: 10 }, (c) => (st.straw > 0 ? null : sheafFrame(c)));
const oakDecor = (run, st, S) => standing(run, st, S, "bozic-oak", "doorEl", S.oak, { zone: "top-right", inset: 6, sway: 0.4, grow: 800 }, (c) => (st.oak === "leaning" ? oakFrame(c) : null));
const saplingDecor = (run, st, S) => standing(run, st, S, "bozic-sapling", st.thirdEl !== st.hearthEl ? "thirdEl" : "doorEl", S.sapling, { at: 0.5 }, (c) => (st.sapCut ? null : saplingFrame(c)));
const tableDecor = (run, st, S) => standing(run, st, S, "bozic-table", "thirdEl", S.table, { at: st.thirdEl === st.hearthEl ? 0.2 : 0.5 }, () => st.tableF);
// The fruit tree with its bundles (st.bundles of the five spots), which
// sway in the wind from where they hang.
function treeDecor(run, st, S) {
  const sp = S.tree, bu = S.bundle;
  return run.decorate({
    id: "bozic-tree", zone: "centre-top", at: st.thirdEl === st.hearthEl ? 0.2 : 0.5, w: sp.w, h: sp.h, inset: 8, sink: 2, pick: onRole(st, "thirdEl"),
    draw: (box) => {
      const c = box.ctx || st.ctx;
      box.el.innerHTML = frameHtml(sp, treeFrame(c), 0, 0) + TREE_SPOTS.slice(0, st.bundles).map(([x, y]) => frameHtml(bu, bundleFrame(c), 2 * x + 3 - bu.w / 2, 2 * y + 2, { cls: "bu" })).join("");
      for (const el of box.el.querySelectorAll(".bu")) sway(el, windOf(c), { k: 0.8, origin: "50% 0%" });
    },
    grow: fadeIn(600),
  });
}
// The churchyard at its card's left: the church, and right of it the town's
// fire (the pile with the twigs laid so far, the flames cycling at 380 ms a
// frame like the hearth's, a small glow at a fixed opacity that never
// pulses). The townspeople stand on the fire's right, so the card needs
// YARD_ROOM px more.
const YARD_W = 104, YARD_H = 60, FIRE_X = 60, YARD_ROOM = 120; // px: the box; the fire's left edge in it; room right of it
function yardDecor(run, st, S) {
  return run.decorate({
    id: "bozic-churchyard", zone: "top-left", w: YARD_W, h: YARD_H, inset: 8, sink: 2, pick: onRole(st, "churchEl"),
    draw: (box) => {
      const c = box.ctx || st.ctx, F = yardFire(c), py = box.h - S.pile.h;
      box.el.innerHTML = frameHtml(S.church, churchFrame(c), 0, box.h - S.church.h, { cls: "ch" })
        + `<div class="yg" style="position:absolute;left:0;top:0;opacity:${F.glow}">${steadyGlowHtml(40, FIRE_X + S.pile.w / 2, py + 16)}</div>`
        + frameHtml(S.pile, Math.min(4, st.twigs || 0), FIRE_X, py, { cls: "yp" })
        + frameHtml(S.flame, F.low ? 3 : 0, FIRE_X + 2, py + 2, { cls: "yf" });
      const img = box.el.querySelector(".yf img");
      if (img) run.loop(img, S.flame.w, 1140, 3, F.low ? 3 : 0);
    },
    grow: fadeIn(1200),
  });
}
// One ember from the churchyard's fire; and one every yardFire().gap ms
// while the churchyard is shown.
function yardEmber(run, b, S, ctx) {
  const r = emberRise(ctx);
  rise(run, b.el, S.ember, FIRE_X + S.pile.w / 2 + (Math.random() * 8 - 4), b.h - S.pile.h + 10, { up: r.up, ms: 2200 + Math.random() * 600, dx: r.dx * (0.7 + Math.random() * 0.3) + (Math.random() * 6 - 3), cls: "em" });
}
function yardEmbers(run, st, S) {
  if (st.yardTicking) return;
  st.yardTicking = true;
  const tick = () => {
    if (run.dead) return;
    const b = st.yardD && !st.yardD.dead && firstBox(st.yardD);
    if (b && DECOR.state === "shown" && b.el.isConnected) yardEmber(run, b, S, st.ctx);
    run.later(yardFire(st.ctx).gap, tick);
  };
  run.later(400, tick);
}
// Where a bundle hangs on the tree (viewport px, its foot), spot k.
const spotAt = (t, k, bu) => { const [x, y] = TREE_SPOTS[Math.min(k, TREE_SPOTS.length - 1)]; return { x: t.l + 2 * x + 3, y: t.y + 2 * y + 2 + bu.h }; };

// Changes of the window's things.
function takeOak(run, st) {
  if (st.oak !== "leaning") return;
  st.oak = "carried";
  const b = firstBox(st.oakD), el = b && b.el.firstChild;
  if (el) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }).finished.then(() => DECOR.redraw(st.oakD), () => {});
}
function leanOak(run, st, S) {
  if (st.oak === "leaning") return;
  st.oak = "leaning";
  if (st.oakD && !st.oakD.dead) DECOR.redraw(st.oakD);
  else st.oakD = oakDecor(run, st, S);
  const b = firstBox(st.oakD);
  if (b && b.el.firstChild) b.el.firstChild.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 800, easing: "ease-out" });
}
function lightUp(run, st) {
  if (st.lit) return;
  Object.assign(st, { lit: true, oak: "in" });
  Object.assign(st.hearth.data, { lit: true, fade: performance.now() });
  DECOR.redraw(st.hearth);
}
function spreadStraw(run, st, S, grow = true) {
  if (st.straw > 0) return;
  st.straw = 1;
  const b = firstBox(st.sheafD), el = b && b.el.firstChild;
  if (el) run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished.then(() => DECOR.redraw(st.sheafD), () => {});
  else if (st.sheafD) DECOR.redraw(st.sheafD);
  st.strawD = strawDecor(run, st, S, grow);
}
// The strip shrinks from its right end by a third (gathered up).
function gatherStraw(run, st) {
  const from = st.straw;
  if (from <= 0) return;
  st.straw = Math.max(0, Math.round((from - 0.34) * 100) / 100);
  const b = firstBox(st.strawD), strip = b && b.el.firstChild;
  if (strip) run.fx(strip, [{ transform: "scaleX(1)" }, { transform: `scaleX(${st.straw / from})` }], { duration: 800, easing: "ease-in-out", fill: "forwards" }).finished.then(() => DECOR.redraw(st.strawD), () => {});
}
function breakBread(run, st, S) {
  if (st.broken) return;
  st.broken = true;
  st.tableF = 1;
  const b = firstBox(st.tableD), base = b && b.el.querySelector(".pc");
  if (!base) return;
  const nx = frameEl(S.table, 1, 0, 0);
  base.after(nx);
  run.fx(nx, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, fill: "forwards" }).finished.then(() => { setFrame(base, S.table, 1); nx.remove(); }, () => nx.remove());
}

// ---- the embers: one at a time from the flames, each fading in and out as
// it rises (2.2–2.8 s), every st.gap ms, every STIR ms while the fire is
// stirred; only while the hearth is lit and the decorations are shown.
function embers(run, st, S) {
  if (st.ticking) return;
  st.ticking = true;
  let n = 0;
  const tick = () => {
    if (run.dead) return;
    const d = st.hearth, b = d && !d.dead && firstBox(d);
    if (b && d.data.lit && DECOR.state === "shown" && b.el.isConnected) {
      const r = emberRise(st.ctx);
      rise(run, b.el, S.ember, b.w / 2 + (Math.random() * 8 - 4), b.h - S.hearth.h + 10, { up: r.up, ms: 2200 + Math.random() * 600, dx: r.dx * (0.7 + Math.random() * 0.3) + (Math.random() * 6 - 3), cls: "em" });
      if (++n % 3 === 0) setFrame(b.el.lastElementChild, S.ember, 1);
    }
    run.later(performance.now() < (st.stir || 0) ? STIR : st.gap, tick);
  };
  run.later(200, tick);
}

// ---- the cast
// data-sf-actor of the first visitor (the live self-test looks for him)
const VISITOR = { name: "polozajnik" };
// Each figure's strips, umbrella spot and mouth; and what it can carry.
const CAST = {
  deda: { snow: "dedaSnow", shades: "dedaShades", umb: [8, -16], mouth: [6, 10] },
  polozajnik: { snow: "polozajnikSnow", shades: "polozajnikShades", umb: [8, -16], mouth: [6, 12] },
  baka: { snow: "bakaSnow", shades: "bakaShades", umb: [8, -16], mouth: [6, 10] },
  komsinica: { snow: "bakaSnow", shades: "bakaShades", umb: [8, -16], mouth: [6, 10] },
  unuk: { snow: "unukSnow", shades: "unukShades", umb: [2, -18], mouth: [4, 8] },
  unuka: { snow: "unukaSnow", shades: "unukShades", umb: [2, -18], mouth: [4, 8] },
  gradjanin: { snow: "polozajnikSnow", shades: "polozajnikShades", umb: [8, -16], mouth: [6, 12] },
  gradjanka: { snow: "bakaSnow", shades: "bakaShades", umb: [8, -16], mouth: [6, 10] },
  dete: { snow: "unukSnow", shades: "unukShades", umb: [2, -18], mouth: [4, 8] },
};
// The twig in the hanging front hand, by figure.
const PINS = { oak: [-20, 6], armful: [14, 18], sieve: [22, 18], bundle: [12, 8], twig: { gradjanin: [16, 12], gradjanka: [16, 10], dete: [10, 4] } };
const pin = (img, on) => { img.style.opacity = on ? "" : "0"; return img; };
// Show or hide what a figure carries (data-look), with a short fade in.
function showPin(run, a, look, on) {
  for (const e of a.el.querySelectorAll(`[data-look="${look}"]`)) {
    e.style.opacity = on ? "" : "0";
    if (on && run) run.fx(e, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  }
}
// w: what it carries from the start (axe, oak, towel, armful, bundle), lead
// (the one who breathes in a frost).
function dressAs(run, S, kind, look, w = {}) {
  const c = CAST[kind], kid = kind === "unuk" || kind === "unuka";
  return (el) => {
    if (kind === "deda") pin(run.wear(el, S.dedaAxe, null, null, "axe"), w.axe);
    if (kind === "polozajnik") pin(run.wear(el, S.towel, null, null, "towel"), w.towel);
    if (kind === "deda") pin(run.wear(el, S.oakCarried, ...PINS.oak, "oak"), w.oak);
    if (kind === "baka") pin(run.wear(el, S.sieve, ...PINS.sieve, "sieve"), false);
    if (kind === "baka" || kind === "deda") pin(run.wear(el, S.armful, ...PINS.armful, "armful"), w.armful);
    if (kid) pin(run.wear(el, S.bundle, ...PINS.bundle, "bundle"), w.bundle);
    if (PINS.twig[kind]) pin(run.wear(el, S.twig, ...PINS.twig[kind], "twig"), w.twig);
    LOOKS.dress(run, el, look, { umbrella: c.umb, strips: { snow: S[c.snow], shades: S[c.shades] }, glow: 70, mouth: w.lead ? c.mouth : null });
  };
}
// A figure of the scene, on its own (not in the group).
const extra = (C, run, S, kind, look) => C.actor(S[kind], kind, { dress: dressAs(run, S, kind, look, {}) });
const walkCards = (run, look) => DECOR.forPass(run.owner).filter((c) => c.room >= 54 + (look.acc === "umbrella" ? 18 : 0));
// The household on a route over the cards (groupPass, the others on the
// leader's trail), through the cards in o.want, with the stops o.stops(C,
// M, legs, look) gives; without cards along the bottom edge (o.edge(C, M,
// look) its stops). o.after(C, M, legs) once they have walked. o.gap: px
// between them (wider behind the carried oak's crown).
function household(run, S, ctx, o) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, cards = walkCards(run, look);
  const [legs, side] = routeTo(run, cards, o.want, o.side, o.start);
  return castPass(run, { side, cards, legs, speed: 58 * k, cycle: 480 / k }, async (C, L) => {
    const M = o.cast.map(([kind, w = {}], i) => ({ kind, i, a: C.actor(S[kind], kind, { dress: dressAs(run, S, kind, look, { ...w, lead: i === 0 }) }) }));
    const stops = L ? (o.stops ? o.stops(C, M, L, look) : []) : o.edge ? o.edge(C, M, look) : [];
    const slip = L && o.slip && look.slip ? { frame: 5, who: (m) => m.i === 0, min: 90, at: 0.4 } : null;
    await groupPass(C, L, M, { side, gap: o.gap || 24, formation: o.line ? "line" : "trail", beat: "all", stops, stand: 0, slip, edge: 20, maxMs: 14000 });
    if (o.after) await o.after(C, M, L);
  });
}
// A route over the cards through the wanted ones, in their order, from
// either side (the one given when both do as well) → [legs or null, side].
function routeTo(run, cards, list, side, start) {
  const order = (list || []).filter(Boolean), want = new Set(order);
  if (cards.length < 2) return [null, side];
  const score = (legs) => { const at = order.map((el) => legOnCard(legs, el)); return at.filter((i) => i >= 0).length + (at.every((i, k) => i >= 0 && (!k || i > at[k - 1])) ? 0.5 : 0); };
  let best = null, bs = side;
  for (const s of [side, -side]) {
    const legs = routeVia(run, { cards, side: s, want: want.size ? want : undefined, score: want.size ? score : undefined, enough: want.size + 0.5, start: start || undefined, max: 5 });
    if (legs && (!best || (want.size && score(legs) > score(best)))) { best = legs; bs = s; }
  }
  if (!want.size || (best && score(best) > want.size)) return [best, bs];
  // no walk over near cards passes them all: straight from one to the next
  const cs = order.map((el) => cards.find((c) => c.el === el)).filter(Boolean), cx = (c) => c.left + c.width / 2;
  if (!cs.length) return [best, bs];
  const dir = (i) => Math.sign(i < cs.length - 1 ? cx(cs[i + 1]) - cx(cs[i]) : i ? cx(cs[i]) - cx(cs[i - 1]) : 0) || side, legs = [];
  cs.forEach((c, i) => { if (!legs.length || legs[legs.length - 1].c !== c) legs.push(cardLeg(c, dir(i), 26)); });
  return [legs, dir(0)];
}
const midEdge = (action, who) => [{ leg: 0, x: innerWidth / 2, action, who }];
const OAK_GAP = 60;
// A thing lifted from (x, y) to a hand (x1, y1) with C.lob, held there, then gone.
async function lift(C, sp, name, x, y, x1, y1, o = {}) {
  const t = C.actor(sp, name);
  if (!C.tied) t.el.dataset.sfFixed = "";
  C.place(t, x, y, 1);
  const ok = (await C.lob(t, x1, y1, Math.max(0, y - y1) + (o.lift || 12), { up: o.up || 450, down: 300 })) && (await C.wait(o.hold || 1000));
  t.el.remove();
  return ok;
}
const handOf = (a, up = 8) => ({ x: a.x + a.d * 6, y: a.y - a.h + up });

// ---- the scenes
// Lead-up, the small hours and dawn: the cutting. The grandfather (with the
// axe) and the boy walk to the sapling; three slow strokes; it tips over
// about its foot and fades; the oak goes on his shoulder.
function cutting(run, st, S, ctx, side) {
  const sap = where(st.sapD), n = strokes(ctx);
  const carry = (M) => { st.cut = true; showPin(null, M[0].a, "axe", false); showPin(null, M[0].a, "oak", true); };
  return household(run, S, ctx, {
    side, cast: [["deda", { axe: true }], ["unuk"]], want: [sap && sap.el], slip: slipFor(ctx, "cutting"), gap: OAK_GAP,
    stops: (C, M, legs) => {
      const g = sap ? legOnCard(legs, sap.el) : -1;
      if (g < 0) { carry(M); return []; }
      reach(legs[g], sap, 90, 30);
      return [{ leg: g, x: before(legs[g], sap, 22), action: async () => {
        const a = M[0].a, d = face(a, sap.x);
        if (M[1]) C.pose(M[1].a, KF.stand, face(M[1].a, sap.x));
        for (let k = 0; k < n; k++) if (!(await C.hold([[a, D.axeUp, d]], 700)) || !(await C.hold([[a, D.axeDown, d]], 700))) return false;
        fell(run, st, d);
        if (!(await C.hold([[a, D.stand, d]], 2000))) return false;
        showPin(run, a, "axe", false);
        showPin(run, a, "oak", true);
        return C.wait(600);
      } }];
    },
    edge: (C, M) => { carry(M); return []; },
  });
}
// The sapling turns about its foot (away from him) and fades.
function fell(run, st, d) {
  const b = firstBox(st.sapD), el = b && b.el.querySelector(".pc");
  const done = () => { st.sapCut = true; DECOR.redraw(st.sapD); };
  st.cut = true;
  if (!el) return done();
  run.fx(el, [{ transform: "rotate(0deg)" }, { transform: `rotate(${80 * d}deg)` }], { duration: 1400, easing: "ease-in", fill: "forwards" }).finished
    .then(() => run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 600, fill: "forwards" }).finished).then(done, () => {});
}
// Lead-up, morning and afternoon: the oak is brought to the door and leaned
// there; once it leans, the grandmother brings an armful of straw to the
// sheaf, the children stopping to look at the oak.
function toDoor(run, st, S, ctx, side) {
  if (st.oak === "none") {
    return household(run, S, ctx, {
      side, cast: [["deda", { oak: true }], ["unuk"]], want: [st.doorEl], slip: slipFor(ctx, "toDoor", true), gap: OAK_GAP,
      stops: (C, M, legs) => {
        const g = legOnCard(legs, st.doorEl);
        if (g < 0) return [];
        return [{ leg: g, x: toCorner(legs[g]), action: async () => {
          const a = M[0].a;
          if (!(await C.hold([[a, D.stoop, 1]], 1200))) return false;
          showPin(run, a, "oak", false);
          leanOak(run, st, S);
          return C.wait(500);
        } }];
      },
      after: () => leanOak(run, st, S), // not by the door this time: it leans there all the same
    });
  }
  const kids = Math.random() < 0.6, hearth = where(st.hearth), sheaf = where(st.sheafD);
  return household(run, S, ctx, {
    side, cast: [["baka", { armful: true }], ...(kids ? [["unuk"], ["unuka"]] : [])], want: [st.doorEl, hearth && hearth.el], slip: slipFor(ctx, "toDoor"),
    stops: (C, M, legs) => {
      const out = [], gd = legOnCard(legs, st.doorEl), gh = hearth ? legOnCard(legs, hearth.el) : -1;
      if (kids && gd >= 0 && st.doorEl !== st.hearthEl) out.push({ leg: gd, x: onLeg(legs[gd], toCorner(legs[gd]) - 30), who: (m) => m.i > 0, action: (m) => C.hold([[m.a, KF.stand, 1]], 1000) });
      if (gh >= 0) reach(legs[gh], sheaf || hearth, 40, 40);
      if (gh >= 0) out.push({ leg: gh, x: onLeg(legs[gh], sheaf ? sheaf.r + 14 : hearth.l - 20), who: (m) => m.i === 0, action: async () => {
        const a = M[0].a, d = sheaf ? face(a, sheaf.x) : a.d;
        showPin(null, a, "armful", false);
        return (await C.hold([[a, BK.armful, d]], 600)) && C.hold([[a, BK.give, d]], 600);
      } });
      return out;
    },
  });
}
// Lead-up, dusk: carrying it in. They take the oak from the door, the
// grandmother waits by the hearth; right foot first while she throws grain
// from the sieve; the oak is laid on the hearth, the fire is lit, the straw
// is spread.
async function carryIn(run, st, S, ctx, side) {
  const hearth = where(st.hearth), door = st.doorEl;
  let off = Promise.resolve(true), there = false;
  const done = await household(run, S, ctx, {
    side, cast: [["deda", { oak: st.oak !== "leaning" }], ["unuk"]], want: [door, hearth && hearth.el], slip: slipFor(ctx, "carryIn"), gap: OAK_GAP,
    stops: (C, M, legs, look) => {
      const a = M[0].a, out = [], gd = legOnCard(legs, door), gh = hearth ? legOnCard(legs, hearth.el) : -1;
      if (gd >= 0 && door !== st.hearthEl && (gh < 0 || gd < gh) && st.oak === "leaning") {
        out.push({ leg: gd, x: toCorner(legs[gd]), who: (m) => m.i === 0, action: async () => {
          if (!(await C.hold([[a, D.stoop, 1]], 800))) return false;
          takeOak(run, st);
          showPin(run, a, "oak", true);
          return true;
        } });
      } else { takeOak(run, st); showPin(null, a, "oak", true); }
      if (gh < 0) return out;
      there = true;
      const L = reach(legs[gh], hearth), d = legDir(L), baka = extra(C, run, S, "baka", look);
      const her = C.wait(3000).then((go) => go && C.drop(baka, L, onLeg(L, farOf(L, hearth) + d * 16), -d));
      out.push({ leg: gh, x: before(L, hearth, 26), who: (m) => m.i === 0, action: async () => {
        // right foot first, while the grain is thrown over him
        if (!(await her)) return false;
        showPin(null, baka, "sieve", true);
        C.pose(baka, BK.throw, -d);
        for (const ms of [0, 500, 1000]) run.later(ms, () => { if (!C.halted && !run.dead) puff(run, baka.x - d * 22, baka.y - 26, { n: 6, spread: 10, colour: "#e3c46a", dy: -6 }); });
        if (!(await C.hold([[a, D.step, d]], 900)) || !(await C.walk(a, L, onLeg(L, a.x + d * 8)))) return false;
        showPin(null, baka, "sieve", false);
        C.pose(baka, 0, -d);
        if (!(await C.hold([[a, D.stoop, d]], 1000))) return false;
        showPin(null, a, "oak", false);
        lightUp(run, st);
        if (!(await C.hold([[a, D.stand, d]], 1800))) return false;
        spreadStraw(run, st, S);
        if (!(await C.wait(1600))) return false;
        off = C.walk(baka, L, d > 0 ? L.x1 : L.x0).then((ok) => ok && C.exit(baka, d));
        return true;
      } });
      return out;
    },
    after: () => off,
  });
  // the hearth not on the way, or the walk over: the evening comes all the
  // same (cut short, the next sequence carries it in)
  if (there && !done) return;
  takeOak(run, st);
  lightUp(run, st);
  spreadStraw(run, st, S, false);
}
// Lead-up, the evening: the straw hunt. The grandmother clucks at the
// straw's end; the children hop along it, pecking, and cheeps rise; twice
// one finds a walnut or a sweet and holds it up.
async function strawHunt(run, st, S, ctx, side) {
  const look = LOOKS.of(ctx), hearth = where(st.hearth), cards = walkCards(run, look);
  const [legs] = hearth ? routeTo(run, cards, [hearth.el], side) : [null], g = hearth ? legOnCard(legs, hearth.el) : -1;
  if (g < 0) {
    return household(run, S, ctx, { side, cast: [["baka"], ["unuk"], ["unuka"]], slip: slipFor(ctx, "strawHunt"),
      edge: (C) => midEdge(async (m) => { for (let k = 0; k < 2; k++) { C.pose(m.a, KF.peck); if (!(await C.wait(600))) return false; C.pose(m.a, 0); if (!(await C.wait(300))) return false; } return true; }, (m) => m.i > 0) });
  }
  const L = legs[g], d = legDir(L), k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs: [L], speed: 58 * k, cycle: 480 / k }, async (C) => {
    const baka = extra(C, run, S, "baka", look), kids = [extra(C, run, S, "unuk", look), extra(C, run, S, "unuka", look)];
    if (!(await C.drop(baka, L, L.x0, d))) return;
    C.pose(baka, BK.cluck, d);
    const finds = new Set();
    while (finds.size < 2) finds.add(`${Math.floor(Math.random() * 2)}:${Math.floor(Math.random() * 4)}`);
    const hunt = async (a, j) => {
      if (!(await C.wait(500 + j * 400)) || !(await C.drop(a, L, onLeg(L, L.x0 + d * (28 + j * 22)), d))) return false;
      const hops = 4 + Math.floor(Math.random() * 3);
      for (let h = 0; h < hops; h++) {
        if (!(await C.jump(a, onLeg(L, a.x + d * (10 + Math.random() * 6)), L.y, 8, 4, 380))) return false;
        C.pose(a, KF.peck, d);
        if (h % 2 === 0) peep(run, st, S, a);
        if (!(await C.wait(500))) return false;
        if (finds.has(`${j}:${h}`)) {
          C.pose(a, KF.found, d);
          const hand = handOf(a, 2);
          if (!(await lift(C, Math.random() < 1 / 3 ? S.sweet : S.walnut, "walnut", a.x + d * 6, a.y, hand.x, hand.y, { up: 400, lift: 14 }))) return false;
        }
      }
      C.pose(a, KF.stand, -d);
      return true;
    };
    if (!(await Promise.all(kids.map(hunt))).every(Boolean)) return;
    for (const a of kids) if (!(await C.exit(a, d))) return;
    C.pose(baka, 0, d);
    if (await C.walk(baka, L, L.x1)) await C.exit(baka, d);
  });
}
// Lead-up, dusk (once the household's fire is lit): the churchyard. The
// townspeople come one after another, each with a twig of oak tied with
// straw, put it from close by on the one fire beside the church, a short
// small arc from the hand (the pile grows,
// one ember rises; the flames stay as they are) and step back to stand by
// it, the child nearest, a while; then they go home the way they came.
// They come from the right, the side away from the church, so nobody
// crosses the fire or stands on the church. Without the churchyard's card they only walk by
// with their twigs along the bottom.
const LAY = { gradjanin: PO.clasp, gradjanka: BK.throw, dete: KF.carry }; // the arm out over the fire
const HAND = { gradjanin: 20, gradjanka: 22, dete: 12 }; // px from the top to that hand
const STAND = { gradjanin: 0, gradjanka: 0, dete: KF.stand };
async function churchyard(run, st, S, ctx, side) {
  const look = LOOKS.of(ctx), yard = where(st.yardD), cards = walkCards(run, look), c = yard && cards.find((q) => q.el === yard.el);
  if (!c) return household(run, S, ctx, { side, cast: TOWN.map((kind) => [kind, { twig: true }]), slip: false, gap: 30 });
  const fire = { l: yard.l + FIRE_X, r: yard.l + FIRE_X + S.pile.w, x: yard.l + FIRE_X + S.pile.w / 2 };
  const L = cardLeg(c, -1, 26), d = -1, k = look.hurry ? LOOKS.HURRY : 1, at = (x) => onLeg(L, x);
  // where each lays its twig (right of the fire) and then stands: the first
  // further back, side by side with a little gap, each by its own width
  const gap = (i, j) => (S[TOWN[i]].w + S[TOWN[j]].w) / 2 + 4;
  const near = at(fire.r + 12), mid = at(fire.r + 12 + gap(2, 1)), ends = [at(fire.r + 12 + gap(2, 1) + gap(1, 0)), mid, near];
  const topY = yard.y + yard.h - S.pile.h + 18; // the pile's top
  return castPass(run, { side: d, legs: [L], speed: 50 * k, cycle: 520 / k }, async (C) => {
    const M = TOWN.map((kind, i) => C.actor(S[kind], kind, { dress: dressAs(run, S, kind, look, { twig: true, lead: i === 0 }) }));
    const come = async (a, i) => {
      const kind = TOWN[i];
      if (!(await C.wait(i * 1800)) || !(await C.drop(a, L, L.x0, d)) || !(await C.walk(a, L, near))) return false;
      C.pose(a, LAY[kind], d);
      showPin(null, a, "twig", false);
      const hand = handOf(a, HAND[kind]), t = C.actor(S.twig, "twig");
      C.place(t, hand.x, hand.y, d);
      const ok = await C.lob(t, fire.x + (i - 1) * 6, topY, 6, { up: 320, down: 320 });
      t.el.remove();
      if (!ok) return false;
      st.twigs = (st.twigs || 0) + 1;
      DECOR.redraw(st.yardD);
      const b = firstBox(st.yardD);
      if (b) yardEmber(run, b, S, ctx);
      C.pose(a, STAND[kind], d);
      if (!(await C.wait(500))) return false;
      if (Math.abs(ends[i] - a.x) > 1 && !(await C.walk(a, L, ends[i]))) return false;
      C.pose(a, STAND[kind], face(a, fire.x));
      return true;
    };
    if (!(await Promise.all(M.map(come))).every(Boolean)) return;
    // they stand by the fire a while
    if (!(await C.wait(4000))) return;
    // home, the way they came
    await Promise.all(M.map((a, i) => C.wait(i * 300).then((go) => go && C.walk(a, L, L.x0)).then((ok) => ok && C.exit(a, -d))));
  });
}
// A cheep rising from a pecking child (it stands for the sound).
function peep(run, st, S, a) {
  const b = firstBox(st.strawD);
  if (b && b.el.isConnected) rise(run, b.el, S.peep, a.x - b.x + a.d * 4, a.y - a.h + 4 - b.y, { up: 12, ms: 1200, dx: a.d * 3, cls: "pp" });
}
// Day 0: the first visitor. The grandparents wait by the hearth; he comes
// over the cards, steps in right foot first, stirs the fire (the embers
// come every 300 ms for 3 s), opens his arms, shakes hands and is given the
// towel; then he goes on. Snow: the grandfather looks up, palm out, and
// jumps for joy; rain: only the look up.
async function visitor(run, st, S, ctx, side) {
  const look = LOOKS.of(ctx), hearth = where(st.hearth), cards = walkCards(run, look), pun = punchline(ctx);
  const [legs, dir] = hearth ? routeTo(run, cards, [hearth.el], side) : [null, side], g = hearth ? legOnCard(legs, hearth.el) : -1;
  if (g < 0) {
    // without the hearth on the way: his step and wish at mid-route (no fire to stir)
    const beats = (C, M) => async () => {
      const a = M[0].a;
      if (!(await C.hold([[a, PO.step, a.d]], 900))) return false;
      showPin(run, a, "towel", true);
      return C.hold([[a, PO.wish, a.d]], 1000);
    };
    return household(run, S, ctx, { side, cast: [["polozajnik"]], slip: false,
      stops: (C, M, L) => [{ leg: 0, x: (L[0].x0 + L[0].x1) / 2, action: beats(C, M) }], edge: (C, M) => midEdge(beats(C, M)) });
  }
  const k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side: dir, legs, speed: 58 * k, cycle: 480 / k }, async (C) => {
    const L = reach(legs[g], hearth), d = legDir(L), near = nearOf(L, hearth), far = farOf(L, hearth);
    const p = C.actor(S.polozajnik, VISITOR.name, { dress: dressAs(run, S, "polozajnik", look, { lead: true }) });
    const deda = extra(C, run, S, "deda", look), baka = extra(C, run, S, "baka", look);
    // the hosts past the fire, he before it: the stir is seen between them
    const home = onLeg(L, far + d * 16), at = (x) => onLeg(L, x);
    const drops = Promise.all([C.drop(deda, L, at(home + d * 16), -d), C.wait(400).then((go) => go && C.drop(baka, L, at(home + d * 32), -d))]);
    const L0 = legs[0];
    if (!(await C.drop(p, L0, L0.x0, legDir(L0)))) return;
    for (let j = 0; j <= g; j++) {
      const Lj = legs[j];
      if (j) { if (!(await C.jump(p, Lj.x0, Lj.y, 30 + Math.abs(Lj.x0 - p.x) * 0.15))) return; C.land(p, Lj); }
      if (j === g) drops.then((ok) => ok.every(Boolean) && C.walk(deda, L, home)).then((ok) => ok && C.pose(deda, D.stand, -d));
      if (!(await C.walk(p, Lj, j === g ? at(near - d * 22) : Lj.x1))) return;
    }
    if (!(await drops).every(Boolean)) return;
    // right foot first
    if (!(await C.hold([[p, PO.step, d]], 900)) || !(await C.walk(p, L, at(p.x + d * 6)))) return;
    // the sparks
    st.stir = performance.now() + 3000;
    if (!(await C.hold([[p, [PO.strikeUp, PO.strikeDown], d]], 3000, 500))) return;
    // the wish, the handshake, the gift
    if (!(await C.hold([[p, PO.wish, d]], 1600))) return;
    if (!(await C.walk(deda, L, at(p.x + d * 24)))) return;
    if (!(await C.hold([[deda, D.clasp, -d], [p, PO.clasp, d]], 1200))) return;
    C.pose(baka, BK.give, -d);
    showPin(run, p, "towel", true);
    if (!(await C.wait(1000))) return;
    C.pose(baka, 0, -d);
    if (!(await C.walk(deda, L, home))) return;
    C.pose(deda, D.stand, -d);
    if (!(await C.wait(600)) || (pun && !(await joy(C, deda, pun)))) return;
    // he goes on past them, then they go in
    if (!(await C.walk(p, L, d > 0 ? L.x1 : L.x0))) return;
    for (let j = g + 1; j < legs.length; j++) {
      const Lj = legs[j];
      if (!(await C.jump(p, Lj.x0, Lj.y, 30 + Math.abs(Lj.x0 - p.x) * 0.15))) return;
      C.land(p, Lj);
      if (!(await C.walk(p, Lj, Lj.x1))) return;
    }
    const on = C.exit(p, legDir(legs[legs.length - 1]));
    await Promise.all([deda, baka].map((a) => C.walk(a, L, d > 0 ? L.x1 : L.x0).then((ok) => ok && C.exit(a, d))));
    await on;
  });
}
// The punchline: palm up (frames), then a small jump if it says so.
async function joy(C, a, pun) {
  if (!(await C.hold([[a, pun[0], a.d]], pun.length > 1 ? 1500 : 1000))) return false;
  if (pun.length > 1 && !(await C.jump(a, a.x, a.y, 10, pun[1], 520))) return false;
  C.pose(a, D.stand);
  return true;
}
// Day 0: the bread. The family walks to the table and sits round it (the
// grandfather and a child on the near side, the others on the far one; the
// children stand at it); the
// grandfather turns the bread, it is broken; one of them finds the coin
// (a child two times in three) and holds it up.
function bread(run, st, S, ctx, side) {
  const table = where(st.tableD), kids = Math.random() < 0.5 ? ["unuk", "unuka"] : ["unuka", "unuk"];
  const sit = { deda: D.sit, baka: BK.sit, unuk: KF.stand, unuka: KF.stand }, up = { deda: D.palm, baka: BK.tie, unuk: KF.found, unuka: KF.found };
  const finder = (M) => (Math.random() < 2 / 3 ? M[2 + Math.floor(Math.random() * 2)] : M[Math.floor(Math.random() * 2)]);
  return household(run, S, ctx, {
    side, cast: [["deda"], ["baka"], [kids[0]], [kids[1]]], want: [table && table.el], slip: slipFor(ctx, "bread"),
    stops: (C, M, legs) => {
      const g = table ? legOnCard(legs, table.el) : -1;
      if (g < 0) return [];
      const L = reach(legs[g], table, 70, 70, 14), d = legDir(L), [n0, n1] = pair(L, nearOf(L, table), -d), [f0, f1] = pair(L, farOf(L, table), d);
      const spots = [n0, f0, n1, f1].map((x) => ({ leg: g, x }));
      return [{ leg: g, x: spots[0].x, spots, action: async () => {
        const tx = table.x;
        M.forEach((m) => C.pose(m.a, sit[m.kind], face(m.a, tx)));
        if (!(await C.wait(800)) || !(await C.hold([[M[0].a, D.stand, face(M[0].a, tx)]], 1000))) return false;
        breakBread(run, st, S);
        C.pose(M[0].a, D.sit);
        if (!(await C.wait(1500))) return false;
        const f = finder(M), a = f.a, hand = handOf(a, f.kind === "deda" ? 12 : 4);
        C.pose(a, up[f.kind], a.d);
        M.forEach((m) => m !== f && C.pose(m.a, sit[m.kind], face(m.a, a.x)));
        return lift(C, S.coin, "coin", table.l + 2 * (T_BREAD[0] + 1), table.y + 2 * (T_BREAD[1] + 1) + 4, hand.x, hand.y, { hold: 1200 });
      } }];
    },
    edge: (C, M) => midEdge(async () => {
      const f = finder(M), a = f.a, hand = handOf(a, 10);
      C.pose(a, up[f.kind], a.d);
      return lift(C, S.coin, "coin", hand.x, hand.y + 10, hand.x, hand.y - 6, { hold: 1200 });
    }, (m) => m.i === 0),
    after: () => { if (!st.broken) { st.broken = true; st.tableF = 1; if (st.tableD) DECOR.redraw(st.tableD); } },
  });
}
// Day 0, later: the visitor goes home with the towel on his shoulder; at
// the hearth the grandfather shakes his hand once more.
function farewell(run, st, S, ctx, side) {
  const hearth = where(st.hearth), pun = punchline(ctx);
  let deda = null, d = side;
  return household(run, S, ctx, {
    side, cast: [["polozajnik", { towel: true }]], want: [hearth && hearth.el], slip: slipFor(ctx, "farewell"),
    stops: (C, M, legs, look) => {
      const g = hearth ? legOnCard(legs, hearth.el) : -1;
      if (g < 0) return [];
      const L = reach(legs[g], hearth, 40, 80);
      d = legDir(L);
      deda = extra(C, run, S, "deda", look);
      const x = onLeg(L, farOf(L, hearth) + d * 40);
      C.drop(deda, L, x, -d);
      return [{ leg: g, x: onLeg(L, x - d * 26), action: () => C.hold([[deda, D.clasp, -d], [M[0].a, PO.clasp, d]], 1000) }];
    },
    after: async (C, M, legs) => {
      if (!deda) return;
      if (pun && !(await joy(C, deda, pun))) return;
      const L = legs[legOnCard(legs, hearth.el)];
      if (await C.walk(deda, L, d > 0 ? L.x1 : L.x0)) await C.exit(deda, d);
    },
  });
}
// Day 1: the neighbours come. The visitor (now just a neighbour) and the
// neighbour woman walk to the table; the grandfather shakes their hands,
// they sit, the grandmother serves, the neighbour woman takes a walnut;
// they shake hands again and go on to the next house.
function neighbours(run, st, S, ctx, side) {
  const table = where(st.tableD), snow = ctx.family === "snow", storm = ctx.family === "storm";
  let home = Promise.resolve(true);
  return household(run, S, ctx, {
    side, cast: [["polozajnik"], ["komsinica"]], want: [table && table.el], slip: slipFor(ctx, "neighbours"),
    stops: (C, M, legs, look) => {
      const g = table ? legOnCard(legs, table.el) : -1;
      if (g < 0) return [];
      const L = reach(legs[g], table, 110, 70, 14), d = legDir(L), n = nearOf(L, table), far = farOf(L, table), at = (x) => onLeg(L, x), seats = pair(L, n, -d);
      const deda = extra(C, run, S, "deda", look), baka = extra(C, run, S, "baka", look), [seat, by] = pair(L, far, d);
      C.drop(deda, L, seat, -d);
      // they stop short of the table, are greeted there, then sit on its near side, the hosts on the far one
      const spots = pair(L, n - d * 30, -d).map((x) => ({ leg: g, x }));
      return [{ leg: g, x: spots[0].x, spots, action: async () => {
        const [p, k] = M.map((m) => m.a);
        if (!(await C.walk(deda, L, at(p.x + d * 24)))) return false;
        for (const [a, f] of [[p, PO.clasp], [k, BK.throw]]) {
          if (snow) { puff(run, a.x, a.y, { n: 4 }); run.later(400, () => !run.dead && puff(run, a.x, a.y, { n: 4 })); if (!(await C.wait(800))) return false; }
          if (!(await C.hold([[deda, D.clasp, -d], [a, f, d]], 1000))) return false;
        }
        if (!(await Promise.all([C.walk(deda, L, seat), C.walk(p, L, seats[0]), C.walk(k, L, seats[1])])).every(Boolean)) return false;
        C.pose(deda, D.sit, -d);
        C.pose(p, PO.sit, d);
        C.pose(k, BK.sit, d);
        C.drop(baka, L, by, -d).then((ok) => ok && C.pose(baka, BK.give, -d));
        if (!(await C.wait(2000))) return false;
        const hand = handOf(k, 14);
        if (!(await lift(C, S.walnut, "walnut", table.l + 2 * (T_BOWL[0] + 1), table.y + 2 * (T_BOWL[1] + 1) + 4, hand.x, hand.y, { hold: 800 }))) return false;
        if (!(await C.wait(1400))) return false;
        C.pose(p, 0, d);
        C.pose(k, 0, d);
        // goodbye across the table
        if (!storm && !(await C.hold([[deda, D.clasp, -d], [p, PO.clasp, d]], 800))) return false;
        C.pose(deda, D.stand, -d);
        home = C.wait(2500).then((go) => go && Promise.all([deda, baka].map((a) => C.walk(a, L, d > 0 ? L.x1 : L.x0).then((ok) => ok && C.exit(a, d)))));
        return true;
      } }];
    },
    edge: (C, M) => midEdge((m) => C.hold([[m.a, m.kind === "polozajnik" ? PO.clasp : BK.throw, m.a.d]], 1200)),
    after: () => home,
  });
}
// Day 2: the straw goes to the fruit tree. The straw is gathered (the strip
// shrinks from its right end by a third); the children carry a bundle each
// to the tree, where it is thrown up to a branch and hangs there; the one
// who leads ties. At five the tree is full and they only look up at it.
function strawOut(run, st, S, ctx, side) {
  const tree = where(st.treeD), hearth = where(st.hearth), grand = Math.random() < 1 / 3 ? "deda" : "baka", kids = Math.random() < 0.5 ? ["unuk", "unuka"] : ["unuka", "unuk"];
  // none when the straw is gone (nothing is carried)
  const per = st.straw > 0 ? Math.max(0, Math.min(bundlesPer(ctx), 5 - st.bundles)) : 0, carrying = (M) => M.forEach((m) => showPin(run, m.a, m.i ? "bundle" : "armful", true));
  return household(run, S, ctx, {
    side, cast: [[grand], [kids[0]], [kids[1]]], want: [hearth && hearth.el, tree && tree.el], start: hearth && st.straw > 0 ? hearth.el : null, slip: slipFor(ctx, "strawOut"), line: true,
    stops: (C, M, legs) => {
      const out = [], gh = hearth ? legOnCard(legs, hearth.el) : -1, gt = tree ? legOnCard(legs, tree.el) : -1;
      if (gh >= 0 && st.straw > 0) {
        const L = legs[gh];
        out.push({ leg: gh, x: onLeg(L, L.x0 + legDir(L) * 70), action: async () => {
          C.pose(M[0].a, grand === "deda" ? D.stoop : BK.cluck);
          M.slice(1).forEach((m) => C.pose(m.a, KF.peck));
          gatherStraw(run, st);
          if (!(await C.wait(1500))) return false;
          carrying(M);
          return true;
        } });
      } else if (st.straw > 0) { gatherStraw(run, st); carrying(M); }
      if (gt >= 0 && gt > gh) {
        // the elder past the tree, a child either side of its trunk
        const L = reach(legs[gt], tree, 70, 70, 14), d = legDir(L), [k1, gr] = pair(L, farOf(L, tree), d);
        const spots = [gr, k1, onLeg(L, nearOf(L, tree) - d * 14)].map((x) => ({ leg: gt, x }));
        out.push({ leg: gt, x: spots[0].x, spots, action: async () => {
          if (!per) return C.hold(M.map((m) => [m.a, m.i ? KF.stand : 0, face(m.a, tree.x)]), 1000);
          for (const m of M.slice(1, 1 + per)) {
            const a = m.a, hand = handOf(a, 4), to = spotAt(tree, st.bundles, S.bundle);
            if (!(await C.hold([[a, KF.carry, face(a, tree.x)]], 400))) return false;
            showPin(null, a, "bundle", false);
            const b = C.actor(S.bundle, "bundle");
            C.place(b, hand.x, hand.y, 1);
            const ok = await C.lob(b, to.x, to.y, Math.max(0, hand.y - to.y) + 18, { up: 500, down: 300 });
            b.el.remove();
            if (!ok) return false;
            st.bundles = Math.min(5, st.bundles + 1);
            DECOR.redraw(st.treeD);
            C.pose(a, KF.stand);
          }
          showPin(null, M[0].a, "armful", false);
          return C.hold([[M[0].a, grand === "deda" ? D.palm : BK.tie, face(M[0].a, tree.x)]], 1500);
        } });
      }
      return out;
    },
    edge: (C, M) => { gatherStraw(run, st); carrying(M); return []; },
  });
}
// Exceptional weather: the calm minimum, one figure across the cards.
function calm(run, st, S, ctx, side) {
  const kind = ctx.part === "day" && (ctx.dayIndex || 0) < 2 ? "polozajnik" : "deda", look = LOOKS.of(ctx);
  return cardPass(run, { sprite: S[kind], name: kind, side, look, dress: dressAs(run, S, kind, look, { lead: true }) });
}
const SCENES = { cutting, toDoor, carryIn, strawHunt, churchyard, visitor, bread, farewell, neighbours, strawOut, calm };

// ---- one sequence
// The window's decorations for this scene (made once, redrawn when their
// look changes) → the scene to play (the straw hunt when no card can take
// the churchyard).
function setup(run, st, S, ctx, scene) {
  chooseRoles(DECOR.forDecor(run.owner), st, new Set(DECOR.forPass(run.owner).map((c) => c.el)));
  if (scene === "churchyard" && !st.churchEl) scene = "strawHunt";
  if (scene === "churchyard" && !st.yardD) st.yardD = yardDecor(run, st, S);
  const lead = ctx.part === "lead", i = ctx.dayIndex || 0, H = hearthFrame(ctx, scene, st.lit), look = { lit: st.lit, low: H.low, cover: H.cover, breathe: H.breathe, fade: 0 };
  if (!st.hearth) st.hearth = hearthDecor(run, st, S, look);
  else if (["lit", "low", "cover", "breathe"].some((k) => st.hearth.data[k] !== look[k])) { Object.assign(st.hearth.data, look); DECOR.redraw(st.hearth); }
  if (st.straw > 0 && !st.strawD) st.strawD = strawDecor(run, st, S, false);
  if (lead && !st.sheafD) st.sheafD = sheafDecor(run, st, S);
  if (lead && !st.oakD) st.oakD = oakDecor(run, st, S);
  if (scene === "cutting") {
    st.sapCut = false;
    if (!st.sapD) st.sapD = saplingDecor(run, st, S);
    else { DECOR.redraw(st.sapD); const b = firstBox(st.sapD); if (b) fadeIn(600)(b); }
  }
  if (ctx.part === "day" && i < 2) {
    const f = tableFrame(ctx, st.broken);
    if (!st.tableD) { st.tableF = f; st.tableD = tableDecor(run, st, S); } else if (st.tableF !== f) { st.tableF = f; DECOR.redraw(st.tableD); }
  }
  if (ctx.part === "day" && i === 2 && !st.treeD) st.treeD = treeDecor(run, st, S);
  return scene;
}
async function play(run, ctx) {
  const S = sprites(), seq = run.bz ? run.bz.seq : 0;
  let scene = sceneOf(ctx, seq, run.bz);
  const st = run.bz || (run.bz = { ...memOf(ctx, scene), seq: 0, twigs: 0 });
  st.seq++;
  st.ctx = ctx;
  st.gap = emberGap(ctx);
  scene = setup(run, st, S, ctx, scene);
  if (!(await run.settle(1500))) return;
  embers(run, st, S);
  if (st.yardD) yardEmbers(run, st, S);
  const t0 = performance.now();
  await SCENES[scene](run, st, S, ctx, seq % 2 ? -1 : 1);
  const rest = 12000 - (performance.now() - t0);
  if (rest > 0 && !(await run.sleep(Math.min(rest, 5000)))) return;
  await run.sleep(1200);
}

defineSeason({
  id: "bozic-rs",
  name: "Božić",
  since: "0.2.6",
  about: "Serbian Christmas falls on 7 January. A young oak branch is brought into the house with straw for the floor, and the first visitor of the morning stirs the fire for luck.",
  aka: ["Божић"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  region: "nationwide",
  // 7–9 January (25–27 December of the Julian calendar), each feast day with
  // its own recorded act; the lead-up is Badnji dan, 6 January. Tucindan
  // (5 January) is left out (its custom is the roast) and Little Christmas
  // (14 January) is too far for an afterglow.
  date: DATE.fixed(1, 7, 1, 9),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true, // the straw covers only part of one card top; the caps sit beside it
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the first visitor", select: '[data-sf-actor="polozajnik"]' },
    decor: { name: "the hearth", id: "bozic-hearth", min: 1 },
  },
  internals: {
    BZ_PAL, NB_PAL, TOWN_PAL, TOWNW_PAL, TOWNK_PAL, CHURCH, PILE, TWIG, TOWN, YARD_W, YARD_H, FIRE_X, YARD_ROOM, yardRoom, chooseRoles, DEDA, POLO, BAKA, KOMSINICA, UNUK, UNUKA, D, PO, BK, KF, SAPLING, OAK, OAK_CARRIED, HEARTH, FLAME, EMBER, STRAW, SHEAF, TABLE, TREE, TREE_SPOTS, BUNDLE, ART, sprites,
    sceneOf, hearthFrame, emberGap, STIR, emberRise, slipFor, punchline, oakFrame, saplingFrame, strawFrame, sheafFrame, treeFrame, bundleFrame, tableFrame, bundlesAt, bundlesPer, strokes, memOf, churchFrame, yardFire,
  },
});
} // end of the show's own code
}

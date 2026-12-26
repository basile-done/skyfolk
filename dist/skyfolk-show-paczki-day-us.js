// Skyfolk 0.3.4, show file "paczki-day-us": built from src/seasons/paczki-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "paczki-day-us";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, bob, breath, breather, castPass, cell, defineSeason, diaryMark, diaryOf, dots, fadeIn, fadeOut, firstBox, follow, fr, frameEl, frameHtml, grid, lampsLit, lazyArt, line, nod, onCardEl, out, ownCard, pen, pickCard, propLive, propSet, px, routeStepIn, setFrame, shadesAt, shadesOn, sharedArt, shown, snowTop, stamp, steadyGlowHtml, sweat, tint, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// paczki-day-us: Pączki Day, Shrove Tuesday (Polish American communities of the Midwest; one day: in the small hours two wait at a dark bakery door until the window lights, at dawn the queue in winter coats grows, in the morning the door opens and people carry white boxes home while the line stays as long as ever; in the afternoon a box is opened at a table on round filled doughnuts with a pale stripe round the middle and someone bites in where the jam went in; at dusk the box is empty and there is sugar on the table; at night a child on a stool peeks into it)
//
// One decoration on one card: before noon the street (the bakery front and
// the queue beside its door), from the afternoon the table with the box. The
// queue stands in the decoration, so it is there at every moment of a window,
// also on a card that only stands in for one; the few who move (the one
// walking home with a box, the two at the table) are actors.
//
// The bakery has no name, sign or lettering, the box none either. The line
// never gets shorter in any weather: who goes in is replaced at its end.
// The date remembers the window lit (lit), the third comer (early), the
// queue made up (gathered), the box opened (opened) and the doughnuts taken
// from it (taken), each set the moment it is seen.
// Without a card to stand anything on, one of them walks by along the bottom.

// ---- art
const PZ_PAL = {
  ...PAL,
  M: "#9c5a48", m: "#83493a", T: "#2f8a80", t: "#54aaa0", // brick and its mortar, the awning
  L: "#ffe3a0", K: "#3f4a5c", W: "#8a5a34", // lit glass, dark glass, wood
  Q: "#b0691f", q: "#c67f2c", D: "#e0963a", E: "#f3d08f", // golden-brown dough: its shade, itself, its light, the paler stripe
  p: "#f3dfc0", j: "#c02f3d", // thin sugar and the crumb inside, jam
  c: "#ded3b8", h: "#b8aa88", // inside the white box, and its folds
  1: "#3f6d9e", 2: "#5f7040", 3: "#7d4670", 4: "#7a5333", 5: "#70737c", 6: "#b23a3a", // coats
  7: "#e0b23a", 8: "#c5483c", 9: "#2f8c8a", z: "#4a63a8", // hats and scarves
  F: "#d9b98a", x: "#7d7f86",
};

// A grown-up in a winter coat, 12 × 18, facing right. Placeholders: H knit
// hat, V its band, X hair, S scarf, C coat, N its seam, T trousers, B boots.
const COAT = [
  "....HH......", "...HHHH.....", "..HHHHHH....", "..VVVVVV....", "..Xsskss....", "..Xsssss....",
  "...SSSSS....", "..CCCSSCC...", "..CNCCSCC...", "..CNCCSCC...", "..CNCCCCC...", "..CNCCCssC..",
  "..CNCCCCC...", "..CCCCCCC...", "..CCCCCCCC..",
];
const NECK = { 6: "....ss......", 7: "..CCCNNCC...", 8: "..CNCCCCC...", 9: "..CNCCCCC..." };
const LEGS = [
  ["..TT...TT...", ".TT.....TT..", ".BB.....BBB."], ["....TTT.....", "....TT......", "....BBB....."],
  ["...TT..TT...", "..TT....TT..", "..BB....BBB."], [".....TT.....", ".....TT.....", ".....BBB...."],
  ["..TT...TT...", ".BB.....BB..", "............"], [".TT.....TT..", "BB.......BB.", "............"],
  ["...TT.TT....", "...TT.TT....", "...BB.BBB..."], ["...TT.TTT...", "...TT..BB...", "...BBB......"],
];
// The child in the queue, 10 × 14.
const KCOAT = [
  "...HH.....", "..HHHH....", ".VVVVVV...", ".Xsskss...", ".Xsssss...", "..SSSS....",
  ".CCCSCC...", ".CNCSCC...", ".CNCCCsC..", ".CNCCCC...", ".CCCCCCC..",
];
const KNECK = { 5: "...ss.....", 6: ".CCCNCC...", 7: ".CNCCCC..." };
const KLEGS = [
  [".TT...TT..", ".TT...TT..", ".BB...BBB."], ["...TTT....", "...TT.....", "...BBB...."],
  ["..TT.TT...", ".TT...TT..", ".BB...BBB."], ["....TT....", "....TT....", "....BBB..."],
  [".TT..TT...", ".BB..BB...", ".........."], ["TT....TT..", "BB....BB..", ".........."],
  ["..TT.TT...", "..TT.TT...", "..BB.BBB.."], ["..TT.TTT..", "..TT..BB..", "..BBB....."],
];
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 stamp.
const stand8 = (top, legs) => legs.map((l) => [...top, ...l]);
// scarf 0 off, 1 on, 2 on with its end streaming back in the wind
const coated = (top, neck, legs, scarf) => {
  const f = stand8(scarf ? top : fr(top, neck), legs), y = top === COAT ? 6 : 5;
  return scarf === 2 ? f.map((r) => dots(r, [[1, y, "S"], [2, y, "S"], [0, y + 1, "S"], [1, y + 1, "S"]])) : f;
};
// Six people: five grown-ups and a child, each in their own coat, hat, scarf.
const WEAR = [
  { H: "7", V: "a", X: "a", S: "e", C: "1", N: "k", T: "a", B: "k" },
  { H: "8", V: "d", X: "k", S: "F", C: "2", N: "a", T: "x", B: "k" },
  { H: "9", V: "k", X: "b", S: "7", C: "3", N: "k", T: "k", B: "a" },
  { H: "z", V: "k", X: "l", S: "8", C: "4", N: "a", T: "b", B: "k" },
  { H: "3", V: "k", X: "x", S: "v", C: "5", N: "k", T: "k", B: "a" },
  { H: "z", V: "u", X: "l", S: "7", C: "6", N: "d", T: "u", B: "k" },
];
const KID = 5;
const STREET = WEAR.map((map, i) => [0, 1, 2].map((s) => tint(coated(i === KID ? KCOAT : COAT, i === KID ? KNECK : NECK, i === KID ? KLEGS : LEGS, s), map, true)));
const SNOW_ON = [snowTop(STREET[0][1], { rel: true }), snowTop(STREET[KID][1], { rel: true })];
const SHADES = [shadesOn(STREET[0][1], shadesAt([], true)), shadesOn(STREET[KID][1], shadesAt([], true))];

// At home, without coats: a grown-up (12 × 18) and the child (10 × 14).
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 reach, 8 eat.
const HOME = [
  "............", "....XXXX....", "...XXXXXX...", "..XXXsssss..", "..XXsskss...", "...Xsssss...", ".....ss.....",
  "...JJJJJ....", "..JJJJJJJ...", "..JJJJJJJ...", "..JJJJJJJ...", "..sJJJJJs...", "...JJJJJ....", "...TTTTT....", "...TTTTT....",
];
const HOME_ARM = { reach: { 8: "..JJJJJJJJss", 11: "..sJJJJJ...." }, eat: { 6: ".....ss..s..", 7: "...JJJJJJs..", 8: "..JJJJJJJ...", 11: "..sJJJJJ...." } };
const KHOME = [
  "..........", "...XXXX...", "..XXXXXX..", "..XXssss..", ".XXsskss..", ".X.sssss..",
  "..JJJJ....", "..JJJJJ...", "..sJJJs...", "..JJJJJ...", "..TTTT....",
];
const KHOME_ARM = { reach: { 7: "..JJJJJJss", 8: "..sJJJ...." }, eat: { 6: "..JJJJ.s..", 7: "..JJJJJs..", 8: "..sJJJ...." } };
const atHome = (top, arm, legs) => [...stand8(top, legs.slice(0, 7)), [...fr(top, arm.reach), ...legs[6]], [...fr(top, arm.eat), ...legs[6]]];
const GROWN = tint(atHome(HOME, HOME_ARM, LEGS), { X: "a", J: "9", T: "b", B: "k" }, true);
const CHILD = tint(atHome(KHOME, KHOME_ARM, KLEGS), { X: "l", J: "7", T: "u", B: "k" }, true);

// The doughnut: a flattened ball seen a little from above, golden brown,
// lightly sugared on top (a soft dusting: a few separate white dots are sesame,
// a white cap is icing). Round its middle runs the paler stripe, two pixels
// thick so that it shows at real size, with the same brown above and below
// it and curved like the ball: a straight band from edge to edge makes a bun
// with cheese of it. No hole. Bitten: the crumb and the jam show, which
// nothing does before.
const DOUGHNUT = ["...qqqqq...", ".qqDpDpDqq.", "qqDpDpDpDqq", "qqqDpDpDqqq", "EEqqqqqqqEE", "qEEEEEEEEEq", "qqqEEEEEqqQ", "qqqqqqqqqqQ", ".QqqqqqqQQ.", "...QQQQQ..."];
const BITTEN = [".....qqq...", "....pDpDqq.", "...ppDpDpqq", "....pDpDqqq", "...pjjpqqEE", "...pjjpEEEq", "...pjjjEqqQ", "....pjqqqqQ", "....pqqqQQ.", ".....QQQQ.."];
// On the window's shelves: plain brown with the stripe (two dots of sugar are
// eyes, and pale ones are lost against the lit glass).
const MINI = [".qqq.", "qqqqq", "qDDDQ", ".QQQ."];

// rows drawn with pen P, their top left at (x, y)
const put = (P, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, i) => { if (ch !== ".") P(x + i, y + j, ch); }));

// The bakery front, 38 × 31: brick, a plain awning, the door on the queue's
// side, the window with two shelves of doughnuts. Frames: 0 dark, 1 lit, 2
// lit with the door open; 3-5 the same with snow on it. No lettering.
function bakery(f) {
  const lit = f % 3 > 0, open = f % 3 === 2, snow = f > 2, g = grid(38, 32), [P, H, V] = pen(g);
  H(1, 36, 0, "a"); H(0, 37, 1, "a"); H(0, 37, 2, "b");
  for (let y = 3; y < 32; y++) { H(1, 36, y, "M"); if (y % 3 === 0) H(1, 36, y, "m"); else for (let x = 4 + (y % 3) * 3; x < 36; x += 7) P(x, y, "m"); }
  H(0, 37, 5, "T"); H(0, 37, 6, "t"); H(0, 37, 7, "T"); H(0, 37, 8, "T");
  for (let x = 0; x < 38; x++) if (x % 4 < 3) P(x, 9, "T");
  H(2, 13, 12, "a"); V(2, 13, 31, "a"); V(13, 13, 31, "a");
  for (let y = 13; y < 32; y++) H(3, 12, y, open ? (y > 27 ? "W" : "L") : "W");
  if (open) V(3, 13, 31, "W");
  else { for (let y = 15; y < 21; y++) H(5, 10, y, lit ? "L" : "K"); P(11, 23, "y"); H(4, 11, 25, "a"); }
  H(15, 35, 12, "a"); V(15, 13, 26, "a"); V(35, 13, 26, "a"); H(15, 35, 26, "a"); H(14, 36, 27, "l");
  for (let y = 13; y < 26; y++) H(16, 34, y, lit ? "L" : "K");
  H(16, 34, 18, "W"); H(16, 34, 25, "W");
  if (lit) for (const y of [14, 21]) for (const x of [17, 23, 29]) put(P, MINI, x, y);
  if (snow) { H(1, 36, 0, "n"); H(0, 37, 5, "n"); H(14, 36, 27, "n"); for (let x = 2; x < 36; x += 5) P(x, 1, "n"); }
  return out(g).filter((_, y) => y !== 11); // a row lower: no taller than the room the smallest platform has
}
const BAKERY = [0, 1, 2, 3, 4, 5].map(bakery);

// The white box, 51 × 20, seen a little from above: its lid stands open
// behind it on a fold, the front is low. Frames: 0 shut, 1-4 open with four,
// three, two, one in it (each taken from the end nearest its eater), 5 open
// and empty, sugar left along the bottom, 6 one in it and a bitten one put back.
const SLOTS = [[], [0, 1, 2, 3], [0, 1, 2], [1, 2], [1], [], [1]];
function box(f) {
  const g = grid(51, 20), [P, H, V] = pen(g);
  if (f === 0) {
    H(2, 48, 9, "n"); H(1, 49, 10, "n"); H(0, 50, 11, "n"); H(0, 50, 12, "h");
    for (let y = 13; y < 20; y++) H(0, 50, y, "w");
    H(23, 27, 13, "c"); H(23, 27, 14, "h");
    return out(g);
  }
  for (let y = 0; y < 8; y++) { const x = 4 - (y >> 1); H(x, 50 - x, y, "w"); P(x, y, "n"); P(50 - x, y, "n"); }
  H(4, 46, 0, "n"); H(1, 49, 8, "h"); // the lid's edge, the fold
  for (let y = 9; y < 16; y++) { H(1, 49, y, "c"); P(0, y, "w"); P(50, y, "w"); }
  H(1, 49, 9, "h"); V(1, 9, 15, "h"); V(49, 9, 15, "h");
  for (const i of SLOTS[f]) put(P, DOUGHNUT, 2 + i * 12, 6);
  if (f === 6) put(P, BITTEN, 38, 6);
  if (f === 5) {
    H(4, 13, 15, "n"); H(17, 31, 15, "n"); H(35, 46, 15, "n"); H(6, 10, 14, "n"); H(20, 28, 14, "n"); H(38, 43, 14, "n");
    for (const [x, y] of [[4, 13], [9, 12], [15, 14], [23, 13], [33, 14], [31, 12], [40, 13], [46, 13]]) P(x, y, "n");
  }
  H(0, 50, 16, "n"); for (let y = 17; y < 20; y++) H(0, 50, y, "w");
  return out(g);
}
const BOXES = [0, 1, 2, 3, 4, 5, 6].map(box);
// The table, 60 × 13, its top seen a little from above (the box stands on its
// row 3, a little to the right). Frame 1: a small heap of sugar spilled at its
// left end, where the grown-up reaches, and some along the front.
function table(sugar) {
  const g = grid(60, 13), [P, H, V] = pen(g);
  H(1, 58, 3, "l"); H(0, 59, 4, "l"); H(0, 59, 5, "W"); H(1, 58, 6, "a");
  for (const x of [4, 5, 54, 55]) V(x, 7, 12, "W");
  if (sugar) {
    H(3, 4, 1, "n"); H(2, 6, 2, "n"); H(1, 7, 3, "n"); H(2, 9, 4, "n");
    for (const [a, b] of [[12, 13], [16, 21], [25, 25], [29, 33], [37, 38], [44, 48], [52, 52]]) H(a, b, 4, "n");
    for (const x of [6, 19, 31]) P(x, 5, "n");
  }
  return out(g);
}
const TABLES = [table(0), table(1)];
// The stool the child climbs at night, 9 × 5.
const STOOL = ["lllllllll", "WWWWWWWWW", ".W.....W.", ".WWWWWWW.", ".W.....W."];
// The box carried home, 9 × 5: white, shut.
const CARRIED = ["nnnnnnnnn", "wwwwwwwww", "ccccccccc", "wwwwcwwww", "wwwwwwwww"];

const art = (frames, o) => ({ frames, pal: PZ_PAL, ...o });
const ART = {
  ...Object.fromEntries(STREET.flatMap((sheets, i) => sheets.map((f, s) => [`p${i}${s}`, art(f)]))),
  snow: art(SNOW_ON[0], { ring: false }), snowKid: art(SNOW_ON[1], { ring: false }),
  shades: art(SHADES[0], { ring: false }), shadesKid: art(SHADES[1], { ring: false }),
  grown: art(GROWN), child: art(CHILD), bakery: art(BAKERY), box: art(BOXES), table: art(TABLES), stool: art([STOOL]),
  carried: art([CARRIED]), doughnut: art([DOUGHNUT, BITTEN]),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// One scene for each time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the night): the street until noon, then the table.
const SCENES = ["early", "line", "doors", "box", "crumbs", "empty"];
const SET_OF = { early: "street", line: "street", doors: "street", box: "table", crumbs: "table", empty: "table" };
const CHILLY = ["freezing", "cold", "cool"];
// What the weather does to the queue. Scarves come off from the mild up.
function weatherOf(ctx) {
  const look = LOOKS.of(ctx), chilly = CHILLY.includes(ctx.band), wind = windOf(ctx);
  return {
    wet: look.acc === "umbrella", snow: look.acc === "snow", shades: look.acc === "shades",
    scarf: chilly ? (wind >= 2 ? 2 : 1) : 0, breath: chilly, stamp: chilly, hurry: look.hurry,
    fog: ctx.family === "fog",
  };
}
function plan(ctx, st = {}) {
  const scene = SCENES[cell(ctx)], s = st || {};
  return {
    scene, set: SET_OF[scene], wx: weatherOf(ctx),
    lit: scene !== "early" || !!s.lit, // the window is lit from the first comers on
    open: scene === "doors",
    lamp: lampsLit(SET_OF[scene] === "street" ? ctx : { phase: ctx.phase }), // indoors the fog lights none
  };
}
// How many stand in a full line on a card this wide (2 on a very narrow one, up to 6).
const STEP = 24, BAKE_W = 80;
const fullLine = (width) => Math.max(2, Math.min(6, Math.floor((width - BAKE_W - (width < 184 ? 16 : 24)) / STEP)));
// The line as the scene opens: two before light (three once the third has
// come), one short at dawn until made up (but never fewer than before light,
// on a card that holds two or three), full once the door is open.
const beforeLight = (st, n) => Math.min(n, st.early ? 3 : 2);
const lineAtStart = (scene, st, n) => (scene === "early" ? beforeLight(st, n) : scene === "line" && !st.gathered ? Math.max(n - 1, beforeLight(st, n)) : n);
// The box's frame as the scene opens: once three are taken, the last one and
// the bitten one that was put back.
const boxAtStart = (scene, st) => (scene === "box" ? (st.opened ? [1, 2, 3, 6][Math.min(3, st.taken || 0)] : 0) : 5);
// Who comes next: the child is one in six.
const WHO_NEXT = [0, 1, KID, 2, 3, 4];
const kindAt = (i) => WHO_NEXT[i % WHO_NEXT.length];

// ---- the decoration: the street or the table, on one card
const TABLE_W = 184, TABLE_H = 66;
const bakerX = (b) => b.w - BAKE_W; // the bakery's left edge in the box
const sideOf = (b) => (b.w < TABLE_W ? 12 : 16); // how far in from its ends the two at the table stand
const stoolX = (b) => Math.min(b.w - 12, Math.round(b.w / 2) + 62); // the stool's middle, at the box's end
const boxX = (S, b) => Math.round((b.w - S.box.w) / 2) + 6; // the box's left edge: room for the sugar at its left
const STOOL_UP = 12; // its seat above the floor
// where the i-th of the line stands in the box (its sprite's left and top)
function placeOf(S, b, i, k) {
  const sp = S[`p${k}1`];
  return { x: bakerX(b) - 22 - i * STEP + (k === KID ? 2 : 0), y: b.h - sp.h - (i % 2 ? 2 : 0), w: sp.w, h: sp.h };
}
function figureHtml(S, D, b, k, i) {
  const at = placeOf(S, b, i, k), W = D.wx, kid = k === KID;
  let inner = frameHtml(S[`p${k}${W.scarf}`], 6, 0, 0, { attrs: "data-body" });
  if (W.shades) inner += frameHtml(S[kid ? "shadesKid" : "shades"], 6, 0, 0, { attrs: 'data-wear="shades"' });
  if (W.snow) inner += frameHtml(S[kid ? "snowKid" : "snow"], 6, 0, 0, { attrs: 'data-wear="snow"' });
  if (W.wet) inner += frameHtml(sharedArt().umbrella, 0, kid ? 2 : 4, kid ? -10 : -12, { attrs: 'data-wear="umbrella"' });
  return `<div data-pz="${i}" data-who="${k}" style="position:absolute;left:${at.x}px;top:${at.y}px;width:${at.w}px;height:${at.h}px"><div data-idle style="position:absolute;inset:0">${inner}</div></div>`;
}
function draw(S, box) {
  const D = box.data;
  if (D.set === "street") {
    const x = bakerX(box), f = (D.lit ? (D.door ? 2 : 1) : 0) + (D.wx.snow ? 3 : 0);
    let html = frameHtml(S.bakery, f, x, box.h - S.bakery.h, { attrs: "data-bakery" });
    for (let i = D.line.length - 1; i >= 0; i--) html += figureHtml(S, D, box, D.line[i], i);
    if (D.lit && D.lamp) html += steadyGlowHtml(72, x + 50, box.h - 26, { opacity: 1, attrs: "data-glow" }); // the window's light
    box.el.innerHTML = html;
  } else {
    const tx = Math.round((box.w - S.table.w) / 2), ty = box.h - S.table.h;
    let html = frameHtml(S.table, D.box === 5 ? 1 : 0, tx, ty, { attrs: "data-table" });
    if (D.stool) html += frameHtml(S.stool, 0, stoolX(box) - S.stool.w / 2, box.h - S.stool.h, { attrs: "data-stool" });
    html += frameHtml(S.box, D.box, boxX(S, box), ty + 8 - S.box.h, { attrs: `data-box="${D.box}"` });
    if (D.lamp) html += steadyGlowHtml(66, box.w / 2, box.h - 33, { opacity: 0.8, attrs: "data-glow" }); // a lamp over the table
    box.el.innerHTML = html;
  }
}
// The card: the one used before, else one wide enough for a full line, else
// any that will hold the set, else the widest; of those with room for the
// set under the keep-clear line, when any has it (on a single row of cards
// none has, and the core lowers the set onto its card).
const ROOM = 66;
function cardFor(run) {
  const all = DECOR.forDecor(run.owner), roomy = all.filter((c) => c.room >= ROOM), cards = roomy.length ? roomy : all;
  const own = ownCard(run), had = cards.find((c) => c.el === run.pzEl);
  if (had) return had;
  const c = pickCard(cards, 232, { own, room: ROOM, spot: { w: 232, up: ROOM } })
    || pickCard(cards, TABLE_W, { own, room: ROOM }) || blankFirst([...cards].sort((a, b) => b.width - a.width), { w: TABLE_W, up: ROOM })[0] || null;
  if (c) run.pzEl = c.el;
  return c;
}
// The decoration redrawn after its data changed from `was`. What that lights
// (the bakery window, a glow) comes up softly, never in one cut: the window
// over a copy of itself still dark, so that nobody and no wall turns
// see-through on the way. A glow that goes out fades away the same.
const LIGHT_UP = 1200;
function redrawLit(run, S, d, was) {
  const glows = new Map([...d.boxes].map(([c, b]) => { const el = b.el.querySelector("[data-glow]"); return [c, el && { el, at: [...b.el.children].indexOf(el) }]; }));
  DECOR.redraw(d);
  if (DECOR.state !== "shown") return;
  const up = (el) => run.fx(el, [{ opacity: 0, offset: 0 }], { duration: LIGHT_UP, easing: "ease-in-out" });
  for (const [c, b] of d.boxes) {
    const old = glows.get(c), win = b.el.querySelector("[data-bakery]"), glow = b.el.querySelector("[data-glow]");
    if (win && d.data.lit && !was.lit) {
      const dark = frameEl(S.bakery, d.data.wx.snow ? 3 : 0, parseFloat(win.style.left), parseFloat(win.style.top), { attrs: "data-dark" });
      const gone = () => dark.remove();
      win.before(dark);
      up(win).finished.then(gone, gone);
    }
    if (glow && !old) up(glow);
    if (old && !glow) {
      const out = () => old.el.remove();
      b.el.insertBefore(old.el, b.el.children[old.at] || null);
      run.fx(old.el, [{ opacity: 0 }], { duration: LIGHT_UP, easing: "ease-in-out", fill: "forwards" }).finished.then(out, out);
    }
  }
}
// The decoration as the plan has it: made, or kept up to date. When the story
// moves from the street to the table (between two sequences) the old set
// leaves first: two at once push each other along the card.
async function sceneryOn(run, S, P, st) {
  let d = propLive(run.pz);
  if (d && (d.leaving || d.data.set !== P.set || !firstBox(d))) {
    if (!firstBox(d)) run.pzEl = null; // that card has no place for it now
    run.pz = null;
    await DECOR.retire(d);
    if (run.dead) return null;
    d = null;
  }
  const c = d ? null : cardFor(run);
  if (!d && !c) return null;
  const full = d ? d.data.full : fullLine(c.width);
  const data = {
    set: P.set, full, wx: P.wx, lit: P.lit, door: P.open, lamp: P.lamp, stool: P.scene === "empty",
    // those who stand in the line stay; who is missing walks up in the scene
    line: d ? d.data.line : P.set === "street" ? Array.from({ length: lineAtStart(P.scene, st, full) }, (_, i) => kindAt(i)) : [],
    next: d ? d.data.next : 0, box: boxAtStart(P.scene, st),
  };
  if (!d) {
    const street = P.set === "street";
    run.pz = run.decorate({
      id: "paczki", zone: "centre-top", w: Math.min(street ? full * STEP + BAKE_W + 8 : TABLE_W, c.width - 8), h: street ? S.bakery.h : TABLE_H, // drawn in on a narrow card
      inset: 4, sink: 2, pick: onCardEl(c.el), data, draw: (b) => draw(S, b), grow: fadeIn, leave: (g) => fadeOut(g, 900),
    });
    return run.pz;
  }
  if (JSON.stringify(data) !== JSON.stringify(d.data)) {
    const was = { ...d.data };
    Object.assign(d.data, data);
    redrawLit(run, S, d, was);
  }
  return d;
}
const figures = (d) => { const b = firstBox(d); return b ? [...b.el.querySelectorAll("[data-pz]")].sort((a, z) => a.dataset.pz - z.dataset.pz) : []; };
// What someone waiting does in any weather: shifts their weight, looks round
// at the one behind, goes up on their toes to see how far it is.
const IDLE = [
  [["translateX(0px)", "translateX(2px)", "translateX(2px)", "translateX(0px)"], 1700],
  [["scaleX(-1)", "scaleX(-1)"], 1300],
  [["translateY(0px)", "translateY(-2px)", "translateY(-2px)", "translateY(0px)"], 1300],
];
const anyOf = (list) => list[Math.floor(Math.random() * list.length)];
// The line's small life, one or two of them at a time, while the street
// stands: feet stamped and breath in the cold, and what waiting is.
function tick(run) {
  if (run.dead) return;
  const d = propLive(run.pz), S = sprites();
  const list = d && d.data.set === "street" && DECOR.state === "shown" ? figures(d) : [];
  if (list.length) {
    const W = d.data.wx, b = firstBox(d), el = anyOf(list), k = +el.dataset.who;
    if (W.stamp) for (const [ms, f] of [[0, 7], [180, 6], [340, 7], [520, 6]]) run.later(ms, () => { setFrame(el.querySelector("[data-body]"), S[`p${k}1`], f); });
    if (!W.stamp || Math.random() < 0.3) {
      const [kf, ms] = anyOf(IDLE);
      run.fx(anyOf(list).firstElementChild, kf.map((transform) => ({ transform })), { duration: ms, easing: "ease-in-out" });
    }
    if (W.breath) {
      const who = anyOf(list), at = placeOf(S, b, +who.dataset.pz, +who.dataset.who);
      breath(run, b.x + at.x + at.w - 5, b.y + at.y + (+who.dataset.who === KID ? 11 : 13), { parent: d.g });
    }
  }
  run.later(650, () => tick(run));
}
// Someone of the line takes a few steps: from dx px back (and faded, when
// new) to their place.
function stepUp(run, el, dx, ms, fresh) {
  run.fx(el, [{ transform: `translateX(${-dx}px)`, opacity: fresh ? 0 : 1 }, { transform: `translateX(${-dx * 0.6}px)`, opacity: 1, offset: 0.4 }, { transform: "translateX(0px)", opacity: 1 }], { duration: ms, easing: "ease-out" });
}
// One more at the end of the line; and one after another until it is full.
function join(run, d) {
  d.data.line = [...d.data.line, kindAt(d.data.next + d.data.line.length)];
  DECOR.redraw(d);
  const el = figures(d).pop();
  if (el) stepUp(run, el, 44, 1500, true);
}
async function fillUp(X) {
  const { run, d, D } = X;
  while (d.data.line.length < d.data.full) {
    if (d.data.line.length === d.data.full - 1) diaryMark(D, "gathered");
    join(run, d);
    await wait(X, 1700);
  }
}

// ---- the scenes (X: the run, the plan, the decoration, the date's marks, the leg)
const wait = (X, ms) => $(X.C.wait(ms));
const fadeAway = (X, a, ms = 600) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms));
// viewport x of a place in the decoration's box
const vx = (X, x) => { const b = firstBox(X.d); return (b ? b.x : X.L.x0) + x; };
// The front of the line goes in at the door; the line steps up and one more
// joins at its end, so it is never shorter. → who went in.
async function goIn(X) {
  const { run, d } = X, el = figures(d)[0], k = d.data.line[0];
  if (el) {
    run.fx(el, [{ transform: "translateX(0px)", opacity: 1 }, { transform: "translateX(26px)", opacity: 1, offset: 0.7 }, { transform: "translateX(30px)", opacity: 0 }], { duration: 1300, fill: "forwards" });
    await wait(X, 1300);
  }
  d.data.next++;
  d.data.line = [...d.data.line.slice(1), kindAt(d.data.next + d.data.line.length - 1)];
  DECOR.redraw(d);
  const now = figures(d), last = now.pop();
  for (const f of now) stepUp(run, f, STEP, 900);
  if (last) stepUp(run, last, 52, 1600, true);
  return k;
}
// Someone in their coat, dressed for the weather, with the white box or not.
function customer(X, k, white) {
  const { C, run, S, P } = X, W = P.wx, kid = k === KID, look = LOOKS.of(X.ctx);
  return C.actor(S[`p${k}${W.scarf}`], "customer", {
    speed: 58 * (W.hurry ? LOOKS.HURRY : 1), cycle: W.hurry ? 320 : 480,
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: [kid ? 2 : 4, kid ? -10 : -12], strips: { snow: S[kid ? "snowKid" : "snow"], shades: S[kid ? "shadesKid" : "shades"] }, glow: 44, mouth: kid ? [5, 9] : [6, 11] });
      if (W.breath && !look.breath) follow(run, el, breather(run, kid ? [5, 9] : [6, 11], { every: 1300 }), 150);
      if (white) run.wear(el, S.carried, kid ? 10 : 13, kid ? 17 : 21, "prop");
    },
  });
}
// Out of the door with a white box, home past the whole line (as far as the
// card goes).
async function comeOut(X, k) {
  const { C, S, d } = X, b = firstBox(d), L = { ...X.L, y: X.L.y + 3 }; // a little nearer than the line: in front of it, not through it
  if (!b) return true;
  const a = customer(X, k, true), n = d.data.line.length - 1;
  await routeStepIn({ ...X, L }, a, vx(X, bakerX(b) + 16), -1, 500);
  await $(C.walk(a, L, Math.max(L.x1, vx(X, placeOf(S, b, n, d.data.line[n]).x) - 24)));
  return fadeAway(X, a);
}
// No card to stand anything on: one of them walks by along the bottom edge,
// with the white box while the day has one.
async function walkBy(run, ctx, S, P) {
  await castPass(run, { legs: null, stand: 6 }, async (C) => {
    const a = customer({ C, run, ctx, S, P }, run.pzBy = ((run.pzBy || 0) + 1) % 5, ["doors", "box", "crumbs"].includes(P.scene));
    await $(C.stroll(a, -1, P.wx.hurry ? 8000 : 12000));
  });
  return run.sleep(1500);
}
const PLAY = {
  // the small hours: two at the dark door; the window lights; one more comes
  early: async (X) => {
    const { d, D, run, S } = X;
    await wait(X, 2600);
    if (!d.data.lit) { diaryMark(D, "lit"); d.data.lit = true; redrawLit(run, S, d, { lit: false }); }
    await wait(X, 3000);
    if (!D.st.early && d.data.line.length < Math.min(3, d.data.full)) { diaryMark(D, "early"); join(X.run, d); }
    return wait(X, 9000);
  },
  // dawn: the line grows while the door stays shut
  line: async (X) => {
    const { d, run } = X;
    await wait(X, 3500);
    await fillUp(X);
    await wait(X, 2800);
    const front = figures(d)[0];
    if (front) run.fx(front, [{ transform: "translateX(0px)" }, { transform: "translateX(6px)" }, { transform: "translateX(6px)" }, { transform: "translateX(0px)" }], { duration: 2200 });
    return wait(X, 6000);
  },
  // the morning: in at the door, out with a box, and the line as long as ever
  doors: async (X) => {
    await wait(X, 1800);
    await fillUp(X);
    for (let i = 0; i < 2; i++) {
      const k = await goIn(X);
      await wait(X, 900);
      await comeOut(X, k);
      await wait(X, 900);
    }
    return true;
  },
  // the afternoon: the box opened; one bites in where the jam went in. Three
  // are taken; the third is put back with a bite out of it, and from then on
  // it is that one that is nibbled at.
  box: async (X) => {
    const { C, D, d, run, S } = X;
    const grown = homeActor(X, "grown", "parent"), child = homeActor(X, "child", "child");
    await routeStepIn(X, grown, atTable(X, 1), 1, 900);
    if (d.data.box === 0) {
      await wait(X, 1200);
      C.pose(grown, 7, 1);
      await wait(X, 600);
      diaryMark(D, "opened");
      propSet(run, d, { box: 1 });
      await wait(X, 700);
      C.pose(grown, 6, 1);
    }
    await wait(X, 900);
    await routeStepIn(X, child, atTable(X, -1), -1, 900);
    const taken = D.st.taken || 0, eater = taken === 1 ? grown : child, side = eater === grown ? 1 : -1;
    for (const [a, s] of [[grown, 1], [child, -1]]) if (Math.abs(atTable(X, s) - a.x) > 1) C.place(a, atTable(X, s), a.y); // the box may have moved with its card
    C.pose(eater, 7, side);
    await wait(X, 700);
    if (taken < 3) diaryMark(D, "taken", taken + 1);
    propSet(run, d, { box: Math.min(4, 2 + taken) });
    const at = eater === child ? [17, 3] : [20, 4];
    const bite = wearFrame(eater.el, S.doughnut, at[0], at[1], "prop", taken < 3 ? 0 : 1); // a whole one, or the one put back
    C.pose(eater, 8, side);
    await wait(X, 2200);
    setFrame(bite, S.doughnut, 1);
    bite.style.left = `${at[0] - 6}px`; // held to the mouth
    bob(run, eater, [0, -3, 0, -3, 0], 900);
    await wait(X, 3200);
    if (taken >= 2) {
      C.pose(eater, 7, side);
      await wait(X, 500);
      bite.remove();
      propSet(run, d, { box: 6 });
      await wait(X, 700);
      C.pose(eater, 6, side);
      await wait(X, 900);
    }
    await Promise.all([fadeAway(X, grown), fadeAway(X, child)]);
    return true;
  },
  // dusk: the box is empty; a finger in the sugar
  crumbs: async (X) => {
    const { C, run } = X, a = homeActor(X, "grown", "parent");
    await routeStepIn(X, a, atTable(X, 1), 1, 900);
    await wait(X, 1200);
    bob(run, a, [0, 2, 2, 0], 1400); // a look into the box
    await wait(X, 2000);
    for (let i = 0; i < 2; i++) {
      C.pose(a, 7, 1);
      await wait(X, 900);
      C.pose(a, 8, 1);
      await wait(X, 1300);
    }
    C.pose(a, 6, 1);
    await wait(X, 1200);
    return fadeAway(X, a);
  },
  // the night: the child climbs the stool, peeks into the empty box and is off
  empty: async (X) => {
    const { C, L, d, run } = X, b = firstBox(d);
    if (!b) return true;
    const a = homeActor(X, "child", "child"), up = vx(X, stoolX(b)), by = Math.max(up, Math.min(up + 26, b.card.l + b.card.width - 16));
    await routeStepIn(X, a, by, -1, 1200);
    await wait(X, 900);
    await $(C.jump(a, up, L.y - STOOL_UP, 8, 4, 420));
    C.land(a);
    C.pose(a, 6, -1);
    await wait(X, 700);
    nod(run, a, 1400); // a look into the box
    await wait(X, 1700);
    C.pose(a, 7, -1);
    await wait(X, 1300);
    C.pose(a, 8, -1); // the sugar off a finger
    await wait(X, 1800);
    C.pose(a, 6, -1);
    bob(run, a, [0, 2, 2, 0], 1600); // a yawn
    await wait(X, 2200);
    await $(C.jump(a, by, L.y, 8, 4, 420));
    C.land(a);
    C.pose(a, 6, 1);
    await wait(X, 400);
    return fadeAway(X, a, 900);
  },
};
// Where one at the table stands now (side 1: its left end, facing right).
const atTable = (X, side) => { const b = firstBox(X.d); return b ? vx(X, side > 0 ? sideOf(b) : b.w - sideOf(b)) : X.L.x0; };
// Someone at home: nothing for the weather outside; sweat in the heat.
function homeActor(X, sprite, name) {
  const { C, S, run } = X, look = LOOKS.of(X.ctx, { indoor: true });
  return C.actor(S[sprite], name, { dress: (el) => LOOKS.dress(run, el, look, { glow: 44 }) });
}

async function play(run, ctx) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), D = diaryOf(run, "paczkiDate"), P = plan(ctx, D.st);
  const d = await sceneryOn(run, S, P, D.st);
  if (run.dead) return;
  if (!d) return walkBy(run, ctx, S, P);
  if (!run.pzTick) { run.pzTick = true; tick(run); }
  let b = firstBox(d);
  for (let i = 0; !b && i < 20; i++) { if (!(await run.sleep(200))) return; b = firstBox(d); }
  if (!b) return run.sleep(1000); // a scroll going on, or no place on that card: looked for anew
  const y = b.y + b.h - 2;
  const L = { c: b.card, x0: b.x + b.w - 16, x1: b.card.l + 16, y };
  await castPass(run, { side: -1, legs: [L], stand: 6 }, async (C) => PLAY[P.scene]({ run, ctx, P, S, D, d, C, L }));
}

defineSeason({
  id: "paczki-day-us",
  name: "Pączki Day",
  date: DATE.westernEaster(-47),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  cultures: ["usa"],
  region: "Polish American communities, Midwest",
  since: "0.3.4",
  version: 2,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    decor: { name: "the queue at the bakery, or the box on the table", id: "paczki", min: 1 },
  },
  internals: {
    plan, weatherOf, SCENES, SET_OF, fullLine, lineAtStart, boxAtStart, kindAt, KID, STREET, SNOW_ON, SHADES, GROWN, CHILD,
    DOUGHNUT, BITTEN, MINI, BAKERY, BOXES, TABLES, STOOL, CARRIED,
  },
});
} // end of the show's own code
}

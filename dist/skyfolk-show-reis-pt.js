// Skyfolk 0.2.6, show file "reis-pt": built from src/seasons/reis-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "reis-pt";
export const helpers = ["doors","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, DOOR_PAL, LOOKS, PAL, STOP, WILD, byTop, cardSpots, cast, castPass, cell, defineSeason, doorStop, doorWaves, evening, firstBox, frameHtml, glowHtml, grid, groupPass, houseFront, keepChoice, lazyArt, legDir, legOnCard, line, lineAt, nod, onActor, onCardEl, onLeg, out, pen, puff, px, rise, route, routeVia, safe, setDecor, setFrame, snowTop, spotFrame, sway, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// reis-pt: Dia de Reis, 4–6 Jan (lead-up 4–5 Jan: neighbours with a guitar, a tambourine and a basket sing the Janeiras from door to door and are handed chestnuts, apples and a string of sausage; on the 5th, the Night of Kings, a boy with a bass drum joins and the last door gives a jug; 6 Jan: the singers are asked in, the ring cake is cut and somebody finds the dry bean, then the garlands come off the doors and go in their box; nobody plays the kings)
//
// In the first days of January neighbours of all ages go from door to door
// singing the Janeiras, songs that wish the house a good year and ask, with
// some cheek, for something to eat. Hosts hand out what is left from
// Christmas. On 6 January the singers are asked in, the bolo-rei (a ring of
// sweet bread with candied fruit) is cut, and whoever finds the dry bean in
// it brings next year's cake. The Christmas decorations come down that day.
//
// The lead-up: house fronts with coloured doors and a green garland over
// each (cardSpots); a man with a guitar, a woman with a tambourine and a
// girl with a basket (and on the 5th a boy with a bass drum) walk a route
// through them (groupPass), sing at each door and are handed a gift into
// the basket. The day: a table with the cake on a card; the band is asked
// in, the cake is cut, the bean found; the garlands go into a box. The song
// is drawn as music notes, the bean and next year's cake as small pictures
// (no text). Nobody plays the kings: the singers are neighbours in their
// own winter coats.

// ---- art
const REIS_PAL = {
  ...PAL,
  g: "#b4b8bf", // grey (cap highlight, tights, jumper)
  h: "#f4f0e6", H: "#d6cfbf", // whitewash and its shade; the table cloth
  t: "#8b9099", // stone
  x: "#7c4a2c", X: "#ab6c46", // fired clay
  f: "#2f6b3a", F: "#4f8f4a", // garland green and its light
  R: "#b3262e", // berries, candied fruit, apple, the drum's hoop
  c: "#7a2733", C: "#9c3a45", // sausage; the shawl and its fold
  m: "#e2b24a", M: "#a9702c", // cake crumb / crust, wicker shade
  i: "#e88a2a", // candied orange
  z: "#c9ccd1", // tambourine jingles, the charm
  j: "#f2c46a", J: "#ffe2a0", // the lit pane
  p: "#d8c9a0", // the dry bean
};
// The doors: one frame list (houseFront), three paints (DOOR_PAL; the host's jumper Q our own on the blue one).
const DOORS = Object.keys(DOOR_PAL);

// Every singer, facing right: 0-3 walk, 4 jump, 5 slip, then FR.
const FR = { stand: 6, playA: 7, playB: 8, cheer: 9, reach: 10, mouth: 11, shrug: 12 };
// Arms: [x, y, colour] ("T" the top's colour); adults from the shoulder at
// (11, 8), children at (9, sh).
const BIG_ARMS = {
  down: [[11, 8, "T"], [11, 9, "T"], [11, 10, "T"], [11, 11, "T"], [11, 12, "s"]],
  hold: [[11, 8, "T"], [11, 9, "T"], [12, 10, "T"], [13, 10, "s"]],
  playA: [[11, 8, "T"], [11, 9, "T"], [10, 10, "T"], [9, 11, "s"]],
  playB: [[11, 8, "T"], [11, 9, "T"], [10, 11, "T"], [9, 12, "s"]],
  cheer: [[11, 7, "T"], [12, 6, "T"], [12, 5, "s"], [4, 7, "T"], [3, 6, "T"], [3, 5, "s"]],
  reach: [[11, 8, "T"], [12, 7, "T"], [13, 6, "T"], [13, 5, "s"]],
  mouth: [[11, 8, "T"], [12, 7, "T"], [11, 6, "T"], [10, 5, "s"]],
  shrug: [[11, 8, "T"], [12, 9, "T"], [13, 9, "s"], [4, 8, "T"], [3, 9, "T"], [2, 9, "s"]],
  slip: [[11, 8, "T"], [12, 8, "T"], [13, 8, "s"], [4, 8, "T"], [3, 8, "T"], [2, 8, "s"]],
};
const SMALL_ARMS = {
  down: [[9, 0, "T"], [9, 1, "T"], [9, 2, "s"]], hold: [[9, 0, "T"], [10, 1, "T"], [10, 2, "s"]],
  playA: [[9, 0, "T"], [9, 1, "T"], [8, 2, "s"]], playB: [[9, 1, "T"], [9, 2, "T"], [8, 3, "s"]],
  cheer: [[9, -1, "T"], [10, -2, "T"], [10, -3, "s"], [2, -1, "T"], [1, -2, "T"], [1, -3, "s"]],
  reach: [[9, 0, "T"], [10, -1, "T"], [11, -2, "s"]], mouth: [[9, 0, "T"], [9, -1, "T"], [8, -2, "s"]],
  shrug: [[9, 0, "T"], [10, 1, "T"], [11, 1, "s"], [2, 0, "T"], [1, 1, "T"], [0, 1, "s"]],
  slip: [[9, 0, "T"], [10, 0, "T"], [11, 0, "s"], [2, 0, "T"], [1, 0, "T"], [0, 0, "s"]],
};
const BIG_LEGS = [
  ["....LL..LL....", "...LL....LL...", "..ZZZ....ZZZ.."], [".....LLLL.....", ".....LLLL.....", ".....ZZZZZ...."],
  ["....LL..LL....", "....LL...LL...", "...ZZZ...ZZZ.."], [".....LLLL.....", ".....LL.LL....", ".....ZZZZZ...."],
  ["....LL.LL.....", "...LL....LL...", "...ZZ.....ZZ.."], ["..LL......LL..", ".LL........LL.", "ZZ..........ZZ"],
  ["....LL..LL....", "....LL..LL....", "...ZZZ..ZZZ..."],
];
const SMALL_LEGS = [
  ["...LL..LL...", "..LL....LL..", ".ZZZ....ZZZ."], ["....LLLL....", "....LLLL....", "....ZZZZZ..."],
  ["...LL..LL...", "...LL...LL..", "..ZZZ...ZZZ."], ["....LLLL....", "....LL.LL...", "....ZZZZZ..."],
  ["...LL.LL....", "..LL....LL..", "..ZZ.....ZZ."], [".LL......LL.", "LL........LL", "ZZ........ZZ"],
  ["...LL..LL...", "...LL..LL...", "..ZZZ..ZZZ.."],
];
// Each singer: its head (hair, cap) and body; the face is skin with one eye
// (and a mouth while singing), the same for all four.
const SINGERS = {
  violeiro: { big: true, top: "f", L: "b",
    head: (P, H) => { H(6, 10, 0, "g"); H(5, 11, 1, "k"); P(5, 2, "a"); P(5, 3, "a"); },
    body: (P, H) => { H(5, 10, 6, "m"); H(5, 10, 7, "m"); P(4, 7, "m"); P(4, 8, "m"); P(4, 9, "m"); for (let y = 8; y <= 14; y++) H(5, 10, y, y === 8 ? "F" : "f"); H(5, 10, 15, "b"); H(5, 10, 16, "b"); } },
  cantadeira: { big: true, top: "c", L: "a", cuff: true,
    head: (P, H) => { H(6, 9, 0, "a"); H(5, 10, 1, "a"); P(4, 1, "a"); P(3, 1, "a"); P(4, 2, "a"); for (let y = 2; y <= 4; y++) P(5, y, "a"); },
    body: (P, H) => {
      H(5, 10, 6, "c");
      for (let y = 7; y <= 10; y++) H(4, 10, y, "c");
      P(7, 7, "C"); P(8, 8, "C"); P(9, 9, "C"); P(4, 11, "c");
      for (let y = 11; y <= 16; y++) H(y < 14 ? 5 : y < 16 ? 4 : 3, y < 16 ? 10 : 11, y, "u");
    } },
  miuda: { big: false, top: "e", L: "g", sh: 6,
    head: (P, H) => { H(5, 6, 0, "n"); H(3, 8, 1, "n"); P(4, 1, "g"); P(3, 2, "l"); P(3, 3, "l"); P(2, 4, "l"); P(2, 5, "l"); },
    body: (P, H) => { for (let y = 5; y <= 11; y++) { H(3, 8, y, "e"); P(3, y, "f"); } P(6, 7, "y"); H(3, 8, 12, "f"); } },
  tocador: { big: false, top: "g", L: "b", sh: 6,
    head: (P, H) => { H(4, 7, 0, "u"); H(3, 8, 1, "v"); P(3, 2, "k"); P(3, 3, "k"); },
    body: (P, H) => { for (let y = 5; y <= 10; y++) { H(3, 8, y, "g"); P(3, y, "t"); } H(3, 8, 11, "b"); H(3, 8, 12, "b"); } },
};
function singerFrame(k, arm, legs, tilt) {
  const big = k.big, g = grid(big ? 14 : 12, big ? 20 : 16), [P, H] = pen(g);
  const fx = big ? [6, 10, 9] : [4, 8, 7], fy = 2; // face columns, eye column
  for (let r = fy; r <= fy + (big ? 3 : 2); r++) H(fx[0], r === fy + (big ? 3 : 2) ? fx[1] - 1 : fx[1], r, "s");
  k.head(P, H);
  P(fx[2], tilt ? fy : fy + 1, "k");
  if (tilt) P(fx[2], fy + (big ? 3 : 2), "k");
  k.body(P, H);
  const list = (big ? BIG_ARMS : SMALL_ARMS)[arm];
  list.forEach(([x, y, c], i) => {
    const cc = c === "T" ? (k.cuff && list[i + 1] && list[i + 1][2] === "s" ? "n" : k.top) : c;
    P(x, big ? y : k.sh + y, cc);
  });
  (big ? BIG_LEGS : SMALL_LEGS)[legs].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, (big ? 17 : 13) + i, c === "L" ? k.L : "k"); }));
  return out(g);
}
const singerFrames = (k) => [
  ...[0, 1, 2, 3, 4].map((l) => singerFrame(k, "down", l)), singerFrame(k, "slip", 5), singerFrame(k, "hold", 6),
  singerFrame(k, "playA", 6), singerFrame(k, "playB", 6, true), singerFrame(k, "cheer", 6), singerFrame(k, "reach", 6),
  singerFrame(k, "mouth", 6), singerFrame(k, "shrug", 6),
];
const BODY = Object.fromEntries(Object.entries(SINGERS).map(([n, k]) => [n, singerFrames(k)]));

// Things carried.
const VIOLA = [
  [".........nn", "........aa.", "..ll..aa...", ".llllaa....", "bllkll.....", "blllllb....", ".bbbbb....."],
];
VIOLA.push(VIOLA[0].map((r, y) => [...r].map((c, x) => (c === "." ? "." : x === 6 && y === 2 ? "c" : "C")).join("")));
const PANDEIRETA = [
  [".llll.", "lnnnnz", "lnnnnl", "znnnnl", "lnnnnl", ".lzll."],
  ["......", ".zlll.", "lnnnnl", "lnnnnz", ".llzl.", "......"],
  ["......", "..lz..", "..ll..", "..zl..", "..ll..", "..lz.."],
];
const BOMBO = [
  ["....k....", "..RRRRR..", ".RnnnnnR.", "RnnnnnnnR", "RnnnnnnnR", "RnnnnnnnR", ".RnnnnnR.", ".lblblbl.", "..lblbl.."],
  ["....k....", "..RRRRR.l", ".Rnnnnnl.", "RnnnnnwnR", "RnnngnnnR", "RnnnnnnnR", ".RnnnnnR.", ".lblblbl.", "..lblbl.."],
];
const CESTA_RIM = ["lMlMlMlM", "MlMlMlMl", ".lMlMlM.", "..llll.."];
const CESTA = [
  ["..MMMM..", ".M....M.", ".M....M.", ...CESTA_RIM],
  ["..MMMM..", ".M..RRM.", ".MbbRRM.", ...CESTA_RIM],
  ["..MMMM..", ".M.bRRM.", ".MbbRRM.", "lMlMlMlc", "MlMlMlMc", ".lMlMlMc", "..llll.."],
  ["..MxxM..", ".M.xxRM.", ".MbxXRM.", "lMlMlMlc", "MlMlMlMc", ".lMlMlMc", "..llll.."],
];
// The gifts, 7 × 7: 0 chestnuts, 1 walnuts, 2 an apple, 3 a string of
// sausage, 4 a bar of chocolate, 5 a coin, 6 a plain clay jug.
const OFERTA = [
  [".......", ".b...b.", "bbb.bbb", "lll.lll", "..b....", ".bbb...", ".lll..."],
  [".......", ".lal...", "llall..", ".lal...", "...lal.", "..llall", "...lal."],
  ["...b...", "...b...", ".RRRRR.", "RpRRRRR", "RRRRRRR", "RRRRRRR", ".RR.RR."],
  ["...n...", "..cnc..", ".cC.Cc.", "cC...Cc", "cc...cc", ".c...c.", "......."],
  [".......", ".......", "aaaaaaa", "aaabaaa", "aaabaaa", "aaaaaaa", "......."],
  [".......", "..yyy..", ".yywyy.", ".ywyyy.", ".yyyyy.", "..yyy..", "......."],
  ["..xxx..", "...x...", "..xxxx.", ".xXxx.x", ".xXxx.x", ".xxxxx.", "..xxx.."],
];
const GIFT = { sausage: 3, jug: 6 };
// One gift by lot: chestnuts, walnuts or an apple seven times in eight, else
// chocolate or a coin (never the sausage or the jug: those belong to the last door).
function giftOf(rnd = Math.random) {
  const u = rnd();
  if (u < 7 / 8) return Math.min(2, Math.floor((u * 8 * 3) / 7));
  return u < 15 / 16 ? 4 : 5;
}
const finderOf = (rnd, cast) => cast[Math.min(cast.length - 1, Math.floor(rnd() * cast.length))];
// The song: a quaver, two beamed quavers, the sour note.
const NOTA = [
  ["..k..", "..kk.", "..k.k", "..k..", "kkk..", "kkk..", "....."],
  [".kkkk", ".k..k", ".k..k", ".k..k", "kk.kk", "kk.kk", "....."],
  [".....", "..k..", "..k..", "...k.", "..k..", "kkk..", "kk..."],
];
// What was found, and what the finder owes: the bean, the charm, a little ring cake.
const ACHADO = [
  [".......", ".......", ".pppp..", "pppppp.", "ppbbpp.", "pp..pp.", ".......", "......."],
  [".......", ".......", "...zz..", "..zzzz.", "..zwzz.", "..zzzz.", "...zz..", "......."],
  [".......", ".......", ".......", ".......", ".MMMMM.", "MmRmfmM", "MmmammM", "nnnnnnn"],
];
const FATIA = [[".....", "MM...", "mRMM.", "mmmfM", "mmmmm"], [".....", "MM...", "mRM..", "mmm..", "mmmm."]];
const GRINALDA = ["fF......Ff", "RfFf..fFfR", ".ffFfRfFf.", "...ffff..."];
const LUZ = [".jj.", "jJJj", "jJJj", ".jj."];

// A house front, 18 × 20: 0 shut, 1 ajar, 2 open (the host with a bowl), 3 the near arm out, 4 a wave;
// 5-7 as 2-4 with the doorway mirrored (the arm and the wave towards the left).
const doorway = (rows) => rows.map((r, y) => (y < 2 ? r : r.slice(0, 3) + [...r.slice(3, 15)].reverse().join("") + r.slice(15)));
const PORTA0 = [0, 1, 2, 3, 4].map((f) => houseFront(f));
const PORTA = [...PORTA0, ...PORTA0.slice(2).map(doorway)];
// The table from the side, 30 × 14: a white cloth over a wooden top, two legs.
const MESA = (() => {
  const g = grid(30, 14), [P, H] = pen(g);
  for (let y = 0; y <= 4; y++) H(0, 29, y, y === 4 ? "H" : "h");
  for (const x of [5, 12, 19, 26]) { P(x, 2, "H"); P(x, 3, "H"); }
  for (let y = 5; y <= 13; y++) { H(2, 3, y, "b"); H(26, 27, y, "b"); }
  H(4, 25, 5, "a");
  return out(g);
})();
// The bolo-rei on its plate, 14 × 7: 0 whole, 1 a quarter gone, 2 half,
// 3 one slice left, 4 crumbs and the bean, 5 under a cloth.
const FRUIT = [[3, 2, "R"], [10, 2, "f"], [4, 3, "i"], [9, 3, "R"], [2, 3, "f"], [7, 2, "i"], [11, 3, "i"], [8, 4, "f"]];
function bolo(k) {
  const g = grid(14, 7), [P, H] = pen(g);
  H(0, 13, 6, "n");
  if (k === 5) { H(3, 10, 1, "h"); H(2, 11, 2, "h"); H(1, 12, 3, "h"); H(1, 12, 4, "h"); H(0, 13, 5, "H"); P(6, 2, "H"); P(7, 3, "H"); P(7, 4, "H"); return out(g); }
  if (k === 4) { P(3, 5, "M"); P(9, 5, "M"); P(11, 5, "M"); H(6, 7, 5, "p"); return out(g); }
  const keep = 12 - 3 * k;
  for (let y = 1; y <= 5; y++) for (let x = 1; x <= 12; x++) {
    const e = ((x - 6.5) / 6) ** 2 + ((y - 3) / 2.6) ** 2;
    if (e > 1 || x > keep) continue;
    P(x, y, y === 3 && x >= 5 && x <= 8 ? "a" : x === keep && k ? "m" : y >= 4 || e > 0.62 ? "M" : "m");
  }
  for (const [x, y, c] of FRUIT) if (x <= keep - (k ? 1 : 0)) P(x, y, c);
  for (const [x, y] of [[5, 1], [8, 1], [5, 2]]) if (x <= keep - (k ? 1 : 0)) P(x, y, "n");
  return out(g);
}
const BOLO = [0, 1, 2, 3, 4, 5].map(bolo);
// The box for the decorations, 12 × 9: 0 open and empty, 1 a garland in it, 2 shut and tied.
const CAIXA_BODY = [".bbbbbbbbbb.", ...Array(5).fill(".lllllllllb."), ".bbbbbbbbbb."];
const CAIXA = [
  ["ll........ll", ".ll......ll.", ...CAIXA_BODY],
  ["ll........ll", ".ll.fF.f.ll.", ".bfFfRfFfFb.", ...CAIXA_BODY.slice(1)],
  ["............", "............", ".bbbbnbbbbb.", ".llllnllllb.", ".llllnllllb.", ".nnnnnnnnnn.", ".llllnllllb.", ".llllnllllb.", ".bbbbnbbbbb."],
];

const art = (frames, o) => ({ frames, pal: REIS_PAL, ...o }), over = (frames) => art(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.entries(BODY).map(([n, f]) => [n, art(f)])),
  ...Object.fromEntries(Object.entries(BODY).map(([n, f]) => [`${n}Snow`, over(snowTop(f, { rel: true, maxRow: 2 }))])),
  viola: art(VIOLA), pandeireta: art(PANDEIRETA), bombo: art(BOMBO), cesta: art(CESTA), oferta: art(OFERTA),
  ...Object.fromEntries([...NOTA.map((f, i) => [`nota${i}`, art([f])]), ...ACHADO.map((f, i) => [`achado${i}`, art([f])])]), fatia: art(FATIA), grinalda: art([GRINALDA]), luz: over([LUZ]),
  ...Object.fromEntries(DOORS.map((n) => [n, art(PORTA, { pal: { ...REIS_PAL, ...DOOR_PAL[n], ...(n === "portaAzul" && { Q: "#6b5a4a" }) } })])),
  portaSnow: over(snowTop([PORTA[0]], { maxRow: 1 })),
  mesa: art([MESA]), bolo: art(BOLO), caixa: art(CAIXA), caixaSnow: over(snowTop([CAIXA[2]], { maxRow: 2 })),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The cells of a part: the small hours, dawn, morning, afternoon, dusk, the evening.
const cellOf = (ctx) => (ctx.phase === "night" ? (ctx.rising === true ? "small" : "night") : ["dawn", "morning", "afternoon", "dusk"].includes(ctx.phase) ? ctx.phase : "night");
// The lead-up: [scene, stops, basket, lit].
const LEAD = {
  small: ["home", 0, [2, 2], false], dawn: ["tune", 0, [0, 0], false], morning: ["first", 1, [0, 1], false],
  afternoon: ["round", 2, [0, 1], false], dusk: ["round", 2, [1, 2], true], night: ["round", 2, [1, 2], true],
};
// The day: [scene, cake, garlands (which doors wear one, from → to), box, lit].
const DAYS = {
  small: ["peek", [5, 5], ["all", "all"], null, false], dawn: ["unveil", [5, 0], ["all", "all"], null, false],
  morning: ["reis", [0, 2], ["all", "all"], null, false], afternoon: ["table", [2, 3], ["all", "butLast"], [0, 1], false],
  dusk: ["last", [3, 4], ["first", "none"], [1, 2], true], night: ["over", [4, 4], ["none", "none"], [2, 2], true],
};
const WEARS = { all: () => true, butLast: (i, n) => i < n - 1, first: (i) => i === 0, none: () => false };
const CAST3 = ["violeiro", "cantadeira", "miuda"], CAST4 = ["violeiro", "cantadeira", "tocador", "miuda"];
function plan(ctx) {
  const f = ctx.family, wild = WILD(f), wet = f === "rain" || wild, lead = ctx.part === "lead", cell = cellOf(ctx);
  const eve = lead && ctx.dayIndex >= 1, L = LEAD[cell], D = DAYS[cell], scene = lead ? L[0] : D[0];
  return {
    scene, cell, eve, cast: lead && !eve ? CAST3 : CAST4, doors: 3,
    stops: !lead ? 0 : wild ? 1 : eve && cell === "dusk" ? 3 : L[1],
    stingy: lead && scene === "round" && !wet && ctx.band !== "freezing",
    jug: eve && (cell === "dusk" || cell === "night"),
    lit: (lead ? L[3] : D[4]) || f === "fog" || f === "storm",
    garlands: lead ? ["all", "all"] : D[2], basket: lead ? L[2] : [0, 0],
    cake: lead ? null : D[1], box: lead ? null : D[3],
    cover: !lead && ctx.band === "hot" && scene !== "over",
    bag: f === "rain" || f === "storm", short: wet || ctx.band === "freezing", hurry: wild,
    ajar: ctx.band === "hot", lamp: f === "fog", gap: f === "rain" ? 20 : 28,
    blow: ctx.band === "cold", wipe: ctx.band === "warm",
  };
}
// Test switches (the browser tests set them before the card starts).
const FORCE = { stingy: null, finder: null, charm: null };

// ---- small helpers
const dist = (a, b) => Math.abs(a.left + a.width / 2 - b.left - b.width / 2) + 2 * Math.abs(a.top - b.top);
const faceTo = (a, x) => Math.sign(x - a.x) || a.d;
// the decoration and actor names, written out for the self-test's conformance check
const DOOR_DECOR = { id: "portas" }, LEADER = { name: "violeiro" };
// A small picture (sprite name + f) that floats up from (x, y) and fades (rise), kept under the strip.
const lift = (X, name, f, x, y, o) => rise(X.run, X.run.stage, X.S[`${name}${f}`], x, y, { clear: true, up: 22, ms: 1700, dx: X.wind >= 2 ? 14 : (Math.random() - 0.5) * 8, ...o });
const note = (X, m, f, o) => lift(X, "nota", f, m.a.x, m.a.y - m.a.h, { cls: `reis-nota n${f}`, ...o });
const found = (X, m, f, o) => lift(X, "achado", f, m.a.x, m.a.y - m.a.h - 2, { cls: `reis-achado a${f}`, up: 26, ms: 2000, ...o });
const bow = (X, list) => list.forEach((m) => X.run.fx(m.a.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(2px)" }, { transform: "translateY(0)" }], { duration: 200 }));
const hop = (X, list) => Promise.all(list.map((m) => X.C.jump(m.a, m.a.x, m.a.y, 6, FR.cheer, 320)));
const who = (X, kind) => X.M.find((m) => m.kind === kind);

// ---- the band
const BIG = { violeiro: 1, cantadeira: 1 };
const PAND_AT = { play: [16, 16], hung: [18, 24] };
function member(X, kind) {
  const { C, S, run, look, P } = X, big = !!BIG[kind];
  const a = C.actor(S[kind], kind, { dress: (el) => LOOKS.dress(run, el, look, {
    umbrella: big ? [6, -12] : null, strips: { snow: S[`${kind}Snow`] }, glow: big ? 70 : 60, mouth: big ? [6, 12] : [6, 9],
  }) });
  const m = { kind, a, big };
  if (X.instr) {
    if (kind === "violeiro") m.viola = wearFrame(a.el, S.viola, 10, 18, "viola", P.bag ? 1 : 0);
    if (kind === "cantadeira") m.pand = wearFrame(a.el, S.pandeireta, ...PAND_AT.hung, "pandeireta", 2);
    if (kind === "tocador") m.bombo = wearFrame(a.el, S.bombo, 8, 10, "bombo", 0);
  }
  if (kind === "miuda") m.cesta = wearFrame(a.el, S.cesta, 16, 16, "cesta", X.basket);
  return m;
}
// The tambourine: 0 / 1 played (held up), 2 hung at the wrist.
function pand(X, m, f) {
  if (!m || !m.pand) return;
  const at = PAND_AT[f === 2 ? "hung" : "play"];
  Object.assign(m.pand.style, { left: `${at[0]}px`, top: `${at[1]}px` });
  setFrame(m.pand, X.S.pandeireta, f);
}
function setBasket(X, f) {
  X.basket = f;
  const g = who(X, "miuda");
  if (g && g.cesta) setFrame(g.cesta, X.S.cesta, f);
}
// The basket's frame after a gift: some, the sausage over the rim, the jug in it (never past the plan's).
const fill = (X, f) => setBasket(X, Math.max(X.basket, f === GIFT.jug ? 3 : Math.min(X.P.basket[1], f === GIFT.sausage ? 2 : 1)));
const mouthOf = (m) => onActor(m.a, [26, 20]);
// Playing for ms: the strum and the song on every beat, the tambourine with
// them, the drum every second beat, a note rising from one of them in turn.
async function sing(X, ms, o = {}) {
  const { C, M, P, run, S } = X, n = Math.max(2, Math.round(ms / 400)), first = Math.floor(Math.random() * M.length);
  for (let k = 0; k < n; k++) {
    for (const m of M) {
      C.pose(m.a, m.kind === "violeiro" && P.bag ? (k % 2 ? FR.playB : FR.stand) : k % 2 ? FR.playB : FR.playA);
      if (!P.bag) pand(X, m, k % 2);
      if (m.bombo && k % 2 === 0) { setFrame(m.bombo, S.bombo, 1); run.later(120, () => setFrame(m.bombo, S.bombo, 0)); }
    }
    if (P.hurry ? k === 0 : k % 3 !== 2 && !o.quiet) note(X, M[(first + k) % M.length], (k >> 1) % 2);
    await $(C.wait(400));
  }
  M.forEach((m) => { C.pose(m.a, FR.stand); pand(X, m, 2); });
  return true;
}
// One closing chord: a strum together, a note (or three) rising.
async function chord(X, notes = 1) {
  const { C, M } = X;
  for (let i = 0; i < notes; i++) note(X, M[i % M.length], 1, { delay: i * 300 });
  await $(C.hold(M.map((m) => [m.a, [FR.playA, FR.playB]]), notes > 1 ? 1200 : 800, 400));
  M.forEach((m) => C.pose(m.a, FR.stand));
  return true;
}

// ---- the doors
const spotOfBox = (box) => box.data.spots.find((k) => k.el === box.card.el) || {};
function doorsFor(X) {
  const { run, S, st, P } = X, base = P.ajar ? 1 : 0, sp = S.portaAzul;
  if (!st.doors || st.doors.dead) {
    st.doorEls = st.doorEls || new Set();
    const cand = upperCards(DECOR.forDecor(run.owner), 120), max = innerWidth < 600 ? 2 : P.doors;
    // the first card and those nearest to it, so that one round can reach them
    const near = new Set(cand.slice().sort((p, q) => dist(p, cand[0]) - dist(q, cand[0])).slice(0, max).map((c) => c.el));
    const list = keepChoice(cand, st.doorEls, max, (c) => near.has(c.el));
    if (!list.length) return (st.doors = null);
    const v0 = Math.floor(Math.random() * 3);
    st.doors = cardSpots(run, DOOR_DECOR.id, list.map((c, i) => ({ el: c.el, frac: 0.72, frame: base, v: (v0 + i) % 3, i })), {
      h: sp.h, sink: 2, sprite: (box) => S[DOORS[spotOfBox(box).v || 0]],
      drawn: (box, s) => {
        const c = box.ctx || X.ctx, left = s.x0 - box.x, top = box.h - sp.h;
        if (s.lamp) box.el.insertAdjacentHTML("afterbegin", glowHtml(40, left + sp.w / 2, top + sp.h * 0.45));
        if (s.lit) {
          box.el.insertAdjacentHTML("afterbegin", glowHtml(30, left + 20, top + 16));
          box.el.firstElementChild.style.animation = "none";
          box.el.insertAdjacentHTML("beforeend", frameHtml(S.luz, 0, left + 16, top + 12, { attrs: "data-luz", style: s.frame ? "opacity:0" : "" }));
        }
        if (s.garland) {
          box.el.insertAdjacentHTML("beforeend", frameHtml(S.grinalda, 0, left + 8, top + 2, { attrs: "data-garland" }));
          sway(box.el.lastElementChild, windOf(c), { origin: "50% 0%", k: 0.5 });
        }
        if (c.family === "snow") box.el.insertAdjacentHTML("beforeend", frameHtml(S.portaSnow, 0, left, top, { attrs: "data-snow" }));
      },
    });
  }
  dress(X);
  return st.doors;
}
// Each door's frame, garland, pane and lamp at the start of a sequence.
function dress(X) {
  const { P, st } = X, spots = st.doors ? st.doors.data.spots : [];
  for (const s of spots) Object.assign(s, { frame: P.ajar ? 1 : 0, flip: false, garland: WEARS[P.garlands[0]](s.i, spots.length), lit: P.lit, lamp: P.lamp });
  if (st.doors) DECOR.redraw(st.doors);
}
// A door to frame f (2-4 mirrored when s.flip: the band on its left); the lit
// pane shows on the shut door only (the glow stays).
function door(X, s, f) {
  const el = spotFrame(X.st.doors, s, f >= 2 && s.flip ? f + 3 : f), luz = el && el.parentElement.querySelector("[data-luz]");
  if (luz) luz.style.opacity = f ? "0" : "";
  return el;
}
// A gift from the host's hand (door frame 3) into the basket: handed, or slid level.
async function handOver(X, s, f, face, level) {
  const { C, S, run, ctx } = X, girl = who(X, "miuda");
  const g = C.actor(S.oferta, "oferta"), from = { x: s.cx - face * 11, y: s.y0 + 34 }, to = girl ? mouthOf(girl) : from;
  C.pose(g, f);
  C.place(g, from.x, from.y, 1);
  const ok = level ? await C.move(g.el, [C.at(g, from.x, from.y), C.at(g, to.x, to.y + 6)], 400, "ease-in-out")
    : await C.lob(g, to.x, to.y + 6, 5, { up: 220, down: 220 });
  g.el.remove();
  if (!ok) return false;
  if (ctx.family === "snow") puff(run, to.x, to.y, { n: 4, spread: 8 });
  fill(X, f);
  return true;
}
// A door that gives: the song, the door opens, the bow, two gifts (the last
// door: the sausage, and with plan.jug the jug), a wave and a cheer.
async function giving(X, s, o = {}) {
  const { C, M, P, run } = X, face = faceTo(M[0].a, s.cx), girl = who(X, "miuda"), L = X.legs[legOnCard(X.legs, s.el)];
  const ms = P.short ? 1200 : 2400, k = ms / 2400;
  M.forEach((m) => C.pose(m.a, FR.stand, face));
  await $(C.wait(200));
  const gifts = o.gifts || [giftOf(), giftOf()];
  s.flip = face > 0;
  const ok = await doorStop(C, (f) => door(X, s, f), {
    at: P.hurry ? { open: 200 } : { ajar: 200 + 1400 * k, open: 200 + 1800 * k },
    hold: async () => { await sing(X, P.hurry ? 800 : ms); bow(X, M); return C.wait(300); },
    gifts: gifts.length, gap: P.hurry ? 100 : 400,
    give: async (C2, i) => {
      if (i === 0 && girl && L) { await $(C.walk(girl.a, L, onLeg(L, s.cx - face * 30))); C.pose(girl.a, FR.reach, face); }
      return handOver(X, s, gifts[i], face);
    },
    after: async () => {
      if (o.jug) {
        door(X, s, 3);
        const w = who(X, "cantadeira"), v = who(X, "violeiro");
        if (w && girl && L) { await $(C.walk(w.a, L, onLeg(L, girl.a.x - face * 14))); C.pose(w.a, FR.stand, face); }
        if (!(await handOver(X, s, GIFT.jug, face, true))) return false;
        door(X, s, 4);
        if (v) await $(C.hold([[v.a, FR.reach, face]], 500));
      }
      if (girl) C.pose(girl.a, FR.stand, face);
      if (P.blow && girl) await $(C.hold([[girl.a, FR.mouth]], 400));
      if (!P.hurry) { await hop(X, M); await chord(X); }
      if (o.last && P.wipe) { const v = who(X, "violeiro"); if (v) await $(C.hold([[v.a, [FR.reach, FR.mouth]]], 800, 400)); }
      return C.wait(P.hurry ? 200 : 500);
    },
    close: 1200, rest: P.ajar ? 1 : 0,
  });
  if (!ok) throw STOP;
  if (P.ajar) fan(X);
  return true;
}
// In the heat she fans herself with the tambourine while she stands.
async function fan(X) {
  const w = who(X, "cantadeira");
  if (!w || !w.pand || X.fanning) return;
  X.fanning = true;
  for (let k = 0; !X.C.done && (await X.C.wait(300)); k++) pand(X, w, w.a.walk.length ? 2 : k % 2);
}
// The door that stays shut: the song, nothing, one more beat, a sour note, a shrug.
async function shut(X, s) {
  const { C, M, S, P, run } = X, face = faceTo(M[0].a, s.cx), v = who(X, "violeiro"), drum = who(X, "tocador");
  M.forEach((m) => C.pose(m.a, FR.stand, face));
  await $(C.wait(200));
  await sing(X, 2400);
  await $(C.wait(500));
  const one = drum || v;
  if (one === drum && drum.bombo) { setFrame(drum.bombo, S.bombo, 1); run.later(200, () => setFrame(drum.bombo, S.bombo, 0)); }
  await $(C.hold([[one.a, FR.playA]], 300));
  note(X, v, 2, { cls: "reis-nota n2 sour" });
  await $(C.hold(M.map((m) => [m.a, FR.shrug]), 600));
  M.forEach((m) => C.pose(m.a, FR.stand, -face));
  return $(C.wait(P.short ? 200 : 300));
}

// ---- the day's table, cake and box
function dayDecor(X) {
  const { run, S, st, P } = X, cards = DECOR.forDecor(run.owner), doorCard = (el) => st.doors && st.doors.data.spots.some((s) => s.el === el);
  if (!st.mesa || st.mesa.dead) {
    // a wide card near the doors, one without a door if there is one, and not
    // under or over one (a route walks on in x, so it could not reach both)
    const dc = cards.filter((q) => doorCard(q.el)), col = (p) => (dc.some((q) => p.l < q.r && q.l < p.r) ? 2000 : 0);
    const d0 = dc.find((q) => q.el === st.doors.data.spots[0].el), by = (list) => (d0 ? list.sort((p, q) => col(p) + dist(p, d0) - col(q) - dist(q, d0)) : list);
    const free = by(byTop(cards, (q) => q.width >= 140 && !doorCard(q.el) && !(q.room < 44))), wide = free.filter((q) => q.width >= 180 && !col(q) && (!d0 || dist(q, d0) < 420));
    const c = wide[0] || free[0] || byTop(cards, (q) => q.width >= 140)[0] || byTop(cards)[0];
    if (!c) return false;
    st.mesaEl = c.el;
    st.mesa = run.decorate({
      id: "mesa", zone: "centre-top", at: 0.4, w: S.mesa.w, h: S.mesa.h + S.bolo.h - 4, inset: 6, sink: 2, pick: onCardEl(c.el), data: { cake: 0 },
      draw: (box) => { box.el.innerHTML = frameHtml(S.mesa, 0, 0, S.bolo.h - 4) + frameHtml(S.bolo, box.data.cake, (S.mesa.w - S.bolo.w) / 2, 0, { attrs: "data-bolo" }); },
    });
  }
  setDecor(st.mesa, "cake", P.cover || P.scene === "unveil" ? 5 : P.cake[0]);
  if (P.box && (!st.caixa || st.caixa.dead)) {
    const tc = cards.find((q) => q.el === st.mesaEl), alone = tc && tc.width >= 220 && !doorCard(tc.el);
    const c = alone ? tc : byTop(cards, (q) => q.el !== st.mesaEl && !doorCard(q.el)).sort((p, q) => (tc ? dist(p, tc) - dist(q, tc) : 0))[0] || tc;
    if (c) {
      st.caixaEl = c.el;
      st.caixa = run.decorate({
        id: "caixa", zone: "centre-top", at: c === tc ? 0.12 : 0.5, w: S.caixa.w + 2, h: S.caixa.h + 2, inset: 6, sink: 2, pick: onCardEl(c.el), data: { f: P.box[0], gone: false },
        draw: (box) => {
          const d = box.data, snow = d.f === 2 && box.ctx && box.ctx.family === "snow";
          box.el.innerHTML = d.gone ? "" : frameHtml(S.caixa, d.f, 0, 2, { attrs: "data-caixa" }) + (snow ? frameHtml(S.caixaSnow, 0, 0, 2) : "");
        },
      });
    }
  }
  if (st.caixa && !st.caixa.dead) { st.caixa.data.gone = !P.box; setDecor(st.caixa, "f", P.box ? P.box[0] : 2); DECOR.redraw(st.caixa); }
  return true;
}
const setCake = (X, f) => setDecor(X.st.mesa, "cake", f);
const setBox = (X, f) => setDecor(X.st.caixa, "f", Math.max(X.st.caixa ? X.st.caixa.data.f : 0, f));
const boxX = (X, m) => { const b = firstBox(X.st.caixa); return b ? b.x + b.w / 2 : m.a.x + m.a.d * 40; };
const tableX = (X) => { const b = firstBox(X.st.mesa); return b ? b.x + b.w / 2 : X.M[0].a.x; };
// Cut a slice: she bows over the cake, the cake steps to frame f (null: no step), a slice for m.
async function cut(X, f, m) {
  const { C, S, P } = X, w = who(X, "cantadeira") || X.M[0], tx = tableX(X);
  await $(C.hold([[w.a, FR.playA, faceTo(w.a, tx)]], 400));
  if (f != null) setCake(X, f);
  else if (P.cover && X.st.mesa.data.cake === 5) setCake(X, P.cake[0]);
  C.pose(w.a, FR.stand);
  if (m) { if (m.fatia) m.fatia.remove(); m.fatia = wearFrame(m.a.el, S.fatia, m.big ? 22 : 16, m.big ? 16 : 12, "fatia", 0); }
  return $(C.wait(200));
}
async function eat(X, list) {
  const { C, S } = X;
  await $(C.hold(list.map((m) => [m.a, FR.mouth]), 500));
  list.forEach((m) => { if (m.fatia) { setFrame(m.fatia, S.fatia, 1); } C.pose(m.a, FR.stand); });
  await $(C.wait(300));
  // the slice is eaten: nothing left to hide the instruments
  list.forEach((m) => { if (m.fatia) { m.fatia.remove(); m.fatia = null; } });
  return true;
}
// Somebody finds the bean: a stop mid-bite, the bean rises, the others cheer
// and hop, the finder shrugs: next year's cake is theirs to bring.
async function find(X, m, o = {}) {
  const { C, M } = X, rest = M.filter((q) => q !== m);
  if (!o.plate) await $(C.hold([[m.a, FR.stand]], 500));
  found(X, m, 0);
  await $(C.wait(700));
  rest.forEach((q) => C.pose(q.a, FR.reach, faceTo(q.a, m.a.x)));
  await $(C.wait(400));
  if (!o.quiet) await hop(X, rest); else bow(X, rest);
  await $(C.hold([[m.a, FR.shrug]], 600));
  found(X, m, 2);
  await $(C.hold([[m.a, FR.stand], ...rest.map((q) => [q.a, FR.cheer])], 900));
  M.forEach((q) => C.pose(q.a, FR.stand));
  return true;
}
async function charm(X, finder) {
  const { C, M } = X, use = FORCE.charm != null ? FORCE.charm : Math.random() < 1 / 3, m = M.find((q) => q !== finder);
  if (!use || !m) return true;
  found(X, m, 1);
  await $(C.hold([[m.a, FR.cheer]], 700));
  C.pose(m.a, FR.stand);
  return $(C.wait(300));
}
// The garland off a door and into violeiro's hand.
async function unhang(X, s) {
  const { C, S } = X, v = who(X, "violeiro");
  if (!v || !s.garland) return true;
  await $(C.hold([[v.a, FR.reach, faceTo(v.a, s.cx)]], 500));
  s.garland = false;
  DECOR.redraw(X.st.doors);
  X.carrying = wearFrame(v.a.el, S.grinalda, 16, 10, "grinalda", 0);
  C.pose(v.a, FR.stand);
  return $(C.wait(300));
}
// He walks to the box on his leg and lays it in; a box off his leg (on
// another card) has it tossed in from where he stands.
async function layDown(X) {
  const { C, S, st } = X, v = who(X, "violeiro"), bx = boxX(X, v || X.M[0]), b = firstBox(st.caixa);
  if (!X.carrying || !v) return true;
  const L = X.legs[legOnCard(X.legs, st.caixaEl)];
  if (L && Math.abs(bx - v.a.x) > 18) await $(C.walk(v.a, L, onLeg(L, bx - faceTo(v.a, bx) * 16)));
  await $(C.hold([[v.a, FR.reach, faceTo(v.a, bx)]], 500));
  X.carrying.remove();
  X.carrying = null;
  if (!L && b) await $(C.toss(S.grinalda, 0, onActor(v.a, [26, 10]), { x: bx, y: b.y + b.h - 8 }, 24, 600));
  setBox(X, 1);
  C.pose(v.a, FR.stand);
  return $(C.wait(300));
}
const restAll = (X) => X.M.forEach((m) => pand(X, m, 2));

// ---- the scenes: each gives the stops of its pass ({ leg, x, action })
// Where the band stands at a thing at cx on leg g (lineAt).
const lineOf = (X, g, cx, off) => lineAt(X.legs, g, cx, off, X.M.length, X.P.gap);
// off: the leader's distance from the door; at a giving door a gap more, so
// that the step is free for the girl and her basket.
const doorStopAt = (X, s, act, off = 40) => {
  const g = legOnCard(X.legs, s.el);
  return g < 0 || s.cx == null ? null : { ...lineOf(X, g, s.cx, off), action: () => safe(() => act(s)) };
};
const giveOff = (X) => 34 + X.P.gap;
// The umbrellas are not drawn while the band stands at the table.
const umbrellas = (X, on) => X.M.forEach((m) => m.a.el.querySelectorAll('[data-look="umbrella"]').forEach((e) => { e.style.visibility = on ? "" : "hidden"; }));
const tableStopAt = (X, act) => {
  const g = legOnCard(X.legs, X.st.mesaEl), b = firstBox(X.st.mesa);
  return g < 0 || !b ? null : { ...lineOf(X, g, b.x + b.w / 2, 30), action: () => safe(async () => {
    umbrellas(X, false);
    try { return await act(); } finally { umbrellas(X, true); }
  }) };
};
const routeDoors = (X) => {
  const sp = X.st.doors ? X.st.doors.data.spots : [];
  return X.legs.flatMap((L) => sp.filter((s) => L.c && s.el === L.c.el && s.cx != null).sort((p, q) => (p.cx - q.cx) * legDir(L)));
};
// Tuning up on a doorstep: three plucks, one noise too loud, the door ajar, a shush.
async function tuning(X, s) {
  const { C, M, S, P, run } = X, face = faceTo(M[0].a, s.cx), v = who(X, "violeiro"), drum = who(X, "tocador");
  M.forEach((m) => C.pose(m.a, FR.stand, face));
  for (let i = 0; i < 3; i++) { C.pose(v.a, FR.playA); note(X, v, 0, { up: 14 }); await $(C.wait(900)); }
  C.pose(v.a, FR.stand);
  const culprit = P.eve && drum ? drum : v;
  if (culprit === drum) {
    setFrame(drum.bombo, S.bombo, 1);
    const p = onActor(drum.a, [20, 20]);
    puff(run, p.x, p.y, { n: 5, spread: 8 });
    await $(C.wait(300));
    setFrame(drum.bombo, S.bombo, 0);
  } else { C.pose(v.a, FR.playB); note(X, v, 2, { cls: "reis-nota n2" }); await $(C.wait(300)); }
  door(X, s, 1);
  const others = M.filter((m) => m !== culprit && m.kind !== "miuda").concat(M.filter((m) => m.kind === "miuda")).slice(0, 2);
  await $(C.hold([...others.map((m) => [m.a, FR.mouth, faceTo(m.a, culprit.a.x)]), [culprit.a, FR.shrug]], 1500));
  door(X, s, P.ajar ? 1 : 0);
  M.forEach((m) => C.pose(m.a, FR.stand, legDir(X.legs[legOnCard(X.legs, s.el)])));
  return $(C.wait(400));
}
const LEAD_SCENES = {
  // The small hours: the way home, quietly, the basket full; one chord too many.
  home(X) {
    const L = X.legs[1] || X.legs[0];
    return [{ leg: X.legs[1] ? 1 : 0, x: (L.x0 + L.x1) / 2, action: () => safe(async () => {
      const { C } = X, v = who(X, "violeiro"), w = who(X, "cantadeira"), girl = who(X, "miuda");
      note(X, v, 0);
      await $(C.hold([[v.a, [FR.playA, FR.playB]]], 800, 400));
      C.pose(v.a, FR.stand);
      await $(C.hold([[w.a, FR.mouth, faceTo(w.a, v.a.x)]], 700));
      await $(C.hold([[girl.a, FR.mouth], [w.a, FR.stand]], 500));
      return true;
    }) }];
  },
  // Dawn: tuning up on a doorstep (the door back as it was, also after a halt).
  tune(X) {
    const s = routeDoors(X)[0];
    return [s && doorStopAt(X, s, async () => {
      try { return await tuning(X, s); } finally { door(X, s, X.P.ajar ? 1 : 0); }
    })];
  },
  // Morning: the first door (chestnuts, walnuts or an apple); a nod to the others.
  first(X) {
    const list = routeDoors(X), s = list[list.length - 1];
    return list.map((q) => (q === s ? doorStopAt(X, q, (q2) => giving(X, q2, { gifts: [giftOf(() => Math.random() * 0.875), giftOf(() => Math.random() * 0.875)] }), giveOff(X))
      : doorStopAt(X, q, async (q2) => { await $(X.C.hold(X.M.map((m) => [m.a, FR.stand, faceTo(m.a, q2.cx)]), 400)); return true; })));
  },
  // The round: a giving door at each stop, the last with the sausage (and the
  // jug on the Night of Kings), perhaps one that stays shut in the middle.
  round(X) {
    const { P } = X, list = routeDoors(X), use = FORCE.stingy != null ? FORCE.stingy : Math.random() < 1 / 3;
    const n = Math.min(list.length, P.stops + 1), mean = P.stingy && use && P.stops >= 2 && n >= 3 ? 1 + Math.floor(Math.random() * (n - 2)) : -1;
    const take = list.slice(0, mean >= 0 ? n : P.stops);
    if (mean >= 0) { take[mean].lit = false; DECOR.redraw(X.st.doors); }
    const stops = take.map((s, i) => (i === mean ? doorStopAt(X, s, (q) => shut(X, q))
      : doorStopAt(X, s, (q) => giving(X, q, i === take.length - 1 ? { gifts: [giftOf(), GIFT.sausage], jug: P.jug, last: true } : {}), giveOff(X))));
    const lastS = take[take.length - 1], g = lastS ? legOnCard(X.legs, lastS.el) : -1;
    if (P.eve && P.cell === "night" && g >= 0 && !P.hurry) {
      const L = X.legs[g];
      stops.push({ leg: g, x: L.x1, action: () => safe(() => chord(X, 3)) });
    }
    return stops;
  },
};
const DAY_SCENES = {
  // The small hours: the boy peeks under the cloth for the bean.
  peek: (X) => [tableStopAt(X, async () => {
    const { C, M } = X, b = M[0], tx = tableX(X);
    await $(C.hold([[b.a, FR.reach, faceTo(b.a, tx)]], 500));
    setCake(X, 0);
    await $(C.hold([[b.a, FR.stand, -b.a.d]], 400));
    await $(C.hold([[b.a, FR.stand, -b.a.d]], 400));
    found(X, b, 0);
    await $(C.wait(300));
    setCake(X, 5);
    await $(C.hold([[b.a, FR.stand, faceTo(b.a, tx)]], 500));
    return true;
  })],
  // Dawn: the cloth comes off the cake; a small hand is waved off.
  unveil: (X) => [tableStopAt(X, async () => {
    const { C } = X, w = who(X, "cantadeira"), girl = who(X, "miuda"), tx = tableX(X);
    await $(C.hold([[w.a, FR.reach, faceTo(w.a, tx)]], 600));
    setCake(X, 0);
    C.pose(w.a, FR.stand);
    // in the heat the cloth goes back on after a look
    if (X.P.cover) { await $(C.wait(900)); await $(C.hold([[w.a, FR.reach, faceTo(w.a, tx)]], 400)); setCake(X, 5); C.pose(w.a, FR.stand); }
    await $(C.hold([[girl.a, FR.reach, faceTo(girl.a, tx)]], 700));
    await $(C.hold([[w.a, FR.mouth, faceTo(w.a, girl.a.x)], [girl.a, FR.stand]], 600));
    C.pose(w.a, FR.stand);
    if (X.house) door(X, X.house, 1);
    return true;
  })],
  // Morning: asked in at the house door; the cake cut; the bean found.
  reis: (X) => [
    !X.P.hurry && X.house && doorStopAt(X, X.house, async (s) => {
      const { C, M, P } = X, face = faceTo(M[0].a, s.cx);
      M.forEach((m) => C.pose(m.a, FR.stand, face));
      s.flip = face > 0;
      const ok = await doorStop(C, (f) => door(X, s, f), {
        hold: async () => { await sing(X, P.short ? 1200 : 2400); door(X, s, 2); return C.wait(400); },
        after: () => { bow(X, M); return C.wait(1400); }, close: 400, rest: P.ajar ? 1 : 0,
      });
      if (!ok) throw STOP;
      return true;
    }),
    tableStopAt(X, async () => {
      const { M, P } = X, v = who(X, "violeiro"), w = who(X, "cantadeira"), b = who(X, "tocador"), g = who(X, "miuda");
      restAll(X);
      if (P.hurry) { await cut(X, 1, X.finder); await eat(X, [X.finder]); return find(X, X.finder); }
      await cut(X, 1, v); await cut(X, 2, b); await cut(X, null, g); await cut(X, null, w);
      await eat(X, M);
      await charm(X, X.finder);
      await find(X, X.finder);
      return chord(X);
    }),
  ],
  // Afternoon: the last door's garland comes down and goes in the box; second helpings and the bean.
  table: (X) => {
    const sp = X.st.doors ? X.st.doors.data.spots : [], s = sp.find((q) => q.i === sp.length - 1);
    return [!X.P.hurry && s && doorStopAt(X, s, (q) => unhang(X, q)), tableStopAt(X, async () => {
      const two = X.M.filter((m) => m !== X.finder).slice(0, 1).concat([X.finder]);
      await layDown(X);
      await cut(X, 3, two[0]); await cut(X, null, two[1]);
      await eat(X, two);
      await charm(X, X.finder);
      return find(X, X.finder);
    })];
  },
  // Dusk: the last garland, the last slice (with the bean), the box shut.
  last: (X) => {
    const s = X.st.doors && X.st.doors.data.spots.find((q) => q.i === 0);
    return [s && doorStopAt(X, s, (q) => unhang(X, q)), tableStopAt(X, async () => {
      const { C, M } = X, w = who(X, "cantadeira");
      await layDown(X);
      await cut(X, 4, X.finder);
      await eat(X, [X.finder]);
      await find(X, X.finder);
      if (w) { await $(C.hold([[w.a, FR.playA, faceTo(w.a, boxX(X, w))]], 500)); setBox(X, 2); C.pose(w.a, FR.stand); }
      if (s && s.cx != null) await $(C.hold(M.map((m) => [m.a, FR.stand, faceTo(m.a, s.cx)]), 800));
      return true;
    })];
  },
  // Evening: the bean picked off the plate; the box carried away.
  over: (X) => [tableStopAt(X, async () => {
    const { C, S, M } = X, m = X.finder, v = who(X, "violeiro");
    await $(C.hold([[m.a, FR.reach, faceTo(m.a, tableX(X))]], 600));
    C.pose(m.a, FR.stand);
    await find(X, m, { plate: true, quiet: true });
    if (v && X.st.caixa && !X.st.caixa.dead) {
      await $(C.hold([[v.a, FR.reach, faceTo(v.a, boxX(X, v))]], 500));
      setDecor(X.st.caixa, "gone", true);
      wearFrame(v.a.el, S.caixa, 12, 20, "caixa", 2);
      C.pose(v.a, FR.stand);
    }
    return $(C.wait(300));
  })],
};
// No cards: along the bottom edge; one stop at the middle of the screen.
function edgeStops(X) {
  return [{ leg: 0, x: innerWidth / 2, action: () => safe(async () => {
    const { C, M, P } = X, girl = who(X, "miuda");
    if (X.instr && !["home", "tune"].includes(P.scene)) await sing(X, 2400);
    else await $(C.wait(800));
    if (girl) await $(C.hold([[girl.a, FR.reach], ...M.filter((m) => m !== girl).map((m) => [m.a, FR.cheer])], 800));
    if (X.ctx.part === "day") {
      const m = M[Math.floor(Math.random() * M.length)];
      found(X, m, 0);
      await $(C.hold(M.filter((q) => q !== m).map((q) => [q.a, FR.reach, faceTo(q.a, m.a.x)]), 900));
    }
    M.forEach((m) => C.pose(m.a, FR.stand));
    return true;
  }) }];
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), st = run.reis || (run.reis = {}), P = plan(ctx);
  if (!(await run.settle(1500))) return;
  const X = { run, ctx, P, S, st, look: LOOKS.of(ctx), wind: windOf(ctx), basket: P.basket[0] };
  const day = ctx.part === "day", doors = doorsFor(X);
  if (day) dayDecor(X);
  X.instr = !["peek", "unveil"].includes(P.scene);
  const kinds = P.scene === "peek" ? ["tocador"] : P.scene === "unveil" ? ["cantadeira", "miuda"] : P.cast;
  X.finder = null;
  const spots = doors ? doors.data.spots : [], cards = DECOR.forDecor(run.owner), cardOf = (el) => cards.find((c) => c.el === el);
  let side = (st.side = -(st.side || 1)), legs = null, top = -1;
  const k = X.look.hurry ? LOOKS.HURRY : 1, air = new Set(), on = (L, el) => legOnCard(L, el) >= 0;
  X.speed = (["home", "tune", "peek"].includes(P.scene) ? 46 : 60) * k;
  // a door ahead of the table on the route L (or on its card): asked in first, the garland before the box
  const ahead = (L, el) => { const d = legOnCard(L, el), t = legOnCard(L, st.mesaEl); return d >= 0 && t >= 0 && d <= t; };
  const doorFirst = ["reis", "table", "last"].includes(P.scene);
  if (!day) legs = routeVia(run, { side, want: new Set(spots.map((s) => s.el)), room: 44, max: 4 });
  // the day: a route that reaches the table (from either side, a door before it, past as many doors as it can)
  else for (const sd of [side, -side]) {
    const score = (L) => (on(L, st.mesaEl) ? 20 : 0) + (doorFirst && spots.some((s) => ahead(L, s.el)) ? 9 : 0) + spots.filter((s) => on(L, s.el)).length;
    const L = routeVia(run, { side: sd, want: new Set([st.mesaEl]), score, enough: 29 + spots.length, room: 44, max: 4 }), n = L ? score(L) : -1;
    if (n > top) { legs = L; side = sd; top = n; }
  }
  if (day && spots.length) {
    // the house is the door on the route nearest the table (one before it if
    // there is one); the doors are numbered from it, the next nearest last: the
    // afternoon undresses that one, dusk the house. The numbering is kept for
    // the window while the house is still on the route.
    if (!(st.house && spots.includes(st.house) && on(legs, st.house.el))) {
      const t = cardOf(st.mesaEl), far = (s) => { const c = cardOf(s.el); return (on(legs, s.el) ? 0 : 1e6) + (ahead(legs, s.el) ? 0 : 1e4) + (s.el === st.mesaEl ? 0 : !c || !t ? 1e5 : 1 + dist(c, t)); };
      const order = spots.slice().sort((p, q) => far(p) - far(q));
      st.house = order[0];
      [st.house, ...order.slice(1).reverse()].forEach((s, i) => { s.i = i; });
    }
    X.house = st.house;
    dress(X);
  }
  const at = (i) => spots.find((s) => s.i === i);
  const sceneDoor = !day ? null : P.scene === "reis" ? X.house : P.scene === "table" ? at(spots.length - 1) : P.scene === "last" ? at(0) : null;
  // the scene's door before the table: a route from its card, from either side
  if (sceneDoor && !ahead(legs, sceneDoor.el)) {
    for (const sd of [side, -side]) {
      const L = routeVia(run, { side: sd, want: new Set([st.mesaEl, sceneDoor.el]), start: sceneDoor.el, room: 44, max: 4 });
      if (L && ahead(L, sceneDoor.el)) { legs = L; side = sd; break; }
    }
  }
  await castPass(run, { side, legs, pad: 26, speed: X.speed, cycle: 480 / k, stand: FR.stand, halt: () => air.forEach((e) => e.remove()) }, async (C, legs) => {
    Object.assign(X, { C, legs, air });
    const M = (X.M = kinds.map((kind) => member(X, kind)));
    X.finder = M.find((m) => m.kind === FORCE.finder) || who(X, finderOf(Math.random, kinds));
    let stops;
    if (!legs) { stops = edgeStops(X); if (doors && cards.standIn) doorWaves(run, doors, (q, f) => door(X, q, f), P.ajar ? 1 : 0); }
    else stops = (day ? DAY_SCENES : LEAD_SCENES)[P.scene](X).filter(Boolean);
    if (P.ajar && !legs) fan(X);
    await groupPass(C, legs, M, {
      side, gap: P.gap, formation: "line", beat: "all", stops, stand: FR.stand,
      slip: X.look.slip && { who: (m) => m.kind !== "tocador", min: 90, frame: 5 },
    });
    // the box takes its frame as the pass ends: the garland in his hand, or the
    // scene's garland off a door the route did not reach
    if (P.box) {
      if (sceneDoor && sceneDoor.garland && P.scene !== "reis") { sceneDoor.garland = false; DECOR.redraw(st.doors); }
      setBox(X, P.box[1]);
    }
  });
  await run.sleep(1200);
}

defineSeason({
  id: "reis-pt",
  name: "Dia de Reis",
  since: "0.2.8",
  about: "In early January neighbours sing the Janeiras door to door, wishing each house a good year. On 6 January families share the king cake; whoever finds the bean brings next year's.",
  cultures: ["portugal"],
  date: DATE.fixed(1, 6),
  region: "nationwide",
  // the Janeiras on the two evenings before; nothing after the 6th: Christmas ends that day
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the man with the guitar", select: '[data-sf-actor="violeiro"]' },
    decor: { name: "the doors", id: "portas", min: 1 },
  },
  internals: {
    ART, sprites, BODY, FR, OFERTA, GIFT, NOTA, ACHADO, PORTA, BOLO, CAIXA, CESTA, DOORS, DOOR_PAL, LEAD, DAYS, FORCE, CAST3, CAST4, LEADER, DOOR_DECOR,
    plan, giftOf, finderOf, sceneOf: (ctx) => plan(ctx).scene,
  },
});
} // end of the show's own code
}

// Skyfolk 0.3.5, show file "halloween-gb": built from src/seasons/halloween-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "halloween-gb";
export const helpers = ["diary","doors","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, PARTS, STOP, WILD, actorAt, blankFirst, bob, boxesOf, castPass, cell, defineSeason, diaryMark, diaryOf, doorStop, evening, fadeIn, firstBox, fr, frameHtml, grid, lazyArt, line, nod, onActor, out, pen, propDrop, puff, px, rise, routeStepOut, snowTop, steadyGlowHtml, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// halloween-gb: Halloween in Scotland, 31 Oct only (small hours and dawn: a grown-up with apples by a whole turnip; morning: the turnip is hollowed and scones are hung; afternoon: the face is cut, a child dooks for an apple and two bite at treacle scones; dusk and evening: three guisers do a turn at a door and only then are given something)
//
// Children in home-made costumes go from door to door and perform a song or a
// trick before they are given sweets, fruit or money; lanterns are cut from
// turnips; at home apples float in a basin and treacle scones hang on strings.
// The show draws the turn at the door (the heart), the neep lantern with
// triangular eyes, the basin and the scones. Masks are plain undyed card and
// the lantern's glow is steady.
//
// Three stations, each one decoration on a card of its own: the doorstep (the
// turnip beside a house front), the basin and the frame the scones hang from.
// What stands comes from the time of day, raised by what the date has seen
// (plan()). Figures stand on the side of the station that has room (sideOf,
// places) and come and go on that side only. Without a wide enough card one
// station at a time stands on the bottom edge of the screen.

// ---- art
const HG_PAL = {
  ...PAL,
  h: "#f1eee2", H: "#c9c4b2", // the sheet and its folds
  c: "#ece8dc", C: "#a8a18c", // a plain undyed card mask and its edge
  1: "#c68c5e", 2: "#8a5a3c", // two more skin tones (hands, a child)
  i: "#6f809c", I: "#54637c", // a grown-up's long coat
  q: "#8d5b8c", Q: "#4f8a68", // blanket patches
  z: "#a07d4f", // the soft hat
  j: "#a8485a", x: "#3f7f8a", p: "#4a5568", // jumpers and trousers
  t: "#e8d8aa", T: "#c2a975", m: "#8c6590", Y: "#ffd45c", K: "#6b4a2a", // the turnip, its shoulder, the candle light, the cut hollow
  E: "#7f97ad", P: "#e3ebf0", // the enamel basin
  O: "#d9a253", M: "#54321a", // scone and treacle
  D: "#3f6b4a", F: "#6f9a78", U: "#d9cdb4", S: "#b7a98c", X: "#7a4b3a", J: "#ffe2a0", V: "#43536e", // the house
};

// The guisers, 12 x 16, facing right: 12 rows of costume, then 4 rows of
// legs. Frames: 0-3 walk, 4 jump, 5 stand, 6 and 7 the turn, 8 hands rubbed, 9 hem blown.
const LEGS = [
  ["...pp.pp....", "..pp...pp...", "..pp....pp..", ".aaa....aaa."], ["....pppp....", "....pppp....", "....pppp....", "....aaaaa..."],
  ["...pp.pp....", "...pp..pp...", "...pp..pp...", "..aaa..aaa.."], ["....pppp....", "....pp.pp...", "....pp.pp...", "....aaa.aa.."],
  ["...pp.pp....", "..pp...pp...", "..aa....aa..", "............"],
];
const STAND = ["....pp.pp...", "....pp.pp...", "....pp.pp...", "....aaa.aaa."];
const SHEET = [
  "....hhhh....", "...hhhhhh...", "..hhhhhhhh..", "..hhhkhhkh..", "..hhhkhhkh..", "..hhhhhhhh..",
  "..HhhhhhhH..", ".hhhhhhhhhs.", ".aaaaaaaaasl", ".hhHhhhHhhll", ".hhHhhhHhhll", ".hhhhhhhhhh.",
];
const COAT = [
  "....aaaa....", "...aaaaaa...", "..aaaaaaaaa.", "...CCCCCC...", "...CkcckC...", "...CccccC...",
  "..iiiccii...", ".iiiiIiiii..", ".iiiiIiiiiil", ".iiiiIiiiill", ".iiiiIiiiill", ".iiiiIiiii..",
];
const BLANKET = [
  "....zzzz....", "...zzzzzz...", ".zzzzzzzzzz.", "...CCCCCC...", "...CkcckC...", "...CccccC...",
  "..qqQQqqQQ..", ".qqqQQqqQQqs", ".QQqqQQqqQsl", ".QQqqQQqqQll", ".qqQQqqQQqll", ".qqQQqqQQq..",
];
const COSTUMES = { sheet: SHEET, coat: COAT, blanket: BLANKET };
const GUISERS = Object.keys(COSTUMES);
function guiserFrames(top) {
  const sleeve = top[7].replace(/\./g, "").charAt(0);
  const up = fr(top, { 4: top[4].slice(0, 11) + "s", 5: top[5].slice(0, 10) + sleeve + ".", 6: top[6].slice(0, 10) + sleeve + "." });
  const wide = fr(top, { 7: "s" + top[7].slice(1, 11) + "s" });
  const rub = fr(top, { 7: top[7].slice(0, 9) + "ss." });
  const blown = fr(top, { 9: (top[9].slice(1) + "."), 10: (top[10].slice(2) + ".."), 11: (top[11].slice(2) + "..") });
  const hand = top === COAT ? "1" : top === BLANKET ? "2" : "s";
  return [
    ...[0, 1, 2, 3, 4].map((i) => [...top, ...LEGS[i]]),
    [...top, ...STAND], [...up, ...STAND], [...wide, ...LEGS[1]], [...rub, ...STAND], [...blown, ...STAND],
  ].map((f) => f.map((r) => r.replace(/s/g, hand)));
}
// The child at the games, 12 x 16: hands behind the back. Frames: 0-3 walk, 4
// a little jump, 5 stand, 6 bent over, 7 head dipped (the hair only), 8 up with an apple.
const KID_TOP = [
  "....bbbb....", "...bbbbbb...", "...bbssss...", "...bssksk...", "...bsssss...", "....ssss....",
  "...yyyyy....", "..yyyyyyy...", ".syyyyyyy...", "ssyyyyyyy...", "...yyyyyy...", "...yyyyyy...",
];
const BENT = [
  "............", "............", "............", "............", "......bbbb..", ".....bbbbbb.",
  "...yyybssss.", "..yyyybsksk.", ".syyyyyssss.", "ssyyyyy.....", "...yyyy.....", "...yyyy.....",
];
const DIP = [
  "............", "............", "............", "............", "............", "............",
  "...yyyy.....", "..yyyyyy....", ".syyyyybbbb.", "ssyyyy.bbbbb", "...yyy..bbbb", "...yyyy.....",
];
const APPLE_UP = fr(KID_TOP, { 4: "...bssssrr..", 5: "....ssssrr.." });
const KID = [
  ...[0, 1, 2, 3, 4].map((i) => [...KID_TOP, ...LEGS[i]]),
  [...KID_TOP, ...STAND], [...BENT, ...STAND], [...DIP, ...STAND], [...APPLE_UP, ...STAND],
];
// The grown-up, 12 x 20, in a cardigan. Frames: 0-3 walk, 4 jump, 5 stand, 6
// hand held out, 7 hand lowered, 8 a yawn.
const ADULT_TOP = [
  "....aaaa....", "...aaaaaa...", "...aassss...", "...asskss...", "...asssss...", "....ssss....", "....jjj.....",
  "...jjjjj....", "..jjjjjjj...", "..jjjjjjj...", "..jjjjjjj...", "..jjjjjjj...", "..jjjjjjs...", "..jjjjjj....",
];
const ADULT_LEGS = (i) => [LEGS[i][0], LEGS[i][0], LEGS[i][1], LEGS[i][1], LEGS[i][2], LEGS[i][3]];
const OUT = fr(ADULT_TOP, { 8: "..jjjjjjjjs.", 9: "..jjjjjjj.s.", 12: "..jjjjjj...." });
const LOW = fr(ADULT_TOP, { 10: "..jjjjjjjj..", 11: "..jjjjjjjjj.", 12: "..jjjjjj..s." });
const YAWN = fr(ADULT_TOP, { 4: "...asskss...", 5: "....sksss...", 8: "..jjjjjjjs..", 7: "...jjjjjj..." });
const ADULT_STAND = [STAND[0], STAND[0], STAND[1], STAND[1], STAND[2], STAND[3]];
const ADULT = [
  ...[0, 1, 2, 3, 4].map((i) => [...ADULT_TOP, ...ADULT_LEGS(i)]),
  [...ADULT_TOP, ...ADULT_STAND], [...OUT, ...ADULT_STAND], [...LOW, ...ADULT_STAND], [...YAWN, ...ADULT_STAND],
];
const OTHER = ADULT.map((f) => f.map((r) => r.replace(/j/g, "x"))); // the second grown-up, another cardigan
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });

// The turnip, 16 x 16. 0 whole, 1 top and bottom sliced off and hollowed, 2
// with its triangular eyes and nose, 3 lit from inside.
function neepFrame(k) {
  const g = grid(16, 16), [P, H, V] = pen(g);
  const rows = [[4, 11], [2, 13], [1, 14], [1, 14], [0, 15], [0, 15], [0, 15], [0, 15], [1, 14], [1, 14], [2, 13], [4, 11]];
  rows.forEach(([a, b], i) => H(a, b, i + 2, i < 3 ? "m" : "t")); // lit, the body stays pale; only the cuts are dark
  for (const [x, y] of [[3, 6], [12, 7], [5, 11], [11, 12], [2, 9], [13, 10], [8, 5]]) P(x, y, "T");
  if (k === 0) { H(6, 9, 1, "m"); V(7, 0, 1, "e"); P(9, 0, "e"); H(7, 8, 14, "T"); P(8, 15, "T"); }
  else { H(4, 11, 2, "K"); H(5, 10, 3, "K"); }
  if (k >= 2) {
    const c = k === 3 ? "Y" : "k";
    for (const x of [4, 11]) { P(x, 6, c); H(x - 1, x + 1, 7, c); H(x - 2, x + 2, 8, c); }
    P(7, 9, c); H(7, 8, 10, c);
    if (k === 3) { for (const x of [4, 11]) { P(x, 5, "K"); H(x - 2, x + 2, 9, "K"); } H(6, 9, 11, "K"); }
  }
  return out(g);
}
const NEEP = [0, 1, 2, 3].map(neepFrame);
const HANDLAMP = [["..k..", ".mmm.", "tYtYt", "ttYtt", ".ttt."]];
const KNIFE = [["a....", "aannn"]]; // the handle on the left, at the hand; the blade points ahead
const SACK = [[".aa..", "llll.", "lllll", "lllll", ".lll."]];
const APPLE = [[".a.", "rrr", "rrr"], [".a.", "eee", "eee"]];
const SWEET = [["q.Y.q", ".YYY."], ["..a..", ".rrr."], [".yyy.", ".yyy."]]; // a wrapped sweet, an apple, a coin
const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."]];

// The basin, 22 x 10: frame n holds n apples.
function basinFrame(n) {
  const g = grid(22, 10), [P, H] = pen(g);
  H(0, 21, 4, "P");
  H(1, 20, 5, "g");
  H(1, 20, 6, "E"); H(2, 19, 7, "E"); H(3, 18, 8, "E"); H(5, 16, 9, "E");
  for (let i = 0; i < n; i++) {
    const x = 3 + i * 6, ch = i === 1 ? "e" : "r";
    P(x + 2, 1, "a"); H(x + 1, x + 3, 2, ch); H(x, x + 4, 3, ch); H(x, x + 4, 4, ch); H(x + 1, x + 3, 5, ch);
  }
  return out(g);
}
const BASIN = [0, 1, 2, 3].map(basinFrame);
// The frame the scones hang from, 48 x 26, and a scone on its string (7 x 16: whole, bitten).
function postsFrame() {
  const g = grid(48, 26), [P, H, V] = pen(g);
  H(0, 47, 0, "b"); H(0, 47, 1, "l");
  V(0, 2, 25, "b"); V(47, 2, 25, "b");
  P(1, 25, "b"); P(46, 25, "b"); P(1, 2, "b"); P(46, 2, "b");
  return out(g);
}
function sconeFrame(bitten) {
  const g = grid(7, 16), [P, H, V] = pen(g);
  V(3, 0, 9, "a");
  H(2, 4, 10, "M"); H(1, 5, 11, "M"); H(0, 6, 12, "M"); H(0, 6, 13, "O"); H(0, 6, 14, "O"); H(1, 5, 15, "O");
  P(1, 13, "M");
  if (bitten) for (const [x, y] of [[4, 12], [5, 12], [6, 12], [3, 13], [4, 13], [5, 13], [6, 13], [3, 14], [4, 14], [5, 14], [6, 14], [4, 15], [5, 15]]) P(x, y, ".");
  return out(g);
}
const POSTS = [postsFrame()], SCONE = [sconeFrame(false), sconeFrame(true)];
// The house front, 22 x 30, facing its callers on the right: 0 shut, 1 ajar,
// 2 open (the householder, empty handed), 3 a hand held out, 4 a wave.
function houseFrame(f, lit) {
  const g = grid(22, 30), [P, H, V] = pen(g);
  for (let y = 0; y < 5; y++) H(4 - y, 17 + y, y, y % 2 ? "a" : "X");
  for (let y = 5; y < 30; y++) { H(0, 21, y, "U"); P(21, y, "S"); }
  H(0, 21, 29, "S");
  for (const x0 of [1, 17]) { H(x0, x0 + 3, 9, "S"); for (let y = 10; y < 15; y++) H(x0, x0 + 3, y, lit ? "J" : "V"); V(x0 + 1, 10, 14, "S"); H(x0, x0 + 3, 15, "S"); }
  H(5, 16, 8, "F"); V(5, 9, 28, "F"); V(16, 9, 28, "F");
  for (let y = 9; y < 29; y++) H(6, 15, y, f ? (lit ? "J" : "K") : "D");
  if (f === 0) { H(13, 14, 19, "y"); V(10, 11, 27, "F"); }
  if (f === 1) { for (let y = 9; y < 29; y++) H(6, 12, y, "D"); P(11, 19, "y"); }
  if (f >= 2) {
    V(6, 9, 28, "D"); V(7, 9, 28, "D");
    H(9, 13, 12, "a"); H(9, 13, 13, "a"); H(10, 12, 14, "s"); P(9, 14, "a"); H(10, 12, 15, "s"); P(10, 15, "k"); P(12, 15, "k"); H(10, 12, 16, "s");
    for (let y = 17; y < 29; y++) H(y < 24 ? 9 : 10, y < 24 ? 13 : 12, y, y < 24 ? "j" : "p");
    if (f === 3) { H(14, 16, 20, "j"); P(17, 20, "s"); P(18, 20, "s"); }
    if (f === 4) { P(14, 18, "j"); P(15, 17, "j"); P(15, 16, "j"); P(15, 15, "s"); P(15, 14, "s"); }
  }
  H(5, 16, 29, "t");
  return out(g);
}
const HOUSE = [0, 1, 2, 3, 4].map((f) => houseFrame(f, false)), HOUSE_LIT = [0, 1, 2, 3, 4].map((f) => houseFrame(f, true));
// Snow two pixels deep on the roof, under the house's outline (on the ringed grid, as snowTop draws).
function roofSnow(f) {
  const g = Array.from({ length: f.length + 2 }, () => Array(f[0].length + 2).fill("."));
  for (let x = 0; x < f[0].length; x++) {
    let y = 0;
    while (y < 5 && f[y][x] === ".") y++;
    for (let d = 0; d < 2; d++) if (y + d < 5 && f[y + d][x] !== ".") g[y + d + 1][x + 1] = "n";
  }
  return g.map((r) => r.join(""));
}
const HOUSE_SNOW = [roofSnow(HOUSE[0])];

const art = (frames, o = {}) => ({ frames, pal: HG_PAL, ...o });
const flat = { ring: false };
const ART = {
  ...Object.fromEntries(GUISERS.flatMap((id) => [[id, art(guiserFrames(COSTUMES[id]))], [`${id}Snow`, art(snowOf(guiserFrames(COSTUMES[id])), flat)]])),
  kid: art(KID), kidSnow: art(snowOf(KID), flat),
  kidB: art(KID.map((f) => f.map((r) => r.replace(/s/g, "1").replace(/y/g, "j")))), kidBSnow: art(snowOf(KID), flat),
  kidC: art(KID.map((f) => f.map((r) => r.replace(/s/g, "2").replace(/y/g, "x").replace(/b/g, "a")))), kidCSnow: art(snowOf(KID), flat),
  kidD: art(KID.map((f) => f.map((r) => r.replace(/y/g, "q").replace(/b/g, "o")))), kidDSnow: art(snowOf(KID), flat),
  adult: art(ADULT), adultSnow: art(snowOf(ADULT), flat), other: art(OTHER),
  neep: art(NEEP), handlamp: art(HANDLAMP), knife: art(KNIFE), sack: art(SACK), apple: art(APPLE), sweet: art(SWEET), note: art(NOTE, flat),
  basin: art(BASIN), posts: art(POSTS), scone: art(SCONE), house: art(HOUSE), houseLit: art(HOUSE_LIT), houseSnow: art(HOUSE_SNOW, flat),
};
const sprites = lazyArt(ART);

// ---- the story
const PARTS = { lead: { days: 0 }, after: { days: 0 } }; // the day only
const SCENES = ["rise", "fill", "ready", "games", "guising", "guisingLate"]; // by cell(ctx): small hours ... evening
const FR = { jump: 4, stand: 5, turnA: 6, turnB: 7, rub: 8, blown: 9, bent: 6, dip: 7, apple: 8, out: 6, low: 7, yawn: 8 };
// What stands at a time of day, raised by what the date has seen: neep 0
// whole, 1 hollowed, 2 faced, 3 lit; apples in the basin (marked one by one as
// each lands); scones -1 (no frame yet), 0 bare, 1 whole, 2 one bitten, 3 both bitten.
function plan(ctx, st = {}) {
  const ci = cell(ctx);
  const neep = Math.max([0, 0, 1, 1, 3, 3][ci], st.carved ? 2 : 0);
  const apples = Math.max([0, 0, 3, 3, 3, 3][ci], Math.min(3, st.apples || 0));
  const scone = ci < 2 ? -1 : Math.max([0, 0, 0, 1, 2, 3][ci], st.bitten ? 1 + st.bitten : st.hung ? 1 : 0);
  return {
    scene: SCENES[ci], ci, neep, apples, scone,
    stations: ci < 2 ? ["door", "basin"] : ["door", "basin", "scones"],
    lit: ci >= 4 || ctx.family === "fog", ajar: ctx.band === "hot", cold: ctx.band === "freezing" || ctx.band === "cold",
    hurry: WILD(ctx.family), wind: windOf(ctx),
  };
}
// Which stations stand, on n cards (turn: the sequence's number): the
// doorstep alone for the turn at the door, else one card each, taking turns
// where there are fewer cards than stations. n 0: one, on the bottom edge.
// Before the morning one station holds the scene (the small hours the
// doorstep, dawn the basin), so on one card that one stands.
function standing(p, n, turn) {
  const door = p.ci >= 4, list = p.stations, m = Math.max(1, n);
  if (m >= list.length) return list;
  if (p.ci < 2) return [p.ci === 0 ? "door" : "basin"];
  if (door) return ["door", ...list.slice(1, m)];
  if (m === 1) return [list[turn % list.length]];
  return ["door", list[1 + (turn % (list.length - 1))]];
}
// The turns at the door, one a visit.
const TURNS = ["song", "jig", "juggle"];
// ---- places (pure)
const SCONE_AT = [8, 41]; // the art columns of the two strings on the frame
const BOX = { door: { w: 88, h: 60 }, basin: { w: 48, h: 24 }, scones: { w: 100, h: 56 } };
const HALF = { child: 14, adult: 14 }, GAP = 6;
// The room the figures of each station need beside it: the three guisers, or a child and a grown-up.
const DOOR_AT = { first: 22, step: 34 }; // the three guisers' places beside the doorstep
const NEED = { door: 8 + 28 + 2 * 34, basin: 4 + 2 * 28 + 10, scones: 4 + 28 };
const narrowest = (k) => BOX[k].w + NEED[k] + 12;
// The side of a box at x (w wide) on a card from l to r with more room.
const sideOf = (x, w, l, r) => (r - (x + w) >= x - l ? 1 : -1);
// The centres of n figures standing on side s of a box, the first nearest it.
const places = (x, w, s, n, o = {}) => Array.from({ length: n }, (_, i) => (s > 0 ? x + w : x) + s * ((o.first != null ? o.first : 4 + 14) + i * (o.step || 30)));
// At the basin: the dooker's centre 4 px off its box, so the bent head is over
// the water and the feet beside it, and the minder behind: [dooker, minder].
const dookAt = (x, w, s) => { const kx = places(x, w, s, 1, { first: 4 })[0]; return [kx, kx + s * (HALF.child + GAP + HALF.adult)]; };
// Under the frame: a biter 15 px inside each string, facing its scone, the
// mouth at the scone's edge: [centre, facing] per scone.
const biteAt = (x) => SCONE_AT.map((col, i) => [x + 2 * col + 2 + (i ? -15 : 15), i ? 1 : -1]);
// The knife laid on the step: in the empty corner under the turnip on the callers' side.
const knifeAt = (s, nx, nw, kw) => (s > 0 ? nx + nw - kw : nx);

// ---- the stations
const IDS = { door: "hg-door", basin: "hg-basin", scones: "hg-scones" };
function stationHtml(kind, v, s, snow, ctx) {
  const S = sprites(), h = BOX[kind].h;
  if (kind === "basin") return frameHtml(S.basin, v.apples, 0, h - S.basin.h, { attrs: "data-basin" });
  if (kind === "scones") {
    let html = frameHtml(S.posts, 0, 0, h - S.posts.h, { attrs: "data-posts" });
    if (v.scone >= 1) SCONE_AT.forEach((col, i) => {
      // the scone nearer the callers' side is bitten first
      const near = (s > 0) === (i === 1), bit = v.scone >= (near ? 2 : 3);
      // each bitten on the side its biter stands, between the strings
      html += frameHtml(S.scone, bit ? 1 : 0, 2 * col - S.scone.w / 2 + 2, h - S.posts.h + 4, { attrs: `data-scone="${bit ? "bitten" : "whole"}"`, flip: i === 1 });
    });
    return html;
  }
  // the doorstep: the turnip on the callers' side of the house
  const hx = s > 0 ? 0 : BOX.door.w - S.house.w, nx = s > 0 ? BOX.door.w - S.neep.w : 0, sp = v.lit ? S.houseLit : S.house;
  let html = frameHtml(sp, v.door, hx, h - sp.h, { attrs: "data-house", flip: s < 0 });
  if (snow) html += frameHtml(S.houseSnow, 0, hx, h - sp.h, { attrs: "data-snow", flip: s < 0 });
  if (v.neep === 3) html += steadyGlowHtml(ctx && ctx.family === "fog" ? 60 : 46, nx + 18, h - 16, { opacity: 0.55 });
  html += frameHtml(S.neep, v.neep, nx, h - S.neep.h, { attrs: "data-neep" });
  // the knife lies with its handle towards the carver
  if (v.knife) html += frameHtml(S.knife, 0, knifeAt(s, nx, S.neep.w, S.knife.w), h - S.knife.h, { attrs: "data-knife", flip: s > 0 });
  return html;
}
// The new picture of a station comes up over the old one in el, which stays
// solid under it (cross-fading the two whole would let the house show what is
// behind it for a moment). Only a whole turnip also fades out: its stalk goes.
// The redraw that follows takes both away. → Promise, once it is up.
function comeUp(run, el, html, ms, whole) {
  const o = { duration: ms, easing: "ease-in-out", fill: "forwards" };
  if (whole) for (const old of el.querySelectorAll(":scope > [data-neep]")) run.fx(old, [{ opacity: 1 }, { opacity: 0 }], o);
  const top = document.createElement("div");
  top.style.cssText = "position:absolute;inset:0";
  top.innerHTML = html;
  el.appendChild(top);
  return run.fx(top, [{ opacity: 0 }, { opacity: 1 }], o).finished;
}
const htmlOn = (k, box, data) => stationHtml(k, data, sideOf(box.x, box.w, box.card.l, box.card.r), !!box.ctx && box.ctx.family === "snow", box.ctx);
// A decoration's data to o by comeUp, in every box, then redrawn. → false
// once it or the run is gone.
async function softly(run, d, o, ms) {
  if (d.dead) return false;
  const data = { ...d.data, ...o }, whole = d.data.neep === 0 && data.neep > 0;
  const up = boxesOf(d).map((box) => comeUp(run, box.el, htmlOn(d.data.kind, box, data), ms, whole));
  await Promise.all(up).catch(() => {});
  Object.assign(d.data, o);
  if (!d.dead) DECOR.redraw(d);
  return !d.dead && !run.dead;
}
const valuesOf = (p, door) => ({ apples: p.apples, scone: p.scone, neep: p.neep, lit: p.lit, door, knife: p.ci === 2 || p.ci === 3 });
const cardsFor = (run) => upperCards(DECOR.forDecor(run.owner), narrowest("basin"), 0.85).filter((c) => c.room >= BOX.door.h);
// The cards of the standing stations: the doorstep keeps the widest it needs.
function cardsOf(run, kinds) {
  const hg = run.hg, all = cardsFor(run), taken = new Set(), got = {};
  for (const k of kinds) {
    const fits = (c) => c.width >= narrowest(k) && !taken.has(c.el);
    const had = all.find((c) => c.el === hg.at[k] && fits(c));
    const c = had || blankFirst(all.filter(fits), { w: BOX[k].w, up: BOX[k].h - 2 })[0];
    if (c) { got[k] = c; taken.add(c.el); hg.at[k] = c.el; }
  }
  return got;
}
function putUp(run, k, card, v) {
  const hg = run.hg;
  let d = hg.d[k];
  if (d && !d.dead && d.data.el === card.el) {
    // a new hour may hollow or light the turnip or tie the scones on: softly
    if (["neep", "apples", "scone"].some((key) => d.data[key] !== v[key])) softly(run, d, v, 600);
    else { Object.assign(d.data, v); DECOR.redraw(d); }
    return d;
  }
  if (d && !d.dead) DECOR.retire(d);
  d = run.decorate({
    id: IDS[k], zone: "top-left", w: BOX[k].w, h: BOX[k].h, inset: 6, sink: 2,
    // on a card with room for the figures on either side the core may slide it; on a narrower one it keeps its end
    slide: card.width >= BOX[k].w + 2 * NEED[k] + 12,
    data: { el: card.el, kind: k, ...v },
    pick: (cards, dd) => cards.filter((c) => c.el === dd.data.el),
    draw: (box) => { box.el.innerHTML = htmlOn(k, box, box.data); },
    grow: (box) => fadeIn(box, 600),
  });
  return (hg.d[k] = d);
}
// A station's handle for a scene: where it is, the side its figures stand on,
// the leg they walk, set(data) to change what it shows at once (a thing a hand,
// a door or a landing apple moves) and fade(key, value, ms) for the rest.
function handleOn(run, k, d) {
  const box = d && firstBox(d);
  if (!box) return null;
  const c = box.card, s = sideOf(box.x, box.w, c.l, c.r), y = c.top - (c.cap ? 2 : 0);
  return {
    k, x: box.x, w: box.w, s, y, l: c.l, r: c.r, leg: { c, x0: c.l + 14, x1: c.r - 14, y },
    set: (o) => { if (!d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } },
    fade: (key, value, ms) => softly(run, d, { [key]: value }, ms),
  };
}
// The same on the screen's bottom edge (no card wide enough).
function onStage(run, k, v, ctx) {
  const w = BOX[k].w, h = BOX[k].h, x = Math.round(Math.max(4, innerWidth / 2 - (w + NEED[k]) / 2)), y = innerHeight - 2;
  const el = document.createElement("div");
  el.dataset.sfStage = IDS[k];
  el.style.cssText = `position:absolute;left:${x}px;top:${y - h + 2}px;width:${w}px;height:${h}px`;
  const data = { ...v };
  const draw = () => { el.innerHTML = stationHtml(k, data, 1, ctx.family === "snow", ctx); };
  draw();
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500 });
  const fade = async (key, value, ms) => {
    await comeUp(run, el, stationHtml(k, { ...data, [key]: value }, 1, ctx.family === "snow", ctx), ms).catch(() => {});
    data[key] = value;
    draw();
    return !run.dead;
  };
  return { k, x, w, s: 1, y, l: 0, r: innerWidth, leg: { c: null, x0: 0, x1: innerWidth, y }, el, set: (o) => { Object.assign(data, o); draw(); }, fade };
}

// ---- the figures
const UMB = { sheet: [8, -16], coat: [8, -16], blanket: [8, -16], adult: [6, -16], other: [6, -16], kid: [6, -16], kidB: [6, -16], kidC: [6, -16], kidD: [6, -16] };
// glow: only for the one who carries a light (the hand lamp)
function figure(X, kind, name, look, glow = 0) {
  const { C, S, run } = X;
  return C.actor(S[kind], name, {
    dress: (el) => LOOKS.dress(run, el, look, {
      umbrella: UMB[kind], strips: { snow: S[kind === "other" ? "adultSnow" : `${kind}Snow`] }, glow,
      mouth: [6, kind === "adult" || kind === "other" ? 11 : 10],
    }),
  });
}
// A figure comes into view where it stands, facing d, and leaves the same way.
async function comeIn(C, a, x, y, d) {
  C.place(a, x, y, d);
  C.pose(a, FR.stand, d);
  return $(C.move(a.el, [{ ...C.at(a, x, y), opacity: 0 }, { ...C.at(a, x, y), opacity: 1 }], 500));
}
const vanish = (C, a) => $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], 500));
const mark = (X, k, v) => diaryMark(X.D, k, v);

// The knife: taken up from the step by the handle, held for both strokes of a
// cut (the hand of frame out, then low), and laid on the step again after it.
const GRIP = { [FR.out]: [24, 16], [FR.low]: [24, 22] }; // the knife's outline on the body's, the handle at the hand
async function cut(X, W, a) {
  const { C, run } = X;
  C.pose(a, FR.low, a.d);
  await $(C.wait(300));
  W.set({ knife: false });
  const k = run.wear(a.el, X.S.knife, ...GRIP[FR.low], "knife");
  const hold = (f) => { C.pose(a, f, a.d); k.style.left = `${GRIP[f][0]}px`; k.style.top = `${GRIP[f][1]}px`; };
  hold(FR.out);
  await $(C.wait(350));
  hold(FR.low);
  const nx = W.x + (W.s > 0 ? W.w - 18 : 18);
  puff(run, nx, W.y - 26, { n: 3, spread: 8, colour: "#e8d8aa", ms: 500 });
  await $(C.wait(550));
  propDrop(a, "knife");
  W.set({ knife: true });
  C.pose(a, FR.stand, a.d);
  await $(C.wait(300));
}
// Small hours: a grown-up alone with a sack of apples looks over the turnip and yawns.
async function wake(X, W) {
  const { C, run } = X, a = figure(X, "adult", "grownup", X.look), x = places(W.x, W.w, W.s, 1)[0];
  run.wear(a.el, X.S.sack, 18, 22, "sack");
  await comeIn(C, a, x, W.y, -W.s);
  await $(C.wait(1500));
  nod(run, a);
  await $(C.wait(1500));
  C.pose(a, FR.yawn, -W.s);
  await $(C.wait(1800));
  C.pose(a, FR.stand, -W.s);
  await $(C.wait(1500));
  await vanish(C, a);
}
// Dawn: the apples go in one by one.
async function fill(X, W) {
  const { C, run, S } = X, a = figure(X, "adult", "grownup", X.inLook), x = places(W.x, W.w, W.s, 1)[0];
  run.wear(a.el, S.sack, 18, 22, "sack");
  await comeIn(C, a, x, W.y, -W.s);
  for (let n = X.P.apples; n < 3; n++) {
    C.pose(a, FR.out, -W.s);
    await $(C.wait(400));
    if (!(await C.toss(S.apple, n % 2, onActor(a, [24, 22]), { x: W.x + 12 + n * 12, y: W.y - 8 }, 18, 600, { attrs: "data-toss" }))) throw STOP;
    W.set({ apples: n + 1 });
    mark(X, "apples", n + 1);
    C.pose(a, FR.stand, -W.s);
    await $(C.wait(500));
  }
  C.pose(a, FR.yawn, -W.s);
  await $(C.wait(1500));
  C.pose(a, FR.stand, -W.s);
  await $(C.wait(2000));
  await vanish(C, a);
}
// Morning and afternoon at the step: the grown-up with the knife, the child watching.
async function carve(X, W) {
  const { C, S } = X, a = figure(X, "adult", "carver", X.look), k = figure(X, "kidC", "watcher", X.look);
  const [ax] = places(W.x, W.w, W.s, 1), kx = ax + W.s * (HALF.adult + 10 + HALF.child);
  await comeIn(C, a, ax, W.y, -W.s);
  await comeIn(C, k, kx, W.y, -W.s);
  for (let i = 0; i < 3; i++) await cut(X, W, a);
  if (X.P.ci === 3 && X.P.neep < 2) { mark(X, "carved"); await $(W.fade("neep", 2, 600)); }
  nod(X.run, k);
  await $(C.wait(2200));
  await Promise.all([vanish(C, a), vanish(C, k)]);
}
// Morning at the frame: a grown-up ties the two scones on.
async function hang(X, W) {
  const { C } = X, a = figure(X, "other", "tier", X.inLook), x = places(W.x, W.w, W.s, 1)[0];
  await comeIn(C, a, x, W.y, -W.s);
  C.pose(a, FR.out, -W.s);
  await $(C.wait(1800));
  if (X.P.scone < 1) { mark(X, "hung"); await $(W.fade("scone", 1, 600)); }
  await $(C.wait(1200));
  C.pose(a, FR.stand, -W.s);
  await $(C.wait(2500));
  await vanish(C, a);
}
// The basin: a child bends, the head dips in for a moment and comes up with an apple; a grown-up watches.
async function dook(X, W) {
  const { C } = X, k = figure(X, "kidD", "dooker", X.inLook), a = figure(X, "other", "minder", X.inLook);
  const [kx, ax] = dookAt(W.x, W.w, W.s);
  await comeIn(C, a, ax, W.y, -W.s);
  await comeIn(C, k, kx, W.y, -W.s);
  await $(C.wait(800));
  for (let i = 0; i < 2; i++) {
    C.pose(k, FR.bent, -W.s);
    await $(C.wait(900));
    C.pose(k, FR.dip, -W.s);
    await $(C.wait(800));
    C.pose(k, i ? FR.apple : FR.stand, -W.s);
    await $(C.wait(1100));
  }
  nod(X.run, a);
  await $(C.wait(1800));
  await Promise.all([vanish(C, a), vanish(C, k)]);
}
// The scones: two children under them, hands behind their backs, jump and bite.
async function bite(X, W) {
  // each stands on the inner side of its scone, the mouth at its edge, facing it
  const { C } = X, at = biteAt(W.x);
  const order = W.s > 0 ? [1, 0] : [0, 1];
  const kids = order.map((i, n) => ({ a: figure(X, n ? "kidB" : "kid", n ? "biter2" : "biter", X.inLook), x: at[i][0], d: at[i][1] }));
  for (const q of kids) await comeIn(C, q.a, q.x, W.y, q.d);
  for (let n = 0; n < kids.length; n++) {
    const q = kids[n];
    for (let i = 0; i < 2; i++) {
      await $(C.jump(q.a, q.x, W.y, 8, FR.jump, 500));
      C.pose(q.a, FR.stand, q.d);
      await $(C.wait(300));
    }
    const had = Math.max(0, (X.D.st.bitten || 0));
    if (had < n + 1) mark(X, "bitten", n + 1);
    W.set({ scone: Math.max(X.P.scone, 2 + n) });
    await $(C.wait(700));
  }
  await $(C.wait(1500));
  await Promise.all(kids.map((q) => vanish(C, q.a)));
}

// ---- the turn at the door
const CAST = [{ name: "sheet" }, { name: "coat" }, { name: "blanket" }]; // data-sf-actor, and each one's costume
// A note rising from over a singer's head.
function note(X, a) {
  const at = actorAt(a.el), sp = X.S.note, up = Math.max(4, Math.min(20, at ? at.top - 2 - sp.h - KEEP.y - 2 : 20));
  rise(X.run, a.el, sp, a.w / 2, -2, { cls: "sf-note", up, ms: 1500, dx: (Math.random() - 0.5) * 8 });
}
async function perform(X, G, d, turn, rest = FR.stand) {
  const { C, S } = X, beats = 12;
  for (let k = 0; k < beats; k++) {
    G.forEach((a) => C.pose(a, k % 2 ? rest : FR.turnA, d));
    if (turn === "song" && k % 2 === 0) note(X, G[(k / 2) % G.length]);
    if (turn === "jig") G.forEach((a, i) => { C.pose(a, (k + i) % 2 ? FR.turnB : FR.turnA, d); bob(X.run, a, [0, -5, 0], 420); });
    if (turn === "juggle") {
      const a = G[1];
      C.pose(a, FR.turnA, d);
      if (k % 2 === 0) for (const j of [0, 1]) {
        const from = onActor(a, [j ? 16 : 26, 12]), to = onActor(a, [j ? 26 : 16, 12]);
        C.toss(S.apple, j, from, to, 14 + 8 * j, 850, { attrs: "data-juggle" });
      }
    }
    await $(C.wait(480));
  }
  G.forEach((a) => C.pose(a, rest, d));
}
// What is caught stays at the child's hand, where it landed, and then fades.
const GIFT_AT = [22, 24]; // the gift's bottom centre on the child
function take(run, a, sp, f) {
  const el = wearFrame(a.el, sp, GIFT_AT[0] - sp.w / 2, GIFT_AT[1] - sp.h, "gift", f), gone = () => el.remove();
  run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { delay: 500, duration: 400, fill: "forwards" }).finished.then(gone, gone);
}
async function guising(X, W) {
  const { C, S, run, P, D } = X, s = W.s, d = -s;
  const G = CAST.map(({ name }, i) => figure(X, name, name, X.look, i ? 0 : 60));
  run.wear(G[0].el, S.handlamp, 20, 20, "lamp");
  const xs = places(W.x, W.w, s, 3, DOOR_AT);
  const first = !run.hg.visited;
  run.hg.visited = true;
  if (first) await Promise.all(G.map((a, i) => comeIn(C, a, xs[i], W.y, d)));
  else {
    // one after another, from the end of the card (or the screen's edge) on their own side
    const end = W.leg.c ? (s > 0 ? W.r - 14 : W.l + 14) : (s > 0 ? innerWidth + 20 : -20);
    await Promise.all(G.map(async (a, i) => {
      if (!(await C.wait(i * 900))) return false;
      const x0 = s > 0 ? Math.max(end, xs[i]) : Math.min(end, xs[i]);
      if (W.leg.c) { if (!(await C.drop(a, W.leg, x0, d))) return false; } else { C.place(a, x0, W.y, d); a.el.style.opacity = ""; }
      return C.walk(a, W.leg, xs[i]);
    })).then((r) => { if (r.includes(false)) throw STOP; });
  }
  // in wind the hems stay blown through the wait and the turn
  const rest = P.wind >= 2 ? FR.blown : FR.stand;
  G.forEach((a) => C.pose(a, rest, d));
  const set = (f) => W.set({ door: f });
  const turn = TURNS[(D.st.turn || 0) % TURNS.length];
  const gifts = [[S.sweet, 0], [S.sweet, 1], [S.sweet, 2]];
  let given = 0;
  if (!(await doorStop(C, set, {
    at: { ajar: 300, open: 900 },
    hold: async () => {
      await $(C.wait(1300));
      if (P.cold) await $(C.hold(G.map((a) => [a, FR.rub, d]), 900));
      await perform(X, G, d, turn, rest);
      mark(X, "turn", (X.D.st.turn || 0) + 1);
      return true;
    },
    gifts: 3, gap: 150,
    give: async () => {
      const i = given++, hx = W.x + (s > 0 ? 40 : W.w - 40), [sp, f] = gifts[i];
      if (!(await C.toss(sp, f, { x: hx, y: W.y - 18 }, onActor(G[i], GIFT_AT), 28, 600, { attrs: "data-gift" }))) return false;
      take(run, G[i], sp, f);
      return true;
    },
    after: async () => { G.forEach((a) => C.pose(a, FR.turnA, d)); await $(C.wait(900)); return true; },
    close: 800, rest: P.ajar ? 1 : 0,
  }))) throw STOP;
  // the last in line leaves first, back the way they came
  await Promise.all(G.map(async (a, i) => {
    if (!(await C.wait((G.length - 1 - i) * 800))) return false;
    const out_ = W.leg.c ? (s > 0 ? W.r - 14 : W.l + 14) : (s > 0 ? innerWidth + 30 : -30);
    const x1 = s > 0 ? Math.max(out_, a.x) : Math.min(out_, a.x);
    if (!(await C.walk(a, W.leg, x1))) return false;
    if (!W.leg.c) return true;
    return (s > 0 ? C.vw - out_ : out_) <= 80 ? C.exit(a, s) : routeStepOut({ C, L: W.leg }, a, s, 0);
  }));
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), hg = run.hg || (run.hg = { d: {}, at: {}, turn: 0, visited: false });
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "hgDate", {}), P = plan(ctx, D.st), turn = hg.turn++;
  const roomy = cardsFor(run).filter((c) => c.width >= narrowest("door"));
  const n = roomy.length ? Math.min(3, cardsFor(run).length) : 0;
  const kinds = standing(P, n, turn), got = n ? cardsOf(run, kinds) : {};
  const door = P.ajar && P.ci >= 4 ? 1 : 0, v = valuesOf(P, door);
  for (const [k, d] of Object.entries(hg.d)) if (!got[k] && d && !d.dead) { DECOR.retire(d); hg.d[k] = null; }
  const W = {};
  for (const k of Object.keys(got)) W[k] = handleOn(run, k, putUp(run, k, got[k], v));
  let stage = null;
  if (!Object.values(W).some(Boolean)) { stage = onStage(run, kinds[0], v, ctx); W[kinds[0]] = stage; }
  const list = Object.values(W).filter(Boolean);
  // the games on the screen's bottom edge are out of doors (docs/DECISIONS.md, "Indoors")
  const look = LOOKS.of(ctx), inLook = stage ? look : LOOKS.of(ctx, { indoor: true });
  try {
    await castPass(run, { legs: stage ? null : list.map((w) => w.leg), speed: P.hurry ? 87 : 58, cycle: P.hurry ? 320 : 480, stand: FR.stand }, async (C) => {
      const X = { run, ctx, S, C, P, D, look, inLook };
      const jobs = [];
      // the small hours at the doorstep, dawn at the basin only (standing() puts each up)
      if (P.ci === 0) { if (W.door) jobs.push(wake(X, W.door)); }
      else if (P.ci === 1) { if (W.basin) jobs.push(fill(X, W.basin)); }
      else if (P.ci >= 4) { if (W.door) jobs.push(guising(X, W.door)); }
      else {
        if (W.door) jobs.push(carve(X, W.door));
        if (W.scones) jobs.push(P.ci === 2 ? hang(X, W.scones) : bite(X, W.scones));
        if (W.basin && P.ci === 3) jobs.push(dook(X, W.basin));
        else if (W.basin && !jobs.length) jobs.push(fill(X, W.basin));
      }
      await Promise.all(jobs);
    });
  } finally {
    if (stage) {
      const el = stage.el, gone = () => el.remove(), a = run.dead ? null : run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
      if (a && a.finished) a.finished.then(gone, gone); else gone();
    }
  }
  await run.sleep(900);
}

defineSeason({
  id: "halloween-gb",
  name: "Halloween (United Kingdom)",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.fixed(10, 31),
  region: "Scotland",
  parts: PARTS,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "the guiser in the sheet", select: '[data-sf-actor="sheet"]' },
    decor: { name: "the doorstep", id: "hg-door", min: 1 },
  },
  internals: { ART, HG_PAL, sprites, PARTS, SCENES, TURNS, FR, BOX, NEED, DOOR_AT, GUISERS, narrowest, sideOf, places, standing, plan, dookAt, biteAt, knifeAt, roofSnow, SCONE_AT, HALF, GRIP, HOUSE },
});
} // end of the show's own code
}

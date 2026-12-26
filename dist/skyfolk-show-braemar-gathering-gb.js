// Skyfolk 0.3.4, show file "braemar-gathering-gb": built from src/seasons/braemar-gathering-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "braemar-gathering-gb";
export const helpers = ["diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankFirst, breath, byTop, castPass, cell, defineSeason, diaryMark, diaryOf, fadeOut, firstBox, frameHtml, hl, lazyArt, line, out, propLeg, propLive, propSet, puff, px, settleIn, shadesOn, sharedArt, snowTop, stamp, sweat } = K;
{ // the show's own code
// braemar-gathering-gb: Braemar Gathering, the first Saturday of September in Scotland (no lead-up or afterglow; in the morning a pipe band marches over a card, in the afternoon an athlete tosses the caber, a dancer dances to a piper and runners set off up the hill)
//
// Morning and afternoon only. A grey stone house and the hill behind the
// village stand on the cards, each with an onlooker. Figures play on a card
// of their own where the dashboard has one, else beside the piece, else along
// the bottom of the screen. The afternoon opens with the caber until it has
// been seen to land, then dance, caber, race, caber in turn.
// Weather: onlookers in waterproofs under umbrellas in the wet, shirt sleeves
// in the sun and warmth, coats otherwise; snow on heads, roof and hill; the
// runners climb more slowly in snow; a faster step in storms; breath in the
// freezing band; shades and sweat in the heat. Nothing stops the day.

// ---- art
const BR_PAL = {
  ...PAL,
  T: "#a9793f", U: "#6e4a28", C: "#e8cf9a", // the trunk, its bark, the cut ends
  p: "#5d6b78", q: "#6d7a55", h: "#b89a5a", L: "#93a3ae", // the show's own checks
  W: "#ece7da", K: "#46506a", S: "#c4bda9", // shirt, jacket, socks
  G: "#9a9ca0", H: "#76797f", F: "#525c68", // stone and slate
  M: "#849458", E: "#9a6f94", P: "#dcc99c", Z: "#d6d6d0", // grass, heather, path, cairn
  J: "#a9c6e4", V: "#3f8690", X: "#8a6248", // shirt sleeves, waterproof, coat
  A: "#b0584a", I: "#4f7f9c", N: "#6f8f4f", // vests
};
const A = (frames, o = {}) => ({ frames, pal: BR_PAL, ...o });
const strip = (frames) => A(frames, { ring: false });

// A grown person, 12 × 20, facing right: head, shirt, kilt, knees, socks,
// shoes. The kilt is the same in every frame.
const HEAD = ["....aaaa....", "...aaaaaa...", "...aasssk...", "...aassss...", "....ssss...."];
const TOP = ["...WWWWWW...", "..WWWWWWWW..", "..WWWWWWWW..", "..sWWWWWWs..", "..s.WWWW.s..", "..s.WWWW.s.."];
const KILT = ["...pqhpqp...", "..hhhhhhhh..", "..pqhpqhpq..", "..qphqphqp.."];
const LEG_A = ["..ss....ss..", "..ss....ss..", ".SS......SS.", ".SS......SS.", ".kk......kkk"];
const LEG_B = ["...ss..ss...", "...ss..ss...", "...SS..SS...", "...SS..SS...", "...kk..kkk.."];
const LEG_C = ["..ss...ss...", "..ss....ss..", "..SS.....SS.", ".SS......SS.", ".kk......kk."];
const LEG_J = ["..ss....ss..", ".SS......SS.", ".kk......kk.", "............", "............"];
const person = (top, legs) => [...HEAD, ...top, ...KILT, ...legs];
// walk 0–3, jump 4, 5 as standing, 6 standing
const walker = (top = TOP) => [LEG_A, LEG_B, LEG_C, LEG_B, LEG_J, LEG_B, LEG_B].map((l) => person(top, l));
const jacket = (rows) => rows.map((r) => r.replace(/W/g, "K"));

// A piper (16 × 22): the bag under the arm, three drones fanned over the
// shoulder, the chanter.
function piperRows(body) {
  const g = stamp(blank(16, 22), body, 3, 2).map((r) => [...r]);
  line(g, 6, 11, 0, 4, "k"); line(g, 6, 10, 1, 1, "k"); line(g, 7, 9, 4, 0, "k");
  for (const [x, y] of [[0, 4], [1, 1], [4, 0]]) { px(g, x, y, "C"); px(g, x, y + 1, "C"); }
  for (let y = 10; y <= 13; y++) hl(g, 6, y === 10 || y === 13 ? 10 : 11, y, y % 2 ? "p" : "q");
  line(g, 12, 6, 13, 15, "k"); px(g, 12, 12, "s"); px(g, 13, 14, "s");
  return out(g);
}
// A drummer (15 × 20): the round drum at the hip, two sticks.
function drummerRows(body, beat) {
  const g = stamp(blank(15, 20), body, 0, 0).map((r) => [...r]);
  const drum = ["..kkkk..", ".knnnnk.", "knnnnnnk", "knnnnnnk", "knnnnnnk", ".knnnnk.", "..kkkk.."];
  drum.forEach((r, y) => [...r].forEach((c, x) => { if (c !== ".") px(g, 6 + x, 9 + y, c); }));
  line(g, 10, 8, 14, beat ? 6 : 10, "U"); px(g, 10, 8, "s");
  return out(g);
}

// The athlete (20 × 36): frames 0–3 walk, 4 jump, 5 the heave (arms up),
// 6 stand, 7 bent to the ground. The same figure twice: with the caber held
// upright against the shoulder, both hands cupped under its end, and without.
const BIG_TOP = ["..WWWWWWWW..", ".WWWWWWWWWW.", ".WWWWWWWWWW.", ".ssWWWWWWss.", ".ss.WWWW.ss.", ".ss.WWWW.ss."];
const HOLD_TOP = ["..WWWWWWWW..", ".WWWWWWWWWW.", ".WWWWWWWWWW.", ".WWWWWWWWWW.", "..WWWWssssss", "...WWWWWWsss"];
const UP_TOP = ["s.WWWWWWWW.s", "ssWWWWWWWWss", ".sWWWWWWWWs.", "...WWWWWW...", "....WWWW....", "....WWWW...."];
const inBox = (rows, dy = 0) => stamp(blank(20, 36), rows, 3, 16 + dy);
const CABER_TRUNK = ["CCC", "CUC", ...Array.from({ length: 24 }, (_, i) => (i % 6 === 2 ? "TUT" : i % 9 === 5 ? "UTT" : "TTU")), "CUC", "CCC"];
function holdRows(legs) {
  const g = inBox(person(HOLD_TOP, legs));
  const c = stamp(g, CABER_TRUNK, 13, 0).map((r) => [...r]);
  hl(c, 12, 16, 28, "s"); px(c, 12, 27, "s"); px(c, 16, 27, "s");
  return out(c);
}
const bent = () => inBox([...HEAD, ...BIG_TOP.slice(0, 4), ...KILT, ...LEG_B].slice(0, 18), 2);
const empty = () => [LEG_A, LEG_B, LEG_C, LEG_B].map((l) => inBox(person(BIG_TOP, l))).concat([
  inBox(person(BIG_TOP, LEG_J)), inBox(person(UP_TOP, LEG_A)), inBox(person(BIG_TOP, LEG_B)), bent()]);
const holding = () => [LEG_A, LEG_B, LEG_C, LEG_B, LEG_J, LEG_B, LEG_B, LEG_B].map(holdRows);

// The caber on its own (30 × 30), turned in steps of 22.5°: frame 0 upright,
// 4 flat; it looks the same after half a turn.
function caberRows(k) {
  const g = blank(30, 30).map((r) => [...r]), a = (k * Math.PI) / 8;
  const ux = Math.sin(a), uy = -Math.cos(a), cx = 14.5, cy = 14.5;
  for (let y = 0; y < 30; y++) for (let x = 0; x < 30; x++) {
    const along = (x - cx) * ux + (y - cy) * uy, across = (x - cx) * -uy + (y - cy) * ux;
    if (Math.abs(along) > 14 || Math.abs(across) > 1.6) continue;
    px(g, x, y, Math.abs(along) > 12 ? "C" : across > 0.5 || Math.round(along) % 7 === 0 ? "U" : "T");
  }
  return out(g);
}

// The dancer (13 × 23): 0 hands on hips, 1 one arm curved high and a foot at
// the other knee, up on the toe, 2 both arms high, the foot pointed out,
// 3 a hop, 4 a jump, 5 the other arm high, 6 standing, 7 a bow of the head.
const D_HEAD = ["....aaaa....", "...aaaaaa...", "...aasssk...", "...aassss...", "....ssss...."];
const D_TORSO = ["...WWWWWW...", "..WWWWWWWW..", "...WWWWWW...", "...WWWWWW...", "....WWWW....", "....WWWW...."];
const D_KILT = ["...LqhLqL...", "..hhhhhhhh..", "..LqhLqhLq..", "..qLhqLhqL.."];
const D_DOWN = ["...ss..ss...", "...ss..ss...", "...SS..SS...", "...SS..SS...", "...kk..kkk.."];
const D_TOE = ["...ssssss...", "...ss.SSk...", "...SS.......", "...SS.......", "....k......."];
const D_OUT = ["...ss..ss...", "...ss...ss..", "...SS....SS.", "...SS.....SS", "....k.....kk"];
// one arm on its side of the body (right: the side she faces), at the hip or
// curved high over the head
function arm(g, right, high) {
  const x = (v) => (right ? v : 11 - v);
  if (high) { line(g, x(9), 8, x(11), 5, "W"); line(g, x(11), 5, x(10), 1, "s"); px(g, x(9), 0, "s"); px(g, x(8), 0, "s"); }
  else { line(g, x(9), 8, x(11), 10, "W"); line(g, x(11), 10, x(8), 12, "s"); }
}
function dancer(right, left, legs, lift = 0, dip = 0) {
  const g = blank(12, 22).map((r) => [...r]);
  const put = (rows, y) => rows.forEach((r, j) => [...r].forEach((c, i) => { if (c !== ".") px(g, i, y + j, c); }));
  put(D_HEAD, 2 + dip);
  put(D_TORSO, 7);
  put(D_KILT, 13);
  put(legs, 17);
  arm(g, true, right);
  arm(g, false, left);
  return stamp(blank(13, 23), out(g), 0, 1 - lift);
}
const DANCER = [dancer(false, false, D_DOWN), dancer(true, false, D_TOE), dancer(true, true, D_OUT), dancer(true, true, D_TOE, 1),
  dancer(false, false, D_TOE, 1), dancer(false, true, D_TOE), dancer(false, false, D_DOWN), dancer(false, false, D_DOWN, 0, 1)];

// A runner (11 × 16), leaning forward: walk 0–3, jump 4, 5 and 6 standing;
// R its vest.
const R_TOP = [".....aaaa..", "....aaaaa..", "....aasssk.", ".....ssss..", "....RRRR...", "...RRRRRss.", "..sRRRRR...", ".s..RRRR...", "....pppp...", "...pppppp.."];
const R_LEGS = [
  ["..ss...ss..", ".ss.....ss.", "ss......ss.", "ss......s..", "s.......s..", "kk......kk."],
  ["...ss.ss...", "...ss.ss...", "....ss.....", "...ss.ss...", "...s...s...", "..kk...kk.."],
];
const runner = (vest) => [0, 1, 0, 1, 0, 1, 1].map((l) => [...R_TOP, ...R_LEGS[l]].map((r) => r.replace(/R/g, vest)));
const TINY = [[".s.", "AAA", ".p.", "s.s", "k.k"], [".s.", "AAA", ".p.", ".s.", ".k."]];
const tiny = (vest) => TINY.map((f) => f.map((r) => r.replace(/A/g, vest)));

// An onlooker (10 × 18): shirt sleeves, a waterproof with its hood up, a coat.
const LOOKER_HEAD = ["..aaaaa...", "..aasssk..", "..aassss..", "...ssss..."];
const LOOKER_HOOD = [".VVVVVV...", ".VVsssk...", ".VVssss...", ".VVVsss..."];
const looker = (c, head, arm) => [...head, `..${c}${c}${c}${c}${c}...`, `.${c.repeat(7)}..`, `.${c.repeat(7)}..`, `.${arm}${c.repeat(5)}${arm}..`, `.${arm}${c.repeat(5)}${arm}..`, `..${c.repeat(5)}...`,
  "..KKKKK...", "..KKKKK...", "..KK.KK...", "..KK.KK...", "..KK.KK...", "..KK.KK...", "..KK.KK...", "..kk.kkk.."];
const LOOKERS = [looker("J", LOOKER_HEAD, "s"), looker("V", LOOKER_HOOD, "V"), looker("X", LOOKER_HEAD, "X")];

// The grey stone house (28 × 25): 0 dry, 1 snow on the slates.
function houseRows(snow) {
  const g = blank(28, 25).map((r) => [...r]);
  for (let y = 1; y <= 9; y++) { const x0 = Math.max(0, 13 - Math.round(y * 1.5)), x1 = Math.min(27, 14 + Math.round(y * 1.5)); hl(g, x0, x1, y, "F"); hl(g, x0, x0 + 1, y, snow ? "n" : "H"); hl(g, x1 - 1, x1, y, snow ? "n" : "H"); }
  if (snow) for (let y = 1; y <= 3; y++) hl(g, 13 - Math.round(y * 1.5), 14 + Math.round(y * 1.5), y, "n");
  for (let y = 10; y <= 24; y++) for (let x = 2; x <= 25; x++) px(g, x, y, y % 4 === 1 || (x + (Math.floor((y - 2) / 4) % 2) * 3) % 6 === 0 ? "H" : "G");
  for (const x0 of [5, 19]) for (let y = 13; y <= 17; y++) hl(g, x0, x0 + 3, y, y === 15 ? "n" : "g");
  for (let y = 16; y <= 24; y++) hl(g, 11, 16, y, "a");
  px(g, 15, 20, "h");
  return out(g);
}
// The hill (42 × 26): grass, heather above, a zigzag path to a pale cairn;
// 0 dry, 1 snow, 2 wet (a darker path).
const hillTop = (x) => Math.round(26 - (22 - (((x - 24) / (x < 24 ? 24 : 18)) ** 2) * 21));
const HILL_PATH = [[40, 24], [28, 19], [35, 14], [26, 9], [24, 4]];
function hillRows(f) {
  const g = blank(42, 26).map((r) => [...r]);
  for (let x = 0; x < 42; x++) for (let y = hillTop(x); y < 26; y++) px(g, x, y, f === 1 && y < hillTop(x) + 4 ? "n" : y < 15 + ((x * 3) % 4) ? "E" : "M");
  for (let i = 1; i < HILL_PATH.length; i++) line(g, ...HILL_PATH[i - 1], ...HILL_PATH[i], f === 2 ? "U" : "P");
  for (const [y, x0, x1] of [[1, 24, 24], [2, 23, 25], [3, 22, 26]]) hl(g, x0, x1, y, "Z");
  return out(g);
}

const PIPER = walker(jacket(TOP)).map(piperRows);
const DRUMMER = walker(jacket(TOP)).map((f, i) => drummerRows(f, i % 2));
const RUNNERS = { runnerA: runner("A"), runnerI: runner("I"), runnerN: runner("N") };
const EMPTY = empty();
const ART = {
  hold: A(holding()), empty: A(EMPTY), athleteSnow: strip(snowTop(EMPTY, { rel: true })),
  caber: A(Array.from({ length: 8 }, (_, k) => caberRows(k))),
  piper: A(PIPER), piperSnow: strip(snowTop(walker().map((f) => stamp(blank(16, 22), f, 3, 2)), { rel: true })),
  drummer: A(DRUMMER), drummerSnow: strip(snowTop(walker().map((f) => stamp(blank(15, 20), f, 0, 0)), { rel: true })),
  dancer: A(DANCER), dancerSnow: strip(snowTop(DANCER, { rel: true })),
  ...Object.fromEntries(Object.entries(RUNNERS).flatMap(([k, f]) => [[k, A(f)], [`${k}Snow`, strip(snowTop(f, { rel: true }))]])),
  tinyA: A(TINY), tinyI: A(tiny("I")), tinyN: A(tiny("N")),
  looker: A(LOOKERS), lookerSnow: strip(snowTop(LOOKERS, { rel: true })),
  lookerShades: strip(shadesOn(LOOKERS, () => [1, 4, 8])),
  house: A([houseRows(false), houseRows(true)]), hill: A([hillRows(0), hillRows(1), hillRows(2)]),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
// The scene is what the about text describes; the act is what one sequence plays.
const SCENES = Object.freeze(["march", "games"]);
const AFTER = ["dance", "toss", "race", "toss"];
// The room over a card (px) a scene's figures need, and the stretch of card.
const ROOM = { march: 64, toss: 92, dance: 64, race: 64 };
const NEED = { march: 180, toss: 210, dance: 110, race: 150 };
// The stretch of the bottom edge a scene plays on, at most (px).
const EDGE = 380;
const WET = ["rain", "storm", "exceptional"];
// The onlookers' clothes: 0 shirt sleeves, 1 a waterproof, 2 a coat.
const outfit = (ctx) => (WET.includes(ctx.family) ? 1 : ctx.family === "snow" || ctx.band === "cold" || ctx.band === "freezing" ? 2
  : ctx.family === "clear" || ctx.band === "warm" || ctx.band === "hot" ? 0 : 2);
// One sequence's plan from the cell and what the date has seen (st.tossed:
// the caber seen to land); k: the afternoon sequences since then.
function plan(ctx, st, k = 0) {
  const morning = cell(ctx) <= 2;
  const act = morning ? "march" : st && st.tossed ? AFTER[(k | 0) % AFTER.length] : "toss";
  const look = LOOKS.of(ctx);
  return {
    scene: morning ? "march" : "games", act, room: ROOM[act], need: NEED[act],
    pieces: ["house", "hill"], alone: morning ? "house" : "hill",
    outfit: outfit(ctx), umbrella: look.acc === "umbrella", shades: look.acc === "shades", snow: ctx.family === "snow",
    house: ctx.family === "snow" ? 1 : 0, hill: ctx.family === "snow" ? 1 : WET.includes(ctx.family) ? 2 : 0,
    pace: look.hurry ? LOOKS.HURRY : 1, climb: ctx.family === "snow" ? 0.6 : 1, fog: ctx.family === "fog", breath: look.breath, glow: look.glow,
  };
}
const sceneOf = (ctx, st, k) => plan(ctx, st, k).scene;
// The side an act comes in from: each act takes turns on its own (n: the
// date's count per act), so the toss goes both ways in an afternoon. → 1 or -1
const sideOf = (n, act) => ((n[act] = (n[act] || 0) + 1) % 2 ? 1 : -1);
// The longest stretch of the card [l, r] beside the box [x0, x1], gap px
// clear of it. → [a, b]
function beside(l, r, x0, x1, gap = 8) {
  const left = [l + 4, Math.min(r - 4, x0 - gap)], right = [Math.max(l + 4, x1 + gap), r - 4];
  return left[1] - left[0] >= right[1] - right[0] ? left : right;
}

// ---- the pieces
const PIECES = {
  house: { id: "br-house", zone: "top-left", w: 104, h: 58, px: 0, looker: 62 },
  hill: { id: "br-hill", zone: "top-right", w: 116, h: 56, px: 28, looker: 6 },
};
function pieceHtml(S, key, d) {
  const P = PIECES[key], sp = S[key], lk = S.looker, y = P.h - lk.h, x = P.looker;
  let s = frameHtml(sp, d.f, P.px, P.h - sp.h, { attrs: `data-${key}` });
  s += frameHtml(lk, d.outfit, x, y, { attrs: "data-onlooker" });
  if (d.shades) s += frameHtml(S.lookerShades, d.outfit, x, y, { attrs: 'data-look="shades"' });
  if (d.snow) s += frameHtml(S.lookerSnow, d.outfit, x, y, { attrs: 'data-look="snow"' });
  if (d.umbrella) { const u = sharedArt().umbrella; s += frameHtml(u, 0, x + 4, y - 16, { attrs: 'data-look="umbrella"' }); }
  return s;
}
function piece(run, S, key, el, data) {
  const P = PIECES[key];
  return run.decorate({
    id: P.id, zone: P.zone, w: P.w, h: P.h, inset: 8, sink: 2, data: { ...data },
    pick: (cards) => cards.filter((c) => c.el === el),
    draw: (box) => {
      box.el.innerHTML = pieceHtml(S, key, box.data);
      if (box.data.glow) run.glow(box.el, 40, P.looker + 12, P.h - 20);
    },
    grow: (box) => settleIn(run, box), leave: fadeOut,
  });
}
// A card a piece fits on: the core draws no box on a card narrower than the
// piece and its insets.
const fits = (c, key) => !!c && c.width >= PIECES[key].w + 16;
// A piece that stands: drawn, with a box on a card.
const stands = (d) => !!(propLive(d) && firstBox(d));
// Which cards: the stage (the widest platform with room), then the pieces on
// other cards wide enough for them; with no other card, one piece shares the
// stage (fit: the cards by element, to judge which piece a card can hold).
function assign(run) {
  const plats = DECOR.forPass(run.owner), wide = (c) => c.r - c.l;
  const room = plats.filter((c) => c.room >= ROOM.toss && wide(c) >= 240), list = (room.length ? room : plats).slice().sort((m, n) => wide(n) - wide(m) || n.top - m.top);
  const stage = list[0] || null, all = DECOR.forDecor(run.owner);
  const others = blankFirst(byTop(all, (c) => !stage || c.el !== stage.el), { w: 116, up: 56 });
  const pick = (key, not) => others.find((c) => c !== not && fits(c, key)) || null;
  let house = pick("house"), hill = pick("hill", house);
  if (!hill) { const h = pick("hill"), o = h && pick("house", h); if (o) [house, hill] = [o, h]; else if (h && !house) hill = h; }
  const cards = new Map([...all, ...plats].map((c) => [c.el, c]));
  return { stage: stage && stage.el, house: house && house.el, hill: hill && hill.el, card: (el) => cards.get(el) || null };
}
function setPieces(run, S, W, P) {
  if (!W.at) W.at = assign(run);
  const want = { house: W.at.house, hill: W.at.hill };
  if (!want.hill || !want.house) {
    // one card for a piece: the house in the morning, the hill from the
    // afternoon; a piece that stands stays; each only on a card that holds
    // it (its own card, else the stage), else the other piece, else none
    const first = stands(W.house) ? "house" : stands(W.hill) ? "hill" : P.alone, keys = [first, first === "house" ? "hill" : "house"];
    const on = (key) => [want.house || want.hill, W.at.stage].find((el) => el && fits(W.at.card(el), key)) || null;
    const key = keys.find(on);
    want.house = key === "house" ? on(key) : null;
    want.hill = key === "hill" ? on(key) : null;
  }
  for (const key of P.pieces) {
    const data = { f: P[key], outfit: P.outfit, umbrella: P.umbrella, shades: P.shades, snow: P.snow, glow: P.glow };
    if (!want[key]) continue;
    if (!propLive(W[key])) W[key] = piece(run, S, key, want[key], data);
    else propSet(run, W[key], data, false);
  }
}
// The stage of a scene: { a, b (ends), y, c (the card), edge } from the
// cards as they are now, beside a piece's real box where they share a card.
function stageOf(run, W, P) {
  const c = DECOR.forPass(run.owner).find((k) => W.at && k.el === W.at.stage && k.room >= P.room);
  if (c) {
    let a = c.l + 4, b = c.r - 4;
    for (const key of P.pieces) {
      const box = propLive(W[key]) && firstBox(W[key]);
      if (!box || box.card.el !== c.el) continue;
      const leg = propLeg(run, W[key], P.room);
      [a, b] = beside(leg ? leg.leg.c.l : c.l, leg ? leg.leg.c.r : c.r, box.x, box.x + box.w);
    }
    if (b - a >= P.need) return { a, b, y: c.top - (c.cap ? 2 : 0), c, edge: false };
  }
  // along the bottom of the screen, right of the onlooker who stands there,
  // as long as a card's stage at most, so no scene grows with the screen
  return { a: 56, b: Math.min(innerWidth - 8, 56 + EDGE), y: innerHeight - 2, c: null, edge: true };
}

// ---- the scenes
const leg = (G) => (G.c ? { c: G.c, x0: G.a, x1: G.b, y: G.y } : null);
// A figure comes in at its place: dropped on to a card, faded in along the
// bottom edge.
async function comeIn(X, a, x, d) {
  const { C, G } = X;
  a.el.style.opacity = "";
  if (!G.edge) return C.drop(a, leg(G), x, d);
  C.place(a, x, G.y, d);
  C.pose(a, 6, d);
  return C.move(a.el, [{ ...C.at(a, x, G.y), opacity: 0 }, { ...C.at(a, x, G.y), opacity: 1 }], 500);
}
// …and goes: a short hop down, faded out.
function goOut(X, a) {
  const { C } = X, x = a.x, y = a.y;
  C.pose(a, 4, a.d);
  return C.move(a.el, [{ ...C.at(a, x, y), opacity: 1 }, { ...C.at(a, x + 6 * a.d, y - 12), opacity: 1, offset: 0.4 }, { ...C.at(a, x + 12 * a.d, y + 8), opacity: 0 }], 450);
}
function actor(X, key, name, o = {}) {
  const { C, S, run, look } = X;
  const a = C.actor(S[key], o.name || name, {
    ...o,
    dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S[o.snow || `${key}Snow`] }, glow: 80, brow: o.brow, mouth: o.mouth || [6, 12] }),
  });
  a.el.style.opacity = "0"; // unseen until it comes in
  return a;
}
// A file of figures along the stage, gap px of walk behind the one before
// (late ms more after the first): each comes in at the same place, and not
// before the one ahead has landed there, so none drops on top of another.
async function file(X, list, gap, speed, late = 0) {
  const { C, G, d } = X, x0 = d > 0 ? G.a + 18 : G.b - 18, x1 = d > 0 ? G.b - 18 : G.a + 18;
  let ahead = null;
  return Promise.all(list.map((a, i) => {
    const prev = ahead, go = {};
    go.start = new Promise((res) => { go.started = res; });
    go.landed = (async () => {
      if (prev) {
        const lag = (await prev.start) && C.wait((i === 1 ? late : 0) + (gap * 1000) / speed);
        if (!lag || !(await prev.landed) || !(await lag)) { go.started(false); return false; }
      }
      go.started(true);
      return comeIn(X, a, x0, d);
    })();
    ahead = go;
    return go.landed.then(async (ok) => ok && (await C.walk(a, leg(G), x1, speed)) && goOut(X, a));
  }));
}
// Figures abreast, gap px apart, each dropped at its own place (the leader
// furthest on), off together once all have landed.
async function pack(X, list, gap, speed) {
  const { C, G, d } = X, n = list.length - 1, x0 = d > 0 ? G.a + 18 : G.b - 18, x1 = d > 0 ? G.b - 18 : G.a + 18;
  const landed = await Promise.all(list.map(async (a, i) => (!i || (await C.wait(i * 180))) && comeIn(X, a, x0 + (n - i) * gap * d, d)));
  if (!landed.every(Boolean)) return false;
  return Promise.all(list.map(async (a, i) => (await C.walk(a, leg(G), x1 - i * gap * d, speed)) && goOut(X, a)));
}
async function march(X) {
  const speed = 46 * X.P.pace;
  const band = ["piper", "piper", "drummer", "piper"].map((k) => actor(X, k, k, { speed, n: 4, cycle: 520 }));
  await file(X, band, 50, speed, X.P.fog ? 1000 : 0);
}
async function race(X) {
  const { C, G, S, W } = X, hill = propLive(W.hill) && firstBox(W.hill);
  if (hill) X.d = hill.x + hill.w / 2 > (G.a + G.b) / 2 ? 1 : -1;
  const speed = 110 * X.P.pace;
  const three = ["runnerA", "runnerI", "runnerN"].map((k) => actor(X, k, "runner", { speed, cycle: 300, snow: `${k}Snow` }));
  await pack(X, three, 34, speed);
  const box = propLive(W.hill) && firstBox(W.hill);
  if (!box || C.halted) return;
  // up the path to the cairn and over the top
  const hp = PIECES.hill, at = ([x, y]) => [box.x + hp.px + (x + 1) * S.hill.w / 44, box.y + hp.h - S.hill.h + (y + 2) * 2];
  await Promise.all(["a", "b", "c"].map(async (_, i) => {
    if (i && !(await C.wait(i * 1200))) return false;
    const a = C.actor(S[`tiny${"AIN"[i]}`], "climber"), pts = HILL_PATH.map(at);
    C.place(a, pts[0][0], pts[0][1], -1);
    if (!(await C.move(a.el, [{ ...C.at(a, ...pts[0]), opacity: 0 }, { ...C.at(a, ...pts[0]), opacity: 1 }], 400))) return false;
    for (let k = 1; k < pts.length; k++) {
      const [x0, y0] = pts[k - 1], [x1, y1] = pts[k];
      C.cycle(a, 0, 2, 260, x1 < x0 ? -1 : 1);
      if (!(await C.move(a.el, [C.at(a, x0, y0), C.at(a, x1, y1)], 900 / X.P.climb))) return false;
      a.x = x1; a.y = y1;
    }
    return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x - 6, a.y + 4), opacity: 0 }], 600);
  }));
}
async function dance(X) {
  const { C, G } = X, mid = (G.a + G.b) / 2, d = X.d;
  const piper = actor(X, "piper", "piper"), dancer = actor(X, "dancer", "dancer", { brow: [5, 14] });
  // the piper stands, the dancer 44 px beside: they face each other
  if (!(await comeIn(X, piper, mid - 22 * d, d))) return;
  C.pose(piper, 6, d);
  if (!(await comeIn(X, dancer, mid + 22 * d, -d))) return;
  if (!(await C.hold([[dancer, 0, -d]], 900))) return;
  for (let i = 0; i < 4; i++) {
    const face = i % 2 ? d : -d;
    if (!(await C.hold([[dancer, [1, 3, 1, 2], face]], 1700, 420))) return;
    if (!(await C.hold([[dancer, [5, 3, 5, 2], face]], 850, 420))) return;
  }
  if (!(await C.hold([[dancer, 0, -d]], 500)) || !(await C.hold([[dancer, 7, -d]], 900)) || !(await C.hold([[dancer, 0, -d]], 500))) return;
  await Promise.all([goOut(X, piper), goOut(X, dancer)]);
}
// The caber's centre from the athlete's feet (ax, ay), facing d: in his hands.
const held = (ax, ay, d) => [ax + 9 * d, ay - 44];
const HALF = 28;
async function toss(X) {
  const { C, G, S, D, d, run } = X;
  // u: px along the stage from the end he comes in at
  const at = (u) => (d > 0 ? G.a + u : G.b - u), ay = G.y;
  const man = actor(X, "hold", null, { name: "athlete", speed: 30 * X.P.pace, cycle: 420, snow: "athleteSnow", brow: [6, 38], mouth: [6, 42] });
  if (!(await comeIn(X, man, at(24), d))) return;
  if (!(await C.hold([[man, 6, d]], 1500))) return;
  if (!(await C.walk(man, leg(G), at(64)))) return;
  if (!(await C.hold([[man, 6, d]], 400))) return;
  const log = C.actor(S.caber, "caber");
  // place it by its centre; frame k of 8 is k × 22.5°
  const pos = (cx, cy) => C.at(log, cx, cy + log.h / 2 - 2);
  let now = held(man.x, ay, d);
  const to = async (cx, cy, k, ms) => {
    C.pose(log, k % 8, d);
    const ok = await C.move(log.el, [pos(...now), pos(cx, cy)], ms);
    now = [cx, cy];
    return ok;
  };
  C.place(log, now[0], now[1] + log.h / 2 - 2, d);
  C.pose(log, 0, d);
  C.swap(man, S.empty);
  C.pose(man, 5, d);
  // the heave: once over, on to its far end
  const from = now.slice(), land = [man.x + 72 * d, ay - HALF - 1];
  for (let i = 1; i <= 8; i++) {
    const t = i / 8;
    if (!(await to(from[0] + (land[0] - from[0]) * t, from[1] + (land[1] - from[1]) * t - 16 * 4 * t * (1 - t), i, 150))) return;
  }
  diaryMark(D, "tossed");
  puff(run, land[0], ay);
  C.pose(man, 6, d);
  if (!(await C.wait(600))) return;
  // and falls away from him, flat
  for (let i = 1; i <= 4; i++) {
    const a = (i / 4) * (Math.PI / 2);
    if (!(await to(land[0] + HALF * Math.sin(a) * d, ay - 4 - (HALF - 2) * Math.cos(a), i, 90 + (4 - i) * 40))) return;
  }
  if (!(await C.wait(1500))) return;
  // he fetches it, raises it and carries it off
  if (!(await C.walk(man, leg(G), land[0] - 8 * d))) return;
  C.pose(man, 7, d);
  if (!(await C.wait(500))) return;
  const up = held(man.x, ay, d), flat = now.slice();
  for (let i = 1; i <= 4; i++) {
    const t = i / 4;
    if (!(await to(flat[0] + (up[0] - flat[0]) * t, flat[1] + (up[1] - flat[1]) * t, 4 - i, 160))) return;
  }
  C.swap(man, S.hold);
  C.pose(man, 6, d);
  log.el.style.visibility = "hidden";
  if (!(await C.wait(500))) return;
  if (!(await C.walk(man, leg(G), at(G.b - G.a - 20), 55 * X.P.pace))) return;
  await goOut(X, man);
}
const ACT_FN = { march, toss, dance, race };

// The onlookers' breath in the cold, while the scene lasts.
async function lookersBreath(run, W, until) {
  while (!until.done) {
    for (const key of ["house", "hill"]) {
      const b = propLive(W[key]) && firstBox(W[key]);
      if (b) breath(run, b.x + PIECES[key].looker + 20, b.y + b.h - 30, { dx: 3 });
    }
    if (!(await run.sleep(2400))) return;
  }
}
async function play(run, ctx) {
  const S = sprites(), W = run.br || (run.br = {}), D = diaryOf(run, "brDate", { n: {}, k: 0 });
  const P = plan(ctx, D.st, D.k);
  if (P.act !== "march" && D.st.tossed) D.k++;
  const side = sideOf(D.n, P.act);
  if (!(await run.settle(1500))) return;
  if (W.at && !DECOR.forPass(run.owner).some((c) => c.el === W.at.stage)) W.at = null;
  setPieces(run, S, W, P);
  if (!(await run.sleep(300))) return;
  const G = stageOf(run, W, P), X = { run, S, W, D, P, G, d: side, look: LOOKS.of(ctx) };
  const until = { done: false };
  if (P.breath) lookersBreath(run, W, until);
  await castPass(run, { legs: G.edge ? null : [leg(G)], stand: 6 }, async (C) => {
    X.C = C;
    // with no card at all, an onlooker stands in the corner
    if (!stands(W.house) && !stands(W.hill)) {
      const who = C.actor(S.looker, "onlooker");
      C.place(who, 28, innerHeight - 2, 1);
      LOOKS.dress(run, who.el, X.look, { umbrella: [4, -16], strips: { snow: S.lookerSnow, shades: S.lookerShades }, sweat: false });
      who.strips = who.el.querySelectorAll("img.st");
      C.pose(who, P.outfit, 1);
    }
    await ACT_FN[P.act](X);
  });
  until.done = true;
  await run.sleep(1200 + Math.random() * 600);
}

defineSeason({
  id: "braemar-gathering-gb",
  name: "Braemar Gathering",
  aka: ["Braemar Royal Highland Gathering"],
  since: "0.3.4",
  cultures: ["uk"],
  region: "Scotland",
  date: DATE.nthWeekday(9, 6, 1), // the first Saturday of September
  parts: { lead: { days: 0 }, day: { phases: ["morning", "afternoon"] }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the athlete", select: '[data-sf-actor="athlete"]' },
    decor: { name: "the hill", id: "br-hill", min: 1 },
  },
  internals: { BR_PAL, ART, sprites, SCENES, AFTER, ROOM, NEED, EDGE, PIECES, fits, plan, sceneOf, sideOf, outfit, beside, caberRows, held },
});
} // end of the show's own code
}

// Skyfolk 0.3.0, show file "vrbica-rs": built from src/seasons/vrbica-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "vrbica-rs";
export const helpers = ["church","doors","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, WILD, bob, breath, cardLeg, cast, castPass, cell, churchRows, defineSeason, evening, fadeFrame, fadeIn, firstBox, follow, fr, frameHtml, grid, lampsLit, lazyArt, legDir, legOnCard, line, lineAt, onCardEl, onLeg, orthodoxEaster, out, pen, px, roofSnow, route, routeVia, rule, setDecor, snowTop, steadyGlowHtml, stretchLeg, sweat, throughDoor, upperCards, walkOff, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// vrbica-rs: Vrbica (Serbia, Lazarus Saturday, Orthodox Easter − 8), the children's day: two children in their best clothes wear small brass bells on plain green ribbons and wreaths, and the bells swing and ring as they walk; in the small hours the mother lays the bells out beside the oil lamp on the home shelf, at dawn and in the morning she hangs them on the children, in the afternoon the family walks over the cards to a small church and comes out with pussy-willow twigs, at dusk the twigs go into a jar by the lamp, and in the evening the girl lays her bell beside them
//
// Only what the sources record (N1 Srbija and Danas, as named in the about
// file): Lazarus Saturday is called Vrbica, the children's day (both);
// children, in their best, are given a wreath and a small bell on a ribbon
// round the neck and taken to church in the afternoon, where young willow
// twigs are handed out (both); the twigs are kept at home beside the oil
// lamp (N1 Srbija only). The show's own, not the sources': the family as
// drawn, the bells laid out in the small hours, the dressing at dawn, who
// walks where, the shelf, the jar, the bell laid by the twigs in the evening.
//
// Left out: Lazarus and Christ (nobody plays either), any priest, the
// procession round the church and anyone leading it, banners, icons. The
// church is a small outline with its plain cross; the family goes in at its
// door and comes out again a few seconds later (the father bareheaded, as a
// man goes into church), nobody is seen inside, and the twigs are in the
// children's hands as they come out. The ribbon, in the national colours in
// life, is drawn one plain green (RIBBON, below), and no figure
// of the show wears red or blue, so red, blue and white never stand
// together (the Serbian set's rule). Lazarice, the girls' house-to-house
// singing, is a regional holiday of its own, not part of this show.
//
// The scene comes from the phase of the day only (plan(ctx)); every
// sequence is complete alone and nothing is remembered: the shelf is set to
// the scene's first picture at the start of each sequence.
//   small hours  ready   the mother lays the bells and wreaths by the lamp
//   dawn, morning dress the mother hangs a bell on each child, who hops and
//                       rings, then the children run off ahead
//   afternoon    church  the family walks to the church, goes in, comes out
//                       with willow twigs; the children run and ring
//   dusk         home    each child stands its twig in the jar by the lamp
//   evening      rest    the girl lays her bell at the twigs' foot
// Weather: LOOKS on every figure (umbrellas, snow on heads, breath, sweat,
// one slip on ice, a lantern glow on one grown-up at night and in fog, a
// hurry in storms); the rings follow the wind (fewer when wet, more when
// windy); in a storm nobody hops; the church window is lit in fog and
// storm; snow on the church roofs; the lamp glows from dusk and in fog.

// ---- palette: PAL plus the show's own colours (no red, no blue)
// The bells' ribbon: one plain green (the Serbian set draws no national
// colours). Its colour is this one line.
const RIBBON = "#3f8f3a";
const VR_PAL = {
  ...PAL,
  c: "#e8b830", h: "#9c6a14", G: RIBBON, q: "#7b4aa0", j: "#7a5634", m: "#b5832f", z: "#6f7240",
  f: "#f08cb4", t: "#8a4a2c", C: "#e6dfcb", L: "#f6e7a8", x: "#8a6a4a", X: "#5a4636",
}; // c brass, h its shade, G ribbon, q violet dress, j brown jacket, m mustard skirt, z olive scarf and cardigan, f flowers, t willow stem, C catkins (a light, warm silver), L lamp glass, x wood, X dark wood and roof
const CH_PAL = { ...VR_PAL, U: "#f1ece2", V: "#5a4636", K: "#3a2f2a", L: "#f6d27a", C: "#e8b830" }; // the church: walls, roof, openings, a lit window, the cross

// ---- the children, 12 × 15, facing right. Role letters: H hair, J clothes,
// W collar, P lower body, S stockings; the wreath (F flower, Y flower, E
// leaf) and the bell are drawn on top. Frames: walk 0–3, jump 4, slip 5,
// stand 6, reach 7 (the front arm out), hop 8.
const K = { JUMP: 4, SLIP: 5, STAND: 6, REACH: 7, HOP: 8 };
const KID_HEAD = {
  girl: ["...HHHHH....", "..HHHHHHH...", "..HHsssss...", "..HHsssks...", "..HH.ssss..."],
  boy: ["...HHHHH....", "..HHHHHHH...", "..Hssssss...", "..Hssssks...", "...sssss...."],
};
const KID_BODY = {
  girl: ["...WWWWW....", "...JJJJJJ...", "..JJJJJJJJ..", "..sJJJJJJJs.", "...JJJJJJJ..", "..JJJJJJJJ..", ".PPPPPPPPPP."],
  boy: ["...WWWWW....", "...JJJJJJ...", "..JJJJJJJJ..", "..sJJJJJJJs.", "...JJJJJJJ..", "...PPPPPP...", "...PPPPPP..."],
};
const KID_LEGS = [
  ["...SS..SS...", "..SS....SS..", ".aa.....aaa."], ["....SSSS....", "....SSS.....", "....aaa....."],
  ["...SS..SS...", "...SS...SS..", "..aa.....aa."], ["....SSSS....", ".....SS.....", ".....aaa...."],
  ["..SS...SS...", ".SS.....SS..", ".aa......aa."], [".SS......SS.", "SS........SS", "aa........aa"],
  ["...SS..SS...", "...SS..SS...", "..aaa..aaa.."], ["...SS..SS...", "...SS..SS...", "..aaa..aaa.."],
  ["..SSS..SSS..", "..aa....aa..", "............"],
];
// The arms per frame: rows (of the body, from 0) replaced.
const KID_ARMS = [{}, {}, {}, {}, { 1: ".s.JJJJJJ.s.", 3: "...JJJJJJJ.." }, { 2: "s.JJJJJJJJ.s", 3: "...JJJJJJJ.." }, {}, { 2: "..JJJJJJJJss", 3: "..sJJJJJJJ.." }, { 1: ".s.JJJJJJ.s.", 3: "...JJJJJJJ.." }];
const BELL_DX = [-1, 0, 1, 0, 0, 1, 0, 0, 0]; // the bell swings a pixel with the walk
const BELL_CX = 6, BELL_Y = 6; // its handle's pixel (row 6, under the ribbon on row 5)
const HAND = [[10, 8], [10, 8], [10, 8], [10, 8], [10, 6], [11, 7], [10, 8], [11, 7], [10, 6]]; // the front hand per frame
function kidFrame(kind, f, o = {}) {
  const rows = [...KID_HEAD[kind], ...fr(KID_BODY[kind], KID_ARMS[f]), ...KID_LEGS[f]];
  const g = rows.map((r) => [...r]), P = (x, y, ch) => { if (g[y] && x >= 0 && x < 12) g[y][x] = ch; };
  if (o.bell) {
    [[4, "F"], [5, "E"], [6, "Y"], [7, "E"], [3, "E"]].forEach(([x, ch]) => P(x, 0, ch)); // the wreath round the head
    P(2, 1, "E"); P(8, 1, "F");
    for (let x = 4; x <= 7; x++) P(x, 5, "G"); // the ribbon
    const cx = BELL_CX + BELL_DX[f];
    P(cx, BELL_Y, "c"); for (let x = cx - 1; x <= cx + 1; x++) P(x, BELL_Y + 1, "c");
    P(cx - 1, BELL_Y + 2, "h"); P(cx, BELL_Y + 2, "k"); P(cx + 1, BELL_Y + 2, "h");
  }
  if (o.twig) { // a pussy-willow twig held up in the front hand: three catkins on alternate sides
    const [hx, hy] = HAND[f], top = Math.max(0, hy - 8), side = (v) => (hx + v < 12 ? v : -v); // at the frame's edge, all on the inner side
    for (let y = hy - 1; y >= top; y--) P(hx, y, "t");
    [[1, top, 2], [-1, top + 3, 2], [1, top + 6, 1]].forEach(([v, y0, n]) => {
      for (let y = y0; y < y0 + n && y < hy - 1; y++) { P(hx, y, "C"); P(hx + side(v), y, "C"); }
    });
  }
  return g.map((r) => r.join(""));
}
const KIDS = { girl: { H: "a", J: "q", W: "w", P: "q", S: "w" }, boy: { H: "b", J: "j", W: "w", P: "k", S: "k" } };
const tint = (frames, map) => frames.map((rows) => rows.map((r) => r.replace(/[HJWPS]/g, (ch) => map[ch])));
const kidSheet = (kind, o) => tint(Array.from({ length: 9 }, (_, f) => kidFrame(kind, f, o)), KIDS[kind]);

// ---- the parents, 12 × 19, facing right: the mother (olive scarf and
// cardigan, a white collar, a mustard skirt) and the father (bareheaded,
// dark hair, a brown jacket, a white shirt, dark trousers). Frames: walk 0–3, jump 4, slip 5,
// stand 6, reach 7.
const A = { JUMP: 4, SLIP: 5, STAND: 6, REACH: 7 };
const ADULT_TOP = {
  mother: ["...zzzzz....", "..zzzzzzz...", "..zzsssss...", "..zzsssks...", "..zzzssss...", "...zz.ss....", "...zzzwzz...", "..zzzzwzzz..", "..zzzzzzzz..", "..szzzzzzzs.", "...zzzzzzz..", "..mmmmmmmm..", "..mmmmmmmm..", ".mmmmmmmmmm.", ".mmmmmmmmmm."],
  father: ["...aaaaa....", "..aaaaaaa...", "..aasssss...", "..aasssks...", "...a.ssss...", "....sss.....", "...jjwwjj...", "..jjjwwjjj..", "..jjjjjjjj..", "..sjjjjjjjs.", "..jjjjjjjj..", "...kkkkkk...", "...kkkkkk...", "...kkkkkk...", "...kkkkkk..."],
};
const ADULT_LEGS = [
  ["...kk..kk...", "..kk....kk..", "..kk....kk..", ".aa......aaa"], ["....kkkk....", "....kkk.....", "....kk......", "....aaa....."],
  ["...kk..kk...", "...kk...kk..", "..kk.....kk.", "..aa.....aaa"], ["....kkkk....", ".....kk.....", ".....kk.....", ".....aaa...."],
  ["..kk...kk...", ".kk.....kk..", ".aa......aa.", "............"], [".kk......kk.", "kk........kk", "aa........aa", "............"],
  ["...kk..kk...", "...kk..kk...", "...kk..kk...", "..aaa..aaa.."], ["...kk..kk...", "...kk..kk...", "...kk..kk...", "..aaa..aaa.."],
];
// arms: rows of the top replaced (the coat's letter filled in per figure)
const ADULT_ARMS = [{}, { 9: "..ZZZZZZZZ..", 10: ".sZZZZZZZ..." }, {}, { 9: "..ZZZZZZZZ..", 10: ".sZZZZZZZ..." }, { 6: ".s.ZZZZZZ.s.", 9: "..ZZZZZZZZ.." }, { 8: "sZZZZZZZZZZs", 9: "..ZZZZZZZZ.." }, {}, { 8: "..ZZZZZZZZss", 9: "..ZZZZZZZZ.." }];
const adultSheet = (who) => ADULT_ARMS.map((arms, f) => {
  const coat = who === "mother" ? "z" : "j", top = ADULT_TOP[who];
  const rows = top.map((r, y) => (arms[y] ? arms[y].replace(/Z/g, coat).split("").map((ch, x) => (ch === coat && r[x] === "w" ? "w" : ch)).join("") : r));
  return [...rows, ...ADULT_LEGS[f]];
});

// ---- the ring marks: two small pale brackets either side of the bell, 9 × 4
// (wide enough to stand out past the chest, pale enough to read on a brown
// jacket and on a dark card)
const DING = [".L.....L.", "L.......L", "L.......L", ".L.....L."];

// ---- the shelf, 24 × 16: a small wooden shelf on two legs, the oil lamp on
// its left. Frames: 0 the lamp alone, 1 the bells and wreaths laid out, 2
// two willow twigs in a jar, 3 the twigs and one bell at their foot, 4 one
// bell and wreath left (one child dressed), 5 one twig in the jar.
const SH = { LAMP: 0, LAID: 1, TWIGS: 2, BELL: 3, HALF: 4, ONE: 5 };
function shelfFrame(f) {
  const g = grid(24, 16), [P, H, V] = pen(g);
  H(0, 23, 11, "x"); H(0, 23, 12, "X"); V(2, 13, 15, "X"); V(21, 13, 15, "X");
  P(4, 4, "y"); P(4, 5, "y"); H(2, 6, 6, "L"); H(3, 5, 7, "L"); P(4, 8, "X"); P(4, 9, "X"); H(3, 5, 10, "X"); // the lamp
  const bell = (cx, y) => { P(cx, y, "c"); H(cx - 1, cx + 1, y + 1, "c"); P(cx - 1, y + 2, "h"); P(cx, y + 2, "k"); P(cx + 1, y + 2, "h"); P(cx - 2, y + 2, "G"); P(cx + 2, y + 2, "G"); };
  const wreath = (x, y) => { H(x + 1, x + 4, y, "E"); P(x + 2, y, "F"); P(x + 4, y, "Y"); P(x, y + 1, "E"); P(x + 5, y + 1, "E"); H(x + 1, x + 4, y + 1, "."); };
  if (f === SH.LAID || f === SH.HALF) { wreath(8, 9); bell(16, 8); }
  if (f === SH.LAID) { wreath(8, 7); bell(20, 8); }
  // a twig: its stem from the jar, then catkins (x, y, w, h) along it
  const twig = (x0, y0, x1, y1, cats) => { line(g, x0, y0, x1, y1, "t"); cats.forEach(([x, y, w, h]) => { for (let i = 0; i < w; i++) V(x + i, y, y + h - 1, "C"); }); };
  if (f === SH.TWIGS || f === SH.BELL || f === SH.ONE) {
    P(15, 7, "l"); P(18, 7, "l"); H(15, 18, 8, "l"); H(15, 18, 9, "l"); H(15, 18, 10, "l"); // the jar
    twig(16, 7, 13, 1, [[12, 0, 2, 2], [15, 2, 1, 2], [14, 4, 1, 2]]); // the catkins beside the stem, on alternate sides
  }
  if (f === SH.TWIGS || f === SH.BELL) twig(17, 7, 20, 1, [[20, 0, 2, 2], [18, 2, 1, 2], [19, 4, 1, 2]]);
  if (f === SH.BELL) bell(21, 8);
  return out(g).map((r) => r.replace(/E/g, "e").replace(/F/g, "f").replace(/Y/g, "y"));
}
const SHELF = [0, 1, 2, 3, 4, 5].map(shelfFrame);
const LAMP_AT = [11, 11]; // the flame's centre in the painted picture (px)

// ---- the church (helper family church), 21 × 34, the door at the tower's
// foot: tall enough that the tower's roof and cross stand clear above a
// grown-up at the door
const CHURCH_H = 34;
const CHURCH0 = churchRows(21, CHURCH_H, { nave: 7 }), CHURCH_LIT = churchRows(21, CHURCH_H, { nave: 7, lit: 1 });
const CHURCH = [CHURCH0, CHURCH_LIT, roofSnow(CHURCH0, "V", 3), roofSnow(CHURCH_LIT, "V", 3)];
const DOOR_X = (4 + 1) * 2 + 1; // the door's centre in the painted picture (px, unmirrored)
const PAST = (21 + 2) * 2 - DOOR_X + 10; // from the door to clear of the church's far end (px)

// ---- the sprites
const KID_ROLE = (kind) => (o) => ({ frames: kidSheet(kind, o), pal: { ...VR_PAL, E: VR_PAL.e, F: VR_PAL.f, Y: VR_PAL.y } });
const snowOf = (frames) => ({ frames: snowTop(frames, { rel: true }), ring: false, pal: VR_PAL });
// The children's snow: on the outline row over the head only, so that the
// wreath's flowers show under it (the strip stays when a sheet is swapped,
// and every child's sheet has the same head).
const kidSnowOf = (frames) => ({
  frames: snowTop(frames, { rel: true, thick: 2 }).map((g, f) => g.map((r, y) => [...r].map((ch, x) => (ch === "n" && ((frames[f][y - 1] || "")[x - 1] || ".") !== "." ? "." : ch)).join(""))),
  ring: false, pal: VR_PAL,
});
const ART = {
  girl: KID_ROLE("girl")({}), girlBell: KID_ROLE("girl")({ bell: true }), girlTwig: KID_ROLE("girl")({ bell: true, twig: true }),
  boy: KID_ROLE("boy")({}), boyBell: KID_ROLE("boy")({ bell: true }), boyTwig: KID_ROLE("boy")({ bell: true, twig: true }),
  girlSnow: kidSnowOf(kidSheet("girl", {})), boySnow: kidSnowOf(kidSheet("boy", {})),
  mother: { frames: adultSheet("mother"), pal: VR_PAL }, father: { frames: adultSheet("father"), pal: VR_PAL },
  motherSnow: snowOf(adultSheet("mother")), fatherSnow: snowOf(adultSheet("father")),
  ding: { frames: [DING], pal: VR_PAL },
  shelf: { frames: SHELF, pal: VR_PAL },
  church: { frames: CHURCH, pal: CH_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// The scene of a sequence from the phase of the day, and how the weather
// plays it. shelf: [its picture at the start, at the end]; rings: pulses a
// ring; hop: the children hop and run (not in a storm); lit: the church
// window; snow: on the church roofs; speed: px/s; glow: the lamp's.
const SCENE_OF = ["ready", "dress", "dress", "church", "home", "rest"];
const SHELF_OF = { ready: [SH.LAMP, SH.LAID], dress: [SH.LAID, SH.LAMP], church: [SH.LAMP, SH.LAMP], home: [SH.LAMP, SH.TWIGS], rest: [SH.TWIGS, SH.BELL] };
const CAST_OF = { ready: ["mother"], dress: ["mother", "k0", "k1"], church: ["father", "k0", "k1", "mother"], home: ["k0", "k1", "father", "mother"], rest: ["girl", "mother"] };
const RINGS = [2, 3, 4, 3]; // by windOf: wet, a breeze, windy, a storm
function plan(ctx) {
  const scene = SCENE_OF[cell(ctx)], wild = WILD(ctx.family), look = LOOKS.of(ctx);
  return {
    scene, shelf: SHELF_OF[scene], cast: CAST_OF[scene],
    hop: !wild, rings: RINGS[windOf(ctx)], lit: wild || ctx.family === "fog", snow: ctx.family === "snow",
    speed: Math.round(56 * (look.hurry ? 1.5 : 1) * (ctx.band === "hot" ? 0.85 : 1)), glow: lampsLit(ctx) ? 40 : 0,
    // the grown-up who carries the lantern glow (night, fog): the father, or the mother when he is not there
    lantern: look.glow ? (CAST_OF[scene].includes("father") ? "father" : "mother") : null,
  };
}

// ---- the things on the cards
const live = (d) => (d && !d.dead ? d : null);
const ROOM = (CHURCH_H + 2) * 2 + 4; // px over a card for the church (and a grown-up with an umbrella)
// The cards of the window: the shelf's and the church's, chosen once (by
// card element) among the cards a family can walk on.
function places(run) {
  const W = run.vr, cards = upperCards(DECOR.forPass(run.owner), 140, 0.85).filter((c) => c.room == null || c.room >= ROOM);
  const has = (el) => el && cards.some((c) => c.el === el);
  if (!has(W.shelfEl)) W.shelfEl = cards[0] ? cards[0].el : null;
  if (!has(W.churchEl) || W.churchEl === W.shelfEl) { const c = cards.find((k) => k.el !== W.shelfEl); W.churchEl = c ? c.el : W.shelfEl; }
  return { shelf: W.shelfEl, church: W.churchEl };
}
const PAD_TOP = 4; // room over the shelf for the lamp's glow
// A decoration's pick: the card in its data.el (places() may choose another
// card; setDecor(d, "el", …) then redraws it there).
const onItsCard = (cards, d) => onCardEl(d.data.el)(cards);
// A live decoration, moved to card el (redrawn there when it changed), or null.
const moved = (d, el) => { if (!live(d)) return null; setDecor(d, "el", el); return d; };
function shelfOn(run, el, f, glow) {
  const W = run.vr;
  if (moved(W.shelf, el)) return W.shelf;
  const sp = sprites().shelf;
  return (W.shelf = run.decorate({
    id: "shelf", zone: "centre-top", at: 0.62, w: sp.w, h: sp.h + PAD_TOP, inset: 12, sink: 2, data: { el, f, glow },
    pick: onItsCard,
    draw(box) {
      const { f, glow } = box.data;
      box.el.innerHTML = frameHtml(sp, f, 0, PAD_TOP, { attrs: `data-shelf="${f}"` }) + (glow ? steadyGlowHtml(glow, LAMP_AT[0], LAMP_AT[1] + PAD_TOP, { opacity: 0.8, attrs: "data-lamp" }) : "");
    },
    grow: (box) => fadeIn(box, 900),
  }));
}
const churchFrame = (p, lit) => (p.snow ? 2 : 0) + (lit || p.lit ? 1 : 0);
function churchOn(run, el, p, flip) {
  const W = run.vr, f = churchFrame(p);
  if (moved(W.church, el)) { setDecor(W.church, "flip", flip); setDecor(W.church, "f", f); return W.church; }
  const sp = sprites().church;
  return (W.church = run.decorate({
    id: "church", zone: "centre-top", at: 0.5, w: sp.w, h: sp.h, inset: 10, sink: 2, data: { el, f, flip },
    pick: onItsCard,
    draw(box) { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { flip: box.data.flip, attrs: `data-church="${box.data.f}"` }); },
    grow: (box) => fadeIn(box, 1200),
    keep: () => cell(run.ctx()) === 3, // the plan's afternoon, read the plan's way
  }));
}
// The middle of a thing's box, or its door (viewport px) → { el, x } or null.
function thingAt(d, door) {
  const b = firstBox(d);
  if (!b) return null;
  return { el: b.card.el, x: door ? b.x + (b.data.flip ? b.w - DOOR_X : DOOR_X) : b.x + b.w / 2 };
}

// ---- the people
const FIT = { kid: { umbrella: [1, -20], mouth: [5, 9], glow: 70 }, adult: { umbrella: [3, -16], mouth: [6, 9], glow: 80 } };
const CHILD = { name: "child" }; // data-sf-actor of every child (the self-test and the tests look for it)
const isKid = (who) => who !== "mother" && who !== "father";
const kindOf = (who) => who.replace(/(Bell|Twig)$/, "");
// The children's sheets per scene: what they wear as it starts.
const SHEET = { ready: "", dress: "", church: "Bell", home: "Twig", rest: "Bell" };
function member(run, C, p, look, who) {
  const S = sprites(), fit = FIT[isKid(who) ? "kid" : "adult"], kind = kindOf(who);
  const a = C.actor(S[who], isKid(who) ? CHILD.name : who, {
    speed: p.speed,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: fit.umbrella, strips: { snow: S[`${kind}Snow`] }, glow: p.lantern === who ? fit.glow : 0, mouth: fit.mouth }),
  });
  a.el.dataset.who = kind;
  return { a, who, kind, kid: isKid(who), sheet: (who.match(/(Bell|Twig)$/) || ["", ""])[1] };
}
// The bell rings: the brackets open round it n times, each soft.
function ring(run, C, m, n) {
  const sp = sprites().ding;
  if (!m.kid || m.sheet === "" || !m.a.el.isConnected) return; // no bell, no ring
  if (!m.ding) { m.ding = wearFrame(m.a.el, sp, (BELL_CX + 1) * 2 + 1 - sp.w / 2, (BELL_Y + 2) * 2 + 1 - sp.h / 2, "ring", 0); m.ding.style.opacity = "0"; }
  for (let i = 0; i < n; i++) run.fx(m.ding, [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)", offset: 0.35 }, { opacity: 0, transform: "scale(1.2)" }], { duration: 650, delay: i * 430, easing: "ease-out" });
}
// A hop in place with the bell ringing (in a storm: one ring, no hop).
async function hopRing(run, C, m, p, d) {
  ring(run, C, m, p.hop ? p.rings : 1);
  if (!p.hop) return C.hold([[m.a, K.STAND, d]], 900);
  for (let i = 0; i < 2; i++) {
    C.pose(m.a, K.HOP, d);
    bob(run, m.a, [0, -6, 0], { duration: 380, easing: "ease-out" });
    if (!(await C.wait(430))) return false;
  }
  C.pose(m.a, K.STAND, d);
  return C.wait(300);
}
const swapTo = (C, m, sheet) => { const S = sprites(); C.swap(m.a, S[m.kind + sheet]); m.sheet = sheet; };
const kidsOf = (M) => M.filter((m) => m.kid);
// The scene's cast, the children named in turn (which one first is chance).
function castOf(p, scene) {
  const kids = Math.random() < 0.5 ? ["girl", "boy"] : ["boy", "girl"];
  return p.cast.map((w) => (w === "k0" ? kids[0] : w === "k1" ? kids[1] : w)).map((w) => (isKid(w) ? w + SHEET[scene] : w));
}

// ---- one walk to a thing: drop onto a route through its card, line up at
// it, play the beat, walk off. Without a route: along the bottom edge.
// el: the thing's card; where(d) → the thing ({ x }) for a family walking
// that way on its card (the church turns its door to them), or null.
async function toThing(run, ctx, p, el, where, beat) {
  const look = LOOKS.of(ctx), names = castOf(p, p.scene), side = Math.random() < 0.5 ? 1 : -1;
  const card = el && DECOR.forPass(run.owner).find((c) => c.el === el && (c.room == null || c.room >= ROOM));
  let legs = card ? routeVia(run, { side, want: new Set([card.el]), max: 3 }) : null, k = legOnCard(legs, card && card.el);
  if (card && k < 0) { legs = [cardLeg(card, side)]; k = 0; }
  const thing = legs ? await where(legDir(legs[k])) : null;
  if (!thing) legs = null;
  else stretchLeg(legs[k], thing.x - legDir(legs[k]) * 70, thing.x + legDir(legs[k]) * (p.scene === "church" ? PAST + 90 : 70));
  return castPass(run, { side, legs, speed: p.speed, stand: K.STAND }, async (C, L) => {
    const M = names.map((w) => member(run, C, p, look, w));
    if (!L) return stroll(run, C, M, p, side);
    const d = legDir(L[k]), at = lineAt(L, k, thing.x, p.scene === "church" ? 14 : 30, M.length, 24), slipper = M.find((m) => m.who === "father");
    let slipped = !look.slip;
    const ok = await Promise.all(M.map((m, i) => C.wait(i * 650).then((go) => go && walkRoute(C, L, m, at.spots[i].leg, at.spots[i].x, {
      speed: p.speed, frame: m.kid ? K.JUMP : A.JUMP,
      slip: (q) => (q === slipper && !slipped ? (slipped = true) : false),
    })).then((go) => go && (C.pose(m.a, m.kid ? K.STAND : A.STAND, Math.sign(thing.x - m.a.x) || d), true))));
    if (!ok.every(Boolean)) return;
    await $(beat(C, L, k, M, d));
    const front = [...M].sort((q, r) => (r.a.x - q.a.x) * d); // the one furthest ahead leaves first
    const runs = (m) => m.kid && p.scene === "dress"; // the children run off ahead, ringing as they go
    await Promise.all(front.map((m, i) => C.wait(i * 450).then((go) => {
      if (go && runs(m)) ring(run, C, m, p.hop ? p.rings : 1);
      return go && walkOff(C, L, m, { speed: runs(m) && p.hop ? 90 : p.speed, frame: m.kid ? K.JUMP : A.JUMP });
    })));
  });
}
// No cards: the cast walks along the bottom of the screen in the scene's
// last dress, the children hopping and ringing once on the way.
async function stroll(run, C, M, p, side) {
  const end = { dress: "Bell", church: "Twig", home: "Bell", rest: "Bell" }[p.scene];
  M.forEach((m) => { if (m.kid && end != null) swapTo(C, m, end); });
  await Promise.all(M.map((m, i) => C.wait(i * 900).then((go) => {
    if (!go) return false;
    if (m.kid) C.wait(2600 + Math.random() * 1500).then((on) => on && ring(run, C, m, p.hop ? p.rings : 1));
    return C.stroll(m.a, side, 9000);
  })));
}

// ---- the scenes (each a beat at its thing; false once halted)
const stand = (C, m, d) => C.pose(m.a, m.kid ? K.STAND : A.STAND, d);
const reach = (C, m, d) => C.pose(m.a, m.kid ? K.REACH : A.REACH, d);
// The small hours: the bells and wreaths laid out by the lamp.
const ready = (run, D) => async (C, L, k, M, d) => {
  const [mo] = M;
  reach(C, mo, d);
  if (!(await C.wait(900))) return false;
  fadeFrame(run, D, SH.LAID, 600);
  if (!(await C.wait(700))) return false;
  stand(C, mo, d);
  return C.wait(1400);
};
// Where the i-th child waits once done: ahead past the shelf (near px from x
// on leg G facing d, step px apart), or, when the card ends first, behind
// the line (back px from x) instead of bunched at the leg's end.
function aside(G, x, d, near, back, step, i) {
  const want = x + d * (near + step * i), at = onLeg(G, want);
  return Math.abs(at - want) <= 4 ? at : onLeg(G, x - d * (back + step * i));
}
// Dawn and morning: the mother takes one bell and wreath from the shelf at a
// time and hangs it on a child.
const dress = (run, D, p) => async (C, L, k, M, d) => {
  const [mo, ...kids] = M, G = L[k], back = -d;
  for (const [i, kd] of kids.entries()) {
    if (!(await C.walk(kd.a, G, onLeg(G, mo.a.x + back * 20)))) return false;
    stand(C, kd, d);
    reach(C, mo, d);
    if (!(await C.wait(700))) return false;
    fadeFrame(run, D, i ? SH.LAMP : SH.HALF, 600);
    if (!(await C.wait(600))) return false;
    reach(C, mo, back);
    if (!(await C.wait(700))) return false;
    swapTo(C, kd, "Bell");
    stand(C, mo, back);
    if (!(await hopRing(run, C, kd, p, d))) return false;
    if (!(await C.walk(kd.a, G, aside(G, mo.a.x, d, 72, 24 * M.length, 22, i)))) return false;
    stand(C, kd, back);
  }
  return C.wait(500);
};
// The afternoon: in at the church door one by one; a visit of some seconds,
// the window lit; out with willow twigs; the children run a little way and
// back, ringing.
const VISIT = 4500;
const church = (run, D, p, door) => async (C, L, k, M, d) => {
  const G = L[k], ch = run.vr.church;
  const go = await Promise.all(M.map((m, i) => C.wait(i * 500).then((ok) => ok && throughDoor(C, m.a, door, false, { L: G, stand: m.kid ? K.STAND : A.STAND }))));
  if (!go.every(Boolean)) return false;
  fadeFrame(run, ch, churchFrame(p, true), 900);
  if (!(await C.wait(VISIT))) return false;
  fadeFrame(run, ch, churchFrame(p), 1500);
  for (const [i, m] of M.entries()) {
    if (m.kid) swapTo(C, m, "Twig");
    if (!(await throughDoor(C, m.a, door, true, { d, stand: m.kid ? K.STAND : A.STAND }))) return false;
    C.walk(m.a, G, onLeg(G, door + d * (PAST + (M.length - 1 - i) * 22))); // out past the nave
    if (!(await C.wait(500))) return false;
  }
  if (!(await C.wait(900))) return false;
  const kids = kidsOf(M);
  await Promise.all(kids.map(async (m, i) => {
    const home = m.a.x, far = onLeg(G, home + d * (p.hop ? 50 + 16 * i : 0));
    if (!(await C.wait(i * 300))) return false;
    if (p.hop && !(await C.walk(m.a, G, far, 95))) return false;
    if (!(await hopRing(run, C, m, p, -d))) return false;
    return p.hop ? C.walk(m.a, G, home, 95) : true;
  }));
  M.forEach((m) => stand(C, m, d));
  return C.wait(600);
};
// Dusk: home, each child stands its twig in the jar by the lamp.
const home = (run, D, p) => async (C, L, k, M, d) => {
  const kids = kidsOf(M), x0 = kids[0].a.x, G = L[k];
  for (const [i, kd] of kids.entries()) {
    if (i && !(await C.walk(kd.a, G, x0))) return false;
    reach(C, kd, d);
    if (!(await C.wait(700))) return false;
    swapTo(C, kd, "Bell");
    fadeFrame(run, D, i ? SH.TWIGS : SH.ONE, 600);
    stand(C, kd, d);
    ring(run, C, kd, 1);
    if (!(await C.wait(600))) return false;
    // clear of the shelf and its jar
    if (!(await C.walk(kd.a, G, aside(G, x0, d, 72, 24 * M.length, 22, i)))) return false;
    stand(C, kd, -d);
  }
  return C.wait(900);
};
// The evening: the girl lays her bell at the twigs' foot.
const rest = (run, D) => async (C, L, k, M, d) => {
  const [g] = M;
  reach(C, g, d);
  ring(run, C, g, 1);
  if (!(await C.wait(900))) return false;
  swapTo(C, g, "");
  fadeFrame(run, D, SH.BELL, 600);
  stand(C, g, d);
  return C.wait(1500);
};
const BEATS = { ready, dress, church, home, rest };

// ---- one sequence
async function vrbica(run, ctx) {
  run.vr = run.vr || {};
  if (!(await run.settle(1500))) return;
  const p = plan(ctx), at = places(run), W = run.vr;
  // the shelf stays on its card all day, but for the afternoon when the church needs that card
  const shared = p.scene === "church" && at.church === at.shelf;
  if (shared && live(W.shelf)) DECOR.retire(W.shelf);
  const D = at.shelf && !shared ? shelfOn(run, at.shelf, p.shelf[0], p.glow) : null;
  // the scene's first picture and the lamp as the plan has it, never a cut
  if (D) await Promise.all([fadeFrame(run, D, p.shelf[0], 900), fadeFrame(run, D, p.glow, 1500, "glow")]);
  const isChurch = p.scene === "church", el = isChurch ? at.church : D && at.shelf;
  // the church faces the family: its door (the tower's) towards where they come from
  const where = async (d) => {
    if (!isChurch) return thingAt(D);
    churchOn(run, el, p, d < 0);
    for (let i = 0; i < 20 && !thingAt(W.church, true); i++) if (!(await run.sleep(100))) return null;
    return thingAt(W.church, true);
  };
  let door = null;
  await toThing(run, ctx, p, el, async (d) => { const t = await where(d); door = t && t.x; return t; }, (...a) => BEATS[p.scene](run, D, p, door)(...a));
  await run.sleep(1200);
}

defineSeason({
  id: "vrbica-rs",
  name: "Vrbica",
  since: "0.3.0",
  aka: ["Lazareva subota", "Врбица", "Лазарева субота"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.orthodoxEaster(-8), // the Saturday before Palm Sunday
  region: "nationwide",
  // One day: nothing is recorded before it, and the next day is Palm
  // Sunday, another holiday's main day.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true, // the shelf and the church cover only part of two card tops
  play: vrbica,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a child with a bell", select: '[data-sf-actor="child"]' },
    decor: { name: "the church", id: "church", min: 1 },
  },
  internals: { plan, RIBBON, CHURCH_H, ROOM, ART, VR_PAL, CH_PAL, K, A, SH, SHELF, CHURCH, DING, KIDS, kidFrame, kidSheet, adultSheet, SCENE_OF, SHELF_OF, CAST_OF, RINGS, SHEET, BELL_CX, BELL_Y, DOOR_X, sprites },
});
} // end of the show's own code
}

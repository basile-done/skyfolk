// Skyfolk 0.3.6, show file "april-fools-day-us": built from src/seasons/april-fools-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "april-fools-day-us";
export const helpers = ["props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KF, LOOKS, PAL, WILD, blank, breath, cardLeg, cast, castPass, cell, defineSeason, dots, edgeLeg, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, inHand, lampsLit, lazyArt, legDir, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propDrop, propLive, propSet, px, rise, route, routeStepIn, routeStepOut, routeToCard, routeVia, setFrame, shadesAt, shadesOn, snowTop, stamp, steadyGlowHtml, stretchLeg, tint, walkRoute, wearFrame, windOf } = K;
{ // the show's own code
// april-fools-day-us: April Fools' Day (USA, 1 Apr; one day): the newest of three workmates is sent to fetch a tool that does not exist, searches the cards and comes back empty-handed to two grins and a shared laugh; around that errand the day's small tricks (an unlikely story in the morning paper or on a phone, the untied shoelace that is tied, a teacher's brown-paper brownies, a purse on a string), and in the evening the trick returned in a wrapped box that is empty
//
// A work yard on one card: a workbench with a tool board behind it (a
// hammer, a saw, a screwdriver, a wrench and one bare hook where a fifth
// tool would hang), a crate beside it. Three workmates: the old hand (grey
// hair, flat cap, overalls), the mate (green shirt) and the newest one (no
// cap, a rust shirt). Every trick ends with its target laughing; the sky and
// the weather are never part of a trick.
//
// The story, by time of day (plan() decides; the unit tests pin it). Each
// window plays its two scenes in turn: the opener on even sequences, the
// other on odd ones; every sequence is whole in itself.
//   the small hours: "board" (the tools hung up by lamplight, one bare hook)
//     and "errand".
//   dawn: "paper" (an unlikely story in the morning paper) and "errand".
//   morning: "errand" (the fool's errand: out over the cards and back
//     empty-handed) and "lace" (the shoelace trick, returned).
//   afternoon: "class" (brownies that are brown paper, then the real tray)
//     and "errand".
//   dusk: "purse" (a purse on a string) and "errand".
//   evening: "box" (the wrapped box with the tool inside: it is empty) and
//     "phone" (the unlikely story on a phone).
// Weather: the shared looks only (umbrellas, snow on heads, shades, breath,
// the hurry and a shorter search in wild weather); indoors (the paper, the
// phone, the classroom) nobody wears anything for the weather. The one slip
// on ice is the old hand's, on his walk in, never a target's.

// ---- art
const AF_PAL = {
  ...PAL,
  D: "#4a6fa5", E: "#34507c", K: "#b9a36a", G: "#5f8a5a", O: "#c8703a", // denim and its shade, khaki, work green, rust
  M: "#9aa3ad", m: "#6b737c", T: "#c8443c", t: "#8f2c28", W: "#a9794a", // metal and its shade, toolbox red and its shade, bench wood
  P: "#f3efe0", L: "#9aa3ad", N: "#8a5a34", C: "#5a3520", i: "#e0b84a", h: "#c9c6c0", // paper, print, brown paper, brownie, brass, grey hair
  p: "#f3efe0", q: "#9aa3ad", // the paper held by a figure (kept apart from the clothes' capitals)
  x: "#c9a97a", j: "#a88a5e", c: "#6e5236", // the tool board, its holes and outlines, its frame
  1: "#c68c5e", 2: "#8a5a3c", // two more skin tones
  3: "#7a5a9a", 4: "#4a4a52", 5: "#3f5a6e", 6: "#6e5440", // cardigan, charcoal, a hat, a coat
  7: "#3d6fb8", 8: "#e0b030", 9: "#b0413e", // the children's tops
};

// A grown-up, 12 × 18, facing right, drawn once: Q the cap's crown (the hair
// where there is no cap), R its brim, H hair, J shirt or coat, U the front
// of it (the overalls' bib), V trousers or overalls; skin s recoloured per
// figure, shoes k. Frames (F): walk 0-3, jump 4, slip 5, stand 6, point 7,
// shrug 8, laugh 9 and 10 (head back), bend 11 (peering down), sit and read
// 12 (paper up), sit, paper lowered 13, hold out 14, a hand on the other's
// shoulder 15, sit with a phone 16, sit, hands in the lap 17.
const F = { stand: 6, slip: 5, point: 7, shrug: 8, laugh: 9, laugh2: 10, bend: 11, read: 12, lowered: 13, hold: 14, shoulder: 15, phone: 16, lap: 17 };
const G_TOP = [
  "....QQQQ....", "...QQQQQRR..", "...HHsssss..", "...Hssskss..", "...HHssss...", ".....ss.....", "...JJJJJJ...",
  "..JJUUUUJJ..", "..JJUUUUJJ..", "..sJUUUUJs..", "...JUUUUJ...", "...JUUUUJ...", "...VVVVVV...",
];
const G_LEGS = [
  ["...VV..VV...", "..VV....VV..", "..VV....VV..", ".VV......VV.", ".kk......kkk"],
  ["....VVVV....", "....VVV.....", "....VV......", "....VV......", "....kkk....."],
  ["...VV..VV...", "...VV...VV..", "..VV.....VV.", "..VV.....VV.", "..kk.....kkk"],
  ["....VVVV....", ".....VV.....", ".....VV.....", ".....VV.....", ".....kkk...."],
  ["..VV...VV...", ".VV.....VV..", ".kk......kk.", "............", "............"],
  [".VV......VV.", "VV........VV", "kk........kk", "............", "............"],
  ["...VV..VV...", "...VV..VV...", "...VV..VV...", "...VV..VV...", "..kkk..kkk.."],
];
const LAUGH_FACE = { 3: "...Hsskkss..", 4: "...HHsssk...", 9: "...sUUUUs..." };
const G_POSE = [
  {}, { 9: ".sJUUUUJ.s.." }, {}, { 9: ".sJUUUUJ.s.." }, { 6: ".s.JJJJJJ.s.", 9: "...JUUUUJ..." }, { 8: "sJJJUUUUJJJs", 9: "...JUUUUJ..." }, {},
  { 7: "..JJUUUUJJJs", 9: "..sJUUUUJ..." },
  { 7: "s.JJUUUUJJ.s", 8: ".JJJUUUUJJJ.", 9: "...JUUUUJ..." },
  LAUGH_FACE,
  { ...LAUGH_FACE, 0: "...QQQQ.....", 1: "..QQQQQRR...", 2: "..HHsssss...", 3: "..Hsskkss...", 4: "..HHsskk...." },
];
const BEND = [
  "............", "............", ".....QQQQ...", "....QQQQQRR.", "....HHsssss.", "....Hssskss.", "...JJHHssss.",
  "..JJUUUJJ...", "..JJUUUUJJ..", "...JUUUUJs..", "...JUUUUJs..", "...JUUUUJ.s.", "...VVVVVV...",
];
// Sitting on the crate: the thighs forward, the shins down its front.
const SIT_TOP = [...G_TOP.slice(0, 7), "..JJUUUUJ...", "..JJUUUUJ...", "...JUUUUJ..."];
const SIT_LEGS = ["...VVVVVVVV.", "...VVVVVVVV.", ".........VV.", ".........VV.", ".........VV.", ".........VV.", ".........VV.", ".........kkk"];
const sit = (o) => fr([...SIT_TOP, ...SIT_LEGS], o);
const GROWN = [
  ...G_POSE.map((o, i) => [...fr(G_TOP, o), ...G_LEGS[Math.min(i, 6)]]),
  [...BEND, ...G_LEGS[6]],
  sit({ 4: "...HHsppppp.", 5: ".....spqqqp.", 6: "...JJJppppp.", 7: "..JJUUspqqps", 8: "..JJUUUpppp.", 9: "...JUUUJ...." }),
  sit({ 9: "...JUUssppp.", 10: "...VVVVpqqpV" }),
  [...fr(G_TOP, { 8: "..JJUUUUJJJs", 9: "...JUUUUJ..." }), ...G_LEGS[6]],
  [...fr(G_TOP, { 6: "...JJJJJJJJs", 9: "..sJUUUUJ..." }), ...G_LEGS[6]],
  sit({ 3: "...HHssskss.", 4: "...HHsssss..", 7: "..JJUUUUJss.", 8: "..JJUUUUJ..." }),
  sit({ 9: "...JUUUUss.." }),
];
// A child, 10 × 14: H hair, J top, V trousers; shoes of two dark pixels
// with one white lace each (tied all along). Frames (KF): walk 0-3, jump 4,
// slip 5, stand 6, point down 7, look down 8, giggle 9 and 10 (a hand to the
// mouth), crouch and pull 11, hold up 12, cheer 13.
const KF = { stand: 6, point: 7, look: 8, giggle: 9, giggle2: 10, crouch: 11, up: 12, cheer: 13 };
const K_TOP = ["..........", "...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssskss.", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", ".sJJJJJJs.", "...VVVV..."];
const K_LEGS = [
  ["..VV..VV..", ".VV....VV.", ".VV....VV.", "knk...knk."], ["...VVV....", "...VV.....", "...VV.....", "..knk....."],
  ["..VV..VV..", "..VV...VV.", "..VV...VV.", ".knk..knk."], ["...VVV....", "....VV....", "....VV....", "...knk...."],
  [".VV...VV..", "knk...knk.", "..........", ".........."], ["VV......VV", "kn......nk", "..........", ".........."],
  ["..VV..VV..", "..VV..VV..", "..VV..VV..", ".knk.knk.."],
];
const GIGGLE = { 4: "..Hsskkss.", 6: "..JJJJJJs." };
const K_POSE = [
  {}, { 8: "..JJJJJJs." }, {}, { 8: "..JJJJJJs." }, { 6: "s.JJJJJJ.s", 8: "..JJJJJJ.." }, { 8: "sJJJJJJJJs" }, {},
  { 8: ".sJJJJJJJ.", 9: "...VVVV.s." },
  { 3: "..HHHsss..", 4: "..HHsssss.", 5: "...sssks.." },
  { ...GIGGLE, 8: ".sJJJJJJ.." },
  { ...GIGGLE, 8: "..sJJJJJ.." },
];
const K_CROUCH = [...Array(4).fill(".".repeat(10)), ...fr(K_TOP, { 8: ".sJJJJJJss" }).slice(1, 9), "..VVVVVV..", ".knk.knk.."];
const K_UP = [...fr(K_TOP, { 1: "...HHHH..s", 2: "..HHHHHH.J", 3: "..HHssss.J", 4: "..HssskssJ", 5: "...ssss.J.", 8: ".sJJJJJJ.." }), ...K_LEGS[6]];
const K_CHEER = [...fr(K_TOP, { 5: "s..ssss..s", 6: ".sJJJJJJs.", 8: "..JJJJJJ.." }), ...K_LEGS[6]];
const CHILD = [...K_POSE.map((o, i) => [...fr(K_TOP, o), ...K_LEGS[Math.min(i, 6)]]), K_CROUCH, K_UP, K_CHEER];
// The figures: who wears what (tint maps), in three skin tones.
const NO_CAP = (hair) => ({ H: hair, Q: hair });
const TINTS = {
  hand: { H: "h", Q: "a", R: "a", J: "K", U: "D", V: "D" },
  mate: { H: "a", Q: "E", R: "E", J: "G", U: "G", V: "E", s: "2" },
  rookie: { ...NO_CAP("b"), J: "O", U: "O", V: "D", s: "1" },
  teacher: { ...NO_CAP("k"), J: "3", U: "w", V: "4", s: "2" },
  walker: { H: "k", Q: "5", R: "5", J: "6", U: "6", V: "4", s: "1" },
  kidA: { H: "a", J: "7", V: "4" },
  kidB: { H: "b", J: "8", V: "E", s: "2" },
  kidC: { H: "k", J: "9", V: "D", s: "1" },
};
const KIDS = ["kidA", "kidB", "kidC"];
const isKid = (who) => KIDS.includes(who);
// The names the figures and things carry on the stage (data-sf-actor).
const WHO = {
  hand: { name: "hand" }, mate: { name: "mate" }, rookie: { name: "rookie" }, teacher: { name: "teacher" }, walker: { name: "walker" },
  kidA: { name: "kid-a" }, kidB: { name: "kid-b" }, kidC: { name: "kid-c" }, toolbox: { name: "toolbox" }, purse: { name: "purse" }, seat: { name: "crate-seat" },
};
const PEOPLE = Object.fromEntries(Object.entries(TINTS).map(([who, map]) => [who, tint(isKid(who) ? CHILD : GROWN, map, "s")]));

// The workbench, 32 × 16: the tool board on two posts (a lamp hanging at
// its top, the outline of a wrench by a bare hook at its right end), the
// bench top, its legs and a shelf. Frame 1: the lamp lit. Drawn in layers:
// the tools hung (0 to 4), what stands on the bench's left end (0 nothing,
// 1 the toolbox, 2 the wrapped box, 3 the box open and empty), snow along
// the board's top.
const BENCH_W = 32, BENCH_H = 16, HOOK = 27, LAMP_AT = [10, 1];
function benchRows(lit) {
  const g = grid(BENCH_W, BENCH_H), [P, H, V] = pen(g);
  for (let y = 0; y <= 7; y++) H(2, 29, y, "x");
  for (let y = 1; y <= 6; y += 2) for (let x = 4; x <= 28; x += 3) P(x, y, "j");
  H(2, 29, 0, "c"); V(2, 0, 7, "c"); V(29, 0, 7, "c");
  H(9, 11, 0, "m"); P(LAMP_AT[0], LAMP_AT[1], lit ? "y" : "w"); // the lamp
  P(HOOK, 1, "k"); // the bare hook, and the faint outline where its tool would hang
  [[HOOK - 1, 2], [HOOK + 1, 2], [HOOK - 1, 3], [HOOK + 1, 3], [HOOK, 4], [HOOK, 6]].forEach(([x, y]) => P(x, y, "j"));
  H(0, 31, 8, "W"); H(0, 31, 9, "a");
  V(2, 10, 15, "a"); V(29, 10, 15, "a"); H(2, 29, 13, "W");
  return out(g);
}
// The tools on their hooks, in the order they are hung: hammer, saw, screwdriver, wrench.
const TOOL_PX = [
  [[12, 1, "M"], [13, 1, "M"], [14, 1, "M"], [13, 2, "b"], [13, 3, "b"], [13, 4, "b"], [13, 5, "b"]],
  [[16, 1, "O"], [16, 2, "O"], [17, 1, "M"], [18, 1, "M"], [19, 1, "M"], [17, 2, "M"], [18, 2, "M"], [19, 2, "M"], [17, 3, "M"], [18, 3, "M"], [17, 4, "M"]],
  [[21, 1, "T"], [21, 2, "T"], [21, 3, "T"], [21, 4, "M"], [21, 5, "M"]],
  [[23, 1, "M"], [25, 1, "M"], [23, 2, "M"], [24, 2, "M"], [25, 2, "M"], [24, 3, "M"], [24, 4, "M"], [24, 5, "M"]],
];
const TOOLS = [0, 1, 2, 3, 4].map((n) => dots(blank(BENCH_W, BENCH_H), TOOL_PX.slice(0, n).flat()));
const TOOLBOX = ["...MMM...", "..M...M..", "TTTTTTTTT", "TTTTiTTTT", "TTTTTTTTT", "ttttttttt"];
const WRAPPED = [
  [".O...O.", "..O.O..", "KKKOKKK", "KKKOKKK", "OOOOOOO", "KKKOKKK", "KKKOKKK"],
  ["..O...O", "...O.O.", "KKKOKKK", "KKKOKKK", "OOOOOOO", "KKKOKKK", "KKKOKKK"], // its ribbon ends in the wind
  [".......", ".......", "K.....K", "KaaaaaK", "OOOOOOO", "KKKOKKK", "KKKOKKK"], // open and empty
];
const ON_BENCH = 2; // where the toolbox stands on the bench (x); the boxes one right of it
const TOP = [blank(BENCH_W, BENCH_H), stamp(blank(BENCH_W, BENCH_H), TOOLBOX, ON_BENCH, 2), stamp(blank(BENCH_W, BENCH_H), WRAPPED[0], ON_BENCH + 1, 1), stamp(blank(BENCH_W, BENCH_H), WRAPPED[2], ON_BENCH + 1, 1)];
const BENCH_SNOW = [fr(blank(BENCH_W, BENCH_H), { 0: ".".repeat(2) + "n".repeat(28) + ".".repeat(2) })];
const CRATE = ["aWWWWWWa", "aWWWWWWa", "aaaaaaaa", "aWWWWWWa", "aWWWWWWa", "aaaaaaaa"];
// The small things: a purse with a brass clasp, a plain brown paper
// cut-out (3 × 3, no letter), the tray of brownies, a folded paper, a
// phone (a plain lit rectangle), laugh marks (three short strokes), and the
// tool that does not exist (a dotted outline).
const PURSE = [".i.i.", "NNiNN", "NNNNN", "aNNNa"];
const CUTOUT = ["NNN", "NNN", "NNN"];
const TRAY = [".CC.CC.C.", ".CC.CC.C.", "MMMMMMMMM", ".mmmmmmm."];
const PAPER = ["PPPPP", "PLLLP", "PPPPP", "PLLPP"];
const PHONE = ["vv", "vv", "vv"];
const MARKS = ["y.y.y", "y.y.y", ".y.y."];
const GHOST = ["n...n", "n...n", ".nnn.", "..n..", ".....", "..n..", ".....", ".n.n.", "..n.."];
// The bubble, 13 × 11, white with a tail: 0 the tool that does not exist
// (a dotted wrench), 1 the invented story (a bicycle with square wheels),
// 2 the promise (a brownie).
const BUBBLES = { wrench: 0, bicycle: 1, brownie: 2 };
const BUBBLE_BODY = [".nnnnnnnnnnn.", ...Array(7).fill("nnnnnnnnnnnnn"), ".nnnnnnnnnnn.", "....nn.......", "...n........."];
const BUBBLE = [
  dots(BUBBLE_BODY, [[4, 1, "m"], [8, 1, "m"], [4, 2, "m"], [8, 2, "m"], [5, 3, "m"], [7, 3, "m"], [6, 4, "m"], [6, 6, "m"], [5, 7, "m"], [7, 7, "m"]]),
  stamp(BUBBLE_BODY, ["......TT.", "..TTTTT..", "...T..T..", "kkkTTTkkk", "k.k...k.k", "kkk...kkk"], 2, 1),
  stamp(BUBBLE_BODY, ["CCCCC", "CaCCC", "CCCaC", "CCCCC"], 4, 2),
];

const art = (frames, o) => ({ frames, pal: AF_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([who, f]) => [who, art(f)])),
  ...Object.fromEntries(Object.entries(PEOPLE).map(([who, f]) => [who + "Snow", art(snowTop(f, { rel: true }), { ring: false })])),
  grownShades: art(shadesOn(GROWN, shadesAt([F.read], true)), { ring: false }),
  kidShades: art(shadesOn(CHILD, shadesAt([], true)), { ring: false }),
  bench: art([benchRows(false), benchRows(true)]), tools: art(TOOLS), top: art(TOP), benchSnow: art(BENCH_SNOW),
  crate: art([CRATE]), toolbox: art([TOOLBOX]), wrapped: art(WRAPPED), purse: art([PURSE]), cutout: art([CUTOUT]), tray: art([TRAY]),
  paper: art([PAPER]), phone: art([PHONE]), marks: art([MARKS]), ghost: art([GHOST]), bubble: art(BUBBLE),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// Per time of day (cell: 0 the small hours … 5 the evening): the window's
// opener (even sequences) and the scene that takes turns with it (odd).
const CELL_SCENES = [["board", "errand"], ["paper", "errand"], ["errand", "lace"], ["class", "errand"], ["purse", "errand"], ["box", "phone"]];
// Who each scene fools, and that one's frames as the trick ends: a laugh
// (or a child's giggle) every time. The board has no trick: the old hand grins.
const TARGET = { board: null, errand: "rookie", paper: "mate", phone: "mate", lace: "kidB", class: "kids", purse: "walker", box: "hand" };
const ENDS = { board: [F.laugh], errand: [F.laugh, F.laugh2], paper: [F.laugh, F.laugh2], phone: [F.laugh, F.laugh2], lace: [KF.giggle, KF.giggle2], class: [KF.giggle, KF.giggle2], purse: [F.laugh, F.laugh2], box: [F.laugh, F.laugh2] };
// The one slip on ice: only the old hand, on his walk in, and never in the
// scene that fools him.
const SLIPS = ["hand"];
const slipsIn = (scene, who) => SLIPS.includes(who) && TARGET[scene] !== who;
// The bench as a scene opens: the tools hung and what stands on it.
const benchFor = (scene) => (scene === "board" ? { tools: 0, top: 1 } : scene === "box" ? { tools: 4, top: 0 } : { tools: 4, top: 1 });
function plan(ctx) {
  const c = cell(ctx), [opener, scene] = CELL_SCENES[c];
  return {
    cell: c, opener, scene, bench: benchFor(opener),
    search: WILD(ctx.family) ? 2 : 3, // stops on the errand: fewer in a storm or wild weather
    slides: ctx.family === "storm" ? 1 : 2, // the purse: one bend and one slide in a storm
    wind: windOf(ctx) >= 2,
  };
}
const sceneAt = (P, k) => (k % 2 ? P.scene : P.opener);

// ---- the bench and the crate (the window's own decorations)
const ROOM = 64; // the room a figure with its bubble needs over a card
function drawBench(box) {
  const S = sprites(), D = box.data, c = box.ctx, lit = lampsLit(c);
  box.el.innerHTML = (lit ? steadyGlowHtml(24, (LAMP_AT[0] + 1) * 2 + 1, (LAMP_AT[1] + 1) * 2 + 1, { opacity: 0.3 }) : "")
    + frameHtml(S.bench, lit ? 1 : 0, 0, 0) + frameHtml(S.tools, D.tools, 0, 0) + frameHtml(S.top, D.top, 0, 0)
    + (c && c.family === "snow" ? frameHtml(S.benchSnow, 0, 0, 0) : "");
}
function benchOn(run, S) {
  const A = run.af;
  if (propLive(A.bench) && firstBox(A.bench)) return A.bench;
  if (propLive(A.bench)) { DECOR.retire(A.bench); if (propLive(A.crate)) DECOR.retire(A.crate); }
  const cards = DECOR.forDecor(run.owner), own = ownCard(run);
  const c = pickCard(cards, 150, { room: ROOM, own }) || pickCard(cards, 96, { own });
  if (!c) return (A.bench = null);
  const el = c.el;
  A.bench = run.decorate({
    id: "bench", zone: "centre-top", at: 0.5, w: S.bench.w, h: S.bench.h, inset: 8, sink: 2, pick: onCardEl(el), grow: fadeIn, leave: fadeOut,
    data: { tools: 4, top: 1, el }, draw: drawBench,
  });
  A.crate = run.decorate({
    id: "crate", zone: "centre-top", at: Math.min(0.95, 0.5 + (S.bench.w / 2 + 4 + S.crate.w / 2) / c.width), follow: A.bench, w: S.crate.w, h: S.crate.h, sink: 2, pick: onCardEl(el), grow: fadeIn, leave: fadeOut,
    draw: (box) => { box.el.innerHTML = frameHtml(sprites().crate, 0, 0, 0); },
  });
  return A.bench;
}

// ---- the cast
function person(X, C, who, o = {}) {
  const { S, run } = X, kid = isKid(who), look = o.indoor ? LOOKS.of(X.ctx, { indoor: true }) : X.look, k = look.hurry ? LOOKS.HURRY : 1;
  const dress = (el) => LOOKS.dress(run, el, look, {
    // the umbrella's shaft in the front hand, clear of the face
    umbrella: kid ? [2, -18] : [6, -14], strips: { snow: S[who + "Snow"], shades: kid ? S.kidShades : S.grownShades },
    glow: kid ? 48 : 60, mouth: kid ? [6, 9] : [8, 10],
  });
  const a = C.actor(S[who], WHO[who].name, { speed: (o.speed || 56) * k, cycle: 480 / k, dress });
  a.who = who;
  return a;
}
// A small picture bubble over a figure's head, faded in (op: how clear).
function bubble(X, a, f, op = 1) {
  const sp = X.S.bubble, el = wearFrame(a.el, sp, Math.round(a.w / 2 - 6), 6 - sp.h, "bubble", f);
  X.run.fx(el, [{ opacity: 0 }, { opacity: op }], { duration: 400, fill: "forwards" });
  return el;
}
function fadeTo(X, el, op, ms = 400) {
  if (!el || !el.isConnected) return;
  const an = X.run.fx(el, [{ opacity: +getComputedStyle(el).opacity }, { opacity: op }], { duration: ms, fill: "forwards" });
  if (!op) an.finished.then(() => el.remove(), () => el.remove());
}
// Laugh marks rising from each head, two a laugh.
function marks(X, list) {
  for (const a of list) for (const t of [0, 550]) rise(X.run, a.el, X.S.marks, a.w / 2 + a.d * 7, 4, { up: 14, ms: 1200, dx: a.d * 5, delay: t });
}
// Laughing together (the frames each figure laughs in, stepped), with the marks.
function laugh(X, list, ms = 1600) {
  marks(X, list);
  return $(X.C.hold(list.map((a) => [a, isKid(a.who) ? [KF.giggle, KF.giggle2] : [F.laugh, F.laugh2], a.d]), ms, 260));
}
const pose = (X, a, f, d = a.d) => X.C.pose(a, f, d);
const wait = (X, ms) => $(X.C.wait(ms));
const fadeAway = (X, a, ms = 600) => $(X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms));
// Something carried in the hand (the toolbox, the box, the paper): a
// picture pinned at the front hand, or the back one under an umbrella.
function carry(X, a, sp, f = 0, high = false) {
  const wet = !!a.el.querySelector('[data-look="umbrella"]');
  const x = wet ? Math.round(a.w / 2 - sp.w - 2) : Math.round(a.w / 2 + 2), y = (high ? 12 : 20) + (wet ? 2 : 0);
  return wearFrame(a.el, sp, x, y, "prop", f);
}

// ---- where a scene plays: a leg (a card's top, or the bottom edge of the
// screen) and how a figure comes and goes on it
const flip = (L) => ({ ...L, x0: L.x1, x1: L.x0 });
function onEdge(side) { const L = edgeLeg(side, -40); return { ...L, from: side > 0 ? -30 : innerWidth + 30 }; }
// A figure comes onto the leg at its start (dropped in; at x0 instead, when
// given) and walks to x.
async function arrive(X, a, L, x, d = legDir(L), x0 = L.x0) {
  const { C } = X;
  if (C.tied) await $(C.drop(a, L, x0, d));
  else C.place(a, L.from, L.y, d);
  return $(C.walk(a, C.tied ? L : null, x));
}
// A figure walks off the leg the way d goes.
async function depart(X, a, L, d) {
  const { C } = X, end = d === legDir(L) ? L.x1 : L.x0;
  if (C.tied) { await $(C.walk(a, L, end)); return $(C.exit(a, d)); }
  return $(C.walk(a, null, d > 0 ? innerWidth + 40 : -40));
}
// The bench's stage: the route to its card (or the bottom edge), the places
// round the bench: the old hand on the near side (where the route comes
// in), the mate behind him, the newest on the far side.
function benchStage(X) {
  const { run, bench, side } = X, b = bench && firstBox(bench), el = b && bench.data.el;
  const r = el && routeToCard(run, el, side, { room: ROOM });
  let st;
  if (r && r.legs.length) {
    const L = r.legs[r.k];
    stretchLeg(L, L.x0 - legDir(L) * 400, L.x1 + legDir(L) * 400, 8);
    st = { tied: true, legs: r.legs, k: r.k, L, x0: b.x, x1: b.x + b.w, el };
  } else {
    const L = onEdge(side), mid = innerWidth / 2;
    st = { tied: false, legs: null, k: 0, L, x0: mid - 32, x1: mid + 32, el: null };
  }
  const d = legDir(st.L), at = (x) => onLeg(st.L, x);
  st.d = d;
  st.hand = at(d > 0 ? st.x0 - 14 : st.x1 + 14);
  st.mate = at(st.hand - d * 26);
  st.rookie = at(d > 0 ? st.x1 + 14 : st.x0 - 14);
  return st;
}
// The old hand walks in along the route to his place (the one slip on ice
// is his, slip false: none), or along the bottom edge.
async function walkIn(X, st, a, x, slip = true) {
  const { C } = X;
  if (!st.tied) { C.place(a, st.L.from, st.L.y, st.d); return $(C.walk(a, null, x)); }
  const m = { a };
  slip = slip && X.look.slip && SLIPS.includes(a.who) ? { on: true } : null;
  return $(walkRoute(C, st.legs, m, st.k, x, { slip: () => !!slip && slip.on && !(slip.on = false) }));
}
const stepIn = (X, st, a, x, d, f = F.stand) => routeStepIn({ C: X.C, L: st.L }, a, x, d, 700, st.L.y, f);
const stepOut = (X, st, a, d) => routeStepOut({ C: X.C, L: st.L }, a, d, 20);
function bench(X, data) { if (X.bench) propSet(X.run, X.bench, data); }

// ---- the scenes at the bench
// The small hours: the old hand hangs the tools up by lamplight and stops at
// the bare hook; the tool that does not exist comes to mind, and he grins.
async function board(X) {
  const st = benchStage(X);
  return castPass(X.run, { side: X.side, legs: st.legs, stand: F.stand }, async (C) => {
    X.C = C;
    const hand = person(X, C, "hand");
    await walkIn(X, st, hand, st.hand);
    pose(X, hand, F.stand, st.d);
    for (let n = 1; n <= 4; n++) {
      pose(X, hand, F.hold, st.d);
      await wait(X, 450);
      bench(X, { tools: n });
      pose(X, hand, F.stand, st.d);
      await wait(X, 450);
    }
    pose(X, hand, F.point, st.d);
    const b = bubble(X, hand, BUBBLES.wrench);
    await wait(X, 1600);
    nod(X.run, hand);
    pose(X, hand, F.stand, st.d);
    await wait(X, 500);
    marks(X, [hand]);
    await $(C.hold([[hand, ENDS.board, st.d]], 1300));
    fadeTo(X, b, 0);
    pose(X, hand, F.stand, st.d);
    await wait(X, 600);
    await stepOut(X, st, hand, -st.d);
  });
}
// The errand: the old hand points at the bare hook; the newest takes the
// toolbox and searches the cards, comes back empty-handed; the two grin,
// and he laughs with them.
async function errand(X) {
  const st = benchStage(X), { run, S, P } = X;
  // the search: out from the bench's card (or along the bottom edge), a stop on each card, then back
  const fromBench = (ls) => (ls[0].c && ls[0].c.el === st.el ? ls.length : 0);
  let out = st.tied ? routeVia(run, { side: st.d, start: st.el, max: 3, room: ROOM, score: fromBench, enough: 3, tries: 6 }) : null;
  if (st.tied && !(out && out[0].c && out[0].c.el === st.el)) out = [st.L];
  const stops = [];
  if (out && st.tied) {
    for (let g = 1; g < out.length; g++) stops.push({ g, x: (out[g].x0 + out[g].x1) / 2 });
    if (stops.length < P.search) stops.unshift({ g: 0, x: out[0].x1 });
  } else {
    out = [st.L];
    stops.push({ g: 0, x: onLeg(st.L, innerWidth / 2 + st.d * innerWidth * 0.34) });
  }
  const search = stops.slice(0, P.search), last = search[search.length - 1].g;
  return castPass(run, { side: X.side, legs: st.legs, stand: F.stand }, async (C) => {
    X.C = C;
    const rookie = person(X, C, "rookie"), mate = person(X, C, "mate"), hand = person(X, C, "hand");
    const box = C.actor(S.toolbox, WHO.toolbox.name);
    box.el.style.opacity = "0";
    bench(X, { top: 1 });
    await Promise.all([stepIn(X, st, rookie, st.rookie, -st.d), C.wait(300).then((ok) => ok && stepIn(X, st, mate, st.mate, st.d))]);
    await walkIn(X, st, hand, st.hand);
    pose(X, hand, F.point, st.d);
    let b = bubble(X, hand, BUBBLES.wrench);
    await wait(X, 1500);
    nod(run, rookie);
    pose(X, hand, F.stand, st.d);
    fadeTo(X, b, 0);
    await wait(X, 500);
    bench(X, { top: 0 });
    carry(X, rookie, S.toolbox);
    b = bubble(X, rookie, BUBBLES.wrench);
    const m = { a: rookie, g: 0 };
    let op = 1;
    for (const s of search) {
      await $(walkRoute(C, out, m, s.g, s.x, {}));
      const d = rookie.d, L = out[m.g];
      propDrop(rookie);
      C.place(box, onLeg(L, rookie.x + d * 15), L.y, d);
      box.el.style.opacity = "1";
      pose(X, rookie, F.bend, d);
      await wait(X, 850);
      pose(X, rookie, F.stand, d);
      await wait(X, 150);
      pose(X, rookie, F.shrug, d);
      fadeTo(X, b, (op -= 0.22), 300);
      await wait(X, 700);
      box.el.style.opacity = "0";
      carry(X, rookie, S.toolbox);
      pose(X, rookie, F.stand, d);
    }
    // back along the same cards to the bench
    const back = out.slice(0, last + 1).reverse().map(flip);
    await $(walkRoute(C, back, { a: rookie, g: 0 }, back.length - 1, st.rookie, {}));
    pose(X, rookie, F.stand, -st.d);
    propDrop(rookie);
    bench(X, { top: 1 });
    await wait(X, 400);
    pose(X, rookie, F.shrug, -st.d);
    await $(C.hold([[hand, F.laugh, st.d], [mate, F.laugh, st.d]], 1000));
    fadeTo(X, b, 0, 250);
    pose(X, rookie, F.stand, -st.d);
    await wait(X, 300);
    await laugh(X, [rookie, hand, mate], 1400);
    // the old hand goes round to him, a hand on his shoulder, all still laughing
    await $(C.walk(hand, st.tied ? st.L : null, onLeg(st.L, rookie.x + st.d * 18)));
    pose(X, hand, F.shoulder, -st.d);
    marks(X, [rookie, mate]);
    await $(C.hold([[rookie, ENDS.errand, -st.d], [mate, [F.laugh, F.laugh2], st.d]], 1500, 260));
    await Promise.all([fadeAway(X, hand), C.wait(200).then((ok) => ok && fadeAway(X, rookie)), C.wait(400).then((ok) => ok && fadeAway(X, mate))]);
  });
}
// The evening: the newest brings the old hand the tool, wrapped; the box
// is opened on the bench, empty; the tool that does not exist rises out of
// it; all three laugh.
async function boxScene(X) {
  const st = benchStage(X), { run, S, P } = X;
  return castPass(run, { side: X.side, legs: st.legs, stand: F.stand }, async (C) => {
    X.C = C;
    const hand = person(X, C, "hand"), mate = person(X, C, "mate"), rookie = person(X, C, "rookie");
    bench(X, { top: 0 });
    await stepIn(X, st, mate, st.mate, st.d);
    await walkIn(X, st, hand, st.hand, slipsIn("box", "hand"));
    pose(X, hand, F.stand, st.d);
    await stepIn(X, st, rookie, st.rookie, -st.d);
    const held = carry(X, rookie, S.wrapped, P.wind ? 1 : 0, true);
    pose(X, rookie, F.hold, -st.d);
    if (!st.tied) await $(C.walk(rookie, null, onLeg(st.L, st.hand + st.d * 22)));
    pose(X, rookie, F.hold, -st.d);
    const b = bubble(X, rookie, BUBBLES.wrench);
    await wait(X, 1200);
    await $(C.hold([[hand, F.bend, st.d], [mate, F.bend, st.d]], 900));
    pose(X, hand, F.stand, st.d); pose(X, mate, F.stand, st.d);
    const top = X.bench && firstBox(X.bench), y0 = rookie.y - 22;
    if (st.tied && top) {
      // he sets it on the bench; it opens: nothing inside
      held.remove();
      const to = { x: top.x + (ON_BENCH + 5) * 2, y: top.y + 18 };
      await $(C.toss(S.wrapped, 0, { x: rookie.x - st.d * 10, y: y0 }, to, 14, 600));
      pose(X, rookie, F.stand, -st.d);
      bench(X, { top: 2 });
      await wait(X, 700);
      pose(X, hand, F.bend, st.d);
      bench(X, { top: 3 });
      fadeTo(X, b, 0);
      rise(run, run.stage, S.ghost, to.x, to.y - 6, { up: 20, ms: 1800, dx: 0, clear: true });
    } else {
      // no bench under them: the old hand takes it and opens it in his hands
      held.remove();
      pose(X, rookie, F.stand, -st.d);
      pose(X, hand, F.hold, st.d);
      const inHand = carry(X, hand, S.wrapped, 0, true);
      await wait(X, 700);
      setFrame(inHand, S.wrapped, 2);
      fadeTo(X, b, 0);
      const at = onActor(hand, [hand.w / 2 + 8, 12]);
      rise(run, run.stage, S.ghost, at.x, at.y, { up: 20, ms: 1800, dx: 0, clear: true });
    }
    await wait(X, 1400);
    pose(X, hand, F.stand, st.d);
    await wait(X, 300);
    await laugh(X, [hand, mate, rookie], 1400);
    if (st.tied) await $(C.walk(rookie, st.L, onLeg(st.L, st.hand + st.d * 16)));
    pose(X, rookie, F.shoulder, -st.d);
    marks(X, [hand]);
    await $(C.hold([[hand, ENDS.box, st.d], [mate, [F.laugh, F.laugh2], st.d]], 1400, 260));
    await Promise.all([fadeAway(X, rookie), C.wait(200).then((ok) => ok && fadeAway(X, hand)), C.wait(400).then((ok) => ok && fadeAway(X, mate))]);
  });
}
// The paper at dawn, the phone in the evening (indoors): the mate on the
// crate reads something unlikely (a bicycle with square wheels), lowers it,
// laughs, and holds it out to the old hand, who laughs too.
function reads(thing) {
  return (X) => {
    const st = benchStage(X), { run, S } = X, cb = st.tied && propLive(run.af.crate) && firstBox(run.af.crate);
    return castPass(run, { side: X.side, legs: st.legs, stand: F.stand }, async (C) => {
      X.C = C;
      const mate = person(X, C, "mate", { indoor: true }), hand = person(X, C, "hand", { indoor: true });
      const cx = cb ? cb.x + cb.w / 2 : st.mate, mid = (st.x0 + st.x1) / 2, out = Math.sign(cx - mid) || -st.d;
      let hx = onLeg(st.L, cx + out * 30);
      if (Math.abs(hx - cx) < 20) hx = onLeg(st.L, cx - out * 30);
      const face = Math.sign(hx - cx) || 1;
      if (!cb) { const seat = C.actor(S.crate, WHO.seat.name); await routeStepIn({ C, L: st.L }, seat, cx, 1, 500, st.L.y, 0); }
      const phone = thing === "phone";
      // the phone's small glow comes in with the figure
      if (phone) mate.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(10, Math.round(mate.w / 2 + 7), 17, { opacity: 0.5, attrs: 'data-look="glow-phone"' }));
      await stepIn(X, st, mate, cx, face, phone ? F.phone : F.read);
      let held = null;
      if (phone) held = carry(X, mate, S.phone, 0, true);
      await wait(X, 1400);
      const b = bubble(X, mate, BUBBLES.bicycle);
      await wait(X, 1900);
      if (held) held.remove();
      pose(X, mate, phone ? F.lap : F.lowered, face);
      await wait(X, 1100);
      fadeTo(X, b, 0);
      pose(X, mate, F.stand, face);
      await laugh(X, [mate], 1200);
      await stepIn(X, st, hand, hx, -face);
      pose(X, mate, F.hold, face);
      held = carry(X, mate, phone ? S.phone : S.paper, 0, true);
      await wait(X, 1000);
      held.remove();
      if (phone) fadeTo(X, mate.el.fl.querySelector('[data-look="glow-phone"]'), 0);
      await $(C.hold([[mate, ENDS[thing], face], [hand, [F.laugh2, F.laugh], -face]], 1700, 260));
      marks(X, [mate, hand]);
      await wait(X, 300);
      await Promise.all([fadeAway(X, hand), C.wait(300).then((ok) => ok && fadeAway(X, mate))]);
    });
  };
}

// ---- the children's and the passers-by's tricks (on any card)
// A card for a scene need px wide, with room over it (not the bench's,
// when another will do), or null.
function sceneCard(X, need) {
  const cards = DECOR.forPass(X.run.owner), el = X.bench && X.bench.data.el, o = { room: ROOM, own: ownCard(X.run) };
  return pickCard(cards, need, { ...o, avoid: el ? [el] : [] }) || pickCard(cards, need, o);
}
// The leg on such a card (a castPass with it), or the bottom edge without cards.
function sceneLeg(X, need) {
  const cards = DECOR.forPass(X.run.owner);
  if (cards.length < 2) return { legs: null, L: onEdge(X.side) };
  const c = sceneCard(X, need);
  return c ? { legs: [cardLeg(c, X.side, 14)], L: null, card: c } : null;
}
// The shoelace: one child points at a friend's feet; the laces are tied.
// The friend returns the trick; both giggle and walk on together.
async function lace(X) {
  const s = sceneLeg(X, 110) || { legs: null, L: onEdge(X.side) };
  return castPass(X.run, { side: X.side, legs: s.legs, stand: KF.stand }, async (C, legs) => {
    X.C = C;
    const L = legs ? legs[0] : s.L, d = legDir(L), mid = (L.x0 + L.x1) / 2;
    const a = person(X, C, "kidA", { speed: 50 }), b = person(X, C, "kidB", { speed: 50 });
    const R = L.from != null ? { ...flip(L), from: innerWidth - L.from } : flip(L);
    await Promise.all([arrive(X, a, L, onLeg(L, mid - d * 11), d), C.wait(400).then((ok) => ok && arrive(X, b, R, onLeg(L, mid + d * 11), -d))]);
    pose(X, a, KF.stand, d); pose(X, b, KF.stand, -d);
    await wait(X, 500);
    const trick = async (p, q, dp) => {
      pose(X, p, KF.point, dp);
      await wait(X, 600);
      pose(X, q, KF.look, -dp);
      await wait(X, 1000);
      pose(X, q, KF.stand, -dp); pose(X, p, KF.stand, dp);
      await wait(X, 300);
      return laugh(X, [q, p], 1300);
    };
    await trick(a, b, d);
    await wait(X, 300);
    await trick(b, a, -d);
    pose(X, b, KF.stand, d);
    await wait(X, 300);
    await Promise.all([depart(X, a, L, d), C.wait(250).then((ok) => ok && depart(X, b, L, d))]);
  });
}
// The classroom (indoors): the teacher promises brownies, hands each child
// a brown paper cut-out; they look and giggle; then the real tray.
async function classScene(X) {
  const s = sceneLeg(X, 140) || { legs: null, L: onEdge(X.side) };
  return castPass(X.run, { side: X.side, legs: s.legs, stand: KF.stand }, async (C, legs) => {
    X.C = C;
    const { run, S } = X, L = legs ? legs[0] : s.L, d = legDir(L), len = Math.abs(L.x1 - L.x0);
    const n = len < 200 ? 2 : 3, teacher = person(X, C, "teacher", { indoor: true });
    const kids = KIDS.slice(0, n).map((who) => person(X, C, who, { speed: 52 }));
    const tx = onLeg(L, L.x1 - d * 12), spots = kids.map((k, i) => onLeg(L, tx - d * (30 + i * 22)));
    await stepIn(X, { L }, teacher, tx, -d);
    await Promise.all(kids.map((k, i) => C.wait(i * 450).then((ok) => ok && arrive(X, k, L, spots[i], d)).then((ok) => { if (ok) { pose(X, k, KF.stand, d); LOOKS.inside(k.el); } return ok; })));
    const b = bubble(X, teacher, BUBBLES.brownie);
    await wait(X, 700);
    await $(C.hold(kids.map((k) => [k, KF.cheer, d]), 900));
    kids.forEach((k) => pose(X, k, KF.stand, d));
    const cuts = [];
    for (const k of kids) {
      pose(X, teacher, F.hold, -d);
      const from = onActor(teacher, [teacher.w / 2 + 10, 20]), to = onActor(k, [k.w / 2 + 6, 6]);
      await $(C.toss(S.cutout, 0, from, to, 8, 450));
      pose(X, k, KF.up, d);
      cuts.push(wearFrame(k.el, S.cutout, Math.round(k.w / 2 + 3), 0, "cutout", 0));
      pose(X, teacher, F.stand, -d);
      await wait(X, 250);
    }
    await wait(X, 800);
    fadeTo(X, b, 0);
    await laugh(X, kids, 1400);
    marks(X, [teacher]);
    await $(C.hold([[teacher, [F.laugh, F.laugh2], -d], ...kids.map((k) => [k, ENDS.class, d])], 1100, 260));
    cuts.forEach((c) => c.remove());
    pose(X, teacher, F.hold, -d);
    const tray = carry(X, teacher, S.tray);
    kids.forEach((k) => pose(X, k, KF.stand, d));
    await wait(X, 600);
    await $(C.hold(kids.map((k) => [k, KF.cheer, d]), 1200));
    tray.remove();
    pose(X, teacher, F.stand, -d);
    kids.forEach((k) => LOOKS.inside(k.el, false));
    await Promise.all([...kids.map((k, i) => C.wait(i * 250).then((ok) => ok && depart(X, k, L, -d))), C.wait(600).then((ok) => ok && fadeAway(X, teacher))]);
  });
}
// The purse on a string: a child crouches behind a crate at one end of a
// card with the string; a passer-by bends for the purse and it slides away
// to the crate; the child stands up giggling; the passer-by laughs, waves
// and walks on.
const PURSE_W = 150;
async function purse(X) {
  const { run, S, P } = X, s = sceneLeg(X, PURSE_W);
  if (!s) return errand(X);
  const L0 = s.legs ? s.legs[0] : s.L, d0 = legDir(L0);
  // on the bench's card the child hides behind the bench's own crate
  const shared = s.card && propLive(run.af.crate) && firstBox(run.af.crate);
  let crate = null, own = false;
  if (shared && shared.card.el === s.card.el) crate = run.af.crate;
  else if (s.card) {
    own = true;
    crate = run.decorate({
      id: "purse-crate", zone: d0 > 0 ? "top-right" : "top-left", slide: false, inset: 18, w: S.crate.w, h: S.crate.h, sink: 2, pick: onCardEl(s.card.el), grow: fadeIn, leave: fadeOut,
      draw: (box) => { box.el.innerHTML = frameHtml(sprites().crate, 0, 0, 0); },
    });
  }
  const ok = await castPass(run, { side: X.side, legs: s.legs, stand: F.stand }, async (C, legs) => {
    X.C = C;
    const L = legs ? legs[0] : s.L, d = legDir(L), cb = crate && firstBox(crate);
    const cx = cb ? cb.x + cb.w / 2 : onLeg(L, L.x1 - d * 30);
    if (!cb) { const seat = C.actor(S.crate, WHO.seat.name); await routeStepIn({ C, L }, seat, cx, 1, 400, L.y, 0); }
    const kid = person(X, C, "kidC"), walker = person(X, C, "walker", { speed: 50 }), pu = C.actor(S.purse, WHO.purse.name);
    const kx = onLeg(L, cx + d * 16), px0 = onLeg(L, cx - d * 84), pend = cx - d * 14;
    await stepIn(X, { L }, kid, kx, -d, KF.crouch);
    C.place(pu, px0, L.y, 1);
    await $(C.move(pu.el, [{ ...C.at(pu, px0, L.y), opacity: 0 }, { ...C.at(pu, px0, L.y), opacity: 1 }], 400));
    // the string from the child's hands to the purse, shortened as it is pulled
    const hand = onActor(kid, [kid.w / 2 + 7, 24]), len = Math.max(4, Math.abs(px0 - hand.x) - 5);
    kid.el.fl.insertAdjacentHTML("beforeend", `<div data-look="string" style="position:absolute;left:${Math.round(kid.w / 2 + 7)}px;top:24px;width:${Math.round(len)}px;height:2px;background:#5a4636;transform-origin:0 50%"></div>`);
    const string = kid.el.fl.lastElementChild;
    const pull = async (to, ms) => {
      const from = pu.x, l0 = Math.abs(from - hand.x) - 5, l1 = Math.max(2, Math.abs(to - hand.x) - 5);
      run.fx(string, [{ transform: `scaleX(${l0 / len})` }, { transform: `scaleX(${l1 / len})` }], { duration: ms, fill: "forwards", easing: "ease-in" });
      pu.x = to;
      return $(C.move(pu.el, [C.at(pu, from, L.y), C.at(pu, to, L.y)], ms, "ease-in"));
    };
    await arrive(X, walker, L, onLeg(L, px0 - d * 13), d, onLeg(L, px0 - d * 100));
    pose(X, walker, F.stand, d);
    await wait(X, 500);
    const slides = P.slides > 1 ? [px0 + d * 16, pend] : [pend];
    for (const [i, to] of slides.entries()) {
      if (i) { await $(C.walk(walker, L, onLeg(L, pu.x - d * 13))); pose(X, walker, F.stand, d); await wait(X, 300); }
      pose(X, walker, F.bend, d);
      await wait(X, 450);
      await pull(to, i === slides.length - 1 ? 650 : 300);
      await wait(X, 400);
      pose(X, walker, F.stand, d);
      await wait(X, 500);
    }
    string.remove();
    pu.el.style.opacity = "0";
    pose(X, kid, KF.up, -d);
    wearFrame(kid.el, S.purse, Math.round(kid.w / 2 + 3), 0, "purse", 0);
    await laugh(X, [kid], 900);
    await laugh(X, [walker, kid], 1500);
    pose(X, walker, F.shoulder, d);
    pose(X, kid, KF.up, -d);
    await wait(X, 800);
    await $(C.hold([[walker, ENDS.purse, d]], 700, 260));
    await Promise.all([depart(X, walker, L, d), C.wait(900).then((go) => go && fadeAway(X, kid))]);
  });
  if (crate && own) DECOR.retire(crate);
  return ok;
}

// ---- one sequence
const SCENES = { board, errand, paper: reads("paper"), phone: reads("phone"), box: boxScene, class: classScene, lace, purse };
async function play(run, ctx) {
  const S = sprites(), A = run.af || (run.af = { k: 0, bench: null, crate: null });
  const k = A.k++, side = Math.floor(k / 2) % 2 ? -1 : 1;
  if (!(await run.settle(1500))) return;
  const P = plan(ctx), scene = sceneAt(P, k), b = benchOn(run, S);
  if (b) propSet(run, b, benchFor(scene));
  await SCENES[scene]({ run, S, ctx, P, side, look: LOOKS.of(ctx), bench: b });
  return run.sleep(1200 + Math.random() * 600);
}

defineSeason({
  id: "april-fools-day-us",
  name: "April Fools' Day",
  since: "0.3.2",
  cultures: ["usa"],
  region: "nationwide",
  date: DATE.fixed(4, 1),
  // One day: the sources date no preparation and nothing after it.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the newest workmate", select: '[data-sf-actor="rookie"]' },
    decor: { name: "the workbench", id: "bench", min: 1 },
  },
  internals: {
    ART, sprites, plan, sceneAt, benchFor, WHO, F, KF, GROWN, CHILD, TINTS, PEOPLE, KIDS, BUBBLES, BUBBLE, TARGET, ENDS, SLIPS, slipsIn, CELL_SCENES,
    TOOLS, TOP, CUTOUT, TOOLBOX, WRAPPED, HOOK, benchRows,
  },
});
} // end of the show's own code
}

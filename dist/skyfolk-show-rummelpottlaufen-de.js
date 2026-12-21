// Skyfolk 0.3.2, show file "rummelpottlaufen-de": built from src/seasons/rummelpottlaufen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "rummelpottlaufen-de";
export const helpers = ["doors","route","spots","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, KF, LOOKS, NAMES, PAL, STOP, WILD, breath, cardLeg, cardSpots, castPass, defineSeason, edgeLeg, evening, follow, frameEl, grid, hl, houseFront, keepChoice, lampsLit, lazyArt, line, onActor, out, pen, px, setFrame, smallHours, snowTop, spotFrame, steadyGlowHtml, sway, upperCards, wearFrame, windOf } = K;
{ // the show's own code
// rummelpottlaufen-de: Rummelpottlaufen, 31 Dec at dusk and after dark (masked children come to a house front on the cards: one rubs the reed of the Rummelpott, a pot with a skin over it, until it growls; they sing; the door opens, sweets go into the bag, a happy new year is wished and they go on to the next house; no lead-up, no afterglow)
//
// The custom of northern Germany (Schleswig-Holstein, Lower Saxony): on the
// evening of New Year's Eve children in home-made masks and odd clothes go
// from door to door, say their rhymes and sing to the growl of the
// Rummelpott, and are thanked with sweets. Here: the house fronts stand on
// cards (a cardSpots decoration, the door's frame is the story's state); a
// troop of children comes in on the card beside the house and stands in a
// line facing the door, never on it and never on one another; one sequence
// is the whole round (they arrive, the pot is rubbed and growls, they sing,
// the door opens, three sweets into the bag, a wish, the troop walks on and
// hops down off the card's end at the side opposite the one it came on at,
// where the next round comes from), so a
// visitor who looks once sees all of it. The growl and the song are
// drawn as small marks, never as letters. At night a fourth child with a
// pole of tin lids joins (one source: a small beat) and there are two houses.
// With no cards to walk on the house stands on the bottom edge of the screen.
// The small hours of the 31st (before its dawn) are not the evening of the
// rounds, but the core finds the show due then (a part limited to the phase
// night): the quietest scene plays, the house with its door shut and the
// troop only walking away from it.
// Weather: hoods over the masks in rain, the wet skin growls in one line; one
// umbrella for the clapper; snow on the heads; breath in a frost and one slip
// on the walk in; the scarf ends in the wind; a storm shortens the round (a
// short rub and song, the door ajar); in fog the marks are fainter.

// ---- art
const RP_PAL = {
  ...PAL,
  m: "#f4e8c8", M: "#dcc596", i: "#e6d0ec", j: "#f1eec0", q: "#5b3a22", p: "#f0a8b4", O: "#e8862e", Y: "#d9a82e", z: "#e3c35a", x: "#c2653a", X: "#9a4a28",
  h: "#a9573f", H: "#8a4332", B: "#8d8a85", t: "#8d8a85", G: "#f1ede4", D: "#2f6b4f", Q: "#6b5a8a", W: "#ffd98a",
}; // m cream card, i lilac card, q the householder's hair, p nose, O paper nose, Y mustard, z straw, x clay, X clay shade, h brick, H its shade, W lit window

// The legs (12 wide, three rows; L trousers, F shoes): walk 0-3, jump 4, slip 5, stand 6.
const LEGS = [
  ["...LL..LL...", "..LL....LL..", ".FFF....FFF."], ["....LLLL....", "....LLLL....", "....FFFFF..."],
  ["...LL..LL...", "...LL...LL..", "..FFF...FFF."], ["....LLLL....", "....LL.LL...", "....FFFFF..."],
  ["...LL.LL....", "..LL....LL..", "..FF.....FF."], [".LL......LL.", "LL........LL", "FF........FF"],
  ["...LL..LL...", "...LL..LL...", "..FFF..FFF.."],
];
// The heads: rows 0-8, a home-made mask each, pale card colours, eye holes small, the mouth always smiling.
const HEADS = {
  cat: ["............", "...m....m...", "...mm..mm...", "...mmmmmm...", "...mkmmkm...", "..kmmppmmk..", "...mkmmkm...", "...mmkkmm...", "............"],
  smile: ["............", "....rrrr....", "...rrrrrr...", "...wwwwww...", "...wkwwkw...", "...wwOOww...", "...wkwwkw...", "...wwkkww...", "............"],
  crown: ["............", "...y.yy.y...", "...yyyyyy...", "...iiiiii...", "...ukuuku...", "...iiiiii...", "...ikiiki...", "...iikkii...", "............"],
  beak: ["............", "...uuuu.....", "..uuuuuu....", "..jjjjjj....", "..jkjjkjj...", "..jjjjjOOO..", "..jkjjkjOO..", "..jjkkjj....", "............"],
};
// Arms: [x, y, c] (c "J" the coat, "s" a hand), the shoulder row 9.
const ARMS = {
  down: [[2, 9, "J"], [2, 10, "J"], [2, 11, "s"], [9, 9, "J"], [9, 10, "J"], [9, 11, "s"]],
  sing: [[1, 10, "J"], [1, 11, "s"], [10, 10, "J"], [10, 11, "s"]],
  cheer: [[2, 9, "J"], [1, 8, "J"], [1, 7, "s"], [9, 9, "J"], [10, 8, "J"], [10, 7, "s"]],
  clap: [[2, 9, "J"], [2, 10, "J"], [3, 11, "s"], [9, 9, "J"], [10, 10, "J"], [10, 11, "s"]],
  slip: [[1, 9, "J"], [0, 9, "s"], [10, 9, "J"], [11, 9, "s"]],
};
const POSES = ["down", "down", "down", "down", "cheer", "slip", "down", "sing", "cheer", "down", "down", "down", "down", "clap", "down"];
// The legs of each of the 15 frames: walk 0-3, jump 4, slip 5, stand 6, then stands.
const FRAME_LEGS = [0, 1, 2, 3, 4, 5, 6, 6, 4, 6, 6, 6, 6, 6, 6];
// Frames: 0-3 walk, 4 jump, 5 slip, 6 stand, 7 sing, 8 cheer, 9 raise the bag, 10-12 rub the reed, 13 clap, 14 bang the pole.
const KIDS = {
  pot: { W: 16, head: "cat", J: "Q", J2: "b", sc: "u", pc: "r", L: "u", F: "a" },
  bag: { W: 14, head: "smile", J: "e", J2: "a", sc: "r", pc: "Y", L: "b", F: "k" },
  clap: { W: 12, head: "crown", J: "u", J2: "a", sc: "y", pc: "r", L: "a", F: "k" },
  fid: { W: 14, head: "beak", J: "r", J2: "d", sc: "w", pc: "Y", L: "e", F: "a" },
};
// the leader's name, written out for the self-test's conformance check
const LEADER = { name: "pot-child" };
const NAMES = { pot: LEADER.name, bag: "bag-child", clap: "clapper", fid: "fiddler" };
const kidFrame = (k, f) => {
  const g = grid(k.W, 17), [P, H] = pen(g), pose = POSES[f];
  HEADS[k.head].forEach((row, y) => [...row].forEach((c, x) => { if (c !== "." && x < k.W) P(x, y, c); }));
  H(3, 8, 8, k.sc);
  for (let y = 9; y <= 13; y++) H(3, 8, y, y === 13 ? k.J2 : k.J);
  P(4, 11, k.pc); P(5, 11, k.pc);
  const arms = f >= 10 && f <= 12 && k === KIDS.pot ? [[2, 9, "J"], [2, 10, "J"], [3, 11, "J"]] : ARMS[pose];
  for (const [x, y, c] of arms) P(x, y, c === "J" ? k.J : "s");
  LEGS[FRAME_LEGS[f]].forEach((row, i) => [...row].forEach((c, x) => { if (c !== ".") P(x, 14 + i, c === "L" ? k.L : k.F); }));
  if (k === KIDS.pot) { // the Rummelpott held at the chest: a cream skin over a clay pot, a straw reed 7 px above it
    H(8, 14, 9, "m"); H(7, 15, 10, "m"); H(7, 15, 11, "a");
    for (let y = 12; y <= 13; y++) { H(7, 14, y, "x"); P(15, y, "X"); }
    H(8, 14, 14, "x"); H(9, 13, 15, "X");
    for (let y = 2; y <= 8; y++) P(11, y, "z");
    P(6, 12, "s"); P(6, 13, "s"); // the left hand on the pot
    if (f >= 10 && f <= 12) { // the right hand moving up and down the reed
      const hy = [4, 6, 8][f - 10];
      for (let y = hy + 1; y <= 9; y++) P(9, y, k.J);
      P(10, hy, "s");
    } else { P(9, 9, k.J); P(10, 8, "s"); }
  }
  if (k === KIDS.bag) { // the sack held in front, its mouth open; raised in frame 9
    const sy = f === 9 ? 6 : 10;
    H(10, 13, sy, "a");
    for (let y = sy + 1; y <= sy + 5; y++) H(9, 13, y, "l");
    H(10, 12, sy + 5, "b");
    P(9, sy + 1, "s"); P(9, sy + 2, k.J);
    if (f === 9) { P(9, 9, k.J); P(9, 8, "s"); P(10, 9, k.J); }
  }
  if (k === KIDS.fid) { // a pole of tin lids, banged on the ground in frame 14
    const up = f === 14 ? 2 : 0;
    for (let y = 0; y <= 16; y++) P(12, y - up < 0 ? 0 : y - up, "a");
    for (const y of [1, 3, 9, 11]) { P(11, y - up, "B"); P(13, y - up, "B"); }
    P(11, 11 - up, "s");
    if (f === 14) P(11, 12, "s");
  }
  return out(g);
};
const kidFrames = (k) => Array.from({ length: 15 }, (_, f) => kidFrame(k, f));
const KID = Object.fromEntries(Object.entries(KIDS).map(([n, k]) => [n, kidFrames(k)]));
// The hood over the mask in rain: coat colour round the head's sides and top, the mask itself left clear (on the ringed grid: one pixel more each side).
// The pot child's hood is one pixel narrower on the reed's side, so the hand on the reed and the reed stay in sight.
const hoodOf = (k) => Array.from({ length: 15 }, () => {
  const g = grid(k.W + 2, 19), [P, H] = pen(g), beak = k.head === "beak";
  const x0 = beak ? 3 : 4, x1 = beak ? 8 : 9, r = k === KIDS.pot ? 1 : 2; // the mask's columns on the ringed grid
  for (let y = 4; y <= 9; y++) if (!(beak && y >= 6 && y <= 7)) { H(x0 - 2, x0 - 1, y, k.J); H(x1 + 1, x1 + r, y, k.J); }
  H(x0 - 1, x1 + 1, 3, k.J);
  return out(g);
});
// The scarf end blowing behind: 4 × 3.
const SCARF = (c) => [[`${c}${c}..`, `.${c}${c}${c}`, `..${c}${c}`]];

// The house front: the doors family's, brick with a green door; the window to its right lit, the bowl of sweets on the step, a lamp over the door.
// 0 shut, 1 ajar, 2 open (the householder holds the bowl), 3 an arm out, 4 a wave; 5-7 the same as 2-4 with the doorway mirrored.
const flipDoor = (rows) => rows.map((r, y) => (y < 2 ? r : r.slice(0, 3) + [...r.slice(3, 15)].reverse().join("") + r.slice(15)));
const withExtras = (rows) => rows.map((r, y) => {
  const a = [...r], put = (x, c) => { a[x] = c; };
  if (y >= 5 && y <= 8) { put(15, "W"); put(16, "W"); }
  if (y === 4 || y === 9) { put(15, "G"); put(16, "G"); }
  if (y === 2) { put(8, "y"); put(9, "y"); }
  if (y === 16) { put(0, "r"); put(1, "y"); put(2, "r"); }
  if (y === 17) { put(0, "b"); put(1, "b"); put(2, "b"); put(3, "b"); }
  return a.join("");
});
const HOUSE0 = [0, 1, 2, 3, 4].map((f) => withExtras(houseFront(f, { shade: "H", bowl: "b", dress: (g) => { for (let y = 11; y <= 16; y++) hl(g, 8, 10, y, "Q"); } })));
const HOUSE = [...HOUSE0, ...HOUSE0.slice(2).map(flipDoor)];
const HOUSE_LAMP = [17, 5]; // the lamp over the door, in px from the picture's top left

// The marks: the growl (low wavy lines rolling out; 0, 1 two lines, 2, 3 one line: a wet skin, the pole of lids), the song (a note), a sweet.
const GROWL = [
  ["..yy...yy..", ".y..y.y..y.", "y....y....y", "...........", "..yy...yy..", ".y..y.y..y.", "y....y....y"],
  ["..yy...yy..", "y..y.y..y..", "....y....y.", "...........", "y.yy...yy.y", "...y.y.y...", "....y.y...."],
  ["..yy...yy..", ".y..y.y..y.", "y....y....y", "...........", "...........", "...........", "..........."],
  ["..yy...yy..", "y..y.y..y..", "....y....y.", "...........", "...........", "...........", "..........."],
];
const NOTE = [
  ["...yy.", "...y.y", "...y..", "...y..", ".yyy..", "yyyy..", ".yy..."],
  ["...y..", "...yy.", "...y.y", "...y..", ".yyy..", "yyyy..", ".yy..."],
];
const SWEET = [["w.rr.w", "wwrrww", "w.rr.w"], ["w.uu.w", "wwuuww", "w.uu.w"], ["w.yy.w", "wwyyww", "w.yy.w"]];
const light = (rows) => rows.map((r) => r.split("y").join("m"));

const art = (frames, o) => ({ frames, pal: RP_PAL, ...o });
const over = (frames) => art(frames, { ring: false });
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const ART = {
  ...Object.fromEntries(Object.keys(KIDS).flatMap((n) => [[n, art(KID[n])], [`${n}Snow`, over(snowOf(KID[n]))], [`${n}Hood`, over(hoodOf(KIDS[n]))]])),
  house: art(HOUSE),
  growl: art(GROWL), growlLight: art(GROWL.map(light)), note: art(NOTE), noteLight: art(NOTE.map(light)), sweet: art(SWEET),
  scarfR: art(SCARF("r"), { ring: false }), scarfU: art(SCARF("u"), { ring: false }), scarfY: art(SCARF("y"), { ring: false }), scarfW: art(SCARF("w"), { ring: false }),
};
const sprites = lazyArt(ART);
const SCARF_OF = { pot: "scarfU", bag: "scarfR", clap: "scarfY", fid: "scarfW" };
// What each frame is.
const KF = { stand: 6, slip: 5, sing: 7, cheer: 8, raise: 9, rub: [10, 11, 12, 11], clap: 13, bang: 14 };
const HOUSE_FRAME = { shut: 0, ajar: 1, open: 2, arm: 3, wave: 4 };
// the decoration's name, written out for the self-test's conformance check
const HOUSE_DECOR = { id: "rp-house" };

// ---- the story's choices (pure; the unit tests check it)
//   scene: door (dusk), rounds (night, after dark), leaving (the small hours of the 31st:
//   the door shut, the troop walking away) or none (the phases of the day, when the show is not due).
//   kids: the troop in order, nearest the door first; houses: how many house fronts stand on cards.
function plan(ctx) {
  const wild = WILD(ctx.family), f = ctx.family, wet = f === "rain" || f === "storm", small = smallHours(ctx);
  const scene = small ? "leaving" : ctx.phase === "dusk" ? "door" : ctx.phase === "night" ? "rounds" : "none";
  const night = scene === "rounds" && !wild;
  return {
    scene,
    kids: night ? ["pot", "bag", "clap", "fid"] : ["pot", "bag", "clap"],
    houses: night ? 2 : 1,
    hurry: wild,
    hood: wet || ctx.family === "exceptional",
    umbrella: wet, // for the clapper alone: the others' hands are full
    marks: wet ? 2 : 4, // the growl's frames: 0-3, or 2-3 alone (one line) for the wet skin
    rub: wild ? 1500 : 2000, // ms of rubbing before the song, 1.5 s at least
    song: wild ? 1800 : 3000,
    door: wild ? "ajar" : "open", // a storm opens the door a hand's width
    lamp: lampsLit(ctx),
    faint: f === "fog", // the marks fainter in the fog
    windy: windOf(ctx) >= 2,
  };
}
// The line-up (pure): the troop stands beside the house, on the side it arrives from when that side has room, else on
// the other; nobody on the house or on another. widths: the troop's widths nearest the door first; the door [x0, x1];
// the walkable range [lo, hi]; pref the side wanted (-1 left of the door, 1 right). → { side, xs, face } or null (fewer than 2 fit).
const SLOT_GAP = 4, DOOR_GAP = 8;
function lineUp(lo, hi, door, widths, pref) {
  const fit = (side) => {
    const room = side < 0 ? door[0] - DOOR_GAP - lo : hi - door[1] - DOOR_GAP;
    let used = 0, n = 0;
    for (const w of widths) { if (used + w > room) break; used += w + SLOT_GAP; n++; }
    return n;
  };
  // the side it arrives from, unless the other holds more of the troop
  const side = fit(pref) >= Math.min(3, widths.length) || fit(-pref) <= fit(pref) ? pref : -pref, n = Math.min(widths.length, fit(side)), xs = [];
  if (n < 2) return null;
  let edge = side < 0 ? door[0] - DOOR_GAP : door[1] + DOOR_GAP;
  for (let i = 0; i < n; i++) { xs.push(edge + (side < 0 ? -widths[i] / 2 : widths[i] / 2)); edge += side * (widths[i] + SLOT_GAP); }
  return { side, xs, face: -side, n };
}

// ---- the house fronts
// The spot of a house on its card and its picture's extent: [x0, x1] and the spot.
const houseSpot = (d, el) => d && !d.dead && d.data.spots.find((s) => s.el === el && s.cx != null);
function housesFor(run, p) {
  const S = sprites(), st = run.rp || (run.rp = { els: new Set(), turn: 0, side: -1 }), cards = DECOR.forPass(run.owner);
  if (cards.length < 2) return null;
  if (!st.d || st.d.dead) {
    let pool = upperCards(cards, 230, 0.85);
    if (pool.length < p.houses) pool = upperCards(cards, 150, 0.85);
    const list = keepChoice(pool, st.els, p.houses);
    if (!list.length) return null;
    const lampAt = HOUSE_LAMP;
    st.d = cardSpots(run, HOUSE_DECOR.id, list.map((c, i) => ({ el: c.el, frac: [0.5, 0.18, 0.82][(st.turn + i) % 3], frame: 0 })), {
      h: S.house.h + 14, sink: 2, sprite: () => S.house,
      drawn: (box, s) => {
        if (!p.lamp) return;
        const left = s.x0 - box.x, top = box.h - S.house.h;
        box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(26, left + lampAt[0], top + lampAt[1], { opacity: 0.9 }));
      },
    });
  }
  return st.d;
}

// ---- the children
function kidActor(X, kind) {
  const { C, S, run, look, P } = X, k = KIDS[kind];
  const a = C.actor(S[kind], NAMES[kind], { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: kind === "clap" && P.umbrella ? [4, -12] : null, strips: { snow: S[`${kind}Snow`] }, mouth: [k.W === 12 ? 6 : 7, 10] });
    if (P.hood) run.wear(el, S[`${kind}Hood`]);
    const sc = wearFrame(el, S[SCARF_OF[kind]], 2, 15, "scarf");
    sway(sc, windOf(X.ctx), { origin: "0% 50%", k: 1.4 });
  } });
  a.el.dataset.sfReach = "2"; // the scarf end turns in the wind, at the neck: it reaches nothing above the head
  C.place(a, -999, X.leg.L.y, 1); // waits off the screen until its turn
  return { kind, a, w: a.w };
}
// A growl or song mark over an actor: a little picture that floats up and fades, moved by translate (so the
// keep-clear net holds it under the strip), at most five alive.
function mark(X, name, a, dx, dy, o = {}) {
  const { run, S, ctx } = X;
  if ((X.alive || 0) >= 5 || !a || !a.el || !a.el.isConnected || a.x < -500) return;
  const sp = S[ctx.dark && S[`${name}Light`] ? `${name}Light` : name], ms = o.ms || 900, up = o.up || 16, drift = X.P.windy ? 10 : 0, top = X.P.faint ? 0.5 : 1;
  const x = Math.round(a.x + dx * (a.d || 1) - sp.w / 2), y = Math.round(Math.max(KEEP.y + 2, a.y - a.h + dy - sp.h));
  const el = frameEl(sp, o.frame || 0, 0, 0, { cls: `rp-${name}` });
  X.alive++;
  run.stage.appendChild(el);
  run.fx(el, [
    { transform: `translate(${x}px,${y}px) scale(.6)`, opacity: 0 },
    { transform: `translate(${x + drift * 0.3}px,${y - Math.min(8, up)}px) scale(1)`, opacity: top, offset: 0.25 },
    { transform: `translate(${x + drift}px,${y - up}px) scale(1)`, opacity: 0 },
  ], { duration: ms, easing: "ease-out", fill: "both" }).finished.then(() => { X.alive--; el.remove(); }, () => { X.alive--; el.remove(); });
}
// Walk in to x1 facing face; with o.slip, slip once on the way (arms out, a slide with a wobble, the feet back).
async function walkIn(X, m, x1, face, o = {}) {
  const { C, leg, run } = X, a = m.a, d = Math.sign(x1 - a.x), hw = a.w / 2 + 2, D = X.door;
  // where the slip starts: 0.4 of the way, but never with the body on the house front (before it, else after it)
  const hits = (p) => D && Math.max(p, p + d * SLIDE) + hw > D[0] && Math.min(p, p + d * SLIDE) - hw < D[1];
  let at = a.x + (x1 - a.x) * 0.4;
  if (hits(at)) at = d > 0 ? D[0] - hw - SLIDE : D[1] + hw + SLIDE;
  if ((at - a.x) * d < 20 || hits(at)) at = d > 0 ? D[1] + hw : D[0] - hw;
  if (o.slip && Math.abs(x1 - a.x) > 80 && (at - a.x) * d >= 20 && (x1 - at - d * SLIDE) * d >= 0 && !hits(at)) {
    if (!(await C.walk(a, leg.L, at))) return false;
    C.pose(a, KF.slip, face);
    run.fx(a.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * face}deg)` })), { duration: 820, easing: "ease-in-out" });
    const x0 = a.x;
    a.x = x0 + face * SLIDE;
    if (!(await C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)")) || !(await C.wait(200))) return false;
  }
  return C.walk(a, leg.L, x1);
}
const SLIDE = 18, SLIP_MS = 1100; // the slide, and what it costs the walk (the next child starts that much later)
// When each child of the troop starts from the same point: the one before has landed and walked
// its own width and a gap away first (none drops onto another). → ms from the start, per child.
function starts(X, kids, slip) {
  const drop = X.leg.card ? Math.min(1000, 450 + X.leg.L.y * 0.6) : 0, out = [];
  let t = 0;
  kids.forEach((m, i) => {
    if (i) t += drop + ((((kids[i - 1].w + m.w) / 2 + SLOT_GAP + 6) / m.a.speed) * 1000) + (i === 1 && slip ? SLIP_MS : 0);
    out.push(Math.round(t));
  });
  return out;
}
// The whole round at one house.
async function round(X, s, set, line) {
  const { C, run, P, S, leg } = X, face = line.face, kids = X.kids;
  // the troop comes from the side the last one went off at (X.from); when the line stands on the other side, it walks
  // on past the house front to its places, the child for the furthest place first
  const from = X.from || line.side, cross = from !== line.side, dir = cross ? -face : face, to = -from; // to: the side it goes off at
  const outer = from < 0 ? leg.lo : leg.hi, out = from < 0 ? leg.lo - 40 : leg.hi + 40;
  const hf = (f) => (f >= 2 && face > 0 ? f + 3 : f);
  const k = X.look.hurry ? LOOKS.HURRY : 1, wet = P.marks === 2;
  kids.forEach((m) => { m.a.speed = 62 * k; });
  // arrive: the first child walks furthest (and on ice slips once); the rest follow one after another from the same side
  const order = cross ? kids.map((m, i) => i).reverse() : kids.map((m, i) => i), at = starts(X, order.map((i) => kids[i]), X.look.slip);
  const arrive = order.map((i, j) => (async () => {
    const m = kids[i];
    if (!(await C.wait(at[j]))) return false;
    const ok = leg.card ? await C.drop(m.a, leg.L, outer, dir) : (C.place(m.a, out, leg.L.y, dir), true);
    if (!ok || !(await walkIn(X, m, line.xs[i], dir, { slip: j === 0 && X.look.slip }))) return false;
    C.pose(m.a, KF.stand, face);
    return true;
  })());
  if ((await Promise.all(arrive)).some((g) => !g)) throw STOP;
  const by = (kind) => kids.find((m) => m.kind === kind), pot = by("pot"), bag = by("bag"), clap = by("clap"), fid = by("fid");
  await $(C.wait(400));
  // the Rummelpott: a hand rubs the reed, the growl rolls out (two lines; one from a wet skin)
  const growl = (n) => (wet ? 2 : 0) + (n % 2);
  for (let t = 0; t < P.rub; t += 520) run.later(t, () => mark(X, "growl", pot.a, 14, -8, { frame: growl(t / 520), up: 14 }));
  await $(C.hold([[pot.a, KF.rub]], P.rub, 260));
  // the song: notes over the singers, the pot still growling, the door opens
  const beats = [C.hold([[pot.a, KF.rub], [bag.a, [KF.sing, KF.stand]], ...(clap ? [[clap.a, [KF.clap, KF.stand]]] : [])], P.song, 340)];
  if (fid) beats.push(C.hold([[fid.a, [KF.bang, KF.stand]]], P.song, 420));
  for (let t = 0; t < P.song; t += 600) {
    run.later(t, () => mark(X, "growl", pot.a, 14, -8, { frame: growl(t / 600), up: 14 }));
    kids.forEach((m, i) => { if (m.kind !== "fid" && (i + t / 600) % 2 === 0) run.later(t + 120, () => mark(X, "note", m.a, 2, -4, { frame: i % 2, up: 18, ms: 1200 })); });
  }
  if (fid) for (let t = 0; t < P.song; t += 840) run.later(t + 200, () => mark(X, "growl", fid.a, 5, fid.a.h, { frame: 2, up: 8 })); // the bang at the pole's foot
  run.later(Math.round(P.song * 0.45), () => set(HOUSE_FRAME.ajar));
  if ((await Promise.all(beats)).some((g) => g === false)) throw STOP;
  const ajar = P.door === "ajar";
  set(ajar ? HOUSE_FRAME.ajar : hf(HOUSE_FRAME.open));
  await $(C.wait(450));
  // the sweets: three into the bag child's open sack
  C.pose(bag.a, KF.raise, face);
  for (let i = 0; i < 3; i++) {
    set(ajar ? HOUSE_FRAME.ajar : hf(HOUSE_FRAME.arm));
    const g = C.actor(S.sweet, "sweet");
    C.pose(g, i);
    C.place(g, s.cx - face * 4, s.y0 + 28, 1);
    const to = onActor(bag.a, [bag.a.w * 0.5 + 6, 8]);
    const ok = await C.lob(g, to.x, to.y + 6, 14, { up: 260, down: 300 });
    g.el.remove();
    if (!ok) throw STOP;
    await $(C.wait(180));
  }
  set(ajar ? HOUSE_FRAME.ajar : hf(HOUSE_FRAME.wave));
  // the wish: everyone hops, notes, the householder waves
  kids.forEach((m) => C.pose(m.a, KF.cheer, face));
  kids.forEach((m, i) => run.later(i * 150, () => mark(X, "note", m.a, 2, -4, { frame: i % 2, up: 20, ms: 1300 })));
  await $(C.wait(P.hurry ? 700 : 1500));
  kids.forEach((m) => C.pose(m.a, KF.stand, face));
  set(HOUSE_FRAME.ajar);
  await $(C.wait(500));
  set(HOUSE_FRAME.shut);
  // on to the next door: the troop goes on the way it came, off at the side opposite the one it came on at
  // (past the house front if it stands before it: the only crossing of the round), the front child first and
  // the others behind it at one pace
  const away = [...kids].sort((u, v) => (v.a.x - u.a.x) * to).map((m, i) => (async () => {
    if (!(await C.wait(i * 600))) return false;
    return goOff(X, m, to);
  })());
  await Promise.all(away);
  return true;
}
// Off at the end of the leg on side d: on a card, a walk to its end and a hop down off it, fading (30 px on and
// 30 down in 0.52 s: nobody flies over the other cards); on the bottom edge, a walk on off the screen.
async function goOff(X, m, d) {
  const { C, leg } = X, a = m.a;
  if (!leg.card) return C.walk(a, leg.L, d > 0 ? innerWidth + a.w : -a.w);
  if (!(await C.walk(a, leg.L, d > 0 ? leg.hi : leg.lo))) return false;
  C.pose(a, 4, d);
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + d * 30, a.y + 30), opacity: 0 }], 520, "ease-in");
}
// The small hours: the round is over; the door stays shut and the troop only walks away from it.
async function leaving(X, line) {
  const { C, leg } = X, kids = X.kids, back = line.side;
  const k = X.look.hurry ? LOOKS.HURRY : 1;
  kids.forEach((m) => { m.a.speed = 62 * k; });
  // each comes in at its own place beside the house (never on another), already turned away from the door
  for (const [i, m] of kids.entries()) {
    if (leg.card) await $(C.drop(m.a, leg.L, line.xs[i], back));
    else { C.place(m.a, line.xs[i], leg.L.y, back); m.a.el.style.opacity = "0"; await $(C.move(m.a.el, [{ opacity: 0 }, { opacity: 1 }], 400)); }
    C.pose(m.a, KF.stand, back);
    await $(C.wait(250));
  }
  await $(C.wait(600));
  // away from the house: the outermost child first, the others behind it at one pace
  const away = [...kids].reverse().map((m, i) => (async () => {
    if (!(await C.wait(i * 600))) return false;
    return goOff(X, m, back);
  })());
  await Promise.all(away);
  return true;
}

async function rummelpott(run, ctx) {
  const P = plan(ctx);
  if (P.scene === "none") return run.sleep(2000); // the phases of the day: the show is not due then
  if (!(await run.settle(1500))) return;
  const S = sprites(), st = run.rp || (run.rp = { els: new Set(), turn: 0, side: -1 });
  st.turn++;
  const side = st.side, d = housesFor(run, P); // the side the last troop went off at: the next one comes from there
  // the card of this round's house: the houses take turns
  const spotsAll = d ? d.data.spots : [], cardEl = spotsAll.length ? spotsAll[(st.turn - 1) % spotsAll.length].el : null;
  const card = cardEl && DECOR.forPass(run.owner).find((c) => c.el === cardEl);
  const X = { run, ctx, P, S, look: LOOKS.of(ctx), alive: 0 };
  let edgeEl = null;
  return castPass(run, { side, legs: card ? [cardLeg(card, side, 26)] : null, speed: 62, cycle: 480, stand: KF.stand, halt: () => { if (edgeEl) edgeEl.remove(); } }, async (C, lg) => {
    X.C = C;
    let set, s, door;
    if (lg) {
      const sp = houseSpot(d, cardEl);
      if (!sp) return true;
      s = sp;
      set = (f) => spotFrame(d, sp, f);
      door = [sp.x0, sp.x0 + S.house.w];
      X.leg = { card: true, L: lg[0], lo: Math.min(lg[0].x0, lg[0].x1), hi: Math.max(lg[0].x0, lg[0].x1) };
    } else { // no cards to walk on: the house stands on the bottom edge of the screen
      const E = edgeLeg(side, 24), w = S.house.w, x = Math.round(innerWidth * (side > 0 ? 0.62 : 0.38) - w / 2), y = E.y - S.house.h;
      edgeEl = frameEl(S.house, 0, x, y, { cls: "rp-edge" });
      edgeEl.dataset.sfFixed = "";
      run.stage.append(edgeEl);
      s = { cx: x + w / 2, x0: x, y0: y };
      set = (f) => setFrame(edgeEl, S.house, f);
      door = [x, x + w];
      X.leg = { card: false, L: E, lo: 24, hi: innerWidth - 24 };
    }
    X.door = door;
    const line = lineUp(X.leg.lo, X.leg.hi, door, P.kids.map((k) => S[k].w), side);
    if (!line) return C.wait(1500);
    X.kids = P.kids.slice(0, line.n).map((k) => kidActor(X, k));
    X.from = side;
    st.side = P.scene === "leaving" ? line.side : -side; // where this troop goes off: opposite the side it came on at
    try { await (P.scene === "leaving" ? leaving(X, line) : round(X, s, set, line)); } finally { set(HOUSE_FRAME.shut); if (edgeEl) edgeEl.remove(); }
    return true;
  });
}

defineSeason({
  id: "rummelpottlaufen-de",
  name: "Rummelpottlaufen",
  since: "0.3.3",
  aka: ["Rummelpott", "Maskenlaap", "Hulken"],
  cultures: ["germany"],
  date: DATE.fixed(12, 31),
  region: ["Schleswig-Holstein", "Lower Saxony"],
  parts: { lead: { days: 0 }, day: { phases: ["dusk", "night"] }, after: { days: 0 } },
  snowCaps: true,
  play: rummelpott,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "dusk" },
    actor: { name: "the child with the Rummelpott", select: '[data-sf-actor="pot-child"]' },
    decor: { name: "the house fronts", id: "rp-house", min: 1 },
  },
  internals: { ART, RP_PAL, KIDS, KID, HEADS, HOUSE, GROWL, NOTE, SWEET, KF, HOUSE_FRAME, NAMES, plan, lineUp, sprites },
});
} // end of the show's own code
}

// Skyfolk 0.3.5, show file "christmas-gb": built from src/seasons/christmas-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "christmas-gb";
export const helpers = ["props","route","tree"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankFirst, breath, cardLeg, cast, castPass, defineSeason, edgeLeg, evening, fadeIn, firstBox, frameEl, frameHtml, grid, groupPass, lazyArt, legDir, legOnCard, line, mirror, onLeg, out, pen, propDrop, propLive, propSet, px, route, routeVia, smallHours, snowTop, stamp, steadyGlowHtml, stretchLeg, sweat, tint, treeOn, upperCards, wearFrame } = K;
{ // the show's own code
// christmas-gb: Christmas in the United Kingdom, 24–26 Dec (24 Dec: the tree indoors, mince pies by day, a child hangs a long stocking by the fireplace at dusk and in the evening Father Christmas, in a long green fur-trimmed robe and a ring of holly, fills it; 25 Dec: the full stocking, two people pull crackers across the dinner table and paper crowns, a small gift and a slip fall out, the pudding carried in with a low blue flame, mince pies; 26 Dec: a slow day of crowns askew, leftovers and a walk)
//
// Every card is a room of the house. What the research records (its ids in
// the show's research notes): the cracker pulled by two across the dinner
// table, the crown, gift and slip in it (a1, the heart); tissue crowns, a
// little too big or too small (a2); the round dark pudding with holly and
// blue flames (a3); mince pies (a4); Father Christmas in a long hooded gown
// to the ankle with white fur and holly, a staff (a5); the tree (a7); turkey,
// potatoes and sprouts (a8); the stocking by the fireplace on the Eve (a9).
// The phases of the day, the leftovers and the walk on the 26th are the
// show's own. No church or crib, no broadcast, no real person, no flag, no
// drink, no brandy poured, no words on the slip, no sleigh or reindeer. The
// fireplace is cold. Nothing flashes: the cracker only comes apart, and the
// pudding's flame is a still blue glow under it.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   day, 24 Dec: small hours and morning the tree; afternoon mince pies
//     carried to the table; dusk the stocking hung; evening Father Christmas.
//   day, 25 Dec: small hours (still the Eve's night) Father Christmas; dawn
//     and morning the full stocking; afternoon the crackers; dusk the
//     pudding; evening the mince pies, crowns on.
//   day, 26 Dec: small hours the tree; dusk, evening, dawn and morning
//     leftovers; afternoon a walk. Crowns askew all day.
// Weather: an indoor scene keeps to the card of its table, fireplace or tree
// (the room) and takes the indoor look; where no card has room for it, it
// plays along the bottom of the screen, out of doors. Father Christmas and
// the walk of the 26th cross the cards in the shared looks (umbrellas, snow on
// them, a hurry, breath, sweat, a glow at night and in fog; on the walk the
// grown-up slips once on ice); he puts the weather's things away at the
// fireplace.

// ---- art
const XG_PAL = {
  ...PAL, 1: "#1f6b42", 2: "#14462b", 3: "#2b6b37", 4: "#4f9dff", 5: "#c4e4ff", 6: "#4a2414", 7: "#6a9e3a",
  p: "#a865d0", j: "#2f3e5c", m: "#d7a637", t: "#3a3a44", h: "#c9a063", i: "#b9bcc2", q: "#8a3f2a", c: "#b8613f", x: "#d08a2e", z: "#9a5c1e", f: "#f0cf7a", 8: "#f7a8c0", 9: "#e0862a",
}; // 1 2 robe green and its shade, 3 holly leaf, 4 5 blue flame, 6 pudding, 7 sprout, p purple, j navy, m mustard, t trousers, h hair, i tin, q c brick, x z roast, f potato, 8 the pink slip, 9 orange

// The two at the table, 14 × 22, facing right, the feet on the bottom row.
// Frames: walk 0–3, jump 4, slip 5, stand 6, sit 7, pull 8 (seated, the arm
// forward with its hand at column 12, row 15, the same for both, so a cracker
// lies level between them, low over the cloth with the turkey's back in view
// above it), reach 9
// (standing, the hand raised to row 9), tug 10 (standing, the hand of 8).
const STAND = 6, SIT = 7, PULL = 8, REACH = 9, TUG = 10;
const HAND = [12, 15], UP = 9;
const FOOT = [[[4, 3, 2], [9, 10, 11]], [[5, 5, 5], [7, 7, 7]], [[5, 4, 3], [8, 9, 10]], [[6, 6, 6], [7, 8, 8]], [[3, 2, 1], [10, 11, 12]], [[2, 1, 0], [11, 12, 13]], [[5, 5, 5], [8, 8, 8]]];
function person(kid, pose, carry, crown, umb) {
  const g = grid(14, 22), [P, H, V] = pen(g);
  const seated = pose === SIT || pose === PULL;
  const top = (kid ? 7 : 3) + (seated && !kid ? 2 : 0), neck = top + 5; // the head's top row, the shoulders'
  const hem = seated ? 17 : kid ? 16 : 15;
  H(4, 7, top, "H"); H(3, 8, top + 1, "H");
  H(3, 4, top + 2, "H"); H(5, 8, top + 2, "s");
  P(3, top + 3, "H"); H(4, 9, top + 3, "s"); P(8, top + 3, "k");
  H(4, 7, top + 4, "s");
  if (!kid) { P(3, top + 4, "H"); H(5, 8, top + 5, "s"); }
  H(4, 8, neck + (kid ? 0 : 1), "C");
  for (let y = neck + (kid ? 1 : 2); y <= hem; y++) H(3, 8, y, "C");
  // the legs
  if (seated) {
    H(4, 10, 18, "L"); V(10, 19, 20, "L"); V(9, 19, 20, "L"); H(9, 11, 21, "B");
  } else {
    const rows = 21 - hem, f = FOOT[pose >= REACH ? STAND : pose];
    for (const leg of f) {
      for (let k = 0; k < rows - 1; k++) { const x = leg[Math.min(2, Math.floor((k * 3) / (rows - 1)))]; P(x, hem + 1 + k, "L"); P(x + 1, hem + 1 + k, "L"); }
      if (pose !== 4 && pose !== 5) { P(leg[2], 21, "B"); P(leg[2] + 1, 21, "B"); P(leg[2] + 2, 21, "B"); }
      else { P(leg[2], 20, "B"); P(leg[2] + 1, 20, "B"); }
    }
  }
  // the arms
  const sh = neck + 2;
  if (umb && pose !== SIT && pose !== PULL) { const hy = kid ? 15 : 12; line(g, 7, sh, 11, hy, "C"); line(g, 7, sh + 1, 11, hy + 1, "C"); P(11, hy, "s"); P(12, hy, "s"); } // the hand on the umbrella's shaft
  else if (pose >= PULL) { const hy = pose === REACH ? UP : HAND[1]; line(g, 7, sh, 11, hy, "C"); line(g, 7, sh + 1, 10, hy + 1, "C"); P(12, hy, "s"); P(11, hy, "s"); }
  else if (carry) { H(6, 9, 15, "C"); H(5, 8, 14, "C"); P(10, 15, "s"); P(11, 15, "s"); } // held low, under the chin
  else if (pose === 4) { line(g, 4, sh, 1, sh - 3, "C"); P(1, sh - 4, "s"); line(g, 8, sh, 11, sh - 3, "C"); P(11, sh - 4, "s"); }
  else if (pose === 5) { line(g, 3, sh, 0, sh - 1, "C"); P(0, sh - 2, "s"); line(g, 8, sh, 12, sh - 1, "C"); P(12, sh - 2, "s"); }
  else {
    const swing = pose === 1 || pose === 3 ? 0 : pose === 0 || pose === 2 ? 1 : 0;
    line(g, 6, sh, 6 + swing * 2, sh + (kid ? 2 : 3), "D"); P(6 + swing * 2, sh + (kid ? 3 : 4), "s");
  }
  // a paper crown: the child's too big (down over the hair), the grown-up's too small (perched); askew: one side lower
  if (crown) {
    const [x0, x1, y0] = kid ? [2, 9, top - 1] : [4, 7, top - 2], low = (x) => (crown === "askew" && x < (x0 + x1) / 2 ? 1 : 0);
    for (let x = x0; x <= x1; x++) {
      if ((x - x0) % (kid ? 3 : 2) === 0 || x === x1) { P(x, y0 + low(x), "Q"); if (crown === "askew" && kid) P(x, y0 - 1 + low(x), "Q"); }
      P(x, y0 + 1 + low(x), "Q");
      if (kid) P(x, y0 + 2 + low(x), "Q");
    }
  }
  return out(g);
}
// H hair, C jumper, D the arm over it, L trousers, B shoes, Q the crown
const INKS = { child: { H: "a", C: "r", D: "d", L: "j", B: "k", Q: "y" }, grown: { H: "h", C: "u", D: "j", L: "t", B: "k", Q: "p" } };
const sheet = (who, carry, crown, umb) => tint(Array.from({ length: 11 }, (_, f) => person(who === "child", f, carry && f < 7, crown, umb)), INKS[who], true);
const CROWNS = { "": null, Crown: "on", Askew: "askew" };

// Father Christmas, 16 × 24, facing right: a ring of holly on white hair, a
// long white beard, a deep green gown to the ankle with white fur down the
// front, at the hem and the cuffs, the hood down on his back, a staff in the
// far hand. No jacket, belt or trousers. Frames: walk 0–3, jump 4, slip 5,
// stand 6, give 7.
function father(pose, umb) {
  const g = grid(16, 24), [P, H, V] = pen(g);
  // the ring of holly, then hair, face and beard
  P(6, 1, "3"); P(8, 1, "3"); P(10, 1, "3");
  H(5, 11, 2, "3"); P(6, 2, "r"); P(9, 2, "r");
  H(5, 8, 3, "n"); P(9, 3, "3"); P(10, 3, "r"); P(5, 3, "3");
  H(5, 7, 4, "n"); H(8, 10, 4, "s"); H(5, 7, 5, "n"); H(8, 11, 5, "s"); P(9, 4, "k");
  H(5, 6, 6, "n"); H(7, 11, 6, "n"); H(5, 11, 7, "n"); H(6, 12, 8, "n"); H(7, 11, 9, "n"); H(8, 11, 10, "n"); H(9, 10, 11, "n");
  // the hood down the back, edged with fur
  H(3, 4, 6, "1"); H(2, 4, 7, "1"); H(2, 4, 8, "1"); H(2, 4, 9, "2"); V(1, 7, 9, "n"); H(2, 3, 10, "n"); P(3, 5, "n"); P(2, 6, "n");
  // the gown
  for (let y = 8; y <= 21; y++) {
    const l = y < 14 ? 4 : y < 19 ? 3 : 2, r = y < 14 ? 11 : y < 19 ? 12 : 13;
    for (let x = l; x <= r; x++) if (g[y][x] === ".") P(x, y, "1");
    P(l, y, "2");
    if (y >= 11) P(y < 19 ? 9 : 10, y, "n");
  }
  H(2, 13, 22, "n");
  // feet under the hem
  const f = pose === 0 ? [4, 10] : pose === 2 ? [5, 9] : pose === 4 ? [] : pose === 5 ? [2, 12] : [5, 10];
  f.forEach((x) => H(x, x + 1, 23, "k"));
  // the staff in the far hand
  V(1, 11, 22, "b"); P(1, 10, "l"); P(2, 14, "s"); H(3, 4, 14, "1"); P(3, 14, "n");
  // the near arm: down, out with a small present, or forward to the umbrella's shaft
  if (umb && pose !== 7) { line(g, 7, 11, 12, 12, "2"); line(g, 8, 12, 12, 13, "2"); V(12, 12, 13, "n"); P(13, 12, "s"); P(14, 12, "s"); }
  else if (pose === 7) { H(8, 12, 12, "1"); H(8, 12, 13, "2"); V(13, 12, 13, "n"); P(14, 12, "s"); P(15, 12, "s"); }
  else { const s = pose === 0 ? 1 : pose === 2 ? -1 : 0; line(g, 7, 11, 8 + s, 14, "2"); line(g, 8, 11, 9 + s, 14, "2"); H(8 + s, 9 + s, 15, "n"); P(9 + s, 16, "s"); }
  return out(g);
}
const FATHER = Array.from({ length: 8 }, (_, f) => father(f));
const FATHER_UMB = Array.from({ length: 8 }, (_, f) => father(f, true));

// The dinner table, 44 × 16, a chair at each end: the cloth only (0), the
// turkey with potatoes and sprouts (1), the pudding with holly and its blue
// flame (2), a plate of mince pies (3), leftovers (4), the dinner after the
// crackers: a small toy and a blank slip on the cloth (5).
const CHAIR = ["bb......", "bb......", "bb......", "bb......", "bb......", "bb......", "bb......", "bb......", "bbbbbbbb", "a......a", "a......a", "a......a"];
const CLOTH = ["nnnnnnnnnnnnnnnnnn", "nwwwwwwwwwwwwwwwwn", "nwrwwwrwwwrwwwrwwn", ".wwwwwwwwwwwwwwww.", "..b............b..", "..b............b.."];
const TURKEY = ["........nn..", "...xxx.znn..", "..xfxxzxxz..", ".xxxxxzxxz..", ".xxxxxxzzkff", "77k77kxzkfff", "77k77kzzkffz", "iiiiiiiiiiii"];
const PUDDING = ["....3r3....", "...33r33...", "...66666...", "..66a6666..", "4.6666666.4", "44666666644", "4546a666454", "44544544544", "nnnnnnnnnnn"];
const PIES = ["..lfl.lfl..", "..bbb.bbb..", "lfl.lfl.lfl", "bbb.bbb.bbb", "iiiiiiiiiii"];
const LEFTOVERS = ["...w........", "...w.xx.....", "..zxxxxz..7.", ".zzzzzzzz7y7", "iiiiiiiiiiii"];
const TOY = ["yuy", "uyu", "uyu"], SLIP = [".88", "888", "888", "888"];
const BASE = stamp(stamp(stamp(blank(44, 16), CHAIR, 1, 4), mirror(CHAIR), 35, 4), CLOTH, 13, 10);
const onCloth = (rows) => stamp(BASE, rows, 22 - Math.floor(rows[0].length / 2), 10 - rows.length);
const TABLE = [BASE, onCloth(TURKEY), onCloth(PUDDING), onCloth(PIES), onCloth(LEFTOVERS), stamp(stamp(onCloth(TURKEY), TOY, 13, 7), SLIP, 28, 6)];
// The cloth and what is on it without the chairs: held in front of whoever
// walks round to the far end, so that they pass behind the table.
const FRONT = TABLE.map((f) => f.map((r) => ".".repeat(13) + r.slice(13, 31) + ".".repeat(13)));
// The cold fireplace with its mantel, 22 × 20, the long stocking at its near
// end: bare (0), hung (1), filled: a small present and an orange
// at its top (2), the present taken out (3).
const HEARTH = (() => {
  const g = grid(22, 20), [P, H, V] = pen(g);
  H(2, 21, 3, "a"); H(2, 21, 4, "b");
  for (let y = 5; y <= 18; y++) for (let x = 5; x <= 20; x++) P(x, y, y % 3 === 0 || (x + (Math.floor(y / 3) % 2) * 2) % 5 === 0 ? "q" : "c");
  for (let y = 9; y <= 18; y++) H(9, 17, y, "k");
  H(8, 18, 8, "a"); H(10, 16, 17, "a"); H(11, 15, 16, "b"); P(10, 17, "l"); P(16, 17, "l");
  H(3, 21, 19, "i");
  return out(g);
})();
const SOCK = ["nnnn..", "nnnn..", ".rrr..", ".rrr..", ".eee..", ".rrr..", ".rrr..", ".eee..", "rrrr..", "rrr..."];
const BULGE = stamp(HEARTH, stamp(SOCK, ["rrrr", "rrrr"], 1, 6), 1, 5), ORANGE = [".99", ".99"];
const HEARTHS = [HEARTH, stamp(HEARTH, SOCK, 1, 5), stamp(stamp(BULGE, ORANGE, 2, 3), TOY, 1, 2), stamp(BULGE, ORANGE, 2, 3)];
// The crackers, each half 9 × 5 held by its end: whole and torn, red then
// green. Outlined here, all round but the inner end, so that the two halves
// read as one cracker until they part.
const HALF = ["X.X......", "XXX.XXXXX", ".XXXXXXyy", "XXX.XXXXX", "X.X......"];
const TORN = ["X.X......", "XXX.XXX.X", ".XXXXXXy.", "XXX.XXXX.", "X.X......"];
const half = (rows, ink) => {
  const art = rows.map((r) => r.replace(/X/g, ink)), at = (x, y) => (art[y] && art[y][x]) || ".";
  return Array.from({ length: rows.length + 2 }, (_, y) => Array.from({ length: rows[0].length + 1 }, (_, x) => {
    const c = at(x - 1, y - 1);
    return c !== "." ? c : [at(x - 2, y - 1), at(x, y - 1), at(x - 1, y - 2), at(x - 1, y)].some((n) => n !== ".") && x <= rows[0].length ? "k" : ".";
  }).join(""));
};
const CRACKER = [half(HALF, "r"), half(HALF, "e"), half(TORN, "r"), half(TORN, "e")];
// Falling from the cracker: a folded crown, a small toy, a blank slip. Carried: the pudding, a plate of pies or leftovers, the stocking.
const CROWN = [["y..yy..y", "yyyyyyyy"], ["p..pp..p", "pppppppp"]];
const PLATE_LEFT = ["...zxx....", "..zzzzz77.", "iiiiiiiiii"];

const XG = (frames, o = {}) => ({ frames, pal: XG_PAL, ...o });
const snowOf = (frames, o) => XG(snowTop(frames, { rel: true, ...o }), { ring: false });
const PEOPLE = Object.fromEntries(["grown", "child"].flatMap((who) => Object.entries(CROWNS).flatMap(([k, crown]) => [[who + k, sheet(who, false, crown)], [`${who}${k}Carry`, sheet(who, true, crown)], [`${who}${k}Umb`, sheet(who, false, crown, true)]])));
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, f]) => [k, XG(f)])),
  ...Object.fromEntries(["grown", "child"].flatMap((who) => Object.keys(CROWNS).map((k) => [`${who}${k}Snow`, snowOf(PEOPLE[who + k])]))),
  father: XG(FATHER), fatherSnow: snowOf(FATHER, { maxRow: 8, skip: "3r" }), // on the hood: the ring of holly stays in view
  fatherUmb: XG(FATHER_UMB),
  table: XG(TABLE), front: XG(FRONT), hearth: XG(HEARTHS), cracker: XG(CRACKER, { ring: false }), crown: XG(CROWN), toy: XG([TOY]), slip: XG([SLIP]),
  pudding: XG([PUDDING]), pies: XG([PIES]), leftovers: XG([PLATE_LEFT]), sock: XG([SOCK.map((r) => r.slice(0, 4))]),
};
const sprites = lazyArt(ART);
// The tree: no topper (the sources read do not say what goes there), small electric lights, ornaments.
const XG_TREE = { topper: "none", lightColours: ["y", "#fff1c0", "r"], baubles: ["r", "y", "u"] };

// ---- the plan (pure; the unit tests pin it down)
// table, hearth: the frame as the sequence starts (null: not there). crown:
// what is on the heads as they come in ("", "Crown", "Askew").
function plan(ctx) {
  const eve = evening(ctx), small = smallHours(ctx), dusk = ctx.phase === "dusk", noonish = ctx.phase === "afternoon";
  const P = (scene, o = {}) => ({ scene, table: null, hearth: null, crown: "", ...o });
  const theEve = ctx.part === "day" && !ctx.dayIndex; // 24 Dec, the first main day
  const second = (ctx.part === "day" && ctx.dayIndex > 1) || ctx.part === "after";
  if (second) {
    const crown = "Askew";
    if (small) return P("tree", { crown });
    return noonish ? P("walk", { crown }) : P("leftovers", { table: 0, crown });
  }
  if (ctx.part === "lead" || theEve) {
    if (!theEve || small) return P("tree", theEve ? { hearth: 0 } : {});
    if (dusk) return P("hang", { hearth: 0 });
    if (eve) return P("visit", { hearth: 1 });
    return noonish ? P("pies", { table: 0, hearth: 0 }) : P("tree", { hearth: 0 });
  }
  if (small) return P("visit", { hearth: 1 });
  if (dusk) return P("pudding", { table: 0, hearth: 2, crown: "Crown" });
  if (eve) return P("evening", { table: 3, hearth: 2, crown: "Crown" });
  return noonish ? P("cracker", { table: 1, hearth: 2 }) : P("stocking", { hearth: 2 });
}

// ---- the scenery: the tree, the fireplace and the table, each on a card of its own where there are enough
// Left of the fireplace the box keeps BY px of clear card for whoever stands
// at the stocking (a second comes where the card goes on far enough).
const BY = 32;
// EDGE: px in from the card's sides. HEAD: px over a card for the tallest. WIDE: a card with a good walk on it, taken first.
const EDGE = 3, HEAD = 56, WIDE = 180;
function place(run, id, sp, f, avoid, must) {
  const D = (run.xgD = run.xgD || {}), old = D[id], by = id === "hearth" ? BY : 0;
  if (old && !old.dead) { propSet(run, old, { f }, false); return old; }
  const all = upperCards(DECOR.forDecor(run.owner), sp.w + by + 2 * EDGE, 0.9), roomy = all.filter((c) => c.room >= HEAD);
  const fit = roomy.length ? roomy : all, wide = (c) => c.width >= WIDE;
  const own = fit.filter((c) => !avoid.includes(c.el)), free = [...own.filter(wide), ...own.filter((c) => !wide(c))];
  const c = blankFirst(free, { w: sp.w + by, up: sp.h - 2 })[0] || (must ? fit[0] : null);
  if (!c) return null;
  return (D[id] = run.decorate({
    id, zone: by ? "top-right" : "top-left", w: sp.w + by, h: sp.h, inset: EDGE, sink: 2, data: { el: c.el, f, dx: by },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw(box) {
      const k = box.data.f;
      // the pudding's flame: a small, still blue glow, low over the cloth
      const flame = id === "table" && k === 2 ? steadyGlowHtml(38, box.w / 2, box.h - 18, { opacity: 0.7, bg: "radial-gradient(circle, rgba(70,140,255,.85), rgba(70,140,255,.35) 45%, rgba(70,140,255,0) 70%)" }) : "";
      box.el.innerHTML = flame + frameHtml(sp, k, by, 0, { foot: true, attrs: `data-thing="${id}" data-frame="${k}"` });
    },
    grow: fadeIn,
  }));
}
// dip: a short fade as the frame changes; none where a hand makes the change.
const setThing = (run, id, f, dip = true) => propSet(run, run.xgD && run.xgD[id], { f }, dip);
// The thing the scene plays at comes first; the other one only where a card is free.
// A thing this scene has none of leaves (the window goes on from an earlier
// part of the day: the table of the afternoon is gone at dusk).
function scenery(run, ctx, p) {
  const S = sprites(), tree = treeOn(run, XG_TREE), taken = tree ? [tree.data.el] : [], at = { tree }, D = run.xgD || {};
  for (const id of ["table", "hearth"]) if (p[id] == null && propLive(D[id])) { DECOR.retire(D[id]); D[id] = null; }
  const main = AT_HEARTH.includes(p.scene) ? "hearth" : "table";
  for (const id of main === "hearth" ? ["hearth", "table"] : ["table", "hearth"]) {
    at[id] = p[id] == null ? null : place(run, id, S[id], p[id], taken, id === main);
    if (at[id]) taken.push(at[id].data.el);
  }
  return at;
}
const AT_HEARTH = ["hang", "visit", "stocking"];

// ---- the people
const FIT = {
  grown: { name: "grown", umbrella: [8, -12], mouth: [6, 16], glow: 80, speed: 56 },
  child: { name: "child", umbrella: [8, -6], mouth: [6, 24], glow: 70 },
  father: { name: "father-christmas", umbrella: [12, -12], mouth: [8, 12], glow: 96 },
};
// (the umbrella's shaft ends in the forward hand and stands in front of the face, never across it)
// Where a carried thing sits (its corner in the figure's box).
const HOLD = { pudding: [20, 14], pies: [18, 22], leftovers: [18, 24], sock: [20, 22], toy: [20, 24] };
const HELD_UP = [24, 10], HUNG = [26, 14]; // on and from the raised hand
function member(run, C, look, who, crown, prop) {
  const S = sprites(), f = FIT[who], key = (who === "father" ? "father" : who + crown) + (look.acc === "umbrella" ? "Umb" : prop ? "Carry" : "");
  const snow = S[who === "father" ? "fatherSnow" : `${who}${crown}Snow`];
  const a = C.actor(S[key], f.name, {
    dress: (el) => {
      LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: snow && { snow }, glow: f.glow, mouth: f.mouth });
      if (prop) run.wear(el, S[prop], HOLD[prop][0], HOLD[prop][1], "prop");
    },
  });
  return { who, a };
}
// Out of doors: the cast walks over the cards in the weather's look, to the
// fireplace (Father Christmas, who steps in there: o.decor) or to a stop on
// the way, or along the bottom edge (o.edge), and does `beat` there.
// cast: [[who, carried], …], the first leads. beat(C, M, at) gets the members
// and at = { x (the middle of the thing), y, d, met (the thing is there) }.
// spots(x, d, thing): where each stands. → true when played to the end.
// GAP: px between the two, more behind which something is carried ahead of its bearer.
const GAP = 46, GAP_CARRY = 60, gapOf = (cast) => (cast[1] && cast[1][1] ? GAP_CARRY : GAP);
async function visit(run, ctx, p, o) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), side = o.side || run.xgSide;
  const look = { ...LOOKS.of(ctx) }, k = look.hurry ? LOOKS.HURRY : 1;
  if (o.busy && look.acc === "umbrella") look.acc = null; // both hands are needed
  const cards = o.edge ? [] : DECOR.forPass(run.owner).filter((c) => c.room >= HEAD), box = o.decor && firstBox(o.decor), el = box && box.card.el, home = el && cards.find((c) => c.el === el);
  let legs = routeVia(run, { cards, side, max: 4, ...(home && { want: new Set([el]), start: (c) => c.el !== el, startTries: 8 }) });
  if (home && legOnCard(legs, el) < 0) legs = [cardLeg(home, side, 20)];
  return castPass(run, { side, cards, legs: legs || null, speed: (o.speed || 58) * k, cycle: 520 / k, stand: STAND }, async (C, L) => {
    const M = o.cast.map(([who, prop]) => member(run, C, look, who, p.crown, prop));
    const j = home ? legOnCard(L, el) : L ? Math.min(1, L.length - 1) : 0, g = L ? L[j] : edgeLeg(side, 24), d = legDir(g);
    const t = home ? thingOf(o.decor, box) : null, x = t ? (t.l + t.r) / 2 : L ? (g.x0 + g.x1) / 2 : innerWidth / 2, spots = o.spots(x, d, t);
    if (L) stretchLeg(g, d > 0 ? Math.min(...spots) : Math.max(...spots), d > 0 ? Math.max(...spots) : Math.min(...spots), 16);
    return groupPass(C, L, M, {
      side, gap: gapOf(o.cast) + (look.slip && o.cast[0][0] === "grown" ? 28 : 0) /* what a leader loses in a slip */, wait: 30000 /* the crackers take longer than the default 12 s */, stand: STAND, edge: 24, ready: () => {},
      stops: [{ leg: j, x: onLeg(g, spots[0]), spots: spots.map((s) => ({ leg: j, x: onLeg(g, s) })), indoor: !!home, action: () => o.beat(C, M, { x, y: g.y, d, met: !!home }) }],
      arrive: (m) => C.pose(m.a, STAND, Math.sign(x - m.a.x) || d),
      slip: look.slip && { who: (m) => m.who === "grown", frame: 5 },
    });
  });
}
// The picture's own left and right in its box (the fireplace's box has room for people on its left).
const thingOf = (decor, box) => ({ l: box.x + (decor.data.dx || 0), r: box.x + box.w });
// Indoors: the scene keeps to the card of its thing, o.decor (docs/DECISIONS.md,
// "Indoors"), so it takes the indoor look. The cast walks in at one end of the
// card (door: -1 its left, 1 its right), does `beat` (as for visit) and walks
// out the way it came. o.plan(thing, leg) → { door, x: where each stands (null:
// no room, stays away), first: who comes in first }. Without the thing's card,
// or room over it: visit along the bottom edge, out of doors.
const WALK_IN = 160, FADE = 32; // px: the longest walk in from the nearest place; the walk's faded end
async function indoors(run, ctx, p, o) {
  if (!(await run.settle(1500))) return false;
  const box = o.decor && firstBox(o.decor), c = box && DECOR.forPass(run.owner).find((k) => k.el === box.card.el && k.room >= HEAD);
  if (!c) return visit(run, ctx, p, { ...o, decor: null, edge: true });
  const L = { c, x0: c.l + 18, x1: c.r - 18, y: c.top - (c.cap ? 2 : 0) }, t = thingOf(o.decor, box), g = o.plan(t, L), look = LOOKS.of(ctx, { indoor: true });
  return castPass(run, { side: -g.door, legs: [L], speed: o.speed || 54, cycle: 520, stand: STAND }, async (C) => {
    const M = o.cast.flatMap(([who, prop], i) => (g.x[i] == null ? [] : [Object.assign(member(run, C, look, who, p.crown, prop), { x: onLeg(L, g.x[i]) })]));
    const mid = (t.l + t.r) / 2, near = g.door < 0 ? Math.min(...M.map((m) => m.x)) : Math.max(...M.map((m) => m.x)), from = onLeg(L, near + g.door * WALK_IN);
    // walk a stretch while fading in or out: through the door
    const fade = (a, x, y0) => {
      const x0 = a.x;
      C.pose(a, -1, Math.sign(x - x0) || a.d);
      a.x = x;
      return C.move(a.el, [{ ...C.at(a, x0, a.y), opacity: y0 }, { ...C.at(a, x, a.y), opacity: 1 - y0 }], Math.max(300, (Math.abs(x - x0) / a.speed) * 1000));
    };
    // past the middle of the table it goes behind the cloth: a copy of the cloth stands in front of it meanwhile
    const passing = async (m, walk) => {
      if (o.plan !== atTable || (m.x - mid) * g.door >= 0) return walk();
      const front = frameEl(sprites().front, o.decor.data.f, box.x, box.y, { attrs: "data-front" });
      run.stage.appendChild(front);
      try { return await walk(); } finally { front.remove(); }
    };
    const inner = (m) => from - g.door * Math.min(FADE, Math.abs(m.x - from)); // the inner end of the fade
    const enter = async (m, i) => {
      const a = m.a, d = Math.sign(m.x - from) || -g.door, first = i === (g.first || 0);
      C.place(a, from, L.y, d);
      a.el.style.opacity = "0";
      if (!(await C.wait(first ? 0 : (gapOf(o.cast) / a.speed) * 1000)) || !(await fade(a, inner(m), 0)) || !(await passing(m, () => C.walk(a, L, m.x)))) return false;
      C.pose(a, STAND, Math.sign(mid - a.x) || 1);
      return true;
    };
    if (!(await Promise.all(M.map(enter))).every(Boolean)) return false;
    if (!(await o.beat(C, M, { x: mid, y: L.y, d: -g.door, met: true }))) return false;
    const out = M.slice().sort((m, n) => (n.a.x - m.a.x) * g.door);
    return (await Promise.all(out.map(async (m, i) => (await C.wait(i * 600)) && (await passing(m, () => C.walk(m.a, L, inner(m)))) && fade(m.a, from, 1)))).every(Boolean);
  });
}
// The two ends of the table, 28 px each side of its middle.
const ends = (x, d) => [x + d * 28, x - d * 28];
// At the table: they come from the side with more card, the first of the cast
// to the far end and the second, with what is carried, to the near one; where
// that walk would be under 60 px, the second goes round to the far end.
function atTable(t, L) {
  const x = (t.l + t.r) / 2, door = x - L.x0 >= L.x1 - x ? -1 : 1, near = x + door * 28, far = x - door * 28;
  return ((door < 0 ? near - L.x0 : L.x1 - near) >= 60) ? { door, x: [far, near], first: 0 } : { door, x: [near, far], first: 1 };
}
// At the stocking, on its left: the first within reach of it, the second behind.
const atStocking = (t, L) => ({ door: -1, x: [t.l - 8, t.l - 44 >= L.x0 ? t.l - 44 : null] });
// By the tree, on the side with more card, the first nearest.
function atTree(t, L) {
  const door = t.l - L.x0 >= L.x1 - t.r ? -1 : 1, x = (k) => (door < 0 ? t.l - k : t.r + k), two = x(46);
  return { door, x: [x(12), two >= L.x0 && two <= L.x1 ? two : null] };
}
// Sit at the two ends, facing each other; where the route missed the table
// (no chairs to sit on) they stand.
const sit = (C, M, at) => M.forEach((m) => C.pose(m.a, at.met ? SIT : STAND, Math.sign(at.x - m.a.x) || 1));
// What was carried to the table is set down there; with no table it stays in the hands.
const setDown = (C, m, at, sheetName, frame, run) => {
  if (!at.met) return;
  propDrop(m.a);
  C.swap(m.a, sprites()[sheetName]);
  setThing(run, "table", frame, false);
};
const dressSheet = (C, m, crown) => { const sp = sprites()[m.who + crown]; C.swap(m.a, sp); };

// ---- one cracker: held between them, a tug one way and the other, it comes
// apart; the toy and the slip drop to the cloth, the crown goes to `wearer`.
async function crack(run, C, M, at, colour, wearer, toyOut) {
  const S = sprites(), left = at.met ? {} : { keep: true, attrs: "data-left" }; // with no table they lie on the ground
  const halves = (f) => M.map((m) => wearFrame(m.a.el, S.cracker, 24, 26, "cracker", f));
  const drop = () => M.forEach((m) => m.a.el.querySelectorAll('[data-look="cracker"]').forEach((e) => e.remove()));
  M.forEach((m) => C.pose(m.a, at.met ? PULL : TUG));
  halves(colour);
  if (!(await C.wait(900))) return false;
  const home = M.map((m) => m.a.x), slide = (xs, ms) => Promise.all(M.map((m, i) => { const x0 = m.a.x; m.a.x = xs[i]; return C.move(m.a.el, [C.at(m.a, x0, m.a.y), C.at(m.a, xs[i], m.a.y)], ms, "ease-in-out"); })).then((r) => r.every(Boolean));
  for (const dx of [4, -4, 4, -4, 0]) if (!(await slide(home.map((x) => x + dx), 190))) return false;
  if (!(await slide(M.map((m, i) => home[i] - m.a.d * 7), 220))) return false;
  drop();
  halves(colour + 2);
  const from = { x: at.x, y: at.y - 20 }, head = { x: wearer.a.x, y: wearer.a.y - (wearer.who === "child" ? 24 : 32) };
  const fall = [C.toss(S.crown, colour, from, head, 22, 800)];
  if (toyOut) fall.push(C.toss(S.toy, 0, from, { x: at.x - 15, y: at.met ? at.y - 12 : at.y }, 16, 650, left), C.toss(S.slip, 0, from, { x: at.x + 15, y: at.met ? at.y - 12 : at.y }, 26, 1100, { ...left, spin: 360 }));
  if (!(await Promise.all(fall)).every(Boolean)) return false;
  dressSheet(C, wearer, "Crown");
  propDrop(wearer.a, "snow"); // under the crown
  if (toyOut && at.met) setThing(run, "table", 5, false);
  if (!(await C.wait(toyOut ? 1500 : 900))) return false;
  drop();
  sit(C, M, at);
  return slide(home, 260);
}

// ---- the scenes
const SCENES = {
  // the two walk up to the tree and look at it
  tree: (run, ctx, p, sc) => indoors(run, ctx, p, {
    cast: [["child"], ["grown"]], decor: sc.tree, plan: atTree, spots: (x, d) => [x - d * 32, x - d * 66],
    beat: async (C, M, at) => { M.forEach((m) => C.pose(m.a, STAND, at.d)); if (!(await C.wait(1400))) return false; C.pose(M[0].a, REACH, at.d); if (!(await C.wait(1600))) return false; C.pose(M[0].a, STAND); return C.wait(1500); },
  }),
  pies: (run, ctx, p, sc) => {
    setThing(run, "table", 0);
    return indoors(run, ctx, p, {
      busy: true, cast: [["child"], ["grown", "pies"]], decor: sc.table, plan: atTable, spots: ends,
      beat: async (C, M, at) => { if (!(await C.wait(400))) return false; setDown(C, M[1], at, "grown", 3, run); sit(C, M, at); return C.wait(4000); },
    });
  },
  hang: (run, ctx, p, sc) => {
    setThing(run, "hearth", 0);
    return indoors(run, ctx, p, {
      side: 1, busy: true, speed: 46, cast: [["child", "sock"], ["grown"]], decor: sc.hearth, plan: atStocking, spots: (x) => [x - 8, x - 44],
      beat: async (C, M, at) => {
        const a = M[0].a, lift = () => { propDrop(a); return run.wear(a.el, sprites().sock, HUNG[0], HUNG[1], "prop"); };
        C.swap(a, sprites().child);
        C.pose(a, REACH, 1);
        lift();
        if (!(await C.wait(900))) return false;
        if (at.met) { propDrop(a); setThing(run, "hearth", 1, false); }
        if (!(await C.wait(1000))) return false;
        if (at.met) C.pose(a, STAND, 1);
        else { propDrop(a); C.swap(a, sprites().childCarry); run.wear(a.el, sprites().sock, HOLD.sock[0], HOLD.sock[1], "prop"); C.pose(a, STAND, 1); }
        return C.wait(2200);
      },
    });
  },
  // Father Christmas comes by himself, in the weather, and fills the stocking;
  // with no fireplace to come to he stops to look about, and walks on
  visit: (run, ctx, p, sc) => {
    setThing(run, "hearth", 1);
    return visit(run, ctx, p, {
      side: 1, speed: 46, cast: [["father"]], decor: sc.hearth, spots: (x, d, t) => [t ? t.l - 11 : x],
      beat: async (C, M, at) => {
        const a = M[0].a;
        if (!at.met) return C.wait(1800);
        if (!(await C.wait(500))) return false;
        const wet = LOOKS.of(ctx).acc === "umbrella";
        if (wet) C.swap(a, sprites().father); // the umbrella is put away: the arm comes down
        C.pose(a, 7, 1);
        const toy = run.wear(a.el, sprites().toy, 30, 14, "toy");
        if (!(await C.wait(1300))) return false;
        toy.remove();
        setThing(run, "hearth", 2, false);
        if (!(await C.wait(900))) return false;
        C.pose(a, STAND, 1);
        if (!(await C.wait(1400))) return false;
        if (wet) C.swap(a, sprites().fatherUmb);
        return true;
      },
    });
  },
  stocking: (run, ctx, p, sc) => {
    setThing(run, "hearth", 2);
    return indoors(run, ctx, p, {
      side: 1, busy: true, cast: [["child"], ["grown"]], decor: sc.hearth, plan: atStocking, spots: (x) => [x - 8, x - 44],
      beat: async (C, M, at) => {
        const a = M[0].a;
        C.pose(a, REACH, 1);
        if (!(await C.wait(1200))) return false;
        const toy = run.wear(a.el, sprites().toy, HELD_UP[0], HELD_UP[1], "prop");
        if (at.met) setThing(run, "hearth", 3, false);
        if (!(await C.wait(2000))) return false;
        toy.remove();
        C.swap(a, sprites().childCarry);
        run.wear(a.el, sprites().toy, HOLD.toy[0], HOLD.toy[1], "prop");
        C.pose(a, STAND, 1);
        return C.wait(1800);
      },
    });
  },
  cracker: (run, ctx, p, sc) => {
    setThing(run, "table", 1);
    return indoors(run, ctx, p, {
      busy: true, cast: [["child"], ["grown"]], decor: sc.table, plan: atTable, spots: ends,
      beat: async (C, M, at) => {
        sit(C, M, at);
        if (!(await C.wait(1300))) return false;
        if (!(await crack(run, C, M, at, 0, M[0], true))) return false;
        if (!(await C.wait(900))) return false;
        if (!(await crack(run, C, M, at, 1, M[1], false))) return false;
        if (!(await C.wait(3000))) return false;
        run.stage.querySelectorAll("[data-left]").forEach((e) => e.remove()); // picked up
        return true;
      },
    });
  },
  pudding: (run, ctx, p, sc) => {
    setThing(run, "table", 0);
    return indoors(run, ctx, p, {
      busy: true, speed: 46, cast: [["child"], ["grown", "pudding"]], decor: sc.table, plan: atTable, spots: ends,
      beat: async (C, M, at) => {
        sit(C, [M[0]], at);
        if (!(await C.wait(600))) return false;
        setDown(C, M[1], at, "grownCrown", 2, run);
        sit(C, M, at);
        return C.wait(5500);
      },
    });
  },
  evening: (run, ctx, p, sc) => indoors(run, ctx, p, {
    cast: [["child"], ["grown"]], decor: sc.table, plan: atTable, spots: ends,
    beat: async (C, M, at) => { sit(C, M, at); if (!(await C.wait(3000))) return false; C.pose(M[0].a, at.met ? PULL : REACH); if (!(await C.wait(1500))) return false; sit(C, M, at); return C.wait(3000); },
  }),
  leftovers: (run, ctx, p, sc) => {
    setThing(run, "table", 0);
    return indoors(run, ctx, p, {
      busy: true, speed: 40, cast: [["child"], ["grown", "leftovers"]], decor: sc.table, plan: atTable, spots: ends,
      beat: async (C, M, at) => { if (!(await C.wait(500))) return false; setDown(C, M[1], at, "grownAskew", 4, run); sit(C, M, at); return C.wait(6000); },
    });
  },
  // a slow walk in the real weather, with a stop to look about
  walk: (run, ctx, p) => visit(run, ctx, p, {
    speed: 40, cast: [["grown"], ["child"]], decor: null,
    spots: (x, d) => [x + d * 23, x - d * 23],
    beat: async (C, M, at) => { M.forEach((m) => C.pose(m.a, STAND, at.d)); if (!(await C.wait(900))) return false; C.pose(M[1].a, REACH, at.d); return C.wait(1500); },
  }),
};

// ---- one sequence
async function christmasGb(run, ctx) {
  run.xgSide = -(run.xgSide || -1); // alternate the side
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  const sc = scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p, sc);
  await run.sleep(1400);
}

defineSeason({
  id: "christmas-gb",
  name: "Christmas (United Kingdom)",
  since: "0.3.4",
  version: 2,
  cultures: ["uk"],
  date: DATE.fixed(12, 24, 12, 26), // the Eve is a main day: it takes turns with other calendars' Christmas Eve
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: christmasGb,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the dinner table", id: "table", min: 1 },
  },
  internals: { ART, XG_PAL, XG_TREE, PEOPLE, FATHER, TABLE, HEARTHS, CRACKER, PUDDING, STAND, SIT, PULL, REACH, TUG, HAND, atTable, atStocking, atTree, person, father, plan, FRONT, BY, EDGE, sprites },
});
} // end of the show's own code
}

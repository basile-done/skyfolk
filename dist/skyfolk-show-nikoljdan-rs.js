// Skyfolk 0.3.0, show file "nikoljdan-rs": built from src/seasons/nikoljdan-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "nikoljdan-rs";
export const helpers = ["doors","embers","route"];
export default function (K) {
"use strict";
const { $, CLAY_JUG, DATE, DECOR, DOOR_PAL, EMBER, LOOKS, PAL, SEASONS, STOP, actorAt, blank, bob, cardLeg, castPass, defineSeason, doorStop, doorWaves, dots, emberFire, emberSet, evening, firstBox, fr, frameHtml, grid, groupPass, hl, houseFront, lampsLit, lazyArt, legDir, legOnCard, line, lineAt, mirror, nod, onCardEl, onLeg, out, pen, puff, px, route, routeVia, safe, setDecor, smallHours, snowTop, stamp, steadyGlowHtml, stretchLeg, sweat, throughDoor, upperCards, wearFrame } = K;
{ // the show's own code
// nikoljdan-rs: Nikoljdan, St Nicholas's Day and the commonest family slava (Serbia, 19 December; lead-up 18 December: the woman of the house puts a braid, a dove and a wheat ear on the round slava bread and bakes it in the stove; 19 December: the table laid before dawn with the bread, the bowl of boiled wheat, a tall candle and a plain jug; in the morning the host lights the candle and he and the eldest guest turn the bread and break it; through the afternoon and at dusk guests come to the door, are given a spoonful of the wheat and go in; in the evening they leave)
//
// A household keeps its slava; every card is a room of the house or the
// street before it. Only what the sources record (their ids in the show's
// research notes): the slava, the family's patron-saint day and its main
// feast, St Nicholas the commonest (s11, s12, s13); the round bread baked
// and decorated with dough ornaments by the woman of the house the day
// before (s11, s12); the table with the bread, a bowl of sweet boiled wheat,
// a tall beeswax candle and wine (s11, s12); the candle lit by the host in
// the morning (s11, s12); the host and the eldest guest turn the bread and
// break it (s11, s12); a spoonful of the wheat offered to each guest at the
// door (s11, s12); guests uninvited, through the day (s11, s12).
// The show's own: the stove, who carries what to the table, the table laid
// before dawn, the candle kept burning to the evening, the farewell.
// Left out: the saint and his icon (no icon anywhere), the priest and the
// blessing (no rite drawn; the wine is not poured over the bread), the
// stamp, the cross and the lettering of the bread (it shows a braided rim,
// a dove and a wheat ear; broken, it splits by one upright gap), anyone
// drinking (the wine is a plain clay jug), the fasting dishes, folk dress,
// boots and gifts (this is not Moș Nicolae's 6 December).
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, every phase: bake (ornaments on the dough, into the stove, out
//     baked, onto the board).
//   day: small hours and dawn lay (the bread and the wheat set on the table);
//     morning bread (the candle lit, the bread turned and broken);
//     afternoon and dusk guests (to the door, a spoonful of wheat each, in);
//     evening farewell (out of the door, a wave, away).
// Weather: the table, the stove and the board are indoors and never change;
// the household inside wears only the heat's sweat. The guests come from
// outside with every shared look, and at the door the weather has its beat:
// umbrellas come down in rain and storm, snow is brushed off, feet are
// stamped in a frost; the door stands ajar in the heat. The stove's smoke
// leans with the wind. The candle's and the stove's glows are steady and
// larger at dusk, at night and in fog; nothing flashes.

// ---- art
const NK_PAL = {
  ...PAL, ...EMBER,
  p: "#f1dfb8", P: "#b98f58", m: "#c47d3a", M: "#8e5526", z: "#ecc07a", Y: "#7a4f1c", q: "#d8b66e", c: "#e9c66a", x: "#b8902e",
  I: "#3b3e44", i: "#b9bcc2", j: "#33343d", t: "#7a5a3c", f: "#3f6b4a", h: "#c9962e", U: "#6b2f4a", W: "#d6cfbf", T: "#b0643a",
}; // p P dough, m M crust, z glaze, Y wheat ear, q boiled wheat, c beeswax, x brass, I i stove iron and grey, j waistcoat, t brown coat, f green coat, h mustard coat, U plum dress, W cloth shade, T clay
const TABLE_PAL = { ...NK_PAL, t: "#86492a", f: "#e9c38f" }; // CLAY_JUG's shade and glaze light
// Template capitals → palette letters; unknown capitals clear.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ".")));

// A grown-up, 12 × 16, facing right: C hair or cap, H hair, M moustache, S
// collar or scarf, J dress or coat, W its front (apron, shirt), L legs, B
// shoes. Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7 (the front arm
// out at chest height).
const A_TOP = ["...CCCCC....", "..CCCCCCC...", "..HHsssss...", "..HHsssks...", "...H.sMMs...", "...SSSSSS...", "..JJWWWWJJ..", "..JJWWWWJs..", "..sJWWWWJ...", "...JWWWWJ...", "..JJWWWWJJ..", "..JJJJJJJJ.."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"], A_STAND, A_STAND,
];
const A_ARMS = [{}, { 7: "..JJWWWWJJ..", 8: ".sJWWWWJ...." }, {}, { 7: "..JJWWWWJJ..", 8: ".sJWWWWJ...." }, { 5: ".s.SSSSSS.s.", 6: "..JJWWWWJJ.." }, { 7: "sJJWWWWJJJJs", 8: "...JWWWWJ..." }, {}, { 6: "..JJWWWWJJss", 7: "..JJWWWWJ..." }];
const ADULT = A_ARMS.map((a, i) => [...fr(A_TOP, a), ...A_LEGS[i]]);
const PEOPLE = {
  hostess: { C: "k", H: "k", M: "s", S: "U", J: "U", W: "w", L: "U", B: "k" },
  host: { C: "k", H: "k", M: "s", S: "n", J: "j", W: "n", L: "j", B: "k" },
  elder: { C: "i", H: "i", M: "i", S: "t", J: "t", W: "t", L: "j", B: "k" },
  guestA: { C: "a", H: "a", M: "s", S: "e", J: "h", W: "h", L: "j", B: "k" },
  guestB: { C: "b", H: "b", M: "b", S: "f", J: "f", W: "f", L: "j", B: "k" },
};
// The woman of the house wears her hair in a bun: one pixel behind the head.
const BUN = ADULT.map((g) => dots(g, [[1, 1, "C"]]));
const people = (who) => tint(who === "hostess" ? BUN : ADULT, PEOPLE[who]);
const SLIP = 5, STAND = 6, REACH = 7;

// The round slava bread seen from the side, 15 × 6: 0 dough, 1 with the
// braided rim, 2 and the dove, 3 and the wheat ear, 4 baked, 5 baked and
// turned, 6 broken in two halves by one upright gap. Never a stamp, a cross
// or lettering.
const DOME = ["....XXXXX....", "..XXXXXXXXX..", ".XXXXXXXXXXX.", "XXXXXXXXXXXXX", "XXXXXXXXXXXXX", ".SSSSSSSSSSS."];
const DOVE = [[3, 1], [4, 1], [2, 2], [3, 2], [4, 2], [5, 2]];
const WHEAT = [[6, 3], [7, 2], [7, 1], [8, 1], [9, 2], [8, 0]];
function loaf(stage, baked) {
  const [X, S, b1, b2, dove, ear] = baked ? ["m", "M", "z", "M", "p", "Y"] : ["p", "P", "p", "P", "w", "P"];
  let g = DOME.map((r) => r.replace(/X/g, X).replace(/S/g, S));
  if (stage >= 1) g = fr(g, { 4: Array.from({ length: 13 }, (_, x) => (x % 2 ? b1 : b2)).join("") });
  if (stage >= 2) g = dots(g, DOVE.map(([x, y]) => [x, y, dove]));
  if (stage >= 3) g = dots(g, WHEAT.map(([x, y]) => [x, y, ear]));
  return g;
}
const BAKED = loaf(3, true);
const pad1 = (g) => g.map((r) => `.${r}.`);
const BROKEN = BAKED.map((r, y) => {
  const crumb = (s, at) => (s[at] !== "." && y > 0 && y < 5 ? s.slice(0, at) + "p" + s.slice(at + 1) : s);
  return `${crumb(r.slice(0, 6), 5)}...${crumb(r.slice(7), 0)}`;
});
const BREAD = [...[0, 1, 2, 3].map((k) => pad1(loaf(k, false))), pad1(BAKED), mirror(pad1(BAKED)), BROKEN];
// Small things in a hand, 9 × 5: 0 the dough bread, 1 the baked bread, 2 the bowl of boiled wheat with its spoon.
const HELD = [
  ["..ppppp..", ".pPpppwp.", "ppppppppp", "pPpPpPpPp", ".PPPPPPP."],
  ["..mmmmm..", ".mmpmmYm.", "mmmmmmmmm", "mzMzMzMzm", ".MMMMMMM."],
  ["......i..", ".wqqqqi..", "TTTTTTTTT", ".TTTTTTT.", "..TTTTT.."],
];
// The kneading board, 21 × 8: 0–3 the dough stages, 4 empty (flour), 5 the baked bread.
const BOARD_BASE = [...blank(21, 6), "lllllllllllllllllllll", ".aaaaaaaaaaaaaaaaaaa."];
const BOARD = [0, 1, 2, 3, 4, 5].map((k) => (k === 4 ? dots(BOARD_BASE, [[5, 5, "w"], [9, 5, "w"], [12, 5, "w"], [15, 5, "w"]]) : stamp(BOARD_BASE, BREAD[k === 5 ? 4 : k], 3, 0)));
// The household's wood stove, 18 × 18: an oven and a firebox, a pipe. 0
// cold; 1–2 the fire in the firebox window (the ember colours appear only
// there), the oven shut; 3–4 the same, the oven open.
function stove(f) {
  const g = grid(18, 18), [P, H] = pen(g), lit = f > 0, open = f >= 3, k = (f - 1) % 2;
  for (let y = 0; y <= 6; y++) { P(13, y, "I"); P(14, y, "I"); }
  P(13, 0, "i");
  H(0, 17, 7, "i");
  for (let y = 8; y <= 15; y++) H(0, 17, y, "I");
  for (let y = 9; y <= 13; y++) H(2, 5, y, "A");
  const [a, b, c, d] = !lit ? "kkkk" : k ? "EFFE" : "FEEE";
  P(3, 11, a); P(4, 11, b); P(3, 12, c); P(4, 12, d);
  for (let y = 9; y <= 14; y++) H(8, 15, y, open ? "k" : "j");
  if (!open) H(9, 14, 10, "i");
  else for (let y = 9; y <= 14; y++) { P(8, y, "i"); P(15, y, "i"); }
  for (const x of [1, 16]) { P(x, 16, "I"); P(x, 17, "I"); }
  return out(g);
}
const STOVE = [0, 1, 2, 3, 4].map(stove);
const STOVE_STATE = { cold: 0, fire: [1, 2], open: [3, 2] };
// The slava table, 40 × 18: a white cloth with thin red end stripes, the
// candle a tall stick with a three-pixel flame when lit. 0 bare
// (the unlit candle, the jug), 1 laid (the bread, the bowl of wheat), 2–3
// the candle lit, 4–5 lit and the bread turned, 6–7 lit and the bread broken.
function table(bread, flame) {
  const g = grid(40, 18), [P, H] = pen(g);
  for (let y = 3; y <= 8; y++) H(4, 5, y, "c");
  H(4, 5, 9, "x"); H(3, 6, 10, "x");
  if (flame == null) P(4, 2, "k");
  else { P(flame ? 5 : 4, 0, "E"); P(4, 1, flame ? "F" : "E"); P(5, 1, flame ? "E" : "F"); H(4, 5, 2, "E"); }
  let rows = out(g);
  if (bread != null) {
    rows = stamp(rows, BREAD[bread], 9, 5);
    rows = stamp(rows, ["......i", "..www.i", ".qqqqi.", "TTTTTTT", ".TTTTT.", "..ttt.."], 25, 5);
  }
  rows = stamp(rows, CLAY_JUG, 33, 3);
  const h = grid(40, 18), [Q, R] = pen(h);
  for (let y = 11; y <= 13; y++) R(0, 39, y, y === 13 ? "W" : "n");
  for (let y = 11; y <= 13; y++) { Q(2, y, "r"); Q(37, y, "r"); }
  R(1, 38, 14, "b");
  for (let y = 15; y <= 17; y++) { R(2, 3, y, "b"); R(36, 37, y, "b"); }
  return stamp(rows, out(h), 0, 0);
}
const TABLE = [table(null, null), table(4, null), table(4, 0), table(4, 1), table(5, 0), table(5, 1), table(6, 0), table(6, 1)];
const TABLE_STATE = { bare: 0, laid: 1, lit: [2, 2], turned: [4, 2], broken: [6, 2] };
// The house front (the doors family's): a brown door, the host as at the
// table (bareheaded, short brown hair, a white shirt front between the
// dark waistcoat's sides, dark trousers, two legs) holding the bowl of
// wheat; 5–7 as 2–4 with the doorway mirrored (his arm towards the left).
const doorway = (rows) => rows.map((r, y) => (y < 2 ? r : r.slice(0, 3) + [...r.slice(3, 15)].reverse().join("") + r.slice(15)));
function hostInDoor(g) {
  hl(g, 8, 10, 6, "s"); px(g, 7, 7, "k"); px(g, 11, 7, "k"); // short hair: a crown row and the temples, the face from the brow down
  for (let y = 9; y <= 13; y++) hl(g, 8, 10, y, "n");
  for (let y = 14; y <= 17; y++) px(g, 9, y, "k");
}
const HOUSE0 = [0, 1, 2, 3, 4].map((f) => houseFront(f, { shade: "W", dress: hostInDoor, more: (g) => { if (f === 2) hl(g, 10, 12, 11, "z"); if (f === 3) hl(g, 5, 6, 11, "z"); } }));
const HOUSE = [...HOUSE0, ...HOUSE0.slice(2).map(doorway)];
const DOOR_ART_PAL = { ...NK_PAL, ...DOOR_PAL.portaCastanha, Q: "#33343d", q: "#2e2a2a", h: "#f1ece2", X: "#9a4a2a", x: "#b8653c", t: "#8b9099", l: "#a8643a", v: "#a9b4b0", k: "#5a3f2a" }; // Q the host's waistcoat and trousers, q his hair; k the lit room behind him

const NK = (frames, o = {}) => ({ frames, pal: NK_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, NK(people(who))])),
  ...Object.fromEntries(["guestA", "guestB"].map((who) => [`${who}Snow`, NK(snowTop(people(who), { rel: true }), { ring: false })])), // only the guests come from outside
  bread: NK(BREAD), held: NK(HELD), board: NK(BOARD), stove: NK(STOVE), table: NK(TABLE, { pal: TABLE_PAL }),
  door: NK(HOUSE, { pal: DOOR_ART_PAL }), doorSnow: NK(snowTop([HOUSE[0]], { maxRow: 1, thick: 2 }), { ring: false, pal: DOOR_ART_PAL }),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// → { scene, table (its state as the sequence starts; null: none), door (a
// house front shows), stove, candle and stove glows (px), rest (the door's
// frame at rest: 1, ajar, in the heat) }.
const SCENES = ["bake", "lay", "bread", "guests", "farewell"];
function plan(ctx) {
  const lit = lampsLit(ctx), rest = ctx.band === "hot" ? 1 : 0;
  const P = { glow: lit ? 38 : 26, stoveGlow: lit ? 48 : 34, rest, table: null, door: false, stove: false };
  if (ctx.part === "lead") return { ...P, scene: "bake", stove: true };
  if (smallHours(ctx) || ctx.phase === "dawn") return { ...P, scene: "lay", table: "bare" };
  if (ctx.phase === "morning") return { ...P, scene: "bread", table: "laid" };
  return { ...P, scene: ctx.phase === "night" ? "farewell" : "guests", table: "broken", door: true };
}
// The weather's beat when the guests reach the door: the umbrellas come
// down, the snow is brushed off, feet are stamped in a frost; else none.
function arrival(ctx) {
  if (ctx.family === "rain" || ctx.family === "storm") return "furl";
  if (ctx.family === "snow") return "brush";
  return ctx.band === "freezing" ? "stamp" : null;
}

// ---- where things are: the household's card (the widest upper card,
// 180 px or more if there is one) and the door's (the next one; the same
// card's top-right corner with only one).
function places(run) {
  const W = run.nk;
  if (W.home && DECOR.forDecor(run.owner).some((c) => c.el === W.home)) return W;
  const up = upperCards(DECOR.forDecor(run.owner), 100, 0.85);
  const home = up.filter((c) => c.width >= 180).sort((a, b) => b.width - a.width)[0] || up[0], other = home && up.find((c) => c.el !== home.el);
  W.home = home ? home.el : null;
  W.doorEl = other ? other.el : W.home;
  return W;
}
const live = (d) => (d && !d.dead && !d.leaving ? d : null);
// A fire kept from an earlier sequence takes this one's glow size.
function glowTo(d, size) {
  if (d.data.glow !== size) { d.data.glow = size; DECOR.redraw(d); }
  return d;
}
// What this sequence's plan does not name goes (a new part or phase in the same window).
function tidy(run, p) {
  const W = run.nk, drop = (k) => { if (live(W[k])) DECOR.retire(W[k]); W[k] = null; };
  if (!p.stove) { drop("stove"); drop("board"); }
  if (p.table == null) drop("table");
  if (!p.door) drop("door");
}
function stoveOn(run, p) {
  const W = places(run);
  if (live(W.stove)) { emberSet(run, W.stove, "fire", 400); return glowTo(W.stove, p.stoveGlow); } // a halted bake leaves it open
  if (!W.home) return null;
  const sp = sprites().stove;
  return (W.stove = emberFire(run, { el: W.home }, {
    id: "stove", sprite: sp, frames: STOVE_STATE, lit: STOVE, state: "fire", zone: "top-left", inset: 14, sink: 2,
    glow: p.stoveGlow, glowAt: [9, 25], smokeAt: [29, 2], pick: onCardEl(W.home),
  }));
}
function boardOn(run, f) {
  const W = places(run);
  if (live(W.board)) { setBoard(run, f); return W.board; }
  if (!W.home) return null;
  const sp = sprites().board;
  return (W.board = run.decorate({
    id: "board", zone: "centre-top", at: 0.62, w: sp.w, h: sp.h, inset: 10, sink: 2, data: { f }, pick: onCardEl(W.home),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: `data-board="${box.data.f}"` }); },
  }));
}
function setBoard(run, f) {
  const d = live(run.nk.board);
  if (!d || d.data.f === f) return;
  d.data.f = f;
  DECOR.redraw(d);
  const b = firstBox(d);
  if (b && b.el.firstElementChild) run.fx(b.el.firstElementChild, [{ transform: "scale(.94)" }, { transform: "scale(1)" }], { duration: 300, easing: "ease-out", transformOrigin: "50% 100%" });
}
function tableOn(run, p) {
  const W = places(run);
  if (live(W.table)) { emberSet(run, W.table, p.table, 800); return glowTo(W.table, p.glow); } // each sequence starts from its own state
  if (!W.home) return null;
  const sp = sprites().table, alone = W.doorEl === W.home;
  return (W.table = emberFire(run, { el: W.home }, {
    id: "table", sprite: sp, frames: TABLE_STATE, lit: TABLE, state: p.table, zone: "centre-top", at: alone ? 0.32 : 0.5, inset: 10, sink: 2,
    glow: p.glow, glowAt: [11, 3], smoke: false, pick: onCardEl(W.home),
  }));
}
// The house front sits DX px in from the box's sides and DY px down; the
// warm light of the open door, when lamps are lit, is a steady glow DOOR_GLOW
// px wide centred on the doorway, its light showing round the house.
const DX = 24, DY = 16, DOOR_GLOW = 96;
function doorOn(run, p) {
  const W = places(run);
  if (live(W.door) || !W.doorEl) return live(W.door);
  const sp = sprites().door, alone = W.doorEl === W.home;
  return (W.door = run.decorate({
    id: "door", zone: alone ? "top-right" : "centre-top", at: alone ? undefined : 0.68, w: sp.w + 2 * DX, h: sp.h + DY, inset: 24 - DX, sink: 2, data: { f: p.rest }, pick: onCardEl(W.doorEl),
    draw: (box) => {
      const c = box.ctx || {}, f = box.data.f;
      box.el.innerHTML = (f >= 2 && lampsLit(c) ? steadyGlowHtml(DOOR_GLOW, DX + sp.w / 2, DY + sp.h * 0.5, { opacity: 0.8, attrs: "data-door-glow" }) : "")
        + frameHtml(sp, f, DX, DY, { attrs: `data-door="${f}"` }) + (c.family === "snow" ? frameHtml(sprites().doorSnow, 0, DX, DY, { attrs: "data-snow" }) : "");
    },
  }));
}
const setDoor = (run, f) => setDecor(run.nk.door, "f", f);
// Where a decoration's first box is: its card, its middle and ends (viewport px), or null.
function spot(d) {
  const b = live(d) && firstBox(d);
  return b ? { el: b.card.el, x: b.x + b.w / 2, l: b.x, r: b.x + b.w, b } : null;
}
// The card of element el a figure of `room` px fits on, or null.
const roomOn = (run, el, room) => (el && DECOR.forPass(run.owner).find((k) => k.el === el && k.room >= room)) || null;
// One leg across it (from the left), or null.
function legOn(run, el, room, side = 1) {
  const c = roomOn(run, el, room);
  return c ? cardLeg(c, side, 16) : null;
}

// ---- the people
const FIT = { umbrella: [4, -16], mouth: [6, 10], glow: 80 };
// Inside the house only the heat shows (sweat); from outside, every shared look.
const indoor = (run, el, look) => LOOKS.dress(run, el, look, {});
const outdoor = (run, el, look, who) => LOOKS.dress(run, el, look, { ...FIT, strips: { snow: sprites()[`${who}Snow`] } });
// A thing in the hand: carried (low) or held out (reach).
const hold = (el, k, out = false) => wearFrame(el, sprites().held, out ? 16 : 12, out ? 10 : 14, "held", k);
const flour = (run, x, y) => puff(run, x, y, { n: 2, spread: 6, colour: "#f4efe2", dy: -4 });

// ---- the scenes
// The eve: ornaments on the dough, into the stove, out baked, onto the board.
async function bake(run, ctx, p) {
  const st = stoveOn(run, p), bd = boardOn(run, 0);
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), s = spot(st), b = spot(bd), L = s && b ? legOn(run, b.el, S.hostess.h + 4) : null;
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 56, stand: STAND }, async (C) => {
    const a = C.actor(S.hostess, "hostess", { dress: (el) => indoor(run, el, look) });
    if (!L) { setBoard(run, 5); hold(a.el, 1); return C.stroll(a, run.nkSide, 8000); }
    const right = Math.max(L.x0, L.x1), atBoard = onLeg(L, b.r + 6), atStove = onLeg(L, s.r + 4);
    await $(C.drop(a, L, right, -1));
    await $(C.walk(a, L, atBoard));
    for (let k = 1; k <= 3; k++) {
      C.pose(a, REACH, -1);
      if (!(await C.wait(500))) return;
      setBoard(run, k);
      flour(run, b.x, b.b.y + 4);
      await $(C.wait(500));
      C.pose(a, STAND, -1);
      await $(C.wait(300));
    }
    C.pose(a, REACH, -1);
    await $(C.wait(400));
    setBoard(run, 4);
    let held = hold(a.el, 0);
    await $(C.walk(a, L, atStove));
    C.pose(a, REACH, -1);
    emberSet(run, st, "open", 400);
    await $(C.wait(700));
    held.remove();
    emberSet(run, st, "fire", 400);
    C.pose(a, STAND, -1);
    await $(C.wait(2600));
    C.pose(a, REACH, -1);
    emberSet(run, st, "open", 400);
    await $(C.wait(700));
    held = hold(a.el, 1, true);
    emberSet(run, st, "fire", 400);
    await $(C.wait(300));
    held.remove();
    held = hold(a.el, 1);
    await $(C.walk(a, L, atBoard));
    C.pose(a, REACH, -1);
    await $(C.wait(400));
    held.remove();
    setBoard(run, 5);
    await $(C.wait(900));
    C.pose(a, STAND, -1);
    await $(C.wait(1400));
    await $(C.walk(a, L, right));
    await $(C.exit(a, 1));
  });
  await run.sleep(1200);
}
// Two of the household at the table, either side of it: each drops in from
// its end of the card (who[0] from the left, at the candle's end), walks up,
// faces the table; beat(C, at) (at: [{ a, d }]); then off the way they came.
// Without a card they fit on: beat(C, null), then a stroll along the bottom.
async function atTable(run, ctx, who, carry, beat) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), t = spot(run.nk.table), L = t && legOn(run, t.el, S.host.h + 4);
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 54, stand: STAND }, async (C) => {
    const A = who.map((w) => C.actor(S[w], w, { dress: (el) => indoor(run, el, look) }));
    const H = A.map((a, i) => (carry[i] != null ? hold(a.el, carry[i]) : null));
    if (!L) {
      if (!(await beat(C, null, H))) return;
      await Promise.all(A.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, i ? -1 : 1, 8000))));
      return;
    }
    const at = A.map((a, i) => ({ a, d: i ? -1 : 1, from: i ? Math.max(L.x0, L.x1) : Math.min(L.x0, L.x1), x: onLeg(L, i ? t.r + 6 : t.l - 6) }));
    const go = await Promise.all(at.map((q, i) => C.wait(i * 700).then((ok) => ok && C.drop(q.a, L, q.from, q.d)).then((ok) => ok && C.walk(q.a, L, q.x)).then((ok) => ok && (C.pose(q.a, STAND, q.d), true))));
    if (!go.every(Boolean) || !(await beat(C, at, H))) return;
    await Promise.all(at.map((q, i) => C.wait(i * 400).then((ok) => ok && C.walk(q.a, L, q.from)).then((ok) => ok && C.exit(q.a, -q.d))));
  });
}
// Before dawn and at dawn: the bread and the bowl of wheat set on the table.
async function lay(run, ctx, p) {
  const T = tableOn(run, p);
  await atTable(run, ctx, ["hostess", "host"], [1, 2], async (C, at, H) => {
    if (at) {
      at.forEach((q) => C.pose(q.a, REACH, q.d));
      if (!(await C.wait(700))) return false;
    }
    H.forEach((h) => h && h.remove());
    emberSet(run, T, "laid", 600);
    if (at) at.forEach((q) => C.pose(q.a, STAND, q.d));
    return C.wait(1800);
  });
  await run.sleep(1200);
}
// The morning: the host lights the candle; he and the eldest guest turn the bread twice and break it, and nod.
async function bread(run, ctx, p) {
  const T = tableOn(run, p);
  await atTable(run, ctx, ["host", "elder"], [null, null], async (C, at) => {
    if (at) C.pose(at[0].a, REACH, 1);
    if (!(await C.wait(600))) return false;
    await emberSet(run, T, "lit", 1500);
    if (at) at.forEach((q) => C.pose(q.a, STAND, q.d));
    if (!(await C.wait(900))) return false;
    if (at) at.forEach((q) => C.pose(q.a, REACH, q.d));
    for (const s of ["turned", "lit", "turned"]) {
      emberSet(run, T, s, 400);
      if (!(await C.wait(800))) return false;
    }
    emberSet(run, T, "broken", 700);
    if (!(await C.wait(1100))) return false;
    if (at) at.forEach((q, i) => { C.pose(q.a, STAND, q.d); nod(run, q.a, 600 + i * 100); });
    return C.wait(1600);
  });
  await run.sleep(1200);
}
// The weather at the door, on each guest (furl, brush, stamp).
async function arrive(run, C, M, how) {
  if (!how) return true;
  for (const m of M) {
    const at = actorAt(m.a.el);
    if (how === "furl") {
      m.a.el.querySelectorAll('[data-look="umbrella"]').forEach((e) => run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 400, fill: "forwards" }));
      if (at) puff(run, at.x, at.y - 30, { n: 4, spread: 12, colour: "#bcd3e0", dy: 6 });
    } else if (how === "brush") {
      C.pose(m.a, REACH);
      m.a.el.querySelectorAll('[data-look="snow"]').forEach((e) => run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" }));
      if (at) puff(run, at.x, at.y - 24, { n: 5, spread: 12 });
    } else bob(run, m.a, [0, -2, 0, -2, 0], 600);
    if (!(await C.wait(how === "furl" && C.run.ctx().family === "storm" ? 250 : 450))) return false;
    C.pose(m.a, STAND);
  }
  return C.wait(300);
}
// A knock: the door nudges a pixel and back.
async function knock(run, C) {
  const b = firstBox(run.nk.door), el = b && b.el.querySelector("[data-door]");
  if (el) run.fx(el, [{ transform: "translateX(0)" }, { transform: "translateX(1px)" }, { transform: "translateX(0)" }], { duration: 240 });
  return $(C.wait(360));
}
// The afternoon and dusk: two guests over the cards to the door (with no
// route, along the door's card; with no card to walk on, along the bottom
// while the host waves from the door); the weather's beat, a knock; the host opens with the
// bowl of wheat; each in turn steps up, takes a spoonful, nods and goes in;
// the door shuts.
const GUEST = { name: "guest" }; // the guests' actor name, written as `name: "guest"` for the self-test descriptor's check
async function guests(run, ctx, p) {
  tableOn(run, p);
  const dr = doorOn(run, p);
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, side = run.nkSide, d0 = spot(dr);
  const room = S.guestA.h + (look.acc === "umbrella" ? 18 : 4);
  const one = d0 && roomOn(run, d0.el, room);
  const legs = routeVia(run, { side, room, max: 3, want: d0 ? new Set([d0.el]) : undefined }) || (one ? [cardLeg(one, side)] : null);
  await castPass(run, { side, legs, speed: 58 * k, cycle: 480 / k, stand: STAND }, async (C, L) => {
    const M = ["guestA", "guestB"].map((w, i) => ({ i, a: C.actor(S[w], GUEST.name, { dress: (el) => outdoor(run, el, look, w) }) }));
    const d = spot(dr), g = L && d ? legOnCard(L, d.el) : -1;
    if (g >= 0) { const dir = legDir(L[g]); stretchLeg(L[g], d.x - dir * 80, d.x + dir * 4); }
    const stops = g < 0 ? [] : [{ ...lineAt(L, g, d.x, 24, 2, 22), end: true, action: () => safe(() => atDoor(run, C, M, L[g], d.x, ctx, p)) }];
    // No card the guests may walk on (one row right under the strip): they pass along the bottom while the host waves from the door.
    if (g < 0 && d) doorWaves(run, { data: { spots: [d] } }, (s, f) => setDoor(run, f), p.rest);
    return groupPass(C, L, M, { side, gap: 22, formation: "line", beat: "all", stops, stand: STAND, edge: 20, slip: look.slip && { who: (m) => m.i === 0, min: 90, frame: SLIP } });
  });
  if (!run.dead) setDoor(run, p.rest);
  await run.sleep(1200);
}
async function atDoor(run, C, M, L, cx, ctx, p) {
  const front = M[0].a.x, face = Math.sign(cx - front) || 1, frame = (f) => setDoor(run, f >= 2 && face > 0 ? f + 3 : f);
  M.forEach((m) => C.pose(m.a, STAND, face));
  await $(arrive(run, C, M, arrival(ctx)));
  const ok = await doorStop(C, frame, {
    hold: async () => { await knock(run, C); await knock(run, C); frame(1); await $(C.wait(400)); return true; },
    gifts: M.length, gap: 250,
    give: async (C2, i) => {
      const m = M[i];
      if (i) { await $(C.walk(m.a, L, front)); C.pose(m.a, STAND, face); } // steps up to where the first stood
      C.pose(m.a, REACH, face);
      await $(C.wait(900));
      C.pose(m.a, STAND, face);
      nod(run, m.a, 600);
      await $(C.wait(500));
      return throughDoor(C, m.a, cx, false, { L, stand: STAND, ms: 400 });
    },
    after: () => C.wait(400),
    close: 600, rest: p.rest,
  });
  if (!ok) throw STOP;
  return C.wait(1800);
}
// The evening: the door opens, the guests step out and nod, the host waves, they walk away over the card.
async function farewell(run, ctx, p) {
  tableOn(run, p);
  const dr = doorOn(run, p);
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), d0 = spot(dr), L = d0 && legOn(run, d0.el, S.guestA.h + (look.acc === "umbrella" ? 18 : 4));
  await castPass(run, { side: run.nkSide, legs: L ? [L] : null, speed: 54, stand: STAND }, async (C) => {
    const M = ["guestA", "guestB"].map((w) => C.actor(S[w], GUEST.name, { dress: (el) => outdoor(run, el, look, w) }));
    if (!L) {
      await Promise.all(M.map((a, i) => C.wait(i * 700).then((ok) => ok && C.stroll(a, run.nkSide, 8000))));
      return;
    }
    const d = spot(dr), cx = d.x, far = Math.abs(L.x1 - cx) >= Math.abs(L.x0 - cx) ? L.x1 : L.x0, dir = Math.sign(far - cx) || 1;
    const frame = (f) => setDoor(run, f >= 2 && dir < 0 ? f + 3 : f);
    frame(1);
    await $(C.wait(350));
    frame(2);
    for (const [i, a] of M.entries()) { // each out of the doorway; the first walks on to make room
      a.el.style.opacity = "0";
      C.place(a, cx, L.y, dir);
      C.pose(a, STAND, dir);
      await $(throughDoor(C, a, onLeg(L, cx + dir * 16), true, { d: dir, step: 12, stand: STAND, ms: 450 }));
      if (!i) await $(C.walk(a, L, onLeg(L, cx + dir * 38)));
    }
    M.forEach((a) => C.pose(a, STAND, -dir));
    frame(4);
    M.forEach((a, i) => nod(run, a, 600 + i * 150));
    await $(C.wait(1500));
    frame(2);
    await Promise.all(M.map((a, i) => C.wait(i * 500).then((ok) => ok && C.walk(a, L, far)).then((ok) => ok && C.exit(a, dir))));
    frame(1);
    await $(C.wait(500));
    frame(p.rest);
  });
  if (!run.dead) setDoor(run, p.rest);
  await run.sleep(1200);
}
const PLAY = { bake, lay, bread, guests, farewell };

// ---- one sequence
async function nikoljdan(run, ctx) {
  run.nk = run.nk || {};
  run.nkSide = -(run.nkSide || -1); // alternate the side the guests come from
  const p = plan(ctx);
  tidy(run, p);
  await PLAY[p.scene](run, ctx, p);
}

defineSeason({
  id: "nikoljdan-rs",
  name: "Nikoljdan",
  since: "0.3.0",
  aka: ["Никољдан", "Sveti Nikola", "Свети Никола"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.fixed(12, 19),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: nikoljdan,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a guest", select: '[data-sf-actor="guest"]' },
    decor: { name: "the slava table", id: "table", min: 1 },
  },
  internals: {
    ART, NK_PAL, TABLE_PAL, DOOR_ART_PAL, PEOPLE, ADULT, BREAD, BAKED, BROKEN, DOVE, WHEAT, HELD, BOARD, STOVE, STOVE_STATE, TABLE, TABLE_STATE, HOUSE,
    SLIP, STAND, REACH, SCENES, CLAY_JUG, plan, arrival, people, sprites,
  },
});
} // end of the show's own code
}

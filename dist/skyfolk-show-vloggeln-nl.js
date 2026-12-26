// Skyfolk 0.3.4, show file "vloggeln-nl": built from src/seasons/vloggeln-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "vloggeln-nl";
export const helpers = ["church","diary","props"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blankFirst, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeFrame, fadeIn, fadeOut, firstBox, frameHtml, grid, lampsLit, lazyArt, line, onCardEl, out, ownCard, pen, pickCard, plainCross, platforms, propLive, px, roofSnow, snowTop, upperCards, westernEaster, windOf } = K;
{ // the show's own code
// vloggeln-nl: Vlöggeln in Ootmarsum, Easter Sunday and Monday (small hours and dawn: eight men in beige raincoats and hats sing and walk round the church; morning: three horse wagons bring wood to the pile; afternoon: the eight join hands by the pile and lead a long chain through a house and on; dusk: small children are lifted three times; evening: a quiet walk home, the pile standing)
//
// One play() is one scene, picked by the time of day (plan(); the unit tests
// pin it down). The date keeps only the wagons seen in the morning, so the
// pile never gets lower. The chain is one set of animations made in the same
// step: one speed, one pitch, so hand stays in hand; townsfolk appear only
// behind the last one.

// ---- art
const VL_PAL = {
  ...PAL, C: "#cdb58c", q: "#a8906a", h: "#4a3526", H: "#2b1f18", // coat, its shade, hat, hat band
  B: "#a8553a", c: "#7d3e2c", V: "#4d5564", U: "#b98a6a", L: "#ffd98a", K: "#2b2b33", // brick, roofs, walls, windows
  m: "#6a4a2a", t: "#8b6238", p: "#c99a63", M: "#4a3320", E: "#ead3a4", // wood, a cut end
  z: "#7a4b2b", Z: "#3a2416", G: "#3f7a4a", // horse, cart
  f: "#4f8a5b", i: "#7a4a78", x: "#b5623a", // jackets
};

// A grown-up, 12 × 22 (the body 18 high under TOP rows kept for the raised
// arms), facing right. Frames: 0-3 walk hand in hand (arms out to both
// edges), 4 stand hand in hand, 5 stand, arms down, 6 joined hands raised, 7
// both arms straight up over the head (lifting a child: the hands TOP + 18
// art px over the feet), 8-11 walk, arms down, 12 wave.
const TOP = 4;
const LEGS = [
  ["...kk..kk...", "...kk..kk...", "...kk..kk...", "..kkk..kkk.."],
  ["...kkkkkk...", "..kk....kk..", "..kk....kk..", ".kkk....kkk."],
  ["....kkkk....", "....kkk.....", "....kk......", "....kkk....."],
  ["...kkkkkk...", "...kk...kk..", "..kk.....kk.", "..kkk....kkk"],
];
function man(o, arms, leg) {
  const g = grid(12, 18 + TOP), [p, h] = pen(g), J = o.J, j = o.j;
  const P = (x, y, ch) => p(x, y + TOP, ch), H = (a, b, y, ch) => h(a, b, y + TOP, ch);
  if (o.hat) { H(4, 7, 0, "h"); H(3, 8, 1, "h"); H(3, 8, 2, "H"); H(1, 10, 3, "h"); }
  else { H(4, 7, 1, o.hair); H(3, 8, 2, o.hair); H(3, 8, 3, o.hair); if (o.long) for (let y = 4; y < 8; y++) P(3, y, o.hair); }
  for (let y = 4; y <= 6; y++) H(4, 8, y, "s");
  P(3, 4, o.hat ? "a" : o.hair); P(7, 4, "k");
  H(5, 6, 7, "s");
  const hem = o.hat ? 14 : 12;
  for (let y = 8; y <= hem; y++) { H(3, 8, y, J); P(3, y, j); }
  if (o.hat) { for (let y = 9; y <= 14; y += 2) P(6, y, "q"); if (o.blow) { P(2, 13, J); P(2, 14, J); P(1, 14, J); } }
  else if (o.blow) { P(2, 11, J); P(1, 11, J); }
  LEGS[leg].forEach((row, y) => [...row].forEach((ch, x) => { if (ch !== "." && 14 + y > hem) P(x, 14 + y, ch); }));
  const arm = (pts) => pts.forEach(([x, y], i) => P(x, y, i === pts.length - 1 ? "s" : j));
  if (arms === "link") { arm([[2, 9], [1, 10], [0, 10]]); arm([[9, 9], [10, 10], [11, 10]]); }
  else if (arms === "join") { arm([[2, 8], [1, 6], [1, 5], [0, 4]]); arm([[9, 8], [10, 6], [10, 5], [11, 4]]); }
  else if (arms === "lift") for (const x of [2, 9]) arm(Array.from({ length: 9 + TOP }, (_, i) => [x, 8 - i]));
  else { arm([[2, 9], [2, 10], [2, 11], [2, 12]]); arm(arms === "wave" ? [[9, 8], [10, 7], [10, 6], [10, 4]] : [[9, 9], [9, 10], [9, 11], [9, 12]]); }
  return out(g);
}
const sheet = (o) => [
  ...[0, 1, 0, 3].map((l) => man(o, "link", l)), man(o, "link", 0), man(o, "down", 0), man(o, "join", 0), man(o, "lift", 0),
  ...[0, 1, 2, 3].map((l) => man(o, "down", l)), man(o, "wave", 0),
];
const F = { walk: 0, hands: 4, stand: 5, joined: 6, lift: 7, free: 8, wave: 12 };
const FOLK = {
  poaskearl: { hat: true, J: "C", j: "q" },
  a: { J: "u", j: "u", hair: "a" }, b: { J: "f", j: "f", hair: "H", long: true },
  c: { J: "i", j: "i", hair: "y" }, d: { J: "x", j: "x", hair: "b" },
};
const PEOPLE = Object.fromEntries(Object.entries(FOLK).flatMap(([k, o]) => [[k, sheet(o)], [`${k}Blow`, sheet({ ...o, blow: true })]]));
// Snow on the head, and drops of rain on the head and shoulders.
const SNOW = snowTop(PEOPLE.poaskearl, { rel: true }), SNOWF = snowTop(PEOPLE.a, { rel: true });
// Drops on the ringed frame grid (one art px larger all round) at [x, y].
const dropsOf = (frames, at) => frames.map((f) => Array.from({ length: f.length + 2 }, (_, y) => Array.from({ length: f[0].length + 2 }, (_, x) => (at.some(([a, b]) => a === x && b === y) ? "g" : ".")).join("")));
const DROPS = dropsOf(PEOPLE.poaskearl, [[5, 2 + TOP], [9, 3 + TOP], [3, 9 + TOP], [10, 10 + TOP]]);

// A small child, 10 × 12: 0 stands, 1 is held up.
function child(J, up) {
  const g = grid(10, 12), [P, H] = pen(g);
  H(3, 6, 0, "a"); H(2, 7, 1, "a");
  for (let y = 2; y <= 4; y++) H(3, 6, y, "s");
  P(2, 2, "a"); P(6, 2, "k");
  for (let y = 5; y <= 8; y++) H(3, 6, y, J);
  for (let y = 9; y <= 10; y++) { P(3, y, "u"); P(6, y, "u"); }
  H(2, 3, 11, "k"); H(6, 7, 11, "k");
  if (up) { for (const [x, y] of [[2, 5], [1, 4], [7, 5], [8, 4]]) P(x, y, J); P(1, 3, "s"); P(8, 3, "s"); }
  else { for (const y of [6, 7]) { P(2, y, J); P(7, y, J); } P(2, 8, "s"); P(7, 8, "s"); }
  return out(g);
}
const KIDS = { red: [child("r", false), child("r", true)], yellow: [child("y", false), child("y", true)] };
const SNOWK = snowTop(KIDS.red, { rel: true }), DROPSK = dropsOf(KIDS.red, [[4, 1], [7, 2], [3, 7]]);

// A farm wagon behind a horse, 44 × 18, facing right: frames 0-3 loaded, 4-7
// empty; the horse's legs step and the spokes turn.
function wagon(f, load) {
  const g = grid(44, 18), [P, H, V] = pen(g);
  if (load) for (let x = 2; x <= 21; x++) for (let y = 3 + ((x * 7) % 3); y < 9; y++) P(x, y, "mtMtpm"[(x * 5 + y * 3) % 6]);
  H(1, 23, 9, "G"); H(1, 23, 10, "G"); H(1, 23, 11, "Z"); V(1, 7, 11, "Z"); V(23, 7, 11, "Z");
  H(23, 29, 11, "Z"); // the shaft
  for (const cx of [6, 18]) {
    for (let y = -4; y <= 4; y++) for (let x = -4; x <= 4; x++) { const r = x * x + y * y; if (r <= 18 && r >= 9) P(cx + x, 13 + y, "Z"); }
    for (let k = -2; k <= 2; k++) if (f % 2) { P(cx + k, 13 + k, "p"); P(cx + k, 13 - k, "p"); } else { P(cx + k, 13, "p"); P(cx, 13 + k, "p"); }
    P(cx, 13, "k");
  }
  for (let y = 7; y <= 11; y++) H(28, 38, y, "z");
  for (let y = 4; y <= 7; y++) H(36 + (7 - y) % 2, 39, y, "z");
  H(37, 42, 2, "z"); H(37, 43, 3, "z"); H(40, 43, 4, "z"); P(38, 1, "z"); P(40, 3, "k");
  V(35, 4, 7, "Z"); V(36, 3, 5, "Z"); V(27, 7, 13, "Z"); P(26, 12, "Z");
  const step = [[0, 0, 0, 0], [1, -1, 1, -1], [0, 0, 0, 0], [-1, 1, -1, 1]][f % 4];
  [29, 31, 35, 37].forEach((x, i) => { V(x, 12, 13, "z"); V(x + step[i], 14, 16, "z"); P(x + step[i], 17, "k"); });
  return out(g);
}
const WAGON = [0, 1, 2, 3, 4, 5, 6, 7].map((f) => wagon(f % 4, f < 4));
// px rolled in one cycle of four frames: each turns the spokes an eighth of
// a wheel about 17 px across (53 px round)
const WHEEL = (4 * 53) / 8;
const BUNDLE = [["t..p..m.t.", "tmmttmmttm", "mtmmtmtmtp", "tmmttmmttm", ".t..m..p.."]];

// The wood pile, 34 × 24, three heights: branches laid every way in a heap,
// a ragged outline with branch ends sticking out, a few pale cut ends; then
// the same with snow.
function pile(level) {
  const g = grid(34, 24), [P] = pen(g), top = [13, 7, 1][level], hash = (x, y) => ((x * 73) ^ (y * 151) ^ (x * y * 7)) & 15;
  const halfAt = (y) => Math.round(4 + 12 * Math.sqrt((y - top) / (23 - top))) + (hash(y, 5) % 3) - 1;
  for (let y = top; y < 24; y++) for (let x = 17 - halfAt(y); x < 17 + halfAt(y); x++) P(x, y, hash(x, y) < 5 ? "M" : hash(x, y) < 9 ? "m" : "t");
  // branches: short strokes, slanting both ways
  for (let y = top + 1, i = 0; y < 23; y += 2, i++) {
    const h = halfAt(y) - 2, x = 17 - h + ((i * 7) % Math.max(1, 2 * h - 4)), d = i % 2 ? 1 : -1;
    line(g, x, y, x + 4 * d, y + (i % 3 ? 1 : 2), i % 3 ? "M" : "p");
  }
  // branch ends sticking out of the outline, up and out
  for (let y = top + 2, i = 0; y < 21; y += 4, i++) {
    const s = i % 2 ? 1 : -1, x = 17 + s * halfAt(y) - (s > 0 ? 1 : 0);
    line(g, x, y, x + s * 3, y - 2, i % 3 ? "t" : "M");
  }
  // cut ends, pale
  for (let y = top + 3, i = 0; y < 23; y += 3, i++) { const h = halfAt(y) - 2; P(17 - h + ((i * 11) % Math.max(1, 2 * h)), y, "E"); }
  return out(g);
}
const piles = [0, 1, 2].map(pile);
const PILE = [...piles, ...piles.map((r) => roofSnow(r, "mtMpE"))];
// The church, 34 × 39: a tower with a pointed roof, the plain cross every
// church carries on top of it (plainCross, three rows), and a nave. Frames:
// unlit, lit, then both with snow on the roofs under the cross.
const CROSS = 3;
function church(lit) {
  const g = grid(34, 36 + CROSS), [, h] = pen(g), w = lit ? "L" : "K", H = (a, b, y, ch) => h(a, b, y + CROSS, ch);
  plainCross(g, 7, 0, "k");
  for (let y = 0; y <= 10; y++) H(7 - Math.round(y / 2), 8 + Math.round(y / 2), y, "V");
  for (let y = 11; y < 36; y++) H(3, 12, y, "U");
  for (const y of [14, 15, 16, 17]) H(6, 9, y, w);
  for (let y = 31; y < 36; y++) H(6, 9, y, "a");
  for (let y = 17; y <= 23; y++) H(13, 31 + Math.min(2, Math.floor((y - 17) / 3)), y, "V");
  for (let y = 24; y < 36; y++) H(13, 32, y, "U");
  for (const x of [15, 21, 27]) for (let y = 26; y <= 31; y++) H(x, x + 2, y, w);
  return out(g);
}
const CHURCH = [church(false), church(true), roofSnow(church(false), "V", CROSS), roofSnow(church(true), "V", CROSS)];
// A gable house with an open door, 22 × 30; frames as the church's.
function house(lit) {
  const g = grid(22, 30), [, H] = pen(g);
  [[9, 12], [7, 14], [5, 16], [3, 18]].forEach(([a, b], i) => { for (let y = i * 3; y < i * 3 + 3; y++) H(a, b, y, "B"); H(a, b, i * 3, "c"); });
  for (let y = 12; y < 30; y++) H(2, 19, y, "B");
  for (const y of [7, 8, 9]) H(9, 12, y, lit ? "L" : "K");
  H(5, 16, 13, "c");
  for (let y = 14; y < 30; y++) H(6, 15, y, "K");
  return out(g);
}
const HOUSE = [house(false), house(true), roofSnow(house(false), "Bc"), roofSnow(house(true), "Bc")];
const SONG = [["..k..", "...k.", "k..k.", "...k.", "..k.."]];

const art = (frames, o = {}) => ({ frames, pal: VL_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).map(([k, v]) => [k, art(v)])),
  ...Object.fromEntries(Object.entries(KIDS).map(([k, v]) => [k, art(v)])),
  snow: art(SNOW, { ring: false }), snowFolk: art(SNOWF, { ring: false }), drops: art(DROPS, { ring: false }),
  snowKid: art(SNOWK, { ring: false }), dropsKid: art(DROPSK, { ring: false }),
  wagon: art(WAGON), bundle: art(BUNDLE), pile: art(PILE), church: art(CHURCH), house: art(HOUSE), song: art(SONG),
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
const SCENES = ["kerkgang", "kerkgang", "houtwagens", "sliert", "optillen", "avond"]; // by cell(ctx)
const PITCH = 24, EIGHT = 8, SPEED = 55;
const levelOf = (wagons) => (wagons >= 3 ? 2 : wagons >= 1 ? 1 : 0);
function plan(ctx, st = {}) {
  const c = cell(ctx), f = ctx.family, scene = SCENES[c], wild = WILD(f);
  return {
    scene,
    pile: c === 2 ? levelOf(st.wagons || 0) : c >= 3 ? 2 : 0,
    pace: wild ? 1.3 : ctx.band === "hot" ? 0.85 : 1,
    blow: wild || windOf(ctx) === 2,
    lit: lampsLit(ctx), snow: f === "snow", wet: f === "rain" || f === "storm", dim: f === "fog",
  };
}
// The free stretches of a card [l, r] beside a box { x, w } (null: none), 8 px
// off it: [a, b] left and right of it.
function sides(l, r, box, m = 8) {
  if (!box) return { left: [l, l], right: [l, r] };
  return { left: [l, Math.max(l, box.x - m)], right: [Math.min(r, box.x + box.w + m), r] };
}
// Where n stand, `pitch` apart, beside the box: the wider side first, from
// the box outwards, the rest on the other side; no one where there is no room.
// → [{ x, s }] (s: -1 left of the box, 1 right of it).
function places(l, r, box, n, pitch = PITCH) {
  const z = sides(l, r, box), list = [-1, 1].map((s) => ({ s, iv: s < 0 ? z.left : z.right })).sort((a, b) => b.iv[1] - b.iv[0] - (a.iv[1] - a.iv[0]));
  const res = [];
  for (const { s, iv } of list) for (let k = 0; res.length < n && (k + 1) * pitch <= iv[1] - iv[0]; k++) res.push({ x: s < 0 ? iv[1] - pitch * (k + 0.5) : iv[0] + pitch * (k + 0.5), s });
  return res;
}
// The eight by the church: half on each side of it, from the church outwards,
// where each side holds half (so that each half finds room on the other side
// after the round); else as places() puts them.
function pairs(l, r, box, n, pitch = PITCH) {
  const z = sides(l, r, box), cap = (iv) => Math.floor((iv[1] - iv[0]) / pitch), h = Math.ceil(n / 2);
  if (!box || cap(z.left) < h || cap(z.right) < h) return places(l, r, box, n, pitch);
  const res = [];
  for (let k = 0; res.length < n; k++) for (const s of [1, -1]) if (res.length < n && (s > 0 ? k < h : k < n - h)) res.push({ x: s < 0 ? z.left[1] - pitch * (k + 0.5) : z.right[0] + pitch * (k + 0.5), s });
  return res;
}
// The round of the church (box): each of men [{ x, s }] goes in behind the
// flank on its own side and comes out of the other, the file of each side in
// the order it went in (the nearest to the church first); where a side
// cannot take the file of the other, everyone comes back out of the flank it
// went in at. The first out walks furthest: to a place from the church
// outwards. → per man { s (the side it comes out on), k (its place in its
// file), x }.
function round(l, r, box, men, pitch = PITCH) {
  const z = sides(l, r, box), mid = box.x + box.w / 2, res = [], iv = (s) => (s < 0 ? z.left : z.right);
  const cap = (s) => Math.floor((iv(s)[1] - iv(s)[0]) / pitch), count = (s) => men.filter((m) => m.s === s).length;
  const swap = cap(-1) >= count(1) && cap(1) >= count(-1);
  for (const s of [-1, 1]) {
    const t = swap ? -s : s, v = iv(t);
    const file = men.map((m, i) => i).filter((i) => men[i].s === s).sort((i, j) => Math.abs(men[i].x - mid) - Math.abs(men[j].x - mid));
    file.forEach((i, j) => {
      const k = file.length - 1 - j;
      res[i] = { s: t, k: j, x: t < 0 ? v[1] - pitch * (k + 0.5) : v[0] + pitch * (k + 0.5) };
    });
  }
  return res;
}
// The chain's line: the standing ones at xs (the leader first, each further
// back against direction d: a row, or two rows with a gap, as on both sides
// of the pile), the rest come on behind the last of them at its place. Each
// waits so that, once all walk, they are one pitch apart (the front of a row
// with a gap behind it waits for the back to close up).
// → per member: { x, wait (px of walking before it sets off) }.
function lineUp(xs, d, n, pitch = PITCH) {
  const last = xs[xs.length - 1], list = Array.from({ length: n }, (_, i) => ({ x: i < xs.length ? xs[i] : last }));
  // where each would be at walk 0 in one even line: the leader's place, a pitch back each
  list.forEach((m, i) => { m.wait = d * (m.x - (xs[0] - d * pitch * i)); });
  const lo = Math.min(...list.map((m) => m.wait));
  list.forEach((m) => { m.wait -= lo; });
  return list;
}
// A row of up to n from x0 against direction d (x0 the first, nearest the
// way the chain goes), one pitch apart, its last no further than x1.
const standRow = (x0, x1, d, n, pitch = PITCH) => Array.from({ length: Math.max(0, Math.min(n, Math.floor(((x0 - x1) * d) / pitch) + 1)) }, (_, i) => x0 - d * pitch * i);

// ---- on the cards
const phoneOf = () => innerWidth < 600;
const legY = (c) => c.top - (c.cap ? 2 : 0);
// The card the scene's figures stand on (its decorations go on the same
// card): only from the platforms for characters, and only one that holds a
// scene's whole cast (CARD px: the eight beside the church, the house or the
// pile; the pile, the man and a wagon with room to roll); none (the bottom
// edge of the screen) when there is none.
const CARD = 340;
function homeCard(run) {
  const W = run.vl, all = DECOR.forPass(run.owner), kept = W.home && all.find((c) => c.el === W.home && c.width >= CARD);
  if (kept) return kept;
  const up = upperCards(all, 150).filter((q) => q.width >= CARD), own = ownCard(run);
  const wide = up.filter((q) => q.room >= 70 && q.el !== own);
  const c = blankFirst(wide, { w: 300, up: 40 })[0] || pickCard(up, CARD, { room: 64, own });
  W.home = c ? c.el : null;
  return c;
}
// A decoration of the show by id on card c, kept while the scene wants it.
function decor(X, id, c, sp, frame, o = {}) {
  const { run } = X, W = run.vl, had = W.decor[id];
  W.want.add(id);
  if (propLive(had) && !had.leaving && had.data.card === c.el) {
    fadeFrame(run, had, frame);
    return had;
  }
  return (W.decor[id] = run.decorate({
    id, zone: "centre-top", at: o.at, w: sp.w, h: sp.h, sink: 2, inset: 4, pick: onCardEl(c.el),
    data: { f: frame, card: c.el, dim: !!X.p.dim },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); box.el.style.opacity = box.data.dim ? "0.85" : "1"; },
    grow: fadeIn, leave: fadeOut, keep: () => run.vl.want.has(id),
  }));
}
const houseFrame = (p) => (p.lit ? 1 : 0) + (p.snow ? 2 : 0);
const boxOf = (d) => (propLive(d) ? firstBox(d) : null);

// The actor the live self-test looks for: one of the eight.
const MAN = { name: "poaskearl" };
// An actor of the show, dressed for the weather.
function figure(X, C, who, name, o = {}) {
  const { run, p, S, look } = X, man = who === "poaskearl";
  const a = C.actor(S[p.blow ? `${who}Blow` : who], name || (man ? MAN.name : who), {
    dress: (el) => {
      LOOKS.dress(run, el, look, {
        strips: { snow: man ? S.snow : S.snowFolk }, mouth: [6, 12 + 2 * TOP], brow: [5, 8 + 2 * TOP],
        umbrella: o.brolly ? [4, -14 + 2 * TOP] : null,
      });
      if (p.wet && !(o.brolly && look.acc === "umbrella")) run.wear(el, S.drops, null, null, "drops");
    },
  });
  a.el.style.opacity = "0";
  return a;
}
// A child, dressed for the weather as the grown-ups are.
function kidActor(C, X, colour) {
  const { run, p, S, look } = X;
  const a = C.actor(S[colour], "child", {
    dress: (el) => {
      LOOKS.dress(run, el, look, { strips: { snow: S.snowKid }, mouth: [3, 10] });
      if (p.wet) run.wear(el, S.dropsKid, null, null, "drops");
    },
  });
  a.el.style.opacity = "0";
  return a;
}
const show = (C, a, x, y, f, d, ms = 500) => {
  C.place(a, x, y, d);
  C.pose(a, f, d);
  return C.move(a.el, [{ opacity: 0 }, { opacity: 1 }], ms);
};
const vanish = (C, a, ms = 400) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], ms);
// Walk to x, hands free or in hand (from: the walk's first frame), then stand.
async function go(C, a, x, speed, from = F.free, stand = F.stand) {
  const d = Math.sign(x - a.x) || a.d, x0 = a.x;
  if (Math.abs(x - x0) < 2) return true;
  C.cycle(a, from, 4, 520, d);
  a.x = x;
  const ok = await C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], (Math.abs(x - x0) / speed) * 1000);
  if (ok) C.pose(a, stand, d);
  return ok;
}
const stage = (X, leg, script) => castPass(X.run, { legs: leg ? [leg] : null }, script);
// The card as a leg, or the bottom edge of the screen.
const ground = (c) => (c ? { c, l: c.l + 4, r: c.r - 4, y: legY(c), x0: c.l + 4, x1: c.r - 4 } : { c: null, l: 8, r: innerWidth - 8, y: innerHeight - 2, x0: 8, x1: innerWidth - 8 });
const legOf = (G) => (G.c ? { c: G.c, x0: G.x0, x1: G.x1, y: G.y } : null);
const centred = (G, n, pitch) => { const m = Math.min(n, Math.floor((G.r - G.l) / pitch)), x0 = (G.l + G.r - m * pitch) / 2; return Array.from({ length: m }, (_, i) => ({ x: x0 + pitch * (i + 0.5), s: 1 })); };

// ---- the scenes
// The eight by the church sing, walk round behind it and sing again: in
// behind one flank, out of the other (round()), each file in its order.
async function kerkgang(X) {
  const { run, p, S } = X, c = homeCard(run), G = ground(c);
  const box = c ? boxOf(decor(X, "kerk", c, S.church, houseFrame(p), { at: 0.5 })) : null;
  const at = box ? pairs(G.l, G.r, box, EIGHT) : centred(G, EIGHT, PITCH + 2);
  return stage(X, legOf(G), async (C) => {
    const M = at.map((q) => ({ ...q, a: figure(X, C, "poaskearl") }));
    const face = (m) => (box ? -m.s : 1);
    await $(Promise.all(M.map((m) => show(C, m.a, m.x, G.y, F.stand, face(m)))));
    const sing = async () => {
      const notes = M.filter((m, i) => i % 3 === 1).map((m) => {
        const img = run.wear(m.a.el, S.song, m.a.w - 8, 2 * TOP - 8, "song");
        run.fx(img, [{ opacity: 0 }, { opacity: 1 }, { opacity: 1 }, { opacity: 0 }], { duration: 2600, fill: "both" });
        return img;
      });
      const ok = await C.wait(2700);
      notes.forEach((n) => n.remove());
      return ok;
    };
    await $(sing());
    const speed = 45 * p.pace, step = (PITCH * 1000) / speed;
    if (!box) {
      // no church: along the edge of the screen and back
      await $(Promise.all(M.map((m) => go(C, m.a, m.x + 60, speed))));
      await $(sing());
      return Promise.all(M.map((m) => vanish(C, m.a)));
    }
    const flank = (s) => (s < 0 ? box.x + 6 : box.x + box.w - 6);
    const to = round(G.l, G.r, box, M);
    // into the flank on its side, all at once: the nearest gets there first,
    // the others a pitch after each other; each fades over its last steps,
    // going in behind the wall
    const fade = (18 / speed) * 1000;
    await $(Promise.all(M.map(async (m) => {
      const dist = Math.abs(flank(m.s) - m.a.x), walk = go(C, m.a, flank(m.s), speed);
      await $(C.wait(Math.max(0, (dist / speed) * 1000 - fade)));
      await $(vanish(C, m.a, fade));
      return walk;
    })));
    await $(C.wait(700));
    // out of the other flank, each file in the order it went in
    await $(Promise.all(M.map(async (m, i) => {
      const q = to[i];
      await $(C.wait(q.k * step));
      await $(show(C, m.a, flank(q.s), G.y, F.stand, q.s, 250));
      m.s = q.s;
      await $(go(C, m.a, q.x, speed));
      C.pose(m.a, F.stand, face(m));
      return true;
    })));
    await $(sing());
    return Promise.all(M.map((m) => vanish(C, m.a)));
  });
}

// Three wagons, one after another, each forked onto the pile.
// Where the man and a wagon stand beside the pile (box) on [l, r]: the man
// next to the pile on its wider side, the wagon 6 px past him, and the stretch
// it rolls in on from the card's end (or, with no pile, from the right).
// → { s, edge, stop, start }; null when the side cannot hold the man and a
// wagon with ROLL px to roll (half: half the wagon's width).
const ROLL = 40;
function yard(l, r, box, half) {
  const z = sides(l, r, box), s = box ? (z.right[1] - z.right[0] >= z.left[1] - z.left[0] ? 1 : -1) : 1;
  const edge = box ? (s > 0 ? z.right[0] : z.left[1]) : (l + r) / 2 - 80;
  const stop = edge + s * (24 + 6 + half), start = (s > 0 ? r : l) - s * half;
  return (start - stop) * s >= ROLL ? { s, edge, stop, start } : null;
}
async function houtwagens(X) {
  const { run, p, S, D } = X, half = S.wagon.w / 2;
  let c = homeCard(run), G = ground(c);
  let d = c ? decor(X, "stapel", c, S.pile, p.pile + (p.snow ? 3 : 0), { at: 0.1 }) : null, box = boxOf(d);
  let Y = yard(G.l, G.r, box, half);
  if (!Y) {
    // the pile left no room on this card: the wagons come along the bottom edge
    if (d) run.vl.want.delete("stapel");
    c = null; G = ground(null); d = null; box = null;
    Y = yard(G.l, G.r, null, half);
  }
  const { s, edge, stop, start } = Y;
  return stage(X, legOf(G), async (C) => {
    const man = figure(X, C, "a", "forker");
    await $(show(C, man, edge + s * 12, G.y, F.stand, s));
    const speed = 62 * p.pace;
    for (let i = 0; i < 3; i++) {
      // in from the card's end, fading in as it rolls
      const w = C.actor(S.wagon, "wagon");
      w.el.style.opacity = "0";
      C.place(w, start, G.y, -s);
      C.pose(w, 1, -s);
      C.cycle(w, 0, 4, (WHEEL / speed) * 1000, -s);
      w.x = stop;
      await $(Promise.all([
        C.move(w.el, [{ opacity: 0 }, { opacity: 1 }], 500),
        C.move(w.el, [C.at(w, start, G.y), C.at(w, stop, G.y)], (Math.abs(start - stop) / speed) * 1000),
      ]));
      C.pose(w, 1, -s);
      for (let k = 0; k < 2; k++) {
        C.pose(man, F.lift, s);
        await $(C.wait(350));
        C.pose(man, F.stand, -s);
        const to = { x: box ? box.x + box.w / 2 : edge - s * 34, y: box ? box.y + box.h - 10 - 12 * p.pile : G.y };
        await $(C.toss(S.bundle, 0, { x: stop + s * 22, y: G.y - 24 }, to, 26, 650));
        C.pose(man, F.stand, s);
      }
      C.pose(w, 5, -s);
      if (X.D.st.wagons === undefined || i + 1 > X.D.st.wagons) diaryMark(D, "wagons", i + 1);
      if (d) fadeFrame(run, d, levelOf(D.st.wagons) + (p.snow ? 3 : 0));
      await $(C.wait(300));
      // back the way it came, fading out over the last of it
      C.cycle(w, 4, 4, (WHEEL / speed) * 1000, s);
      w.x = start;
      const back = (Math.abs(start - stop) / speed) * 1000;
      await $(Promise.all([
        C.move(w.el, [C.at(w, stop, G.y), C.at(w, start, G.y)], back),
        C.move(w.el, [{ opacity: 1 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], back),
      ]));
      w.el.remove();
    }
    return vanish(C, man);
  });
}

// Where the eight stand by the pile (pb, or null) on [l, r] before the chain
// sets off in direction d: a row from `start` (the last, 8 px clear of the
// pile) to its leader 8 px clear of `stop` (the house, or the card's end);
// those it cannot hold stand on the far side of the pile, the first 8 px
// clear of it, and close up as the chain sets off (lineUp). → their x, the
// leader first.
function eightAt(l, r, pb, start, stop, d) {
  const room = Math.max(0, (stop - start) * d - 12 - 8);
  const front = standRow(start + d * PITCH * Math.min(EIGHT - 1, Math.floor(room / PITCH)), start, d, EIGHT);
  const back = pb ? standRow(d > 0 ? pb.x - 20 : pb.x + pb.w + 20, d > 0 ? l + 12 : r - 12, d, EIGHT - front.length) : [];
  return [...front, ...back];
}
// The chain: the eight join hands by the pile and set off; townsfolk link on
// behind; in at one door and, in the same order, out of the next.
async function sliert(X) {
  const { run, p, S } = X, c = homeCard(run), G = ground(c);
  const pileD = c ? decor(X, "stapel", c, S.pile, 2 + (p.snow ? 3 : 0), { at: 0.05 }) : null;
  const doorD = c ? decor(X, "poort-a", c, S.house, houseFrame(p), { at: 0.95 }) : null;
  const pb = boxOf(pileD), db = boxOf(doorD);
  const d = pb && db ? Math.sign(db.x - pb.x) || 1 : pb && c ? (pb.x + pb.w / 2 < (c.l + c.r) / 2 ? 1 : -1) : 1;
  // the last of the standing row 8 px clear of the pile (a figure is 24 wide)
  const start = pb ? (d > 0 ? pb.x + pb.w + 20 : pb.x - 20) : c ? (d > 0 ? G.l + 12 : G.r - 12) : 24;
  const end = db ? db.x + db.w / 2 : c ? (d > 0 ? G.r - 8 : G.l + 8) : innerWidth + 30;
  // the second house: the nearest other card below, else any other (a card
  // the chain walks on: a platform for characters)
  let next = null;
  if (c) {
    const others = DECOR.forPass(run.owner).filter((q) => q.el !== c.el && q.el !== ownCard(run) && q.width >= 150 && q.top < innerHeight - 20);
    const kept = others.find((q) => q.el === run.vl.next);
    next = kept || blankFirst(others.sort((a, b) => (a.top < c.top) - (b.top < c.top) || Math.abs(a.top - c.top) - Math.abs(b.top - c.top)), { w: S.house.w, up: S.house.h })[0] || null;
    run.vl.next = next && next.el;
  }
  const passB = next ? ground(next) : null;
  const doorB = next ? boxOf(decor(X, "poort-b", next, S.house, houseFrame(p), { at: d > 0 ? 0.9 : 0.1 })) : null;
  let B = null;
  if (passB && doorB) {
    const x0 = doorB.x + doorB.w / 2, x1 = x0 - passB.l > passB.r - x0 ? passB.l + 10 : passB.r - 10;
    B = { x0, x1, y: passB.y, d: Math.sign(x1 - x0) || 1 };
  }
  const stop = db ? (d > 0 ? db.x : db.x + db.w) : end;
  const n = EIGHT + (phoneOf() ? 3 : 8), xs = eightAt(G.l, G.r, pb, start, stop, d), k = xs.length, line = lineUp(xs, d, n);
  const speed = SPEED * p.pace;
  return stage(X, legOf(G), async (C) => {
    const M = line.map((q, i) => ({ ...q, a: figure(X, C, i < EIGHT ? "poaskearl" : "abcd"[i % 4], i < EIGHT ? "poaskearl" : "townsfolk") }));
    M.forEach((m, i) => { C.place(m.a, m.x, G.y, d); C.pose(m.a, i < k ? F.stand : F.hands, d); });
    // the eight stand by the pile and take hands
    await $(Promise.all(M.slice(0, k).map((m) => C.move(m.a.el, [{ opacity: 0 }, { opacity: 1 }], 500))));
    await $(C.wait(700));
    M.slice(0, k).forEach((m) => C.pose(m.a, F.hands, d));
    await $(C.wait(1400));
    // one step for all: one speed, one pitch
    // (a standing one that waits for the others to close up steps off when they reach it)
    const step = (m) => C.cycle(m.a, F.walk, 4, 560 / p.pace, d);
    M.forEach((m, i) => (i < k && m.wait > 0 ? C.wait((m.wait / speed) * 1000).then((ok) => ok && step(m)) : step(m)));
    await $(Promise.all(M.map((m, i) => walkChain(C, run, m, i < k, { d, y: G.y, end, B, speed }))));
    return true;
  });
}
// One link of the chain: along the first leg to `end`, then (B) from the
// second door on to B.x1; faded in and out at each end.
function walkChain(C, run, m, standing, o) {
  const { d, y, end, B, speed } = o, a = m.a, FADE = 14;
  const legs = [{ x0: m.x, x1: end, y, d, in: !standing }];
  if (B) legs.push({ x0: B.x0, x1: B.x1, y: B.y, d: B.d, in: true });
  const total = legs.reduce((s, g) => s + Math.abs(g.x1 - g.x0), 0) || 1;
  const kf = [], flip = [];
  let run0 = 0;
  for (const g of legs) {
    const len = Math.abs(g.x1 - g.x0), dir = Math.sign(g.x1 - g.x0) || g.d, f = Math.min(FADE, len / 2);
    const at = (px, op) => ({ ...C.at(a, g.x0 + dir * px, g.y), opacity: op, offset: Math.min(1, (run0 + px) / total) });
    kf.push(at(0, g.in ? 0 : 1), at(f, 1), at(len - f, 1), at(len, 0));
    const t = { transform: g.d < 0 ? "scaleX(-1)" : "scaleX(1)" };
    flip.push({ ...t, offset: Math.min(1, run0 / total) }, { ...t, offset: Math.min(1, (run0 + len) / total) });
    run0 += len;
  }
  const ms = (total / speed) * 1000, delay = (m.wait / speed) * 1000;
  run.fx(a.el.fl, flip, { duration: ms, delay, fill: "both" });
  a.x = legs[legs.length - 1].x1;
  return C.move(a.el, kf, ms, "linear", delay);
}

// The square's places beside the house: the eight hand in hand, on the wider
// side from the house outwards (any that do not fit there on the other), and
// up to three families (FAM px each: a grown-up KID px left of the middle,
// its child KID px right of it) where room is left, the other side first.
// All eight wherever a family finds room beside them (the scene's card is at
// least CARD px); only on a shorter stretch fewer of the eight (four at
// least), so that two families find room. → { xs, fx } (their middles).
const FAM = 40, KID = 8;
// A lifted child's feet over the ground: at its grown-up's head top (36 px
// with the outline), its waist at the raised hands; HIGH: px a family needs
// free above its card for the lifted child (to its top, outline included).
const LIFT = 36, HIGH = LIFT + 28;
function square(l, r, box) {
  let best = squareOf(l, r, box, EIGHT);
  if (best.xs.length === EIGHT && best.fx.length >= 1) return best;
  for (let n = EIGHT - 1; n >= 4; n--) {
    const q = squareOf(l, r, box, n);
    if (!best || q.fx.length > best.fx.length) best = q;
    if (q.fx.length >= 2) break;
  }
  return best;
}
function squareOf(l, r, box, eight) {
  const z = sides(l, r, box), len = (v) => v[1] - v[0];
  const s = len(z.right) >= len(z.left) ? 1 : -1, wide = s > 0 ? z.right : z.left, narrow = box ? (s > 0 ? z.left : z.right) : [l, l];
  const at = (side, iv, from, w) => (side > 0 ? iv[0] + from + w / 2 : iv[1] - from - w / 2);
  const here = Math.min(eight, Math.floor(len(wide) / PITCH)), there = Math.max(0, Math.min(eight - here, Math.floor(len(narrow) / PITCH)));
  const a = Math.min(3, Math.floor((len(narrow) - there * PITCH) / FAM)), b = Math.max(0, Math.min(3 - a, Math.floor((len(wide) - here * PITCH) / FAM)));
  const row = (n, side, iv, from, w) => Array.from({ length: n }, (_, i) => at(side, iv, from + i * w, w));
  return {
    xs: [...row(here, s, wide, 0, PITCH), ...row(there, -s, narrow, 0, PITCH)],
    fx: [...row(a, -s, narrow, there * PITCH, FAM), ...row(b, s, wide, here * PITCH, FAM)],
  };
}

// The square: the eight hand in hand, and small children lifted three times:
// each child stands beside its grown-up and goes up over the grown-up's
// head, held at the waist by the raised hands, and down again to its place.
async function optillen(X) {
  const { run, p, S } = X, own = ownCard(run);
  // a card with room up to the card above for a lifted child, if any (a
  // wide one first); else the scene's own card, the lift as high
  const roomy = upperCards(DECOR.forPass(run.owner), 150).filter((q) => q.el !== own && q.width >= CARD && q.free >= HIGH && q.room >= HIGH);
  const c = roomy[0] || homeCard(run), G = ground(c);
  const box = c ? boxOf(decor(X, "plein-a", c, S.house, houseFrame(p), { at: 0.95 })) : null;
  const { xs, fx } = square(G.l, G.r, box);
  return stage(X, legOf(G), async (C) => {
    const M = xs.map((x) => ({ a: figure(X, C, "poaskearl"), x }));
    const K = fx.map((x, i) => ({ x: x - KID, at: x + KID, up: figure(X, C, "abcd"[i % 4], "parent"), kid: kidActor(C, X, i % 2 ? "yellow" : "red") }));
    await $(Promise.all([
      ...M.map((m) => show(C, m.a, m.x, G.y, F.hands, 1)),
      ...K.flatMap((f) => [show(C, f.up, f.x, G.y, F.stand, 1), show(C, f.kid, f.at, G.y, 0, -1)]),
    ]));
    await $(C.wait(1500));
    const ms = 1100 / p.pace;
    // beside the grown-up, then up over its head; the same way down
    const path = (f) => [C.at(f.kid, f.at, G.y), C.at(f.kid, (f.x + f.at) / 2, G.y - LIFT * 0.7), C.at(f.kid, f.x, G.y - LIFT)];
    for (let i = 0; i < 3; i++) {
      K.forEach((f) => { C.pose(f.up, F.lift); C.pose(f.kid, 1); });
      M.forEach((m) => C.pose(m.a, F.joined));
      await $(Promise.all(K.map((f) => C.move(f.kid.el, path(f), ms, "ease-in-out"))));
      await $(C.wait(700));
      await $(Promise.all(K.map((f) => C.move(f.kid.el, path(f).reverse(), ms, "ease-in-out"))));
      K.forEach((f) => { C.pose(f.up, F.stand); C.pose(f.kid, 0); });
      M.forEach((m) => C.pose(m.a, F.hands));
      await $(C.wait(800));
    }
    return Promise.all([...M.map((m) => m.a), ...K.flatMap((f) => [f.up, f.kid])].map((a) => vanish(C, a)));
  });
}

// The quiet end of the day: two of the eight and two townsfolk by the pile
// talk and walk off; two others stop to look.
async function avond(X) {
  const { run, p, S } = X, c = homeCard(run), G = ground(c);
  const box = c ? boxOf(decor(X, "stapel", c, S.pile, 2 + (p.snow ? 3 : 0), { at: 0.45 })) : null;
  const at = box ? places(G.l, G.r, box, 4, 30) : centred(G, 4, 34);
  return stage(X, legOf(G), async (C) => {
    const M = at.map((q, i) => ({ ...q, a: figure(X, C, ["poaskearl", "poaskearl", "b", "c"][i], i > 1 ? "townsfolk" : null, { brolly: i > 1 }) }));
    // a child beside the last townsperson, on the side away from the pile, where there is room
    const kx = at.length > 3 ? at[3].x + at[3].s * 22 : null;
    const kid = kx != null && kx >= G.l + 10 && kx <= G.r - 10 ? kidActor(C, X, "red") : null;
    const faceIn = (m, i) => (i % 2 ? m.s : -m.s);
    await $(Promise.all(M.map((m, i) => show(C, m.a, m.x, G.y, F.stand, faceIn(m, i)))));
    if (kid) await $(show(C, kid, kx, G.y, 0, -M[3].s));
    for (let i = 0; i < M.length; i++) {
      C.pose(M[i].a, F.wave);
      await $(C.wait(1300));
      C.pose(M[i].a, F.stand);
      await $(C.wait(500));
    }
    const speed = 40 * p.pace;
    const leave = async (m) => {
      const x = m.s > 0 ? G.r - 8 : G.l + 8;
      await $(go(C, m.a, x, speed));
      return vanish(C, m.a, 300);
    };
    // the outermost first
    const order = M.slice().sort((a, b) => Math.abs(b.x - (box ? box.x : G.l)) - Math.abs(a.x - (box ? box.x : G.l)));
    await $(Promise.all([...order.map(async (m, i) => { await $(C.wait(i * 900)); return leave(m); }), kid ? vanish(C, kid, 1500) : true]));
    const two = at.slice(0, 2).map((q, i) => ({ ...q, a: figure(X, C, "da"[i], "townsfolk", { brolly: true }) }));
    await $(Promise.all(two.map((m) => show(C, m.a, m.x, G.y, F.stand, -m.s))));
    await $(C.wait(2600));
    return Promise.all(two.map((m) => vanish(C, m.a)));
  });
}

const PLAY = { kerkgang, houtwagens, sliert, optillen, avond };
async function play(run, ctx) {
  const W = run.vl || (run.vl = { decor: {}, want: new Set(), home: null, next: null });
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "vlDate", {}), p = plan(ctx, D.st);
  const before = W.want;
  W.want = new Set();
  const X = { run, p, D, S: sprites(), look: LOOKS.of(ctx) };
  // what the last scene stood on the cards stays until this one has asked for its own
  if (W.scene === p.scene) before.forEach((id) => W.want.add(id));
  W.scene = p.scene;
  await PLAY[p.scene](X);
  await run.sleep(1000);
}

defineSeason({
  id: "vloggeln-nl",
  name: "Vlöggeln",
  since: "0.3.4",
  aka: ["Poaskearls"],
  cultures: ["netherlands"],
  date: DATE.westernEaster(0, 2),
  region: "Overijssel",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a man at the head of the chain", select: '[data-sf-actor="poaskearl"]' },
    decor: { name: "the wood pile", id: "stapel", min: 1 },
  },
  internals: { ART, VL_PAL, F, TOP, PEOPLE, KIDS, WAGON, PILE, CHURCH, HOUSE, SCENES, PITCH, FAM, KID, LIFT, CARD, CROSS, ROLL, plan, sides, places, pairs, round, lineUp, standRow, eightAt, square, yard, levelOf },
});
} // end of the show's own code
}

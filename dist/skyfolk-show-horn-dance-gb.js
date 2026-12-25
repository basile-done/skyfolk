// Skyfolk 0.3.3, show file "horn-dance-gb": built from src/seasons/horn-dance-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "horn-dance-gb";
export const helpers = ["church","diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blankFirst, bob, breath, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, follow, frameHtml, grid, lampsLit, lazyArt, line, nod, onCardEl, out, pen, plainCross, propSet, puff, px, shadesOn, snowTop, steadyGlowHtml, sweat, upperCards, windOf } = K;
{ // the show's own code
// horn-dance-gb: Abbots Bromley Horn Dance (Staffordshire, the Monday on or after 6 September): six dancers carry reindeer horns out of the church door in the morning, dance in two facing lines to a melodeon and a triangle with a hobby horse, and carry them back at dusk; no lead-up, no afterglow
//
// The horns are carried: a carved deer head on a pole, held in both hands in
// front of the body, never on a head. The church door is a door and a dark
// opening. The pole grip, the hats, the waiting before the fetching, the
// lantern, the walk home, the horse's cloth and all weather are the show's own.

// ---- art
const HD_PAL = {
  ...PAL, T: "#cda86a", t: "#a8844a", R: "#b4502c", L: "#9cc46c", Q: "#2b6135", S: "#b4502c", V: "#9cc46c",
  P: "#6b4526", C: "#8a5a32", c: "#a9744a", N: "#c0392b", X: "#f4efdc", Y: "#7a4a25", Z: "#ffffff",
  M: "#c23b32", m: "#f1e6c8", H: "#cfd6de", h: "#8d949d", D: "#8a1f2b", E: "#5c141d",
  W: "#c9c2ae", w: "#f6f6f2", F: "#5f4128", f: "#7c5836", I: "#2e2a2a", G: "#e9b94a",
};
// white horns: rust shirt, light green waistcoat; brown horns: the reverse
const SUIT = { W: { S: "#b4502c", V: "#9cc46c", X: "#f4efdc", Y: "#7a4a25", Z: "#ffffff" }, B: { S: "#9cc46c", V: "#b4502c", X: "#a86c38", Y: "#e8b93c", Z: "#d29c62" } };
const WETTER = { T: "#a98a55", R: "#8c3e22", L: "#7ea257", Q: "#1f4a28", D: "#6c1822", S: null, V: null };
function hdPal(suit, wet) {
  const p = { ...HD_PAL, ...(suit ? SUIT[suit] : {}) };
  if (wet) {
    for (const k of Object.keys(WETTER)) if (WETTER[k]) p[k] = WETTER[k];
    if (suit) { p.S = suit === "W" ? WETTER.R : WETTER.L; p.V = suit === "W" ? WETTER.L : WETTER.R; }
  }
  return p;
}
// Frames: 0–3 walk, 4 stand, 5 the beat (horns dip, an arm up, a strike), 6 jump.
const STAND = 4, ACT = 5, JUMP = 6;
const STEPS = [[-1, 1], [0, 0], [1, -1], [0, 0], [0, 0], [0, 0], [-1, 1]];
function legsOn(P, H, x, top, step, [a, b]) {
  // two legs from row `top` down: trousers, then socks and shoes
  for (const [lx, d] of [[x, a], [x + step, b]]) {
    for (let y = 0; y < 4; y++) H(lx + (y > 1 ? d : 0), lx + 1 + (y > 1 ? d : 0), top + y, "L");
    for (let y = 4; y < 7; y++) H(lx + d, lx + 1 + d, top + y, "Q");
    H(lx + d, lx + 2 + d, top + 7, "a");
  }
}
// the hat and a plain face, facing right, top-left at (x, y)
function headOf(P, H, x, y) {
  H(x + 1, x + 4, y, "T"); H(x, x + 5, y + 1, "t");
  for (let r = 2; r <= 5; r++) H(x + 1, x + 4, y + r, "s");
  P(x + 1, y + 2, "a"); P(x + 4, y + 3, "k");
}
// The dancer with the horns, 20 × 30: body on the left, the pole well in
// front, the carved head at chest height, the antlers above the head only.
function hornFrame(f, lean = 0) {
  const g = grid(20, 30), [P, H, V] = pen(g), dip = f === ACT ? 1 : 0;
  headOf(P, H, 1, 8);
  for (let y = 14; y <= 20; y++) { H(1, 6, y, "S"); H(2, 5, y, "V"); }
  H(1, 6, 21, "a");
  legsOn(P, H, 1, 22, 3, STEPS[f]);
  V(13, 19, 28, "P");
  // the antlers: two beams with their tines (never left of column 9)
  const at = (x, y) => [x + lean, y + dip];
  const beam = (pts, ch) => { for (let i = 1; i < pts.length; i++) line(g, ...at(...pts[i - 1]), ...at(...pts[i]), ch); };
  beam([[12, 12], [10, 10], [9, 8], [9, 6], [10, 4]], "X"); beam([[11, 12], [10, 11]], "X");
  beam([[14, 12], [16, 10], [18, 8], [18, 6], [16, 4]], "X"); beam([[15, 12], [16, 11]], "X");
  beam([[10, 10], [12, 9], [12, 7]], "X"); beam([[9, 6], [11, 5]], "X");
  beam([[16, 10], [15, 8], [15, 6]], "X"); beam([[18, 7], [19, 5]], "X"); beam([[17, 9], [19, 9]], "X");
  for (const [x, y] of [[10, 4], [12, 7], [11, 5], [16, 4], [15, 6], [19, 5], [19, 9]]) P(...at(x, y), "Y");
  for (const [x, y] of [[9, 7], [18, 7], [10, 10], [16, 10]]) P(...at(x, y), "Z");
  // the carved deer head, muzzle forward
  P(11, 13 + dip, "C"); P(10, 12 + dip, "C"); P(16, 13 + dip, "C");
  for (let y = 13; y <= 16; y++) H(12, 15, y + dip, "C");
  H(14, 17, 16 + dip, "c"); H(14, 17, 17 + dip, "C"); P(17, 17 + dip, "I");
  P(14, 14 + dip, "I"); P(15, 14 + dip, "N"); H(15, 16, 17 + dip, "N");
  H(12, 14, 17 + dip, "C");
  // both arms to the pole, a hand above a hand
  for (const [x, y] of [[6, 15], [7, 16], [8, 17], [9, 18], [10, 19], [11, 19]]) { P(x, y, "S"); P(x, y + 1, "S"); }
  for (const [x, y] of [[6, 19], [7, 20], [8, 21], [9, 22], [10, 22], [11, 22]]) P(x, y, "S");
  H(12, 14, 19, "s"); H(12, 14, 20, "s"); H(12, 14, 22, "s"); H(12, 14, 23, "s");
  return out(g);
}
// The same dancer without horns, 12 × 22; lantern: held out before him.
function plainFrame(f, lantern) {
  const g = grid(12, 22), [P, H, V] = pen(g);
  headOf(P, H, 2, 0);
  for (let y = 6; y <= 12; y++) { H(2, 7, y, "S"); H(3, 6, y, "V"); }
  H(2, 7, 13, "a");
  legsOn(P, H, 2, 14, 3, STEPS[f]);
  if (lantern) {
    const up = f === ACT ? -2 : 0;
    P(8, 8, "S"); P(9, 8 + up / 2, "S"); P(9, 8 + up, "s");
    H(9, 11, 9 + up, "I"); for (let y = 10; y <= 12; y++) { P(9, y + up, "I"); P(10, y + up, "G"); P(11, y + up, "I"); } H(9, 11, 13 + up, "I");
  } else if (f === ACT) { V(9, 2, 7, "S"); P(8, 7, "S"); P(9, 1, "s"); V(1, 7, 11, "S"); P(1, 12, "s"); }
  else { V(1, 7, 11, "S"); V(8, 7, 11, "S"); P(1, 12, "s"); P(8, 12, "s"); }
  return out(g);
}
// The melodeon player, 14 × 22: a red box, cream bellows that widen.
function melFrame(f) {
  const g = grid(14, 22), [P, H, V] = pen(g), open = f === ACT ? 2 : 0;
  H(3, 6, 0, "h"); H(2, 8, 1, "h");
  for (let r = 2; r <= 5; r++) H(3, 6, r, "s");
  P(3, 2, "a"); P(6, 3, "k");
  for (let y = 6; y <= 13; y++) { H(2, 7, y, "w"); H(3, 5, y, "a"); }
  for (const [x, d] of [[2, STEPS[f][0]], [5, STEPS[f][1]]]) { for (let y = 14; y <= 20; y++) H(x + (y > 17 ? d : 0), x + 1 + (y > 17 ? d : 0), y, "a"); H(x + d, x + 2 + d, 21, "k"); }
  const r = 10 + open;
  for (let y = 8; y <= 13; y++) {
    H(5, 6, y, "M");
    for (let x = 7; x < r; x++) P(x, y, x % 2 ? "m" : "h");
    H(r, r + 1, y, "M");
  }
  P(4, 9, "w"); P(5, 10, "s"); P(r + 1, 10, "s"); P(r, 11, "w");
  return out(g);
}
// The boy with the triangle, 10 × 16.
function boyFrame(f) {
  const g = grid(10, 16), [P, H, V] = pen(g), hit = f === ACT;
  H(2, 4, 0, "T"); H(1, 5, 1, "t");
  for (let r = 2; r <= 4; r++) H(2, 4, r, "s");
  P(4, 3, "k");
  for (let y = 5; y <= 9; y++) H(1, 4, y, "w");
  for (const [x, d] of [[1, STEPS[f][0]], [3, STEPS[f][1]]]) { V(x + d, 10, 14, "a"); V(x + 1 + (d > 0 ? d : 0), 10, 14, "a"); P(x + d, 15, "k"); P(x + 1 + d, 15, "k"); }
  // the triangle, open at one corner, and the beater
  P(7, 4, "H"); P(7, 5, "H"); P(6, 6, "H"); P(8, 6, "H"); P(6, 7, "H"); P(9, 7, "H"); P(5, 8, "H"); H(6, 9, 8, "H");
  P(7, 3, "a"); H(5, 6, 5, "w"); P(6, 4, "s");
  if (hit) { P(8, 7, "H"); P(7, 7, "Z"); P(9, 5, "Z"); } else P(4, 6, "H");
  return out(g);
}
// The hobby horse, 22 × 24: the head and tail on a cloth-covered frame round
// its dancer; frame 5: the jaw snaps.
function horseFrame(f, wind = 0) {
  const g = grid(22, 24), [P, H, V] = pen(g), snap = f === ACT;
  headOf(P, H, 7, 1);
  for (let y = 7; y <= 12; y++) { H(8, 11, y, "w"); H(9, 10, y, "L"); }
  for (let y = 13; y <= 20; y++) H(3 - Math.min(2, Math.floor((y - 13) / 3)), 17 + Math.min(1, Math.floor((y - 13) / 3)), y, y % 3 === 2 ? "E" : "D");
  H(3, 16, 13, "G");
  for (let x = 2 + (STEPS[f][0] > 0 ? 1 : 0); x <= 18; x += 3) P(x, 21, "D");
  for (const x of [6 + STEPS[f][0], 12 + STEPS[f][1]]) { V(x, 21, 22, "Q"); H(x, x + 1, 23, "a"); }
  // neck, head and jaw
  for (const [x, y] of [[15, 12], [15, 11], [16, 11], [16, 10], [16, 9], [17, 9], [17, 8], [17, 7]]) H(x, x + 1, y, "C");
  V(16, 6, 9, "I"); V(15, 9, 11, "I");
  H(17, 19, 6, "C"); H(17, 21, 7, "C"); H(18, 21, 8, "C"); P(17, 4, "C"); P(17, 5, "C"); P(19, 7, "I"); P(21, 7, "c");
  if (snap) { H(18, 20, 11, "c"); P(18, 10, "c"); P(21, 9, "w"); } else H(18, 21, 9, "c");
  // the tail
  for (const [x, y] of [[2, 12], [1, 13], [1 - wind, 14], [1 - wind, 15], [0, 16], [wind ? 0 : 1, 12 + wind]]) { P(x, y, "I"); P(x + 1, y, "I"); }
  return out(g);
}
// The church door, 24 × 38: a pale stone arch with the small plain cross, an
// oak leaf of planks and two hinges; 0 shut, 1 ajar, 2 open (dark within).
function doorFrame(f) {
  const g = grid(24, 38), [P, H, V] = pen(g);
  plainCross(g, 11, 0, "W");
  const half = [0, 2, 4, 6, 8, 9, 10, 11, 11];
  half.forEach((w, i) => H(11 - w, 12 + w, 4 + i, "W"));
  for (let y = 13; y < 38; y++) H(0, 23, y, "W");
  for (let y = 9; y < 38; y += 6) { H(1, 3, y, "h"); H(20, 22, y, "h"); }
  const inner = [2, 4, 5, 6, 7, 7];
  inner.forEach((w, i) => H(11 - w, 12 + w, 8 + i, "F"));
  for (let y = 14; y < 37; y++) H(4, 19, y, "F");
  if (f === 2) { for (let y = 8; y < 37; y++) for (let x = 4; x <= 19; x++) if (g[y][x] === "F") g[y][x] = "I"; V(4, 14, 36, "f"); V(5, 16, 34, "f"); }
  else {
    for (const x of [7, 11, 15]) V(x, 12, 36, "f");
    H(4, 12, 18, "I"); H(4, 12, 30, "I"); P(17, 25, "h");
    if (f === 1) for (let y = 9; y < 37; y++) { if (g[y][18] === "F") g[y][18] = "I"; if (g[y][19] === "F") g[y][19] = "I"; }
  }
  H(1, 22, 37, "h");
  return out(g);
}
const SIX = [0, 1, 2, 3, 4, 5, 6];
const HORNS = SIX.map((f) => hornFrame(f)), HORNS_LEAN = SIX.map((f) => hornFrame(f, 1));
const PLAIN = SIX.map((f) => plainFrame(f)), LANTERN = SIX.map((f) => plainFrame(f, true));
const MELO = SIX.map(melFrame), BOY = SIX.map(boyFrame), HORSE = SIX.map((f) => horseFrame(f)), HORSE_WIND = SIX.map((f) => horseFrame(f, 1));
const DOOR = [0, 1, 2].map(doorFrame);
const ART = {};
for (const wet of ["", "Wet"]) {
  for (const s of ["W", "B"]) {
    ART[`horns${s}${wet}`] = { frames: HORNS, pal: hdPal(s, !!wet) };
    ART[`lean${s}${wet}`] = { frames: HORNS_LEAN, pal: hdPal(s, !!wet) };
    ART[`plain${s}${wet}`] = { frames: PLAIN, pal: hdPal(s, !!wet) };
  }
  ART[`lantern${wet}`] = { frames: LANTERN, pal: hdPal("W", !!wet) };
  ART[`melodeon${wet}`] = { frames: MELO, pal: hdPal(null, !!wet) };
  ART[`boy${wet}`] = { frames: BOY, pal: hdPal(null, !!wet) };
  ART[`horse${wet}`] = { frames: HORSE, pal: hdPal(null, !!wet) };
  ART[`horseWind${wet}`] = { frames: HORSE_WIND, pal: hdPal(null, !!wet) };
}
ART.door = { frames: DOOR, pal: HD_PAL };
const SNOW = { horns: HORNS, plain: PLAIN, lantern: LANTERN, melodeon: MELO, boy: BOY, horse: HORSE };
for (const [k, f] of Object.entries(SNOW)) ART[`${k}Snow`] = { frames: snowTop(f, { maxRow: 14 }), ring: false };
for (const [k, f, y] of [["melodeon", MELO, 3], ["boy", BOY, 3]]) ART[`${k}Shades`] = { frames: shadesOn(f, () => [y, k === "boy" ? 3 : 4, k === "boy" ? 5 : 7]), ring: false };
const sprites = lazyArt(ART);
// Where each figure's mouth and brow are, for breath and sweat: px from the
// sprite's centre towards the way it faces, and from its top (the face, not
// the horns or the instrument in front of it).
const FACE = {
  horns: { mouth: [-7, 26], brow: [-10, 22] },
  plain: { mouth: [3, 12], brow: [1, 7] },
  lantern: { mouth: [3, 12], brow: [1, 7] },
  melodeon: { mouth: [1, 12], brow: [-3, 7] },
  boy: { mouth: [1, 10], brow: [-3, 6] },
  horse: { mouth: [3, 13], brow: [-1, 8] },
};

// ---- the story's choices (pure; unit-tested)
function plan(ctx, st = {}) {
  const k = cell(ctx), f = ctx.family, storm = f === "storm", wild = storm || f === "exceptional", wet = f === "rain" || storm;
  const scene = k === 0 ? "wait" : k === 1 ? "gather" : k === 2 || k === 3 ? "dance" : "rest";
  // the return plays at dusk, or once in the evening if dusk was not seen
  const opener = k === 2 && !st.out ? "fetch" : (k === 4 || k === 5) && !st.in ? "return" : null;
  return {
    scene, opener, wet, windy: windOf(ctx) >= 2, speed: wild ? 135 : 90, lamp: lampsLit(ctx),
    pause: ctx.band === "hot" ? 500 : 0, beat: wild ? 420 : 620,
  };
}
// Widths in px: a dancer with horns 44, the gap between the two front ones
// GAP at rest (12 at the closest), the musicians 68 beyond the left line, the
// horse 56 beyond the right one.
const MAN = 44, GAP = 32, ADV = 10, HALF = GAP / 2 + 3 * MAN, BAND = 68, HORSE_W = 56, MARGIN = 4;
const SIX_W = 2 * HALF, BAND_W = SIX_W + BAND, ALL_W = BAND_W + HORSE_W;
// What stands on a stage W px wide, with (other) or without a second card:
// where the six are, and whether the musicians and the horse are with them
// ("here"), on the other card ("other") or walk through first ("pass").
function arrange(W, other) {
  const w = W - 2 * MARGIN;
  if (w >= ALL_W) return { six: "card", band: "here", horse: "here" };
  if (other && w >= SIX_W) return { six: "card", band: w >= BAND_W ? "here" : "other", horse: "other" };
  if (w >= BAND_W) return { six: "card", band: "here", horse: "pass" };
  return { six: "bottom", band: "pass", horse: "pass" };
}
// The x centre of each figure in the two lines, the stretch l…r centred.
function places(l, r, a) {
  const L = HALF + (a.band === "here" ? BAND : 0), R = HALF + (a.horse === "here" ? HORSE_W : 0);
  const c = l + (r - l - L - R) / 2 + L;
  const row = (d) => [0, 1, 2].map((i) => c - d * (GAP / 2 + MAN / 2 + i * MAN));
  const mel = c - HALF - 8 - 16;
  return { c, white: row(1), brown: row(-1), mel, boy: mel - 16 - 4 - 12, horse: c + HALF + 8 + 24 };
}
// Which way from a door box (x, w) on the stretch l…r has the more room.
const longer = (l, r, x, w) => (r - (x + w) >= x - l ? 1 : -1);

// ---- the cards
function stageCards(run) {
  const list = DECOR.forPass(run.owner).filter((c) => c.r - c.l >= 120);
  return blankFirst(upperCards(list, 120, 0.98).sort((a, b) => Math.round((b.r - b.l - (a.r - a.l)) / 20)), { w: 300, up: 66 });
}
const legOf = (c) => cardLeg(c, 1, MARGIN);
function doorDecor(run, card, lamp) {
  const H = run.hd;
  if (H.door && !H.door.dead && !H.door.leaving && H.doorEl === card.el) { propSet(run, H.door, { f: 0, lamp }, false); return H.door; }
  if (H.door && !H.door.dead) DECOR.remove(H.door, false);
  const sp = sprites().door;
  H.doorEl = card.el;
  H.door = run.decorate({
    id: "door", zone: H.pass % 4 < 2 ? "top-left" : "top-right", w: sp.w, h: sp.h, inset: 10, sink: 2,
    pick: onCardEl(card.el), data: { f: 0, lamp },
    draw: (box) => {
      box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0) + (box.data.lamp
        ? `<div data-lamp style="position:absolute;left:${sp.w - 8}px;top:24px;width:4px;height:6px;background:#ffd36b"></div>${steadyGlowHtml(30, sp.w - 6, 27, { opacity: 0.8 })}` : "");
    },
    grow: (box) => fadeIn(box, 500),
    leave: fadeOut,
  });
  return H.door;
}
const dropDoor = (run) => { const d = run.hd.door; if (d && !d.dead) DECOR.remove(d, true); run.hd.door = null; };

// ---- the scenes
const DANCER = { name: "deerman" }; // the actor the self-test looks for
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx), D = diaryOf(run, "hdDate"), p = plan(ctx, D.st), what = p.opener || p.scene;
  run.hd = run.hd || { pass: 0 };
  run.hd.pass++;
  if (!(await run.settle(1200))) return;
  const side = run.hd.pass % 2 ? 1 : -1;
  const cards = stageCards(run), stage = cards.find((c) => c.r - c.l - 2 * MARGIN >= ALL_W) || cards[0];
  const second = stage && cards.find((c) => c.el !== stage.el && c.r - c.l >= 124);
  let A = stage ? arrange(stage.r - stage.l, !!second) : null;
  // the shut door's quiet scenes fit any card; the lines need a wide one
  const quiet = what === "wait" || what === "gather" || what === "rest";
  const bottom = quiet ? !stage : !A || A.six === "bottom";
  if (bottom) A = { ...arrange(innerWidth, false), six: "bottom" };
  const legs = bottom ? null : second ? [legOf(stage), legOf(second)] : [legOf(stage)];
  if (what === "dance" || what === "return" || bottom) dropDoor(run);

  await castPass(run, { side, legs, speed: p.speed, cycle: 520, jump: JUMP, stand: STAND }, async (C) => {
    const G = legs ? legs[0] : { c: null, x0: 0, x1: innerWidth, y: innerHeight - 2 }, O = legs && legs[1];
    const l = G.x0, r = G.x1, wet = p.wet ? "Wet" : "";
    const make = (name, sheet, snow, opts = {}) => {
      const a = C.actor(S[sheet + wet], name);
      a.el.style.opacity = "0";
      C.place(a, -200, -200);
      LOOKS.dress(run, a.el, look, { strips: { snow: S[`${snow}Snow`], shades: opts.shades && S[opts.shades] }, ...FACE[snow] });
      // the snow and the shades step with the body (C.pose steps a.strips)
      a.strips = a.el.querySelectorAll("img.st");
      return a;
    };
    const horns = (suit) => make(DANCER.name, (p.windy ? "lean" : "horns") + suit, "horns");
    const plain = (suit) => make(DANCER.name, "plain" + suit, "plain");
    const melodeon = () => make("melodeon", "melodeon", "melodeon", { shades: "melodeonShades" });
    const boy = () => make("triangle", "boy", "boy", { shades: "boyShades" });
    const horse = () => make("hobbyhorse", p.windy ? "horseWind" : "horse", "horse");
    const fast = Math.max(p.speed, innerWidth / 4);
    // a figure comes to its place: dropped in on a card; along the bottom edge
    // it walks in with the others from off the screen, all as one
    const appear = async (a, g, x, d, delay = 0, from = d) => {
      if (delay) await $(C.wait(delay));
      a.el.style.opacity = "";
      if (C.tied) { await $(C.drop(a, g, x, d)); C.pose(a, STAND, d); return; }
      C.place(a, x - from * innerWidth, g.y, from);
      a.speed = fast;
      await $(C.walk(a, g, x));
      a.speed = p.speed;
      C.pose(a, STAND, d);
    };
    // a figure that has left is taken off the stage
    const gone = (a) => { a.walk.forEach((w) => w.cancel()); a.el.remove(); };
    // off the way `dir`, all at once, so the spaces between them stay; along
    // the bottom edge each walks until it is wholly off the screen
    const leave = (list, g, dir) => Promise.all(list.map(async (a) => {
      if (!C.tied) { a.speed = fast; await $(C.walk(a, g, dir > 0 ? innerWidth + a.w : -a.w)); gone(a); return; }
      const end = dir > 0 ? g.x1 - a.w / 2 : g.x0 + a.w / 2;
      if ((end - a.x) * dir > 2) await $(C.walk(a, g, end));
      // off the end a little quicker than those walking up behind it
      C.pose(a, JUMP, dir);
      await $(C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 1 }, { ...C.at(a, a.x + dir * (a.speed * 0.4 + 6), a.y + 26), opacity: 0 }], 360));
      gone(a);
    }));
    // one figure walks the length of the stage and is gone
    const through = async (a) => {
      const x0 = side > 0 ? l + a.w / 2 : r - a.w / 2;
      if (C.tied) await appear(a, G, x0, side);
      else { a.el.style.opacity = ""; C.place(a, side > 0 ? -a.w : innerWidth + a.w, G.y, side); }
      a.speed = fast;
      await leave([a], G, side);
    };
    const splash = (list) => { if (p.wet && C.tied) for (const a of list) puff(run, a.x, a.y, { n: 2, spread: 8, colour: "#9ad0ff" }); };

    // the heart: two lines that face, come close, fall back, and again
    const dance = async () => {
      if (A.horse === "pass") await through(horse());
      if (A.band === "pass") { await through(melodeon()); await through(boy()); }
      const P = places(l, r, A), W = [0, 1, 2].map(() => horns("W")), B = [0, 1, 2].map(() => horns("B")), jobs = [];
      W.forEach((a, i) => jobs.push(appear(a, G, P.white[i], 1, C.tied ? i * 90 : 0)));
      B.forEach((a, i) => jobs.push(appear(a, G, P.brown[i], -1, C.tied ? i * 90 : 0)));
      const band = [], other = [];
      // along the bottom edge each comes in from the side it stands on (the
      // musicians with the white line, the horse with the brown), so nobody
      // crosses anybody on the way in
      const put = (where, a, x, d, ox) => {
        if (where === "here") { band.push(a); jobs.push(appear(a, G, x, d)); }
        else { other.push(a); jobs.push(appear(a, O, ox, d)); }
      };
      const oc = O ? (O.x0 + O.x1) / 2 : 0;
      const mel = A.band !== "pass" ? melodeon() : null, kid = A.band !== "pass" ? boy() : null, hh = A.horse !== "pass" ? horse() : null;
      if (mel) { put(A.band, mel, P.mel, 1, oc - 12); put(A.band, kid, P.boy, 1, oc - 46); }
      if (hh) put(A.horse, hh, P.horse, -1, oc + 34);
      await $(Promise.all(jobs));
      diaryMark(D, "out");
      const all = [...W, ...B];
      for (const a of [mel, kid]) if (a) C.cycle(a, STAND, 2, 700, 1);
      if (hh) C.cycle(hh, STAND, 2, 600, -1);
      const step = (k) => Promise.all(all.map((a) => {
        const x0 = a.x;
        C.pose(a, -1, a.d);
        a.x += k * a.d * ADV;
        return C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], p.beat);
      })).then((ok) => ok.every(Boolean));
      const dip = (ms) => C.hold(all.map((a) => [a, [STAND, ACT]]), ms, p.beat / 2);
      for (let beat = 0; beat < 2; beat++) {
        await $(step(1));
        splash(all);
        await $(dip(p.beat * 1.5));
        await $(step(-1));
        splash(all);
        await $(dip(p.beat * 1.5 + p.pause));
      }
      return { all, band, other };
    };
    const walkOn = async ({ all, band, other }) => {
      await $(Promise.all([leave([...all, ...band], G, side), other.length ? leave(other, O, side) : true]));
    };

    // where the door stands, once it is there
    const doorAt = (card) => {
      const d = doorDecor(run, card, p.lamp), b = firstBox(d);
      if (!b) return null;
      const g = legOf(card);
      return { d, g, x: b.x + b.w / 2, dir: longer(g.x0, g.x1, b.x, b.w), x0: b.x, x1: b.x + b.w };
    };
    const tall = () => (stage.room >= 80 ? stage : cards.find((c) => c.room >= 80) || stage);
    // room beside the door on its longer side, nearest first
    const beside = (at, k) => (at ? (at.dir > 0 ? at.x1 + 6 + k : at.x0 - 6 - k) : (l + r) / 2 - 90 + k);
    const space = (at) => (at ? (at.dir > 0 ? at.g.x1 - at.x1 : at.x0 - at.g.x0) - 6 : r - l);

    if (what === "dance") { await walkOn(await dance()); return; }

    if (what === "fetch") {
      if (!C.tied) { await walkOn(await dance()); return; }
      const at = doorAt(tall());
      if (!at) { await walkOn(await dance()); return; }
      // the musicians wait behind the door, where there is room
      const behind = at.dir > 0 ? at.x0 - at.g.x0 : at.g.x1 - at.x1, wait = [];
      if (behind >= 68) {
        const m = melodeon(), k = boy(), x = (n) => (at.dir > 0 ? at.x0 - n : at.x1 + n);
        wait.push(m, k);
        await $(Promise.all([appear(m, at.g, x(22), at.dir), appear(k, at.g, x(52), at.dir)]));
      }
      await $(C.wait(500));
      propSet(run, at.d, { f: 1 }, false);
      await $(C.wait(350));
      propSet(run, at.d, { f: 2 }, false);
      const six = [0, 1, 2, 3, 4, 5].map((i) => horns(i % 2 ? "B" : "W"));
      await $(Promise.all(six.map(async (a, i) => {
        await $(C.wait((i * (MAN + 6) * 1000) / p.speed));
        C.place(a, at.x, at.g.y, at.dir);
        C.pose(a, STAND, at.dir);
        a.el.style.opacity = "";
        await $(C.move(a.el, [{ ...C.at(a, at.x, at.g.y), opacity: 0 }, { ...C.at(a, at.x, at.g.y), opacity: 1 }], 250));
        diaryMark(D, "out");
        await leave([a], at.g, at.dir);
      })));
      propSet(run, at.d, { f: 0 }, false);
      dropDoor(run);
      // the musicians follow the six, once the door has gone from their way
      if (wait.length) { await $(C.wait(450)); await $(leave(wait, at.g, at.dir)); }
      await walkOn(await dance());
      return;
    }

    if (what === "return") {
      await walkOn(await dance());
      const at = C.tied ? doorAt(tall()) : null;
      if (!at) { diaryMark(D, "in"); return; }
      await $(C.wait(500));
      propSet(run, at.d, { f: 2 }, false);
      const six = [0, 1, 2, 3, 4, 5].map((i) => horns(i % 2 ? "B" : "W"));
      const far = at.dir > 0 ? at.g.x1 - MAN / 2 : at.g.x0 + MAN / 2;
      await $(Promise.all(six.map(async (a, i) => {
        await $(C.wait((i * (MAN + 10) * 1000) / p.speed));
        await appear(a, at.g, far, -at.dir);
        await $(C.walk(a, at.g, at.x));
        diaryMark(D, "in");
        await $(C.move(a.el, [{ ...C.at(a, at.x, at.g.y), opacity: 1 }, { ...C.at(a, at.x, at.g.y), opacity: 0 }], 250));
        gone(a);
      })));
      propSet(run, at.d, { f: 1 }, false);
      await $(C.wait(300));
      propSet(run, at.d, { f: 0 }, false);
      await $(C.wait(900));
      return;
    }

    // before the fetching and after the return: the shut door. Nobody turns
    // to it: everyone looks along the lane (out) or at the musicians.
    const at = C.tied ? doorAt(tall()) : null, g = at ? at.g : G, out = at ? at.dir : side;

    if (what === "wait") {
      const a = make(DANCER.name, "lantern", "lantern");
      a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(34, a.w - 6, 22, { opacity: 0.85, attrs: "data-lantern" }));
      const x = at ? beside(at, a.w / 2) : (l + r) / 2;
      // beside the door, looking down the lane, the lantern raised that way
      await appear(a, g, x, out);
      await $(C.hold([[a, STAND, out]], 2200));
      await $(C.hold([[a, ACT, out]], 2600));
      bob(run, a, [0, 2, 0, 2, 0], 900);
      await $(C.hold([[a, STAND, out]], 2400));
      await $(C.hold([[a, ACT, out]], 1600));
      await $(leave([a], g, out));
      return;
    }

    // gather (dawn) and rest (evening): without the horns, in a row that fits;
    // what does not fit beside them stands on another card
    const evening = what === "rest", room = space(at);
    const spare = g.c && cards.find((c) => c.el !== g.c.el && c.r - c.l >= 124), OL = spare ? legOf(spare) : null;
    const wantBand = room >= 3 * 30 + 68 && (!OL || room >= 6 * 30 + 68 + HORSE_W);
    const bandW = wantBand ? 32 + 4 + 24 + (evening && room >= 3 * 30 + 64 + HORSE_W ? HORSE_W : 0) : 0;
    const n = Math.max(1, Math.min(6, Math.floor((room - bandW) / 30)));
    const start = at ? 0 : Math.max(0, (room - n * 30 - bandW) / 2);
    const spot = (px) => (at ? beside(at, px) : l + start + px);
    const figs = [], there = [], jobs = [];
    for (let i = 0; i < n; i++) {
      const a = plain(i % 2 ? "B" : "W");
      figs.push(a);
      jobs.push(appear(a, g, spot(i * 30 + 15), out, C.tied ? i * (evening ? 90 : 700) : 0));
    }
    const some = wantBand || !!OL;
    const mel = some ? melodeon() : null, kid = some && evening ? boy() : null, hh = some && evening ? horse() : null;
    let px = n * 30;
    const others = [];
    for (const a of [mel, kid, hh].filter(Boolean)) {
      if (wantBand && !(a === hh && bandW <= 60)) {
        there.push(a);
        jobs.push(appear(a, g, spot(px + a.w / 2), -out, 0, out));
        px += a.w + (a === mel ? 4 : 0);
      } else if (OL) {
        others.push(a);
        const oc = (OL.x0 + OL.x1) / 2;
        jobs.push(appear(a, OL, oc + (a === mel ? -12 : a === kid ? -46 : 34), a === hh ? -1 : 1));
      } else gone(a);
    }
    await $(Promise.all(jobs));
    for (const a of [...there, ...others]) C.cycle(a, STAND, 2, evening ? 800 : 500, a.d);
    await $(C.wait(evening ? 4200 : 2600));
    for (const a of figs) nod(run, a, 500);
    await $(C.wait(1200));
    await $(C.hold(figs.map((a) => [a, [ACT, STAND], out]), 1700, 420));
    await $(Promise.all([leave([...figs, ...there], g, out), others.length ? leave(others, OL, out) : true]));
  });
}

defineSeason({
  id: "horn-dance-gb",
  name: "Abbots Bromley Horn Dance",
  since: "0.3.4",
  cultures: ["uk"],
  date: DATE.weekdayOnOrAfter(9, 6, 1),
  region: "Staffordshire",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    actor: { name: "a dancer", select: '[data-sf-actor="deerman"]' },
  },
  internals: { ART, sprites, HD_PAL, FACE, HORNS, HORNS_LEAN, PLAIN, LANTERN, MELO, BOY, HORSE, DOOR, STAND, ACT, JUMP, plan, arrange, places, longer, MAN, HALF, SIX_W, ALL_W, BAND_W },
});
} // end of the show's own code
}

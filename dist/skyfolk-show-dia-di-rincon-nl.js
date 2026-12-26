// Skyfolk 0.3.4, show file "dia-di-rincon-nl": built from src/seasons/dia-di-rincon-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "dia-di-rincon-nl";
export const helpers = ["diary","props","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, WILD, WIND_SWAY, blankFirst, boxesOf, breath, byTop, cast, castPass, cell, defineSeason, diaryMark, diaryOf, dots, evening, eyesOf, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, hl, lampsLit, lazyArt, line, onActor, out, padTo, pen, propDrop, propLeg, propLive, propSet, puff, px, rise, setFrame, shadesAt, shadesOn, snowTop, stamp, steadyGlowHtml, sway, sweat, tint, windOf } = K;
{ // the show's own code
// dia-di-rincon-nl: Dia di Rincon (30 April, the festival of the village of Rincon on Bonaire: a plain pennant goes up in the morning, stalls of island food, a band on a small stage, and the Simadan lines, arm in arm, in the afternoon and at dusk)
//
// One main day, nothing before or after.
//   small hours  a stall is made ready by lamplight: a crate is carried to it
//   dawn         people and a drummer gather by the bare pole
//   morning      the pennant goes up the pole, the drum, scraper and conch
//                play; in turn visitors buy a pastry at the stall
//   afternoon    the Simadan: conch, drum and scraper, then lines of dancers
//                arm in arm, forward and back; in turn dancing by the stage
//   dusk         the same, under the lamps
//   evening      music on the stage, dancers and a buyer under the lamps
// The pennant is one plain colour, the show's own sign. The clothes are
// plain bright ones of the show's own.
// Weather: the pennant hangs wet, ripples, streams or stands out with the
// wind; in rain single watchers hold umbrellas (lines and players have their
// arms full); a quicker pace in a storm; snow on heads, the awning and the
// stage; lamps in fog; sweat and dark glasses in the heat; breath when it
// freezes. No weather stops the day.

// ---- art
const RN_PAL = {
  ...PAL, x: "#8a5a3c", z: "#e0ac7e", // the skins, with s
  A: "#e8603c", B: "#f2b531", C: "#1fa6a0", D: "#4f9e3a", E: "#8a55c4", F: "#2f6fc4", G: "#d9438c",
  W: "#f4f4f0", c: "#f3e3bd", p: "#e88f9a", m: "#8f96a0", i: "#4a5058", q: "#d9934a", Y: "#e0a93a", t: "#a0522d",
};
// one adult, 12 x 16: H hair, J shirt, T skirt or trousers, S shoes
const BASE = ["....HHHH....", "...HHHHHH...", "...HsssssH..", "...Hsksks...", "....sssss...", ".....sss....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...TTTTTT...", "...TTTTTT...", "...TT..TT...", "...TT..TT...", "...ss..ss...", "..SSS..SSS.."];
const APART = { 12: "..TT....TT..", 13: "..TT....TT..", 14: ".ss......ss.", 15: "SSS......SSS" };
const RAISED = { 2: "..sHsssssHs.", 3: "..JHsksks.J.", 4: "..J.sssss.J.", 5: "..J..sss..J.", 6: "..JJJJJJJJJ.", 7: "...JJJJJJ...", 8: "...JJJJJJ...", 9: "...JJJJJJ..." };
const CLAP = { 7: "..JJJJJJJJ..", 8: "..JJJJJJJJss", 9: "...JJJJJJ..." };
const HOLD_UP = { 8: "..JJJJJJJJJ.", 9: "...JJJJJJJss" };
const SWAY_A = { 5: "s....sss....", 6: ".J.JJJJJJ...", 7: "..JJJJJJJJ..", 9: "...JJJJJJs.." };
const SWAY_B = { 5: ".....sss...s", 6: "...JJJJJJ.J.", 7: "..JJJJJJJJ..", 9: "..sJJJJJJ..." };
// frames: 0–3 walk, 4 jump, 5 stand, 6 arm up, 7 clap, 8 holding, 9 and 10 dance
const ADULT = [fr(BASE, APART), BASE, fr(BASE, APART), BASE, fr(BASE, { ...RAISED, ...APART }), BASE,
  fr(BASE, RAISED), fr(BASE, CLAP), fr(BASE, HOLD_UP), fr(BASE, SWAY_A), fr(BASE, SWAY_B)];
const KID_BASE = ["...HHH....", "..HHHHH...", "..Hsksks..", "...sssss..", "....ss....", "..JJJJJJ..", ".sJJJJJJs.", "...JJJJ...", "...TTTT...", "...T..T...", "...s..s...", "..SS..SS.."];
const KID_APART = { 9: "..T....T..", 10: "..s....s..", 11: ".SS....SS." };
const KID_UP = { 3: ".s.sssss..", 4: ".J..ss....", 5: "..JJJJJJ..", 6: "..JJJJJJs." };
// frames: 0–3 walk, 4 jump, 5 stand, 6 wave
const KID = [fr(KID_BASE, KID_APART), KID_BASE, fr(KID_BASE, KID_APART), KID_BASE, fr(KID_BASE, KID_APART), KID_BASE, fr(KID_BASE, KID_UP)];

// the players, side on, 15 x 16: an instrument drawn before the body
const DRUM = [];
for (let x = 7; x <= 13; x++) { DRUM.push([x, 8, "c"]); for (let y = 9; y <= 12; y++) DRUM.push([x, y, (x === 7 || x === 13) && y === 12 ? "." : x % 3 === 0 ? "a" : "t"]); }
const WIRI = [];
for (let k = 0; k < 7; k++) WIRI.push([8 + k, 11 - k, k % 2 ? "i" : "m"], [8 + k, 12 - k, "m"]);
const CONCH = [[8, 4, "c"], [9, 3, "c"], [9, 4, "c"], [9, 5, "c"], [10, 2, "c"], [10, 3, "c"], [10, 4, "p"], [10, 5, "c"], [11, 1, "c"], [11, 2, "c"], [11, 3, "p"], [11, 4, "p"], [11, 5, "p"], [11, 6, "c"], [12, 2, "c"], [12, 3, "p"], [12, 4, "p"], [12, 5, "c"], [13, 3, "c"], [13, 4, "c"]];
const PLAYER_HANDS = {
  drum: [[[9, 7, "s"], [10, 6, "s"]], [[9, 8, "s"], [10, 8, "s"]]],
  wiri: [[[9, 8, "s"], [12, 4, "a"], [13, 3, "a"], [11, 8, "s"], [12, 7, "a"]], [[9, 8, "s"], [11, 9, "s"], [12, 9, "a"], [13, 9, "a"]]],
  conch: [[[8, 6, "s"], [9, 6, "s"], [8, 7, "J"]], [[9, 6, "s"], [10, 6, "s"], [8, 7, "J"]]],
};
// frames: 0–3 walk and play, 4 jump, 5 and 6 standing, the hand moving
function playerFrames(thing, list) {
  const at = (body, k) => dots(dots(padTo(body, 15), list), PLAYER_HANDS[thing][k]);
  const step = fr(BASE, APART);
  return [at(step, 0), at(BASE, 1), at(step, 0), at(BASE, 1), at(step, 0), at(BASE, 0), at(BASE, 1)];
}

// a line of three dancers seen from the front, arms linked: one strip, so the
// arms join. A B C shirts, D E F skirts or trousers, s x z skin, H hair
function lineFrame(step, lift) {
  const g = grid(36, 16), [P, H] = pen(g);
  const shirt = "ABC", low = "DEF", skin = "sxz";
  for (let i = 0; i < 3; i++) {
    const x = 1 + i * 12, J = shirt[i], T = low[i], s = skin[i];
    H(x + 3, x + 6, 0, "H"); H(x + 2, x + 7, 1, "H"); H(x + 2, x + 7, 2, s); P(x + 2, 2, "H"); P(x + 7, 2, "H");
    H(x + 2, x + 7, 3, s); P(x + 3, 3, "k"); P(x + 6, 3, "k"); H(x + 3, x + 6, 4, s); H(x + 4, x + 5, 5, s);
    for (let y = 6; y <= 9; y++) H(x + 1, x + 8, y, J);
    H(x + 1, x + 8, 10, T); H(x + 1, x + 8, 11, T);
    const a = step > 0 ? 1 : 0, b = step < 0 ? 1 : 0;
    for (const [col, out, gone] of [[x + 2, -a, a], [x + 6, b, b]]) {
      H(col, col + 1, 12, T); H(col + out, col + out + 1, 13, gone ? T : s); H(col + out, col + out + 1, 14, s); H(col + out - (out < 0 ? 1 : 0), col + out + 1 + (out > 0 ? 1 : 0), 15, "k");
    }
  }
  // the linked arms
  for (let i = 0; i < 2; i++) {
    const x = 10 + i * 12;
    H(x, x + 3, 7 - (lift ? 1 : 0), shirt[i]); H(x, x + 3, 8 - (lift ? 1 : 0), shirt[i + 1]); H(x + 1, x + 2, 9 - (lift ? 1 : 0), skin[i]);
  }
  P(1, 7, "A"); P(1, 8, "A"); P(1, 9, "s"); P(34, 7, "C"); P(34, 8, "C"); P(34, 9, "z");
  return out(g);
}
// frames: 0–3 step left, together, step right, together; 4 jump; 5 stand; 6 arms raised a little
const LINE = [lineFrame(1), lineFrame(0), lineFrame(-1), lineFrame(0), lineFrame(1, true), lineFrame(0), lineFrame(0, true)];

// the pennant: one colour; frames: 0 hangs, 1 and 2 ripple, 3 streams, 4 stands out
const PENNANT = [
  ["AA........", "AA........", "AAA.......", ".AA.......", ".AA.......", "..A.......", "..A......."],
  ["AA........", "AAAAA.....", "AAAAAAAA..", "AAAAAA....", "AAA.......", "..........", ".........."],
  ["AAA.......", "AAAAAA....", "AAAAAAA...", "AAAA.AA...", "AA........", "..........", ".........."],
  ["AAA.......", "AAAAAA....", "AAAAAAAAAA", "AAAAAA....", "AAA.......", "..........", ".........."],
  ["AAAA......", "AAAAAAAAA.", "AAAAAAAAAA", "AAAAAAAAA.", "AAAA......", "..........", ".........."],
];
const POLE_H = 36;
const POLE = (() => { const g = grid(4, POLE_H), [P, , V] = pen(g); V(1, 1, POLE_H - 1, "b"); V(2, 1, POLE_H - 1, "a"); V(3, 3, POLE_H - 8, "w"); P(1, 0, "l"); P(2, 0, "l"); return out(g); })();

const PASTRY = [".YY.", "YYYY", "tttt"];
// the stall, 32 x 27: 0 bare, 1 the jug and cups set out, 2 open (pastries and
// its keeper); 3–5 the same with snow on the awning
function stallFrame(k, snow) {
  const g = grid(32, 27), [P, H, V] = pen(g);
  V(1, 4, 26, "a"); V(2, 4, 26, "b"); V(29, 4, 26, "b"); V(30, 4, 26, "a");
  for (let y = 1; y <= 4; y++) H(4 - y, 27 + y, y, "C");
  for (let x = 1; x < 31; x += 4) H(x, x + 1, 5, "C");
  if (snow) { H(3, 28, 0, "n"); H(2, 29, 1, "n"); }
  for (let y = 18; y <= 26; y++) H(1, 30, y, y === 18 ? "l" : "b");
  for (let x = 6; x <= 26; x += 5) V(x, 20, 26, "a");
  if (k >= 1) { // juice: the jug and two cups
    for (let y = 12; y <= 17; y++) H(23, 27, y, "q");
    H(23, 27, 11, "W"); P(28, 13, "W"); P(28, 14, "W"); P(28, 15, "W");
    for (const x of [19, 21]) { P(x, 16, "q"); P(x, 17, "q"); }
  }
  // the keeper behind the counter, then the pastries in front
  if (k !== 2) return out(g);
  const keeper = stamp(out(g), BASE.slice(0, 10).map((r) => r.replace(/J/g, "E").replace(/H/g, "a")), 8, 8);
  return [3, 7, 11, 15].reduce((rows, x) => stamp(rows, PASTRY, x, 15), keeper);
}
const STALL = [0, 1, 2].map((k) => stallFrame(k, false)).concat([0, 1, 2].map((k) => stallFrame(k, true)));

// the stage, 44 x 24: 0 the instruments waiting, 1 and 2 the two players; 3–5 with snow
const GUITAR = ["......aa", ".....aa.", "....aa..", ".bbaa...", "bbbbb...", "bbkbbb..", "bbbbbb..", ".bbbb..."];
const UPRIGHT = ["..aa..", "..bb..", "..aa..", "..aa..", "..aa..", ".bbbb.", "bbbbbb", ".bbbb.", "bbkkbb", "bbkkbb", "bbbbbb", "bbbbbb", ".bbbb."];
const TRIANGLE = ["...m...", "..m.m..", ".m...m.", "m......", "mmmmmmm"];
function stageFrame(k, snow) {
  const g = grid(44, 24), [P, H, V] = pen(g);
  // the floor, the triangle's stand or striker and the stand: nothing drawn over them
  H(1, 42, 19, "l"); H(1, 42, 20, "b"); H(1, 42, 21, "a");
  for (const x of [2, 14, 29, 41]) V(x, 22, 23, "a");
  if (snow) H(1, 42, 19, "n");
  if (k) {
    V(36, 6, 8, "k"); P(k === 2 ? 39 : 41, k === 2 ? 11 : 9, "m"); P(40, 10, "m");
    const who = (j, t) => BASE.map((r) => r.replace(/J/g, j).replace(/T/g, t).replace(/H/g, "a").replace(/S/g, "k"));
    const one = stamp(out(g), fr(who("G", "F"), k === 2 ? { 8: "..GGGGGGGGs." } : {}), 6, 3);
    const two = stamp(one, fr(who("B", "D"), k === 2 ? { 14: "...ss.ss....", 15: "..kkk.kkk..." } : {}), 25, 3);
    return stamp(stamp(two, GUITAR, 11, k === 2 ? 9 : 10), TRIANGLE, 33, 9);
  }
  V(29, 7, 18, "a"); V(39, 7, 18, "a"); H(29, 39, 7, "a"); V(34, 8, 9, "k");
  return stamp(stamp(out(g), UPRIGHT, 11, 6), TRIANGLE, 31, 10);
}
const STAGE_ART = [0, 1, 2].map((k) => stageFrame(k, false)).concat([0, 1, 2].map((k) => stageFrame(k, true)));
const SORGHUM = (() => {
  const g = grid(11, 20), [P, H, V] = pen(g);
  for (const [x, top] of [[2, 3], [5, 0], [8, 5]]) {
    V(x, top + 5, 19, "D");
    for (let y = top; y < top + 5; y++) H(x - (y > top && y < top + 4 ? 1 : 0), x + (y > top && y < top + 4 ? 1 : 0), y, y % 2 ? "t" : "d");
    P(x - 1, top + 9, "e"); P(x - 2, top + 8, "e"); P(x + 1, top + 12, "e"); P(x + 2, top + 11, "e");
  }
  return out(g);
})();
const LAMP = (() => { const g = grid(5, 19), [P, H, V] = pen(g); H(1, 3, 0, "k"); for (let y = 1; y <= 3; y++) H(1, 3, y, "y"); H(1, 3, 4, "k"); V(2, 5, 18, "k"); P(1, 18, "k"); P(3, 18, "k"); return out(g); })();
const HANDPOLE = ["lAAAA....", "bAAAAAAA.", "bAAAA....", "bAA......", "b........", "b........", "b........", "b........", "b........", "b........", "b........", "b........", "b........", "b........", "b........", "b........"];
const CRATE = ["aaaaaaaa", "abbabbab", "aaaaaaaa", "abbabbab", "aaaaaaaa"];
const NOTE = ["..kk", "..k.", "..k.", "kkk.", "kkk."];

// the clothes: each figure in one of these, and each line of dancers in one
const LOOKS_OF = [
  { H: "k", J: "A", T: "F", S: "k" }, { H: "a", J: "B", T: "C", S: "a" }, { H: "k", J: "C", T: "E", S: "k" },
  { H: "a", J: "G", T: "D", S: "k" }, { H: "k", J: "E", T: "B", S: "a" }, { H: "k", J: "D", T: "A", S: "k" },
];
const SKIN = ["s", "x", "z"];
const dressed = (frames, k) => tint(frames, { ...LOOKS_OF[k], s: SKIN[k % 3] }, "s");
const LINE_LOOKS = [
  { A: "A", B: "B", C: "C", D: "F", E: "E", F: "D", H: "k" },
  { A: "G", B: "D", C: "B", D: "C", E: "A", F: "F", H: "a" },
  { A: "F", B: "C", C: "G", D: "B", E: "D", F: "E", H: "k" },
];
const art = (frames, more) => ({ frames, pal: RN_PAL, ...more });
const ART = {};
for (let k = 0; k < LOOKS_OF.length; k++) ART[`adult${k}`] = art(dressed(ADULT, k));
for (let k = 0; k < 3; k++) {
  ART[`kid${k}`] = art(dressed(KID, [1, 3, 4][k]));
  ART[`line${k}`] = art(tint(LINE, LINE_LOOKS[k], "sxzk"));
}
ART.drum = art(dressed(playerFrames("drum", DRUM), 0));
ART.wiri = art(dressed(playerFrames("wiri", WIRI), 2));
ART.conch = art(dressed(playerFrames("conch", CONCH), 3));
Object.assign(ART, {
  pole: art([POLE], { ring: false }), pennant: art(PENNANT), stall: art(STALL), stage: art(STAGE_ART), sorghum: art([SORGHUM]), lamp: art([LAMP]),
  handpole: art([HANDPOLE]), crate: art([CRATE]), pastry: art([PASTRY]), note: art([NOTE], { scale: 2 }),
});
// the weather's overlays, one pair per body sheet. In the heat these wear dark
// glasses and the others sweat (each group of every skin). The glasses are
// found on any skin (eyesOf reads "s"); a line has three faces.
const BODIES = Object.keys(ART).filter((n) => /^(adult|kid|line|drum|wiri|conch)/.test(n));
const SWEAT = ["adult1", "adult3", "adult5"];
const anySkin = (f) => f.map((r) => r.replace(/[xz]/g, "s"));
const lineShades = (frames) => frames.map((f) => {
  const g = grid(f[0].length + 2, f.length + 2);
  for (let i = 0; i < 3; i++) hl(g, 3 + i * 12 + 1, 8 + i * 12 + 1, 4, "k");
  return out(g);
});
for (const n of BODIES) {
  ART[`${n}Snow`] = art(snowTop(ART[n].frames, { rel: true }), { ring: false });
  if (SWEAT.includes(n)) continue;
  ART[`${n}Shades`] = art(n.startsWith("line") ? lineShades(ART[n].frames) : shadesOn(ART[n].frames, (f, i) => shadesAt([])(anySkin(f), i)), { ring: false });
}
const sprites = lazyArt(ART);

// ---- the plan (pure)
// The scenes by the time of day (cell): a pair takes turns, the first opening.
const SCENES = ["setup", "gather", ["pennant", "stalls"], ["simadan", "stage"], ["simadan", "stage"], "lamps"];
// st: what the date has seen ({ raised: the pennant went up, h: how far up it was
// seen on its way, last: the scene seen last })
function plan(ctx, st) {
  st = st || {};
  const c = cell(ctx), v = SCENES[c], f = ctx.family, look = LOOKS.of(ctx), wind = windOf(ctx);
  // a pair: the opener, and the other once the opener has been seen
  const pair = Array.isArray(v), opener = pair ? v[0] : null, scene = pair ? v[1] : v;
  const seen = c === 2 ? !!st.raised && st.last === "pennant" : st.last === "simadan";
  const pennantUp = c >= 3 || (c === 2 && !!st.raised);
  return {
    opener, scene, now: pair && !seen ? opener : scene, wind, pennantUp,
    // how far up the pennant is when the scene starts: a hoist cut short goes on from there
    hoist: pennantUp ? HOISTS : c === 2 ? Math.min(HOISTS - 1, Math.max(0, st.h | 0)) : 0,
    stall: c === 0 ? 0 : c === 1 ? 1 : 2,
    stage: c === 0 ? null : c <= 2 ? 0 : 1,
    lamps: lampsLit(ctx),
    snow: f === "snow", rain: f === "rain" || f === "storm", pairs: WILD(f) ? 1 : 2, k: look.hurry ? LOOKS.HURRY : 1,
  };
}
const sceneOf = (ctx, st) => plan(ctx, st).now;

// ---- places (pure)
// The free stretches of [l, r] beside the boxes [{ x, w }], gap px off each.
function freeOf(l, r, boxes, gap = 4) {
  let free = [[l, r]];
  for (const b of boxes) {
    const a = b.x - gap, z = b.x + b.w + gap;
    free = free.flatMap(([p, q]) => (z <= p || a >= q ? [[p, q]] : [[p, a], [z, q]].filter(([m, n]) => n > m)));
  }
  return free;
}
// A place for each width, as near `anchor` as the boxes and the figures
// placed before leave room → [{ x, w, d (facing the anchor), lo, hi (the free
// stretch it stands in)} or null (no room)].
function placeAt(l, r, boxes, anchor, widths) {
  const taken = boxes.slice();
  return widths.map((w) => {
    let best = null;
    for (const [p, q] of freeOf(l, r, taken)) {
      if (q - p < w) continue;
      const x = Math.min(q - w / 2, Math.max(p + w / 2, anchor));
      if (!best || Math.abs(x - anchor) < Math.abs(best.x - anchor)) best = { x, w, d: x < anchor ? 1 : -1 };
    }
    if (!best) return null;
    const [p, q] = freeOf(l, r, boxes).find(([m, n]) => best.x >= m && best.x <= n);
    taken.push({ x: best.x - w / 2, w });
    return Object.assign(best, { lo: p, hi: q });
  });
}
// The lines' step, forward and back: how far they have come after t ms at
// `v` px a ms on the whole.
const STEP_MS = 900;
function stepX(t, v) {
  const u = (t % STEP_MS) / STEP_MS, net = v * STEP_MS, go = 1.45 * net;
  return Math.floor(t / STEP_MS) * net + (u < 0.7 ? (u / 0.7) * go : go - ((u - 0.7) / 0.3) * (go - net));
}

// ---- the decorations
const ROOM = 40;
const usable = (c) => c.width >= 120 && c.top > 40 && c.top < innerHeight - 8;
// Which card holds what: the pole, the stall and the stage each on their own
// card where there are enough.
function cardsFor(run) {
  const list = blankFirst(byTop(DECOR.forDecor(run.owner), usable), { w: 64, up: 70 });
  if (!list.length) return {};
  // the widest cards first choice: the little crowd and the dancers need room
  const widest = list.reduce((best, k) => (k.width > best.width ? k : best), list[0]);
  const pole = list.find((k) => k.width >= 270) || widest;
  const rest = list.filter((k) => k !== pole);
  const stall = rest.find((k) => k.width >= 240) || rest.find((k) => k.width >= 180) || pole;
  const others = rest.filter((k) => k !== stall);
  const stage = others.find((k) => k.width >= 270) || others.find((k) => k.width >= 180) || (pole.width >= 420 ? pole : null);
  // a street of stalls: a second one on the card nearest the first, else
  // beside it on a wide card that holds no dance (a stage stands elsewhere);
  // one where neither has room
  const near = (k) => Math.abs(k.top - stall.top) + Math.abs(k.left - stall.left);
  const spare = others.filter((k) => k !== stage && k.width >= 180).sort((p, q) => near(p) - near(q));
  const stall2 = stall === pole ? null : spare[0] || (stage && stall.width >= 340 ? stall : null);
  return { pole, stall, stage, stall2 };
}
function thing(run, name, card, spec, draw, data) {
  const W = run.rnDecor || (run.rnDecor = {});
  let d = propLive(W[name]);
  if (d && (!card || d.data.el !== card.el || !firstBox(d))) { DECOR.retire(d); d = W[name] = null; }
  if (!card) return null;
  if (!d) {
    d = W[name] = run.decorate({
      id: `rn-${name}`, sink: 2, inset: 6, ...spec, data: { el: card.el, ...data },
      pick: (cards, dd) => cards.filter((k) => k.el === dd.data.el),
      draw, grow: (box) => fadeIn(box, 900), leave: fadeOut,
    });
  } else propSet(run, d, data, false);
  return d;
}
// the pennant's y in the pole's box, px: at the foot when bare or starting, at the top when up
const PEN_TOP = 2, PEN_FOOT = 50, HOISTS = 14;
const penY = (h) => Math.round(PEN_FOOT + ((PEN_TOP - PEN_FOOT) * h) / HOISTS);
function drawPole(box) {
  const S = sprites(), { h, wind } = box.data;
  box.el.innerHTML = frameHtml(S.pole, 0, 2, box.h - S.pole.h)
    + (h > 0 ? `<div data-pennant data-h="${h}" data-wind="${wind}" style="position:absolute;left:6px;top:${penY(h)}px;width:${S.pennant.w}px;height:${S.pennant.h}px">${frameHtml(S.pennant, wind === 0 ? 0 : wind === 3 ? 4 : wind === 2 ? 3 : 1, 0, 0)}</div>` : "");
  const p = box.el.querySelector("[data-pennant]");
  if (p && wind > 0) p.animate([{ transform: "skewY(0deg)" }, { transform: `skewY(${wind * 2}deg)` }], { duration: WIND_SWAY[wind].ms, iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
}
function dress(run, P) {
  const S = sprites(), C = cardsFor(run), snow = P.snow ? 3 : 0;
  const pole = thing(run, "pole", C.pole, { zone: "centre-top", at: 0.12, w: 28, h: S.pole.h }, drawPole, { h: P.hoist, wind: P.wind });
  const drawStall = (box) => { box.el.innerHTML = frameHtml(S.stall, box.data.f, 0, 0, { attrs: `data-stall="${box.data.f}"` }); };
  const stall = thing(run, "stall", C.stall, { zone: "centre-top", at: C.stall === C.pole ? 0.85 : 0.2, w: S.stall.w, h: S.stall.h }, drawStall, { f: P.stall + snow });
  thing(run, "stall2", C.stall2, { id: "rn-stall", zone: "centre-top", at: C.stall2 && C.stall2 === C.stall ? 0.2 + (S.stall.w + 16) / C.stall.width : 0.5, w: S.stall.w, h: S.stall.h }, drawStall, { f: P.stall + snow });
  const stage = thing(run, "stage", P.stage === null ? null : C.stage, { zone: "centre-top", at: C.stage === C.pole ? 0.5 : 0.75, w: S.stage.w, h: S.stage.h },
    (box) => { box.el.innerHTML = frameHtml(S.stage, box.data.f, 0, 0, { attrs: `data-stage="${box.data.f}"` }); }, { f: (P.stage || 0) + snow });
  thing(run, "sorghum", C.stall && C.stall.width >= 300 ? C.stall : null, { zone: "top-right", w: S.sorghum.w, h: S.sorghum.h },
    (box) => { box.el.innerHTML = frameHtml(S.sorghum, 0, 0, 0); if (box.data.wind > 0) sway(box.el.firstChild, box.data.wind, { k: 0.6, origin: "50% 100%" }); }, { wind: P.wind });
  // lamps along the street: one on each card of the stalls, the stage and the
  // pole; on the stage's and the pole's at the right, clear of the dancers
  const lit = [...new Set([C.stall, C.stall2, P.stage === null ? null : C.stage, C.pole])].filter(Boolean);
  for (let i = 0; i < 4; i++) {
    const k = P.lamps ? lit[i] || null : null;
    thing(run, `lamp${i}`, k, { id: "rn-lamp", zone: k === C.stall || k === C.stall2 ? "top-left" : "top-right", w: S.lamp.w, h: S.lamp.h },
      (box) => { box.el.innerHTML = steadyGlowHtml(18, S.lamp.w / 2, 5, { opacity: 0.6 }) + frameHtml(S.lamp, 0, 0, 0); }, {});
  }
  return { pole, stall, stage };
}

// ---- where a scene is played
// Every one of the show's boxes on the card.
const boxesOn = (run, el) => Object.values(run.rnDecor || {}).filter((d) => propLive(d)).flatMap(boxesOf).filter((b) => b.card.el === el);
// The stage beside the decoration d: its card, or the bottom of the screen.
function stageBy(run, d) {
  const at = d && propLeg(run, d, ROOM);
  // (with room beside the decoration for a figure or two, else the bottom)
  if (at && at.box && freeOf(at.leg.c.l + 2, at.leg.c.r - 2, boxesOn(run, at.box.card.el)).some(([p, q]) => q - p >= 56)) return { c: at.leg.c, y: at.leg.y, l: at.leg.c.l + 2, r: at.leg.c.r - 2, boxes: boxesOn(run, at.box.card.el), anchor: at.box.x + at.box.w / 2, box: at.box };
  return { c: null, y: innerHeight - 2, l: 8, r: innerWidth - 8, boxes: [], anchor: innerWidth * 0.45, box: null };
}
// The widest clear stretch for the procession, on a card without any of the
// show's things where one is wide enough; else the bottom of the screen.
function streetFor(run) {
  const all = byTop(DECOR.forPass(run.owner), (c) => usable(c) && c.room >= ROOM).flatMap((c) => {
    const boxes = boxesOn(run, c.el);
    return freeOf(c.l + 2, c.r - 2, boxes).map(([l, r]) => ({ c, y: c.top - (c.cap ? 2 : 0), l, r, bare: !boxes.length }));
  });
  const wide = (list) => list.reduce((best, s) => (!best || s.r - s.l > best.r - best.l + 8 ? s : best), null);
  const best = wide(all.filter((s) => s.bare && s.r - s.l >= 260)) || wide(all.filter((s) => s.r - s.l >= 140));
  return best || { c: null, y: innerHeight - 2, l: 0, r: innerWidth };
}

// ---- the figures
const UMB = [2, -16];
// the room a figure takes: more under an umbrella
const roomFor = (X, n, o = {}) => X.S[n].w + (X.look.acc === "umbrella" && !o.hands ? 12 : 0);
// an actor of sheet n, dressed for the weather. o: hands (no umbrella)
function figure(X, C, n, name, o = {}) {
  const { run, S, look } = X;
  return C.actor(S[n], name, {
    dress: (el) => LOOKS.dress(run, el, look, {
      umbrella: o.hands ? null : UMB, strips: { snow: S[`${n}Snow`], shades: S[`${n}Shades`] },
      glow: 56, mouth: o.line ? null : [8, 9], sweat: o.line ? false : undefined,
    }),
  });
}
const WATCH = { name: "watcher" }; // the figure the self-test looks for
const JUMP_F = 4, STAND_F = 5, UP_F = 6, CLAP_F = 7, CARRY_F = 8, DANCE = [9, 10];
const fade = (C, a, from, to, ms = 500) => C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: from }, { ...C.at(a, a.x, a.y), opacity: to }], ms).then((ok) => { if (ok) a.el.style.opacity = String(to); return ok; });
// in at a place: onto a card from above, at the bottom of the screen faded in
async function enter(X, C, a, G, spot) {
  if (G.c) return C.drop(a, G, spot.x, spot.d);
  C.place(a, spot.x, G.y, spot.d);
  C.pose(a, STAND_F, spot.d);
  return fade(C, a, 0, 1);
}
// walk in to a place from up to 90 px farther out on the same free stretch
async function walkIn(X, C, G, m) {
  const { x, d, lo, hi } = m.spot;
  m.start = d > 0 ? Math.max(lo + m.a.w / 2, x - 90) : Math.min(hi - m.a.w / 2, x + 90);
  C.place(m.a, m.start, G.y, d);
  C.pose(m.a, STAND_F, d);
  m.a.el.style.opacity = "0";
  if (!(await fade(C, m.a, 0, 1, 300)) || !(await C.walk(m.a, G.c ? G : null, x, 42 * X.P.k))) return false;
  C.pose(m.a, STAND_F, d);
  return true;
}
// a scene beside a decoration: cast = [[sheet, name, opts], …] placed from the
// decoration outwards; those without room stay out (the first always comes)
async function company(X, C, G, cast) {
  const spots = placeAt(G.l, G.r, G.boxes, G.anchor, cast.map(([n, , o]) => roomFor(X, n, o)));
  const list = cast.map(([n, name, o], i) => spots[i] && { a: figure(X, C, n, name, o), spot: spots[i], n });
  if (!list[0]) throw STOP;
  const all = list.filter(Boolean);
  const came = await Promise.all(all.map((m, i) => C.wait(i * 350).then((go) => go && enter(X, C, m.a, G, m.spot))));
  if (!came.every(Boolean)) throw STOP;
  all.forEach((m) => C.pose(m.a, STAND_F, m.spot.d));
  return list;
}
const goOff = (C, list) => Promise.all(list.filter(Boolean).map((m, i) => C.wait(i * 250).then((go) => go && fade(C, m.a, 1, 0, 600))));
const ms = (X, t) => Math.round(t / X.P.k);
// the players' hands move for t ms
const playing = (X, C, band, t) => C.hold(band.filter(Boolean).map((m, i) => [m.a, i % 2 ? [5, 6] : [6, 5]]), t, ms(X, 380));
// The players' frame on the stage, swapped in place: a redraw would replace the
// box and cut off the notes rising in it.
const stageOn = (X, d) => (on) => {
  const f = on + (X.P.snow ? 3 : 0);
  if (!propLive(d) || d.data.f === f) return;
  d.data.f = f;
  for (const b of boxesOf(d)) {
    const el = b.el.querySelector("[data-stage]");
    if (el) { setFrame(el, X.S.stage, f); el.dataset.stage = String(f); }
  }
};
function notes(X, d, at) {
  const b = firstBox(d);
  if (b) rise(X.run, b.el, X.S.note, at, 10, { up: 16, ms: 1400 });
}

// ---- the scenes
// the small hours: the stall made ready; a crate carried to it, then someone to
// watch (adults only: [sheet, name] each)
const SETUP_CAST = [["adult5", "helper"], ["adult1", WATCH.name]];
const CRATE_AT = 17; // the crate's top in the helper's arms, px
async function setup(X, C) {
  const { run, S } = X, G = stageBy(run, X.D3.stall);
  // the helper's place holds the crate too, set down on the stall's side of them
  const room = S.crate.w + 4, sizes = SETUP_CAST.map(([n], i) => S[n].w + (i ? 0 : room));
  const spots = placeAt(G.l, G.r, G.boxes, G.box ? G.box.x : G.anchor, sizes);
  if (!spots[0]) return;
  const at = spots[0], one = { a: figure(X, C, SETUP_CAST[0][0], SETUP_CAST[0][1], { hands: true }), spot: { ...at, x: at.x - (at.d * room) / 2 } };
  run.wear(one.a.el, S.crate, one.a.w / 2 - 8, CRATE_AT, "crate");
  await $(walkIn(X, C, G, one));
  C.pose(one.a, CARRY_F);
  let two = null;
  if (spots[1]) {
    two = { a: figure(X, C, SETUP_CAST[1][0], SETUP_CAST[1][1]), spot: spots[1] };
    await $(enter(X, C, two.a, G, two.spot));
    C.pose(two.a, STAND_F, two.spot.d);
  }
  await $(C.wait(ms(X, 2500)));
  // the crate is set down beside the helper, on the stall's side, and stays to the end
  propDrop(one.a, "crate");
  const crate = await C.toss(S.crate, 0, onActor(one.a, [one.a.w / 2 + 2, CRATE_AT + S.crate.h]), { x: at.x + at.d * (at.w - S.crate.w) / 2, y: G.y }, 6, 500, { keep: true, attrs: "data-rn-crate" });
  if (!crate) throw STOP;
  C.pose(one.a, STAND_F, one.spot.d);
  try {
    await $(C.hold([[one.a, [UP_F, STAND_F]]], ms(X, 3000), 900));
    if (two) await $(C.hold([[two.a, [UP_F, STAND_F]]], ms(X, 2400), 800));
    await $(C.wait(ms(X, 3000)));
    const t = crate.style.transform;
    await Promise.all([goOff(C, [one, two]), C.move(crate, [{ transform: t, opacity: 1 }, { transform: t, opacity: 0 }], 600)]);
  } finally { crate.remove(); }
}
// dawn: people and the drummer gather by the bare pole
async function gather(X, C) {
  const G = stageBy(X.run, X.D3.pole);
  const [a, drum, b, kid] = await company(X, C, G, [["adult2", WATCH.name], ["drum", "drummer", { hands: true }], ["adult4", WATCH.name], ["kid0", "child"]]);
  await $(C.wait(ms(X, 1200)));
  await $(C.hold([[a.a, [UP_F, STAND_F]]], ms(X, 2400), 800));
  if (drum) await $(playing(X, C, [drum], ms(X, 3200)));
  if (b) await $(C.hold([[b.a, [CLAP_F, STAND_F]]], ms(X, 2000), 500));
  await $(C.wait(ms(X, 2500)));
  await goOff(C, [a, drum, b, kid]);
}
// the morning: the pennant goes up, a little crowd claps, the drum, scraper and conch play
async function pennant(X, C) {
  const { run, D, D3 } = X, G = stageBy(run, D3.pole), up = X.P.pennantUp;
  const [puller, drum, kid, wiri, w1, conch] = await company(X, C, G, [
    ["adult0", "puller", { hands: true }], ["drum", "drummer", { hands: true }], ["kid1", "child"], ["wiri", "scraper", { hands: true }], ["adult3", WATCH.name], ["conch", "conch", { hands: true }],
  ]);
  const crowd = [kid, w1].filter(Boolean), band = [drum, wiri, conch];
  // no pole standing: the pennant comes on a hand pole (one on a card climbs there)
  if (!propLive(D3.pole)) run.wear(puller.a.el, X.S.handpole, puller.a.w / 2 - 2, -14, "handpole");
  await $(C.wait(ms(X, 800)));
  if (!up) {
    // from where it was seen last (a hoist cut short by a scroll goes on)
    for (let h = X.P.hoist + 1; h <= HOISTS; h++) {
      C.pose(puller.a, h % 2 ? UP_F : CLAP_F);
      if (propLive(D3.pole)) { propSet(run, D3.pole, { h }, false); if (h < HOISTS) diaryMark(D, "h", h); }
      // seen at the top: marked as it is drawn, not when the beat ends
      if (h === HOISTS) { diaryMark(D, "raised"); diaryMark(D, "last", "pennant"); }
      await $(C.wait(ms(X, 430)));
    }
  } else diaryMark(D, "last", "pennant");
  C.pose(puller.a, STAND_F);
  await $(Promise.all([
    C.hold(crowd.map((m) => [m.a, m.n === "kid1" ? [6, 5] : [CLAP_F, STAND_F]]), ms(X, 3000), 420),
    playing(X, C, band, ms(X, 6500)),
  ]));
  await $(C.wait(ms(X, 800)));
  await goOff(C, [puller, ...crowd, ...band]);
}
// the stall: two visitors and a child walk up; one buys a pastry and takes it away
async function stalls(X, C) {
  const { run, S, D } = X, G = stageBy(run, X.D3.stall), from = G.box ? G.box.x + G.box.w / 2 : G.anchor;
  const cast = [["adult1", WATCH.name], ["kid2", "child"], ["adult4", WATCH.name]];
  // no stall to stand at: a seller comes along with the pastries
  const seller = G.c ? null : figure(X, C, "adult5", "seller", { hands: true });
  if (seller) {
    run.wear(seller.el, S.pastry, seller.w / 2 + 2, 18, "tray");
    await $(enter(X, C, seller, G, { x: from, d: -1 }));
  }
  const spots = placeAt(G.l, G.r, seller ? [{ x: from - seller.w / 2, w: seller.w }] : G.boxes, from, cast.map(([n]) => roomFor(X, n)));
  // the nearest first, each stopping behind the one before
  const list = cast.map(([n, name], i) => spots[i] && { a: figure(X, C, n, name), spot: spots[i] }).filter(Boolean);
  list.forEach((m) => { m.a.el.style.opacity = "0"; });
  await $(Promise.all(list.map(async (m, i) => (await C.wait(i * 900)) && walkIn(X, C, G, m))).then((r) => r.every(Boolean)));
  const buyer = list[0];
  if (buyer) {
    await $(C.wait(ms(X, 900)));
    C.pose(buyer.a, CARRY_F);
    await $(C.toss(S.pastry, 0, { x: buyer.spot.x + buyer.spot.d * 30, y: G.y - 22 }, { x: buyer.spot.x + buyer.spot.d * 8, y: G.y - 10 }, 10, 700));
    run.wear(buyer.a.el, S.pastry, buyer.a.w / 2, 18, "pastry");
    diaryMark(D, "last", "stalls");
    await $(C.wait(ms(X, 1600)));
    if (list[1]) await $(C.hold([[list[1].a, [6, 5]]], ms(X, 1600), 400));
  } else diaryMark(D, "last", "stalls");
  await $(C.wait(ms(X, 1200)));
  // last in, first out, the way each came
  if (seller) await $(fade(C, seller, 1, 0, 400));
  for (const m of list.slice().reverse()) {
    m.a.still = m === buyer ? CARRY_F : null;
    await $(C.walk(m.a, G.c ? G : null, m.start, 50 * X.P.k));
    await $(fade(C, m.a, 1, 0, 300));
  }
}
// dancing in pairs by the stage (and, in the evening, someone at the stall)
async function dancing(X, C, name) {
  const { run, D, D3, P } = X, on = stageOn(X, D3.stage), G = stageBy(run, D3.stage || D3.stall);
  const pairs = [["adult0", "dancer"], ["adult3", "dancer"], ["adult2", "dancer"], ["adult5", "dancer"]].slice(0, P.pairs * 2);
  // no stage standing, or the dance away from it: two players play beside the dancers
  const music = G.c && propLive(D3.stage) ? [] : [["drum", "drummer", { hands: true }], ["wiri", "scraper", { hands: true }]];
  const cast = [...music, ...pairs, ...(name === "lamps" ? [["kid2", "child"]] : [])];
  const list = await company(X, C, G, cast);
  const here = list.filter(Boolean);
  let buyer = [];
  if (name === "lamps" && D3.stall) {
    const H = stageBy(run, D3.stall);
    H.boxes = H.boxes.concat(here.map((m) => ({ x: m.a.x - m.a.w / 2, w: m.a.w })));
    if (placeAt(H.l, H.r, H.boxes, H.anchor, [X.S.adult4.w])[0]) buyer = await company(X, C, H, [["adult4", WATCH.name]]);
  }
  // partners face each other: by twos from the left within each free stretch, so
  // no pair has the stage between them; one left over faces their neighbour
  const row = here.filter((m) => m.n.startsWith("adult")).sort((p, q) => p.a.x - q.a.x);
  const facing = new Map();
  for (const m of row) {
    const mates = row.filter((o) => o.spot.lo === m.spot.lo && o.spot.hi === m.spot.hi), i = mates.indexOf(m);
    facing.set(m, i % 2 ? -1 : i + 1 < mates.length ? 1 : mates.length > 1 ? -1 : m.spot.d);
  }
  const kid = here.find((m) => m.n.startsWith("kid")), band = here.filter((m) => m.n === "drum" || m.n === "wiri");
  for (let t = 0; t < 14; t++) {
    on(1 + (t % 2));
    if (t === 4) diaryMark(D, "last", name); // the dancing has been seen
    row.forEach((m, i) => C.pose(m.a, DANCE[(t + i) % 2], facing.get(m)));
    band.forEach((m, i) => C.pose(m.a, 5 + ((t + i) % 2)));
    if (kid) C.pose(kid.a, t % 2 ? 6 : STAND_F);
    if (t % 4 === 1 && D3.stage) notes(X, D3.stage, t % 8 === 1 ? 30 : 66);
    if (buyer[0] && t === 8) {
      // handed over from the stall, as at the stalls by day
      const b = buyer[0], y = b.a.y;
      C.pose(b.a, CARRY_F);
      await $(C.toss(X.S.pastry, 0, { x: b.spot.x + b.spot.d * 30, y: y - 22 }, { x: b.spot.x + b.spot.d * 8, y: y - 10 }, 10, ms(X, 700)));
      run.wear(b.a.el, X.S.pastry, b.a.w / 2, 18, "pastry");
    } else await $(C.wait(ms(X, 700)));
  }
  on(1);
  await goOff(C, [...here, ...buyer]);
}
const stage = (X, C) => dancing(X, C, "stage");
const lamps = (X, C) => dancing(X, C, "lamps");
// the Simadan: conch, drum and scraper, then the lines of dancers, stepping
// forward and back along the street, all together
function procession(S, width) {
  const names = ["conch", "drum", "wiri", "line0", "line1", "line2"].slice(0, width < 330 ? 5 : 6);
  let off = 0;
  return names.map((n, i) => {
    if (i) off += (S[names[i - 1]].w + S[n].w) / 2 + 14;
    return { n, w: S[n].w, off };
  });
}
async function simadan(X, C, G) {
  const { run, D, D3, P } = X, on = stageOn(X, D3.stage), dir = X.side, len = G.r - G.l;
  const list = procession(X.S, len), lead = list[0].w / 2;
  const v = Math.min(0.05, Math.max(0.024, (len + list[list.length - 1].off) / 22000)) * P.k;
  const WHO = { conch: "conch", drum: "drummer", wiri: "scraper" };
  on(1);
  await $(Promise.all(list.map(async (m, i) => {
    const u = (t) => lead + stepX(t, v) - m.off;
    let t0 = 0;
    while (u(t0) < m.w / 2) t0 += 50;
    let t1 = t0;
    while (u(t1) <= len - m.w / 2) t1 += 50;
    if (!(await C.wait(t0))) return false;
    const line = m.n.startsWith("line");
    const a = figure(X, C, m.n, line ? "dancers" : WHO[m.n], { hands: true, line });
    const x = (t) => { const s = Math.min(len - m.w / 2, Math.max(m.w / 2, u(t))); return dir > 0 ? G.l + s : G.r - s; };
    C.place(a, x(t0), G.y, line ? 1 : dir);
    C.cycle(a, 0, 4, STEP_MS / P.k, line ? 1 : dir);
    const n = Math.max(2, Math.ceil((t1 - t0) / 90));
    const kf = Array.from({ length: n + 1 }, (_, k) => ({ ...C.at(a, x(t0 + ((t1 - t0) * k) / n), G.y), opacity: Math.min(1, k / 3, (n - k) / 3 + 0.05) }));
    if (P.rain) run.later(1200, () => { if (a.el.isConnected) { const r = a.el.getBoundingClientRect(); puff(run, r.left + r.width / 2, r.bottom - 2, { n: 4, colour: "#9ad0ff" }); } });
    if (i === 3) run.later((t1 - t0) / 2, () => { if (a.el.isConnected) diaryMark(D, "last", "simadan"); });
    a.x = x(t1);
    const ok = await C.move(a.el, kf, t1 - t0);
    if (ok) a.el.remove();
    return ok;
  })).then((r) => r.every(Boolean)));
  on(1);
}

const PLAY = { setup, gather, pennant, stalls, simadan, stage, lamps };
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "rnDate");
  if (!(await run.settle(1500))) return;
  const P = plan(ctx, D.st), look = { ...LOOKS.of(ctx), slip: false };
  run.rnTurn = (run.rnTurn || 0) + 1;
  const D3 = dress(run, P);
  const X = { run, S, ctx, P, D, D3, look, side: run.rnTurn % 2 ? 1 : -1 };
  if (!(await run.sleep(500))) return;
  // where this scene is played: a card, or the bottom of the screen
  const G = P.now === "simadan" ? streetFor(run) : stageBy(run, P.now === "setup" || P.now === "stalls" ? D3.stall : P.now === "gather" || P.now === "pennant" ? D3.pole : D3.stage || D3.stall);
  await castPass(run, { side: X.side, legs: G.c ? [G] : null, jump: JUMP_F, stand: STAND_F }, (C) => PLAY[P.now](X, C, G));
  await run.sleep(1200);
}

defineSeason({
  id: "dia-di-rincon-nl",
  name: "Dia di Rincon",
  aka: ["Rincon Day"],
  since: "0.3.4",
  cultures: ["netherlands"],
  region: "Bonaire",
  date: DATE.fixed(4, 30),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "someone watching", select: '[data-sf-actor="watcher"]' },
    decor: { name: "the pennant pole", id: "rn-pole", min: 1 },
  },
  internals: { ART, sprites, RN_PAL, BODIES, SWEAT, ADULT, KID, LINE, PENNANT, STALL, STAGE_ART, SCENES, SETUP_CAST, LOOKS_OF, HOISTS, STEP_MS, plan, sceneOf, freeOf, placeAt, stepX, procession, penY },
});
} // end of the show's own code
}

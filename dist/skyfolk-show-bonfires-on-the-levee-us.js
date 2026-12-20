// Skyfolk 0.3.2, show file "bonfires-on-the-levee-us": built from src/seasons/bonfires-on-the-levee-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "bonfires-on-the-levee-us";
export const helpers = ["diary","embers","props","route","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, EMBER_LEAN, KEEP, KF, LOOKS, PAL, WILD, blank, blankFirst, cardLeg, castPass, cell, defineSeason, diaryMark, diaryOf, dots, edgeStrip, emberFire, emberSet, emberSmoke, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, grid, keepChoice, lazyArt, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, propLive, puff, px, rise, safe, setDecor, skyLook, snowTop, tint, windOf } = K;
{ // the show's own code
// bonfires-on-the-levee-us: Bonfires on the Levee (Louisiana's river parishes, 24 Dec, lead 1; on the 23rd a family tops off the tall cones of logs that stand in a row on the levee; on Christmas Eve lawn chairs are set out, the family sits down facing the row at dusk, and in the evening an adult lights the cones one after another; they burn with a steady glow while the family watches)
//
// The card tops are the levee's crown. One card, the levee, carries a row of
// tall log cones (three on a wide card, two or one on a narrower one) and,
// at its left end, the watching place with its lawn chairs; up to two more
// cards carry one cone each, the line going on along the river. Every cone
// is an ember fire: its states (built up, finished, snowy, catching,
// burning, low embers) change by slow cross-fades, its glow is held steady,
// and its flames are low, stepping slowly; nothing flashes.
//
// What the date has seen is kept (the diary): which cones were topped off,
// how many chairs stand, whether the row was lit. Heavy rain, a storm or
// wild weather holds the lighting on Christmas Eve, as officials have moved
// it for heavy rain; the row is lit on Christmas Eve only.

// ---- art
const BL_PAL = {
  ...PAL, ...EMBER,
  G: "#5f8a3a", D: "#3f6a2a", V: "#2f4f22", T: "#3d5a80", M: "#8a8f96", N: "#4f7a6a",
  1: "#a5522e", 2: "#34507a", 3: "#6b6b3a", 4: "#d8a22b", 5: "#3a3a40", 6: "#a3a3a8", 7: "#b89a6a", 8: "#2f7f7f",
}; // G D levee grass and its shade, V wet grass; T jeans; M N the chair's frame and webbing; 1-4 jackets (rust, navy, olive, mustard), 5-8 caps (charcoal, grey, tan, teal)

// People, facing right, drawn once with capitals (J jacket, C cap) and
// tinted per person. Adults 12 × 18, the child 10 × 14.
const AD_TOP = [
  "....CCCC....", "...CCCCCC...", "...CCCCCCCC.", "...asssss...", "...asssks...", "....ssss....",
  "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...TTTTTT...",
];
const AD_LEGS = {
  a: ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".kk......kk.", ".kkk.....kkk"],
  pass: ["....TTTT....", "....TTT.....", "....TTT.....", "....TT......", "....kk......", "....kkk....."],
  b: ["...TT..TT...", "...TT...TT..", "...TT....TT.", "..TT.....TT.", "..kk.....kk.", "..kkk....kkk"],
  pass2: ["....TTTT....", ".....TTT....", ".....TT.....", ".....TT.....", ".....kk.....", ".....kkk...."],
  stand: ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "...kk..kk...", "..kkk..kkk.."],
  jump: ["..TT...TT...", ".TT.....TT..", ".kk......kk.", ".kkk.....kkk", "............", "............"],
  slip: [".TT......TT.", "TT........TT", "TT........TT", "kk........kk", "kkk......kkk", "............"],
};
const AD_ARMS = {
  swing: { 10: ".sJJJJJJ..s." },
  up: { 6: ".s.JJJJJJ.s.", 7: ".JJJJJJJJJJ.", 8: "...JJJJJJ...", 9: "...JJJJJJ...", 10: "...JJJJJJ..." },
  out: { 8: "sJJJJJJJJJJs", 9: "..JJJJJJJJ..", 10: "...JJJJJJ..." },
  carry: { 5: "lbbbbbbbbbl.", 6: "...JJJJJJs..", 10: "..JJJJJJJJ.." },
  reach: { 3: "...asssss.s.", 4: "...asssks.s.", 5: "....ssss.J..", 6: "...JJJJJJJ..", 10: "...JJJJJJ..." },
  look: { 1: "..CCCCCC....", 2: "..CCCCCCC...", 3: "...assssk...", 4: "...asssss..." },
  palm: { 8: "..JJJJJJJJJs", 10: "..sJJJJJJ..." },
  warm: { 8: "..JJJJJJJJss", 10: "...JJJJJJ..." },
  chair: { 10: "..sJJJJJJ..." },
};
// kneeling at a cone's foot, a hand low in front; seated on a chair
const AD_KNEEL = ["............", "............", "............", ...AD_TOP.slice(0, 10),
  "...JJJJJJJ..", "...TTTTTTJs.", "...TTTTTTTT.", "...TT....TT.", ".kkkk....kk."];
const AD_SIT = ["............", "............", ...AD_TOP.slice(0, 11),
  "...TTTTTTTT.", "........TT..", "........TT..", "........TT..", "........kkk."];
const KD_TOP = ["...CCCC...", "..CCCCCCC.", "..asssss..", "..asssks..", "...ssss...", "...JJJJ...", "..JJJJJJ..", "..JJJJJJ..", "..sJJJJs..", "...TTTT..."];
const KD_LEGS = {
  a: ["..TT..TT..", ".TT....TT.", ".kk....kk.", ".kk....kkk"],
  pass: ["...TTT....", "...TTT....", "...kk.....", "...kkk...."],
  b: ["..TT..TT..", "..TT...TT.", "..kk...kk.", "..kk...kkk"],
  pass2: ["...TTT....", "....TT....", "....kk....", "....kkk..."],
  stand: ["..TT..TT..", "..TT..TT..", "..kk..kk..", ".kkk..kkk."],
  jump: [".TT...TT..", ".kk....kk.", "..........", ".........."],
  slip: ["TT......TT", "TT......TT", "kk......kk", ".........."],
};
const KD_ARMS = {
  swing: { 8: ".sJJJJJ.s." },
  up: { 5: ".s.JJJJ.s.", 6: ".JJJJJJJJ.", 7: "...JJJJ...", 8: "...JJJJ..." },
  out: { 7: "sJJJJJJJJs", 8: "...JJJJ..." },
  carry: { 7: "..JJJlbbbl", 8: "...JJJJs.." },
  point: { 4: "...ssss..s", 5: "...JJJJ.s.", 6: "..JJJJJJJ.", 8: "..sJJJJ..." },
  warm: { 7: "..JJJJJJss", 8: "...JJJJ..." },
};
// the child seated on the grass, knees up
const KD_SIT = ["..........", "..........", "..........", ...KD_TOP.slice(0, 9), "...TTTTT..", "..kkk.kk.."];
const W4 = ["a", "pass", "b", "pass2"];
// a sheet: walk 0-3, jump 4, slip 5, stand 6, then the extra frames ([arms, legs] or a whole frame)
function sheet(top, legs, arms, extra) {
  const up = (a) => (a ? fr(top, a) : top);
  return [
    ...W4.map((k, i) => [...up(i % 2 ? arms.swing : null), ...legs[k]]),
    [...up(arms.up), ...legs.jump], [...up(arms.out), ...legs.slip], [...top, ...legs.stand],
    ...extra.map(([a, l]) => (Array.isArray(a) ? a : [...up(arms[a]), ...legs[l || "stand"]])),
  ];
}
// a folded lawn chair carried under the arm, behind the body
const FOLDED = (f) => dots(f, [6, 7, 8, 9, 10, 11, 12, 13, 14, 15].flatMap((y) => [[0, y, "N"], [1, y, "M"]]).concat([[0, 6, "M"], [0, 15, "M"]]));
// adult: 7-8 a log on the shoulder (a laden walk), 9 reach, 10 kneel, 11 sit,
// 12 look up, 13 a palm out, 14 hands warmed, 15-16 the folded chair under the arm
const ADULT = sheet(AD_TOP, AD_LEGS, AD_ARMS, [["carry", "a"], ["carry", "b"], ["reach"], [AD_KNEEL], [AD_SIT], ["look"], ["palm"], ["warm"], ["chair", "a"], ["chair", "b"]])
  .map((f, i) => (i === 15 || i === 16 ? FOLDED(f) : f));
// child: 7-8 a short log in both arms, 9 point, 10 cheer, 11 sit on the grass, 12 hands warmed
const CHILD = sheet(KD_TOP, KD_LEGS, KD_ARMS, [["carry", "a"], ["carry", "b"], ["point"], ["up"], [KD_SIT], ["warm"]]);
const AF = { stand: 6, carry: 7, reach: 9, kneel: 10, sit: 11, look: 12, palm: 13, warm: 14, chair: 15 };
const KF = { stand: 6, carry: 7, point: 9, cheer: 10, sit: 11, warm: 12 };
const PEOPLE = {
  adultA: [ADULT, { J: "1", C: "5" }], adultB: [ADULT, { J: "2", C: "6" }],
  visitor: [ADULT, { J: "3", C: "7" }], passer: [ADULT, { J: "8", C: "5" }], child: [CHILD, { J: "4", C: "8" }],
};
const peopleFrames = (who) => tint(PEOPLE[who][0], PEOPLE[who][1], true);

// A cone of logs round its centre pole, w × h: built up (0-2: the pole and a
// ring of base logs, half way, three quarters), finished (3: 2 px of pole
// over the tip), snowy (4: snow on its upper left side), catching (5: a low
// flame at the foot), burning (6-8: the cone dark with low flames up its
// sides and over the tip, the frames differing by two pixels at the tip),
// low (9: seams of ember, no flame).
const TIP = 2;
function cone(W, H, state, v = 0) {
  const g = grid(W, H), [P] = pen(g), cx = (W - 1) / 2, span = H - TIP;
  const cut = { build0: 0.28, build1: 0.5, build2: 0.75 }[state], top = cut ? H - Math.round(span * cut) : TIP;
  const dark = state === "flames" || state === "low", edges = [];
  for (let y = 0; y < top; y++) P(cx, y, "a");
  for (let y = top; y < H; y++) {
    const hw = Math.round(((y - TIP + 1) / span) * cx);
    edges.push([y, cx - hw, cx + hw]);
    for (let x = cx - hw; x <= cx + hw; x++) {
      const seam = (y - TIP) % 3 === 2 || y === H - 1, edge = x === cx - hw || x === cx + hw;
      let ch = seam ? "a" : edge && y % 2 ? "l" : "b";
      if (dark) ch = ch === "a" ? "k" : "a";
      if (state === "low" && seam && !edge && (x + y) % 2 === 0 && y < H - 1) ch = "E";
      P(x, y, ch);
    }
  }
  if (state === "snowy") {
    P(cx, 0, "n");
    for (const [y, x0] of edges) if (y <= TIP + Math.round(span * 0.6)) P(x0, y, "n");
    P(cx, TIP, "n");
  }
  if (state === "catch") [[cx - 2, H - 2, "E"], [cx, H - 2, "F"], [cx + 2, H - 2, "E"], [cx - 1, H - 3, "E"], [cx + 1, H - 3, "E"], [cx, H - 4, "E"]].forEach((p) => P(...p));
  if (state === "flames") {
    // flames up both sides (two pixels deep on alternate rows) and embers
    // glowing in the seams between the logs
    for (const [y, x0, x1] of edges) {
      P(x0, y, y % 4 === 0 ? "F" : "E"); P(x1, y, y % 4 === 2 ? "F" : "E");
      if (y % 2 && x1 - x0 > 3) { P(x0 + 1, y, "E"); P(x1 - 1, y, "E"); }
      if ((y - TIP) % 3 === 2) for (let x = x0 + 2; x <= x1 - 2; x++) if ((x + y) % 3 === 0) P(x, y, "E");
    }
    P(cx - 1, 1, "E"); P(cx, 1, "F"); P(cx + 1, 1, "E");
    P(cx + [0, -1, 1][v], 0, "E");
  }
  return out(g);
}
const CONE_STATES = ["build0", "build1", "build2", "laid", "snowy", "catch"];
const cones = (W, H) => [...CONE_STATES.map((s) => cone(W, H, s)), ...[0, 1, 2].map((v) => cone(W, H, "flames", v)), cone(W, H, "low")];
const STACK = cones(15, 32), STACK_SMALL = cones(11, 22);
const STACK_STATES = { build0: 0, build1: 1, build2: 2, laid: 3, snowy: 4, catch: 5, flames: [6, 3], low: 9 };
// a log, lying (the adult's) and short (the child's)
const LOG = [["bbbbbbl", "babbbbl", "aaaaaal"], ["...bbbl", "...abbl", "...aaal"]];
// a lawn chair, side on, facing right: 0 open, 1 folded and lying, 2 open with snow on the seat
const CHAIR0 = [".M......", ".MN.....", ".MN.....", ".MN.....", ".MNNNNNM", "..M...M.", "...M.M..", "...M.M..", "..M...M."];
const CHAIR = [CHAIR0, ["........", "........", "........", "........", "........", "........", "........", "MNNNNNNM", "MMMMMMMM"], fr(CHAIR0, { 0: ".n......", 3: ".MNnnnnn" })];
// the levee's grass along a card top (a tile): tufts; wet, darker
const GRASS = [["..G...G.", ".GDG.GDG", "GGGGGGGG", "DDDDDDDD"], ["..D...D.", ".DVD.DVD", "DDDDDDDD", "VVVVVVVV"]];
const SPARK = [["EE", "EE"]];

const A = (frames, o) => ({ frames, pal: BL_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, A(peopleFrames(who))], [`${who}Snow`, A(snowTop(peopleFrames(who), { rel: true }), { ring: false })]])),
  stack: A(STACK), stackSmall: A(STACK_SMALL), log: A(LOG), chair: A(CHAIR),
  grass: A(GRASS, { ring: false }), spark: A(SPARK, { ring: false, scale: 1 }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The scene of each time of day (cell: the small hours, dawn, morning,
// afternoon, dusk, the evening), before the weather and the diary have
// their say; by day an opener plays first until its work is done (the
// stacks topped off, the chairs set out), then the scene.
const SCENE_OF = { lead: ["dark", "ready", "ready", "ready", "ready", "ready"], day: ["dark", "ready", "ready", "ready", "gather", "burning"] };
const COLD = ["freezing", "cold", "cool"];
const DRY = ["clear", "partly", "cloudy"];
// st: the diary's marks (done: levee cones topped off, topped, chairs: how
// many stand, lit); room: how many chairs the watching place holds.
function plan(ctx, st = {}, room = 3) {
  st = st || {};
  const c = cell(ctx), lead = ctx.part === "lead", f = ctx.family, wet = (ctx.wet || 0) > 0;
  const heavy = ctx.condition === "pouring" || WILD(f), rain = f === "rain" || f === "storm";
  const after = wet && DRY.includes(f), lit = !lead && !!st.lit;
  let scene = SCENE_OF[lead ? "lead" : "day"][c], opener = null, fire = "no";
  if (lead) {
    if (c >= 1 && c <= 3 && !st.topped) opener = "stack";
  } else {
    if (c >= 1 && c <= 3 && (st.chairs || 0) < room) opener = "chairs";
    if (c === 5) {
      fire = lit ? "yes" : heavy ? "held-rain" : "yes";
      if (fire !== "yes") scene = "held";
      else if (!lit) opener = "lighting";
    }
  }
  const burn = rain || heavy ? "low" : "flames";
  return {
    scene, ...(opener ? { opener } : {}), fire, lit, burn,
    base: f === "snow" ? "snowy" : "laid",
    pre: lead && c <= 3, rush: lead && c === 3, done: st.done || 0, topped: !!st.topped,
    chairs: lead || c === 0 ? 0 : c >= 4 ? room : Math.min(st.chairs || 0, room),
    glow: f === "fog" ? 1.3 : burn === "low" ? 0.8 : 1,
    slowCatch: after, heavy, snow: f === "snow", wetGrass: rain || wet,
    warm: COLD.includes(ctx.band), freezing: ctx.band === "freezing",
  };
}
// The state a cone shows as a sequence starts: k its place in the row on the
// levee card (levee), else a cone on another card.
function stackState(P, k, levee) {
  if (P.lit) return P.burn;
  if (P.pre) return (levee ? k < P.done : P.topped) ? P.base : "build2";
  return P.base;
}
// the sequence a plan plays
const sequenceOf = (P) => P.opener || P.scene;
// the cones on a card w px wide: their places along it
const rowOf = (w, phone) => (w >= 480 && !phone ? [0.42, 0.66, 0.9] : w >= 300 ? [0.6, 0.86] : [0.75]);
// the chairs the watching place holds
const roomOf = (w, phone) => (phone ? 1 : w >= 480 ? 3 : w >= 300 ? 2 : 1);
// the glow of a cone: tall 76 px, small 52, times the weather's factor, 96 at most
const glowOf = (small, k) => Math.min(96, Math.round((small ? 52 : 76) * k));
// the beat of a burning sequence, in turn: the child's look, the passers-by, the adult's look along the row
const BEATS = ["child", "passers", "row"];
const beatOf = (n, passers) => { const b = BEATS[n % 3]; return b === "passers" && !passers ? "row" : b; };

// ---- the stage: the levee card, its cones and chairs, the other cones and the grass
// chairs 22 px apart; a seated figure sits SEAT px right of its chair's middle, its back against the chair's back
const CH_DX = 22, CH_X0 = 4, SEAT = 6;
const big = (c) => (c.room != null ? c.room : c.top - KEEP.y) >= 92;
// the widest card, those with a blank spot for the levee's row above them first
const widest = (cards, spot) => blankFirst(cards.slice().sort((a, b) => b.width - a.width), spot)[0] || null;
// Pick the cards once a window (run.bl): the levee (a platform, else a
// stand-in for decorations only) and up to two more for single cones.
function pickStage(run) {
  const B = run.bl;
  if (B.picked) return B;
  B.picked = true;
  const phone = innerWidth < 600, own = ownCard(run), pass = DECOR.forPass(run.owner), decor = DECOR.forDecor(run.owner);
  let card = pickCard(pass, 260, { own, room: 92, tall: 64 }) || widest(pass, { w: 260, up: 92 });
  B.walk = !!card;
  if (!card) card = pickCard(decor, 120, { own }) || widest(decor, { w: 120, up: 64 });
  if (!card) return B;
  B.el = card.el;
  B.phone = phone;
  B.room = roomOf(card.width, phone);
  B.places = rowOf(card.width, phone).map((at) => ({ el: card.el, at, small: phone || !big(card) }));
  if (!phone && B.walk) {
    const chosen = new Set();
    for (const c of keepChoice(decor.filter((k) => k.el !== card.el && k.el !== own), chosen, 2, (k) => k.width >= 120)) B.places.push({ el: c.el, at: 0.5, small: !big(c) });
  }
  // the passers-by walk a card with no cone on it, never past or onto a fire
  B.others = pass.filter((c) => c.el !== card.el && c.width >= 160 && !B.places.some((p) => p.el === c.el));
  return B;
}
// The decorations for the window, made once and brought to the plan's state
// every sequence: a cone already standing cross-fades to its state.
function dressStage(run, S, P) {
  const B = run.bl, cards = DECOR.forDecor(run.owner);
  if (!B.el) return;
  const levee = cards.find((c) => c.el === B.el);
  if (!propLive(B.grass) && !P.snow && levee) {
    const els = new Set(B.places.map((p) => p.el));
    B.grass = edgeStrip(run, "levee", { h: 4, sink: 1, max: 3, data: { wet: P.wetGrass }, sprite: () => S.grass, frames: (box) => (box.data.wet ? 1 : 0), pick: (cs) => cs.filter((c) => els.has(c.el)), keep: () => run.ctx().family !== "snow" });
  }
  setDecor(B.grass, "wet", P.wetGrass);
  if (!propLive(B.chairs) && levee && !P.pre && run.ctx().part === "day") {
    B.chairs = run.decorate({
      id: "chairs", zone: "top-left", w: (B.room - 1) * CH_DX + S.chair.w + CH_X0 * 2, h: S.chair.h, inset: 8, sink: 2, slide: false,
      data: { n: P.chairs, snow: P.snow, fresh: -1 }, pick: onCardEl(B.el),
      draw: (box) => {
        const D = box.data;
        let h = "";
        for (let i = 0; i < D.n; i++) h += frameHtml(S.chair, i === D.fresh ? 1 : D.snow ? 2 : 0, CH_X0 + i * CH_DX, box.h - S.chair.h, { attrs: `data-chair="${i}"` });
        box.el.innerHTML = h;
      },
      grow: fadeIn, leave: fadeOut,
    });
  }
  if (propLive(B.chairs)) { setDecor(B.chairs, "snow", P.snow); if (B.chairs.data.n < P.chairs) setDecor(B.chairs, "n", P.chairs); }
  if (!B.stacks) {
    let k = 0;
    B.stacks = [];
    B.places.forEach((p, i) => {
      const card = cards.find((c) => c.el === p.el);
      if (!card) return;
      const lev = p.el === B.el, sp = p.small ? S.stackSmall : S.stack, kk = lev ? k++ : -1;
      const s = { el: p.el, levee: lev, k: kk, sp, small: p.small };
      s.d = emberFire(run, card, {
        id: `stack${i}`, sprite: sp, frames: STACK_STATES, lit: p.small ? STACK_SMALL : STACK, state: stackState(P, kk, lev), at: p.at,
        step: 1100, glow: glowOf(p.small, P.glow), glowMax: glowOf(p.small, 1.3), glowAt: [sp.w / 2, sp.h * 0.5], smokeAt: [sp.w / 2, 5],
        h: sp.h + (p.small ? 16 : 24), sink: 3,
        // the fire's glow held still: no pulse, a fixed opacity
        drawn: (box) => { const g = box.el.querySelector(".ember-g .glow"); if (g) { g.style.animation = "none"; g.style.opacity = "0.85"; } },
        grow: (box) => fadeIn(box, 1500), leave: fadeOut,
      });
      B.stacks.push(s);
    });
  }
  thinRow(B);
  for (const s of B.stacks) {
    if (!propLive(s.d)) continue;
    setDecor(s.d, "glow", glowOf(s.small, P.glow));
    emberSet(run, s.d, stackState(P, s.k, s.levee), 2000);
  }
}
// Cones on one card keep off the text of the card above, so on a crowded
// dashboard two of them can end up on top of each other: such a cone goes
// (the row is shorter there), and the rest are counted again in row order.
function thinRow(B) {
  const lev = B.stacks.filter((s) => s.levee && propLive(s.d)).map((s) => ({ s, b: firstBox(s.d) })).filter((o) => o.b).sort((a, b) => a.b.x - b.b.x);
  let last = null, k = 0;
  for (const o of lev) {
    if (last && o.b.x < last.b.x + last.b.w - 8) { DECOR.retire(o.s.d); o.s.gone = true; continue; }
    o.s.k = k++;
    last = o;
  }
  B.stacks = B.stacks.filter((s) => !s.gone);
}
// Where the cones on the levee card are now, in row order (viewport px):
// centre, foot, sprite top, half width. Read from their boxes.
function leveeStacks(X) {
  return (X.B.stacks || []).filter((s) => s.levee).map((s) => {
    const b = propLive(s.d) && firstBox(s.d);
    return b && { s, cx: b.x + b.w / 2, foot: b.y + b.h, top: b.y + b.h - s.sp.h, half: s.sp.w / 2 };
  }).filter(Boolean).sort((a, b) => a.cx - b.cx);
}
// The chairs' places on the levee (viewport x of chair i's middle), and the
// end of the watching place; without chairs, places along the leg's start.
function seats(X) {
  const b = propLive(X.B.chairs) && firstBox(X.B.chairs), w = X.S.chair.w;
  const x0 = b ? b.x + CH_X0 : X.L.x0 - 6;
  return { x: (i) => x0 + i * CH_DX + w / 2, end: x0 + (X.B.room - 1) * CH_DX + w, n: b ? X.B.room : 0 };
}
// A cone to a state, then (when given) on to another: the fades queue.
const fireTo = (X, s, state, ms) => emberSet(X.run, s.d, state, ms);
// The cones on the other cards follow by themselves, 1.5 s apart.
function othersFollow(X, states) {
  (X.B.stacks || []).filter((s) => !s.levee).forEach((s, i) => X.run.later(1500 * (i + 1), () => { for (const [st, ms] of states) fireTo(X, s, st, ms); }));
}

// ---- the people
// the actors' names (data-sf-actor)
const WHO = { adult: { name: "adult" }, parent: { name: "parent" }, child: { name: "child" }, visitor: { name: "visitor" } };
const FIT = { adult: { umbrella: [6, -12], mouth: [4, 10], glow: 90 }, kid: { umbrella: [4, -12], mouth: [3, 8], glow: 70 } };
function person(X, kind, name, o = {}) {
  const { C, S, run, look } = X, k = X.P.heavy ? LOOKS.HURRY : 1, fit = kind === "child" ? FIT.kid : FIT.adult;
  return C.actor(S[kind], WHO[name].name, {
    speed: (o.speed || 56) * k, cycle: 480 / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: fit.umbrella, strips: { snow: S[`${kind}Snow`] }, glow: fit.glow, mouth: fit.mouth }),
  });
}
const hold = (X, a, f, ms, d = a.d) => $(X.C.hold([[a, f, d]], ms, 360));
// art px (x, y) of a frame → px in the actor's box (scale 2, the outline)
const px = (x, y) => [(x + 1) * 2 + 1, (y + 1) * 2 + 1];
// A walk to x on the leg; on ice the one slip of the sequence on the first
// long walk with empty hands (a log or a chair is never dropped).
async function walkTo(X, a, x, L = X.L) {
  const { C, run } = X;
  if (X.slip && a.carry == null && Math.abs(x - a.x) > 60) {
    X.slip = false;
    const s = Math.sign(x - a.x), x0 = onLeg(L, a.x + s * 20);
    await $(C.walk(a, L, x0));
    C.pose(a, 5, s);
    a.x = onLeg(L, x0 + s * 28);
    puff(run, x0, L.y - 1, { n: 5, spread: 10, colour: "#eef3fb", dx: -s * 8, ms: 600 });
    await $(C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 650, "cubic-bezier(.2,.7,.3,1)"));
    await $(C.wait(300));
  }
  return $(C.walk(a, L, onLeg(L, x)));
}
// drop in at x, then walk to `to`
async function comeIn(X, a, x, to, d = 1) {
  await $(X.C.drop(a, X.L, onLeg(X.L, x), d));
  if (to != null) await walkTo(X, a, to);
  return true;
}
// sit: on chair i (a figure sits a little ahead of the chair's back), or the child on the grass at x
function sit(X, a, x, f) {
  X.C.place(a, x, a.y, 1);
  X.C.pose(a, f, 1);
}
// leave the levee to the left (the way home), at a walk
async function goHome(X, a) {
  await walkTo(X, a, X.L.x0);
  return $(X.C.exit(a, -1));
}
// The family drops in and sits facing the row: adult B on the first chair,
// adult A on the second (or standing beside), the child on the grass.
async function seated(X, who) {
  const { C } = X, q = seats(X), out = {}, g = leveeStacks(X)[0];
  // the child stays well back from the fires: 30 px at least from the nearest cone
  const kidX = g ? Math.min(q.end + 18, g.cx - g.half - 44) : q.end + 18;
  if (who.includes("adultB")) {
    const a = out.adultB = person(X, "adultB", "parent");
    await $(C.drop(a, X.L, onLeg(X.L, q.x(0) + SEAT), 1));
    sit(X, a, q.x(0) + SEAT, q.n ? AF.sit : AF.stand);
  }
  if (who.includes("adultA")) {
    const a = out.adultA = person(X, "adultA", "adult");
    const two = q.n >= 2;
    await $(C.drop(a, X.L, onLeg(X.L, two ? q.x(1) + SEAT : kidX + 24), 1));
    sit(X, a, a.x, two ? AF.sit : AF.stand);
  }
  if (who.includes("child")) {
    const k = out.child = person(X, "child", "child", { speed: 60 });
    await $(C.drop(k, X.L, onLeg(X.L, kidX), 1));
    sit(X, k, k.x, KF.sit);
  }
  return out;
}
// everyone still on the levee goes home
const allHome = (X, list) => Promise.all(list.filter(Boolean).map((a) => safe(goHome(X, a))));

// ---- the scenes (each inside one castPass on the levee card's leg)
const SCENES = {
  // the small hours: one adult walks the dark row, stops under the first cone and looks up
  async dark(X) {
    const a = person(X, "adultA", "adult", { speed: 46 }), g = leveeStacks(X)[0];
    await comeIn(X, a, X.L.x0);
    if (g) { await walkTo(X, a, g.cx - g.half - 14); await hold(X, a, AF.look, 2000, 1); }
    await walkTo(X, a, X.L.x1);
    return $(X.C.exit(a, 1));
  },
  // the 23rd by day: the last logs carried up and tossed onto a cone, the child handing the next;
  // one cone a sequence, every unfinished one in the afternoon
  async stack(X) {
    const { C, L, P, S, D } = X, row = leveeStacks(X), todo = row.filter((g) => g.s.k >= (D.st.done || 0));
    const a = person(X, "adultA", "adult", { speed: 50 }), kid = person(X, "child", "child", { speed: 54 });
    a.carry = AF.carry;
    kid.carry = KF.carry;
    await comeIn(X, a, L.x0);
    const kidIn = safe(async () => { await $(C.wait(600)); return $(C.drop(kid, L, L.x0, 1)); });
    for (const g of P.rush ? todo : todo.slice(0, 1)) {
      const at = onLeg(L, g.cx - g.half - 10);
      await walkTo(X, a, at);
      const kidUp = safe(async () => { await kidIn; return walkTo(X, kid, at - 26); });
      await hold(X, a, AF.reach, 400, 1);
      await $(C.toss(S.log, 0, onActor(a, px(10, 3)), { x: g.cx, y: g.top + 22 }, 18, 650));
      if (!P.rush) {
        a.carry = null;
        await kidUp;
        await hold(X, kid, KF.point, 300, 1);
        await $(C.toss(S.log, 1, onActor(kid, px(7, 6)), onActor(a, px(10, 8)), 10, 420));
        await hold(X, a, AF.reach, 400, 1);
        await $(C.toss(S.log, 1, onActor(a, px(10, 3)), { x: g.cx, y: g.top + 26 }, 16, 600));
        kid.carry = null;
      }
      fireTo(X, g.s, P.base, 1500);
      diaryMark(D, "done", g.s.k + 1);
      if (g.s.k + 1 >= row.length) { diaryMark(D, "topped"); othersFollow(X, [[P.base, 1500]]); }
      await hold(X, a, AF.stand, P.rush ? 500 : 900, 1);
      await kidUp;
    }
    a.carry = null;
    await kidIn;
    return Promise.all([safe(async () => { await walkTo(X, a, L.x1); return $(C.exit(a, 1)); }), safe(async () => { await walkTo(X, kid, L.x1); return $(C.exit(kid, 1)); })]);
  },
  // a walk along the finished row: the child stands by a cone, the adult looks up, the child points
  async ready(X) {
    const { C, L } = X, row = leveeStacks(X), g = row[Math.min(1, row.length - 1)];
    const a = person(X, "adultA", "adult", { speed: 48 }), kid = person(X, "child", "child", { speed: 52 });
    await comeIn(X, kid, L.x0);
    await safe(comeIn(X, a, L.x0));
    if (g) {
      const kx = g.cx - g.half - 8;
      await Promise.all([walkTo(X, kid, kx), safe(async () => { await $(C.wait(500)); return walkTo(X, a, kx - 34); })]);
      await hold(X, a, AF.look, 1600, 1);
      await $(C.hold([[kid, KF.point, 1], [a, AF.look, 1]], 1500, 400));
      await hold(X, a, AF.stand, 400, 1);
    }
    return Promise.all([safe(async () => { await walkTo(X, kid, L.x1); return $(C.exit(kid, 1)); }), safe(async () => { await $(C.wait(400)); await walkTo(X, a, L.x1); return $(C.exit(a, 1)); })]);
  },
  // the 24th by day: a folded chair carried in, opened at the watching place and tried; the child
  // runs to the nearest cone, points at its top and runs back
  async chairs(X) {
    const { C, L, D, B, run } = X, i = Math.min(D.st.chairs || 0, B.room - 1), q = seats(X), g = leveeStacks(X)[0];
    const a = person(X, "adultB", "parent", { speed: 52 }), kid = person(X, "child", "child", { speed: 84 });
    a.carry = AF.chair;
    await comeIn(X, a, q.end + 40, q.x(i) + 26);
    a.carry = null;
    await hold(X, a, AF.stand, 400, -1);
    if (propLive(B.chairs)) {
      const d = B.chairs;
      d.data.fresh = i;
      setDecor(d, "n", Math.max(d.data.n, i + 1));
      DECOR.redraw(d);
      run.later(700, () => setDecor(d, "fresh", -1));
    }
    diaryMark(D, "chairs", i + 1);
    await hold(X, a, AF.stand, 800, -1);
    sit(X, a, q.x(i) + SEAT, AF.sit);
    const runner = safe(async () => {
      await comeIn(X, kid, q.end + 20);
      if (g) { await walkTo(X, kid, g.cx - g.half - 6); await hold(X, kid, KF.point, 1200, 1); }
      await walkTo(X, kid, q.end + 24);
      return hold(X, kid, KF.stand, 400, -1);
    });
    await hold(X, a, AF.sit, 2000, 1);
    await hold(X, a, AF.stand, 500, 1);
    await runner;
    return allHome(X, [a, kid]);
  },
  // the 24th at dusk: the family comes and sits down facing the row; one adult reads the sky
  async gather(X) {
    const { C, ctx } = X, q = seats(X);
    const b = person(X, "adultB", "parent", { speed: 50 }), a = person(X, "adultA", "adult", { speed: 50 }), kid = person(X, "child", "child", { speed: 54 });
    const go = async (p, i, x, f) => { await $(C.wait(i * 700)); await comeIn(X, p, q.end + 50 + i * 10, x); sit(X, p, x, f); return true; };
    await Promise.all([
      safe(go(b, 0, q.x(0) + SEAT, q.n ? AF.sit : AF.stand)),
      safe(go(a, 1, q.n >= 2 ? q.x(1) + SEAT : q.end + 42, q.n >= 2 ? AF.sit : AF.stand)),
      safe(go(kid, 2, q.end + 18, KF.sit)),
    ]);
    await $(C.wait(1600));
    const look = skyLook(ctx, { warm: true });
    await hold(X, b, AF.stand, 400, 1);
    if (look === "palm") await hold(X, b, AF.palm, 1600, 1);
    else if (look === "warm") await hold(X, b, AF.warm, 1600, 1);
    else { await hold(X, b, AF.look, 900, 1); nod(X.run, b); await $(C.wait(500)); }
    sit(X, b, b.x, q.n ? AF.sit : AF.stand);
    await $(C.wait(4000));
    return allHome(X, [kid, a, b]);
  },
  // the 24th's evening: an adult walks past the unlit row to the far cone, kneels at its foot and
  // it catches; it burns as the adult walks back to the next; the others follow; the child cheers once
  async lighting(X) {
    const { C, P, D } = X, row = leveeStacks(X), q = seats(X);
    const fam = await seated(X, ["adultB", "child"]);
    const a = person(X, "adultA", "adult", { speed: 48 });
    await comeIn(X, a, q.end + 30);
    // from the far end back towards the chairs: the lighter kneels on the
    // chairs' side of each cone and never crosses a lit one
    for (const g of [...row].reverse()) {
      await walkTo(X, a, g.cx - g.half - 8);
      await hold(X, a, AF.kneel, 1200, 1);
      fireTo(X, g.s, "catch", P.slowCatch ? 5000 : 2500);
      if (!D.st.lit) { diaryMark(D, "lit"); othersFollow(X, [["catch", 2500], [P.burn, 4000]]); }
      if (P.slowCatch) { await $(C.wait(1400)); emberSmoke(X.run, g.s.d, { n: 3, spread: 10 }); }
      await hold(X, a, AF.stand, 600, 1);
      fireTo(X, g.s, P.burn, 4000);
    }
    await walkTo(X, a, q.end + 34);
    await hold(X, a, AF.stand, 600, 1);
    if (fam.child) { await hold(X, fam.child, KF.cheer, 900, 1); sit(X, fam.child, fam.child.x, KF.sit); }
    await hold(X, a, AF.look, 2600, 1);
    return allHome(X, [fam.child, a, fam.adultB]);
  },
  // the fires burn; the family sits and watches; one beat in turn
  async burning(X) {
    const { C, P, B, S, run } = X, row = leveeStacks(X), fam = await seated(X, ["adultB", "adultA", "child"]);
    const beat = beatOf(B.beat++, !!X.L2 && !B.phone);
    await $(C.wait(1200));
    const end = (p, f) => (P.freezing ? hold(X, p, f, 1200, 1) : true);
    if (beat === "child" && fam.child && row.length) {
      const k = fam.child, g = row[0], home = k.x, stop = g.cx - g.half - 30 - k.w / 2;
      await walkTo(X, k, Math.max(home, stop));
      await hold(X, k, P.warm ? KF.warm : KF.stand, 2200, 1);
      await end(k, KF.warm);
      await walkTo(X, k, home);
      sit(X, k, home, KF.sit);
    } else if (beat === "passers") {
      const L2 = X.L2, v = person(X, "visitor", "visitor", { speed: 40 }), w = person(X, "passer", "visitor", { speed: 40 });
      const mid = (L2.x0 + L2.x1) / 2;
      await Promise.all([
        safe(async () => { await $(C.drop(v, L2, L2.x0, 1)); await walkTo(X, v, mid, L2); await hold(X, v, AF.look, 1800, 1); await end(v, AF.warm); await walkTo(X, v, L2.x1, L2); return $(C.exit(v, 1)); }),
        safe(async () => { await $(C.wait(900)); await $(C.drop(w, L2, L2.x0, 1)); await walkTo(X, w, mid - 26, L2); await hold(X, w, AF.stand, 1400, 1); await walkTo(X, w, L2.x1, L2); return $(C.exit(w, 1)); }),
      ]);
    } else {
      const p = fam.adultA;
      await hold(X, p, AF.stand, 500, 1);
      const lean = EMBER_LEAN[windOf(X.ctx)];
      row.forEach((g, i) => run.later(i * 700, () => { if (propLive(g.s.d)) rise(run, g.s.d.g, S.spark, g.cx, g.top + 4, { up: 30, ms: 2600, op: 0.7, dx: lean + 4, clear: true }); }));
      await hold(X, p, AF.look, 2600, 1);
      await end(p, AF.warm);
      sit(X, p, p.x, seats(X).n >= 2 ? AF.sit : AF.stand);
    }
    await $(C.wait(3000));
    return allHome(X, [fam.child, fam.adultA, fam.adultB]);
  },
  // the lighting held in heavy rain, a storm or wild weather: an adult and the child come under
  // umbrellas, a palm out, a look up, and hurry home
  async held(X) {
    const { C } = X, g = leveeStacks(X)[0], q = seats(X);
    const a = person(X, "adultA", "adult", { speed: 50 }), kid = person(X, "child", "child", { speed: 54 });
    await comeIn(X, a, q.end + 20);
    const kidIn = safe(async () => { await $(C.wait(500)); return comeIn(X, kid, q.end + 10); });
    if (g) await walkTo(X, a, g.cx - g.half - 12);
    await hold(X, a, AF.palm, 1400, 1);
    await hold(X, a, AF.look, 1200, 1);
    await kidIn;
    a.speed *= 1.3;
    kid.speed *= 1.3;
    return allHome(X, [kid, a]);
  },
};

// No card to walk on: an adult along the bottom of the screen (a log on the
// shoulder on the 23rd by day, a folded chair on the 24th, the child beside
// in the evening); the story on the cones goes on by itself, on the same timings.
function stroll(run, X0, scene) {
  return castPass(run, { side: 1, legs: null }, async (C) => {
    const X = { ...X0, C, L: null }, a = person(X, "adultA", "adult", { speed: 44 }), night = evening(X.ctx) && X.ctx.phase === "night";
    if (scene === "stack") a.carry = AF.carry;
    if (scene === "chairs") a.carry = AF.chair;
    const kid = night ? person(X, "child", "child", { speed: 44 }) : null;
    selfStory(X, scene);
    await Promise.all([C.stroll(a, 1, 12000), kid && C.wait(900).then((go) => go && C.stroll(kid, 1, 11500))]);
  });
}
function selfStory(X, scene) {
  const { run, D, P, B } = X, all = B.stacks || [];
  if (scene === "stack") {
    const lev = all.filter((s) => s.levee), todo = lev.filter((s) => s.k >= (D.st.done || 0));
    (P.rush ? todo : todo.slice(0, 1)).forEach((s, i) => run.later(3000 + i * 1500, () => {
      fireTo(X, s, P.base, 1500);
      diaryMark(D, "done", s.k + 1);
      if (s.k + 1 >= lev.length) { diaryMark(D, "topped"); othersFollow(X, [[P.base, 1500]]); }
    }));
  } else if (scene === "chairs" && propLive(B.chairs)) {
    run.later(3000, () => { const n = Math.min((D.st.chairs || 0) + 1, B.room); setDecor(B.chairs, "n", n); diaryMark(D, "chairs", n); });
  } else if (scene === "lighting") {
    all.forEach((s, i) => run.later(2000 + i * 1500, () => { diaryMark(D, "lit"); fireTo(X, s, "catch", 2500); fireTo(X, s, P.burn, 4000); }));
  }
}

// ---- one sequence
async function show(run, ctx) {
  const S = sprites(), B = run.bl || (run.bl = { beat: 0 }), D = diaryOf(run, "blDate");
  if (!(await run.settle(1500))) return;
  pickStage(run);
  const P = plan(ctx, D.st, B.room || 3), scene = sequenceOf(P), look = LOOKS.of(ctx);
  dressStage(run, S, P);
  const X0 = { run, S, ctx, P, look, D, B, slip: !!look.slip };
  const pass = DECOR.forPass(run.owner), card = B.walk && pass.find((c) => c.el === B.el);
  if (!card) { await stroll(run, X0, scene); return run.sleep(1200); }
  const L = cardLeg(card, 1, 16), other = B.others && pass.find((c) => B.others.some((o) => o.el === c.el));
  const L2 = other && pass.length > 2 ? cardLeg(other, 1, 20) : null;
  await castPass(run, { side: 1, legs: L2 ? [L, L2] : [L], stand: AF.stand }, (C) => SCENES[scene]({ ...X0, C, L, L2 }));
  await run.sleep(1200);
}

defineSeason({
  id: "bonfires-on-the-levee-us",
  name: "Bonfires on the Levee",
  aka: ["Christmas Eve Bonfires"],
  since: "0.3.2",
  cultures: ["usa"],
  region: "Louisiana",
  date: DATE.fixed(12, 24),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="child"]' },
    decor: { name: "the lawn chairs", id: "chairs", min: 1 },
  },
  internals: {
    ART, BL_PAL, sprites, PEOPLE, ADULT, CHILD, STACK, STACK_SMALL, STACK_STATES, LOG, CHAIR, GRASS, AF, KF,
    SCENE_OF, SCENES, BEATS, plan, stackState, sequenceOf, rowOf, roomOf, glowOf, beatOf, peopleFrames, cone,
  },
});
} // end of the show's own code
}

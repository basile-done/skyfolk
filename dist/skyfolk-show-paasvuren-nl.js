// Skyfolk 0.3.1, show file "paasvuren-nl": built from src/seasons/paasvuren-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "paasvuren-nl";
export const helpers = ["diary","doors","embers","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, WILD, blankFirst, bob, breath, cast, castPass, defineSeason, diaryMark, diaryOf, dots, emberFire, emberSet, emberSmoke, evening, fadeFrame, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, groupPass, hl, lampsLit, lazyArt, legDir, line, lineAt, mirror, nod, onActor, onLeg, out, ownCard, pickCard, propDrop, propLive, px, route, routeToCard, setFrame, shadesAt, shadesOn, skyLook, smallHours, snowTop, steadyGlowHtml, stretchLeg, sway, sweat, tint, upperCards, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// paasvuren-nl: Paasvuren, the Easter fires of Overijssel, Gelderland and Drenthe (Good Friday: two young builders fork branches up onto the stack and it grows; Holy Saturday: the stack is finished smooth and round, a string of paper roses is hung in it and two of the committee measure it with a pole; Easter Sunday: the village comes to look, from dusk a lantern is carried to it behind a small band, the stack is lit from the lantern and the village stands round a steady fire that sinks to embers)
//
// One tall stack of branches (the boake) stands on one card for the three
// days and grows with the story. The date keeps what it has seen (each
// growth step, the finish, the roses, the measuring, the lighting, the
// embers), marked the moment it shows, so the next window carries on from
// there and nothing goes back.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   Good Friday: in the small hours a builder comes to look at the stack
//     (stil); from dawn to the evening one builder carries bundles in and
//     the other forks them up onto the crown, two loads a sequence; the
//     stack grows a step with the second load while the phase allows (a
//     second heap from dawn, a third from the afternoon), at a slow walk.
//   Holy Saturday: stil in the small hours; then, in this order, the first
//     beat not yet seen that the phase allows: the last load and the flanks
//     raked smooth and round (afwerken, from dawn), the string of paper
//     roses hung in the stack (rozen, from the morning), the committee's
//     pole and notebook (meten, from the afternoon); then builders and
//     villagers come to look (kijken). Any evening allows all three.
//   Easter Sunday: stil in the small hours; villagers come to look at dawn
//     and in the morning; in the afternoon the village gathers and the band
//     crosses with its instruments, not playing (verzamelen). From dusk: the
//     lantern behind the band, the stack lit from the lantern (stoet); the
//     village in a ring round the fire, the band playing beside it every
//     other sequence; the third such sequence the fire slumps to embers
//     (branden); then two stay by the embers and poke them once (nagloed).
// The fire is one ember fire (helper family embers): steady, its states
// change by slow cross-fades and its glow stays inside its box. A day with
// no dusk or night never lights it: the stack then stands finished.
// Weather: LOOKS on the people (umbrellas for free hands, snow on heads,
// glow, breath, sweat, a hurry, one slip on ice a pass); rain and wet cards
// take two tries at the lighting, rain and storms only smoulder; wind leans
// the smoke and the ring stands upwind; the heat keeps the ring back and the
// fire smaller; palms go out to the fire in the cold once it burns.

// ---- art
const PV_PAL = {
  ...PAL, ...EMBER,
  c: "#4a3a26", t: "#6e5636", q: "#8a7048", p: "#2f5a3a", m: "#4f7f4a", C: "#2a1c14", z: "#3d5a80", x: "#5b6b3a", j: "#c7ccd4", i: "#27344f", Z: "#d8a93a", D: "#a87a1e", h: "#a8506a",
}; // c t q branches (dark to light), p m conifer, C char, z x overalls, j grey, i navy, Z D brass, h plum

// The adult, 12 × 16, facing right: H hair, J top, L trousers, B boots.
// Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7 (the front arm out),
// up 8 (both arms raised), carry 9 (arms forward and low) and 10 (the same
// in mid-stride: 9 and 10 in turn are the laden walk, a.carry).
const A_TOP = ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss....", "...JJJJJJ...", "..JJJJJJJJ..", "..JJJJJJJs..", "..sJJJJJJ...", "...JJJJJJ...", "...JJJJJJ...", "...LLLLLL..."];
const A_STAND = ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."];
const A_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
];
const A_ARMS = [{}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." }, {}, { 7: "..JJJJJJJJ..", 8: ".sJJJJJJ...." },
  { 5: ".s.JJJJJJ.s.", 6: "..JJJJJJJJ.." }, { 7: "sJJJJJJJJJJs", 8: "...JJJJJJ..." }, {}, { 6: "..JJJJJJJJss", 7: "..JJJJJJJ..." },
  { 1: ".s.HHHHHH.s.", 2: ".J.Hsssss.J.", 3: ".J.Hsssks.J.", 4: "..J.ssss.J..", 6: "...JJJJJJ...", 7: "...JJJJJJ...", 8: "...JJJJJJ..." },
  { 7: "...JJJJJJJ..", 8: "..sJJJJJJJJs" }];
A_ARMS.push(A_ARMS[9]);
const ADULT = A_ARMS.map((a, i) => [...fr(A_TOP, a), ...(i === 10 ? A_LEGS[0] : A_LEGS[i] || A_STAND)]);
// The same with hair to the shoulders.
const LONG = ADULT.map((f) => f.map((r, y) => (y === 4 || y === 5 ? r.slice(0, 3) + "H" + r.slice(4) : r)));
// The child, 10 × 13, the same frames.
const K_TOP = ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hsssks..", "...ssss...", "..JJJJJJ..", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "...LLLL..."];
const K_STAND = ["..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const K_LEGS = [["..LL..LL..", ".LL....LL.", ".BB....BBB"], ["...LLL....", "...LL.....", "...BBB...."], ["..LL..LL..", "..LL...LL.", "..BB...BBB"], ["....LLL...", "....LL....", "....BBB..."],
  [".LL...LL..", ".BB....BB.", ".........."], ["LL......LL", "LL......LL", "BB......BB"]];
const K_ARMS = [{}, {}, {}, {}, { 5: "s.JJJJJJ.s", 6: ".JJJJJJJJ." }, { 7: "sJJJJJJJJs" }, {}, { 6: "..JJJJJJss", 7: "..JJJJJJ.." },
  { 1: ".sHHHHHHs.", 2: ".JHsssssJ.", 3: ".JHsssksJ.", 4: "..Jssss.J.", 7: "..JJJJJJ..", 8: "...JJJJ..." }, { 7: "..JJJJJJJ.", 8: "..sJJJJJJs" }];
const KIND = K_ARMS.map((a, i) => [...fr(K_TOP, a), ...(K_LEGS[i] || K_STAND)]);
const SLIP = 5, STAND = 6, REACH = 7, UP = 8, CARRY = 9;
// Who wears what: [grid, hair, top, trousers].
const PEOPLE = {
  bouwerA: ["adult", "b", "z", "z"], bouwerB: ["adult", "l", "x", "x"], oudere: ["adult", "j", "a", "k"], vrouw: ["long", "a", "h", "k"],
  meterA: ["adult", "k", "j", "k"], meterB: ["adult", "b", "l", "a"], tuba: ["adult", "a", "i", "k"], trom: ["adult", "k", "i", "k"],
  drager: ["adult", "a", "e", "k"], dorp: ["adult", "b", "u", "k"], kind: ["kind", "a", "y", "u"],
};
const GRIDS = { adult: ADULT, long: LONG, kind: KIND };
const people = (who) => { const [g, H, J, L] = PEOPLE[who]; return tint(GRIDS[g], { H, J, L, B: "k" }); };

// Carried things. The pitchfork, 7 × 14 (1: a branch on its tines); a
// bundle of branches 10 × 5; the measuring pole carried level, 24 × 1, and
// the notebook; the string of paper roses, 18 × 10 (a twine swagged
// aslant, high on the left and low on the right, sagging a little between,
// four round roses hung from it, red and white in turn, their corners
// shaded so they read round, a leaf each; on the stack drawn with no
// outline and aslant, so it reads as a garland and not as a mouth); the tuba, its
// bell above the head; the drum and its stick (1: the stick down); the
// lantern on a short stick.
const VORK0 = [".A.A.A.", ".A.A.A.", ".A.A.A.", ".AAAAA.", ...Array(10).fill("...l...")];
const VORK = [VORK0, dots(VORK0, [[0, 0, "t"], [1, 0, "m"], [2, 1, "t"], [3, 0, "m"], [4, 0, "q"], [5, 1, "m"], [6, 0, "t"], [2, 0, "m"]])];
const BUNDEL = ["t..q..m.t.", "tqqtmmtqqt", "qtmmqtqtmq", "tqqtmmtqqt", ".t..q..m.t"];
const LAT = ["l".repeat(24), "...a....a....a....a....."];
const BOEKJE = ["www", "www", "www"];
const SLINGER = ["l.................", ".ll...............", "...ll.............", "..drdll...........", "..rrr..lll........", ".pdrd.jwj.llll....", "......www.drd.llll", ".....pjwj.rrr.jwj.", ".........pdrd.www.", ".............pjwj."];
const TUBA = ["..ZZZZ..", ".ZDDDDZ.", "..ZDDZ..", "...ZZ...", "...ZZ...", "..ZZZZ..", ".ZZDDZZ.", ".ZZZZZZ.", "..ZZZZ.."];
const TROMMEL = [["........a", ".......a.", "wwwwwwa..", "rrrrrrr..", "rarrrar..", "wwwwwww.."], [".........", ".........", "wwwwwwwaa", "rrrrrrr..", "rarrrar..", "wwwwwww.."]];
const LANTAARN = ["aaaa..", "...k..", "..kkk.", "..kFk.", "..kFk.", "..kkk."];
// Where each sits on an adult (px on its painted grid, before mirroring).
const HOLD = { vork: [12, 2], bundel: [10, 12], lat: [-10, 14], boekje: [18, 14], slinger: [10, 16], tuba: [14, -4], trommel: [10, 16], lantaarn: [18, 14] };
const LANTERN_GLOW = [26, 23];

// The stack (boake), 26 × 32: frames 0–2 rough heaps 18, 24 and 29 rows
// high, twigs sticking out; 3 the finished stack, a smooth round dome whose
// outline is mirror-symmetric; 4–6 the stack dark with flames along its
// flanks and crown (two shapes of one fire in turn: each frame the same
// number of E and of F pixels); 7 the stack smouldering, five embers low
// down; 8 slumped to a low bed of embers.
const BW = 26, BH = 32;
const hsh = (x, y, k = 0) => (((x + 7) * 73856093) ^ ((y + 3) * 19349663) ^ ((k + 1) * 83492791)) >>> 0;
const halfW = (y, top) => 1.5 + 11 * Math.sqrt((y - top) / (BH - 1 - top));
const BRANCH = (x, y, k) => "cctttqmmpC"[hsh(x, y, k) % 10];
// The finished stack: conifer green, lighter on the left, darker on the right, so it reads round.
const SMOOTH = (x, y) => "qmmtmpcpC"[Math.max(0, Math.min(8, Math.round((x - 3) / 2.6 + (hsh(x, y, 4) % 3) - 1)))];
function heap(top, k, rough) {
  const g = grid(BW, BH);
  for (let y = top; y < BH; y++) {
    const hw = halfW(y, top);
    for (let x = 0; x < BW; x++) {
      const jit = rough ? ((hsh(x < 13 ? 0 : 1, y, k) % 3) - 1) * 0.9 : 0;
      if (Math.abs(x - 12.5) < hw + jit) px(g, x, y, rough ? BRANCH(x, y, k) : SMOOTH(x, y));
    }
  }
  if (rough) for (let i = 0; i < 6; i++) {
    const y = top + 2 + Math.round(((BH - top - 6) * i) / 5), s = i % 2 ? 1 : -1, x = Math.round(12.5 + s * halfW(y, top));
    line(g, x, y, x + s * 2, y - 2, "t");
  }
  return g;
}
const STACK_TOPS = [14, 8, 3];
const inside = (x, y) => Math.abs(x - 12.5) < halfW(y, 0);
// The flames: tongues two pixels wide rising from points on the flanks,
// the crown and the foot, leaning outward; their heights take turns between
// frames (the same heights, so the same counts), and a few embers glow
// inside the dark stack.
const TONGUES = [[11, 5, -1], [14, 5, 1], ...[8, 13, 18, 23].flatMap((y) => [[Math.round(12.5 - halfW(y, 0)) + 1, y, -1], [Math.round(12.5 + halfW(y, 0)) - 1, y, 1]]), [5, 30, 0], [9, 31, 0], [16, 31, 0], [20, 30, 0]];
const TONGUE_H = [5, 3, 4, 5, 4, 3, 5, 4, 3, 4, 5, 3, 4, 4];
const EMBERS_IN = [[8, 25], [12, 27], [16, 24], [19, 26], [10, 21], [15, 19], [12, 16], [7, 18], [17, 14], [11, 11], [14, 22], [6, 27]];
function flames(k) {
  const g = grid(BW, BH);
  for (let y = 0; y < BH; y++) for (let x = 0; x < BW; x++) if (inside(x, y)) px(g, x, y, hsh(x, y, 9) % 3 ? "C" : "c");
  for (const [x, y] of EMBERS_IN) px(g, x, y, "E");
  TONGUES.forEach(([x, y, s], i) => {
    const h = TONGUE_H[(i + k) % TONGUE_H.length], o = s || 1;
    for (let j = 0; j < h; j++) {
      const c = x + s * Math.floor(j / 2);
      px(g, c, y - j, j === h - 1 ? "F" : "E");
      if (j < h - 2) px(g, c - o, y - j, j === h - 3 ? "F" : "E");
    }
  });
  return out(g);
}
const BULT = (() => {
  const heaps = STACK_TOPS.map((top, k) => out(heap(top, k, true))), vol = out(heap(0, 3, false));
  const smeul = dots(vol, [[6, 29, "E"], [10, 30, "E"], [13, 28, "E"], [16, 30, "E"], [19, 29, "E"]]);
  const bed = grid(BW, BH);
  for (let y = 18; y < BH; y++) for (let x = 0; x < BW; x++) {
    if (Math.abs(x - 12.5) >= 2.5 + 10 * Math.sqrt((y - 18) / 13)) continue;
    const n = hsh(x, y, 5) % 11;
    px(bed, x, y, n === 0 ? "F" : n < 3 ? "E" : n < 7 ? "C" : n < 9 ? "a" : "A");
  }
  return [...heaps, vol, flames(0), flames(1), flames(2), smeul, out(bed)];
})();
const STATES = { b1: 0, b2: 1, b3: 2, vol: 3, vlam: [4, 3], smeul: 7, gloed: 8 };
// The ladder, 9 × 26, leaning on the left flank (1: its lower part, for the first heap).
const LADDER = (() => {
  const g = grid(9, 26);
  line(g, 5, 0, 0, 25, "b"); line(g, 8, 0, 3, 25, "b");
  for (let y = 2; y < 26; y += 3) { const o = Math.round(((25 - y) * 5) / 25); hl(g, o + 1, o + 2, y, "l"); }
  const tall = out(g);
  return [tall, tall.map((r, y) => (y < 10 ? ".".repeat(9) : r))];
})();
// The measuring pole stood upright against the stack, 2 × 30, its ticks.
const LAT_OP = Array.from({ length: 30 }, (_, y) => (y % 3 ? "ll" : "la"));
// The far stack of the next hamlet, 12 × 14: unlit, and lit.
const VERTE = (() => {
  const f0 = grid(12, 14), f1 = grid(12, 14);
  for (let y = 0; y < 14; y++) for (let x = 0; x < 12; x++) {
    if (Math.abs(x - 5.5) >= 1 + 5 * Math.sqrt(y / 13)) continue;
    px(f0, x, y, "ctqmc"[hsh(x, y, 7) % 5]);
    px(f1, x, y, hsh(x, y, 8) % 3 ? "C" : "c");
  }
  for (const [x, y, ch] of [[5, 0, "F"], [6, 0, "F"], [5, 1, "E"], [6, 1, "E"], [3, 5, "F"], [3, 6, "E"], [8, 5, "F"], [8, 6, "E"], [2, 10, "E"], [9, 10, "E"], [5, 12, "E"]]) px(f1, x, y, ch);
  return [out(f0), out(f1)];
})();

const PV = (frames, o = {}) => ({ frames, pal: PV_PAL, ...o });
const over = (frames) => PV(frames, { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).map((who) => [who, PV(people(who))])),
  ...Object.fromEntries(Object.entries(GRIDS).flatMap(([g, f]) => [[`${g}Snow`, over(snowTop(f, { rel: true }))], [`${g}Shades`, over(shadesOn(f, shadesAt([], true)))]])),
  bult: PV(BULT), bultSnow: over(snowTop(BULT.slice(0, 4), { rel: true, maxRow: BH })), verte: PV(VERTE), ladder: PV(LADDER), latOp: PV([LAT_OP]),
  vork: PV(VORK), bundel: PV([BUNDEL]), lat: PV([LAT]), boekje: PV([BOEKJE]), slinger: PV([SLINGER]), slingerOp: over([SLINGER]), tuba: PV([TUBA]), trommel: PV(TROMMEL), lantaarn: PV([LANTAARN]),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen: built (growth steps on Friday, 1 or 2), vol
// (finished), rozen, gemeten, lit, branden (ring sequences seen), gloed.
// → { day, scene, stack (its state), grow (Friday: the state this
// sequence's second load reaches, or null), ladder, roses, end (the state
// the lighting reaches), glow, scale, back, tries, loads, windy, look (palms
// out to the fire in the cold only once it burns), wild, band (the band
// plays beside the ring), slump }
const BEATS = [["afwerken", "vol"], ["rozen", "rozen"], ["meten", "gemeten"]];
const BACK = { freezing: 0, cold: 4, cool: 8, mild: 8, warm: 14, hot: 20 };
const GLOW_MAX = 110;
const dayOf = (ctx) => (ctx.part === "lead" ? ((ctx.daysToDay || 2) >= 2 ? "fri" : "sat") : "sun");
const glowOf = (ctx) => (ctx.band === "hot" ? 80 : ctx.family === "fog" ? GLOW_MAX : ctx.family === "rain" || WILD(ctx.family) ? 50 : lampsLit(ctx) ? 96 : 70);
const dryWet = (ctx) => (ctx.wet || 0) > 0 && !["rain", "storm", "snow", "exceptional"].includes(ctx.family);
function plan(ctx, st = {}) {
  const f = ctx.family, wild = WILD(f), small = smallHours(ctx), eve = evening(ctx), ph = ctx.phase, day = dayOf(ctx);
  const w = {
    day, end: f === "rain" || wild ? "smeul" : "vlam", glow: glowOf(ctx), scale: ctx.band === "hot" ? 0.8 : ctx.band === "warm" ? 0.9 : 1,
    back: BACK[ctx.band] != null ? BACK[ctx.band] : 8, tries: f === "rain" || f === "snow" || dryWet(ctx) ? 2 : 1, loads: wild ? 1 : 2,
    windy: windOf(ctx) === 2, look: skyLook(ctx, { warm: day === "sun" && !!st.lit }), wild,
    ladder: day !== "sun", roses: false, grow: null, band: false, slump: false,
  };
  if (day === "fri") {
    const built = Math.min(2, st.built || 0), lim = small ? 0 : ph === "dawn" || ph === "morning" ? 1 : 2;
    return { ...w, scene: small ? "stil" : "stapelen", stack: built, grow: built < lim ? built + 1 : null };
  }
  if (day === "sat") {
    const s = { ...w, stack: st.vol ? 3 : 2, roses: !!st.rozen };
    if (small) return { ...s, scene: "stil" };
    const ok = { afwerken: true, rozen: ph === "morning" || ph === "afternoon" || eve, meten: ph === "afternoon" || eve };
    const next = BEATS.find(([k, mark]) => !st[mark] && ok[k]);
    return { ...s, scene: next ? next[0] : "kijken" };
  }
  const lit = !!st.lit, s = { ...w, stack: st.gloed ? "gloed" : lit ? w.end : 3, roses: !lit };
  if (small) return { ...s, scene: "stil" };
  if (!eve) return { ...s, scene: ph === "afternoon" && !lit ? "verzamelen" : "kijken" };
  if (!lit) return { ...s, scene: "stoet" };
  if (st.gloed) return { ...s, scene: "nagloed" };
  const n = st.branden || 0;
  return { ...s, scene: "branden", band: n % 2 === 1 && !wild, slump: n >= 2 && w.end === "vlam" };
}
// How many stand in the ring: 2 to 5 by the card's width, one more in a
// frost; 2 in a storm or on a phone.
const ringN = (width, ctx, phone = false) => (phone || WILD(ctx.family) ? 2 : Math.min(6, (width < 260 ? 2 : width < 340 ? 3 : width < 460 ? 4 : 5) + (ctx.band === "freezing" ? 1 : 0)));
// Where n stand round a fire at cx on a stretch lo…hi: nearest first, on
// both sides in turn from side `first`, or on the upwind side only; `back`
// px further out.
function ringSpots(cx, lo, hi, n, back = 0, first = 1, upwind = 0) {
  const outp = [];
  for (const dist of [46, 72, 98, 124, 150, 176]) for (const s of upwind ? [upwind] : [first, -first]) { const x = cx + s * (dist + back); if (x >= lo && x <= hi) outp.push(x); }
  return outp.slice(0, n);
}

// ---- the stack on its card
const BOX_W = 112;
const phoneOf = () => innerWidth < 600;
// Its extras, from the box's data, in the sprite's own frame (scaled with
// it): the ladder on the left flank, the string of roses across the middle
// of the finished stack, the pole upright against the right flank, snow on
// the unlit stack.
function extras(box) {
  const S = sprites(), sp = S.bult, b = box.data;
  let h = "";
  if (b.ladder) h += frameHtml(S.ladder, b.f === 0 ? 1 : 0, -2, 12, { cls: "pv-ladder" });
  if (b.roses && (b.f === 3 || b.f === 7)) h += frameHtml(S.slingerOp, 0, 12, 26, { cls: "pv-roses" });
  if (b.pole) h += frameHtml(S.latOp, 0, 48, 4, { cls: "pv-pole" });
  if (b.snow && b.f <= 3) h += frameHtml(S.bultSnow, b.f, 0, 0, { cls: "pv-snow" });
  return `<div class="pv-x" style="position:absolute;left:${Math.round((BOX_W - sp.w) / 2)}px;top:${box.h - sp.h}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%;transform:scale(${b.scale})">${h}</div>`;
}
function swaying(box) {
  const w = box.data.wind, r = box.el.querySelector(".pv-roses"), p = box.el.querySelector(".pv-pole");
  if (r && w >= 2) sway(r, w, { k: 0.3, origin: "50% 0%" });
  if (p && w >= 3) sway(p, w, { k: 0.4, origin: "50% 100%" });
}
// The stack's card: the one the date chose (kept in the diary) while it is
// still measured, else a new pick, kept from then on.
function stackCard(run, D) {
  const all = DECOR.forDecor(run.owner), kept = D.el && all.find((c) => c.el === D.el);
  if (kept) return kept;
  const up = upperCards(all, 130), own = ownCard(run);
  const c = pickCard(up.filter((q) => q.width >= 200), 200, { room: 82, own }) || pickCard(up, 130, { room: 82, own });
  if (c) D.el = c.el;
  return c;
}
function layStack(X) {
  const { run, ctx, p, W, S, D } = X;
  if (!W.el) { const c = stackCard(run, D); if (!c) return; W.el = c.el; W.small = c.width < 260; }
  const k = W.small ? 0.75 : 1, snow = ctx.family === "snow", wind = windOf(ctx);
  if (W.bult) {
    const d = propLive(W.bult);
    if (d && (d.data.glow !== p.glow || d.data.scale !== p.scale * k || d.data.snow !== snow || d.data.wind !== wind)) Object.assign(d.data, { glow: p.glow, scale: p.scale * k, snow, wind }), DECOR.redraw(d);
  } else {
    const card = DECOR.forDecor(run.owner).find((c) => c.el === W.el);
    if (!card) return;
    W.bult = emberFire(run, card, {
      id: "bult", sprite: S.bult, frames: STATES, lit: BULT, state: p.stack, glow: p.glow, glowMax: GLOW_MAX, scale: p.scale * k, w: BOX_W,
      glowAt: [S.bult.w / 2, 46], smokeAt: [S.bult.w / 2, 10], grow: fadeIn, leave: fadeOut,
      data: { ladder: p.ladder, roses: p.roses, pole: false, snow, wind }, more: extras, drawn: swaying,
    });
  }
  farStack(X);
}
// The far stack of the next hamlet: desktop only, on the upper card
// farthest sideways from the stack's, lit with it.
function farStack(X) {
  const { run, ctx, W, D, S } = X;
  if (W.verte || phoneOf()) return;
  const up = upperCards(DECOR.forDecor(run.owner), 120), home = up.find((c) => c.el === W.el);
  if (!home || up.length < 3) return;
  const c = blankFirst(up.filter((q) => q.el !== W.el && q.el !== ownCard(run)).sort((a, b) => Math.abs(b.l + b.width / 2 - home.l - home.width / 2) - Math.abs(a.l + a.width / 2 - home.l - home.width / 2)), { w: S.verte.w, up: S.verte.h })[0];
  if (!c) return;
  const fog = ctx.family === "fog";
  W.verte = emberFire(run, c, {
    id: "verte", sprite: S.verte, lit: VERTE, state: D.st.lit && ctx.part === "day" ? 1 : 0, glow: 36, smoke: false, at: 0.5, grow: fadeIn, leave: fadeOut,
    drawn: (box) => { if (fog) box.el.style.opacity = "0.5"; },
  });
}
const lightFar = (X) => { const v = propLive(X.W.verte); if (v) X.run.later(2000, () => emberSet(X.run, v, 1, 3000)); };
const stackOf = (W) => propLive(W.bult);

// ---- the people
const CAST = {
  bouwerA: { name: "builder" }, bouwerB: { name: "builder" }, oudere: { name: "elder" }, vrouw: { name: "woman" }, meterA: { name: "measurer" }, meterB: { name: "measurer" },
  tuba: { name: "band" }, trom: { name: "band" }, drager: { name: "lantern" }, dorp: { name: "villager" }, kind: { name: "child" },
};
function member(Y, s) {
  const { C, run, look, S } = Y, g = PEOPLE[s.who][0], kid = g === "kind", carry = s.carry || [];
  const lk = carry.length && look.acc === "umbrella" ? { ...look, acc: null } : look;
  const a = C.actor(S[s.who], CAST[s.who].name, { dress: (el) => LOOKS.dress(run, el, lk, {
    umbrella: kid ? [2, -18] : [4, -16], strips: { snow: S[`${g}Snow`], shades: S[`${g}Shades`] }, glow: s.who === "drager" ? 0 : 80, mouth: kid ? [4, 9] : [6, 10],
  }) });
  const m = { ...s, a, props: {} };
  // a picture of several frames in a frame window (setFrame), else pinned whole (propDrop takes it off)
  for (const k of carry) m.props[k] = S[k].n > 1 ? wearFrame(a.el, S[k], HOLD[k][0], HOLD[k][1], k, 0) : run.wear(a.el, S[k], HOLD[k][0], HOLD[k][1], k);
  if (carry.includes("lantaarn")) a.el.fl.insertAdjacentHTML("beforeend", steadyGlowHtml(26, LANTERN_GLOW[0], LANTERN_GLOW[1], { opacity: 0.5, attrs: 'data-look="lantern-glow"' }));
  if (s.laden) a.carry = CARRY;
  return m;
}
const hold = (C, m, f, ms, d) => $(C.hold([[m.a, f, d != null ? d : m.a.d]], ms));
const toward = (Y, m) => Math.sign(Y.cx - m.a.x) || 1;
const awayOf = (Y, m) => Math.sign(m.a.x - Y.cx) || -Y.d;
const walkTo = (Y, m, x) => $(Y.C.walk(m.a, Y.L, onLeg(Y.L, x)));
const footX = (Y, s, out = 16) => Y.cx + s * (Y.half + out);
const leaveAll = (Y, M, gap = 300) => Promise.all(M.map((m, i) => !m.gone && Y.C.wait(i * gap).then((ok) => ok && Y.C.exit(m.a, awayOf(Y, m)))));
// How a figure answers the sky and the fire: palms out to the fire in the
// cold, a hand out in rain or snow, else a nod.
async function skyBeat(Y, list, ms = 1200) {
  const { C, p, run } = Y;
  if (!list.length) return true;
  if (p.look === "nod") { list.forEach((m) => nod(run, m.a)); return $(C.wait(600)); }
  if (p.look === "palm") return $(C.hold(list.map((m) => [m.a, REACH, m.a.d]), ms * 0.7));
  return $(C.hold(list.map((m) => [m.a, REACH, toward(Y, m)]), ms));
}

// The walking pace: slow on Good Friday, a hurry in wild weather.
const pace = (X) => { const k = X.look.hurry ? LOOKS.HURRY : 1, fri = X.p.day === "fri"; return { speed: (fri ? 46 : 70) * k, cycle: (fri ? 520 : 480) / k }; };
// A scene at the stack: a route to its card (castPass), each member walks
// along it to its place (`at`: px from the stack's middle, towards the way
// the route comes from when negative; or `x` given), or drops in at its
// place when that lies past the stack; on ice one of them slips on the way.
// begin(Y) starts as they set off (its promise is Y.begun); act(Y, M) once
// all stand; then they leave. Without the stack or a route to it: quick(X)
// (the date's step, also with no cards) and the cast strolls along the
// bottom of the screen.
async function atStack(X, specs, act, quick, begin) {
  const { run, W, look } = X, d = stackOf(W), b = d && firstBox(d), r = b && routeToCard(run, b.card.el, X.side, { room: 46 });
  if (!r) { if (quick) await quick(X); return stroll(X, specs); }
  const cx = b.x + b.w / 2;
  return castPass(run, { side: X.side, legs: r.legs, stand: STAND, ...pace(X) }, async (C, legs) => {
    const L = legs[r.k], dir = legDir(L);
    stretchLeg(L, cx - dir * 200, cx + dir * 200);
    const Y = { ...X, C, legs, k: r.k, L, d: dir, cx, half: 24 * d.data.scale };
    const M = specs.filter(Boolean).map((s) => member(Y, s));
    M.forEach((m) => { m.x = onLeg(L, m.x != null ? m.x : m.flank ? cx + m.flank[0] * (Y.half + m.flank[1]) : cx + dir * m.at); m.far = (m.x - cx) * dir > 0; });
    Y.begun = begin ? begin(Y) : null;
    const go = async (m, i) => {
      if (!(await C.wait(m.lag != null ? m.lag : i * 1000))) return false;
      if (m.far) { if (!(await C.drop(m.a, L, m.x, -dir))) return false; }
      else if (!(await walkRoute(C, legs, m, r.k, m.x, { slip: () => look.slip && !Y.slipped && (Y.slipped = true) }))) return false;
      C.pose(m.a, STAND, toward(Y, m));
      return true;
    };
    if (!(await Promise.all(M.map(go))).every(Boolean)) return;
    if ((await act(Y, M)) === false) return;
    await leaveAll(Y, M);
  });
}
function stroll(X, specs) {
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const Y = { ...X, C }, M = specs.filter(Boolean).slice(0, 3).map((s) => member(Y, s));
    await Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, X.side, 9000))));
  });
}

// ---- the stack's steps
const grow = (X, to) => { const d = stackOf(X.W); diaryMark(X.D, "built", to); return d ? emberSet(X.run, d, to, 1200) : true; };
const finish = (X) => { const d = stackOf(X.W); diaryMark(X.D, "vol"); return d ? emberSet(X.run, d, "vol", 2000) : true; };
const hangRoses = (X) => { diaryMark(X.D, "rozen"); return fadeFrame(X.run, stackOf(X.W), true, 600, "roses"); };
const poleUp = (X, on) => { if (on) diaryMark(X.D, "gemeten"); return fadeFrame(X.run, stackOf(X.W), on, 400, "pole"); };
async function light(X) {
  const d = stackOf(X.W);
  diaryMark(X.D, "lit");
  lightFar(X);
  if (!d) return true;
  await fadeFrame(X.run, d, false, 600, "roses");
  return emberSet(X.run, d, X.p.end, 4000);
}
const slump = (X) => { const d = stackOf(X.W); diaryMark(X.D, "gloed"); return d ? emberSet(X.run, d, "gloed", 3000) : true; };
// Where the stack's crown is now (viewport px), for a bundle forked up.
const crownOf = (Y) => { const d = stackOf(Y.W), b = d && firstBox(d), f = d ? d.data.f : 3, top = f < 3 ? STACK_TOPS[f] : 0; return b ? { x: Y.cx, y: b.y + b.h - (BH - top) * 2 * d.data.scale + 4 } : { x: Y.cx, y: Y.L.y - 60 }; };

// One load: the carrier walks in with a bundle and puts it down at the
// foot; the forker forks it up onto the crown; with home given the carrier
// fetches the next bundle there. → true
async function load(Y, A, B, home) {
  const { C, S, d } = Y, s = -d, foot = footX(Y, s, 6);
  await walkTo(Y, B, footX(Y, s, 46));
  await hold(C, B, REACH, 500, d);
  propDrop(B.a, "bundel");
  B.a.carry = null;
  const bun = await C.toss(S.bundel, 0, onActor(B.a, [22, 26]), { x: foot, y: Y.L.y }, 6, 380, { keep: true });
  if (!bun) return $(false);
  C.pose(B.a, STAND, d);
  await hold(C, A, REACH, 500, d);
  bun.remove();
  if (A.props.vork) setFrame(A.props.vork, S.vork, 1);
  C.pose(A.a, UP, d);
  await $(C.toss(S.bundel, 0, { x: foot, y: Y.L.y - 30 }, crownOf(Y), 30, 800));
  if (A.props.vork) setFrame(A.props.vork, S.vork, 0);
  C.pose(A.a, STAND, d);
  if (home != null) {
    await walkTo(Y, B, home);
    await hold(C, B, REACH, 500, -d);
    Y.run.wear(B.a.el, S.bundel, HOLD.bundel[0], HOLD.bundel[1], "bundel");
    B.a.carry = CARRY;
  }
  return true;
}

// ---- the scenes
const B_A = (o) => ({ who: "bouwerA", carry: ["vork"], ...o });
const B_B = (o) => ({ who: "bouwerB", carry: ["bundel"], laden: true, ...o });
const SCENES = {
  // the stack alone with one builder, who comes to look and goes
  stil: (X) => atStack(X, [{ who: "bouwerA", at: -96 }], async (Y, [m]) => {
    await hold(Y.C, m, STAND, 1600, toward(Y, m));
    nod(Y.run, m.a);
    return $(Y.C.wait(900));
  }),
  // Friday: the stack grows, two loads a sequence (one in a storm)
  stapelen: (X) => atStack(X, [B_A({ at: -40 }), B_B({ at: -124, lag: 600 }), !phoneOf() && { who: "oudere", at: -164, lag: 1400 }], async (Y, [A, B, E]) => {
    const { C, p } = Y;
    if (E) { await hold(C, E, REACH, 1400, Y.d); C.pose(E.a, STAND, Y.d); }
    for (let i = 0; i < p.loads; i++) {
      await load(Y, A, B, i < p.loads - 1 ? Y.L.x0 : null);
      if (i === p.loads - 1 && p.grow != null) await grow(Y, p.grow);
    }
    return $(C.wait(1200));
  }, (X) => X.p.grow != null && grow(X, X.p.grow)),
  // Saturday: the last load, then both rake the flanks; the stack is finished
  afwerken: (X) => atStack(X, [B_A({ at: -40 }), B_B({ at: -124, lag: 600, carry: ["bundel", "vork"] })], async (Y, [A, B]) => {
    const { C } = Y;
    await load(Y, A, B, null);
    await walkTo(Y, B, footX(Y, Y.d, 12));
    const rake = (ms) => $(C.hold([[A.a, [REACH, STAND], Y.d], [B.a, [STAND, REACH], -Y.d]], ms, 450));
    await rake(1400);
    const done = finish(Y);
    await rake(2000);
    await done;
    return $(C.hold([[A.a, STAND, Y.d], [B.a, STAND, -Y.d]], 900));
  }, finish),
  // Saturday: the woman brings the string of roses; at the ladder a builder takes one end
  rozen: (X) => atStack(X, [{ who: "bouwerA", flank: [-1, 10] }, { who: "vrouw", carry: ["slinger"], laden: true, flank: [-1, 36], lag: 800 }], async (Y, [A, V]) => {
    const { C } = Y;
    await $(C.hold([[A.a, UP, 1], [V.a, UP, 1]], 1200));
    propDrop(V.a, "slinger");
    V.a.carry = null;
    await hangRoses(Y);
    await $(C.hold([[A.a, STAND, 1], [V.a, STAND, 1]], 500));
    await Promise.all([walkTo(Y, A, A.a.x - 20), walkTo(Y, V, V.a.x - 20)]);
    await $(C.hold([[A.a, STAND, 1], [V.a, STAND, 1]], 1600));
    nod(Y.run, V.a);
    return $(C.wait(500));
  }, hangRoses),
  // Saturday: the committee: the pole against the stack, a look up, a note
  meten: (X) => atStack(X, [{ who: "meterA", carry: ["lat"], flank: [1, 10] }, { who: "meterB", carry: ["boekje"], flank: [1, 40], lag: 700 }], async (Y, [A, B]) => {
    const { C, p, S } = Y, k = p.wild ? 0.5 : 1;
    await hold(C, A, REACH, 600 * k, -1);
    propDrop(A.a, "lat");
    await poleUp(Y, true);
    await walkTo(Y, B, B.a.x + 30);
    await hold(C, B, UP, 900 * k, -1);
    await hold(C, B, REACH, 1500 * k, -1);
    await poleUp(Y, false);
    Y.run.wear(A.a.el, S.lat, HOLD.lat[0], HOLD.lat[1], "lat");
    nod(Y.run, A.a); nod(Y.run, B.a);
    return $(C.wait(600));
  }, (X) => poleUp(X, true).then(() => poleUp(X, false))),
  // builders and villagers come to look; on Saturday a builder tucks a twig in
  kijken: (X) => {
    const sat = X.p.day === "sat", other = X.W.seq % 2 ? "kind" : "dorp";
    return atStack(X, sat ? [B_A({ at: -46 }), { who: other, at: -96, lag: 800 }] : [{ who: "dorp", at: -60 }, { who: "kind", at: -92, lag: 700 }, !phoneOf() && { who: "vrouw", at: 70, lag: 1400 }], async (Y, M) => {
      const { C } = Y, [a, ...rest] = M;
      if (sat) { await hold(C, a, REACH, 900, toward(Y, a)); C.pose(a.a, STAND); }
      await $(C.hold(M.map((m) => [m.a, STAND, toward(Y, m)]), 1400));
      return skyBeat(Y, sat ? rest : M.slice(0, 2));
    });
  },
  // Sunday afternoon: the village gathers; the band crosses with its instruments, not playing
  verzamelen: (X) => {
    const ph = phoneOf();
    // the band sets off behind the villagers and crosses while they gather
    const cross = (Y) => {
      const { C, legs, k } = Y, band = [{ who: "tuba", carry: ["tuba"] }, !ph && { who: "trom", carry: ["trommel"] }].filter(Boolean).map((s) => member(Y, s));
      return Promise.all(band.map((m, i) => C.wait(1800 + i * 1300).then((ok) => ok && walkRoute(C, legs, m, k, onLeg(Y.L, Y.cx + Y.d * 190))).then((ok) => ok && C.exit(m.a, Y.d))));
    };
    return atStack(X, [{ who: "dorp", at: -50 }, { who: "kind", at: -80, lag: 600 }, !ph && { who: "vrouw", at: 60, lag: 1200 }], async (Y, M) => {
      const { C } = Y;
      await $(C.hold(M.map((m) => [m.a, STAND, toward(Y, m)]), 2400));
      await skyBeat(Y, M.slice(0, 2));
      await Y.begun;
      return $(C.wait(600));
    }, null, cross);
  },
  stoet: (X) => stoet(X),
  branden: (X) => ring(X, async (Y, M) => {
    const { C, p, run } = Y, band = M.filter((m) => m.props.tuba || m.props.trommel);
    diaryMark(Y.D, "branden", (Y.D.st.branden || 0) + 1);
    const ring_ = M.filter((m) => !band.includes(m));
    if (band.length) {
      band.forEach((m, i) => bob(run, m.a, [0, -2, 0], { duration: 520, iterations: 7, delay: i * 260 }));
      const dr = band.find((m) => m.props.trommel);
      if (dr) for (let i = 0; i < 6; i++) run.later(i * 600, () => dr.props.trommel && setFrame(dr.props.trommel, Y.S.trommel, i % 2));
    }
    await skyBeat(Y, ring_, 1800);
    if (p.slump) { const s = slump(Y); await $(C.wait(2200)); await s; }
    await $(C.hold(ring_.map((m) => [m.a, STAND, toward(Y, m)]), 1600));
    return skyBeat(Y, ring_.slice(0, 2));
  }, (X) => { diaryMark(X.D, "branden", (X.D.st.branden || 0) + 1); return X.p.slump && slump(X); }),
  // two stay by the embers; one pokes them once with the fork
  nagloed: (X) => atStack(X, [B_A({ at: -46 }), { who: "dorp", at: -96, lag: 700 }], async (Y, [A, V]) => {
    const { C, run } = Y;
    await $(C.wait(800));
    await hold(C, A, REACH, 900, Y.d);
    emberSmoke(run, stackOf(Y.W), { n: 2, up: 10 });
    C.pose(A.a, STAND, Y.d);
    return skyBeat(Y, [A, V], 1800);
  }),
};
// The ring round the fire: villagers (the child outermost), the band beside
// it when it plays; upwind only in wind.
// Who stands in it: ringN of them, the child last; the band when it plays.
function ringCast(width, ctx, p, ph) {
  const n = ringN(width, ctx, ph);
  const folk = ["dorp", "vrouw", "bouwerA", "bouwerB", "oudere"].slice(0, Math.max(1, n - 1)).map((who) => ({ who })).concat([{ who: "kind" }]);
  const band = p.band ? [{ who: "tuba", carry: ["tuba"] }, !ph && { who: "trom", carry: ["trommel"] }].filter(Boolean) : [];
  return { folk, band };
}
function ring(X, act, quick) {
  const { p, W, run, ctx } = X, d = stackOf(W), b = d && firstBox(d), ph = phoneOf();
  const c = b && DECOR.forPass(run.owner).find((q) => q.el === b.card.el), { folk, band } = ringCast(c ? c.width : 0, ctx, p, ph);
  const cx = b ? b.x + b.w / 2 : 0, lo = c ? c.l + 14 : 0, hi = c ? c.r - 14 : innerWidth;
  const spots = ringSpots(cx, lo, hi, folk.length + band.length, p.back, X.side > 0 ? -1 : 1, p.windy ? -1 : 0);
  const near = spots.slice(0, folk.length), far = spots.slice(folk.length);
  const specs = folk.map((s, i) => near[i] != null && { ...s, x: near[i], lag: i * 700 }).concat(band.map((s, i) => far[i] != null && { ...s, x: far[i], lag: 800 + i * 600 })).filter(Boolean);
  return atStack(X, specs.length ? specs : folk.slice(0, 2).map((s, i) => ({ ...s, at: -60 - 30 * i })), act, quick);
}

// Sunday from dusk: the band and the lantern lead the village to the stack;
// the band steps aside, the lantern is held to the foot (two tries on wet
// wood), the stack is lit and all stand round it.
function stoet(X) {
  const { run, W, look, p, side } = X, d = stackOf(W), b = d && firstBox(d), ph = phoneOf();
  const kinds = [{ who: "tuba", carry: ["tuba"] }, !ph && { who: "trom", carry: ["trommel"] }, { who: "drager", carry: ["lantaarn"] }, !ph && { who: "dorp" }, { who: "kind" }].filter(Boolean);
  const r = b && routeToCard(run, b.card.el, side, { room: 46 });
  if (!r) { light(X); return stroll(X, kinds); }
  const cx = b.x + b.w / 2;
  return castPass(run, { side, legs: r.legs, stand: STAND, ...pace(X) }, async (C, legs) => {
    const L = legs[r.k], dir = legDir(L), half = 24 * d.data.scale;
    stretchLeg(L, cx - dir * 220, cx + dir * 200);
    const Y = { ...X, C, legs, k: r.k, L, d: dir, cx, half };
    const M = kinds.map((s) => member(Y, s)), band = M.filter((m) => m.who === "tuba" || m.who === "trom"), dr = M.find((m) => m.who === "drager");
    if (!p.wild) band.forEach((m, i) => bob(run, m.a, [0, -2, 0], { duration: 520, iterations: 40, delay: i * 260 }));
    const stop = { ...lineAt(legs, r.k, cx, half + 16, M.length, 26), end: true, action: () => true };
    const slip = look.slip && { leg: 0, min: 90, frame: SLIP, who: (m) => m === M[0] };
    if (!(await groupPass(C, legs, M, { side, gap: 26, stops: [stop], stand: STAND, slip }))) return;
    band.forEach((m) => m.a.el.sq.getAnimations().forEach((an) => an.cancel()));
    // the band steps aside, past the stack
    await Promise.all(band.map((m, i) => C.walk(m.a, L, onLeg(L, cx + dir * (half + 22 + 28 * i))).then((ok) => ok && (C.pose(m.a, STAND, -dir), true))));
    await walkTo(Y, dr, cx - dir * (half + 4));
    for (let i = 0; i < p.tries; i++) {
      await hold(C, dr, REACH, 1500, dir);
      if (i < p.tries - 1) { emberSmoke(run, d, { n: 2, up: 8 }); await hold(C, dr, STAND, 700, dir); }
    }
    const lit = light(Y);
    Y.p = { ...p, look: skyLook(X.ctx, { warm: true }) };
    C.pose(dr.a, STAND, dir);
    const rest = M.filter((m) => !band.includes(m)), spots = ringSpots(cx, Math.min(L.x0, L.x1), Math.max(L.x0, L.x1), rest.length, p.back, -dir, p.windy ? -1 : 0);
    await Promise.all(rest.map((m, i) => spots[i] != null ? C.walk(m.a, L, spots[i]).then((ok) => ok && (C.pose(m.a, STAND, toward(Y, m)), true)) : true));
    await lit;
    await skyBeat(Y, rest, 4000);
    await $(C.wait(1000));
    await leaveAll(Y, M);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const W = run.pv || (run.pv = { seq: 0, side: -1 });
  W.side = -W.side;
  W.seq++;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "pvDate", { el: null }), p = plan(ctx, D.st);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) };
  layStack(X);
  await SCENES[p.scene](X);
  await run.sleep(1200);
}

defineSeason({
  id: "paasvuren-nl",
  name: "Paasvuren",
  since: "0.3.1",
  cultures: ["netherlands"],
  date: DATE.westernEaster(0),
  region: ["Overijssel", "Gelderland", "Drenthe"],
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "lead",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a builder", select: '[data-sf-actor="builder"]' },
    decor: { name: "the stack", id: "bult", min: 1 },
  },
  internals: {
    ART, PV_PAL, sprites, ADULT, LONG, KIND, PEOPLE, people, BULT, STATES, VERTE, LADDER, LAT_OP, VORK, BUNDEL, LAT, BOEKJE, SLINGER, TUBA, TROMMEL, LANTAARN,
    SLIP, STAND, REACH, UP, CARRY, GLOW_MAX, TONGUES, TONGUE_H, plan, ringN, ringCast, ringSpots, glowOf, dayOf,
  },
});
} // end of the show's own code
}

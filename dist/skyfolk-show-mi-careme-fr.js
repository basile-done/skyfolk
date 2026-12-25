// Skyfolk 0.3.3, show file "mi-careme-fr": built from src/seasons/mi-careme-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "mi-careme-fr";
export const helpers = ["diary","props","route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, actorAt, blankFirst, bob, breath, byTop, cardSpots, castPass, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fr, frameHtml, grid, groupPass, imgHtml, lazyArt, legDir, legOnCard, onLeg, out, paint, pen, propLive, px, routeVia, sharedArt, snowTop, spotFrame, steadyGlowHtml, sweat, walkRoute, wearFrame, westernEaster, windOf } = K;
{ // the show's own code
// mi-careme-fr: La Mi-Carême (Guadeloupe; Western Easter − 24, one Thursday; afternoon and dusk only: a group in red and black walks quickly behind its drummers; at dusk it passes on and the last drum fades)
//
// One day in the middle of Lent, carnival comes back in Guadeloupe, in red
// and black. One day, no lead-up and no afterglow, and the day plays in the
// afternoon and at dusk only: in every other phase the core plays nothing
// and nothing waits.
//   Afternoon  drummers in front (small drums held before the body, hands
//              on the skin), a shaker, a conch blown, the group in red and
//              black, all in step at a quick walk over the cards. The passes
//              differ: who walks where, one or two calls of the conch, the
//              people by the way clapping or stepping on the spot, on the beat.
//   Dusk       once an evening: the same group passes on, the people by the
//              way wave and go home, and once it is out of sight one last
//              drum comes alone, slows and fades. From then on the street
//              rests under a lit lamp: now and then someone in everyday
//              clothes walks home and stops a moment in its light. The card
//              remembers this for the date (diary), so neither the group nor
//              the people who went home come back. All of it the show's own.
// Plain everyday clothes; no masks, paint or costumes, and no headwear (how
// the drums are carried and what is worn on the head are unconfirmed).
// Weather (the show's own): umbrellas in the hand of those with one free in
// rain and storm (nobody claps with one), a hurried walk in a storm or wild
// weather, the conch's notes carried further by the wind, snow on heads,
// footprints, a glow in fog, breath when freezing (nobody slips), a drop of
// sweat off the brow in the heat.

// ---- art
// Three-quarter figures walking to the right; the drum, the shaker and the
// shell are held out in front, clear of the body.
const MC_PAL = {
  ...PAL,
  1: "#70432d", 2: "#855232", 3: "#a46c45", 4: "#c28d62", 5: "#dcae84", // skins
  6: "#955e40", 7: "#a66e49", 8: "#bb8357", 9: "#d0a077", 0: "#e8c19b", // the lit side of each face
  E: "#140d0c", // eyes: the same dark pixels on the lit side of every face
  H: "#1d1717", M: "#4a2f1d", G: "#bdb7ae", // hair: black, dark brown, grey
  K: "#3d363d", J: "#2a252b", // black cloth, a shade off the outline so it reads on a dark card; its far leg
  C: "#f6ead0", c: "#d8c096", B: "#a5612b", D: "#733f1a", // the drum: the skin and its edge, wood, staves
  O: "#c07a2c", m: "#7a4716", // the shaker: a pear-shaped gourd, its handle and seeds
  S: "#f8ead2", q: "#b98d66", P: "#ef9a94", R: "#c9655f", // the conch: shell, its steps and shade, the wide lip and the opening
  j: "#214680", F: "#ffe39a", z: "#d9761f",
};
const LIT = { 1: "6", 2: "7", 3: "8", 4: "9", 5: "0" }, FAR = { r: "d", K: "J", u: "j", a: "M", w: "G" };
const BX = 4, BH = 27; // the back of the body, from the left; rows
const WIDE = { drum: 21, shaker: 21, conch: 30, walker: 17, look: 18 }; // columns, by what is held
// The walk, eight frames a cycle (two steps): a planted foot goes back STRIDE
// px a frame, as far as the body goes forward, so no foot slides.
const STRIDE = 3, FOOT = [6, 3, 0, -3, -6, -4, 0, 4], LIFT = [0, 0, 0, 0, 1, 3, 3, 1], RISE = [0, 1, 1, 0];
// How high each of the drummer's hands is over the skin: one comes down as
// a foot does, the other with the next step.
const STROKE = [0, 1, 2, 4, 4, 4, 3, 1];
// A queen conch, blown at the point: a stepped spire, a fat body with knobs on
// its shoulder that narrows again to the far end, and a wide uneven pink lip
// hanging out on one side.
const CONCH = [
  "........S........",
  ".......SSS.S.....",
  "....S..SSSSqSS...",
  "..S.SqSSSqSSSSSS.",
  "SSSqSqSSSSSSqSSSS",
  "..SqSqSSqqqSSSSqq",
  "....SqSSqRRRqqS..",
  ".......qPRRRRPPP.",
  ".......qPPRRPPPPP",
  "........PPPPPPPP.",
  ".........PPPP....",
];
// The shaker, held by the middle of its handle: upright, and tipped forward.
// [rows, the hand's place in them]
const SHAKER = [
  [["..OOO..", ".OOOcO.", ".OOOOO.", ".OmOmO.", "..OOO..", "...O...", "...m...", "...m...", "...m...", "...m...", "...m...", "...m..."], [3, 8]],
  [[".....OOO.", "....OOOcO", "....OmOOO", "....OOmO.", "....OOO..", "...mO....", "..m......", ".m.......", "m........"], [2, 6]],
];
// One person, one pose. o: skin, hair (style), tone (hair colour), top,
// bottom, skirt (else trousers), short, broad, role. p: walk (0–7, a frame of
// the walk), legs ("stand" | "liftA" | "liftB" | "tuck"), up (the upper body
// a pixel higher), arms, hands (the drummer's: how high over the skin, near
// and far), shake (0 up, 1 forward and down), hold (an umbrella in the hand).
function figure(o, p = {}) {
  const g = grid(WIDE[o.role], BH), [P, H] = pen(g), s = o.skin, t = o.top, h = o.tone || "H", walk = p.walk;
  const y = 2 + (o.short ? 2 : 0) - (p.up || 0), x1 = BX + (o.broad ? 7 : 6), hx = BX + (o.broad ? 1 : 0), hip = y + 14, mid = BX + 3;
  const dark = String(Math.max(1, +s - 1));
  // a limb: from (ax, ay) by a joint to (bx, by), w px wide, colour by how far along
  const limb = (pts, w, col) => {
    let n = 0;
    const len = pts.slice(1).reduce((q, b, i) => q + Math.max(Math.abs(b[0] - pts[i][0]), Math.abs(b[1] - pts[i][1])), 0) || 1;
    pts.slice(1).forEach(([bx, by], i) => {
      const [ax, ay] = pts[i], k = Math.max(Math.abs(bx - ax), Math.abs(by - ay)) || 1;
      for (let j = 0; j <= k; j++) { const cx = Math.round(ax + ((bx - ax) * j) / k); H(cx, cx + w - 1, Math.round(ay + ((by - ay) * j) / k), col((n + j) / len)); }
      n += k;
    });
  };
  // legs, the far one a shade darker: hip, knee, foot
  const leg = (dx, lift, far) => {
    const foot = BH - 1 - lift, cloth = far ? FAR[o.bottom] : o.bottom, skin = far ? dark : s, fx = mid + dx;
    limb([[mid - 1, hip], [Math.round(mid - 1 + dx / 2 + (lift > 1 ? 2 : 0)), Math.round((hip + foot) / 2)], [fx - 1, foot - 1]], o.skirt ? 2 : 3, (k) => (o.skirt && k > 0.2 ? skin : cloth));
    H(fx - 1, fx + 2, foot, "k");
  };
  const legs = walk != null ? [[FOOT[(walk + 4) % 8], LIFT[(walk + 4) % 8]], [FOOT[walk], LIFT[walk]]]
    : p.legs === "liftA" ? [[2, 0], [-1, 2]] : p.legs === "liftB" ? [[3, 2], [-2, 0]] : p.legs === "tuck" ? [[4, 4], [-4, 3]] : [[2, 0], [-2, 0]];
  leg(...legs[0], true);
  leg(...legs[1], false);
  if (o.skirt) for (let k = 0; k < 5; k++) H(BX - (k > 2 ? 1 : 0), x1 + (k > 1 ? 1 : 0), hip - 1 + k, o.bottom);
  // the far arm goes behind the body and what is held
  const arm = (to, far) => {
    const from = far ? [x1 - 1, y + 8] : [BX + 2, y + 8];
    const el = [Math.round((from[0] + to[0]) / 2) + (to[0] < from[0] ? -1 : 0), Math.round((from[1] + to[1]) / 2) + 1];
    if (!far && !p.hold && walk == null && (o.role === "look" || o.role === "walker")) limb([[from[0] + 2, from[1]], [to[0] + 2, to[1] - 2]], 1, () => FAR[t]); // its shade on the shirt
    limb([from, el, to], 2, (k) => (k < 0.4 ? (far ? FAR[t] : t) : far ? dark : s));
    H(to[0], to[0] + 1, to[1], far ? dark : s);
  };
  // a free arm on the far side swings behind the body
  const sw = walk != null ? Math.round(FOOT[walk] * 0.6) : 0;
  if (o.role === "shaker" || (o.role === "walker" && walk != null)) arm([mid + sw + 1, y + 13 - (sw > 1 ? 2 : 0)], true);
  // torso
  for (let k = 7; k < 14; k++) H(BX + (k === 7 ? 1 : 0), x1, y + k, t);
  if (o.skirt) H(BX, x1, y + 13, "K");
  // head: neck, the lit side of the face forward, two eyes, a mouth
  H(hx + 2, hx + 4, y + 6, dark);
  H(hx + 1, hx + 5, y, s);
  for (let k = 1; k < 5; k++) H(hx, hx + 6, y + k, s);
  H(hx + 1, hx + 6, y + 5, s);
  for (let k = 1; k < 6; k++) H(hx + 2, hx + 6, y + k, LIT[s]);
  for (const ex of [3, 5]) { P(hx + ex, y + 2, "E"); P(hx + ex, y + 3, "E"); }
  H(hx + 4, hx + 5, y + 5, s);
  // hair: over the top and the back of the head
  if (o.hair === "crop") { H(hx + 1, hx + 5, y - 1, h); H(hx, hx + 6, y, h); H(hx, hx + 1, y + 1, h); P(hx, y + 2, h); }
  if (o.hair === "round") { H(hx + 1, hx + 5, y - 2, h); H(hx - 1, hx + 7, y - 1, h); H(hx - 2, hx + 7, y, h); H(hx - 2, hx + 1, y + 1, h); H(hx - 2, hx, y + 2, h); H(hx - 1, hx, y + 3, h); P(hx + 7, y + 1, h); }
  if (o.hair === "twists") { H(hx + 1, hx + 5, y - 1, h); H(hx - 1, hx + 6, y, h); for (let k = 1; k < 10; k++) { P(hx - 1, y + k, h); if (k < 9) P(hx, y + k, h); if (k < 8 && k !== 3) P(hx + 1, y + k, h); } }
  if (o.hair === "bun") { H(hx - 1, hx + 1, y - 2, h); H(hx - 2, hx + 4, y - 1, h); H(hx - 1, hx + 6, y, h); H(hx, hx + 1, y + 1, h); P(hx, y + 2, h); }
  if (o.hair === "bob") { H(hx + 1, hx + 5, y - 1, h); H(hx - 1, hx + 6, y, h); for (let k = 1; k < 7; k++) H(hx - 1, hx + (k < 5 ? 1 : 0), y + k, h); }
  // the arms and what the hands hold
  if (o.role === "drum") {
    const dx = BX + 6, top = y + 11, [near, far] = p.hands || [0, 0];
    H(dx + 1, dx + 8, top, "C"); H(dx, dx + 9, top + 1, "C"); H(dx + 1, dx + 8, top + 2, "c"); P(dx, top + 2, "c"); P(dx + 9, top + 2, "c");
    // the wooden body: cords from the skin's hoop, then plain staves
    for (let k = 3; k < 9; k++) { const q = k > 6 ? 2 : 1; for (let x = dx + q; x <= dx + 9 - q; x++) P(x, top + k, k < 6 && (x - dx) % 2 ? "c" : (x - dx) % 4 === 2 ? "D" : "B"); }
    arm([dx + 6, top - 1 - far], true);
    arm([dx + 2, top - near], false);
    H(dx + 6, dx + 8, top - far, dark); H(dx + 2, dx + 4, top + 1 - near, s); // the palms
  } else if (o.role === "shaker") {
    const [rows, [mx, my]] = SHAKER[p.shake ? 1 : 0], hand = p.shake ? [BX + 11, y + 12] : [BX + 10, y + 7];
    rows.forEach((row, k) => [...row].forEach((ch, x) => { if (ch !== ".") P(hand[0] + x - mx, hand[1] + k - my, ch); }));
    arm([hand[0] - 1, hand[1]], false);
  } else if (o.role === "conch") {
    // both arms bent up to the shell, the near hand round its body
    arm([hx + 10, y + 9], true);
    CONCH.forEach((row, k) => [...row].forEach((ch, x) => { if (ch !== ".") P(hx + 7 + x, y + 1 + k, ch); }));
    arm([hx + 11, y + 9], false);
    H(hx + 11, hx + 13, y + 8, s);
    H(hx + 12, hx + 13, y + 7, s);
  } else {
    const a = p.arms || "down";
    const free = () => {
      if (a === "wave") { arm([x1 + 3, y + 2], true); H(x1 + 3, x1 + 4, y, dark); H(x1 + 3, x1 + 5, y + 1, dark); }
      else if (a === "waved") { arm([x1 + 4, y + 3], true); H(x1 + 5, x1 + 6, y + 1, dark); H(x1 + 4, x1 + 6, y + 2, dark); }
    };
    if (p.hold) { free(); arm([x1 + 1, y + 8], false); }
    else if (a === "clap") { arm([x1 + 3, y + 6], true); H(x1 + 3, x1 + 5, y + 5, dark); arm([x1 + 2, y + 12], false); H(x1 + 2, x1 + 4, y + 11, s); }
    else if (a === "clapped") { arm([x1 + 3, y + 8], true); arm([x1 + 2, y + 9], false); for (let k = 6; k < 10; k++) { P(x1 + 3, y + k, s); P(x1 + 4, y + k, dark); } }
    else { free(); arm([walk != null ? mid - 1 - sw : BX + 2, y + 13 - (sw < -1 ? 2 : 0)], false); }
  }
  return out(g);
}
// Frames: 0–7 the walk, 8 jump, 9 stand, 10 and 11 the beat on the spot. An
// onlooker: 0 and 1 a wave, 2 and 3 steps on the spot, 9 stands, 10 and 11
// claps (with an umbrella: steps again, the hand stays on the shaft).
const WALK = 8, JUMP = 8, STAND = 9, BEAT_A = 10, BEAT_B = 11, STEP_A = 2, STEP_B = 3;
function sheet(who, hold = false) {
  const f = (p) => figure(who, { ...p, hold }), role = who.role;
  if (role === "look") {
    const step = [f({ legs: "liftA", up: 1 }), f({ legs: "liftB", up: 1 })], still = f({});
    return [f({ arms: "wave" }), f({ arms: "waved" }), ...step, still, still, still, still, still, still, ...(hold ? step : [f({ arms: "clapped" }), f({ arms: "clap" })])];
  }
  const at = (k) => (role === "drum" ? { hands: [STROKE[k], STROKE[(k + 4) % 8]] } : role === "shaker" ? { shake: k % 4 < 2 ? 1 : 0 } : {});
  const walk = Array.from({ length: 8 }, (_, k) => f({ walk: k, up: RISE[k % 4], ...at(k) }));
  return [...walk, f({ legs: "tuck", ...at(0) }), f(role === "drum" ? { hands: [0, 0] } : at(2)), f(at(0)), f(at(4 + (role === "shaker" ? 2 : 0)))];
}
// Snow on the hair in flecks, not a white band (bare heads stay bare heads).
const flakes = (frames) => frames.map((f) => f.map((r) => [...r].map((c, x) => ("1101010"[x % 7] === "1" ? c : ".")).join("")));
// The group and the people by the way: everyday clothes, the group in red
// and black, bare heads, varied skin, hair and build.
const PEOPLE = {
  drumA: { role: "drum", skin: "1", hair: "crop", top: "r", bottom: "K", broad: true },
  drumB: { role: "drum", skin: "3", hair: "round", top: "K", bottom: "r" },
  drumC: { role: "drum", skin: "2", hair: "bun", top: "r", bottom: "K", short: true },
  shaker: { role: "shaker", skin: "4", hair: "twists", tone: "M", top: "K", bottom: "r", skirt: true },
  conch: { role: "conch", skin: "2", hair: "crop", tone: "G", top: "r", bottom: "K", broad: true },
  walkerA: { role: "walker", skin: "3", hair: "round", top: "r", bottom: "r", skirt: true, broad: true },
  walkerB: { role: "walker", skin: "5", hair: "bob", tone: "M", top: "K", bottom: "K" },
  walkerC: { role: "walker", skin: "1", hair: "bald", top: "r", bottom: "K" },
  lookA: { role: "look", skin: "2", hair: "twists", top: "r", bottom: "K", skirt: true },
  lookB: { role: "look", skin: "4", hair: "crop", tone: "M", top: "u", bottom: "a", broad: true },
  lookC: { role: "look", skin: "1", hair: "bun", tone: "G", top: "w", bottom: "e", skirt: true, short: true, broad: true },
  // walking home at dusk: other people, none of them in red and black
  homeA: { role: "walker", skin: "3", hair: "bun", top: "w", bottom: "u" },
  homeB: { role: "walker", skin: "1", hair: "crop", tone: "G", top: "u", bottom: "a", broad: true },
  homeC: { role: "walker", skin: "4", hair: "twists", tone: "M", top: "a", bottom: "u", skirt: true },
  homeD: { role: "walker", skin: "2", hair: "round", top: "w", bottom: "a", short: true },
};
// The street lamp at dusk, 7 × 28: an iron post, a lit lantern.
const LAMP = [[".KKKKK.", "KKKKKKK", ".KFFFK.", ".KFFFK.", ".KFFFK.", "..KKK..", ...Array(20).fill("...K..."), "..KKK..", ".KKKKK."]];
// The conch's call: two notes coming up off the shell, 12 × 9.
const CALL = [["..zz........", "..z.zz......", "..z..z......", "..z....zz...", "zzz....z.zz.", "zz.....z..z.", ".......z....", ".....zzz....", ".....zz....."]];
// The fingers round an umbrella's shaft, 4 × 2, by skin.
const FIST = ["1", "2", "3", "4", "5"].map((c) => [c.repeat(4), c.repeat(4)]);

const A = (frames, o = {}) => ({ frames, pal: MC_PAL, ...o });
const FRAMES = {}, ART = { lamp: A(LAMP), call: A(CALL, { ring: false }), fist: A(FIST, { ring: false }) };
for (const [k, who] of Object.entries(PEOPLE)) {
  const f = (FRAMES[k] = sheet(who));
  ART[k] = A(f);
  ART[k + "Snow"] = A(flakes(snowTop(f, { rel: true, maxRow: 2, skip: "OmcSqPR" })), { ring: false });
  if (who.role === "walker" || who.role === "look") ART[k + "Hold"] = A(sheet(who, true));
}
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The day plays in the afternoon and at dusk; a forced preview after dark
// shows the dusk story, any other the afternoon's.
const sceneOf = (ctx) => (ctx.phase === "dusk" || (ctx.phase === "night" && !ctx.rising) ? "passing" : "walk");
// The passes take turns, front to back; the drums always lead. rest: the
// first one after a gap; join: what the people by the way do (by day);
// calls: how often the conch calls in a row.
const TURNS = [
  { group: ["drumA", "drumB", "drumC", "shaker", "conch", "walkerA", "walkerB", "walkerC"], join: "clap", calls: 1 },
  { group: ["drumB", "drumA", "drumC", "conch", "shaker", "walkerC", "walkerA", "walkerB"], join: "step", calls: 2 },
  { group: ["drumA", "drumC", "drumB", "conch", "walkerB", "walkerC", "walkerA", "shaker"], rest: "conch", join: "clap", calls: 2 },
];
const PHONE_GROUP = ["drumA", "drumB", "shaker", "conch", "walkerA"];
const SPEED = 108; // px/s
// One walk cycle is two steps, eight frames of STRIDE px (two screen px
// each): the feet go back exactly as fast as the body goes forward.
const cycleOf = (speed) => (8 * STRIDE * 2 * 1000) / speed;
const HOMEWARD = ["homeA", "homeB", "homeC", "homeD"], STROLL = 70; // px/s
// One sequence: { scene, step, group (front to back), last (the drum that
// comes after it at dusk), home and side (who walks home, and from where),
// lamp, speed (px/s), cycle (ms a walk cycle), wind, join, rest, calls }.
// turn: which pass of the window it is; st: what the date has seen at dusk
// (passed: the group; drum: the last drum; homes: how many walked home).
// The evening goes one way: "group", then "drum" (only when a scroll cut it
// off), then "rest". Who walked home one way comes by next the other way.
function plan(ctx, phone = false, turn = 0, st = {}) {
  const scene = sceneOf(ctx), dusk = scene === "passing", hurry = LOOKS.of(ctx).hurry ? LOOKS.HURRY : 1;
  const step = !dusk || !st.passed ? "group" : st.drum ? "rest" : "drum", n = st.homes || 0;
  const T = TURNS[dusk ? 0 : turn % TURNS.length], speed = (step === "rest" ? STROLL : SPEED) * hurry, last = dusk && step !== "rest" ? "drumC" : null;
  return {
    scene, step, last, lamp: dusk, speed, cycle: cycleOf(speed), wind: windOf(ctx), wet: LOOKS.of(ctx).acc === "umbrella",
    group: step === "group" ? T.group.filter((k) => k !== last && (!phone || PHONE_GROUP.includes(k))) : [],
    home: step === "rest" ? HOMEWARD[n % HOMEWARD.length] : null,
    side: step === "rest" ? ((n + Math.floor(n / HOMEWARD.length)) % 2 ? -1 : 1) : !dusk && turn % 2 ? -1 : 1,
    join: dusk ? "wave" : T.join, rest: dusk ? null : T.rest || null, calls: T.calls,
  };
}

// ---- the people
const ROOM = 60;
const EDGE = 48; // px off the screen, without cards: past the shell and an umbrella held out in front
const ACTORS = { drum: { name: "drummer" }, shaker: { name: "shaker" }, conch: { name: "conch" }, walker: { name: "walker" } };
// Where an umbrella goes on a figure held in its hand (the top left corner
// of the picture, px in the figure's box), and the fingers over the shaft.
function grip(key) {
  const o = PEOPLE[key], x = BX + (o.broad ? 7 : 6), y = o.short ? 4 : 2;
  return { umb: [2 * (x + 4) - 18, 2 * (y + 9) - 28], fist: [2 * (x + 2), 2 * (y + 9)] };
}
function person(X, C, key, name, speed = X.P.speed) {
  const { run, S, look, P } = X, role = PEOPLE[key].role, wet = look.acc === "umbrella" && role === "walker";
  const a = C.actor(S[wet ? key + "Hold" : key], name || ACTORS[role].name, {
    speed, cycle: cycleOf(speed), n: WALK,
    dress: (el) => {
      // an umbrella only for free hands: none with a drum, shaker or conch
      const at = grip(key), w = parseFloat(el.style.width), face = Math.round((BX + 8) * 2 - w / 2);
      LOOKS.dress(run, el, look, { umbrella: wet ? at.umb : null, strips: { snow: S[key + "Snow"] }, glow: 72, mouth: role === "conch" ? null : [face, PEOPLE[key].short ? 20 : 16], brow: [face, PEOPLE[key].short ? 12 : 8] });
      if (wet) wearFrame(el, S.fist, ...at.fist, "fist", +PEOPLE[key].skin - 1);
      if (role === "conch") call(run, wearFrame(el, S.call, w - 20, -16, "call"), P);
    },
  });
  return { key, role, a };
}
// The conch's call: the notes come up off the shell for a moment, once or
// twice in eight beats of the drums, carried further when it is windy.
function call(run, box, P) {
  const far = P.wind >= 2 ? 24 : 6, up = -6, kf = [];
  for (let i = 0; i < P.calls; i++) {
    const t = i * 0.3;
    kf.push({ opacity: 0, transform: "translate(0px, 0px)", offset: t }, { opacity: 1, transform: "translate(0px, 0px)", offset: t + 0.04 }, { opacity: 1, offset: t + (P.calls > 1 ? 0.16 : 0.34) }, { opacity: 0, transform: `translate(${far}px, ${up}px)`, offset: t + (P.calls > 1 ? 0.24 : 0.46) });
  }
  run.fx(box, [...kf, { opacity: 0, transform: "translate(0px, 0px)", offset: 1 }], { duration: P.cycle * 4, iterations: Infinity });
}
// Everyone walking steps to one beat: every walk cycle is set to the same
// clock, the page's; the people by the way read it too (beatOf).
function inStep(X, C) {
  const { run } = X;
  const tick = () => {
    if (C.done || C.halted || run.dead) return;
    for (const m of X.walking) for (const w of m.a.walk) if (w.startTime !== 0) w.startTime = 0;
    run.later(80, tick);
  };
  tick();
}
// The half of the walk cycle now: 0 as the first foot is down, 1 the other.
const beatOf = (P) => Math.floor((document.timeline.currentTime || 0) / (P.cycle / 2)) % 2;
// How far each one walks behind the leader, px: side by side without
// touching (an umbrella reaches further forward), room before the shell, a
// gap before the rest.
function spacing(S, P) {
  let at = 0;
  return P.group.map((k, i) => {
    if (i) at += (S[k].w + S[P.group[i - 1]].w) / 2 + 2 + (PEOPLE[k].role === "conch" ? 14 : 0) + (P.wet && PEOPLE[k].role === "walker" ? 10 : 0) + (k === P.rest ? 60 : 0);
    return at;
  });
}

// ---- the street: people by the way (and at dusk a lamp), standing on cards
const LOOKERS = ["lookA", "lookB", "lookC"];
const lookKey = (ctx) => { const l = LOOKS.of(ctx); return `${l.acc}|${l.glow}`; };
const streetCards = (run) => byTop(DECOR.forPass(run.owner), (c) => c.room >= ROOM && c.width >= 110 && c.top < innerHeight * 0.92);
const wetNow = (run) => LOOKS.of(run.ctx()).acc === "umbrella";
// One decoration of onlookers, one a card. → it, or null without cards.
function crowdOn(X, side) {
  const { run, S, phone } = X, cards = blankFirst(streetCards(run), { w: 40, up: 56 }).slice(0, phone ? 2 : 3);
  if (!cards.length) return null;
  const list = cards.map((c, i) => ({ el: c.el, who: LOOKERS[i], frac: [0.72, 0.3, 0.6][i], frame: STAND, flip: side > 0 }));
  return cardSpots(run, "mc-crowd", list, {
    h: 58, sprite: (box) => { const { who } = list.find((s) => s.el === box.card.el); return S[wetNow(run) ? who + "Hold" : who]; },
    drawn: (box, s) => {
      const look = LOOKS.of(run.ctx()), win = box.el.querySelector("[data-spot] > div"), f = s.frame, p = PEOPLE[s.who];
      const add = (sp) => win.insertAdjacentHTML("beforeend", imgHtml(sp, 0, 0, { style: `transform:translateX(${-f * sp.w}px)` }));
      if (look.acc === "snow") add(S[s.who + "Snow"]);
      if (look.acc === "umbrella") {
        const g = grip(s.who), x = s.x0 - box.x, y = s.y0 - box.y;
        box.el.insertAdjacentHTML("beforeend", imgHtml(sharedArt().umbrella, x, y + g.umb[1], { attrs: "data-umb" }) + frameHtml(S.fist, +p.skin - 1, x, y + g.fist[1], { attrs: "data-fist" }));
        hands(box, s);
      }
      if (look.glow) box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(56, s.cx - box.x, s.y0 - box.y + 28, { opacity: 0.35 }));
      box.el.style.opacity = s.gone ? "0" : "";
    },
  });
}
// The umbrella and its fingers on the side the onlooker faces.
function hands(box, s) {
  const g = grip(s.who), x = s.x0 - box.x, w = (WIDE.look + 2) * 2;
  for (const [q, at, wide] of [["[data-umb]", g.umb[0], 38], ["[data-fist]", g.fist[0], 8]]) {
    const el = box.el.querySelector(q);
    if (el) el.style.left = `${Math.round(x + (s.flip ? w - at - wide : at))}px`;
  }
}
// Frame f for one onlooker, turned to the left or not (flip, when given),
// its snow or umbrella with it.
function pose(d, s, f, flip = s.flip) {
  const el = spotFrame(d, s, f, flip);
  if (!el) return;
  el.querySelectorAll("img").forEach((i) => { i.style.transform = `translateX(${-f * parseFloat(el.style.width)}px)`; });
  hands(d.boxes.get(s.el), s);
}
// The lamp shares the first onlooker's card when the band above it is empty,
// else takes a card where it is, and slides along it to where it covers least.
function lampOn(X, crowd) {
  const { run, S } = X, el = crowd && crowd.data.spots[0].el, all = streetCards(run);
  const c = blankFirst([...all.filter((k) => k.el === el), ...all.filter((k) => k.el !== el)], { w: 14, up: 58 })[0];
  if (!c) return null;
  return cardSpots(run, "mc-lamp", [{ el: c.el, frac: 0.55, frame: 0 }], {
    h: 60, sprite: () => S.lamp,
    drawn: (box, s) => box.el.insertAdjacentHTML("afterbegin", steadyGlowHtml(64, s.cx - box.x, s.y0 - box.y + 9, { opacity: 0.8, attrs: "data-lamp-glow" })),
  });
}
// As the group comes by, each onlooker claps or steps on the spot, on the
// drums' beat, until the last of the group is past, then looks after it (at
// dusk: waves, goes home and fades). No clapping with an umbrella in hand.
function byTheWay(X, C, lead, crowd, length) {
  const { run, P } = X, dusk = P.scene === "passing", F = dusk ? [0, 1] : P.join === "step" ? [STEP_A, STEP_B] : [BEAT_A, BEAT_B];
  if (!crowd) return;
  const greet = async (s, d) => {
    const until = performance.now() + ((length + 160) / P.speed) * 1000;
    while (performance.now() < until) {
      pose(crowd, s, F[beatOf(P)], d > 0);
      const half = P.cycle / 2;
      if (!(await run.sleep(half - ((document.timeline.currentTime || 0) % half) + 8))) return;
      if (C.halted || crowd.dead) break;
    }
    pose(crowd, s, STAND, C.halted ? s.flip : d < 0);
    if (dusk && !C.halted && (await run.sleep(1600)) && !C.halted) goHome(X, crowd, s);
  };
  (async () => {
    while (!C.done && !C.halted && !run.dead && !crowd.dead) {
      const at = actorAt(lead.a.el);
      if (at) for (const s of crowd.data.spots) {
        if (s.greeted || s.cx == null || Math.abs(at.x - s.cx) > 110 || Math.abs(at.y - s.top) > 12) continue;
        s.greeted = true;
        greet(s, at.d);
      }
      if (!(await run.sleep(100))) return;
    }
  })();
}
// An onlooker goes home: fades where it stands.
function goHome(X, crowd, s) {
  if (s.gone || crowd.dead) return;
  s.gone = true;
  diaryMark(X.D, "passed"); // who went home stays home, so the group has been
  const box = crowd.boxes && crowd.boxes.get(s.el);
  if (box) X.run.fx(box.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 1100 }), (box.el.style.opacity = "0");
}

// ---- the last drum (dusk): alone once the group is out of sight, it walks a
// way, stops, slows and fades until it is gone
async function lastDrum(X, C, legs) {
  const { P, D } = X, speed = P.speed * 0.8, m = person(X, C, P.last, "lastdrum", speed), a = m.a;
  if (legs) {
    const k = Math.min(1, legs.length - 1), Lg = legs[k];
    if (!(await walkRoute(C, legs, m, k, (Lg.x0 + Lg.x1) / 2, { speed, frame: JUMP }))) return false;
  } else {
    const Lg = edgeLeg(P.side, EDGE);
    C.place(a, Lg.x0, Lg.y, P.side);
    a.el.style.opacity = "";
    if (!(await C.walk(a, Lg, innerWidth / 2, speed))) return false;
  }
  diaryMark(D, "drum");
  const fade = C.move(a.el.sq, [{ opacity: 1 }, { opacity: 0 }], 4200, "linear");
  for (const ms of [P.cycle, P.cycle * 1.6, P.cycle * 2.6]) { // the beat slows
    C.pose(a, { from: BEAT_A, n: 2, ms }, a.d);
    if (!(await C.wait(1300))) return false;
  }
  C.pose(a, STAND, a.d);
  return fade;
}

// ---- one pass of the group, over the cards (or along the bottom edge)
// Nobody sets out, or leaves a card, sooner after the one in front than they
// walk behind: after a stall of the page, when several are due at once, each
// waits its turn, so that they never go on one on top of the other. A
// workaround for a shared fault (#167): it goes once the shared group walk
// keeps its members apart after a stall.
function inTurn(C, M, late) {
  const left = M.map(() => ({}));
  return async (m, g = -1) => { // g: the card it leaves, -1 the start
    const i = M.indexOf(m);
    while (i && left[i - 1][g] == null) if (!(await C.wait(30))) return false;
    const due = i ? left[i - 1][g] + late(i) - late(i - 1) - performance.now() : 0;
    if (due > 50) {
      C.pose(m.a, STAND);
      if (!(await C.wait(due))) return false;
    }
    left[i][g] = performance.now();
    return true;
  };
}
async function groupWalk(X, crowd) {
  const { run, S, P, D } = X, { side } = P, dusk = P.scene === "passing";
  const want = new Set(crowd ? crowd.data.spots.map((s) => s.el) : []);
  const legs = routeVia(run, { side, room: ROOM, max: 4, want }), behind = spacing(S, P);
  // the people by the way turn to where the group comes from
  if (crowd) for (const s of crowd.data.spots) { const k = legOnCard(legs, s.el); pose(crowd, s, STAND, (k < 0 ? side : legDir(legs[k])) > 0); }
  return castPass(run, { side, legs, speed: P.speed, cycle: P.cycle, jump: JUMP }, async (C) => {
    if (P.group.length) {
      const M = P.group.map((k) => person(X, C, k)), late = (i) => (behind[i] / P.speed) * 1000, turn = inTurn(C, M, late);
      M.forEach((m) => X.walking.add(m));
      inStep(X, C);
      byTheWay(X, C, M[0], crowd, behind[behind.length - 1]);
      await groupPass(C, legs, M, {
        side, edge: EDGE, lag: late, stand: STAND, maxMs: 60000, legEnd: turn, beat: "each",
        stops: [{ leg: 0, x: (legs || [edgeLeg(side, EDGE)])[0].x0, action: (m) => turn(m) }],
        // the evening has seen the group once its leader is on the last card
        legStart: (m, g) => { if (dusk && m === M[0] && (!legs || g === legs.length - 1)) diaryMark(D, "passed"); },
      });
      if (C.halted || !dusk) return;
      if (crowd) for (const s of crowd.data.spots) goHome(X, crowd, s);
    }
    if (P.last) await lastDrum(X, C, legs);
  });
}

// ---- the street at rest (dusk, once the last drum is gone): someone walks
// home at an easy pace and stops a moment in the light of the lamp
async function walkHome(X, lamp) {
  const { run, P, D } = X, { side } = P, s = lamp && lamp.data.spots[0];
  const legs = routeVia(run, { side, room: ROOM, max: 3, want: new Set(s ? [s.el] : []) }), k = s ? legOnCard(legs, s.el) : -1;
  return castPass(run, { side, legs, speed: P.speed, cycle: P.cycle, jump: JUMP }, (C) => {
    const m = person(X, C, P.home, "homeward");
    diaryMark(D, "homes", (D.st.homes || 0) + 1);
    const stops = k < 0 ? [] : [{ leg: k, x: onLeg(legs[k], s.cx - legDir(legs[k]) * 22), action: () => C.wait(2200) }];
    return groupPass(C, legs, [m], { side, edge: EDGE, stops, stand: STAND, maxMs: 60000 });
  });
}

// ---- one sequence
// A decoration of the street that stands on no card in view (the page was
// scrolled away from it) leaves, so that a new one takes cards in view.
const lost = (d) => propLive(d) && !d.boxes.size;
async function play(run, ctx) {
  const S = sprites(), W = run.mc || (run.mc = { step: 0 }), D = diaryOf(run, "mcDate"), phone = innerWidth < 600;
  const P = plan(ctx, phone, W.step++, D.st);
  const X = { run, S, ctx, P, D, phone, look: LOOKS.of(ctx), walking: new Set() };
  if (!(await run.settle(1500))) return;
  // the lamp stands through the dusk sequences; by day there is none
  if (propLive(W.lamp) && (!P.lamp || lost(W.lamp))) await DECOR.retire(W.lamp);
  // people by the way only while there is a group to look at
  if (propLive(W.crowd) && (P.step !== "group" || lost(W.crowd) || W.crowd.data.spots.some((s) => s.gone))) await DECOR.retire(W.crowd);
  if (P.step !== "group") W.crowd = null;
  else if (!propLive(W.crowd)) W.crowd = crowdOn(X, P.side);
  else if (W.look !== lookKey(ctx)) DECOR.redraw(W.crowd);
  W.look = lookKey(ctx);
  if (W.crowd) W.crowd.data.spots.forEach((s) => { s.greeted = false; });
  if (P.lamp && !propLive(W.lamp)) W.lamp = lampOn(X, W.crowd);
  if (!(await run.sleep(500))) return;
  if (P.step === "rest") await walkHome(X, propLive(W.lamp) ? W.lamp : null);
  else await groupWalk(X, W.crowd);
  // at dusk the street lies empty a while under the lamp, longer once it rests
  await run.sleep(P.step === "rest" ? 7000 : P.lamp ? 4000 : 900);
}

defineSeason({
  id: "mi-careme-fr",
  name: "La Mi-Carême",
  since: "0.3.4",
  cultures: ["france"],
  region: "Guadeloupe",
  date: DATE.westernEaster(-24), // the Thursday of the third week of Lent
  parts: { lead: { days: 0 }, day: { phases: ["afternoon", "dusk"] }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "a drummer", select: '[data-sf-actor="drummer"]' },
    decor: { name: "the people by the way", id: "mc-crowd", min: 1 },
  },
  internals: { ART, MC_PAL, HOMEWARD, CONCH, PEOPLE, FRAMES, TURNS, PHONE_GROUP, STRIDE, FOOT, LIFT, STROKE, STEP_A, STEP_B, WALK, JUMP, STAND, BEAT_A, BEAT_B, figure, sheet, sceneOf, plan, grip, sprites },
});
} // end of the show's own code
}

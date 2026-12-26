// Skyfolk 0.3.3, show file "pinksterbruidjes-nl": built from src/seasons/pinksterbruidjes-nl.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "pinksterbruidjes-nl";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, WILD, actorAt, arcFrames, blankFirst, boxesOf, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, firstBox, frameEl, frameHtml, grid, groupPass, hl, lazyArt, line, onCardEl, out, ownCard, pickCard, propLive, px, rise, routeVia, setFrame, shown, smallHours, stamp, steadyGlowHtml, sway, westernEaster, windOf } = K;
{ // the show's own code
// pinksterbruidjes-nl: the Whit brides of Borne (Friday to Whit Sunday; Overijssel): girls in white dance hand in hand in a ring, behind a girl called Rosa under a flowered arch, and at last under the Whitsun crown (lead-up: the arches bound with conifer, the rehearsal in a hall)
//
// Children leading a dance: no veil, groom or bouquet, no rite, no band or
// person named. Scenes (their names are the about file's):
//   Friday    bare (iron arches and the hoop waiting, a cat) · dusk and
//             evening: bind (indoors, two grown-ups wind conifer round them)
//   Saturday  morning: practice (in a hall, everyday clothes, one girl tries
//             a white dress) · else ready (in the hall, a green arch, the hoop
//             and the dresses hanging)
//   Sunday    small hours: ready · dawn: flowers (in the hall, flowers and
//             blown eggs go on) · morning: street (the Rosa comes under the carried arch, the
//             ring, a bell, sweets) · afternoon: row (the long row walks
//             on) then square (the great ring under the crown, the public
//             joins) · dusk, night: crown (over the empty square)
// Weather: ponchos and a wait for the shower to pass in rain, warm capes in
// cold and snow, both sourced; the show's own: the roof and the canvas the
// girls stand under, only waiting in a storm, the arch held with both hands
// and the eggs swinging in wind, the row resting under a tree in heat.
// Without a card for the stage the part's own people walk along the bottom
// edge of the screen (walkersOf).

// ---- art
const PB_PAL = {
  ...PAL,
  G: "#2f6b39", // conifer
  L: "#6fae5c", // conifer tips
  m: "#e25c9c", // pink flower
  h: "#dba54a", // fair hair
  z: "#7d848d", // iron
  Z: "#b9bfc4", // stone, lace shade
  q: "#a4553c", // brick, roof
  c: "#b5413a", // warm cape
  p: "#7fc4ee", // poncho
  i: "#e6d6b4", // hall wall
  t: "#2a7f7a", // teal
  E: "#fbeed3", // a blown egg
  F: "#d3b88c", // its shaded side
  C: "#e9e2cf", // canvas
  D: "#c3b797", // its seams
  N: "#22325a", // a window at night
};
const HAIR = ["a", "h", "b", "l"];
const BLOOMS = ["r", "y", "m", "n", "v"];
// Everyday tops and skirts, for the Saturday practice.
const PLAIN = [["r", "u"], ["y", "t"], ["v", "b"], ["e", "d"]];

// A girl 9 x 15 with her top left at (cx - 4, top). o: view "front", "back"
// or "side" (dir 1 right, -1 left), hair, long (the Rosa's dress), plain (the
// everyday colours' index), bare (no flowers in her hair), wrap ("poncho" |
// "cape"), snow, step (0..3), sit (on the ground), arms: [left, right], each
// [x, y] of a hand (the arm drawn to it) or null (hanging); over: those arms
// drawn over the body.
function girl(g, cx, top, o = {}) {
  const hair = HAIR[(o.hair || 0) % HAIR.length];
  const view = o.view || "front", dir = o.dir || 1;
  const [bodice, skirt] = o.plain == null ? ["n", "n"] : PLAIN[o.plain % PLAIN.length];
  const P = (x, y, c) => px(g, x, top + y, c), H = (a, b, y, c) => hl(g, a, b, top + y, c);
  const arm = (s, hand) => line(g, cx + s * 2, top + 6, hand[0], hand[1], "s");
  // arms first: the body lies over their upper ends
  [-1, 1].forEach((s, k) => {
    const hand = o.arms && o.arms[k];
    if (hand && !o.over) arm(s, hand);
    P(cx + s * 2, 6, bodice);
    if (!hand) { P(cx + s * 2, 7, "s"); P(cx + s * 2, 8, "s"); }
  });
  // a round head of hair
  H(cx - 1, cx + 1, 0, hair);
  for (let y = 1; y <= 4; y++) H(cx - 2, cx + 2, y, hair);
  if (view === "front") {
    for (let y = 2; y <= 4; y++) H(cx - 1, cx + 1, y, "s");
    P(cx - 1, 3, "k"); P(cx + 1, 3, "k");
    if ((o.hair || 0) % 2) { P(cx - 2, 5, hair); P(cx + 2, 5, hair); }
  } else if (view === "side") {
    for (let y = 2; y <= 4; y++) H(cx - (dir < 0 ? 2 : 0), cx + (dir < 0 ? 0 : 2), y, "s");
    P(cx + dir, 3, "k");
    P(cx - 2 * dir, 5, hair); P(cx - dir, 5, hair);
  } else {
    H(cx - 1, cx + 1, 5, hair);
  }
  // small flowers set into the hair, inside its round outline: never points
  // that stand up from it (they read as a crown)
  if (!o.bare) {
    const [b1, b2] = [["m", "y"], ["r", "n"], ["y", "m"], ["m", "n"]][(o.hair || 0) % 4];
    if (view === "back") { P(cx - 1, 1, b1); P(cx, 1, b1); P(cx + 2, 2, b2); P(cx + 2, 3, b2); P(cx + 1, 1, "L"); }
    else {
      const d = view === "side" ? -dir : 1;
      P(cx + d * 2, 2, b1); P(cx + d * 2, 3, b1); P(cx + d, 1, b2); P(cx, 1, b2); P(cx + d * 2, 1, "L");
      if (view === "front") P(cx - 2, 2, b1);
    }
  }
  if (o.snow) { H(cx - 1, cx + 1, 0, "n"); P(cx - 2, 1, "n"); }
  if (view !== "back") P(cx, 5, "s");
  for (let y = 6; y <= 8; y++) H(cx - 1, cx + 1, y, bodice);
  H(cx - 1, cx + 1, 9, o.plain == null ? "g" : skirt);
  const s = o.step || 0;
  if (o.sit) {
    // the skirt spread on the grass, the legs out in front
    H(cx - 2, cx + 2, 10, skirt); H(cx - 4, cx + 4, 11, skirt); H(cx - 4, cx + 4, 12, skirt);
    P(cx + dir * 5, 12, "s"); P(cx + dir * 6, 12, "k"); P(cx + dir * 6, 11, "k");
  } else if (o.long) {
    // to the ground, trimmed with lace; the hem sways as she walks
    const w = s === 1 ? -1 : s === 3 ? 1 : 0;
    H(cx - 2, cx + 2, 10, "n"); H(cx - 2, cx + 2, 11, "n"); H(cx - 3, cx + 3, 12, "n");
    H(cx - 3 + w, cx + 3 + w, 13, "n"); H(cx - 4 + w, cx + 4 + w, 14, "n");
    for (const x of [-4, -2, 0, 2, 4]) P(cx + x + w, 14, "g");
    P(cx - 2, 12, "g"); P(cx, 12, "g"); P(cx + 2, 12, "g");
  } else {
    H(cx - 1, cx + 1, 10, skirt); H(cx - 2, cx + 2, 11, skirt); H(cx - 3, cx + 3, 12, skirt);
    const a = s === 1 ? -1 : 0, b = s === 3 ? 1 : 0;
    P(cx - 1 + a, 13, "s"); P(cx + 1 + b, 13, "s");
    P(cx - 1 + a, 14, "k"); P(cx + 1 + b, 14, "k");
  }
  if (o.wrap === "poncho") {
    H(cx - 2, cx + 2, 6, "p"); H(cx - 2, cx + 2, 7, "p"); H(cx - 3, cx + 3, 8, "p"); H(cx - 3, cx + 3, 9, "p");
    H(cx - 3, cx + 3, 10, "p"); P(cx, 6, "v"); P(cx - 2, 9, "g"); P(cx + 2, 8, "g");
  } else if (o.wrap === "cape") {
    // open in front, so the white dress shows
    H(cx - 2, cx + 2, 6, "c");
    for (let y = 7; y <= 9; y++) for (let x = -3; x <= 3; x++) if (view === "back" || (view === "front" ? Math.abs(x) > 1 : x * dir <= 0)) P(cx + x, y, "c");
    P(cx, 6, "y");
  }
  if (o.over && o.arms) [-1, 1].forEach((sd, k) => { if (o.arms[k]) arm(sd, o.arms[k]); });
}

// A grown-up 11 x 19, facing right. o: coat, legs, hair, skirt, arm (ARMS),
// step (0..3), holding (a colour pair: what is in the reaching hand), snow,
// shades, poncho (its hood up), umbrella (held up in the hand behind), and
// for the two players play ("accordion" | "horn") with beat 0 or 1.
function grownUp(g, x0, top, o) {
  const P = (x, y, c) => px(g, x0 + x, top + y, c), H = (a, b, y, c) => hl(g, x0 + a, x0 + b, top + y, c);
  const coat = o.poncho ? "p" : o.coat;
  H(3, 6, 0, o.hair); H(2, 7, 1, o.hair);
  for (let y = 2; y <= 4; y++) { H(2, 3, y, o.hair); H(4, 7, y, "s"); }
  if (o.skirt) P(2, 5, o.hair);
  P(6, 2, "k"); P(8, 3, "s"); H(4, 6, 5, "s");
  for (let y = 6; y <= 11; y++) H(3, 7, y, coat);
  H(3, 7, 12, o.legs);
  const f = o.step || 0, a = f === 1 ? -1 : f === 3 ? 1 : 0;
  if (o.skirt) {
    H(2, 7, 13, o.legs); H(2, 8, 14, o.legs); H(2, 8, 15, o.legs);
    for (const x of [4 - a, 6 + a]) { P(x, 16, "s"); P(x, 17, "s"); H(x, x + 1, 18, "k"); }
  } else {
    for (let y = 13; y <= 17; y++) { const k = y > 14 ? a : 0; H(3 - k, 4 - k, y, o.legs); H(6 + k, 7 + k, y, o.legs); }
    H(3 - a, 5 - a, 18, "k"); H(6 + a, 8 + a, 18, "k");
  }
  if (o.poncho) { H(2, 8, 9, "p"); H(2, 8, 10, "p"); H(1, 9, 11, "p"); H(1, 9, 12, "p"); H(3, 6, 0, "p"); H(2, 7, 1, "p"); for (let y = 2; y <= 5; y++) H(2, 3, y, "p"); P(3, 9, "g"); P(6, 11, "g"); }
  if (!o.play) {
    const hand = { wave: [9, 3], reach: [10, 5], give: [10, 8] }[o.arm];
    if (o.arm === "wave") { P(8, 6, coat); P(9, 5, coat); P(9, 4, "s"); P(9, 3, "s"); }
    else if (o.arm === "reach") { P(8, 7, coat); P(9, 6, coat); P(10, 5, "s"); }
    else if (o.arm === "give") { P(8, 8, coat); P(9, 8, coat); P(10, 8, "s"); }
    else { P(8, 7, coat); P(8, 8, coat); P(8, 9, coat); P(8, 10, "s"); }
    if (hand && o.holding) { const [x, y] = hand, [c1, c2] = o.holding; P(x, y - 1, c1); P(x + 1, y - 1, c2); P(x, y - 2, c2); P(x + 1, y - 2, c1); P(x - 1, y - 1, c1); }
  }
  if (o.umbrella) {
    // the canopy close over the head, the stick beside it down to the hand
    P(2, 7, coat); P(1, 6, coat); P(1, 5, "s");
    for (let y = -2; y <= 4; y++) P(1, y, "Z");
    H(1, 5, -6, "u"); H(-1, 7, -5, "v"); H(-2, 8, -4, "v"); H(-3, 9, -3, "u");
    P(2, -5, "u"); P(5, -5, "u"); P(1, -4, "u"); P(6, -4, "u");
  } else if (!o.play) { P(2, 7, coat); P(2, 8, coat); P(2, 9, coat); P(2, 10, "s"); }
  if (o.play === "accordion") {
    // two red end boxes with their keys, the dark pleats between
    const w = o.beat ? 8 : 7, x = 3;
    for (let y = 8; y <= 11; y++) for (let k = 0; k < w; k++) P(x + k, y, k < 2 || k >= w - 2 ? "r" : k % 2 ? "k" : "Z");
    P(x, 9, "n"); P(x, 10, "n"); P(x + w - 1, 9, "y"); P(x + w - 1, 10, "y");
    P(2, 8, coat); P(x - 1, 9, "s"); P(8, 7, coat); P(x + w, 9, "s");
  } else if (o.play === "horn") {
    // a brass horn at the mouth, lifted on the beat
    const u = o.beat ? -1 : 0;
    H(9, 11, 4 + u, "y"); H(9, 10, 5 + u, "h"); P(12, 3 + u, "y"); P(12, 4 + u, "h"); P(12, 5 + u, "y"); P(12, 2 + u, "y"); P(12, 6 + u, "y");
    P(8, 7, coat); P(8, 6, coat); P(9, 6 + u, "s"); P(2, 7, coat); P(2, 8, coat); P(3, 9, coat); P(2, 9, coat);
  }
  if (o.snow) { H(3, 6, 0, "n"); H(2, 4, 1, "n"); P(3, 6, "n"); }
  if (o.shades) H(5, 8, 2, "k");
}
// The frames of a grown-up: the walk 0..3, then one per arm; branch and
// bloom: reaching with a twig of conifer, with a flower.
const ARMS = ["down", "wave", "reach", "give", "branch", "bloom"];
const armFrame = (arm) => 4 + ARMS.indexOf(arm);
const HOLD = { branch: ["G", "L"], bloom: ["m", "y"] };
// What a grown-up wears for the weather; rain: an umbrella for the neighbour,
// a poncho for those who need both hands.
const LOOK = ["", "-snow", "-hot", "-rain"];
const FOLK = {
  neighbour: { coat: "e", legs: "u", hair: "b", skirt: true },
  folkA: { coat: "u", legs: "k", hair: "a" },
  folkB: { coat: "r", legs: "b", hair: "h", skirt: true },
  leader: { coat: "t", legs: "k", hair: "l" },
};
const PLAYERS = { accordion: { coat: "t", legs: "k", hair: "z" }, horn: { coat: "d", legs: "k", hair: "a" } };
const lookOf = (look, umbrella) => ({ snow: look === "-snow", shades: look === "-hot", poncho: look === "-rain" && !umbrella, umbrella: look === "-rain" && umbrella });
function adultFrames(who, look) {
  const umbrella = who === "neighbour" && look === "-rain";
  const [w, h, dx] = umbrella ? [15, 25, 3] : [13, 19, 1];
  const one = (o) => { const g = grid(w, h); grownUp(g, dx, h - 19, { ...FOLK[who], ...lookOf(look, umbrella), ...o }); return out(g); };
  return [0, 1, 2, 3].map((step) => one({ step })).concat(ARMS.map((arm) => one(HOLD[arm] ? { arm: "reach", holding: HOLD[arm] } : { arm })));
}
const playerFrames = (who, look) => [0, 1].map((beat) => {
  const g = grid(14, 19);
  grownUp(g, 0, 0, { ...PLAYERS[who], ...lookOf(look, false), play: who, beat });
  return out(g);
});

// A grown-up in the ring, 9 x 19 with the top left at (cx - 4, top), seen from the
// front, the back or the side. k: which of the three. o: view, dir, arms
// (both hands, as girl's), wrap, snow, shades, step.
const JOINERS = [
  { coat: "u", legs: "k", hair: "a" },
  { coat: "e", legs: "d", hair: "h", skirt: true },
  { coat: "l", legs: "b", hair: "Z" },
];
function joiner(g, cx, top, k, o) {
  const J = JOINERS[k % JOINERS.length], view = o.view, dir = o.dir;
  const P = (x, y, c) => px(g, cx + x, top + y, c), H = (a, b, y, c) => hl(g, cx + a, cx + b, top + y, c);
  const coat = o.wrap === "poncho" ? "p" : J.coat;
  [-1, 1].forEach((s, j) => { line(g, cx + s * 3, top + 7, o.arms[j][0], o.arms[j][1], coat); P(o.arms[j][0] - cx, o.arms[j][1] - top, "s"); });
  // the head, round, the hair by whose it is
  H(-1, 1, 0, J.hair);
  for (let y = 1; y <= 4; y++) H(-2, 2, y, J.hair);
  if (view === "front") {
    H(-1, 1, 2, "s"); H(-1, 1, 3, "s"); H(-1, 1, 4, "s");
    if (!J.skirt) { P(-2, 4, "s"); P(2, 4, "s"); P(-2, 3, "s"); P(2, 3, "s"); }
    P(-1, 3, "k"); P(1, 3, "k");
    if (o.shades) H(-2, 2, 3, "k");
  } else if (view === "side") {
    for (let y = 2; y <= 4; y++) for (let x = 0; x <= 2; x++) P(x * dir, y, "s");
    P(dir, 3, "k");
    if (!J.skirt) P(-2 * dir, 4, "s");
    if (o.shades) { P(0, 3, "k"); P(dir, 3, "k"); P(2 * dir, 3, "k"); }
  } else if (!J.skirt) { H(-1, 1, 4, "s"); }
  if (o.wrap === "poncho" && view !== "front") { H(-1, 1, 0, "p"); H(-2, 2, 1, "p"); for (let y = 2; y <= 4; y++) for (let x = -2; x <= 2; x++) if (view === "back" || x * dir < 0) P(x, y, "p"); }
  else if (o.wrap === "poncho") { H(-1, 1, 0, "p"); H(-2, 2, 1, "p"); for (let y = 2; y <= 4; y++) { P(-2, y, "p"); P(2, y, "p"); } }
  H(-1, 1, 5, view === "back" && J.skirt ? J.hair : "s");
  // shoulders wider than the waist, a light collar
  H(-2, 2, 6, coat); H(-3, 3, 7, coat);
  for (let y = 8; y <= 11; y++) H(-2, 2, y, coat);
  if (view !== "back" && o.wrap !== "poncho") P(0, 6, "n");
  if (o.wrap === "cape") { H(-2, 2, 6, "c"); P(view === "side" ? dir : 1, 7, "c"); }
  H(-2, 2, 12, J.legs);
  const a = o.step === 1 ? 1 : 0, b = o.step === 3 ? 1 : 0;
  if (J.skirt) {
    H(-3, 3, 13, J.legs); H(-3, 3, 14, J.legs); H(-3, 3, 15, J.legs);
    P(-1, 16, "s"); P(1, 16, "s"); P(-1, 17, "s"); P(1, 17, "s");
  } else for (let y = 13; y <= 17; y++) { H(-2, -1, y, J.legs); H(1, 2, y, J.legs); }
  H(-2 - a, -1 - a, 18, "k"); H(1 + b, 2 + b, 18, "k");
  if (o.wrap === "poncho") { H(-3, 3, 9, "p"); H(-3, 3, 10, "p"); H(-3, 3, 11, "p"); P(-2, 9, "g"); P(1, 11, "g"); }
  if (o.snow) { H(-1, 1, 0, "n"); P(-2, 1, "n"); P(-1, 1, "n"); P(-3, 7, "n"); P(3, 7, "n"); }
}

// The ring: n places on an ellipse, hands joined between neighbours, drawn
// back to front. every: each nth place is a grown-up (the public joining).
// kind: { n, rx, ry, every, period (places after which it looks the same) }
const RINGS = {
  small: { n: 6, rx: 23, ry: 8, period: 3 },
  great: { n: 10, rx: 38, ry: 10, period: 5 },
  joined: { n: 12, rx: 40, ry: 10, period: 12, every: 4 },
  practice: { n: 5, rx: 19, ry: 7, period: 5, plain: true },
};
const RING_STEPS = 3; // frames per place of turn
const ringSize = (k) => { const r = RINGS[k]; return { w: 2 * r.rx + 13, h: 2 * r.ry + (r.every ? 21 : 18) }; };
function ringFrames(kind, wrap, snow, shades) {
  const r = RINGS[kind], { w, h } = ringSize(kind), count = r.period * RING_STEPS;
  const cx = (w - 1) / 2, base = h - 1 - r.ry - 14;
  return Array.from({ length: count }, (_, f) => {
    const g = grid(w, h);
    const who = Array.from({ length: r.n }, (_, i) => {
      // half a place off, so no girl stands exactly behind another
      const a = (2 * Math.PI * (i + 0.5 * (r.n % 4 === 2 ? 0 : 1) + f / RING_STEPS)) / r.n;
      const x = Math.round(cx + r.rx * Math.cos(a)), y = Math.round(base + r.ry * Math.sin(a));
      const grown = !!(r.every && i % r.every === r.every - 1);
      return { i, x, y, s: Math.sin(a), c: Math.cos(a), grown, hop: (i + f) % 2 };
    });
    const hands = who.map((p, k) => {
      const q = who[(k + 1) % r.n];
      return [Math.round((p.x + q.x) / 2), Math.round((p.y + q.y) / 2) + 9];
    });
    const sides = who.map((p, k) => {
      const two = [hands[k], hands[(k + r.n - 1) % r.n]];
      return two[0][0] < two[1][0] ? two : [two[1], two[0]];
    });
    for (const p of who.slice().sort((a, b) => a.y - b.y)) {
      const top = p.y - p.hop, k = p.i;
      const o = { view: p.s > 0.6 ? "back" : p.s < -0.35 ? "front" : "side", dir: p.c > 0 ? -1 : 1, wrap, snow, step: p.hop ? 1 : 3, arms: sides[k] };
      if (p.grown) joiner(g, p.x, top - 4, Math.floor(k / r.every), { ...o, shades });
      else girl(g, p.x, top, { ...o, hair: k % r.period, bare: r.plain, plain: r.plain ? k : null });
    }
    return out(g);
  });
}

// The arch wound with green and flowers: a half ellipse rx by ry round
// (cx, base) on two legs, `legs` long.
// stage 0 bare iron, 1 half wound, 2 green, 3 with flowers.
function archLine(g, cx, base, rx, ry, stage, legs) {
  const pts = [];
  for (let y = base + legs; y > base; y--) pts.push([cx - rx, y]);
  const steps = rx * 5;
  for (let i = 0; i <= steps; i++) {
    const a = Math.PI - (i / steps) * Math.PI;
    pts.push([Math.round(cx + rx * Math.cos(a)), Math.round(base - ry * Math.sin(a))]);
  }
  for (let y = base + 1; y <= base + legs; y++) pts.push([cx + rx, y]);
  pts.forEach(([x, y], i) => {
    const wound = stage >= 2 || (stage === 1 && i > pts.length / 2);
    if (!wound) { px(g, x, y, "z"); return; }
    px(g, x, y, "G"); px(g, x + 1, y, "G"); px(g, x, y + 1, "G"); px(g, x - 1, y, (i % 5) < 2 ? "L" : "G");
  });
  if (stage === 3) {
    let k = 0;
    for (let i = 3; i < pts.length - 2; i += 6) {
      const [x, y] = pts[i], c = BLOOMS[k++ % BLOOMS.length];
      px(g, x, y, c); px(g, x + 1, y, c); px(g, x, y + 1, c); px(g, x + 1, y + 1, "y");
    }
  }
}
const ARCH_W = 30, ARCH_H = 30;
const archFrames = () => [0, 1, 2, 3].map((stage) => {
  const g = grid(ARCH_W, ARCH_H);
  archLine(g, 14, 13, 11, 11, stage, 16);
  return out(g);
});

// The arch group, 41 x 26: the arch's two legs beside the two carriers, each
// with a raised hand on hers, and the Rosa under it. Frames: walk 0..3, jump
// 4, slip 5, the Rosa's own dance 6..9 (she turns round; 6 also stands), 10
// one carrier holds her free hand out. grip: both hands on the leg (wind).
const GROUP_W = 41, GROUP_H = 26, GROUP_CX = 20, ARCH_LEG = 9, CARRIER = 15;
const GF = { stand: 6, turn: 6, take: 10 };
const HANDS = { up: 4, low: 8 }; // the rows of the hands on the leg, from a carrier's top
function groupFrames(wrap, snow, grip) {
  const top = GROUP_H - 15, cx = GROUP_CX;
  return [0, 1, 2, 3, 1, 3, 0, 0, 0, 0, 0].map((step, f) => {
    const g = grid(GROUP_W, GROUP_H), walks = f < 6, turn = walks || f === GF.take ? 0 : f - GF.turn;
    const rosa = walks ? { view: "side", dir: 1 } : [{ view: "front" }, { view: "side", dir: 1 }, { view: "back" }, { view: "side", dir: -1 }][turn];
    girl(g, cx, top - (f === 4 || turn % 2 ? 1 : 0), { ...rosa, hair: 0, long: true, wrap, snow, step: walks ? step : 0, arms: walks || turn % 2 ? null : [[cx - 5, top + 8], [cx + 5, top + 8]] });
    archLine(g, cx, top + 2, ARCH_LEG, 11, 3, 7);
    for (const s of [-1, 1]) {
      const c = cx + s * CARRIER, near = [cx + s * ARCH_LEG, top + HANDS.up];
      const far = f === GF.take && s > 0 ? [c + s * 5, top + 6] : grip ? [cx + s * ARCH_LEG, top + HANDS.low] : null;
      girl(g, c, top, { view: "side", dir: walks ? 1 : -s, hair: s < 0 ? 1 : 2, wrap, snow, step: s < 0 ? step : (step + 2) % 4, over: true, arms: s < 0 ? [far, near] : [near, far] });
      px(g, near[0] + s, near[1], "s");
      if (grip && far && far[0] === near[0]) px(g, far[0] + s, far[1], "s");
    }
    return out(g);
  });
}
// Three girls in the row, hand in hand, walking to the right; their outer
// hands reach the edges, where the next three take them.
const TRIO_W = 33, TRIO_H = 17;
function trioFrames(wrap, snow, o = {}) {
  return [0, 1, 2, 3, 1, 3].map((step, f) => {
    const g = grid(TRIO_W, TRIO_H), top = TRIO_H - 15, hy = top + 8;
    [5, 16, 27].forEach((x, k) => {
      girl(g, x, top - ((step + k) % 2 ? 1 : 0), {
        view: "side", dir: 1, hair: k + (o.hair || 1), wrap, snow, step: (step + k) % 4, plain: o.plain ? k : null, bare: o.plain,
        arms: [[x - 5, hy], [x + 5 + (k < 2 ? 1 : 0), hy - (f === 4 && k === 2 ? 3 : 0)]],
      });
    });
    return out(g);
  });
}

// The girl trying on her white dress at the rack, 13 x 17, arms held out.
function fittingRows() {
  const g = grid(13, 17);
  girl(g, 6, 2, { view: "front", hair: 1, bare: true, arms: [[1, 9], [11, 9]] });
  return out(g);
}

// The Whitsun crown, 44 x 26: ribbons to a hoop of green, flowers and blown
// eggs. stage 0 the bare hoop, 1 half wound, 2 green, 3 flowers and eggs.
// swing: the eggs one pixel left or right. hung: with its ribbons.
const CROWN_W = 44, CROWN_H = 26;
const EGG = [".EE.", "EEEE", "EEEF", "EEEF", ".FF."];
const EGGS_AT = [[4, 14], [12, 16], [20, 17], [28, 16], [36, 14]]; // each egg's top left
function crownRows(stage, swing = 0, hung = true) {
  let g = grid(CROWN_W, CROWN_H);
  const cx = 21.5, cy = 11, rx = 19, ry = 5;
  if (hung) for (const [x, y] of [[4, 10], [39, 10], [22, 6]]) line(g, 22, 0, x, y, stage < 2 ? "z" : "G");
  const steps = 140;
  for (let i = 0; i < steps; i++) {
    const a = (i / steps) * 2 * Math.PI, x = Math.round(cx + rx * Math.cos(a)), y = Math.round(cy + ry * Math.sin(a));
    const wound = stage >= 2 || (stage === 1 && i < steps / 2);
    if (!wound) { px(g, x, y, "z"); continue; }
    px(g, x, y - 1, i % 7 < 3 ? "L" : "G"); px(g, x, y, "G"); px(g, x, y + 1, "G");
  }
  if (stage === 3) {
    [3, 15, 28, 41, 54, 67, 80, 93, 106, 118, 130].forEach((i, k) => {
      const a = (i / steps) * 2 * Math.PI, x = Math.round(cx + rx * Math.cos(a)), y = Math.round(cy + ry * Math.sin(a)), c = BLOOMS[k % BLOOMS.length];
      px(g, x, y - 1, c); px(g, x - 1, y, c); px(g, x + 1, y, c); px(g, x, y + 1, c); px(g, x, y, "y");
    });
    // a thread from the hoop to each egg, rounded and shaded on one side
    for (const [x, y] of EGGS_AT) { px(g, x + 1, y + 1, "k"); px(g, x + 1 + swing, y + 2, "k"); g = stamp(out(g), EGG, x + swing, y + 3).map((r) => [...r]); }
  }
  return out(g);
}
// The crown's frames: stages 0..3, then dressed with the eggs left, right.
const crownFrames = () => [0, 1, 2, 3].map((s) => crownRows(s)).concat([crownRows(3, -1), crownRows(3, 1)]);
const hoopFrames = () => [0, 1, 2, 3].map((s) => crownRows(s, 0, false));

// The dark outline drawn into the rows themselves (for halves that must meet
// without one between them).
const ringed = (rows) => rows.map((row, y) => [...row].map((ch, x) => (ch === "." && [rows[y - 1] && rows[y - 1][x], rows[y + 1] && rows[y + 1][x], row[x - 1], row[x + 1]].some((n) => n && n !== ".") ? "o" : ch)).join(""));

// The square's two posts, W art px wide, drawn as a left and a right half (a
// sprite is at most 120 px wide): a thin cord sagging between them, or in
// rain a sheet of canvas over the whole square, the crown hanging under it.
const SQUARE_W = 134, SQUARE_H = 66;
function posts(canvas) {
  const g = grid(SQUARE_W, SQUARE_H), mid = SQUARE_W / 2;
  for (const x of [2, SQUARE_W - 4]) {
    for (let y = 2; y < SQUARE_H; y++) { px(g, x, y, "b"); px(g, x + 1, y, "a"); }
    hl(g, x - 1, x + 2, 1, "a");
  }
  const sag = (x) => 2 + Math.round(2 * (1 - ((x - mid) / mid) ** 2));
  if (canvas) for (let x = 1; x < SQUARE_W - 1; x++) for (let y = sag(x) - 1; y <= sag(x) + 2; y++) px(g, x, y, y > sag(x) + 1 || x % 22 === 0 ? "D" : "C");
  const rows = ringed(out(g)).map((r) => [...r]);
  if (!canvas) for (let x = 4; x < SQUARE_W - 4; x++) px(rows, x, sag(x), "a");
  return [out(rows).map((row) => row.slice(0, mid)), out(rows).map((row) => row.slice(mid))];
}
// A house front with a door, 22 x 34: 0 shut, 1 open.
function doorRows(open) {
  const g = grid(22, 34);
  for (let y = 0; y < 8; y++) hl(g, 10 - y - 2 < 0 ? 0 : 10 - y - 2, 11 + y + 2 > 21 ? 21 : 11 + y + 2, y + 1, "q");
  for (let y = 9; y < 34; y++) hl(g, 1, 20, y, y % 4 === 0 ? "d" : "q");
  for (let y = 14; y < 34; y++) hl(g, 5, 16, y, open ? "k" : "u");
  hl(g, 4, 17, 13, "n");
  for (let y = 14; y < 34; y++) { px(g, 4, y, "n"); px(g, 17, y, "n"); }
  if (open) { for (let y = 14; y < 34; y++) { px(g, 5, y, "u"); px(g, 6, y, "u"); } }
  else { px(g, 14, 24, "y"); for (let y = 16; y <= 20; y++) hl(g, 8, 13, y, "g"); }
  px(g, 2, 23, "y"); px(g, 2, 24, "a"); // the bell, on the girls' side
  return out(g);
}
// A porch roof on two posts over the ring and the arch group in the rain, as
// tall as the street's box.
const ROOF_W = 104;
function roofRows(h) {
  const g = grid(ROOF_W, h);
  for (let y = 0; y < 4; y++) hl(g, 3 - y, ROOF_W - 4 + y, y, y === 3 ? "d" : "q");
  for (let x = 6; x < ROOF_W - 4; x += 8) { px(g, x, 1, "d"); px(g, x + 4, 2, "d"); }
  for (let y = 4; y < h; y++) { px(g, 1, y, "a"); px(g, ROOF_W - 2, y, "a"); }
  return out(g);
}
// A rack of white dresses, 22 x 24.
function rackRows() {
  const g = grid(22, 24);
  hl(g, 0, 21, 1, "a");
  for (let y = 1; y < 24; y++) { px(g, 0, y, "a"); px(g, 21, y, "a"); }
  for (const x of [5, 11, 17]) {
    px(g, x, 2, "z"); px(g, x, 3, "z");
    for (let y = 4; y <= 7; y++) hl(g, x - 1, x + 1, y, "n");
    px(g, x - 2, 4, "n"); px(g, x + 2, 4, "n");
    hl(g, x - 1, x + 1, 8, "g");
    for (let y = 9; y <= 17; y++) { const w = y < 11 ? 1 : 2; hl(g, x - w, x + w, y, "n"); }
    px(g, x - 1, 17, "Z"); px(g, x + 1, 17, "Z");
  }
  return out(g);
}
// The hall: a wall with windows, a lamp and a floor, W art px wide; night:
// the panes dark.
const HALL_W = 108, HALL_H = 44;
function hallRows(night) {
  const g = grid(HALL_W, HALL_H);
  for (let y = 0; y < HALL_H - 4; y++) hl(g, 0, HALL_W - 1, y, "i");
  for (let y = HALL_H - 4; y < HALL_H; y++) hl(g, 0, HALL_W - 1, y, y === HALL_H - 4 ? "a" : "l");
  for (const x of [12, 80]) {
    for (let y = 5; y <= 18; y++) hl(g, x, x + 15, y, y === 5 || y === 18 ? "a" : night ? "N" : "g");
    for (let y = 5; y <= 18; y++) { px(g, x, y, "a"); px(g, x + 8, y, "a"); px(g, x + 15, y, "a"); }
  }
  for (let y = 0; y <= 3; y++) px(g, 53, y, "k");
  hl(g, 50, 56, 4, "k"); hl(g, 51, 55, 5, "y");
  return out(g);
}
// A trestle table, 36 x 10.
function trestleRows() {
  const g = grid(36, 10);
  hl(g, 0, 35, 0, "l"); hl(g, 0, 35, 1, "b");
  for (const x of [4, 28]) { line(g, x + 2, 2, x, 9, "a"); line(g, x + 2, 2, x + 4, 9, "a"); }
  return out(g);
}
// A heap of conifer branches, 14 x 7.
function branchRows() {
  const g = grid(14, 7);
  for (let i = 0; i < 6; i++) { line(g, i * 2, 6, i * 2 + 4, 1 + (i % 3), "G"); px(g, i * 2 + 4, 1 + (i % 3), "L"); px(g, i * 2 + 1, 4, "L"); }
  hl(g, 1, 12, 6, "G");
  return out(g);
}
// The row resting in the heat, 112 x 52: a broad tree, six girls sitting in
// its shade, the Rosa under the arch set down beside them. sway: they look
// round at each other.
const REST_W = 112, REST_H = 52;
function restRows(sway) {
  const g = grid(REST_W, REST_H), gy = REST_H - 13;
  for (let y = 18; y < REST_H; y++) hl(g, 42 - (y > REST_H - 4 ? 1 : 0), 46 + (y > REST_H - 4 ? 1 : 0), y, y % 5 === 0 ? "a" : "b");
  line(g, 42, 27, 30, 17, "b"); line(g, 46, 27, 60, 17, "b");
  for (const [cx, cy, rx, ry] of [[24, 13, 24, 9], [86, 13, 25, 9], [55, 10, 32, 10]]) for (let y = -ry; y <= ry; y++) {
    const w = Math.round(rx * Math.sqrt(1 - (y / (ry + 0.5)) ** 2));
    for (let x = cx - w; x <= cx + w; x++) px(g, x, cy + y, (x * 7 + (cy + y) * 5) % 11 === 0 ? "G" : (x * 5 + (cy + y) * 3) % 17 === 0 ? "L" : "e");
  }
  const arch = grid(ARCH_W, 26);
  archLine(arch, 14, 12, 10, 10, 3, 13);
  const h = stamp(out(g), out(arch), 50, REST_H - 26).map((r) => [...r]);
  girl(h, 64, REST_H - 15, { view: "front", hair: 0, long: true });
  [5, 18, 31, 85, 97, 107].forEach((x, k) => girl(h, x, gy, { view: k % 2 === (sway ? 1 : 0) ? "side" : "front", dir: k < 3 ? 1 : -1, hair: k + 1, sit: true }));
  return out(h);
}
// A cat, facing right: sitting, 12 x 10 (tail low, tail up); walking, 15 x 9.
function catRows(tail) {
  const g = grid(12, 10);
  px(g, 7, 0, "z"); px(g, 10, 0, "z");
  for (let y = 1; y <= 3; y++) hl(g, 7, 10, y, "z");
  px(g, 8, 2, "k"); px(g, 10, 2, "k");
  for (let y = 4; y <= 8; y++) hl(g, y < 6 ? 4 : 3, 9, y, "z");
  hl(g, 3, 9, 9, "z"); px(g, 8, 6, "n"); px(g, 8, 7, "n"); px(g, 7, 9, "n"); px(g, 9, 9, "n");
  if (tail) { px(g, 2, 8, "z"); px(g, 1, 7, "z"); px(g, 1, 6, "z"); px(g, 1, 5, "z"); px(g, 2, 4, "z"); }
  else { px(g, 2, 9, "z"); px(g, 1, 9, "z"); px(g, 0, 8, "z"); px(g, 0, 7, "z"); }
  return out(g);
}
function catWalkRows(step) {
  const g = grid(15, 9), k = [0, 1, 0, -1][step];
  px(g, 10, 0, "z"); px(g, 13, 0, "z");
  for (let y = 1; y <= 3; y++) hl(g, 10, 13, y, "z");
  px(g, 13, 2, "k"); px(g, 14, 3, "z");
  for (let y = 3; y <= 5; y++) hl(g, 3, 11, y, "z");
  hl(g, 5, 9, 5, "n");
  px(g, 2, 3, "z"); px(g, 1, 2, "z"); px(g, 1, 1, "z"); px(g, step % 2 ? 0 : 1, 0, "z");
  for (const [x, d] of [[3, k], [5, -k], [9, k], [11, -k]]) { px(g, x, 6, "z"); px(g, x + d, 7, "z"); px(g, x + d, 8, "n"); }
  return out(g);
}
const NOTE = ["..yy.", "..y.y", "..y..", "..y..", "yyy..", "yy..."];
const BELL = ["y...y", ".y.y.", ".....", ".y.y.", "y...y"];
const TREAT = [["rr.", "rrr", ".rr"], [".ee", "yyy", "yy."], [".y.", "yly", ".y."]]; // a sweet, a fruit, a coin

// Each scene's box, art px.
const STAGE = {
  bare: [114, 34], bind: [HALL_W, HALL_H], practice: [HALL_W, HALL_H], ready: [HALL_W, HALL_H],
  flowers: [HALL_W, HALL_H], street: [138, 42], row: [REST_W, REST_H], square: [SQUARE_W, SQUARE_H], crown: [SQUARE_W, SQUARE_H],
};
const RING_KEYS = Object.keys(RINGS);
const WRAPS = ["none", "poncho", "cape", "capeSnow"];
const wrapArgs = (w) => [w === "none" ? null : w === "poncho" ? "poncho" : "cape", w === "capeSnow"];
const each = (keys, make) => Object.fromEntries(keys.flatMap(make).map(([k, frames, o]) => [k, { frames, pal: PB_PAL, ...o }]));
// The girls in one of the WRAPS, the grown-ups in one of the LOOKS, and the
// rest: painted apart, so a window paints only what its weather needs.
const GIRLS = Object.fromEntries(WRAPS.map((w) => [w, each([wrapArgs(w)], (a) => [
  ...["small", "great", "joined"].map((k) => [`ring-${k}-${w}`, ringFrames(k, ...a)]),
  [`group-${w}`, groupFrames(...a, false)],
  [`grip-${w}`, groupFrames(...a, true)],
  [`trio-${w}`, trioFrames(...a)],
  [`trioB-${w}`, trioFrames(...a, { hair: 2 })],
  [`trioPlain-${w}`, trioFrames(...a, { plain: true })],
])]));
const ADULTS = Object.fromEntries(LOOK.map((l) => [l, each([l], () => [
  ...Object.keys(FOLK).map((who) => [who + l, adultFrames(who, l)]),
  ...Object.keys(PLAYERS).map((who) => [who + l, playerFrames(who, l)]),
  ...(l === "-hot" ? [["ring-joined-hot", ringFrames("joined", null, false, true)]] : []),
])]));
const THINGS = each([0], () => [
  ["ring-practice-none", ringFrames("practice")],
  ["arch", archFrames()],
  ["fitting", [fittingRows()]],
  ["crown", crownFrames()],
  ["hoop", hoopFrames()],
  ["ground", [0, 2].map((k) => hoopFrames()[k].slice(4, 18))], // lying on the ground: bare, green
  ["posts", posts(false), { ring: false }],
  ["canvas", posts(true), { ring: false }],
  ["door", [doorRows(false), doorRows(true)]],
  ["roof", [roofRows(STAGE.street[1])]],
  ["rack", [rackRows()]],
  ["hall", [hallRows(false), hallRows(true)]],
  ["trestle", [trestleRows()]],
  ["branches", [branchRows()]],
  ["rest", [restRows(false), restRows(true)]],
  ["cat", [catRows(false), catRows(true)]],
  ["catWalk", [0, 1, 2, 3].map(catWalkRows)],
  ["note", [NOTE]],
  ["bell", [BELL], { ring: false }],
  ["treat", TREAT],
]);
const ART = Object.assign({}, THINGS, ...Object.values(GIRLS), ...Object.values(ADULTS));
const things = lazyArt(THINGS);
const girls = Object.fromEntries(WRAPS.map((w) => [w, lazyArt(GIRLS[w])]));
const adults = Object.fromEntries(LOOK.map((l) => [l, lazyArt(ADULTS[l])]));
// The painted sprites for the looks L ({ wrap, look }).
const sprites = (L) => ({ ...things(), ...girls[L.wrap](), ...adults[L.look]() });

// ---- the story's choices (pure; unit-tested)
const SCENES = ["bare", "bind", "practice", "ready", "flowers", "street", "row", "square", "crown"];
const INDOORS = ["bind", "practice", "ready", "flowers"];
// The scene of a part, day and phase. opener: what plays first.
function sceneFor(ctx) {
  const c = cell(ctx); // 0 the small hours, 1 dawn, 2 morning, 3 afternoon, 4 dusk, 5 evening
  if (ctx.part === "lead" && !ctx.dayIndex) return { scene: c >= 4 ? "bind" : "bare" };
  if (ctx.part === "lead") return { scene: c === 2 ? "practice" : "ready" };
  if (c === 0) return { scene: "ready" };
  if (c === 1) return { scene: "flowers" };
  if (c === 2) return { scene: "street" };
  if (c === 3) return { opener: "row", scene: "square" };
  return { scene: "crown" };
}
// What the girls and the grown-ups wear for the weather (one of WRAPS, of LOOK).
function looksOf(ctx, indoor) {
  const fam = indoor ? "clear" : ctx.family, band = indoor ? "mild" : ctx.band, rain = fam === "rain" || fam === "storm";
  return {
    wrap: rain ? "poncho" : fam === "snow" ? "capeSnow" : band === "cold" || band === "freezing" ? "cape" : "none",
    look: rain ? "-rain" : fam === "snow" ? "-snow" : band === "hot" ? "-hot" : "",
  };
}
function plan(ctx) {
  const s = sceneFor(ctx), indoor = INDOORS.includes(s.scene), fam = indoor ? "clear" : ctx.family;
  const wait = WILD(fam), rain = fam === "rain" || fam === "storm", wind = windOf(ctx) >= 2 && !indoor;
  return {
    ...s,
    ...looksOf(ctx, indoor),
    indoor,
    roof: rain || wait, // a roof over the street's girls, a canvas over the square
    wait, // in a storm they only wait there; no row walks
    shower: fam === "rain", // first waits, then dances
    grip: wind, // the arch held with both hands
    swing: wind, // the eggs on the crown swing
    shade: ctx.band === "hot" && !indoor && !rain && !wait && fam !== "snow", // the row rests under a tree
    glow: fam === "fog" && !indoor,
    night: indoor && (evening(ctx) || smallHours(ctx)), // the hall's windows
  };
}
// Who walks along the bottom of the screen where no card holds the stage, in
// order, out of doors whatever the scene: the folklore members on Friday
// evening and at dawn, the leader and girls in everyday clothes on Saturday
// morning, the Rosa and the row on Whit Sunday from the morning, the
// neighbour alone in a storm, a cat when no one is about. → sprite names
function walkersOf(ctx) {
  const { scene, opener, grip, wait } = plan(ctx), { wrap, look } = looksOf(ctx, false);
  if (scene === "bind" || scene === "flowers") return [`folkA${look}`, `folkB${look}`];
  if (scene === "practice") return [`leader${look}`, `trioPlain-${wrap}`];
  if (scene === "street" || opener === "row") return wait ? [`neighbour${look}`] : [`${grip ? "grip" : "group"}-${wrap}`, `trio-${wrap}`, `trioB-${wrap}`, `trio-${wrap}`];
  return ["catWalk"];
}
// The name (data-sf-actor) of a walker's sprite.
const ACTORS = [["group", "rosa"], ["grip", "rosa"], ["trioPlain", "pupils"], ["trio", "row"], ["catWalk", "cat"], ["", "grownup"]];
const actorName = (sprite) => ACTORS.find(([k]) => sprite.startsWith(k))[1];

// ---- the stage: one decoration on a card, drawn from what the scene is at
const stageSize = (scene) => ({ w: STAGE[scene][0] * 2 + 4, h: STAGE[scene][1] * 2 + 4 });
// Frame f of sprite sp with its art's top left at (x, y) art px of the box.
const at = (sp, f, x, y, o) => frameHtml(sp, f, x * 2, y * 2, o);
// Stands on the floor of a box H art px high.
const stand = (sp, f, x, H, o) => frameHtml(sp, f, x * 2, H * 2 + 4 - sp.h, o);
const tag = (name, art = "", more = "") => ({ attrs: `data-pb="${name}"${art ? ` data-art="${art}"` : ""}${more}` });

// Where the notes rise on the square (art px): over the accordion, at the horn.
const BAND = [[13, SQUARE_H - 20], [SQUARE_W - 17, SQUARE_H - 18]];
// Where the street's cast stands (art px): the ring, the arch group by the
// door, the neighbour on her doorstep; the hands a treat goes between.
const STREET = { ring: 0, group: 61, neighbour: 104, door: 114, gives: 107, takes: 102, bell: 117 };

function ringHtml(S, V, kind, x, H) {
  const name = `ring-${kind}-${kind === "practice" ? "none" : kind === "joined" && V.look === "-hot" ? "hot" : V.wrap}`;
  return stand(S[name], 0, x, H, tag("ring", name, ` data-ring="${kind}"`));
}
// A grown-up at work or watching, with the weather's looks (who's look).
function folkHtml(S, V, who, x, H, flip) {
  const name = who + V.look, sp = S[name];
  return (V.glow ? steadyGlowHtml(56, x * 2 + sp.w / 2, H * 2 - 18) : "") + stand(sp, 0, x, H, { ...tag(who, name), flip });
}
function playerHtml(S, V, who, x, H, flip) {
  const name = who + V.look;
  return (V.glow ? steadyGlowHtml(56, x * 2 + 14, H * 2 - 18) : "") + stand(S[name], 0, x, H, { ...tag("player", name), flip });
}
const catHtml = (S, x, H) => stand(S.cat, 0, x, H, tag("cat", "cat"));

// The box's picture from what is on it: V = the plan's looks and the state.
function stageHtml(S, V) {
  const H = STAGE[V.scene][1];
  if (V.scene === "bare") {
    return stand(S.arch, 0, 2, H, tag("arch")) + stand(S.arch, 0, 26, H, tag("arch"))
      + stand(S.ground, 0, 62, H, tag("hoop")) + stand(S.branches, 0, 56, H, tag("branches")) + catHtml(S, 101, H);
  }
  if (V.scene === "ready") {
    return stand(S.hall, V.night ? 1 : 0, 0, H, tag("hall")) + stand(S.arch, 2, 2, H, tag("arch")) + stand(S.ground, 1, 30, H, tag("hoop"))
      + stand(S.rack, 0, 85, H, tag("rack")) + catHtml(S, 72, H);
  }
  if (V.scene === "bind") {
    return stand(S.hall, V.night ? 1 : 0, 0, H, tag("hall")) + stand(S.arch, V.stage, 6, H, tag("arch"))
      + folkHtml(S, V, "folkA", 31, H, true) + stand(S.trestle, 0, 55, H, tag("trestle"))
      + at(S.hoop, V.stage, 51, H - 27, tag("hoop")) + folkHtml(S, V, "folkB", 93, H, true);
  }
  if (V.scene === "practice") {
    return stand(S.hall, 0, 0, H, tag("hall")) + ringHtml(S, V, "practice", 2, H)
      + stand(S.rack, 0, 55, H, tag("rack")) + folkHtml(S, V, "leader", 93, H, true)
      + stand(S.fitting, 0, 78, H, tag("fitting"));
  }
  if (V.scene === "flowers") {
    // the hoop hangs from the ceiling, so the eggs hang free
    return stand(S.hall, V.night ? 1 : 0, 0, H, tag("hall")) + stand(S.arch, V.stage, 6, H, tag("arch"))
      + folkHtml(S, V, "folkA", 31, H, true) + at(S.crown, V.stage, 49, 1, tag("hoop")) + folkHtml(S, V, "folkB", 88, H, true);
  }
  if (V.scene === "street") {
    const group = `${V.grip ? "grip" : "group"}-${V.wrap}`;
    return stand(S.door, V.open ? 1 : 0, STREET.door, H, tag("door"))
      + (V.roof ? stand(S.roof, 0, 0, H, tag("roof")) : "")
      + ringHtml(S, V, "small", STREET.ring, H) + stand(S[group], GF.stand, STREET.group, H, tag("group", group))
      + (V.open ? folkHtml(S, V, "neighbour", STREET.neighbour, H, true) : "");
  }
  if (V.scene === "row") return stand(S.rest, 0, 0, H, tag("rest", "rest"));
  const mid = SQUARE_W / 2, P = V.roof ? S.canvas : S.posts, size = V.show === "none" ? null : V.show;
  let html = stand(P, 0, 0, H, tag(V.roof ? "canvas" : "posts")) + frameHtml(P, 1, SQUARE_W, H * 2 + 4 - P.h, tag(V.roof ? "canvas" : "posts"));
  html += at(S.crown, V.swing ? 4 : 3, mid - 23, 4, tag("crown", "crown"));
  if (V.scene === "crown") return html + catHtml(S, 60, H);
  if (size) html += ringHtml(S, V, size, Math.round((SQUARE_W - ringSize(size).w) / 2) - 1, H) + playerHtml(S, V, "accordion", 5, H) + playerHtml(S, V, "horn", SQUARE_W - 21, H, true);
  return html;
}
// What the box's html depends on: a change of these is drawn anew, any other
// (a pose, the dance) only sets the pieces that are there (pose).
const drawn = (V) => [V.scene, V.open, V.stage, V.show, V.wrap, V.look, V.roof, V.grip, V.glow, V.night].join();
// Play the strip in piece el: frames from … from + n - 1 in ms (n 1: that
// frame, held); what plays already goes on.
function strip(run, el, sp, from, n = 1, ms = 1000) {
  const img = el.querySelector("img"), key = [from, n, ms].join();
  if (!img || img.dataset.strip === key) return;
  img.dataset.strip = key;
  img.getAnimations().forEach((a) => a.cancel());
  setFrame(el, sp, from);
  if (n > 1) run.loop(img, sp.w, ms, n, from);
}
// The pieces of a box posed from V: the ring turning, the arch group walking
// or the Rosa's own dance, the grown-ups' arms, the players, the crown's eggs
// in wind, the cat's tail. data-beat: "wait" while a shower is waited out,
// "dance" while they dance.
function pose(run, S, V, el) {
  for (const box of el.querySelectorAll("[data-art]")) {
    const what = box.dataset.pb, sp = S[box.dataset.art];
    if (what === "ring") { strip(run, box, sp, 0, V.dance ? sp.n : 1, 260 * sp.n); if (V.scene !== "practice") box.style.opacity = V.here ? 1 : 0; }
    else if (what === "group") {
      if (V.group === "walk") strip(run, box, sp, 0, 4, 600);
      else if (V.group === "turn") strip(run, box, sp, GF.turn, 4, 2800);
      else strip(run, box, sp, V.group === "take" ? GF.take : GF.stand);
      box.style.opacity = V.group === "away" ? 0 : 1;
    } else if (what === "player") { strip(run, box, sp, 0, V.dance ? 2 : 1, 1040); box.style.opacity = V.here ? 1 : 0; }
    else if (what === "crown") { if (V.swing) strip(run, box, sp, 4, 2, 900); else strip(run, box, sp, 3); }
    else if (what === "rest") strip(run, box, sp, 0, 2, 4400);
    else if (what === "cat") strip(run, box, sp, 0, 2, 2600);
    else strip(run, box, sp, armFrame(V.arm));
  }
  el.dataset.beat = V.dance ? "dance" : V.waits ? "wait" : "";
}

// The stage for a scene: the decoration standing, or a new one (the old one
// leaving) when the scene changes. → the decoration, or null without a card.
function stageFor(run, S, V) {
  const st = run.pb || (run.pb = {});
  const live = propLive(st.d);
  if (live && st.scene === V.scene) { live.data.S = S; show(live, V); return live; }
  if (live) DECOR.retire(live);
  const cards = DECOR.forDecor(run.owner);
  if (!cards.length) return null;
  const { w, h } = stageSize(V.scene), spot = { w, up: h };
  const c = pickCard(cards, w + 8, { room: h, tall: h, own: ownCard(run), spot })
    || blankFirst(cards.slice().sort((a, b) => b.width - a.width), spot)[0]; // none wide enough: the widest
  st.scene = V.scene;
  st.d = run.decorate({
    id: "pb-stage", zone: "centre-top", at: 0.5, w, h, inset: 4, sink: 3,
    data: { el: c.el, V, S },
    pick: onCardEl(c.el),
    draw(box) {
      const { S: art, V: now } = box.data;
      box.el.innerHTML = stageHtml(art, now);
      box.el.dataset.scene = now.scene;
      pose(run, art, now, box.el);
      box.data.drawn = drawn(now);
    },
    grow: (box) => fadeIn(box, 700),
  });
  return propLive(st.d) ? st.d : null;
}
// Change what is on the stage: posed in place, or drawn anew when a piece
// comes or goes (which would end what moves on it).
function show(d, V, change) {
  Object.assign(V, change);
  if (!propLive(d)) return;
  d.data.V = V;
  if (d.data.drawn !== drawn(V)) DECOR.redraw(d);
  else for (const b of boxesOf(d)) pose(d.run, d.data.S, V, b.el);
}
const boxEl = (d) => { const b = propLive(d) && firstBox(d); return b ? b.el : null; };
const piece = (d, name) => { const el = boxEl(d); return el ? el.querySelector(`[data-pb="${name}"]`) : null; };
// Pieces of the stage come (in) or go over ms.
function fadePieces(run, d, names, come, ms = 700) {
  const el = boxEl(d);
  if (el) for (const box of el.querySelectorAll(names.map((n) => `[data-pb="${n}"]`).join())) run.fx(box, [{ opacity: come ? 0 : 1 }, { opacity: come ? 1 : 0 }], { duration: ms, easing: "ease-out" });
}
function note(run, d, S, x, y) {
  const el = boxEl(d);
  if (el) rise(run, el, S.note, x * 2, y * 2, { up: 16, ms: 1500 });
}
// Notes rising for ms, the i-th from spot(i) ([x, y]); → false once the
// window ends.
async function notes(run, d, S, ms, spot) {
  for (let t = 0, i = 0; t < ms; t += 700, i++) {
    note(run, d, S, ...spot(i));
    if (!(await run.sleep(700))) return false;
  }
  return true;
}
// The spots of a singing ring (over x0 to x1), and of the square's players.
const over = (x0, x1, y) => (i) => [x0 + ((i * 37) % (x1 - x0)), y];
const fromBand = (i) => BAND[i % BAND.length];
// A treat from the neighbour's hand into the nearest girl's.
function handOver(run, d, S, kind) {
  const el = boxEl(d);
  if (!el) return;
  const y = (STAGE.street[1] - 10) * 2, thing = frameEl(S.treat, kind, 0, 0, tag("treat"));
  el.appendChild(thing);
  const half = S.treat.w / 2, at = (x, top) => ({ transform: `translate(${Math.round(x - half)}px,${Math.round(top - half)}px)` });
  run.fx(thing, arcFrames({ x: STREET.gives * 2, y }, { x: STREET.takes * 2, y }, 3, at), { duration: 700, easing: "ease-in-out", fill: "forwards" }).finished.then(() => run.later(250, () => thing.remove()), () => thing.remove());
}

// ---- the scenes on the stage (D: what the date has seen)
const PLAY = {
  bare: (run) => run.sleep(9000),
  ready: (run) => run.sleep(9000),
  crown: (run) => run.sleep(10000),
  // the row resting in the shade before the square, in the heat
  row: (run) => run.sleep(6500),
  // two grown-ups wind the green on, a stretch at a time; once it is on it
  // stays on that evening, and they only tuck in a last twig
  async bind(run, S, V, d, D) {
    for (let k = V.stage; k < 2; k++) {
      show(d, V, { arm: "branch" });
      if (!(await run.sleep(1800))) return false;
      show(d, V, { arm: "give", stage: k + 1 });
      diaryMark(D, "bound", k + 1);
      if (!(await run.sleep(1500))) return false;
    }
    return tuck(run, V, d, "branch");
  },
  // the flowers go on, and the eggs hang from the crown
  async flowers(run, S, V, d, D) {
    if (V.stage < 3) {
      for (const arm of ["bloom", "give", "bloom"]) {
        show(d, V, { arm });
        if (!(await run.sleep(1900))) return false;
      }
      show(d, V, { arm: "give", stage: 3 });
      diaryMark(D, "dressed");
      if (!(await run.sleep(2200))) return false;
    }
    return tuck(run, V, d, "bloom");
  },
  async practice(run, S, V, d) {
    show(d, V, { dance: false, arm: "wave" });
    if (!(await run.sleep(1500))) return false;
    show(d, V, { dance: true, arm: "down" });
    if (!(await notes(run, d, S, 7000, over(8, 46, 16)))) return false;
    show(d, V, { dance: false, arm: "wave" });
    return run.sleep(2500);
  },
  // the arch group walks up to a door, the others join hands behind it; they
  // ring, the door opens, they sing and dance, the Rosa turning under her
  // arch, and the neighbour hands them sweets, fruit and coins
  async street(run, S, V, d) {
    if (V.wait) { show(d, V, { here: true, group: "stand" }); return run.sleep(9000); }
    show(d, V, { open: false, dance: false, here: false, arm: "wave", group: "walk" });
    const g = piece(d, "group"), dx = (STREET.group - STREET.ring) * -2;
    if (g) run.fx(g, [{ transform: `translateX(${dx}px)`, opacity: 0 }, { transform: `translateX(${dx * 0.88}px)`, opacity: 1, offset: 0.12 }, { transform: "translateX(0px)", opacity: 1 }], { duration: 2800, easing: "linear" });
    if (!(await run.sleep(2000))) return false;
    show(d, V, { here: true });
    fadePieces(run, d, ["ring"], true);
    if (!(await run.sleep(800))) return false;
    show(d, V, { group: "stand" });
    for (let i = 0; i < 2; i++) {
      const el = boxEl(d);
      if (el) rise(run, el, S.bell, STREET.bell * 2, (STAGE.street[1] - 8) * 2, { up: 8, ms: 700, dx: 0 });
      if (!(await run.sleep(600))) return false;
    }
    show(d, V, { open: true, waits: V.shower });
    if (!(await run.sleep(V.shower ? 3500 : 1000))) return false; // a shower is waited out under the roof
    show(d, V, { waits: false, dance: true, group: "turn", arm: "down" });
    if (!(await notes(run, d, S, 8400, over(6, 54, 14)))) return false;
    show(d, V, { dance: false, group: "take", arm: "give" });
    for (let i = 0; i < 3; i++) {
      handOver(run, d, S, i);
      if (!(await run.sleep(900))) return false;
    }
    show(d, V, { group: "stand", arm: "wave" });
    if (!(await run.sleep(1200))) return false;
    show(d, V, { open: false });
    fadePieces(run, d, ["ring", "group"], false);
    if (!(await run.sleep(650))) return false;
    show(d, V, { here: false, group: "away" });
    return true;
  },
  // the great ring under the crown; at the last dance the public joins in
  async square(run, S, V, d) {
    show(d, V, { show: "great", dance: false, here: true, waits: V.shower });
    if (V.wait) return run.sleep(9000);
    fadePieces(run, d, ["ring", "player"], true);
    if (!(await run.sleep(V.shower ? 3500 : 800))) return false; // a shower is waited out under the canvas
    show(d, V, { waits: false, dance: true });
    if (!(await notes(run, d, S, 5600, fromBand))) return false;
    show(d, V, { show: "joined" });
    fadePieces(run, d, ["ring"], true, 500);
    if (!(await notes(run, d, S, 4900, fromBand))) return false;
    fadePieces(run, d, ["ring", "player"], false);
    if (!(await run.sleep(650))) return false;
    show(d, V, { show: "none", dance: false, here: false });
    return true;
  },
};
// The work is done: a last touch, a step back to look at it.
async function tuck(run, V, d, arm) {
  for (const a of [arm, "give", "down"]) {
    show(d, V, { arm: a });
    if (!(await run.sleep(a === "down" ? 4000 : 1700))) return false;
  }
  return true;
}

// ---- on the move: actors in one row, the first in front, each next one's
// hands at the last one's (the girls' outer hands reach their sprites' edges)
const SPEED = 60;
const LINK = 4; // px two girls' sprites lie over each other, hand in hand
const following = (M) => { let x = 0; return M.map((m, i) => (x += i ? (M[i - 1].a.w + m.a.w) / 2 + (m.name === "grownup" ? 6 : -LINK) : 0)); };
// Notes from the girls' own heads, one group after another, until the pass
// ends: held in the actor, so each rises from where it walks.
function sing(run, S, C, M) {
  const singers = M.filter((m) => m.name === "row" || m.name === "rosa");
  const next = (i) => {
    if (C.halted || C.done) return;
    const a = singers[i % singers.length].a, p = shown(a.el) && actorAt(a.el), y = a.h - 22, up = p ? Math.min(14, p.top + y - S.note.h - KEEP.y) : 0;
    if (up >= 4) rise(run, a.el, S.note, a.w / 2 + (i % 3 - 1) * 14, y, { up, ms: 1300 });
    run.later(500, () => next(i + 1));
  };
  if (singers.length) run.later(900, () => next(0));
}
// The walkers' sprites (names) along the cards of legs, or the bottom edge
// (legs null). → true if they walked it to the end.
const walkPast = (run, S, names, side, legs) => castPass(run, { side, legs, speed: SPEED, cycle: 520 }, async (C) => {
  const M = names.map((n) => ({ name: actorName(n), a: C.actor(S[n], actorName(n)) })), back = following(M);
  sing(run, S, C, M);
  if (legs) return groupPass(C, legs, M, { side, lag: (i) => (back[i] / SPEED) * 1000 });
  const v = Math.max(SPEED, innerWidth / 14); // px/s, all the same
  return Promise.all(M.map(async ({ a }, i) => (await C.wait(((back[i] + (a.w - M[0].a.w) / -2) / v) * 1000)) && C.stroll(a, side, ((innerWidth + a.w) / v) * 1000)));
});
// The long row walking on along the widest cards (the bottom of the screen
// without two): the Rosa under the arch in front, the girls hand in hand
// close behind it.
const ROW_PAD = 44;
function rowPass(run, S, V, side) {
  const names = [`${V.grip ? "grip" : "group"}-${V.wrap}`, ...["trio", "trioB", "trio", "trioB"].slice(0, innerWidth < 700 ? 3 : 4).map((n) => `${n}-${V.wrap}`)];
  // two wide cards hold the whole row; narrow ones, one more to walk on
  const cards = DECOR.forPass(run.owner), max = cards.some((c) => c.width >= 300) ? 2 : 3;
  const legs = routeVia(run, { side, cards, max, pad: ROW_PAD, score: (L) => L.reduce((n, g) => n + g.c.width, 0), enough: Infinity });
  return walkPast(run, S, names, side, legs);
}

async function play(run, ctx) {
  const P = plan(ctx), S = sprites(P), D = diaryOf(run, "pbDate"), st = run.pb || (run.pb = {});
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1;
  if (!(await run.settle(1500))) return;
  const V = {
    ...P, arm: "down", dance: false, open: false, here: false, group: "away", show: P.wait ? "great" : "none",
    stage: P.scene === "bind" ? D.st.bound || 0 : P.scene === "flowers" ? (D.st.dressed ? 3 : 2) : 0,
  };
  if (P.scene === "practice") V.here = true;
  if (P.shade && P.opener) {
    const W = { ...V, scene: "row" }, d = stageFor(run, S, W);
    if (d && !(await PLAY.row(run, S, W, d))) return;
  }
  const d = stageFor(run, S, V);
  if (!d) { const L = looksOf(ctx, false); await walkPast(run, sprites(L), walkersOf(ctx), side, null); return; }
  // the row walks on to the square; one that a scroll cut short is not
  // walked again before the great ring has danced
  if (P.opener && !P.shade && !P.wait && !st.cut) {
    st.cut = true;
    if (!(await rowPass(run, S, V, side))) return;
  }
  st.cut = false;
  await PLAY[V.scene](run, S, V, d, D);
}

defineSeason({
  id: "pinksterbruidjes-nl",
  name: "Pinksterbruidjes",
  since: "0.3.4",
  // no other names (aka): the research gives none
  cultures: ["netherlands"],
  date: DATE.westernEaster(49),
  region: ["Overijssel"],
  parts: { lead: { days: 2 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    decor: { name: "the ring and the crown", id: "pb-stage", min: 1 },
  },
  internals: { ART, PB_PAL, SCENES, INDOORS, STAGE, STREET, BAND, RINGS, RING_STEPS, ARMS, WRAPS, LOOK, GF, GROUP_CX, ARCH_LEG, CARRIER, HANDS, EGG, EGGS_AT, ringSize, girl, crownRows, plan, sceneFor, walkersOf, looksOf, stageSize, stageHtml, sprites },
});
} // end of the show's own code
}

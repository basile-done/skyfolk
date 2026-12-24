// Skyfolk 0.3.2, show file "patriots-day-us": built from src/seasons/patriots-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "patriots-day-us";
export const helpers = ["church","doors","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, DOOR_PAL, LOOKS, PAL, actorAt, blank, bob, boxesOf, breath, cardLeg, castPass, defineSeason, dots, firstBox, follow, frameHtml, grid, groupPass, hl, houseFront, imgHtml, keepChoice, lazyArt, legDir, line, mirror, onLeg, out, padTo, pen, pickCard, plainCross, platforms, puff, px, rise, route, setDecor, setFrame, settleIn, sharedArt, shown, smallHours, snowTop, stamp, steadyGlowHtml, sway, wearFrame, windOf } = K;
{ // the show's own code
// patriots-day-us: Patriots' Day (USA; Massachusetts and Maine), the third Monday in April (lead-up the Sunday before: a quiet white church, a fife and drum parade in the afternoon, two lanterns in the steeple at dusk and night; the day: a crowd waiting on the town green before sunrise with figures in long coats at its far end, a rider calling a warning while doors open, a pancake breakfast and a fife and drum parade in the morning, runners streaming past onlookers with cups of water in the afternoon, a candle-lantern walk to an old wooden bridge at dusk and night)
//
// A commemoration, kept sober: no weapon of any kind, no firing, smoke or
// fighting, nobody falls, nothing is played for laughs. The dress of the
// re-enactors is not described by any source the show was built from, so
// they are plain dark figures in long coats, bare-headed, in neutral darks
// spread at random, and the two sides are not told apart. Nothing is in their
// hands. No flag, no finish line, no clock, no numbers. The rider is an
// unnamed re-enactor of today.
//
// The scene of a sequence comes from the part and the sun (sceneOf):
//   lead   small hours, dawn, morning: the white church, its steeple dark
//          (the show's own, quiet); afternoon: the Sunday parade with
//          onlookers; dusk and night: two lanterns side by side in the
//          steeple.
//   day    small hours: a few early neighbours already wait on the green;
//          dawn: the crowd lines the green, and under a clear or partly
//          clear sky the sun comes up over the hills beyond it; morning: the
//          rider, the breakfast table and the parade in turns; afternoon:
//          the runners and the onlookers; dusk and night: the lantern walk.
// Weather: rain and storms put umbrellas over everyone who stands and most who
// walk (the runners splash on, the players go without; in a storm all who walk
// or ride hurry); snow lies on heads, on the green and on the roofs; in a cold
// or freezing dawn frost whitens the green; breath shows in the cool and colder;
// wind swings the lanterns, in the steeple and in the hand; in the heat there
// are more cups of water; fog widens the glows.

// ---- palettes. "o" (the outline) is paler for the dark figures, so that
// they read on a dark card as well as on a white one.
const PD_PAL = {
  ...PAL,
  q: "#4b4849", Q: "#363435", i: "#54483e", I: "#3f352d", f: "#55544d", F: "#403f39", // the long coats and the cloak: three neutral darks, no colour of a side
  H: "#cfd4da", h: "#e8e3d4", x: "#5a5f70", X: "#474b59", // church shade, clapboard, roofs
  m: "#8a5a5f", M: "#6e474c", z: "#6f7a5e", Z: "#566047", j: "#5b6f8c", J: "#475871", t: "#a98a5c", T: "#8a7048", // muted coats
  c: "#d9d2c0", E: "#2f7a3c", G: "#5fae58", L: "#ffd27a", p: "#e7b86a", P: "#c28f45", V: "#6a4a30",
  0: "#a9bcc4", 1: "#86a096", 2: "#eef3f6", 3: "#c9d6da", 4: "#f2b632", 5: "#ffd95e", // the hills far off (and under snow), the sun
};
const DARK_PAL = { ...PD_PAL, o: "#918c87" };
const HOUSE_PAL = { ...PD_PAL, ...DOOR_PAL.portaVerde, X: "#474b59", x: "#5a5f70", h: "#e8e3d4", H: "#cbc5b4", B: "#9a968c", G: "#f6f6f2", D: "#3f6b4a", t: "#8a8a86", l: "#c99a63", v: "#9ad0ff" };
const HOUSE_PAL2 = { ...HOUSE_PAL, ...DOOR_PAL.portaCastanha, h: "#c9a58a", H: "#b08f76", G: "#f6f6f2" };

// ---- people, 10 × 18, facing right: head, coat, legs. o: coat / shade
// letters, hat (letter, null: hair), long (a coat to the shins), legs, arm.
function person(o = {}) {
  const g = grid(10, 18), [P, H, V] = pen(g);
  const C = o.coat || "j", D = o.shade || "J", hair = o.hair || "a";
  H(3, 6, 1, o.hat || hair);
  H(3, 6, 2, o.hat || hair);
  if (o.hat) H(3, 7, 2, o.hat);
  for (let y = 3; y <= 5; y++) { P(3, y, hair); H(4, 6, y, "s"); }
  P(6, 3, "k");
  H(4, 5, 6, "s");
  for (let y = 7; y <= 12; y++) H(2, 7, y, C);
  H(3, 6, 7, C);
  const legs = o.legs || "pass";
  if (o.long) {
    for (let y = 13; y <= 15; y++) H(2, 7, y, C);
    H(1, 8, 15, C); V(5, 9, 15, D);
  } else {
    for (let y = 13; y <= 16; y++) {
      if (legs === "pass") H(4, 5, y, "a");
      else if (legs === "stride") { const d = y - 13; H(4 - Math.min(2, d), 5 - Math.min(2, d), y, "a"); H(4 + Math.min(2, d), 5 + Math.min(2, d), y, "a"); }
      else { H(2, 3, y, "a"); H(6, 7, y, "a"); }
    }
  }
  if (legs === "stride") { if (o.long) { P(2, 16, "a"); P(7, 16, "a"); } H(1, 2, 17, "k"); H(7, 8, 17, "k"); }
  else if (legs === "pass") { if (o.long) H(4, 5, 16, "a"); H(4, 6, 17, "k"); }
  else { if (o.long) { P(3, 16, "a"); P(6, 16, "a"); } H(1, 3, 17, "k"); H(6, 8, 17, "k"); }
  // the near arm
  const arm = o.arm || "down";
  if (arm === "down") { V(4, 8, 11, D); P(4, 12, "s"); }
  else if (arm === "out") { H(5, 7, 9, D); P(8, 9, "s"); P(4, 8, D); }
  else if (arm === "lift") { H(5, 7, 7, D); P(8, 7, "s"); }
  else if (arm === "up") { P(6, 8, D); P(7, 7, D); P(8, 6, D); P(8, 5, "s"); }
  return out(g);
}
// Walk 0–3, jump 4, 5 and 6 stand (5 is the core's slip: nobody slips here), wave 7.
const walker = (o) => [
  person({ ...o, legs: "stride" }), person({ ...o, legs: "pass" }), person({ ...o, legs: "stride" }), person({ ...o, legs: "pass" }),
  person({ ...o, legs: "wide", arm: "up" }), person({ ...o, legs: "pass" }),
  person({ ...o, legs: "pass" }), person({ ...o, legs: "pass", arm: "up" }),
];
const FOLK = [
  walker({ coat: "j", shade: "J", hat: "d" }), walker({ coat: "m", shade: "M", hair: "k" }),
  walker({ coat: "z", shade: "Z", hat: "a" }), walker({ coat: "t", shade: "T", hair: "l" }),
];
// The re-enactors: bare heads, long plain coats in three neutral darks. The
// tone says nothing: one silhouette for all, nobody in a uniform.
const TONES = [{ coat: "q", shade: "Q", hair: "a" }, { coat: "i", shade: "I", hair: "l" }, { coat: "f", shade: "F", hair: "b" }];
const COATS = TONES.map((o) => walker({ ...o, long: true }));
// A child, 10 × 14: the adult without four rows of coat and legs.
const child = (frames) => frames.map((f) => f.filter((r, y) => ![9, 11, 14, 16].includes(y)));
const KID = child(walker({ coat: "p", shade: "P", hair: "a" }));
// The lantern walk's people: a walker with one hand held out for the lantern
// (the child's higher, so that it clears the ground).
const bearer = (o) => ["stride", "pass", "stride", "pass", "wide", "wide", "pass", "pass"].map((legs) => person({ arm: "out", ...o, legs }));
const BEARERS = [bearer({ ...TONES[0], long: true }), bearer({ coat: "m", shade: "M", hair: "k" }),
  child(bearer({ coat: "p", shade: "P", hair: "a", arm: "lift" })), bearer({ coat: "t", shade: "T", hair: "l" })];

// Onlookers, 12 × 18: an adult with a paper cup of water held out (frame 0)
// or lifted in a cheer (1); frames 2, 3: a second cup in the other hand (heat).
const CUP = ["ng", "nn", "nn"];
function onlooker(o, f) {
  let g = padTo(person({ ...o, arm: f % 2 ? "up" : "out" }), 12);
  g = stamp(g, CUP, f % 2 ? 8 : 9, f % 2 ? 2 : 7);
  if (f >= 2) g = stamp(g, CUP, 0, 8);
  return g;
}
const LOOKERS = [
  { coat: "j", shade: "J", hat: "d" }, { coat: "t", shade: "T", hair: "k" }, { coat: "m", shade: "M", hair: "l" }, { coat: "z", shade: "Z", hat: "a" },
].map((o) => [0, 1, 2, 3].map((f) => onlooker(o, f)));
// The Sunday's onlookers: empty hands, a wave.
const WATCH = [
  { coat: "m", shade: "M", hair: "k" }, { coat: "z", shade: "Z", hat: "d" }, { coat: "j", shade: "J", hair: "a" },
].map((o) => [person(o), person({ ...o, arm: "up" })]);

// The fife player, 12 × 18: the fife is held to the side, across the lips, so
// in profile it is seen nearly end on: a short thin stick from the cheek,
// tipped well down, both hands close to the face. It never points ahead, and
// no still frame can be taken for a weapon.
function fifer(f) {
  const g = padTo(person({ ...TONES[2], long: true, legs: f % 2 ? "pass" : "stride" }), 12);
  const n = f % 2; // the fingers move
  return dots(g, [[5, 5, "a"], [6, 5, "a"], [7, 6, "a"], [8, 7, "a"], [6, 6, "s"], [7 + n, 8 - n * 2, "s"], [7, 7, "s"],
    [3, 8, "F"], [4, 8, "F"], [5, 8, "F"], [6, 8, "F"], [6, 7, "F"], [4, 9, "f"], [4, 10, "f"], [4, 11, "f"], [4, 12, "f"]]);
}
const FIFER = [0, 1, 2, 3].map(fifer).concat([fifer(1), fifer(1), fifer(1), fifer(1)]);
// The drummer, 17 × 18: a side drum at the hip on a strap (white skin, a
// plain wooden shell between darker hoops), two short sticks beating.
const DRUM = ["nnnnnnnnn", "aaaaaaaaa", "lpllpllpl", "lpllpllpl", "lpllpllpl", "aaaaaaaaa"];
function drummer(f) {
  let g = padTo(person({ ...TONES[1], long: true, legs: f % 2 ? "pass" : "stride" }), 17);
  g = stamp(g, DRUM, 8, 9);
  const up = f % 2;
  return dots(g, [[3, 7, "l"], [4, 8, "l"], [5, 9, "l"], [5, 8, "I"], [6, 9, "I"], [7, 8, "s"],
    ...(up ? [[8, 7, "a"], [9, 6, "a"], [12, 8, "a"], [13, 8, "a"]] : [[8, 8, "a"], [9, 8, "a"], [11, 7, "a"], [12, 6, "a"]])]);
}
const DRUMMER = [0, 1, 2, 3].map(drummer).concat([drummer(1), drummer(1), drummer(1), drummer(1)]);

// The runners, 12 × 17, leaning forward, arms and legs going: a plain
// singlet, shorts, bare legs; no number and no letters.
function runner(f, C, hair) {
  const g = grid(12, 17), [P, H] = pen(g);
  H(6, 8, 0, hair); H(5, 8, 1, hair); P(5, 2, hair);
  for (let y = 2; y <= 3; y++) H(6, 8, y, "s");
  P(8, 2, "k"); H(6, 7, 4, "s");
  H(4, 8, 5, C); H(4, 8, 6, C); H(4, 7, 7, C); H(3, 7, 8, C); H(3, 6, 9, C);
  H(3, 6, 10, "k"); H(3, 6, 11, "k");
  const arm = f % 2 ? [[[3, 6], [2, 7], [2, 8]], [[9, 6], [10, 6], [10, 5]]] : [[[3, 6], [2, 7], [1, 7]], [[9, 7], [10, 8], [11, 8]]];
  for (const limb of arm) for (const [x, y] of limb) P(x, y, "s");
  // legs: stride, gathered, stride, gathered
  const L = [
    [[3, 12], [2, 13], [1, 14], [0, 15], [0, 14], [6, 12], [7, 13], [8, 13], [8, 14], [8, 15], [9, 16]],
    [[4, 12], [3, 13], [2, 13], [1, 12], [5, 12], [5, 13], [5, 14], [5, 15], [6, 16]],
    [[3, 12], [3, 13], [2, 14], [1, 15], [0, 16], [6, 12], [7, 12], [8, 13], [9, 14], [9, 15], [10, 15]],
    [[4, 12], [4, 13], [4, 14], [4, 15], [5, 16], [6, 12], [7, 13], [6, 13], [6, 14], [5, 14]],
  ][f % 4];
  for (const [x, y] of L) P(x, y, "s");
  const last = Math.max(...L.map((c) => c[1]));
  for (const [x, y] of L) if (y === last) { P(x, y, "n"); P(x + 1, y, "n"); }
  return out(g);
}
const RUNNERS = [["r", "a"], ["v", "k"], ["y", "l"], ["G", "a"], ["n", "k"], ["p", "d"]]
  .map(([c, h]) => [0, 1, 2, 3].map((f) => runner(f, c, h)).concat([runner(2, c, h), runner(2, c, h), runner(1, c, h), runner(1, c, h)]));

// The warning rider on a trotting horse, 32 × 25, facing right: a brown
// horse, a bare-headed rider in a plain dark cloak that streams behind. Frames
// 0–3 trot, 4 jump, 5 and 6 calling (an open hand raised high), 7 stand.
function rider(f) {
  const g = grid(32, 25), [P, H, V] = pen(g), call = f === 5 || f === 6, bob = f === 1 || f === 3 ? 1 : 0;
  // tail
  H(3, 6, 12, "a"); H(2, 4, 13, "a"); H(1, 3, 14, "a"); H(1, 3, 15, "a"); H(1, 2, 16, "a"); P(1, 17, "a");
  // legs: hind pair, fore pair (the near ones dark brown at the hoof)
  const set = {
    0: [[7, -1], [10, 1], [19, -1], [22, 2]], 1: [[7, 0], [10, 0], [19, 0], [22, 0]],
    2: [[7, 1], [10, -1], [19, 2], [22, -1]], 3: [[7, 0], [10, 0], [19, 0], [22, 0]],
    4: [[6, -3], [9, -2], [20, 3], [23, 3]], 5: [[7, 0], [10, 0], [19, 0], [22, 0]],
    6: [[7, 0], [10, 0], [19, 0], [22, 0]], 7: [[7, 0], [10, 0], [19, 0], [22, 0]],
  }[f];
  set.forEach(([x, d], i) => {
    const near = i % 2, c = near ? "b" : "a", short = f === 4;
    V(x, 17, 18, c); P(x + 1, 17, c); P(x + 1, 18, c);
    const x2 = x + Math.sign(d) * Math.ceil(Math.abs(d) / 2), x3 = x + d;
    V(x2, 19, 20, c); V(x2 + 1, 19, 20, c);
    if (!short) { V(x3, 21, 22, c); V(x3 + 1, 21, 22, c); H(x3, x3 + 1, 23, "k"); } else H(x3, x3 + 1, 21, "k");
  });
  // barrel
  H(7, 22, 11, "b"); for (let y = 12; y <= 15; y++) H(5, 23, y, "b"); H(6, 22, 16, "b"); H(8, 12, 17, "b"); H(18, 22, 17, "b");
  // neck, head, ears
  for (let i = 0; i < 6; i++) H(19 + Math.floor(i / 2), 23 + Math.floor(i / 2), 11 - i, "b");
  H(22, 27, 5, "b"); H(22, 30, 6, "b"); H(23, 30, 7, "b"); H(25, 30, 8, "b"); P(23, 3, "b"); P(23, 4, "b"); P(25, 4, "b");
  H(29, 30, 8, "a"); P(27, 6, "k"); P(30, 7, "k");
  for (let i = 0; i < 7; i++) { P(19 + Math.floor(i / 2), 11 - i, "a"); P(20 + Math.floor(i / 2), 11 - i, "a"); }
  H(22, 23, 4, "a");
  // the rider: boot, leg, body, head
  const y0 = bob;
  V(14, 11 + y0, 15 + y0, "k"); V(15, 11 + y0, 14 + y0, "k"); H(14, 16, 16 + y0, "k"); H(11, 16, 10 + y0, "Q");
  for (let y = 5; y <= 10; y++) H(12, 16, y + y0, "q");
  // cloak streaming back (flaps with the trot)
  const wave = f === 2 || f === 6 ? 1 : 0;
  H(10, 13, 5 + y0, "Q"); H(8, 13, 6 + y0, "q"); H(7, 12, 7 + y0, "q"); H(5 + wave, 12, 8 + y0, "q"); H(4 + wave, 11, 9 + y0, "q"); H(3 + wave, 9, 10 + y0 - wave, "Q"); H(4, 6, 11 + y0 - wave * 2, "Q");
  // head: plain dark hair, no hat
  H(13, 15, 0 + y0, "a"); H(12, 16, 1 + y0, "a"); H(13, 16, 2 + y0, "s"); H(13, 16, 3 + y0, "s"); H(13, 15, 4 + y0, "s"); V(12, 2 + y0, 3 + y0, "a"); V(13, 2 + y0, 3 + y0, "a"); P(16, 2 + y0, "k");
  if (call) {
    // the far arm up behind the head, the open hand waved
    const w = f === 6 ? 1 : 0;
    P(12, 5, "q"); P(11, 4, "q"); P(11, 5, "q"); P(10, 3, "q"); P(10, 4, "q"); P(9 - w, 2, "q"); P(10 - w, 2, "q"); H(8 - w, 9 - w, 1, "s"); H(8 - w, 9 - w, 0, "s");
  }
  H(15, 17, 7 + y0, "Q"); P(18, 8 + y0, "s"); P(19, 9 + y0, "k"); P(20, 9 + y0, "k"); P(21, 8, "k");
  return out(g);
}
const RIDER = [0, 1, 2, 3, 4, 5, 6, 7].map(rider);
// The call going out, 11 × 11: three strokes fanning up and away from the
// mouth (the bottom left corner), then further out. Worn ahead of the mouth,
// over the horse's head.
const CALL = [0, 1].map((f) => {
  const g = grid(11, 11), [P, H, V] = pen(g), k = f * 2;
  V(1, 5 - k, 7 - k, "y"); H(5 + k, 7 + k, 9, "y");
  for (const i of [0, 1, 2]) P(4 + k + i, 6 - k - i, "y");
  return out(g);
});

// ---- the white church, 30 × 46: a tower with a high open window in its
// steeple, a pointed spire with the plain cross, a low nave.
function church(lit) {
  const g = grid(30, 46), [P, H, V] = pen(g);
  // spire
  for (let y = 3; y <= 13; y++) { const half = Math.floor((y - 2) / 2.4); H(8 - half, 8 + half, y, "x"); P(8 + half, y, "X"); }
  H(2, 14, 14, "X");
  // the belfry: white, with the high window
  for (let y = 15; y <= 24; y++) { H(2, 14, y, "w"); P(14, y, "H"); }
  for (let y = 16; y <= 22; y++) H(4, 12, y, lit ? "V" : "k");
  if (lit) H(4, 12, 16, "l"); // the beam the lanterns hang from
  H(4, 12, 15, "H"); H(3, 13, 23, "H");
  H(1, 15, 25, "X");
  // the tower's foot and the door
  for (let y = 26; y <= 45; y++) { H(3, 13, y, "w"); P(13, y, "H"); }
  H(6, 10, 38, "H"); for (let y = 39; y <= 45; y++) H(6, 10, y, "a"); P(9, 42, "y");
  for (let y = 29; y <= 33; y++) H(7, 9, y, "k");
  // the nave
  for (let y = 26; y <= 31; y++) H(14, 16 + (y - 26) * 2 + 3, y, "x");
  H(14, 29, 32, "X");
  for (let y = 33; y <= 45; y++) { H(14, 28, y, "w"); P(28, y, "H"); }
  for (const x of [17, 23]) { for (let y = 36; y <= 41; y++) H(x, x + 2, y, "j"); V(x + 1, 36, 41, "H"); H(x, x + 2, 35, "H"); }
  plainCross(g, 8, 0, "l");
  return out(g);
}
const CHURCH = [church(false), church(true)];
const CHURCH_SNOW = snowTop([church(false)], { maxRow: 34, thick: 2 });
// A signal lantern, 3 × 6, hung by its cord from the beam: iron frame, a warm
// pane. No outline: the two keep a clear space between them.
const LANTERN = [[".c.", ".c.", "kkk", "yLy", "yLy", "kkk"]];
// A candle lantern carried in the hand, 3 × 5: its ring, a bright pane.
const HANDLAMP = [[".k.", "yny", "yny", "LyL", "kkk"]];

// ---- the old wooden bridge, 52 × 17: an arched deck with a rail on posts,
// wooden piers in a little water.
function bridge(f) {
  const g = grid(52, 17), [P, H, V] = pen(g);
  const deck = (x) => Math.round(10 - 4 * (1 - ((x - 25.5) / 25.5) ** 2));
  for (let x = 0; x < 52; x++) {
    const y = deck(x);
    P(x, y, "l"); P(x, y + 1, "b"); P(x, y + 2, "a");
    P(x, y - 4, "l");
    if (x % 5 === 0 || x === 51) V(x, y - 4, y - 1, "b");
  }
  for (const x of [11, 25, 39]) { V(x, deck(x) + 3, 15, "a"); V(x + 1, deck(x) + 3, 15, "b"); }
  H(3, 48, 15, "v"); H(3, 48, 16, "u");
  for (let x = 4 + f * 3; x < 47; x += 8) H(x, x + 1, 15, "g");
  return out(g);
}
const BRIDGE = [bridge(0), bridge(1)];
const BRIDGE_SNOW = snowTop([BRIDGE[0]], { maxRow: 12, thick: 1 });

// ---- the breakfast table, 46 × 22: three neighbours sitting behind it,
// stacks of pancakes on plates, a plain pot; frame 1: a fork lifted.
const sitter = (o) => person(o).slice(0, 12);
const STACK = [".pPpp.", "ppPPpP", "PpppPp", "nnnnnn"];
const POT = ["..kk..", ".cccck", "cccccc", ".cccc.", ".cccc."];
function table(f) {
  let g = blank(46, 22);
  g = stamp(g, sitter({ coat: "j", shade: "J", hair: "k", arm: f ? "up" : "out" }), 1, 0);
  g = stamp(g, sitter({ coat: "m", shade: "M", hat: "a" }), 15, 1);
  g = stamp(g, mirror(sitter({ coat: "z", shade: "Z", hair: "l", arm: f ? "out" : "up" })), 34, 0);
  g = stamp(g, STACK, 9, 9);
  g = stamp(g, STACK, 27, 9);
  g = stamp(g, POT, 20, 8);
  const cloth = [0, 1, 2, 3, 4].map((y) => Array.from({ length: 46 }, (_, x) => (y === 0 ? "n" : (Math.floor(x / 3) + y) % 2 ? "r" : "n")).join(""));
  g = stamp(g, cloth, 0, 13);
  return stamp(g, Array(4).fill("..aa".padEnd(42, ".") + "aa.."), 0, 18);
}
const TABLE = [table(0), table(1)];

// ---- the front of a house (the shared one), its host's hands empty: the
// bowl the door family's host holds is painted out.
const HOUSE = [0, 1, 2, 3, 4].map((f) => houseFront(f, { more: (g, k) => {
  if (k === 2) for (const y of [12, 13]) { hl(g, 9, 11, y, "Q"); px(g, 12, y, "k"); px(g, 13, y, "G"); }
  if (k > 2) for (const y of [12, 13]) { px(g, 4, y, "G"); px(g, 5, y, "D"); px(g, 6, y, "k"); px(g, 7, y, "Q"); }
} }));

// ---- the green: grass along the card, 4 tall, plain or under frost.
const grass = (W, frost) => [0, 1, 2, 3].map((y) => Array.from({ length: W }, (_, x) => {
  const k = (x * 7 + y * 5) % 11;
  if (y === 0) return k < 3 ? (frost ? "n" : "G") : ".";
  if (frost) return y === 1 ? (k < 7 ? "n" : "g") : k < 3 ? "g" : y === 2 ? "H" : "E";
  return y === 1 ? (k < 4 ? "G" : "e") : y === 2 ? (k < 3 ? "E" : "e") : "E";
}).join(""));
const GREEN_W = 95; // no wider: this much finds a spot with nothing drawn above it on more cards
const GREEN = [grass(GREEN_W, false), grass(GREEN_W, true)];
// The country beyond the far end of the green, 48 × 11: two lines of low hills
// far off, frame 1 under snow. The sun comes up behind them.
const HILLS = [["0", "1"], ["2", "3"]].map(([far, near]) => {
  const g = grid(48, 11), [, , V] = pen(g);
  for (let x = 0; x < 48; x++) {
    const a = Math.round(11 - 8 * Math.sin((x / 47) * 2.6) ** 0.8), b = Math.round(10.6 - 4.6 * Math.max(0, Math.sin((x - 10) / 13.5)) ** 0.8);
    if (a <= 10) V(x, a, 10, far);
    if (b <= 10) V(x, b, 10, near);
  }
  return out(g);
});
// The sun, 15 × 15: a plain round disc, gold with a darker rim. No rays.
const SUN = [Array.from({ length: 15 }, (_, y) => Array.from({ length: 15 }, (_, x) => { const R = Math.hypot(x - 7, y - 7); return R > 7.3 ? "." : R > 6.2 ? "4" : "5"; }).join(""))];
// A note of the fife, 5 × 6.
const NOTE = [["..kk.", "..k.k", "..k..", "kkk..", "kkk..", "....."]];

// Snow on a head, inside the outline: white over the outline would leave its
// corners standing like horns on a white card.
const FOLK_SNOW = (frames, maxRow = 2) => snowTop(frames, { maxRow, rel: true });
const actorArt = (name, frames, pal = PD_PAL) => ({
  [name]: { frames, pal }, [`${name}Snow`]: { frames: FOLK_SNOW(frames), ring: false, pal },
});
const ART = {
  ...actorArt("folk0", FOLK[0]), ...actorArt("folk1", FOLK[1]), ...actorArt("folk2", FOLK[2]), ...actorArt("folk3", FOLK[3]),
  ...Object.assign({}, ...COATS.map((f, i) => actorArt(`coat${i}`, f, DARK_PAL))), ...actorArt("kid", KID),
  ...Object.assign({}, ...BEARERS.map((f, i) => actorArt(`bearer${i}`, f, i ? PD_PAL : DARK_PAL))),
  fifer: { frames: FIFER, pal: DARK_PAL }, fiferSnow: { frames: FOLK_SNOW(FIFER), ring: false, pal: PD_PAL },
  drummer: { frames: DRUMMER, pal: DARK_PAL }, drummerSnow: { frames: FOLK_SNOW(DRUMMER), ring: false, pal: PD_PAL },
  rider: { frames: RIDER, pal: DARK_PAL }, riderSnow: { frames: FOLK_SNOW(RIDER, 1), ring: false, pal: PD_PAL },
  call: { frames: CALL, pal: PD_PAL },
  ...Object.fromEntries(RUNNERS.flatMap((f, i) => [[`runner${i}`, { frames: f, pal: PD_PAL }], [`runner${i}Snow`, { frames: FOLK_SNOW(f), ring: false, pal: PD_PAL }]])),
  ...Object.fromEntries(LOOKERS.flatMap((f, i) => [[`look${i}`, { frames: f, pal: PD_PAL }], [`look${i}Snow`, { frames: FOLK_SNOW(f), ring: false, pal: PD_PAL }]])),
  ...Object.fromEntries(WATCH.flatMap((f, i) => [[`watch${i}`, { frames: f, pal: PD_PAL }], [`watch${i}Snow`, { frames: FOLK_SNOW(f), ring: false, pal: PD_PAL }]])),
  church: { frames: CHURCH, pal: DARK_PAL }, churchSnow: { frames: CHURCH_SNOW, ring: false, pal: PD_PAL },
  lantern: { frames: LANTERN, ring: false, pal: PD_PAL }, handlamp: { frames: HANDLAMP, pal: PD_PAL },
  bridge: { frames: BRIDGE, pal: PD_PAL }, bridgeSnow: { frames: BRIDGE_SNOW, ring: false, pal: PD_PAL },
  table: { frames: TABLE, pal: PD_PAL },
  houseA: { frames: HOUSE, pal: HOUSE_PAL },
  houseB: { frames: HOUSE, pal: HOUSE_PAL2 },
  green: { frames: GREEN, ring: false, pal: PD_PAL }, sun: { frames: SUN, ring: false, pal: PD_PAL }, hills: { frames: HILLS, ring: false, pal: PD_PAL },
  note: { frames: NOTE, pal: { ...PD_PAL, o: "#f6f6f2" } },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const SCENES = ["church", "sunday", "lanterns", "gathering", "green", "rider", "breakfast", "parade", "runners", "vigil"];
// The scenes of a sequence, from the part and the sun; in the morning the
// three take turns, the rider first under a clear or partly clear sky, the
// parade first under any other.
function sceneOf(ctx) {
  const c = ctx || {}, ph = c.phase, small = ph === "night" && c.rising === true;
  if (c.part === "lead") {
    if (small || ph === "dawn" || ph === "morning") return ["church"];
    return [ph === "afternoon" ? "sunday" : "lanterns"];
  }
  if (small) return ["gathering"];
  if (ph === "dawn") return ["green"];
  if (ph === "morning") return !c.family || c.family === "clear" || c.family === "partly" ? ["rider", "breakfast", "parade"] : ["parade", "rider", "breakfast"];
  return [ph === "afternoon" ? "runners" : "vigil"];
}
// The decorations standing on the cards for this context (all of its scenes).
const DECORS = { church: ["church"], sunday: ["watch"], lanterns: ["church"], gathering: ["green"], green: ["green"], rider: ["doors"], breakfast: ["table"], parade: [], runners: ["cups"], vigil: ["bridge"] };
const decorsOf = (ctx) => [...new Set(sceneOf(ctx).flatMap((s) => DECORS[s]))];
// What the weather does to the scenes.
function weatherOf(ctx) {
  const c = ctx || {}, b = c.band, f = c.family, small = c.phase === "night" && c.rising === true;
  return {
    umbrellas: wet(c), // over who stands; the runners splash
    frost: f === "snow" || b === "freezing" || (b === "cold" && (c.phase === "dawn" || small)),
    breath: b === "freezing" || b === "cold" || b === "cool",
    sun: c.phase === "dawn" && (f === "clear" || f === "partly"),
    cups: b === "hot" ? 2 : 1,
    onlookers: b === "hot" ? 4 : 3,
    swing: windOf(c),
    glow: f === "fog" ? 1.4 : 1,
  };
}

// ---- the crowd on the green: neighbours at the near side, figures in long
// coats at the far end, two looking each way, the same coats on both sides;
// beyond them low hills, and the sun over the hills. [sprite, x px, mirrored]
const CROWD = [["folk0", 0, false], ["folk1", 12, false], ["kid", 23, false], ["folk2", 34, false], ["folk3", 46, false], ["folk1", 58, false]];
const FAR = [["coat0", 98, false], ["coat1", 110, false], ["coat1", 124, true], ["coat0", 136, true]];
const EARLY = [0, 2, 3, 5]; // the neighbours who are there in the small hours
const CROWD_W = GREEN_W * 2, LIFT = 16, PH = 40, KID_H = 32, STILL = 6, CROWD_H = PH + LIFT + 2;
const HILLS_X = 94, SUN_AT = [157, 18]; // the hills' left edge; the sun's top left: past the last figure, its lower third behind the hills
// Who is on the green now: [sprite, x, mirrored, "crowd" or "coat"].
const onGreen = (ctx) => [...CROWD.filter((p, i) => !smallHours(ctx) || EARLY.includes(i)).map((p) => [...p, "crowd"]), ...FAR.map((p) => [...p, "coat"])];
const topOf = (name) => CROWD_H - 4 - (name === "kid" ? KID_H - 1 : PH);
// Their mouths, px in the decoration's box (each head is on the same rows).
const mouthsOf = (ctx) => onGreen(ctx).map(([name, x, flip]) => [x + (flip ? 6 : 18), topOf(name) + 13]);
// Umbrellas so that everyone stands under one: each covers whoever is within its canopy.
function shelter(xs) {
  const at = [];
  for (const x of [...xs].sort((a, b) => a - b)) if (!at.length || x > at[at.length - 1].x + 16) at.push({ x, to: x }); else at[at.length - 1].to = x;
  return at.map((u) => (u.x + u.to) / 2 + 12 - 18); // its left edge: the shaft (18 px in) midway between the two
}
function drawGreen(box) {
  const S = sprites(), ctx = box.ctx || {}, w = weatherOf(ctx), snow = ctx.family === "snow", folk = onGreen(ctx);
  let h = "";
  // steady, from far to near: the sun, the hills before it, the grass, the people
  if (w.sun) h += imgHtml(S.sun, SUN_AT[0], SUN_AT[1], { attrs: "data-sun" });
  h += frameHtml(S.hills, snow ? 1 : 0, HILLS_X, CROWD_H - 6 - S.hills.h, { attrs: "data-hills" });
  h += frameHtml(S.green, w.frost ? 1 : 0, 0, CROWD_H - S.green.h, { attrs: `data-grass="${w.frost ? "frost" : "grass"}"` });
  // the umbrellas first: the shafts stay behind the people
  if (w.umbrellas) for (const x of shelter(folk.map((p) => p[1]))) h += imgHtml(sharedArt().umbrella, x, topOf("folk0") - 10, { cls: "umbrella", attrs: "data-umbrella" });
  for (const [name, x, flip, tag] of folk) {
    const sp = S[name];
    h += `<div data-person="${tag}" style="position:absolute;left:${x}px;top:${topOf(name)}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, STILL, 0, 0, { flip })}${snow ? frameHtml(S[`${name}Snow`], STILL, 0, 0, { flip }) : ""}</div>`;
  }
  box.el.innerHTML = h;
}
// Breath from the mouths in turn, now and then, while the crowd waits.
function breathing(run, d) {
  let n = 0;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const ctx = run.ctx(), all = mouthsOf(ctx), [x, y] = all[(n++ * 3) % all.length];
    if (DECOR.state === "shown" && weatherOf(ctx).breath) for (const box of boxesOf(d)) breath(run, box.x + x, box.y + y, { parent: d.g });
    run.later(650, tick);
  };
  tick();
}

// ---- the church: the lanterns (lit in the "lanterns" scene) hang in the
// steeple's high window and swing with the wind.
const CH_W = 64, CH_H = 96, WIN = { x: 10, y: 34, w: 18, h: 14 }; // the window in the painted church
const LAMPS_AT = [11, 21];
function drawChurch(box) {
  const S = sprites(), ctx = box.ctx || {}, w = weatherOf(ctx), lit = box.data.lit;
  let h = "";
  if (lit) h += `<div data-glow>${steadyGlowHtml(Math.round(62 * w.glow), 19, 41, { opacity: 0.9 })}</div>`;
  h += frameHtml(S.church, lit ? 1 : 0, 0, 0, { attrs: "data-church" });
  if (ctx.family === "snow") h += frameHtml(S.churchSnow, 0, 0, 0);
  if (lit) h += LAMPS_AT.map((x) => `<div data-lamp style="position:absolute;left:${x}px;top:${WIN.y}px;width:${S.lantern.w}px;height:${S.lantern.h}px">${imgHtml(S.lantern, 0, 0)}</div>`).join("");
  box.el.innerHTML = h;
  for (const l of box.el.querySelectorAll("[data-lamp]")) sway(l, w.swing, { k: w.swing > 1 ? 0.8 : 0.3, origin: "50% 0" });
}

// Frame f of a decoration's one moving part (sel, painted by sprite name), kept for the next drawing.
function step(d, sel, name, f) {
  if (!d || d.dead) return;
  d.data.frame = f;
  for (const b of boxesOf(d)) setFrame(b.el.querySelector(sel), sprites()[name], f);
}

// ---- the old wooden bridge
const BR_W = 108, BR_H = 38;
function drawBridge(box) {
  const S = sprites(), ctx = box.ctx || {};
  box.el.innerHTML = frameHtml(S.bridge, box.data.frame, 0, 0, { attrs: "data-bridge" }) + (ctx.family === "snow" ? frameHtml(S.bridgeSnow, 0, 0, 0) : "");
}

// ---- the breakfast table (indoors: nothing for the weather outside)
function drawTable(box) {
  box.el.innerHTML = frameHtml(sprites().table, box.data.frame, 0, 0, { attrs: "data-table" });
}

// ---- the two front doors the rider calls at
const DOORS_W = 100, DOORS_H = 44, DOOR_X = [2, 56];
function drawDoors(box) {
  const S = sprites(), sn = box.ctx && box.ctx.family === "snow";
  box.el.innerHTML = [S.houseA, S.houseB].map((sp, i) => frameHtml(sp, box.data.open[i], DOOR_X[i], 0, { attrs: `data-door="${i}"` })
    + (sn ? `<div style="position:absolute;left:${DOOR_X[i] + 2}px;top:0;width:${sp.w - 4}px;height:3px;background:#fff"></div>` : "")).join("");
}
function setDoor(run, d, i, f) {
  if (!d || d.dead) return;
  d.data.open[i] = f;
  for (const b of boxesOf(d)) setFrame(b.el.querySelector(`[data-door="${i}"]`), sprites()[i ? "houseB" : "houseA"], f);
}
// A door opens, its host comes into it and waves, then it shuts again.
async function answer(run, d, i) {
  for (const [f, ms] of [[1, 220], [2, 350], [4, 500], [2, 250], [4, 700], [2, 200], [1, 200], [0, 0]]) {
    setDoor(run, d, i, f);
    if (ms && !(await run.sleep(ms))) return;
  }
}

// ---- the onlookers: with cups of water (the day) or just watching (Sunday)
const LOOK_GAP = 22, REST = -1;
const lookerOf = (cups, i) => `${cups ? "look" : "watch"}${i % (cups ? 4 : 3)}`;
const lookFrame = (box, i) => (box.data.cups && weatherOf(box.ctx).cups > 1 ? 2 : 0) + (box.data.frame === REST ? 0 : (box.data.frame + i) % 2);
function drawOnlookers(box) {
  const S = sprites(), ctx = box.ctx || {}, w = weatherOf(ctx), cups = box.data.cups, snow = ctx.family === "snow";
  const n = cups ? w.onlookers : 3;
  let h = "";
  if (w.umbrellas) for (let i = 0; i < n; i++) h += imgHtml(sharedArt().umbrella, i * LOOK_GAP - 8, LIFT - 10, { cls: "umbrella", attrs: "data-umbrella" });
  for (let i = 0; i < n; i++) {
    const name = lookerOf(cups, i), sp = S[name], f = lookFrame(box, i);
    h += `<div data-onlooker style="position:absolute;left:${i * LOOK_GAP}px;top:${LIFT}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, f, 0, 0)}`
      + (snow ? frameHtml(S[`${name}Snow`], f, 0, 0) : "") + "</div>";
  }
  box.el.innerHTML = h;
}
// The onlookers wave (their arms go up and down) while someone of the pass is
// near them, and only then; the watch ends with the pass, or when it halts.
const NEAR = 150;
function waving(d, f) {
  if (!d || d.dead || d.data.frame === f) return;
  d.data.frame = f;
  for (const b of boxesOf(d)) b.el.querySelectorAll("[data-onlooker]").forEach((el, i) => { for (const q of el.children) setFrame(q, sprites()[lookerOf(d.data.cups, i)], lookFrame(b, i)); });
}
async function cheering(run, d, C, M) {
  if (!d || d.dead) return;
  d.data.pass = C;
  for (let f = 0; !C.done && !C.halted && !run.dead && !d.dead && !d.leaving; f++) {
    const box = firstBox(d), mid = box && box.x + box.w / 2;
    const near = box && M.some((m) => { const p = shown(m.a.el) && actorAt(m.a.el); return p && Math.abs(p.x - mid) < NEAR && Math.abs(p.y - (box.y + box.h)) < 8; });
    waving(d, near ? f % 2 : REST);
    if (!(await run.sleep(400))) return;
  }
  if (d.data.pass === C) waving(d, REST);
}

// ---- decorations: one of each, on its own card, kept while the context has it
// (need: a card this wide first, so that the visitors have room to come up
// beside it; room: with this much above it first)
const RIDER_ROOM = 72;
const SPECS = {
  green: { zone: "top-right", need: 60, w: CROWD_W, h: CROWD_H, draw: drawGreen, data: {} },
  church: { zone: "top-right", w: CH_W, h: CH_H, draw: drawChurch, data: {} },
  bridge: { zone: "top-right", need: 120, w: BR_W, h: BR_H, draw: drawBridge, data: { frame: 0 } },
  table: { zone: "top-left", need: 60, w: 96, h: 48, draw: drawTable, data: { frame: 0 } },
  doors: { zone: "top-right", need: 90, room: RIDER_ROOM, w: DOORS_W, h: DOORS_H, draw: drawDoors, data: { open: [0, 0] } },
  cups: { zone: "centre-top", need: 120, at: 0.5, w: 4 * LOOK_GAP + 8, h: PH + LIFT, draw: drawOnlookers, data: { frame: REST, cups: true } },
  watch: { zone: "centre-top", need: 120, at: 0.5, w: 3 * LOOK_GAP + 8, h: PH + LIFT, draw: drawOnlookers, data: { frame: REST, cups: false } },
};
function placed(run, id) {
  const st = run.patriots;
  if (st.decor[id] && !st.decor[id].dead && !st.decor[id].leaving) return st.decor[id];
  const spec = SPECS[id];
  const d = (st.decor[id] = run.decorate({
    ...spec, id, inset: 10, sink: 2,
    // on the doors' card the table keeps to the other end: the rider reins in between them
    ...(id === "table" && st.decor.doors && !st.decor.doors.dead ? { follow: st.decor.doors } : {}),
    data: { cards: new Set(), ...JSON.parse(JSON.stringify(spec.data)), lit: false },
    pick: (cards, dd) => {
      const taken = new Set();
      for (const [k, x] of Object.entries(st.decor)) {
        // the breakfast table may share the doors' card where both fit with the rider between them
        if (k === id || !x || x.dead || (id === "table" && k === "doors")) continue;
        for (const el of x.data.cards) taken.add(el);
      }
      const doors = id === "table" && st.decor.doors && !st.decor.doors.dead ? st.decor.doors.data.cards : null;
      const fits = (c) => c.width >= spec.w + 16 + (doors && doors.has(c.el) ? DOORS_W + 96 : 0);
      const free = (c) => fits(c) && !taken.has(c.el), roomy = (c) => free(c) && c.width >= spec.w + (spec.need || 0) && !(c.room < (spec.room || 0));
      const ok = [roomy, free].find((f) => cards.some(f)) || fits;
      return keepChoice(cards, dd.data.cards, 1, ok);
    },
    keep: () => decorsOf(run.ctx()).includes(id),
    grow: (box) => settleIn(run, box, { ms: 500 }),
  }));
  return d;
}

// ---- walkers
const NEIGHBOUR = { name: "neighbour" }; // data-sf-actor of a neighbour (the self-test looks for one)
function dress(run, look, S, name, o = {}) {
  return (el) => {
    LOOKS.dress(run, el, look, {
      ...(o.umbrella === false ? {} : { umbrella: o.umbrella || [2, -10] }),
      strips: { ...(S[`${name}Snow`] ? { snow: S[`${name}Snow`] } : {}) },
      mouth: [6, 9], // no glow: only the lanterns of the lantern walk shine
    });
  };
}
// A way along the tops of the cards past card c, towards side: all of c, up
// to o.before cards behind it and o.after ahead, each the nearest beside the
// last, walked whole (the last one after c at most o.walk px). It ends before
// a card of o.wall (elements: other things stand there). o.start: he comes
// down at this x on c instead, with no card before it. cards: the platforms,
// with o.room px above them. → { legs, k: the leg on c }
function wayPast(cards, c, side, o = {}) {
  const PAD = 26, wall = o.wall || [], used = new Set([c]), vw = o.vw || innerWidth, vh = o.vh || innerHeight;
  const list = cards.filter((q) => q.width >= 100 && !(q.room < (o.room || 56)));
  const next = (q, dir) => { // the nearest card beside q, dir 1 ahead, -1 behind
    const east = side * dir > 0;
    let best = null, cost = Infinity;
    for (const n of list) {
      const dx = east ? n.l - q.r : q.l - n.r, dy = Math.abs(n.top - q.top), k = Math.hypot(dx, dy);
      if (used.has(n) || dx < -8 || dx > Math.max(300, vw * 0.5) || dy > Math.max(200, vh * 0.45) || k >= cost) continue;
      best = n; cost = k;
    }
    if (!best || wall.includes(best.el)) return null;
    used.add(best);
    return best;
  };
  const legs = [cardLeg(c, side, PAD)], begun = o.start != null;
  if (begun) legs[0].x0 = o.start;
  let q = c, k = 0;
  for (let i = 0; i < (begun ? 0 : o.before || 0) && (q = next(q, -1)); i++, k++) legs.unshift(cardLeg(q, side, PAD));
  q = c;
  for (let i = 0; i < (o.after || 0) && (q = next(q, 1)); i++) legs.push(cardLeg(q, side, PAD));
  const L = legs[legs.length - 1];
  if (o.walk && legs.length - 1 > k) L.x1 = side > 0 ? Math.min(L.x1, L.x0 + o.walk) : Math.max(L.x1, L.x0 - o.walk);
  return { legs, k };
}
// The side with more room beside a decoration's box: 1, they come from the
// left and stop left of it; -1, from the right.
const roomySide = (box) => (box.x - box.card.l >= box.card.r - (box.x + box.w) ? 1 : -1);
const beside = (box, side, off) => (side > 0 ? box.x - off : box.x + box.w + off);
// A company walking the cards: list = [[sprite name, actor name, extras]].
// o: speed, cycle, gap, lag, via (a decoration: the way goes past it; none: a
// card with an empty top), before, after, walk, room, start (wayPast), stops(C, M,
// leg, k, box, legs), started(C, M). Whoever ends in the middle of the screen walks
// off into a fade; only a way that ends near the screen's edge ends in a jump.
async function company(run, ctx, side, list, o = {}) {
  // never a new pass under a dialog or a scroll (some begin after a pause)
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = o.look || LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, box = firstBox(o.via);
  // the cards where something else than o.via stands: nobody walks through it
  const cards = DECOR.forPass(run.owner), wall = Object.values(run.patriots.decor).filter((d) => !d.dead && d !== o.via).flatMap((d) => boxesOf(d).map((b) => b.card.el));
  const card = box ? cards.find((c) => c.el === box.card.el) : pickCard(cards, 150, { room: 56, avoid: wall });
  const way = card && wayPast(cards, card, side, { ...o, wall });
  return castPass(run, { side, cards: cards.filter((c) => !wall.includes(c.el)), legs: way ? way.legs : undefined, speed: (o.speed || 50) * k, cycle: (o.cycle || 560) / k }, async (C, route) => {
    const M = list.map(([sp, name, x = {}]) => {
      const a = C.actor(S[sp], name, { dress: (el) => { dress(run, look, S, sp, x)(el); if (x.wear) x.wear(el, S); } });
      return { a, x };
    });
    if (o.started) o.started(C, M);
    const stops = way && box && o.stops ? o.stops(C, M, way.legs[way.k], way.k, box, way.legs) : [];
    const last = route ? route[route.length - 1] : null, d = last ? legDir(last) : 1, off = last && (d > 0 ? innerWidth - last.x1 : last.x1) > 130;
    return groupPass(C, route, M, { side, gap: o.gap || 24, lag: o.lag, stand: STILL, stops,
      legEnd: async (m, g) => {
        if (!off || g < route.length - 1) return true;
        const a = m.a, x = a.x;
        C.pose(a, -1, d);
        a.x += d * 24;
        await C.move(a.el, [{ ...C.at(a, x, a.y), opacity: 1 }, { ...C.at(a, a.x, a.y), opacity: 0 }], (24000 / a.speed));
        return false; // gone: no jump across the dashboard
      } });
  });
}
// A stop where the way ends: they gather at x on leg k, o.beat() plays, they
// stand ms, then they fade where they stand.
const arrive = (C, M, k, L, x, ms, o = {}) => ({
  leg: k, x: onLeg(L, x), end: true, indoor: o.indoor, action: async () => {
    if ((o.beat && !(await o.beat())) || !(await C.wait(ms))) return false;
    return (await Promise.all(M.map((m) => C.move(m.a.el, [{ ...C.at(m.a, m.a.x, m.a.y), opacity: 1 }, { ...C.at(m.a, m.a.x, m.a.y), opacity: 0 }], 800)))).every(Boolean);
  },
});

// The fife and drum: the players lead, the others follow them; notes leave
// the fife (inside the player's own element, so that they stay with it).
function parade(run, ctx, side, d, sunday) {
  const tail = sunday
    ? [["kid", "child"], ["folk2", "walker"], ["folk3", "walker"]]
    : [["coat0", "company"], ["coat2", "company"], ["coat1", "company"]];
  return company(run, ctx, side, [["fifer", "fifer", { umbrella: false }], ["drummer", "drummer", { umbrella: false }], ...tail], {
    speed: 42, gap: 38, cycle: 600, via: d, after: 1, walk: 170,
    started: (C, M) => {
      const el = M[0].a.el;
      follow(run, el, (p) => {
        if (shown(el) && Math.random() < 0.6) rise(run, el, sprites().note, p.w / 2 + p.d * 12, 10, { up: 14, dx: p.d * 8, ms: 1400 });
      }, 420);
      cheering(run, d, C, M);
    },
  });
}

// The runners stream past the cups in three loose groups, right across the
// dashboard; in the wet they splash.
const PACK = [[0, 0], [1, 260], [2, 560], [3, 2000], [4, 2300], [5, 2520], [1, 4100], [3, 4380], [0, 4720]]; // [runner, ms after the first]
function running(run, ctx, side, d) {
  const look = LOOKS.of(ctx), w = weatherOf(ctx);
  return company(run, ctx, side, PACK.map(([i]) => [`runner${i}`, "runner", { umbrella: false }]), {
    look, speed: 112, cycle: 320, lag: (i) => PACK[i][1], via: d, before: 6, after: 6,
    started: (C, M) => {
      cheering(run, d, C, M);
      if (w.umbrellas) for (const m of M) follow(run, m.a.el, (p) => { if (shown(m.a.el)) puff(run, p.x, p.y - 2, { n: 4, spread: 16, colour: PAL.v, ms: 420, dy: -4 }); }, 300);
    },
  });
}

// The warning ride: the rider trots over the cards, reins in beside the doors,
// turns to them and calls with a hand raised; the doors open and the
// neighbours come out to wave; he rides on. Where the breakfast table stands
// on the doors' card he comes down between the two and rides away from it.
const CALL_AT = [35, -19]; // the call's box on the rider: ahead of the mouth, over the horse's head
const HALF = 36; // half the rider, px
// The table and the doors when both stand on one card: → { side (away from the table), start }, else null.
function clearOf(table, doors) {
  if (!table || !doors || table.card.el !== doors.card.el) return null;
  const side = table.x < doors.x ? 1 : -1;
  return { side, start: beside(table, -side, HALF + 4) };
}
function ride(run, ctx, side, doors, table) {
  const apart = clearOf(firstBox(table), firstBox(doors));
  let call = null;
  const wear = (el, S) => { call = wearFrame(el, S.call, CALL_AT[0], CALL_AT[1], "call"); call.style.visibility = "hidden"; };
  return company(run, ctx, apart ? apart.side : side, [["rider", "rider", { umbrella: false, wear }]], {
    speed: 105, cycle: 420, via: doors, before: 6, after: 6, room: RIDER_ROOM, start: apart ? apart.start : null,
    stops: (C, M, L, k, box, legs) => {
      let at = apart ? apart.side : roomySide(box), leg = k, x = onLeg(L, beside(box, at, HALF));
      // no room on the doors' own card: at the end of the card before it, or the start of the next
      if (!apart && Math.abs(x - beside(box, at, HALF)) > 8) {
        const g = [k - 1, k + 1].find((i) => legs[i] && Math.abs(legs[i].y - L.y) < 8);
        if (g != null) { leg = g; x = g < k ? legs[g].x1 : legs[g].x0; at = Math.sign(box.x - x); }
      }
      return [{
        leg, x, action: async (m) => {
          const a = m.a, first = at > 0 ? 0 : 1;
          answer(run, doors, first);
          run.later(350, () => answer(run, doors, 1 - first));
          for (let i = 0; i < 10; i++) {
            C.pose(a, 5 + (i % 2), at);
            setFrame(call, sprites().call, i % 2);
            call.style.visibility = "";
            if (!(await C.wait(320))) return false;
          }
          call.style.visibility = "hidden";
          C.pose(a, 7, at);
          return C.wait(700);
        },
      }];
    },
  });
}

// The lantern walk: they come up to the near end of the old bridge and stand
// there a while. The lanterns hang from the hand held out and swing with the
// wind; an umbrella is held over the shoulder, apart from the lantern.
function vigil(run, ctx, d) {
  const w = weatherOf(ctx);
  const wear = (top) => (el, S) => {
    sway(run.wear(el, S.handlamp, 14, top, "handlamp"), w.swing, { k: 1.6, origin: "50% 0" });
    run.glow(el, w.glow > 1 ? 50 : 38, 19, top + 8);
    el.dataset.sfReach = "0"; // it swings from the hand: never above the walker's own top
  };
  const box = firstBox(d), side = box ? roomySide(box) : 1;
  const list = [0, 1, 2, 3].map((i) => [`bearer${i}`, "vigil", { umbrella: [-13, -10], wear: wear(i === 2 ? 16 : 20) }]);
  return company(run, ctx, side, list, {
    speed: 34, gap: 26, cycle: 680, via: d,
    stops: (C, M, L, k, b) => [arrive(C, M, k, L, beside(b, side, 14), 4500)],
  });
}
// Two more join the wait: they walk up to the crowd's near end and stand with it.
function joining(run, ctx, d) {
  return company(run, ctx, 1, [["folk1", NEIGHBOUR.name], ["kid", "child"]], {
    speed: 36, gap: 20, via: d, stops: (C, M, L, k, box) => [arrive(C, M, k, L, box.x - 8, 6000)],
  });
}
// Another neighbour comes over to the breakfast table and greets the sitters.
// From the doors, where they stand on the same card.
function guest(run, ctx, d, doors) {
  const box = firstBox(d), from = firstBox(doors), near = clearOf(box, from), side = near ? -near.side : box ? roomySide(box) : -1;
  return company(run, ctx, side, [["folk0", NEIGHBOUR.name]], {
    speed: 40, via: d, start: near ? beside(from, -side, 14) : null, stops: (C, M, L, k, b) => [arrive(C, M, k, L, beside(b, side, 14), 2500, { indoor: true, beat: () => C.hold([[M[0].a, [7, 6]]], 2000, 500) })],
  });
}

// ---- one sequence
async function play(run, ctx) {
  const st = run.patriots || (run.patriots = { decor: {} });
  run.pass = (run.pass || 0) + 1;
  const list = sceneOf(ctx), scene = list[(run.pass - 1) % list.length];
  const side = run.pass % 2 ? 1 : -1;
  for (const id of decorsOf(ctx)) {
    const d = placed(run, id);
    if (d.dead) continue;
    if (id === "church") setDecor(d, "lit", scene === "lanterns");
    if (id === "green" && !d.data.breathing) { d.data.breathing = true; breathing(run, d); }
  }
  const decor = (id) => st.decor[id] && !st.decor[id].dead ? st.decor[id] : null;
  if (scene === "church") {
    await company(run, ctx, side, [["folk2", NEIGHBOUR.name]], { speed: 40, via: decor("church"), after: 1, walk: 120 });
    return void (await run.sleep(2000));
  }
  if (scene === "sunday") {
    await parade(run, ctx, side, decor("watch"), true);
    return void (await run.sleep(1500));
  }
  if (scene === "lanterns") {
    await company(run, ctx, side, [["folk3", NEIGHBOUR.name], ["kid", "child"]], { speed: 34, gap: 20, via: decor("church") });
    return void (await run.sleep(3000));
  }
  if (scene === "gathering" || scene === "green") {
    if (!(await run.sleep(1500))) return;
    await joining(run, ctx, decor("green"));
    return void (await run.sleep(3000));
  }
  if (scene === "rider") {
    await ride(run, ctx, side, decor("doors"), decor("table"));
    return void (await run.sleep(1200));
  }
  if (scene === "breakfast") {
    const eat = async () => { for (let i = 0; i < 16; i++) { step(decor("table"), "[data-table]", "table", i % 2); if (!(await run.sleep(650))) return; } };
    await Promise.all([eat(), run.sleep(1500).then((ok) => ok && guest(run, ctx, decor("table"), decor("doors")))]);
    return void (await run.sleep(600));
  }
  if (scene === "parade") {
    await parade(run, ctx, side, null, false);
    return void (await run.sleep(800));
  }
  if (scene === "runners") {
    await running(run, ctx, side, decor("cups"));
    return void (await run.sleep(1200));
  }
  // the lantern walk; the water moves under the bridge
  const water = async () => { for (let i = 0; i < 16; i++) { step(decor("bridge"), "[data-bridge]", "bridge", i % 2); if (!(await run.sleep(900))) return; } };
  await Promise.all([water(), vigil(run, ctx, decor("bridge"))]);
}

defineSeason({
  id: "patriots-day-us",
  name: "Patriots' Day",
  since: "0.3.4",
  aka: ["Patriot's Day", "Marathon Monday"],
  cultures: ["usa"],
  region: ["Massachusetts", "Maine"],
  date: DATE.nthWeekday(4, 1, 3),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "dawn" }, // the green before sunrise, with snow caps too
    caps: true,
    actor: { name: "a neighbour walking to the green", select: '[data-sf-actor="neighbour"]' },
    decor: { name: "the crowd on the town green", id: "green", min: 1 },
  },
  internals: {
    PD_PAL, DARK_PAL, ART, sprites, SCENES, sceneOf, decorsOf, weatherOf, DECORS, CROWD, FAR, EARLY, CROWD_W, CROWD_H,
    person, FOLK, COATS, TONES, BEARERS, KID, LOOKERS, WATCH, FIFER, DRUMMER, RUNNERS, RIDER, CALL, CHURCH, LANTERN, HANDLAMP, BRIDGE, TABLE, GREEN, SUN, HILLS, NOTE, HOUSE, HILLS_X, SUN_AT, clearOf, onGreen, mouthsOf, shelter, wayPast, roomySide, beside, PACK, CALL_AT, SPECS,
  },
});
} // end of the show's own code
}

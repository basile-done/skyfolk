// patriots-day-us: Patriots' Day (USA; Massachusetts and Maine), the third Monday in April (lead-up the Sunday before: a quiet white church, a fife and drum parade in the afternoon, two lanterns in the steeple at dusk and night; the day: a crowd waiting on the town green before sunrise with figures in long coats at its far end, a rider calling a warning while doors open, a pancake breakfast and a fife and drum parade in the morning, runners streaming past onlookers with cups of water in the afternoon, a candle-lantern walk to an old wooden bridge at dusk and night)
//
// A commemoration, kept sober: no weapon of any kind, no firing, smoke or
// fighting, nobody falls, nothing is played for laughs. The dress of the
// re-enactors is not described by any source the show was built from, so
// they are plain dark figures in long coats, and the two sides are not told
// apart. No flag, no finish line, no clock, no numbers. The rider is an
// unnamed re-enactor of today.
//
// The scene of a sequence comes from the part and the sun (sceneOf):
//   lead   small hours, dawn, morning: the white church, its steeple dark
//          (the show's own, quiet); afternoon: the Sunday parade with
//          onlookers; dusk and night: two lanterns side by side in the
//          steeple.
//   day    small hours: a few early neighbours already wait on the green;
//          dawn: the crowd lines the green, the sun comes up; morning: the
//          rider, the breakfast table and the parade in turns; afternoon:
//          the runners and the onlookers; dusk and night: the lantern walk.
// Weather: rain and storms put umbrellas over the crowd and the onlookers
// (the runners splash on, the rider hurries, the players play on); snow
// lies on heads, on the green and on the roofs; in a cold or freezing dawn
// frost whitens the green; breath shows in the cool and cold; wind swings
// the lanterns; in the heat there are more cups of water; fog widens the
// glows.

// ---- palettes. "o" (the outline) is paler for the dark figures, so that
// they read on a dark card as well as on a white one.
const PD_PAL = {
  ...PAL,
  q: "#474c66", Q: "#343850", // the long coats and the cloak: plain dark
  H: "#cfd4da", h: "#e8e3d4", x: "#5a5f70", X: "#474b59", // church shade, clapboard, roofs
  m: "#8a5a5f", M: "#6e474c", z: "#6f7a5e", Z: "#566047", j: "#5b6f8c", J: "#475871", t: "#a98a5c", T: "#8a7048", // muted coats
  c: "#d9d2c0", E: "#2f7a3c", G: "#5fae58", L: "#ffd27a", p: "#e7b86a", P: "#c28f45", V: "#6a4a30",
};
const DARK_PAL = { ...PD_PAL, o: "#9b98ac" };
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
  else if (arm === "up") { P(6, 8, D); P(7, 7, D); P(8, 6, D); P(8, 5, "s"); }
  else if (arm === "wide") { H(0, 2, 9, D); H(7, 9, 9, D); P(0, 8, "s"); P(9, 8, "s"); }
  return out(g);
}
// Walk 0–3, jump 4, slip 5, stand 6, wave 7.
const walker = (o) => [
  person({ ...o, legs: "stride" }), person({ ...o, legs: "pass" }), person({ ...o, legs: "stride" }), person({ ...o, legs: "pass" }),
  person({ ...o, legs: "wide", arm: "up" }), person({ ...o, legs: "wide", arm: "wide" }),
  person({ ...o, legs: "pass" }), person({ ...o, legs: "pass", arm: "up" }),
];
const FOLK = [
  walker({ coat: "j", shade: "J", hat: "d" }), walker({ coat: "m", shade: "M", hair: "k" }),
  walker({ coat: "z", shade: "Z", hat: "a" }), walker({ coat: "t", shade: "T", hair: "l" }),
];
const COAT = walker({ coat: "q", shade: "Q", hat: "Q", long: true, hair: "a" });
// A child, 10 × 14: the adult without three rows of coat and legs.
const child = (frames) => frames.map((f) => f.filter((r, y) => ![9, 11, 14, 16].includes(y)));
const KID = child(walker({ coat: "r", shade: "d", hair: "a" }));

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

// The fife player, 16 × 18: the fife held level from the mouth, both hands on it.
function fifer(f) {
  let g = padTo(person({ coat: "q", shade: "Q", hat: "Q", long: true, legs: f % 2 ? "pass" : "stride" }), 16);
  const fife = [[7, 5, "l"], [8, 5, "p"], [9, 5, "l"], [10, 5, "p"], [11, 5, "l"], [12, 5, "p"], [13, 5, "l"], [14, 5, "p"], [15, 5, "a"],
    [9, 6, "s"], [12, 6, "s"], [5, 8, "Q"], [6, 8, "Q"], [7, 7, "Q"], [8, 7, "Q"], [9, 7, "Q"], [4, 9, "."], [4, 12, "q"]];
  return dots(g, fife);
}
const FIFER = [0, 1, 2, 3].map(fifer).concat([fifer(1), fifer(1), fifer(1), fifer(1)]);
// The drummer, 17 × 18: a side drum at the hip on a strap (white skin,
// red shell with cord, wooden rims), two sticks beating.
const DRUM = ["nnnnnnnnn", "aaaaaaaaa", "ryrrryrrr", "rryryrrry", "rrryrrryr", "aaaaaaaaa"];
function drummer(f) {
  let g = padTo(person({ coat: "q", shade: "Q", hat: "Q", long: true, legs: f % 2 ? "pass" : "stride" }), 17);
  g = stamp(g, DRUM, 8, 9);
  const up = f % 2;
  return dots(g, [[3, 7, "l"], [4, 8, "l"], [5, 9, "l"], [5, 8, "Q"], [6, 9, "Q"], [7, 8, "s"],
    ...(up ? [[8, 7, "a"], [9, 6, "a"], [10, 5, "a"], [14, 8, "a"], [15, 8, "a"]] : [[8, 8, "a"], [9, 8, "a"], [12, 7, "a"], [13, 6, "a"], [14, 5, "a"]])]);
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
// horse, a rider in a plain dark cloak that streams behind. Frames 0–3 trot,
// 4 jump, 5 and 6 calling (a hand by the mouth, the call going out), 7 stand.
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
  // head: plain dark hair and hat shape, no detail
  H(13, 16, 0 + y0, "Q"); H(12, 17, 1 + y0, "Q"); H(13, 16, 2 + y0, "s"); H(13, 16, 3 + y0, "s"); H(13, 15, 4 + y0, "s"); V(13, 2 + y0, 3 + y0, "a"); P(16, 2 + y0, "k");
  if (call) {
    // a hand cupped beside the mouth, three marks of the call
    P(16, 7 + y0, "q"); P(17, 6 + y0, "q"); P(18, 5 + y0, "q"); P(18, 4 + y0, "s"); P(18, 3 + y0, "s");
    const marks = f === 5 ? [[20, 2], [21, 1], [21, 3], [20, 4]] : [[21, 2], [22, 1], [22, 3], [21, 4], [24, 0], [25, 1], [25, 2], [25, 3], [24, 4]];
    for (const [x, y] of marks) if (y < 4) P(x, y, "y");
  } else {
    H(15, 17, 7 + y0, "Q"); P(18, 8 + y0, "s"); P(19, 9 + y0, "k"); P(20, 9 + y0, "k"); P(21, 8, "k");
  }
  return out(g);
}
const RIDER = [0, 1, 2, 3, 4, 5, 6, 7].map(rider);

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
// A signal lantern, 3 × 6 (hung by its ring): iron frame, a warm pane.
const LANTERN = [[".k.", "kkk", "LyL", "yLy", "LyL", "kkk"]];
// A candle lantern carried in the hand, 3 × 5.
const HANDLAMP = [[".k.", "kkk", "kLk", "kyk", "kkk"]];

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
  const [rows] = [["..aa".padEnd(42, ".") + "aa..", "..aa".padEnd(42, ".") + "aa..", "..aa".padEnd(42, ".") + "aa..", "..aa".padEnd(42, ".") + "aa.."]];
  return stamp(g, rows, 0, 18);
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
const GREEN_W = 94;
const GREEN = [grass(GREEN_W, false), grass(GREEN_W, true)];
// The sun coming up behind the far end, 16 × 8: a half disc.
const SUN = [["......yyyy......", "....yyLLLLyy....", "...yLLnnnnLLy...", "..yLnnnnnnnnLy..", ".yLnnnnnnnnnnLy.", ".yLnnnnnnnnnnLy.", "yLLnnnnnnnnnnLLy", "yLLLLLLLLLLLLLLy"]];
// A note of the fife, 5 × 6.
const NOTE = [["..kk.", "..k.k", "..k..", "kkk..", "kkk..", "....."]];

const FOLK_SNOW = (frames) => snowTop(frames, { maxRow: 3, thick: 2, rel: true });
const EYES = (frames) => shadesOn(frames, (f) => { const y = f.findIndex((r) => /s+ks/.test(r)); return y < 0 ? null : [y, f[y].indexOf("k") - 2, f[y].indexOf("k") + 1]; });
const actorArt = (name, frames, pal = PD_PAL) => ({
  [name]: { frames, pal }, [`${name}Snow`]: { frames: FOLK_SNOW(frames), ring: false, pal },
  [`${name}Shades`]: { frames: EYES(frames), ring: false, pal },
});
const ART = {
  ...actorArt("folk0", FOLK[0]), ...actorArt("folk1", FOLK[1]), ...actorArt("folk2", FOLK[2]), ...actorArt("folk3", FOLK[3]),
  ...actorArt("coat", COAT, DARK_PAL), ...actorArt("kid", KID),
  fifer: { frames: FIFER, pal: DARK_PAL }, fiferSnow: { frames: FOLK_SNOW(FIFER), ring: false, pal: PD_PAL },
  drummer: { frames: DRUMMER, pal: DARK_PAL }, drummerSnow: { frames: FOLK_SNOW(DRUMMER), ring: false, pal: PD_PAL },
  rider: { frames: RIDER, pal: DARK_PAL }, riderSnow: { frames: snowTop(RIDER, { maxRow: 2, thick: 2, rel: true, skip: "y" }), ring: false, pal: PD_PAL },
  ...Object.fromEntries(RUNNERS.map((f, i) => [`runner${i}`, { frames: f, pal: PD_PAL }])),
  ...Object.fromEntries(LOOKERS.flatMap((f, i) => [[`look${i}`, { frames: f, pal: PD_PAL }], [`look${i}Snow`, { frames: FOLK_SNOW(f), ring: false, pal: PD_PAL }]])),
  ...Object.fromEntries(WATCH.flatMap((f, i) => [[`watch${i}`, { frames: f, pal: PD_PAL }], [`watch${i}Snow`, { frames: FOLK_SNOW(f), ring: false, pal: PD_PAL }]])),
  church: { frames: CHURCH, pal: DARK_PAL }, churchSnow: { frames: CHURCH_SNOW, ring: false, pal: PD_PAL },
  lantern: { frames: LANTERN, pal: PD_PAL }, handlamp: { frames: HANDLAMP, pal: PD_PAL },
  bridge: { frames: BRIDGE, pal: PD_PAL }, bridgeSnow: { frames: BRIDGE_SNOW, ring: false, pal: PD_PAL },
  table: { frames: TABLE, pal: PD_PAL },
  houseA: { frames: HOUSE, pal: HOUSE_PAL },
  houseB: { frames: HOUSE, pal: HOUSE_PAL2 },
  green: { frames: GREEN, ring: false, pal: PD_PAL }, sun: { frames: SUN, ring: false, pal: PD_PAL },
  note: { frames: NOTE, pal: { ...PD_PAL, o: "#f6f6f2" } },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const SCENES = ["church", "sunday", "lanterns", "gathering", "green", "rider", "breakfast", "parade", "runners", "vigil"];
// The scenes of a sequence, from the part and the sun; in the morning the
// three take turns.
function sceneOf(ctx) {
  const c = ctx || {}, ph = c.phase, small = ph === "night" && c.rising === true;
  if (c.part === "lead") {
    if (small || ph === "dawn" || ph === "morning") return ["church"];
    return [ph === "afternoon" ? "sunday" : "lanterns"];
  }
  if (small) return ["gathering"];
  if (ph === "dawn") return ["green"];
  if (ph === "morning") return ["rider", "breakfast", "parade"];
  return [ph === "afternoon" ? "runners" : "vigil"];
}
// The decorations standing on the cards for this context (all of its scenes).
const DECORS = { church: ["church"], sunday: ["watch"], lanterns: ["church"], gathering: ["green"], green: ["green"], rider: ["doors"], breakfast: ["table"], parade: [], runners: ["cups"], vigil: ["bridge"] };
const decorsOf = (ctx) => [...new Set(sceneOf(ctx).flatMap((s) => DECORS[s]))];
// What the weather does to the scenes.
function weatherOf(ctx) {
  const c = ctx || {}, b = c.band, f = c.family, small = c.phase === "night" && c.rising === true;
  return {
    umbrellas: wet(c),
    frost: f === "snow" || b === "freezing" || (b === "cold" && (c.phase === "dawn" || small)),
    breath: b === "freezing" || b === "cold" || b === "cool",
    sun: c.phase === "dawn" && (f === "clear" || f === "partly"),
    cups: b === "hot" ? 2 : 1,
    onlookers: b === "hot" ? 4 : 3,
    splash: wet(c),
    swing: windOf(c),
    glow: f === "fog" ? 1.4 : 1,
  };
}

// ---- the crowd on the green: neighbours on the near side, figures in long
// coats at the far end, two looking each way. [sprite, x px, frame, mirrored]
const CROWD = [["folk0", 2, 6, false], ["folk1", 18, 6, false], ["kid", 34, 6, false], ["folk2", 46, 6, false], ["folk3", 62, 6, false], ["folk1", 78, 6, false]];
const FAR = [["coat", 112, 6, false], ["coat", 126, 6, false], ["coat", 150, 6, true], ["coat", 164, 6, true]];
const EARLY = [0, 2, 3, 5]; // the neighbours who are there in the small hours
const CROWD_W = GREEN_W * 2, LIFT = 16, PH = 40, CROWD_H = PH + LIFT + 2;
function drawGreen(box) {
  const S = sprites(), ctx = box.ctx || {}, w = weatherOf(ctx), small = ctx.phase === "night" && ctx.rising === true;
  let h = "";
  if (w.sun) h += `<div data-sun style="position:absolute;left:122px;top:${CROWD_H - 24}px">${steadyGlowHtml(70, 16, 14, { opacity: 0.7 })}${imgHtml(S.sun, 0, 2)}</div>`;
  h += imgHtml(S.green, 0, CROWD_H - S.green.h, { attrs: "data-green", style: "display:none" });
  h += frameHtml(S.green, w.frost ? 1 : 0, 0, CROWD_H - S.green.h, { attrs: `data-grass="${w.frost ? "frost" : "grass"}"` });
  const snow = ctx.family === "snow";
  const one = ([name, x, f, flip], i, sp, tag) => {
    const y = CROWD_H - 4 - sp.h + (name === "kid" ? 1 : 0);
    let s = `<div data-person="${tag}" style="position:absolute;left:${x}px;top:${y}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, f, 0, 0, { flip })}`;
    if (snow) s += frameHtml(S[`${name}Snow`], f, 0, 0, { flip });
    return s + "</div>";
  };
  // the umbrellas first: the shafts stay behind the people
  if (w.umbrellas) CROWD.forEach(([, x], i) => {
    if (i % 2 || (small && !EARLY.includes(i))) return;
    h += imgHtml(sharedArt().umbrella, x - 6, CROWD_H - 4 - PH - 10, { cls: "umbrella", attrs: "data-umbrella" });
  });
  CROWD.forEach((p, i) => { if (!small || EARLY.includes(i)) h += one(p, i, S[p[0]], "crowd"); });
  FAR.forEach((p, i) => { h += one(p, i, S.coat, "coat"); });
  box.el.innerHTML = h;
}
// Breath from a few mouths, now and then, while the crowd waits.
function breathing(run, d) {
  let n = 0;
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    if (DECOR.state === "shown" && weatherOf(run.ctx()).breath) for (const box of boxesOf(d)) {
      const all = [...CROWD, ...FAR], p = all[(n * 3 + 1) % all.length];
      breath(run, box.x + p[1] + (p[3] ? 6 : 19), box.y + CROWD_H - 4 - PH + 11, { parent: d.g });
    }
    n++;
    run.later(650, tick);
  };
  tick();
}

// ---- the church: the lanterns (lit in the "lanterns" scene) hang in the
// steeple's high window and swing with the wind.
const CH_W = 64, CH_H = 96, WIN = { x: 10, y: 34, w: 18, h: 14 }; // the window in the painted church
const LAMPS_AT = [10, 20];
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

// ---- the old wooden bridge
const BR_W = 108, BR_H = 38;
function drawBridge(box) {
  const S = sprites(), ctx = box.ctx || {};
  box.el.innerHTML = frameHtml(S.bridge, box.data.frame, 0, 0) + (ctx.family === "snow" ? frameHtml(S.bridgeSnow, 0, 0, 0) : "");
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
const LOOK_GAP = 22;
function drawOnlookers(box) {
  const S = sprites(), ctx = box.ctx || {}, w = weatherOf(ctx), cups = box.data.cups, snow = ctx.family === "snow";
  const n = cups ? w.onlookers : 3;
  let h = "";
  if (w.umbrellas) for (let i = 0; i < n; i += 2) h += imgHtml(sharedArt().umbrella, i * LOOK_GAP - 6, LIFT - 10, { cls: "umbrella", attrs: "data-umbrella" });
  for (let i = 0; i < n; i++) {
    const name = `${cups ? "look" : "watch"}${i % (cups ? 4 : 3)}`, sp = S[name];
    const f = cups ? (w.cups > 1 ? 2 : 0) + ((box.data.frame + i) % 2) : (box.data.frame + i) % 2;
    h += `<div data-onlooker style="position:absolute;left:${i * LOOK_GAP}px;top:${LIFT}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, f, 0, 0, { attrs: "data-f" })}`
      + (snow ? frameHtml(S[`${name}Snow`], f, 0, 0, { attrs: "data-f" }) : "") + "</div>";
  }
  box.el.innerHTML = h;
}
// The onlookers cheer (their arms go up and down) for ms.
async function cheer(run, d, ms) {
  for (let t = 0, f = 1; t < ms; t += 450, f++) {
    if (!d || d.dead || d.leaving) return;
    setDecor(d, "frame", f % 2);
    if (!(await run.sleep(450))) return;
  }
}

// ---- decorations: one of each, on its own card, kept while the context has it
const SPECS = {
  green: { zone: "top-left", w: CROWD_W, h: CROWD_H, draw: drawGreen, data: {} },
  church: { zone: "top-right", w: CH_W, h: CH_H, draw: drawChurch, data: {} },
  bridge: { zone: "top-right", w: BR_W, h: BR_H, draw: drawBridge, data: { frame: 0 } },
  table: { zone: "top-left", w: 96, h: 48, draw: drawTable, data: { frame: 0 } },
  doors: { zone: "top-right", w: DOORS_W, h: DOORS_H, draw: drawDoors, data: { open: [0, 0] } },
  cups: { zone: "centre-top", at: 0.5, w: 4 * LOOK_GAP + 8, h: PH + LIFT, draw: drawOnlookers, data: { frame: 0, cups: true } },
  watch: { zone: "centre-top", at: 0.5, w: 3 * LOOK_GAP + 8, h: PH + LIFT, draw: drawOnlookers, data: { frame: 0, cups: false } },
};
function placed(run, id) {
  const st = run.patriots;
  if (st.decor[id] && !st.decor[id].dead && !st.decor[id].leaving) return st.decor[id];
  const spec = SPECS[id];
  const d = (st.decor[id] = run.decorate({
    ...spec, id, inset: 10, sink: 2,
    data: { cards: new Set(), ...JSON.parse(JSON.stringify(spec.data)), lit: false },
    pick: (cards, dd) => {
      const taken = new Set();
      for (const [k, x] of Object.entries(st.decor)) {
        // the breakfast table may share the doors' card where both fit side by side
        if (k === id || !x || x.dead || (id === "table" && k === "doors")) continue;
        for (const el of x.data.cards) taken.add(el);
      }
      const doors = id === "table" && st.decor.doors && !st.decor.doors.dead ? st.decor.doors.data.cards : null;
      const fits = (c) => c.width >= spec.w + 16 + (doors && doors.has(c.el) ? DOORS_W : 0);
      const free = cards.filter((c) => fits(c) && !taken.has(c.el));
      return keepChoice(cards, dd.data.cards, 1, (c) => fits(c) && (!taken.has(c.el) || !free.length));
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
      ...(o.umbrella === false ? {} : { umbrella: [2, -10] }),
      strips: { ...(S[`${name}Snow`] ? { snow: S[`${name}Snow`] } : {}), ...(S[`${name}Shades`] ? { shades: S[`${name}Shades`] } : {}) },
      glow: o.glow === false ? 0 : 80, mouth: [6, 9],
    });
  };
}
// A company walking the cards: list = [[sprite name, actor name, extras]].
// o: speed, cycle, gap, stops(legs), via (a decoration's card to pass by).
async function company(run, ctx, side, list, o = {}) {
  // never a new pass under a dialog or a scroll (some begin after a pause)
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = o.look || LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const via = o.via && firstBox(o.via), to = via && routeToCard(run, via.card.el, side, { room: 56 });
  const legs = to ? to.legs : undefined;
  return castPass(run, { side, legs, speed: (o.speed || 50) * k, cycle: (o.cycle || 560) / k }, async (C, route) => {
    const M = list.map(([sp, name, x = {}]) => {
      const a = C.actor(S[sp], name, { dress: (el) => { dress(run, look, S, sp, x)(el); if (x.wear) x.wear(el, S); } });
      return { a, x };
    });
    if (o.started) o.started(C, M);
    const stops = route && o.stops ? o.stops(C, M, route, to && to.k) : [];
    return groupPass(C, route, M, { side, gap: o.gap || 24, stand: 6, stops });
  });
}

// The fife and drum: the players lead, the others follow them.
function parade(run, ctx, side, sunday) {
  const tail = sunday
    ? [["kid", "child"], ["folk2", "walker"], ["folk3", "walker"]]
    : [["coat", "company"], ["coat", "company"], ["coat", "company"]];
  return company(run, ctx, side, [["fifer", "fifer", { umbrella: false }], ["drummer", "drummer", { umbrella: false }], ...tail], {
    speed: 42, gap: 30, cycle: 600,
    started: (C, M) => {
      follow(run, M[0].a.el, (p) => {
        if (shown(M[0].a.el) && Math.random() < 0.55) rise(run, run.stage, sprites().note, p.x + p.d * 18, p.top + 8, { up: 24, dx: p.d * 12, ms: 1400, clear: true });
      }, 420);
    },
  });
}

// The runners stream past: six in a loose line, fast; in the wet they splash.
function running(run, ctx, side, d) {
  const look = LOOKS.of(ctx), w = weatherOf(ctx);
  cheer(run, d, 14000);
  const order = [0, 1, 2, 3, 4, 5];
  return company(run, ctx, side, order.map((i) => [`runner${i}`, "runner", { umbrella: false, glow: false }]), {
    look: { ...look, acc: look.acc === "umbrella" ? null : look.acc }, speed: 120, cycle: 320, gap: 26, via: d,
    started: (C, M) => {
      if (!w.splash) return;
      for (const m of M) follow(run, m.a.el, (p) => { if (shown(m.a.el)) puff(run, p.x, p.y - 2, { n: 4, spread: 16, colour: PAL.v, ms: 420, dy: -4 }); }, 300);
    },
  });
}

// The warning ride: the rider trots over the cards, reins in by the doors
// and calls; the doors open and the neighbours come out to wave.
function ride(run, ctx, side, doors) {
  const look = LOOKS.of(ctx);
  return company(run, ctx, side, [["rider", "rider", { umbrella: false, glow: false }]], {
    look: { ...look, slip: false }, speed: 105, cycle: 420, via: doors,
    stops: (C, M, route, k) => {
      const box = firstBox(doors);
      if (!box || k == null) return [];
      const L = route[k];
      const x = onLeg(L, box.x + box.w / 2 - legDir(L) * 6);
      return [{
        leg: k, x, action: async (m) => {
          const a = m.a, d = a.d;
          answer(run, doors, d > 0 ? 0 : 1);
          run.later(350, () => answer(run, doors, d > 0 ? 1 : 0));
          for (let i = 0; i < 6; i++) { C.pose(a, 5 + (i % 2), d); if (!(await C.wait(300))) return false; }
          C.pose(a, 7, d);
          return C.wait(900);
        },
      }];
    },
  });
}

// The lantern walk to the old bridge: they stop beside it and stand a while.
function vigil(run, ctx, side, d) {
  const lamp = (el, S) => { run.wear(el, S.handlamp, 17, 21, "handlamp"); run.glow(el, weatherOf(ctx).glow > 1 ? 46 : 36, 20, 27); };
  const list = [["coat", "vigil"], ["folk1", "vigil"], ["kid", "vigil"], ["folk3", "vigil"]]
    .map(([sp, name]) => [sp, name, { glow: false, wear: sp === "kid" ? (el, S) => { run.wear(el, S.handlamp, 17, 15, "handlamp"); run.glow(el, 30, 20, 20); } : lamp }]);
  return company(run, ctx, side, list, {
    speed: 34, gap: 26, cycle: 680, via: d, look: { ...LOOKS.of(ctx), slip: false },
    stops: (C, M, route, k) => {
      const box = firstBox(d);
      if (!box || k == null) return [];
      const L = route[k];
      return [{ leg: k, x: onLeg(L, legDir(L) > 0 ? box.x + 26 : box.x + box.w - 26), action: () => C.wait(3200) }];
    },
  });
}

// ---- one sequence
async function play(run, ctx) {
  const st = run.patriots || (run.patriots = { decor: {} });
  run.pass = (run.pass || 0) + 1;
  const list = sceneOf(ctx), scene = list[(run.pass - 1) % list.length];
  const side = run.pass % 2 ? 1 : -1;
  const look = LOOKS.of(ctx);
  for (const id of decorsOf(ctx)) {
    const d = placed(run, id);
    if (d.dead) continue;
    if (id === "church") setDecor(d, "lit", scene === "lanterns");
    if (id === "green" && !d.data.breathing) { d.data.breathing = true; breathing(run, d); }
  }
  const decor = (id) => st.decor[id] && !st.decor[id].dead ? st.decor[id] : null;
  if (scene === "church") {
    await company(run, ctx, side, [["folk2", NEIGHBOUR.name]], { speed: 40 });
    return void (await run.sleep(2000));
  }
  if (scene === "sunday") {
    cheer(run, decor("watch"), 12000);
    await parade(run, ctx, side, true);
    return void (await run.sleep(800));
  }
  if (scene === "lanterns") {
    await company(run, ctx, side, [["folk3", NEIGHBOUR.name], ["kid", "child"]], { speed: 34, gap: 20 });
    return void (await run.sleep(3000));
  }
  if (scene === "gathering" || scene === "green") {
    // neighbours arriving to join the wait
    if (!(await run.sleep(2500))) return;
    await company(run, ctx, side, [["folk1", NEIGHBOUR.name], ["kid", "child"]], { speed: 36, gap: 20 });
    return void (await run.sleep(3000));
  }
  if (scene === "rider") {
    await ride(run, ctx, side, decor("doors"));
    return void (await run.sleep(1200));
  }
  if (scene === "breakfast") {
    const eat = async () => { for (let i = 0; i < 16; i++) { if (decor("table")) setDecor(decor("table"), "frame", i % 2); if (!(await run.sleep(650))) return; } };
    await Promise.all([eat(), run.sleep(3000).then((ok) => ok && company(run, ctx, side, [["folk0", NEIGHBOUR.name]], { speed: 40, via: decor("table") }))]);
    return void (await run.sleep(600));
  }
  if (scene === "parade") {
    await parade(run, ctx, side, false);
    return void (await run.sleep(800));
  }
  if (scene === "runners") {
    await running(run, ctx, side, decor("cups"));
    return void (await run.sleep(600));
  }
  // the lantern walk; the water moves under the bridge
  const water = async () => { for (let i = 0; i < 14; i++) { if (decor("bridge")) setDecor(decor("bridge"), "frame", i % 2); if (!(await run.sleep(900))) return; } };
  await Promise.all([water(), vigil(run, ctx, side, decor("bridge"))]);
  if (look.glow) await run.sleep(600);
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
    person, FOLK, COAT, KID, LOOKERS, WATCH, FIFER, DRUMMER, RUNNERS, RIDER, CHURCH, LANTERN, HANDLAMP, BRIDGE, TABLE, GREEN, SUN, NOTE,
  },
});

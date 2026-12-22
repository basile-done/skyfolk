// pfingstritt-de: Pfingstritt, the Whit Monday ride of Bad Kötzting (Easter +50, no lead-up or afterglow; a horse dozes in the small hours, ribbons are tied to a bridle at dawn; in the morning men ride in a file behind a cross, out and back; in the afternoon the priest hands a young man a tiny wreath and he and his bride walk ahead of the lads under pennants; from dusk the wreath lies on a cushion in a lit window)
//
// One day. The ride is a prayer, not a parade: the file walks slowly, heads
// bowed, along one row of cards, a cross at its head, then a lantern, then
// the priest. Nothing carried by the priest is drawn, and nothing comic
// happens on it. The couple is any young couple.
//   small hours  a horse dozes beside a lantern (the show's own).
//   dawn         a man ties ribbons and green to a horse's bridle (the
//                show's own).
//   morning      the file rides behind the cross; its sequences take turns
//                riding out and coming back.
//   afternoon    the priest hands a young man the wreath, shown large in a
//                round close view above them; then he and his bride walk at
//                the head of the lads, under pennants.
//   dusk, night  the wreath on its cushion in a window; a young man stops to
//                look (the show's own).
// Weather (the show's own): capes on the riders in rain, storm, snow and
// exceptional weather; the file closer together in fog; a slower file and a
// horse resting under a tree in the heat; breath in the cold; the pennants
// stream in wind and hang wet in rain.

// ---- art
const PF_PAL = {
  ...PAL,
  c: "#9a5530", i: "#b8733a", z: "#a7a9b0", // bay, chestnut, grey coats
  m: "#4a3326", // mane and tail
  J: "#46527a", // dark festive coats
  H: "#5a5560", // hat crowns, lifted so that they read on a dark page
  S: "#cfd4dc", // the silver wire
  G: "#f2c443", // the gold wire
  C: "#57745c", // capes
  B: "#8fb6dc", D: "#6d93bd", // the bride's dress
  V: "#5c2036", // velvet behind the close view
  I: "#45302a", // the window's inside
  Y: "#ffe9a0", // lantern light
  T: "#57505f", // trousers, lifted so that they read on a dark page
  F: "#2f7a3c", // leaves
};
const A = (frames, o = {}) => ({ frames, pal: PF_PAL, ...o });
const g2 = (rows) => rows.map((r) => [...r]);

// The horse (26 × 16, facing right): X its coat.
const HORSE_BODY = [
  "....................m.X...",
  "...................mXXX...",
  "..................mXXXXX..",
  ".................mXXXXkXX.",
  "................mXXXXXXXXa",
  "...............mXXXX...XXa",
  ".....XXXXXXXXXXXXXX.......",
  "...mXXXXXXXXXXXXXXX.......",
  "..mmXXXXXXXXXXXXXX........",
  ".mm.XXXXXXXXXXXXXX........",
  ".mm.XXXXXXXXXXXXX.........",
];
const LEGS = {
  s: ["....XXXX.......XXXX.......", "....XX.XX......XX.XX......", "....XX.XX......XX.XX......", "....X...X......X...X......", "....kk..kk.....kk..kk....."],
  a: ["....XXXX.......XXXX.......", "...XX..XX.....XX..XX......", "...X....X.....X....X......", "..X......X...X......X.....", "..kk.....kk..kk.....kk...."],
  b: ["....XXXX.......XXXX.......", ".....XXXX.......XXXX......", ".....XX.X.......XX.X......", "......X.X........X.X......", "......kkkk.......kkkk....."],
};
// The head (columns 15–25, rows 0–5) lowered dy rows.
function headDown(rows, dy) {
  const g = g2(rows), src = g2(rows);
  for (let y = 0; y <= 5; y++) for (let x = 19; x < 26; x++) g[y][x] = ".";
  for (let y = 0; y <= 5; y++) for (let x = 19; x < 26; x++) if (src[y][x] !== "." && g[y + dy]) g[y + dy][x] = src[y][x];
  return out(g);
}
// Dozing: the neck let down forward, the eye shut.
const DOZE_BODY = [
  "", "", "", "",
  "..................mm.X....",
  "................mmXXXX....",
  ".....XXXXXXXXXXXXXXXXXX...",
  "...mXXXXXXXXXXXXXXXXXXXX..",
  "..mmXXXXXXXXXXXXXX..XXmXX.",
  ".mm.XXXXXXXXXXXXXX...XXXXX",
  ".mm.XXXXXXXXXXXXX......XXa",
].map((r) => r || ".".repeat(26));
// One horse. o.legs (s, a, b), coat, ribbons, green, pose (0 standing, 1 a
// nod, 2 dozing: the head low and the eye shut).
function horseRows(o = {}) {
  const g = g2([...(o.pose === 2 ? DOZE_BODY : HORSE_BODY), ...LEGS[o.legs || "s"]]);
  if (o.ribbons) { for (const [x, y, ch] of [[18, 2, "r"], [17, 3, "r"], [17, 4, "y"], [16, 5, "r"], [21, 4, "r"], [21, 5, "y"]]) px(g, x, y, ch); }
  if (o.green) { for (const [x, y] of [[19, 0], [19, 1], [20, 0], [18, 1], [16, 6], [15, 7]]) px(g, x, y, "F"); }
  let rows = out(g);
  if (o.pose === 1) rows = headDown(rows, 1);
  return rows.map((r) => r.replace(/X/g, o.coat || "c"));
}
const COATS = ["c", "i", "z"];
// Frames of the horse alone: 0 bare, 1 ribbons, 2 ribbons and green, 3 the
// same with a nod, 4 dozing.
const HORSE_FRAMES = (coat) => [horseRows({ coat }), horseRows({ coat, ribbons: true }), horseRows({ coat, ribbons: true, green: true }), horseRows({ coat, ribbons: true, green: true, pose: 1 }), horseRows({ coat, pose: 2 })];

// The rider (26 × 27; drawn on 30 rows, the horse on rows 14–29, then the
// top three, always empty, cut off). kind: "rider", "cross",
// "lantern", "priest". Every head is bowed.
const RW = 26, RH = 30;
function riderRows(kind, coat, legs, dy) {
  let g = grid(RW, RH);
  const h = horseRows({ coat, legs, ribbons: true, green: true });
  h.forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y + 14, ch)));
  const priest = kind === "priest";
  const put = (x, y, ch) => px(g, x, y + dy, ch);
  const run_ = (x0, x1, y, ch) => { for (let x = x0; x <= x1; x++) put(x, y, ch); };
  // bowed: the head forward and low, the hat tipped over the face
  if (priest) { run_(11, 13, 10, "a"); run_(11, 15, 11, "a"); run_(11, 12, 12, "a"); run_(13, 15, 12, "s"); put(14, 13, "s"); }
  else { run_(11, 13, 9, "H"); run_(11, 14, 10, "H"); run_(9, 16, 11, "k"); put(16, 12, "k"); run_(12, 14, 12, "s"); put(14, 13, "s"); }
  put(12, 13, "n");
  const coatC = priest ? "w" : "J";
  run_(9, 13, 14, coatC); run_(8, 14, 15, coatC); run_(8, 15, 16, coatC);
  run_(8, 12, 17, coatC); run_(14, 15, 17, coatC); run_(16, 17, 17, "s");
  run_(8, 13, 18, coatC); run_(8, 13, 19, coatC);
  if (priest) { run_(8, 14, 20, "w"); put(13, 14, "y"); put(13, 15, "y"); put(12, 15, "y"); put(14, 15, "y"); put(13, 16, "y"); }
  else put(12, 14, "n");
  run_(9, 14, priest ? 21 : 20, "k"); run_(11, 14, 21, "k"); run_(12, 13, 22, "k"); run_(12, 13, 23, "k"); run_(12, 14, 24, "k");
  if (kind === "cross") { for (let y = 3; y <= 17; y++) put(17, y, "b"); for (let x = 14; x <= 20; x++) { put(x, 7 - dy, "b"); put(x, 6 - dy, "l"); } put(17, 3, "l"); }
  if (kind === "lantern") {
    for (let y = 10; y <= 17; y++) put(17, y, "b");
    run_(16, 18, 4, "k"); run_(15, 19, 5, "k");
    for (let y = 6; y <= 8; y++) { put(15, y, "k"); run_(16, 18, y, "Y"); put(19, y, "k"); }
    run_(15, 19, 9, "k");
  }
  return out(g).slice(3);
}
const RIDER_KINDS = ["cross", "lantern", "priest", "rider"];
const WALK = ["a", "s", "b", "s", "s"];
const RIDER_FRAMES = (kind, coat) => WALK.map((l, i) => riderRows(kind, coat, l, i === 1 || i === 3 ? 1 : 0));
// The cape (rain and snow), drawn over the rider on the outlined grid: from
// the shoulders over the horse's back.
function capeRows(dy) {
  const g = grid(RW + 2, RH + 2);
  const rows = [[10, 13], [9, 14], [8, 15], [8, 15], [7, 15], [6, 15], [5, 15], [4, 14], [4, 13]];
  rows.forEach(([a, b], i) => { for (let x = a; x <= b; x++) px(g, x + 1, 14 + i + 1 + dy, i === rows.length - 1 ? "k" : "C"); });
  px(g, 17, 18 + dy, "s"); px(g, 18, 18 + dy, "s");
  return out(g).slice(3);
}
const CAPE = WALK.map((l, i) => capeRows(i === 1 || i === 3 ? 1 : 0));

// People on foot (12 × 20, facing right). Frames: 0–3 walk, 4 head bowed,
// 5 a hand held out, 6 a hop. who: "lad" (hat, dark coat), "groom" (the same
// with a lighter waistcoat and buttons), "priest" (surplice over black).
const P_LEGS = {
  s: ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "...TTT.TTT.."],
  a: ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".TT......TT.", ".TTT.....TTT"],
  t: ["...TT..TT...", "..TT....TT..", "..TTT...TTT.", "............", "............"],
};
function personRows(who, legs, o = {}) {
  const g = grid(12, 20), priest = who === "priest", d = o.bow ? 1 : 0;
  const H = (x0, x1, y, ch) => hl(g, x0, x1, y, ch);
  if (priest) { H(4, 7, 1 + d, "a"); H(3, 8, 2 + d, "a"); H(3, 4, 3 + d, "a"); }
  else { H(4, 7, 0 + d, "H"); H(4, 7, 1 + d, "H"); H(2, 9, 2 + d, "k"); }
  H(priest ? 5 : 4, 8, 3 + d, "s"); px(g, 7, 3 + d, "k"); H(4, 8, 4 + d, "s"); H(5, 7, 5 + d, "s");
  const c = priest ? "w" : "J";
  H(3, 8, 6, c); for (let y = 7; y <= 11; y++) H(2, 9, y, c);
  H(3, 8, 12, c); H(3, 8, 13, c);
  if (priest) { H(3, 8, 14, "w"); H(3, 8, 6, "w"); px(g, 6, 7, "y"); H(5, 7, 8, "y"); px(g, 6, 9, "y"); px(g, 6, 10, "y"); }
  else { px(g, 6, 6, "n"); px(g, 6, 7, "n"); }
  if (who === "groom") { for (let y = 8; y <= 11; y++) { px(g, 6, y, "w"); px(g, 7, y, "w"); } px(g, 7, 9, "G"); px(g, 7, 11, "G"); }
  if (o.reach) { H(8, 11, 9, c); px(g, 11, 9, "s"); px(g, 11, 10, "s"); }
  else { for (let y = 7; y <= 11; y++) px(g, 3, y, priest ? "S" : "k"); px(g, 3, 12, "s"); }
  const feet = P_LEGS[legs];
  if (priest) { for (let y = 15; y <= 17; y++) H(3, 8, y, "T"); H(3, 4, 18, "T"); H(7, 8, 18, "T"); H(3, 5, 19, "k"); H(7, 9, 19, "k"); }
  else feet.forEach((r, i) => [...r].forEach((ch, x) => ch !== "." && px(g, x, 15 + i, ch)));
  if (!priest) H(3, 8, 14, "T");
  return out(g);
}
const PERSON_FRAMES = (who) => [personRows(who, "a"), personRows(who, "s"), personRows(who, "a"), personRows(who, "s"), personRows(who, "s", { bow: true }), personRows(who, "s", { reach: true }), personRows(who, "t")];
const PF_FR = Object.freeze({ stand: 1, bow: 4, reach: 5, jump: 6 });
// The couple, hand in hand (24 × 20, facing right): the bride a plain pale
// blue dress and her hair up, the young man ahead of her. Frames 0–3 walk,
// 4 stand.
function coupleRows(step) {
  const g = grid(24, 20);
  const bride = grid(12, 20);
  const H = (x0, x1, y, ch) => hl(bride, x0, x1, y, ch);
  H(4, 7, 1, "a"); H(3, 8, 2, "a"); H(2, 4, 3, "a"); H(2, 3, 4, "a");
  H(5, 8, 3, "s"); px(bride, 7, 3, "k"); H(4, 8, 4, "s"); H(5, 7, 5, "s");
  H(4, 7, 6, "B"); H(3, 8, 7, "B"); H(3, 8, 8, "B"); H(4, 7, 9, "B"); H(4, 7, 10, "D");
  H(4, 7, 11, "B"); H(3, 8, 12, "B"); H(3, 8, 13, "B"); H(2, 9, 14, "B"); H(2, 9, 15, "B"); H(2, 9, 16, "B"); H(2, 9, 17, "D");
  if (step === 1) { H(3, 4, 18, "k"); H(8, 9, 18, "k"); } else { H(4, 5, 18, "k"); H(6, 7, 18, "k"); H(4, 5, 19, "k"); H(6, 8, 19, "k"); }
  const groom = personRows("groom", step === 1 ? "a" : "s");
  const gg = g2(groom);
  gg.forEach((r, y) => r.forEach((ch, x) => ch !== "." && px(g, x + 12, y, ch)));
  out(bride).forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y, ch)));
  // the hands meet between them
  hl(g, 9, 10, 9, "B"); hl(g, 11, 12, 10, "s"); hl(g, 13, 14, 9, "J");
  return out(g);
}
const COUPLE = [coupleRows(1), coupleRows(0), coupleRows(1), coupleRows(0), coupleRows(0)];

// The wreath in a hand (7 × 7): gold and silver wire.
const WREATH = [["..GSG..", ".S...S.", "G.....G", "S.....S", "G.....G", ".S...S.", "..GSG.."]];
// A wreath of two wires, gold and silver, twined round each other (w × h).
function wireRing(g, cx, cy, rx, ry, waves, amp) {
  for (let k = 0; k < 360; k += 3) {
    const t = (k * Math.PI) / 180, s = Math.sin(t * waves) * amp;
    for (const [sign, ch] of [[1, "G"], [-1, "S"]]) px(g, Math.round(cx + Math.cos(t) * (rx + sign * s)), Math.round(cy + Math.sin(t) * (ry + sign * s)), ch);
  }
  for (let k = 0; k < 8; k++) { const t = (k * Math.PI) / 4; px(g, Math.round(cx + Math.cos(t) * rx), Math.round(cy + Math.sin(t) * ry), "n"); }
}
// The close view (23 × 23): the wreath large on dark velvet in a pale round.
function closeRows() {
  const g = grid(23, 23), c = 11;
  for (let y = 0; y < 23; y++) for (let x = 0; x < 23; x++) { const q = Math.hypot(x - c, y - c); if (q <= 11.3) px(g, x, y, q > 9.8 ? "w" : "V"); }
  wireRing(g, c, c, 6.6, 6.6, 7, 1.3);
  return out(g);
}
// The window (40 × 36): a wooden frame, a dim warm room, the wreath large on
// a red cushion on the sill; green sprigs at the corners. Frame 1: snow on
// the sill and the top.
function windowRows(snow) {
  const g = grid(40, 36);
  for (let y = 1; y < 33; y++) hl(g, 3, 36, y, y < 3 || y > 30 ? "b" : "I");
  for (let y = 1; y < 33; y++) { hl(g, 3, 5, y, "b"); hl(g, 34, 36, y, "b"); px(g, 3, y, "a"); px(g, 36, y, "a"); }
  hl(g, 1, 38, 33, "l"); hl(g, 1, 38, 34, "a"); hl(g, 3, 36, 0, "a");
  for (let y = 25; y <= 32; y++) hl(g, y === 25 || y === 32 ? 9 : 8, y === 25 || y === 32 ? 30 : 31, y, y > 29 ? "d" : "r");
  for (const x of [7, 32]) { px(g, x, 31, "y"); px(g, x, 32, "y"); px(g, x, 33, "y"); }
  wireRing(g, 19.5, 18, 9.5, 6.5, 8, 1.2);
  for (const [x, y] of [[6, 3], [7, 3], [6, 4], [8, 4], [33, 3], [32, 3], [33, 4], [31, 4]]) px(g, x, y, "F");
  if (snow) { hl(g, 3, 36, 0, "n"); hl(g, 1, 6, 32, "n"); hl(g, 33, 38, 32, "n"); }
  return out(g);
}
// A garland of pennants between two low poles (32 × 16), behind the
// walkers. Frames: 0, 1 a flutter, 2 streaming in wind, 3 hanging wet.
function pennantRows(f) {
  const g = grid(32, 16);
  for (let y = 0; y < 16; y++) { px(g, 1, y, "a"); px(g, 30, y, "a"); }
  const sag = (x) => 1 + Math.round(3 * Math.sin((Math.PI * (x - 1)) / 29));
  for (let x = 2; x < 30; x++) px(g, x, sag(x), "k");
  const cols = ["r", "y", "e", "v", "n"];
  cols.forEach((ch, i) => {
    const x = (3 + i * 5.3) | 0, y = sag(x + 2) + 1;
    if (f === 2) { for (let k = 0; k < 6; k++) for (let j = 0; j < (k < 2 ? 3 : k < 4 ? 2 : 1); j++) px(g, x + k, y + j + (k > 3 ? 1 : 0), ch); }
    else if (f === 3) { for (let k = 0; k < 6; k++) hl(g, x + 1, x + (k < 3 ? 2 : 1), y + k, ch); }
    else { const tip = f === 1 ? 1 : 0; for (let k = 0; k < 5; k++) hl(g, x + (k >> 1) + (k > 2 ? tip : 0), x + 4 - ((k + 1) >> 1) + (k > 2 ? tip : 0), y + k, ch); }
  });
  return out(g);
}
// A tree with a horse resting in its shade (40 × 36).
function shadeRows() {
  const g = grid(40, 36);
  for (let y = 10; y < 36; y++) hl(g, 6, 8, y, "a");
  for (let y = 0; y < 18; y++) for (let x = 0; x < 34; x++) { const q = ((x - 16) / 17) ** 2 + ((y - 8) / 9) ** 2; if (q <= 1) px(g, x, y, (x * 5 + y * 7) % 9 < 2 ? "e" : "F"); }
  horseRows({ coat: "c", pose: 2 }).forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x + 12, y + 20, ch)));
  return out(g);
}
// A lantern on a post (7 × 22).
const POST = [["..kkk..", ".kkkkk.", ".kYYYk.", ".kYyYk.", ".kYYYk.", ".kkkkk.", ...Array(16).fill("...a...")]];
// The verge along the road (16 × 3): grass tufts on a strip of earth.
const VERGE = [["..e........e....", ".eFe..e...eFe...", "llllllllllllllll"]];

const ART = {
  ...Object.fromEntries(RIDER_KINDS.flatMap((k) => COATS.map((c) => [`r_${k}_${c}`, A(RIDER_FRAMES(k, c))]))),
  cape: A(CAPE, { ring: false }),
  riderSnow: A(snowTop(RIDER_FRAMES("rider", "c"), { maxRow: 19 }), { ring: false }),
  ...Object.fromEntries(COATS.map((c) => [`horse_${c}`, A(HORSE_FRAMES(c))])),
  lad: A(PERSON_FRAMES("lad")), groom: A(PERSON_FRAMES("groom")), priest: A(PERSON_FRAMES("priest")),
  ladSnow: A(snowTop(PERSON_FRAMES("lad"), { rel: true }), { ring: false }),
  priestSnow: A(snowTop(PERSON_FRAMES("priest"), { rel: true }), { ring: false }),
  ladShades: A(shadesOn(PERSON_FRAMES("lad"), shadesAt([], true)), { ring: false }),
  couple: A(COUPLE), coupleSnow: A(snowTop(COUPLE, { rel: true }), { ring: false }),
  wreath: A(WREATH), close: A([closeRows()], { scale: 3 }),
  window: A([windowRows(false), windowRows(true)]),
  pennants: A([0, 1, 2, 3].map(pennantRows)),
  shade: A([shadeRows()]), post: A(POST), verge: A(VERGE, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story (pure; unit-tested)
// The scenes' names; the one of each cell (the small hours, dawn, morning,
// afternoon, dusk, the evening); in the afternoon the wreath opens the walk.
const SCENES = Object.freeze(["rest", "deck", "ride", "wreath", "walk", "window"]);
const BY_CELL = Object.freeze(["rest", "deck", "ride", "walk", "window", "window"]);
const CAPES = (ctx) => ["rain", "storm", "snow", "exceptional"].includes(ctx.family);
// One sequence's plan. step counts the date's sequences: in the morning the
// file rides out and comes back in turn.
function plan(ctx, step = 0) {
  const c = cell(ctx), scene = BY_CELL[c], fog = ctx.family === "fog", hot = ctx.band === "hot", wind = windOf(ctx);
  return {
    cell: c, scene, opener: scene === "walk" ? "wreath" : undefined,
    home: (step | 0) % 2 === 1,
    gap: fog ? 52 : 62,
    speed: hot ? 32 : 40,
    cape: CAPES(ctx),
    shade: hot && c >= 1 && c <= 3,
    breath: ctx.band === "freezing" || ctx.band === "cold",
    glow: c === 0 || c >= 4 || fog,
    pennants: c >= 2,
    pennant: wind === 0 ? 3 : wind >= 2 ? 2 : -1, // -1: fluttering
    verge: scene === "ride",
    snow: ctx.family === "snow",
  };
}
const sceneOf = (ctx) => plan(ctx).scene;
// The order of the file: the cross, the lantern, the priest, then riders.
const fileOf = (n) => Array.from({ length: n }, (_, i) => RIDER_KINDS[Math.min(i, 3)]);
// How many ride on a road len px long at this gap: 4 to 8, leaving road
// ahead of the cross for the file to move along.
const ridersFor = (len, gap) => (len < NARROW ? Math.max(4, Math.min(5, Math.floor((len - 40) / gap))) : Math.min(8, Math.floor((len - 220) / gap) + 1));
const NARROW = 500;
// The rows of cards a file can walk: cards with tops within 8 px and at most
// 40 px apart make one road. → [{ cards, l, r, top }], widest first.
function rowsOfCards(cards) {
  const rows = [];
  for (const c of [...cards].sort((a, b) => a.top - b.top || a.l - b.l)) {
    let row = rows.find((w) => Math.abs(w.top - c.top) <= 8 && c.l - w.r <= 40 && w.l - c.r <= 40);
    if (!row) rows.push((row = { cards: [], l: c.l, r: c.r, top: c.top }));
    row.cards.push(c);
    row.l = Math.min(row.l, c.l);
    row.r = Math.max(row.r, c.r);
  }
  return rows.sort((a, b) => b.r - b.l - (a.r - a.l) || a.top - b.top);
}
const ROAD_MAX = 640;
// The room a scene wants above its road: the file and the walk, the wreath
// with its close view over it.
const ROOM = Object.freeze({ ride: 52, wreath: 118 });
// The road: the widest row with room h px above it under the keep-clear line
// y0 (else the widest), at most ROAD_MAX long, from its left.
function roadOf(cards, h, y0, vh) {
  const rows = rowsOfCards(cards.filter((c) => c.top < vh - 4));
  const row = rows.find((w) => w.top - y0 >= h) || rows[0];
  if (!row) return null;
  const c = row.cards[0], l = row.l + 4;
  return { c, cards: row.cards, x0: l, x1: Math.min(row.r - 4, l + ROAD_MAX), y: c.top - (c.cap ? 2 : 0) };
}

// ---- decorations
const stand = (run, id, sp, o) => run.decorate({
  id, zone: "centre-top", at: o.at, w: sp.w, h: sp.h, inset: 6, sink: 2,
  data: { cards: new Set(), f: o.f || 0 },
  pick: o.pick || ((cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= sp.w + 40)),
  draw: (box) => {
    box.el.innerHTML = (o.under ? o.under(box) : "") + frameHtml(sp, box.data.f, 0, 0, { attrs: `data-${id}` });
    if (o.drawn) o.drawn(box);
  },
  grow: fadeIn,
  keep: o.keep,
});
function setUp(run, ctx, P, W, S) {
  if (DECOR.forPass(run.owner).length < 1) return;
  const now = () => plan(run.ctx());
  // the pennants stand along the street the couple walks
  const onRoad = (n) => (cards, d) => {
    const road = roadOf(cards, ROOM.ride, Math.max(0, KEEP.y), innerHeight);
    const list = (road ? road.cards : cards).filter((c) => c.width >= S.pennants.w + 30 && c.l < road.x1);
    return keepChoice(n && list.length > 1 ? list.slice(1) : list, d.data.cards, 1);
  };
  if (P.pennants) for (const [k, at] of [["pennantsA", 0.3], ["pennantsB", 0.7]]) {
    const f = Math.max(0, P.pennant), second = k === "pennantsB";
    if (!propLive(W[k])) W[k] = stand(run, second ? "pf-pennants-2" : "pf-pennants", S.pennants, {
      at, f, keep: () => now().pennants, pick: onRoad(second ? 1 : 0),
      drawn: (box) => { if (box.data.f < 2 && plan(box.ctx || run.ctx()).pennant < 0) cycleTiles(box.el, S.pennants, 0, 2, 1100); },
    });
    else propSet(run, W[k], { f }, false);
  }
  if (P.shade && !propLive(W.shade)) W.shade = stand(run, "pf-shade", S.shade, { at: 0.75, keep: () => now().shade });
  if (P.scene === "rest" && !propLive(W.post)) W.post = stand(run, "pf-post", S.post, {
    at: 0.55, keep: () => now().scene === "rest", under: () => steadyGlowHtml(44, S.post.w / 2, 7, { opacity: 0.55 }),
  });
  if (P.scene === "window") {
    const f = P.snow ? 1 : 0;
    if (!propLive(W.window)) W.window = stand(run, "pf-window", S.window, {
      at: 0.5, f, keep: () => now().scene === "window",
      under: () => steadyGlowHtml(120, S.window.w / 2, S.window.h / 2, { opacity: 0.55 }),
    });
    else propSet(run, W.window, { f }, false);
  }
}

// ---- actors
// The road for a scene h px tall, as a leg for castPass; null without cards.
function roadLeg(run, h) {
  const cards = DECOR.forPass(run.owner);
  return cards.length ? roadOf(cards, h, Math.max(0, KEEP.y), innerHeight) : null;
}
const lineOf = (road) => (road ? { x0: road.x0, x1: road.x1, y: road.y } : { x0: 4, x1: innerWidth - 4, y: innerHeight - 2 });
const fadeTo = (C, a, to, ms = 500) => { const tr = a.el.style.transform, from = +a.el.style.opacity || 0; return C.move(a.el, [{ transform: tr, opacity: from }, { transform: tr, opacity: to }], ms); };
// Walk from where it stands to x at v px/s, fading in over the first stretch
// (if unseen) and, when gone, out over the last.
function ride(C, a, x, v, gone) {
  const x0 = a.x, len = Math.abs(x - x0), d = Math.sign(x - x0) || a.d, ms = (len / v) * 1000;
  C.pose(a, -1, d);
  const k = (u, op) => ({ ...C.at(a, x0 + (x - x0) * u, a.y), opacity: op, offset: u });
  const inU = Math.min(0.4, 26 / Math.max(1, len)), from = +a.el.style.opacity || 0;
  const kf = [k(0, from), k(inU, 1), k(gone ? 1 - inU : 1, 1)];
  if (gone) kf.push(k(1, 0));
  a.x = x;
  return C.move(a.el, kf, ms);
}
// A walker's dress for the weather.
function dress(run, S, ctx, el, kind, o = {}) {
  const look = LOOKS.of(ctx);
  LOOKS.dress(run, el, look, {
    umbrella: o.umbrella === null ? null : o.umbrella || [-11, -16],
    strips: { snow: S[kind === "priest" ? "priestSnow" : kind === "couple" ? "coupleSnow" : "ladSnow"], shades: kind === "lad" || kind === "groom" ? S.ladShades : null },
    mouth: kind === "couple" ? [20, 10] : [5, 9],
    sweat: kind !== "couple",
    glow: 50,
  });
}

// ---- the ride
// The riders are the actors the self-test looks for.
const RIDERS = { name: "riders" };
async function rideScene(run, ctx, P, S) {
  const road = roadLeg(run, ROOM.ride), line = lineOf(road), d = P.home ? -1 : 1;
  const narrow = line.x1 - line.x0 < NARROW, gap = narrow ? P.gap - 8 : P.gap;
  const n = ridersFor(line.x1 - line.x0, gap), kinds = fileOf(n);
  const start = d > 0 ? line.x0 : line.x1;
  return castPass(run, { side: d, legs: road ? [road] : null }, async (C) => {
    const M = kinds.map((kind, i) => {
      const coat = kind === "priest" ? "z" : COATS[i % 2];
      const a = C.actor(S[`r_${kind}_${coat}`], RIDERS.name, {
        cycle: (P.speed < 45 ? 1100 : 900) + (i % 3) * 40,
        dress: (el) => {
          el.style.opacity = "0";
          el.dataset.pfRole = kind;
          if (P.cape) run.wear(el, S.cape, null, null, "cape");
          if (P.snow) run.wear(el, S.riderSnow, null, null, "snow");
          if (kind === "lantern" && P.glow) el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(34, 36, 10, { opacity: 0.6, attrs: "data-lamp" }));
          if (ctx.band === "hot" && !P.cape) LOOKS.dress(run, el, LOOKS.of(ctx), { brow: [6, 26] });
          if (P.breath) follow(run, el, breather(run, [24, 40], { every: 2200 }), 200);
        },
      });
      // the file stands already drawn up: the cross furthest along
      C.place(a, start + d * (26 + (n - 1 - i) * gap), line.y, d);
      C.pose(a, 4, d);
      return a;
    });
    await $(Promise.all(M.map((a) => fadeTo(C, a, 1, 700))).then((r) => r.every(Boolean)));
    await $(C.wait(narrow ? 2600 : 900));
    // all walk as far as the cross has road ahead of it, and go together
    const ahead = Math.max(40, line.x1 - line.x0 - 50 - (n - 1) * gap);
    await $(Promise.all(M.map((a) => ride(C, a, a.x + d * ahead, P.speed, true))).then((r) => r.every(Boolean)));
  });
}

// ---- the wreath
async function wreathScene(run, ctx, P, S) {
  const leg = roadLeg(run, ROOM.wreath), y0 = Math.max(0, KEEP.y);
  const line = lineOf(leg), mid = Math.round(Math.min(line.x1 - 100, Math.max(line.x0 + 60, (line.x0 + line.x1) / 2)));
  return castPass(run, { side: 1, legs: leg ? [leg] : null, jump: PF_FR.jump }, async (C) => {
    const person = (kind, name, x, d, o) => {
      const a = C.actor(S[kind], name, { dress: (el) => { el.style.opacity = "0"; dress(run, S, ctx, el, kind, o); } });
      C.place(a, x, line.y, d);
      C.pose(a, PF_FR.stand, d);
      return a;
    };
    const priest = person("priest", "priest", mid - 46, 1), groom = person("groom", "groom", mid + 46, -1, { umbrella: [-11, -16] });
    await $(Promise.all([ride(C, priest, mid - 17, P.speed, false), ride(C, groom, mid + 17, P.speed, false)]).then((r) => r.every(Boolean)));
    C.pose(priest, PF_FR.reach, 1);
    C.pose(groom, PF_FR.stand, -1);
    const hand = line.y - 16, w = C.actor(S.wreath, "wreath");
    w.el.style.opacity = "0";
    C.place(w, mid - 5, hand + 6, 1);
    await $(fadeTo(C, w, 1, 600));
    // the close view: above them where there is room, else beside them
    const close = C.actor(S.close, "close");
    close.el.style.opacity = "0";
    const above = line.y - 42 - close.h >= y0 + 2;
    const cx = above ? mid : Math.min(line.x1 - close.w / 2, mid + 34 + close.w / 2);
    C.place(close, cx, above ? line.y - 42 : line.y - 2, 1);
    await $(fadeTo(C, close, 1, 1100));
    await $(C.wait(1600));
    // it passes from his hand to the young man's
    C.pose(groom, PF_FR.reach, -1);
    await $(C.wait(500));
    await $(C.move(w.el, [{ ...C.at(w, mid - 5, hand + 6), opacity: 1 }, { ...C.at(w, mid + 5, hand + 6), opacity: 1 }], 1200, "ease-in-out"));
    w.x = mid + 5;
    C.pose(priest, PF_FR.stand, 1);
    await $(C.wait(1800));
    C.pose(groom, PF_FR.bow, -1);
    w.el.style.opacity = "1";
    await $(C.wait(800));
    await $(Promise.all([close, w, priest, groom].map((a) => fadeTo(C, a, 0, 700))).then((r) => r.every(Boolean)));
  });
}
// ---- the walk: the couple at the head, the lads behind
async function walkScene(run, ctx, P, S) {
  const road = roadLeg(run, ROOM.ride), line = lineOf(road), d = 1;
  const len = line.x1 - line.x0, lads = Math.max(2, Math.min(4, Math.floor((len - 90) / 70)));
  return castPass(run, { side: d, legs: road ? [road] : null, jump: PF_FR.jump }, async (C) => {
    const list = [{ kind: "couple", sp: S.couple, name: "couple", x: line.x0 + 30 + lads * 34 + 22 }];
    for (let i = 0; i < lads; i++) list.push({ kind: "lad", sp: S.lad, name: "lad", x: line.x0 + 16 + (lads - 1 - i) * 34 });
    const M = list.map((m) => {
      const a = C.actor(m.sp, m.name, { cycle: 760, dress: (el) => { el.style.opacity = "0"; dress(run, S, ctx, el, m.kind, m.kind === "couple" ? { umbrella: [9, -20] } : {}); } });
      C.place(a, m.x, line.y, d);
      C.pose(a, m.kind === "couple" ? 4 : PF_FR.stand, d);
      return a;
    });
    await $(Promise.all(M.map((a) => fadeTo(C, a, 1, 700))).then((r) => r.every(Boolean)));
    await $(C.wait(1500));
    await $(Promise.all(M.map((a) => ride(C, a, line.x1 - 24, P.speed, true))).then((r) => r.every(Boolean)));
  });
}
async function afternoonScene(run, ctx, P, S) {
  await wreathScene(run, ctx, P, S);
  if (!(await run.sleep(500)) || !(await run.settle(1500))) return;
  await walkScene(run, ctx, P, S);
}

// ---- dawn: ribbons and green on the bridle
async function deckScene(run, ctx, P, S) {
  const road = roadLeg(run, 48), line = lineOf(road);
  const mid = Math.round(line.x0 + Math.min(line.x1 - line.x0 - 40, Math.max(90, (line.x1 - line.x0) * 0.45)));
  const coat = COATS[Math.floor(Math.random() * 2)];
  return castPass(run, { side: 1, legs: road ? [road] : null, jump: PF_FR.jump }, async (C) => {
    const h = C.actor(S[`horse_${coat}`], "horse", { dress: (el) => { el.style.opacity = "0"; if (P.breath) follow(run, el, breather(run, [24, 10], { every: 1800 }), 200); } });
    C.place(h, mid, line.y, 1);
    C.pose(h, 0, 1);
    const m = C.actor(S.lad, "keeper", { dress: (el) => { el.style.opacity = "0"; dress(run, S, ctx, el, "lad", { umbrella: [-13, -16] }); } });
    C.place(m, mid + 80, line.y, -1);
    await $(fadeTo(C, h, 1, 700));
    await $(ride(C, m, mid + 34, P.speed, false));
    for (const f of [1, 2]) {
      C.pose(m, PF_FR.reach, -1);
      await $(C.wait(1400));
      C.pose(h, f);
      C.pose(m, PF_FR.stand, -1);
      await $(C.wait(1100));
    }
    for (let k = 0; k < 2; k++) {
      C.pose(h, 3);
      await $(C.wait(500));
      C.pose(h, 2);
      await $(C.wait(600));
    }
    await $(ride(C, m, mid + 90, P.speed, true));
    await $(C.wait(600));
    await $(fadeTo(C, h, 0, 800));
  });
}
// ---- the small hours: the horse dozes
async function restScene(run, ctx, P, S, W) {
  const b = propLive(W.post) && firstBox(W.post), card = b && b.card;
  const road = card ? { c: card, x0: card.l + 4, x1: card.r - 4, y: card.top - (card.cap ? 2 : 0) } : roadLeg(run, 40);
  const line = lineOf(road);
  const left = b && b.x - line.x0 >= 58;
  const x = b ? (left ? b.x - 30 : b.x + b.w + 30) : (line.x0 + line.x1) / 2;
  return castPass(run, { side: 1, legs: road ? [road] : null }, async (C) => {
    const h = C.actor(S.horse_c, "horse", { dress: (el) => { el.style.opacity = "0"; if (P.breath) follow(run, el, breather(run, [24, 18], { every: 2600 }), 200); } });
    C.place(h, x, line.y, !b || left ? 1 : -1);
    C.pose(h, 4);
    await $(fadeTo(C, h, 1, 1500));
    await $(C.wait(9000));
    await $(fadeTo(C, h, 0, 1500));
  });
}
// ---- dusk and night: a young man stops at the window
async function windowScene(run, ctx, P, S, W) {
  const b = propLive(W.window) && firstBox(W.window), card = b && b.card;
  const road = card ? { c: card, x0: card.l + 4, x1: card.r - 4, y: card.top - (card.cap ? 2 : 0) } : roadLeg(run, 48);
  const line = lineOf(road);
  // he comes from the side with more room and stops beside the window
  const d = b && b.x - line.x0 < line.x1 - (b.x + b.w) ? -1 : 1;
  const stop = b ? (d > 0 ? b.x - 14 : b.x + b.w + 14) : (line.x0 + line.x1) / 2;
  const from = Math.min(line.x1 - 14, Math.max(line.x0 + 14, stop - d * 150));
  if (!(await run.sleep(1500))) return;
  return castPass(run, { side: d, legs: road ? [road] : null, jump: PF_FR.jump }, async (C) => {
    const m = C.actor(S.groom, "groom", { dress: (el) => { el.style.opacity = "0"; dress(run, S, ctx, el, "groom"); } });
    C.place(m, from, line.y, d);
    await $(ride(C, m, stop, 40, false));
    C.pose(m, PF_FR.stand, d);
    await $(C.wait(2200));
    C.pose(m, PF_FR.bow, d);
    await $(C.wait(2600));
    C.pose(m, PF_FR.stand, -d);
    await $(C.wait(300));
    await $(ride(C, m, from, 40, true));
  });
}

const SCENE_FN = { rest: restScene, deck: deckScene, ride: rideScene, walk: afternoonScene, window: windowScene };
async function play(run, ctx) {
  const S = sprites(), W = run.pf || (run.pf = {}), D = diaryOf(run, "pfDate", { step: 0 });
  const P = plan(ctx, D.step++);
  setUp(run, ctx, P, W, S);
  // the verge marks the road while the file rides
  if (P.verge && !propLive(W.verge)) {
    const road = roadLeg(run, ROOM.ride);
    if (road) W.verge = edgeStrip(run, "pf-verge", {
      h: S.verge.h, sprite: () => S.verge, sink: 2, max: road.cards.length, pick: (cards) => cards.filter((c) => road.cards.some((r) => r.el === c.el)),
      keep: () => plan(run.ctx()).verge,
    });
  }
  if (!(await run.settle(1500))) return;
  await SCENE_FN[P.scene](run, ctx, P, S, W);
  await run.sleep(900 + Math.random() * 500);
}

defineSeason({
  id: "pfingstritt-de",
  name: "Pfingstritt",
  aka: ["Kötztinger Pfingstritt", "Pfingsthochzeit"],
  since: "0.3.4",
  cultures: ["germany"],
  region: ["Bavaria"],
  date: DATE.westernEaster(50), // Whit Monday
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the riders", select: '[data-sf-actor="riders"]' },
    decor: { name: "the pennants", id: "pf-pennants", min: 1 },
  },
  internals: {
    PF_PAL, ART, sprites, SCENES, PF_FR, RIDER_KINDS, ROAD_MAX, ROOM, plan, sceneOf, fileOf, ridersFor, rowsOfCards, roadOf,
    horseRows, riderRows, personRows, coupleRows, windowRows, pennantRows,
  },
});

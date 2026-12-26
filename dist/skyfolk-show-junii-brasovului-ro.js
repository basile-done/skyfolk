// Skyfolk 0.3.4, show file "junii-brasovului-ro": built from src/seasons/junii-brasovului-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "junii-brasovului-ro";
export const helpers = ["church","props","route","tiles"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, actorNamed, arcFrames, blank, blankFirst, bob, breath, breather, byTop, cardLeg, cardPass, castPass, churchRows, cycleTiles, defineSeason, dots, evening, fadeIn, fadeOut, firstBox, follow, fr, frameHtml, glowHtml, grid, groupPass, keepChoice, lazyArt, line, nod, onCardEl, orthodoxEaster, out, ownCard, pickCard, platforms, propLive, puff, px, rise, route, shown, snowTop, stamp, wearFrame, windOf } = K;
{ // the show's own code
// junii-brasovului-ro: Junii Brașovului, the riders' day of Brașov (the first Sunday after Orthodox Easter, Easter +7; lead-up Fri–Sat: on Friday the young men toss one of their own high in a woollen blanket and he claps three times in the air, on Saturday they sweep the meadow by the rocks, lay the table and groom a horse; the day: at dawn the riders gather under a church tower, then one of the seven groups of riders trots along the card tops behind its leader and banner, each group told by its cap, then the open hora and the mace thrown up and caught by the rocks, the feast at dusk, horses dozing by lantern light at night; in rain, snow or frost everyone rides in a shaggy cloak except the Junii Tineri; no afterglow)
//
// A small story over three days. The Junii gather at the church in Șchei
// and the ride comes down from the square there; the show draws the church
// as a building outline (a tall tower with the small plain cross on top, as
// every church in the shows carries, the nave), and nothing of the church's
// side of the day: no clergy, no service, no cross on the banners and no
// banner pictures, nobody real; the seven groups are generic riders
// told apart by their caps:
//   lead 0 (Fri)   a plain banner planted on a card. Three young men walk on
//                  with a rolled woollen blanket; two hold it, the third hops
//                  in and is tossed three times, each higher; at the top he
//                  claps, three times on the last toss. He climbs out and
//                  bows; by chance one throws the mace once. Night and dusk:
//                  lanterns at the blanket's ends.
//   lead 1 (Sat)   the rocks and the long table on the cards. A young man
//                  sweeps his way along the card tops; another spreads the
//                  cloth on the table; a third grooms a horse and ties a red
//                  tassel to its bridle (it nods). At dusk, and by chance, the
//                  banner is planted by the rocks.
//   day (Sun)      dawn and morning: a town gate on a card, the ride passes in
//                  front of it. At dawn, first, the group gathers under the
//                  church tower on another card: they ride in, stand there
//                  a while, the horses nodding, and ride on (on foot in
//                  exceptional weather they go straight to the ride); then
//                  the ride, and no closing beat after it. Afternoon to
//                  night: the rocks and the table (laid, or after the feast
//                  at night, covered in rain). Each sequence one group rides
//                  (by chance, all seven alike): the leader with a red sash
//                  and the mace upright, the banner bearer, a rider, on wide
//                  screens the piper; notes drift ahead of them. Then one
//                  closing beat, the phase's own three times in five:
//                  saddling (dawn, when there was no gathering), a second
//                  group later in the parade (morning), the open hora danced
//                  to the left and the mace thrown and caught (afternoon),
//                  the feast with the mace passed on (dusk), horses dozing by
//                  the lantern (night).
// Weather: the cloak in rain, storm, snow and frost for all but the Tineri,
// who ride in shirt and waistcoat whatever the weather (the custom's own
// weather fact). The banner flutters, streams in wind, hangs wet in rain and
// is furled in a storm. Storm: nothing is thrown, everyone shelters by the
// covered table, a horse under its blanket. Exceptional weather: the riders
// lead their horses on foot. Snow on the caps and the horses' backs; breath
// in the cold; a skid on ice; splashes in rain; in the heat the horses
// drink, the ride is slower and the hora short.

// ---- art
const JB_PAL = {
  ...PAL,
  p: "#3b3470", // blue-violet waistcoat
  c: "#8a4b2a", // bay horse
  G: "#8a8f98", // grey: rocks, the grey horse, the Dorobanți cap
  h: "#c3c7cf", // light grey: rock edges, dapples
  z: "#5d626b", // dark stone
  f: "#e9dfc4", // fleece: the cloak, the Albiori cap, the blanket
  t: "#c8603a", // roof tile, blanket stripe
  m: "#d9a520", // gilt: sequins, embroidery, fringe, the mace head
  L: "#fff2b0", // lantern light
  U: "#e2dacb", // the church's walls
  V: "#4f5a62", // its roofs
  K: "#2b2a2e", // its openings
  C: "#4f5a62", // the plain cross on its tower
};
const B22 = ".".repeat(22);
const rowsOf = (rows) => rows.map((r) => r.split(""));
const join = (g) => g.map((r) => r.join(""));
// On the outlined grid of a sprite (one clear pixel more each side), for
// overlays painted with ring: false.
const outlined = (rows) => [".".repeat(rows[0].length + 2), ...rows.map((r) => `.${r}.`), ".".repeat(rows[0].length + 2)];

// The horse (22 × 22, facing right): rows 0–4 are the rider's, the head and
// neck rise at the right, the tail at the left, a red tassel at the bridle,
// the saddle cloth (S) at columns 8–11. X coat, M mane and tail, H hooves.
const H_BODY = [
  B22, B22, B22, B22, B22,
  "...................MX.",
  "..................MXXX",
  ".................MXXkX",
  "................MXXXXX",
  "...............MXXXrXa",
  "..MMXXXXSSSSXXXMXX.r..",
  ".MM.XXXXSSSSXXXXXX....",
  ".M..XXXXSSSSXXXXXX....",
  ".M..XXXXXXXXXXXXXX....",
  ".M..XXXXXXXXXXXXXX....",
  "....XXXXXXXXXXXXX.....",
];
const H_LEGS = {
  stand: [".....XX........XX.....", ".....XX........XX.....", ".....X.X.......X.X....", ".....X.X.......X.X....", ".....X.X.......X.X....", ".....H.H.......H.H...."],
  a: [".....XX........XX.....", "....X..X........X.X...", "....X..X........X..X..", "...X...X.......X...X..", "...X...X.......X....X.", "..H....H......H.....H."],
  b: [".....XX........XX.....", ".....X.X.......XX.....", "....X..X......X.X.....", "....X...X.....X..X....", "...X....X....X...X....", "..H.....H...H....H...."],
  tuck: [".....XX........XXXX...", "....X..X.........XX...", "...X...X..............", "..X....X..............", ".X......X.............", "H.......H............."],
  brace: [".....XX........XX.....", "......XX........XX....", ".......XX........XX...", "........XX........XX..", "........X.X.......X.X.", "........H.H.......H.H."],
};
// The head (columns 16–21, rows 4–10) moved dy rows (a nod, grazing, head up).
function headMoved(rows, dy) {
  const g = rowsOf(rows), src = rowsOf(rows);
  for (let y = 4; y <= 10; y++) for (let x = 16; x < 22; x++) g[y][x] = ".";
  for (let y = 4; y <= 10; y++) for (let x = 16; x < 22; x++) if (src[y][x] !== "." && g[y + dy]) g[y + dy][x] = src[y][x];
  return join(g);
}
const tailSwing = (rows) => rows.map((r, y) => (y >= 11 && y <= 14 && r[1] === "M" && r[0] === "." ? `M.${r.slice(2)}` : r));
// Frames: 0–3 trot (the head nods and the tail swings on 1 and 3), 4 a jump,
// 5 a skid on ice (all four legs braced, head up, never down).
function horseRows(f) {
  const legs = [H_LEGS.a, H_LEGS.stand, H_LEGS.b, H_LEGS.stand, H_LEGS.tuck, H_LEGS.brace][f];
  let rows = headMoved([...H_BODY, ...legs], f === 1 || f === 3 ? 1 : f === 5 ? -1 : 0);
  if (f === 1 || f === 3) rows = tailSwing(rows);
  return rows;
}
const COATS = {
  bay: { X: "c", M: "a", H: "k", D: "c" },
  grey: { X: "G", M: "z", H: "a", D: "h", dapples: [[6, 12], [13, 13], [10, 14], [15, 11], [7, 15]] },
  black: { X: "k", M: "k", H: "a", D: "z", back: true },
};
const COAT_IDS = ["bay", "grey", "black"];
// Colour a horse: the coat, and the saddle cloth (S) in the group's colour
// (cloth[0]) with an edge (cloth[1]) on its lowest row; unsaddled: the coat.
function coated(rows, coat, cloth) {
  const C = COATS[coat];
  let g = rowsOf(rows);
  if (C.dapples) for (const [x, y] of C.dapples) if (g[y][x] === "X") g[y][x] = "D";
  if (C.back) for (let x = 0; x < 22; x++) if (g[10][x] === "X") g[10][x] = "D";
  g = g.map((r, y) => r.map((ch) => (ch === "S" ? (!cloth ? "X" : y === 12 && cloth[1] ? cloth[1] : cloth[0]) : ch)));
  if (coat === "black") g = g.map((r) => r.map((ch) => (ch === "k" ? "z" : ch))); // the eye
  return join(g).map((r) => r.replace(/[XMHD]/g, (ch) => C[ch]));
}

// The riders (overlays on the horse's grid, 22 × 22): the cap or hat rows
// 0–2, the face, the torso rows 6–10, one leg and a black boot over the
// flank, a hand on the reins at column 16. Each group's head has its own
// silhouette (colour alone is lost at this size).
const R_FACE = ["..........ssss........", "..........ssks........", "...........sa........."];
const R_SHIRT = [".........nppppn.......", ".........npmppnn......", ".........npppp.ns.....", ".........npmpp........", ".........nnnnn........", "..........nnn.........", "...........ww.........", "...........kk.........", "...........kk........."];
const HEADS = {
  hat: ["..........kkk.........", "..........kkkk........", "........kkkkkkkk......"],
  feather: [".......wa.............", ".........akkkk........", "..........kkkk........"],
  featherGrey: [".......wa..GG.........", ".........aGGGG........", "..........GGGG........"],
  lamb: ["........kk............", ".........kkkk.........", "..........kkkk........"],
  pompon: ["...........rr.........", "...........rr.........", "..........kkkk........"],
  fur: ["..........ffff........", "..........ffff........", "..........ffff........"],
};
// The groups in parade order: the Tineri first, the Albiori close it.
const GROUPS = ["tineri", "batrani", "curcani", "dorobanti", "brasovecheni", "rosiori", "albiori"];
const GROUP = {
  tineri: { head: "hat", body: "waistcoat", cloth: ["r"], banner: ["r", "u"] },
  batrani: { head: "hat", body: "waistcoat", cloth: ["u"], banner: ["u", "y"] },
  curcani: { head: "feather", body: "tunic", cloth: ["e"], banner: ["e", "y"], strap: true },
  dorobanti: { head: "featherGrey", body: "tunic", cloth: ["G"], banner: ["G", "n"], strap: true },
  brasovecheni: { head: "lamb", body: "waistcoat", cloth: ["a"], banner: ["a", "y"] },
  rosiori: { head: "pompon", body: "sequins", cloth: ["r", "m"], banner: ["r", "m"] },
  albiori: { head: "fur", body: "long", cloth: ["w", "m"], banner: ["w", "m"] },
};
function riderBase(group) {
  const G = GROUP[group];
  let body = R_SHIRT.slice();
  if (G.body === "tunic") body = body.map((r, i) => (i < 6 ? r.replace(/[npm]/g, "u") : r));
  if (G.body === "sequins") body = body.map((r, i) => (i < 5 ? [...r].map((ch, x) => (ch === "p" || ch === "m" ? ((x + i) % 2 ? "n" : "m") : ch)).join("") : r));
  if (G.body === "long") body = fr(body.map((r, i) => (i < 5 ? r.replace(/p/g, "n") : r)), { 6: "..........mmm........." });
  let face = R_FACE.slice();
  if (G.strap) face = fr(face, { 2: "...........sak........" });
  return [...HEADS[G.head], ...face, ...body, ...Array(8).fill(B22)];
}
// Frame f of an overlay drawn for the rider: up 1 px on 1 and 3 (the trot),
// leaning back on 4 (the jump), forward on 5 (the skid); the leg stays.
function riderAt(rows, f) {
  const up = rows.slice(0, 11), low = rows.slice(11), dy = f === 1 || f === 3 ? -1 : 0, dx = f === 4 ? -1 : f === 5 ? 1 : 0;
  return stamp(stamp(blank(22, 22), up, dx, dy), low, 0, 11 + dy);
}
const RIDER = Object.fromEntries(GROUPS.map((g) => [g, [0, 1, 2, 3, 4, 5].map((f) => riderAt(riderBase(g), f))]));
const mount = (group, coat) => [0, 1, 2, 3, 4, 5].map((f) => stamp(coated(horseRows(f), coat, GROUP[group].cloth), RIDER[group][f]));
// The horse alone (led by the bridle), and standing (22 × 16): 0 stands,
// 1 head down (grazing, drinking), 2 dozing (head low, a hind hoof tipped),
// 3 under a blanket.
const horseAlone = (coat) => [0, 1, 2, 3, 4, 5].map((f) => coated(horseRows(f), coat, null));
// (bare: the bridle before its tassel is tied.)
const H_BARE = fr(H_BODY, { 9: H_BODY[9].replace("r", "X"), 10: H_BODY[10].replace("r", ".") });
function horseIdle(coat, bare) {
  const base = (bare ? H_BARE : H_BODY).concat(H_LEGS.stand);
  const crop = (rows) => coated(rows, coat, null).slice(6);
  const doze = dots(headMoved(base, 3), [[7, 21, "."], [7, 20, "H"]]);
  const rug = dots(headMoved(base, 1), [4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].flatMap((x) => [[x, 10, x % 3 ? "f" : "t"], [x, 11, "f"], [x, 12, "f"], [x, 13, x % 2 ? "f" : "t"]]));
  return [crop(headMoved(base, 1)), crop(headMoved(base, 4)), crop(doze), crop(rug)];
}
// The tassel alone, on the standing horse's outlined grid (24 × 18), to be
// tied on a bare bridle.
const TASSEL = horseIdle("bay").map((f) => outlined(f.map((r) => r.replace(/[^r]/g, "."))));
// Overlays on the outlined horse grid (24 × 24, ring: false), each frame
// following the rider: the cloak, the Tineri's ribbons, the leader's sash
// and mace, the piper's pipe.
const overlay = (rows) => [0, 1, 2, 3, 4, 5].map((f) => outlined(riderAt(rows, f)));
const onRows = (pts) => join(pts.reduce((g, [x, y, ch]) => { g[y][x] = ch; return g; }, rowsOf(blank(22, 22))));
const CLOAK = onRows([...[6, 7, 8, 9, 10].flatMap((y) => [9, 10, 11, 12, 13, 14].map((x) => [x, y, (x * 3 + y) % 7 ? "f" : "l"])), [9, 11, "f"], [11, 11, "f"], [12, 11, "f"], [14, 11, "f"], [10, 12, "f"], [13, 12, "f"]]);
const RIBBONS = {
  hang: onRows([3, 4, 5].flatMap((y) => [[7, y, "r"], [8, y, "y"], [9, y, "u"]])),
  stream: onRows([5, 6, 7].flatMap((x) => [[x, 1, "r"], [x, 2, "y"], [x, 3, "u"]])),
  wet: onRows([3, 4, 5].flatMap((y) => [[8, y, "d"], [9, y, "a"]])),
};
const LEADER = onRows([[13, 6, "r"], [12, 7, "r"], [11, 8, "r"], [10, 9, "r"], [9, 10, "r"], [17, 5, "b"], [17, 6, "b"], [17, 7, "b"], [16, 2, "m"], [17, 2, "m"], [18, 2, "m"], [16, 3, "m"], [17, 3, "a"], [18, 3, "m"], [16, 4, "m"], [17, 4, "m"], [18, 4, "m"]]);
const PIPE = onRows([[13, 5, "b"], [14, 5, "b"], [15, 5, "b"], [16, 4, "l"], [16, 5, "l"], [16, 6, "l"]]);

// The banner (11 × 18): one plain field with a border and a gilt fringe on a
// wooden staff with a spear tip, the cloth behind the staff (C cloth,
// B border). Frames: 0, 1 flutter; 2 streaming flat (wind); 3 hanging wet;
// 4 furled round the staff (storm, exceptional weather). Never two or three
// bands: it cannot be read as any country's flag.
const STAFF = ".........b.";
const BANNER_T = [
  [".........G.", ".........G.", ".BBBBBBBBb.", ".BCCCCCCBb.", ".BCCCCCCBb.", "BCCCCCCCBb.", "BCCCCCCCBb.", ".BCCCCCCBb.", ".BBBBBBBBb.", ".m.m.m.m.b.", ...Array(8).fill(STAFF)],
  [".........G.", ".........G.", ".BBBBBBBBb.", "BCCCCCCCBb.", "BCCCCCCCBb.", ".BCCCCCCBb.", ".BCCCCCCBb.", "BCCCCCCCBb.", ".BBBBBBBBb.", "m.m.m.m..b.", ...Array(8).fill(STAFF)],
  [".........G.", ".........G.", "BBBBBBBBBb.", "BCCCCCCCBb.", "BCCCCCCCBb.", "BBBBBBBBBb.", "m.m.m.m.mb.", ...Array(11).fill(STAFF)],
  [".........G.", ".........G.", "......BBBb.", ...Array(8).fill("......BCBb."), "......BBBb.", "......m.mb.", ...Array(5).fill(STAFF)],
  [".........G.", ".........G.", "........BbB", ...Array(6).fill("........CbC"), "........mbm", ...Array(8).fill(STAFF)],
];
const bannerOf = (group) => BANNER_T.map((f) => f.map((r) => r.replace(/C/g, GROUP[group].banner[0]).replace(/B/g, GROUP[group].banner[1])));

// A young man on foot (14 × 20): a round black hat, white shirt to the knee,
// the waistcoat, white trousers, boots. Frames: 0–3 walk, 4 jump, 5 slip,
// 6 one arm up (the throw, a hat tipped), 7 both arms up (the catch, the
// blanket held high), 8 arms low and forward (the blanket held low, the
// brush, the broom), 9 a bow.
const J_HEAD = ["....kkkk......", "....kkkk......", "..kkkkkkkk....", "....ssss......", "....ssks......", "....ssas......", ".....ss......."];
const J_BODY = ["...npppn......", "..nnpmpnn.....", "..n.ppp.n.....", "..s.pmp.s.....", "...nnnnn......", "...nnnnn......", "...nnnnn......"];
const J_LEGS = {
  stand: ["....ww.ww.....", "....ww.ww.....", "....ww.ww.....", "....kk.kk.....", "....kk.kk.....", "....kkk.kkk..."],
  stride: ["....wwwww.....", "...ww...ww....", "..ww.....ww...", "..kk.....kk...", ".kk.......kk..", ".kkk......kkk."],
  tuck: ["....wwwww.....", "...ww...ww....", "...kk...kk....", "..kkk...kkk...", "..............", ".............."],
  splay: ["....wwwww.....", "...ww...ww....", "..ww.....ww...", ".ww.......ww..", ".kk.......kk..", "kkk.......kkk."],
};
const J_NOARMS = ["...npppn......", "...npmpn......", "...npppn......", "...npmpn......"];
const armsUp = (top) => dots(top, [[1, 2, "s"], [10, 2, "s"], [1, 3, "n"], [1, 4, "n"], [1, 5, "n"], [1, 6, "n"], [10, 3, "n"], [10, 4, "n"], [10, 5, "n"], [10, 6, "n"], [2, 7, "n"], [9, 7, "n"]]);
const J_STAND = [...J_HEAD, ...J_BODY, ...J_LEGS.stand];
const JUNE = [
  J_STAND,
  [...J_HEAD, ...J_BODY, ...J_LEGS.stride],
  J_STAND,
  [...J_HEAD, ...fr(J_BODY, { 1: "..nnpmpnn.....", 2: "...nppp.n.....", 3: "...spmp.s....." }), ...J_LEGS.stride],
  armsUp([...J_HEAD, ...J_NOARMS, ...J_BODY.slice(4), ...J_LEGS.tuck]),
  [...J_HEAD, "...npppn......", "snnnpmpnnns...", "...nppp.n.....", "...npmpn......", ...J_BODY.slice(4), ...J_LEGS.splay],
  dots([...J_HEAD, ...fr(J_BODY, { 2: "..n.pppn......", 3: "..s.pmpn......" }), ...J_LEGS.stand], [[10, 2, "s"], [10, 3, "n"], [10, 4, "n"], [10, 5, "n"], [10, 6, "n"], [9, 7, "n"], [8, 8, "."]]),
  armsUp([...J_HEAD, ...J_NOARMS, ...J_BODY.slice(4), ...J_LEGS.stand]),
  [...J_HEAD, "...npppn......", "..nnpmpnn.....", "..n.pppnnn....", "..s.pmpn..s...", ...J_BODY.slice(4), ...J_LEGS.stand],
  // the bow: bent forward, the head low and in front, the hat's brim foremost
  [...blank(14, 5), "..........kk..", "....nnnn.kkkk.", "...nppppnkkkkk", "...npmpmn.sskk", "...nnppnnnsa..", "...nnnnn.n....", "...nnnnn.s....", "...nnnn.......", "...nnnn.......", ...J_LEGS.stand],
];
// The tossed young man in the air (14 × 14): 0 tucked, 1 spread, 2 clapping
// above his head.
const JUNE_AIR = [
  ["..............", "..............", "....kkkk......", "..kkkkkkkk....", "....ssks......", "....ssas......", "..s.npn.s.....", "..nnpmpnn.....", "...npppn......", "...wwwww......", "..ww...ww.....", "..kk...kk.....", "..............", ".............."],
  ["s...........s.", ".n..kkkk...n..", "..nkkkkkkkkn..", "....ssks......", "....ssas......", "...npppn......", "...npmpn......", "...nnnnn......", "...w...w......", "..ww...ww.....", ".kk.....kk....", "kk.......kk...", "..............", ".............."],
  ["......ss......", ".....n..n.....", ".....n..n.....", "...nkkkkn.....", "..kkkkkkkk....", "....ssks......", "....ssas......", "...npppn......", "...npmpn......", "...nnnnn......", "....ww.ww.....", "....ww.ww.....", "....kk.kk.....", "...kkk.kkk...."],
];
// A dancer of the hora, from the front (12 × 20): arms out at the shoulders
// so neighbours' hands meet. Frames: 0, 1 the step (weight left, right), 2 a bow.
const D_TOP = ["....kkkk....", "....kkkk....", "..kkkkkkkk..", "....ssss....", "....kssk....", "....saas....", ".....ss.....", "snnnnppnnnns", "....nppn....", "....nmmn....", "....nppn....", "....nnnn....", "...nnnnnn...", "...nnnnnn..."];
const DANCER = [
  [...D_TOP, "....ww.ww...", "....ww.ww...", "....ww..kk..", "....kk..kk..", "....kk......", "...kkk......"],
  [...D_TOP, "...ww.ww....", "...ww.ww....", "..kk..ww....", "..kk..kk....", "......kk....", "......kkk..."],
  [...stamp(blank(12, 7), D_TOP.slice(0, 6), 0, 1), ...D_TOP.slice(7), "....ww.ww...", "....ww.ww...", "....ww.ww...", "....kk.kk...", "....kk.kk...", "...kkk.kkk.."],
];
// The woollen blanket (26 × 6): 0 slack, 1 taut, 2 rolled up.
function blanketRows(depth) {
  const g = rowsOf(blank(26, 6));
  for (let x = 0; x < 26; x++) {
    const y = Math.round(depth * Math.sin((Math.PI * x) / 25)), ch = x === 0 || x === 25 ? "l" : x === 13 ? "k" : x % 6 === 3 ? "t" : "f";
    g[y][x] = ch;
    if (g[y + 1]) g[y + 1][x] = ch === "k" ? "f" : ch;
  }
  return join(g);
}
const BLANKET = [blanketRows(4), blanketRows(1), stamp(blank(26, 6), ["lfftfkftffl", "lfftfkftffl", "lfftfkftffl"], 8, 2)];
// The mace (5 × 9): a gilt knobbed head with a dark centre, a brown shaft
// with a yellow grip band. Thrown up and caught, never swung at anything.
const MACE = ["..m..", ".mmm.", "mmamm", ".mmm.", "..m..", "..b..", "..y..", "..b..", "..b.."];
const BROOM = [[..."..b.\n..b.\n..b.\n..b.\n..b.\n..b.\n..b.\n.yb.".split("\n"), "llll", "llll", "l.ll", "l..l"], [..."..b.\n..b.\n..b.\n..b.\n..b.\n..b.\n..b.\n.yb.".split("\n"), "llll", "llll", "ll.l", "l..l"]];

// Scenery. The rocks (28 × 18): two leaning crags with a notch between them;
// 0 bare, 1 grass and two flowers, 2 snow on top.
function rocksRows() {
  const g = rowsOf(blank(28, 18));
  const crag = (px, py, lw, rw) => {
    for (let y = py; y < 18; y++) {
      const t = (y - py) / (17 - py), a = Math.round(px - lw * t), b = Math.round(px + rw * t);
      for (let x = Math.max(0, a); x <= Math.min(27, b); x++) g[y][x] = x === a ? "h" : x === b ? "z" : "G";
    }
  };
  crag(5, 4, 5, 6);
  crag(18, 0, 7, 9);
  for (const [x, y] of [[18, 3], [17, 5], [18, 7], [19, 9], [18, 11], [20, 13], [5, 8], [6, 10], [4, 13], [24, 15]]) g[y][x] = "z";
  for (const [x, y] of [[17, 2], [16, 4], [3, 7]]) g[y][x] = "h";
  for (let x = 0; x < 28; x++) if (g[17][x] !== ".") g[17][x] = "z";
  return join(g);
}
const ROCKS0 = rocksRows();
const ROCKS = [
  ROCKS0,
  dots(ROCKS0, [[10, 17, "e"], [11, 16, "e"], [12, 17, "e"], [11, 15, "y"], [13, 16, "e"], [26, 16, "e"], [27, 17, "e"], [26, 15, "r"]]),
  (() => { const g = rowsOf(ROCKS0); for (let x = 0; x < 28; x++) { const y = g.findIndex((r) => r[x] !== "."); if (y >= 0 && y < 16) { g[y][x] = "n"; if (y + 1 < 12 && g[y + 1][x] !== ".") g[y + 1][x] = "n"; } } return join(g); })(),
];
// The long table seen from the side (30 × 14): 0 trestles and boards;
// 1 a white cloth with a red woven stripe; 2 laid (a loaf, two pies, a jug);
// 3 after the feast (crumbs, one pie, the cloth askew); 4 under a canvas
// cover on two poles.
const T_LEGS = ["....aa..................aa....", "....aa..................aa....", "...a..a................a..a...", "...a..a................a..a...", "..a....a..............a....a..", "..a....a..............a....a..", ".aa....aa............aa....aa."];
const T_BOARD = ["bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb", "aaaaaaaaaaaaaaaaaaaaaaaaaaaaaa"];
const TABLE0 = [...blank(30, 5), ...T_BOARD, ...T_LEGS];
const CLOTH_T = ["nnnnnnnnnnnnnnnnnnnnnnnnnnnnnn", "nrrrrrrrrrrrrrrrrrrrrrrrrrrrrn", "n............................n"];
const TABLE1 = stamp(TABLE0, CLOTH_T, 0, 4);
const FOOD = [["..lll....................cc...", ".lbllb....yyyy..yyyy....ccc..", ".lllll....llll..llll....ccc.."]];
const TABLE = [
  TABLE0,
  TABLE1,
  stamp(TABLE1, FOOD[0], 0, 1),
  stamp(stamp(TABLE0, CLOTH_T.map((r) => `.${r.slice(0, 29)}`), 0, 4), ["...l..l..........yyyy...l..l..", ".l...l....l......llll........."], 0, 2),
  stamp(TABLE0, ["llllllllllllllllllllllllllllll", "bllllllllllllllllllllllllllllb", "b............................b", "b............................b", "b............................b"], 0, 0),
];
// A stone town gate (20 × 20): a tiled roof, one dark arch, a small one each side.
const GATE = [
  "......tttttttt......", "....tttttttttttt....", "..tttttttttttttttt..", "tttttttttttttttttttt",
  "hhhhhhhhhhhhhhhhhhhh", "hhzhhhhhhhhhhhhhhzhh", "hhhhhhhhhhhhhhhhhhhh", "hhhhhhhhhhhhhhhhhhhh",
  "hhhhhhhkkkkkkhhhhhhh", "hhhhhhkkkkkkkkhhhhhh", "hhhhhhkkkkkkkkhhhhhh", "hhzhhhkkkkkkkkhhhzhh",
  ...Array(7).fill("hzzzhhkkkkkkkkhhzzzh"), "zzzzzzkkkkkkkkzzzzzz",
];
// The church at the head of the ride, a town church seen from the side
// (19 × 37; churchRows, helper family church): a tall bell tower at the west
// end with a pointed roof and the small plain cross on top, a slit window
// lower down it, the nave, the lower apse. A building outline. U wall, V
// roof, K an opening, C the cross.
const CHURCH = churchRows(19, 37, { nave: 7, slit: true });
const LANTERN = ["..k..", ".kkk.", "kLLLk", "kLyLk", "kLLLk", ".kkk.", "..k.."];
const BUCKET = ["l....l", ".llll.", "bvvvvb", "bbbbbb", "blbblb", ".bbbb."];
// (the flag ends well above the head: the outline must not close the gap)
const NOTE = ["..kkk..", "..k..kk", "..k...k", "..k....", "..k....", "..k....", ".kk....", "kkk....", "kk....."];

const ART = {
  june: { frames: JUNE, pal: JB_PAL },
  juneSnow: { frames: snowTop(JUNE, { rel: true, maxRow: 2 }), ring: false, pal: JB_PAL },
  juneAir: { frames: JUNE_AIR, pal: JB_PAL },
  dancer: { frames: DANCER, pal: JB_PAL },
  blanket: { frames: BLANKET, pal: JB_PAL },
  mace: { frames: [MACE], pal: JB_PAL },
  broom: { frames: BROOM, ring: false, pal: JB_PAL },
  cloak: { frames: overlay(CLOAK), ring: false, pal: JB_PAL },
  ribbonsHang: { frames: overlay(RIBBONS.hang), ring: false, pal: JB_PAL },
  ribbonsStream: { frames: overlay(RIBBONS.stream), ring: false, pal: JB_PAL },
  ribbonsWet: { frames: overlay(RIBBONS.wet), ring: false, pal: JB_PAL },
  leader: { frames: overlay(LEADER), ring: false, pal: JB_PAL },
  pipe: { frames: overlay(PIPE), ring: false, pal: JB_PAL },
  rocks: { frames: ROCKS, pal: JB_PAL },
  table: { frames: TABLE, pal: JB_PAL },
  gate: { frames: [GATE], pal: JB_PAL },
  church: { frames: [CHURCH], pal: JB_PAL },
  lantern: { frames: [LANTERN], pal: JB_PAL },
  bucket: { frames: [BUCKET], pal: JB_PAL },
  note: { frames: [NOTE], pal: JB_PAL },
};
for (const g of GROUPS) {
  for (const c of COAT_IDS) ART[`m_${g}_${c}`] = { frames: mount(g, c), pal: JB_PAL };
  ART[`snow_${g}`] = { frames: snowTop(mount(g, "bay"), { maxRow: 10 }), ring: false, pal: JB_PAL };
  ART[`banner_${g}`] = { frames: bannerOf(g), pal: JB_PAL };
}
ART.tassel = { frames: TASSEL, ring: false, pal: JB_PAL };
for (const c of COAT_IDS) {
  ART[`bare_${c}`] = { frames: horseIdle(c, true), pal: JB_PAL };
  ART[`horse_${c}`] = { frames: horseAlone(c), pal: JB_PAL };
  ART[`idle_${c}`] = { frames: horseIdle(c), pal: JB_PAL };
}
const sprites = lazyArt(ART);
const FR = { stand: 0, jump: 4, slip: 5, throw: 6, high: 7, low: 8, bow: 9 };
const IDLE = { stand: 0, graze: 1, doze: 2, rug: 3 };

// ---- the story's choices (pure; unit-tested)
const clamp01 = (r) => Math.min(0.999, Math.max(0, Number.isFinite(+r) ? +r : 0));
// One of the seven groups, all alike; a horse's coat.
const groupOf = (rand = Math.random()) => GROUPS[Math.floor(clamp01(rand) * GROUPS.length)];
const coatOf = (rand = Math.random()) => COAT_IDS[Math.floor(clamp01(rand) * COAT_IDS.length)];
// A group that rides later in the parade than `first` (null after the Albiori).
function laterGroup(first, rand = Math.random()) {
  const i = GROUPS.indexOf(first);
  if (i < 0 || i >= GROUPS.length - 1) return null;
  return GROUPS[i + 1 + Math.floor(clamp01(rand) * (GROUPS.length - 1 - i))];
}
// In rain, storm, snow or a frost everyone rides in a shaggy cloak, except
// the Tineri, who ride in the waistcoat alone whatever the weather.
const cloaked = (group, ctx) => group !== "tineri" && (["rain", "storm", "snow"].includes(ctx.family) || ctx.band === "freezing");
// The Tineri's ribbons: streaming in wind, limp when wet, else hanging.
const ribbonsOf = (ctx) => { const w = windOf(ctx); return w === 0 ? "Wet" : w >= 2 ? "Stream" : "Hang"; };
// The banner: [0, 2] flutters, 2 streams (wind), 3 hangs wet, 4 furled
// (storm, exceptional weather).
function bannerFrame(ctx) {
  if (ctx.family === "storm" || ctx.family === "exceptional") return 4;
  const w = windOf(ctx);
  return w === 0 ? 3 : w >= 2 ? 2 : [0, 2];
}
// The closing beat after the ride: the phase's own three times in five,
// else one of the others; at dawn and in the morning (the gate, no rocks and
// no table yet) only the saddling and the second group; always the shelter
// in a storm or exceptional weather (nothing is held up then).
const BEATS = ["rest", "saddle", "second", "hora", "feast"];
const FAVOURED = { night: "rest", dawn: "saddle", morning: "second", afternoon: "hora", dusk: "feast" };
const EARLY = ["saddle", "second"];
function beatFor(ctx, rand = Math.random()) {
  if (ctx.family === "storm" || ctx.family === "exceptional") return "shelter";
  const r = clamp01(rand), fav = FAVOURED[ctx.phase] || "hora";
  if (r < 0.6) return fav;
  const early = ctx.phase === "dawn" || ctx.phase === "morning";
  const others = (early ? EARLY : BEATS).filter((b) => b !== fav);
  return others[Math.min(others.length - 1, Math.floor(((r - 0.6) / 0.4) * others.length))];
}
// The blanket toss: heights in px (each higher), claps at each top (three on
// the last), the blanket over their heads at the end (storm), stamping in a
// frost, a fan of the hat in the heat, lanterns at dusk and night.
function tossPlan(ctx) {
  let heights = [18, 30, 44];
  if (ctx.phase === "night") heights = [18, 30, 30];
  if (ctx.family === "rain") heights = heights.map((h) => (h === 44 ? 30 : h === 30 ? 18 : 12));
  if (ctx.family === "storm") heights = [12, 18];
  if (ctx.family === "exceptional") heights = [18];
  const claps = heights.map((h, i) => (i === heights.length - 1 ? 3 : 1));
  return { heights, claps, cover: ctx.family === "storm", stamp: ctx.band === "freezing", fan: ctx.band === "hot", lanterns: ctx.phase === "night" || ctx.phase === "dusk", coda: ctx.family !== "storm" && ctx.family !== "exceptional" };
}
// The mace: no throw in a storm or exceptional weather; lower in fog (it
// stays in sight); a single throw in the heat; usually two, the second
// higher; downwind 6 px in wind; once in four throws in a frost it lands by
// his boots. → { throws: [{ h, turns, drop }], dx, both (caught with both hands) }
function throwPlan(ctx, rand = Math.random()) {
  const none = { throws: [], dx: 0, both: false };
  if (ctx.family === "storm" || ctx.family === "exceptional") return none;
  const r = clamp01(rand), list = ctx.family === "fog" ? [30, 46] : [30, 46, 60];
  let i = Math.floor(r * list.length);
  if (i >= list.length - 1) i = list.length - 2;
  const turns = (k) => (Math.floor(r * 10 + k) % 2 ? 2 : 1); // whole turns: it comes down head up, as it went

  const hs = ctx.band === "hot" ? [list[i]] : [list[i], list[i + 1]];
  const drop = ctx.band === "freezing" && Math.floor(r * 40) % 4 === 0;
  return { throws: hs.map((h, k) => ({ h, turns: turns(k), drop: drop && k === hs.length - 1 })), dx: windOf(ctx) === 2 ? 6 : 0, both: ctx.band === "freezing" };
}
// The decorations of a beat: the banner (Friday), the rocks (0 bare, 1 grass
// and flowers, 2 snow) and the table (its stage), the gate at dawn and in
// the morning of the day, a lantern on the table, a bucket in the heat.
function decorPlan(ctx) {
  const fam = ctx.family, ph = ctx.phase, wet = fam === "rain" || fam === "storm";
  const rocks = fam === "snow" ? 2 : fam === "clear" || fam === "partly" || (ctx.band === "mild" && !wet && fam !== "exceptional") ? 1 : 0;
  const p = { banner: false, gate: false, church: false, rocks: null, table: null, lantern: false, bucket: false, cloth: false, plant: null };
  if (ctx.part === "lead" && ctx.dayIndex === 0) return { ...p, banner: true };
  if (ctx.part === "lead") return { ...p, rocks, table: 0, lantern: ph === "night" || fam === "fog", bucket: ctx.band === "hot", cloth: !wet, plant: ph === "dusk" ? true : null };
  if (ph === "dawn" || ph === "morning") return { ...p, gate: true, church: ph === "dawn" };
  const table = wet || fam === "exceptional" ? 4 : ph === "night" ? 3 : 2;
  return { ...p, rocks, table, lantern: ph === "night" || ph === "dusk" || fam === "fog", bucket: ctx.band === "hot" };
}
// How many ride: the leader and the banner bearer on a phone, a rider more
// on wider screens, the piper too on wide ones.
const riderCount = (vw) => (vw < 600 ? 2 : vw >= 1000 ? 4 : 3);
// Test switches (the browser tests force a group, a beat, Friday's mace coda, Saturday's planting).
const FORCE = { group: null, beat: null, coda: null, plant: null };

// ---- decorations
const PAD = 26;
const cardOf = (d) => { const b = firstBox(d); return b ? b.card.el : null; };
// One thing standing on a card: o.at, o.minW, o.ok(card), o.draw(box), o.keep.
function standDecor(run, id, w, h, o) {
  return run.decorate({
    id, zone: "centre-top", at: o.at, w, h, inset: 8, sink: o.sink != null ? o.sink : 2,
    data: { cards: new Set(), ...o.data },
    pick: o.pick || ((cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= (o.minW || w + 60) && (!o.ok || o.ok(c)))),
    draw: o.draw,
    ...(o.follow ? { follow: o.follow } : {}),
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
    ...(o.keep ? { keep: o.keep } : {}),
  });
}
function bannerDecor(run, S, group, o = {}) {
  const sp = S[`banner_${group}`];
  return standDecor(run, "banner", sp.w, sp.h, {
    at: o.at || 0.8, sink: 2, ...o,
    draw: (box) => {
      if (box.data.hidden) { box.el.innerHTML = ""; return; } // not yet planted
      const f = bannerFrame(box.ctx || {});
      box.el.innerHTML = frameHtml(sp, Array.isArray(f) ? 0 : f, 0, 0);
      if (Array.isArray(f)) cycleTiles(box.el, sp, 0, 2, 900);
    },
  });
}
function rocksDecor(run, S, keep) {
  const sp = S.rocks, bk = S.bucket;
  return standDecor(run, "rocks", sp.w + bk.w + 4, sp.h, {
    at: 0.3, minW: 160, keep,
    draw: (box) => {
      const D = decorPlan(box.ctx || {});
      box.el.innerHTML = frameHtml(sp, D.rocks || 0, 0, 0) + (D.bucket ? frameHtml(bk, 0, sp.w + 4, sp.h - bk.h) : "");
    },
  });
}
function tableDecor(run, S, st, keep, stage) {
  const sp = S.table, L = S.lantern;
  return standDecor(run, "table", sp.w, sp.h, {
    at: 0.72, keep, data: { stage },
    pick: (cards, d) => {
      const kept = cards.filter((c) => d.data.cards.has(c.el));
      if (kept.length) return kept.slice(0, 1);
      const re = cardOf(st.rocks), rc = cards.find((c) => c.el === re);
      const c = rc && rc.width >= 340 ? rc : blankFirst(byTop(cards, (k) => k.el !== re && k.width >= sp.w + 60), d)[0] || rc;
      if (c) d.data.cards.add(c.el);
      return c ? [c] : [];
    },
    draw: (box) => {
      const D = decorPlan(box.ctx || {}), stage = box.data.stage != null ? box.data.stage : D.table || 0;
      box.el.innerHTML = (D.lantern ? glowHtml(56, sp.w / 2, 6) : "") + frameHtml(sp, stage, 0, 0) + (D.lantern ? frameHtml(L, 0, sp.w / 2 - L.w / 2, stage === 4 ? 4 : -2) : "");
    },
  });
}
// The church at dawn, on another card than the gate's (with room for its tower).
function churchDecor(run, S, st, keep) {
  const sp = S.church;
  return standDecor(run, "church", sp.w, sp.h, {
    at: 0.3, minW: 220, keep, ok: (c) => c.el !== cardOf(st.gate) && (c.room == null || c.room >= sp.h + 8),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0); },
  });
}
function gateDecor(run, S, keep) {
  const sp = S.gate;
  return standDecor(run, "gate", sp.w, sp.h, { at: 0.5, minW: 200, keep, draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0); } });
}
// The window's decorations for this beat (made once; a phase change retires
// what no longer belongs and the next sequence adds what does). With fewer
// than two platforms nothing is decorated.
function decorate(run, st, S, ctx) {
  const D = decorPlan(ctx);
  if (DECOR.forPass(run.owner).length < 2) return D;
  const dayGate = () => { const c = run.ctx(); return c.part === "day" && (c.phase === "dawn" || c.phase === "morning"); };
  const keepRocks = ctx.part === "day" ? () => !dayGate() : null;
  if (D.banner && !propLive(st.banner, true)) st.banner = bannerDecor(run, S, "tineri");
  if (D.gate && !propLive(st.gate, true)) st.gate = gateDecor(run, S, dayGate);
  if (D.church && !propLive(st.church, true)) st.church = churchDecor(run, S, st, () => { const c = run.ctx(); return c.part === "day" && c.phase === "dawn"; });
  if (D.rocks != null && !propLive(st.rocks, true)) st.rocks = rocksDecor(run, S, keepRocks);
  if (D.table != null && !propLive(st.table, true)) st.table = tableDecor(run, S, st, keepRocks, ctx.part === "lead" ? D.table : null);
  return D;
}
// The platform card a decoration stands on, else one for a scene `need` px
// wide (o: room above it, avoid); null without platforms.
// Never the gate's card (st.gate) when it is not the one asked for.
function sceneCard(run, d, need, o = {}) {
  const cards = DECOR.forPass(run.owner);
  if (cards.length < 2) return null;
  const el = cardOf(d), on = el && cards.find((c) => c.el === el && c.width >= need);
  if (on) return on;
  const gate = o.st && o.st.gate && !o.st.gate.dead ? cardOf(o.st.gate) : null;
  return pickCard(cards, need, { room: o.room, avoid: [...(o.avoid || []), gate].filter(Boolean), own: ownCard(run) });
}
// Saturday's banner, beside the rocks: on their left, or on their right where
// the card cannot hold it there. Not seen until it is planted (data.hidden).
function rocksBanner(run, st, S) {
  const re = cardOf(st.rocks), card = DECOR.forPass(run.owner).find((c) => c.el === re);
  if (!card) return bannerDecor(run, S, "tineri", { at: 0.08, minW: 120, data: { hidden: true } });
  const bw = S.banner_tineri.w, half = (S.rocks.w + S.bucket.w + 4) / 2 + 4 + bw / 2;
  const left = 0.3 - half / card.width, fits = card.width * left - bw / 2 >= 8;
  return bannerDecor(run, S, "tineri", { at: fits ? left : 0.3 + half / card.width, follow: st.rocks, pick: onCardEl(re), data: { hidden: true } });
}
// Plant it: it stands there from now on.
function showBanner(d) {
  if (!d || d.dead || !d.data.hidden) return;
  d.data.hidden = false;
  DECOR.redraw(d);
  const b = firstBox(d);
  if (b) b.el.animate([{ opacity: 0, transform: "translateY(-8px)" }, { opacity: 1, transform: "none" }], { duration: 400, easing: "ease-in" });
}
const centreOf = (d, c) => { const b = firstBox(d); return b && c && b.card.el === c.el ? b.x + b.w / 2 : null; };

// ---- people and horses
// A young man on foot: snow on the hat, a glow at night and in fog, breath
// in a frost, a lantern by the blanket at dusk and night (o.lantern).
function juneDress(run, S, look, o = {}) {
  return (el) => {
    if (o.carry) wearFrame(el, S.blanket, ROLL.x, ROLL.y, "blanket", 2);
    if (o.mace) wearMace(S, el, o.mace);
    if (o.broom) run.loop(wearFrame(el, S.broom, 18, 16, "broom", 0).querySelector("img"), S.broom.w, 600, 2);
    if (o.lantern) { run.wear(el, S.lantern, o.lantern > 0 ? 24 : -6, 20, "lantern"); run.glow(el, 60, o.lantern > 0 ? 30 : 0, 26); }
    LOOKS.dress(run, el, look, { strips: { snow: S.juneSnow }, glow: o.lantern ? 0 : 70, mouth: [5, 10] });
  };
}
// A horse standing (or led): a breath in the cold and a frost.
function horseDress(run, ctx, mouth) {
  return (el) => { if (ctx.band === "cold" || ctx.band === "freezing") follow(run, el, breather(run, mouth, { every: 1600 }), 150); };
}
const idleFrame = (ctx, want) => (ctx.band === "cold" || ctx.band === "freezing" ? IDLE.rug : want);

// A scene on one card (c, a platform from DECOR.forPass), or, without one,
// at the bottom of the screen, centred and fixed to it. list: [{ key, sp,
// name, x (px from the scene's centre cx), d (facing), walk (walks in from
// `side`; else it fades in at its spot), stand (a frame), delay, dress, n,
// speed, cycle }]. act(C, A, g) plays once everyone is at a spot (g: { c,
// cx, y, side }); then the walkers walk on and leave, the rest fade out. A
// scroll, resize or dialog ends it with everyone hopping out.
async function scene(run, ctx, c, side, list, act, o = {}) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, vw = innerWidth;
  const legs = c ? [cardLeg(c, side, PAD)] : null;
  const lo = c ? c.l + PAD : 30, hi = c ? c.r - PAD : vw - 30;
  const cx = Math.min(hi - 20, Math.max(lo + 20, o.cx != null ? o.cx : c ? (c.l + c.r) / 2 : vw / 2));
  return castPass(run, { side, legs, speed: 60 * k, cycle: 480 / k, halt: (C) => C.actors.forEach((a) => a.m && !a.idle && a.sp.n > FR.jump && C.pose(a, FR.jump)) }, async (C) => {
    const g = { c, cx, y: legs ? legs[0].y : innerHeight - 2, side, lo, hi };
    const A = {};
    for (const m of list) {
      const a = C.actor(m.sp, m.name, { dress: m.dress, n: m.n || 4, speed: (m.speed || 60) * k, cycle: (m.cycle || 480) / k });
      a.el.style.opacity = "0";
      a.m = m;
      if (m.idle) a.idle = 1;
      A[m.key] = a;
    }
    const spot = (m) => Math.min(hi, Math.max(lo, cx + (m.x || 0)));
    const arrive = async (m) => {
      const a = A[m.key], x = spot(m), d = m.d || side;
      if (!legs || !m.walk) {
        C.place(a, x, g.y, d);
        C.pose(a, m.stand || 0, d);
        const tr = a.el.style.transform;
        return C.move(a.el, [{ transform: tr, opacity: 0 }, { transform: tr, opacity: 1 }], 500, "ease-out", m.delay || 0);
      }
      if (!(await C.wait(m.delay || 0))) return false;
      if (!(await C.drop(a, legs[0], legs[0].x0, side))) return false;
      if (!(await C.walk(a, legs[0], x))) return false;
      C.pose(a, m.stand || 0, d);
      return true;
    };
    if (!(await Promise.all(list.map(arrive))).every(Boolean)) return;
    if (!(await act(C, A, g))) return;
    await Promise.all(list.map(async (m) => {
      const a = A[m.key];
      if (!a.el.isConnected || a.gone) return true;
      if (legs && m.walk) return (await C.walk(a, legs[0], legs[0].x1)) && C.exit(a, side);
      const tr = a.el.style.transform;
      return C.move(a.el, [{ transform: tr, opacity: +a.el.style.opacity || 1 }, { transform: tr, opacity: 0 }], 500, "ease-in");
    }));
  });
}
// A small hop in place (a stamp in the frost, a bow's bob).
const bob = (C, a, up = 3, ms = 260) => C.move(a.el, [C.at(a, a.x, a.y), C.at(a, a.x, a.y - up), C.at(a, a.x, a.y)], ms, "ease-in-out");
const fadeOut = (C, a, ms = 300) => { a.gone = true; const tr = a.el.style.transform; return C.move(a.el, [{ transform: tr, opacity: +a.el.style.opacity || 1 }, { transform: tr, opacity: 0 }], ms); };
const fadeIn = (C, a, ms = 200) => { a.gone = false; const tr = a.el.style.transform; return C.move(a.el, [{ transform: tr, opacity: 0 }, { transform: tr, opacity: 1 }], ms); };

// Where the mace's foot is from a young man's feet (px, forward and up): in
// his raised hand, in his lowered hand, stuck in his belt behind him.
const GRIP = { up: [7, -30], down: [5, -15], belt: [-9, -6] };
// Pinned on him (data-look="mace"): it goes wherever he goes.
function wearMace(S, el, how) {
  const w = el.querySelector('[data-look="mace"]') || wearFrame(el, S.mace, 0, 0, "mace");
  w.dataset.grip = how;
  w.style.left = `${S.june.w / 2 + GRIP[how][0] - S.mace.w / 2}px`;
  w.style.top = `${S.june.h + GRIP[how][1] - S.mace.h}px`;
}
// The mace as an actor of its own, taken from where it is pinned on him in
// the same moment (nothing to be seen changes).
function takeMace(C, S, a) {
  const w = a.el.querySelector('[data-look="mace"]'), [dx, dy] = GRIP[w ? w.dataset.grip : "up"];
  const mc = C.actor(S.mace, "mace");
  C.place(mc, a.x + a.d * dx, a.y + dy, 1);
  mc.el.fr.style.transformOrigin = "50% 50%";
  if (w) w.remove();
  return mc;
}
function moveMace(C, mc, a, how, ms = 160) {
  const x0 = mc.x, y0 = mc.y;
  mc.x = a.x + a.d * GRIP[how][0];
  mc.y = a.y + GRIP[how][1];
  return C.move(mc.el, [C.at(mc, x0, y0), C.at(mc, mc.x, mc.y)], ms);
}

// The mace thrown straight up and caught (T: throwPlan). It turns in the air
// (an inner layer, so the core declares its reach); its rise is kept under
// the weather strip, and capped by the room above the card. It is in his hand
// before, between and after: pinned on him, he keeps it and takes it with him.
// o.mc: the mace already out; o.keep: left out, raised (to be handed on).
async function throwMace(run, C, S, ctx, a, T, o = {}) {
  if (!T.throws.length) return true;
  const mc = o.mc || takeMace(C, S, a);
  const warm = ctx.band === "warm" || ctx.band === "hot";
  for (const [i, t] of T.throws.entries()) {
    const last = i === T.throws.length - 1;
    C.pose(a, FR.throw);
    if (!(await moveMace(C, mc, a, "up"))) return false;
    const hx = mc.x, hy = mc.y;
    const h = Math.max(8, Math.min(o.low ? 30 : t.h, hy - mc.h - (Math.max(0, KEEP.y) + 6)));
    const up = 300 + h * 6, down = 240 + h * 5, dx = T.dx;
    run.fx(mc.el.fr, [{ transform: "rotate(0deg)" }, { transform: `rotate(${t.turns * 360 * a.d}deg)` }], { duration: up + down, easing: "linear" });
    // at the top he raises his hands (and in wind slides a step downwind under it, keeping the pose)
    const top = () => {
      C.pose(a, T.both || o.both ? FR.high : FR.throw);
      if (dx) { const x0 = a.x; a.x += dx; C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 280, "ease-out"); }
      return true;
    };
    if (t.drop) {
      // it slips past his hands and lands by his boots: he picks it up and bows
      if (!(await C.lob(mc, hx + dx + (Math.sign(dx) || a.d) * 6, a.y, h, { up, down: down + 120, at: hx + dx / 2, top }))) return false;
      puff(run, hx + dx + a.d * 6, a.y, { n: 4, spread: 12, colour: ctx.family === "snow" ? "#ffffff" : "#c9b08a" });
      if (!(await C.hold([[a, FR.low]], 400))) return false;
      if (!(await moveMace(C, mc, a, "down", 300))) return false;
      if (!(await C.hold([[a, FR.bow]], 600))) return false;
    } else {
      if (!(await C.lob(mc, hx + dx, hy, h, { up, down, at: hx + dx / 2, top }))) return false;
      run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.9)", offset: 0.4 }, { transform: "scale(1,1)" }], { duration: 220, easing: "ease-out" });
      if (!(await C.wait(260))) return false;
    }
    if (last && o.keep) return true;
    if (last && warm && !t.drop && !(await C.hold([[a, FR.throw]], 500))) return false; // the hat pushed back
    C.pose(a, FR.stand);
    if (!(await moveMace(C, mc, a, "down"))) return false;
    if (!last && !(await C.wait(380))) return false;
  }
  wearMace(S, a.el, "down");
  mc.el.remove();
  return C.wait(380);
}

// ---- Friday: the blanket toss
// The toss's blank spot above its card (blankFirst): the three and the
// blanket, the one in the air rising up to 90 px over it.
const TOSS_SPOT = { w: 160, up: 90 };
// Where the rolled blanket is pinned on its carrier (the roll at his hands,
// his face free).
const ROLL = { x: -12, y: 14 };
async function toss(run, st, S, ctx, side) {
  const P = tossPlan(ctx), look = LOOKS.of(ctx), T = throwPlan(ctx);
  const cards = DECOR.forPass(run.owner).filter((c) => c.width >= 200 && c.top < innerHeight * 0.85 && c.el !== ownCard(run));
  const roomy = cards.filter((c) => c.room >= 110), pool = roomy.length ? roomy : cards;
  const c = DECOR.forPass(run.owner).length >= 2 ? blankFirst(pool.slice().sort((a, b) => b.width - a.width), TOSS_SPOT)[0] || null : null;
  const lantern = P.lanterns ? 1 : 0;
  // some Fridays the mace goes up after the toss: then he brings it along
  const coda = P.coda && (FORCE.coda != null ? FORCE.coda : Math.random() < 0.5);
  const list = [
    { key: "left", sp: S.june, name: "june", x: -40, d: 1, walk: true, delay: 0, stand: FR.low, dress: juneDress(run, S, look, { carry: true, lantern: lantern && -1 }) },
    { key: "right", sp: S.june, name: "june", x: 40, d: -1, walk: true, delay: 1400, stand: FR.low, dress: juneDress(run, S, look, { lantern, mace: coda && "belt" }) },
    { key: "mid", sp: S.june, name: "june", x: 0, d: side, walk: true, delay: 700, dress: juneDress(run, S, look) },
  ];
  // the farther holder first, the man to be tossed to the middle, then the
  // nearer holder: nobody has to get past anybody standing
  if (side > 0) { list[0].delay = 1400; list[1].delay = 0; }
  return scene(run, ctx, c, side, list, async (C, A, g) => {
    const L = A.left, R = A.right, M = A.mid, bl = C.actor(S.blanket, "blanket"), air = C.actor(S.juneAir, "june-air");
    bl.el.style.opacity = air.el.style.opacity = "0";
    const roll = L.el.querySelector('[data-look="blanket"]');
    const bx = (L.x + R.x) / 2, low = g.y - 6, high = g.y - 24; // the blanket's foot with the hands low, raised
    const slide = (a, x, y, ms, easing = "ease-in-out") => {
      const from = C.at(a, a.x, a.y);
      a.x = x;
      a.y = y;
      return C.move(a.el, [from, C.at(a, x, y)], ms, easing);
    };
    const toFront = (a) => a.el.parentNode.appendChild(a.el);
    // the roll leaves his hands, goes to the middle and is opened out
    C.place(bl, L.x, g.y - 14, L.d);
    C.pose(bl, 2);
    bl.el.style.opacity = "1";
    if (roll) roll.style.opacity = "0";
    if (!(await slide(bl, bx, low, 450))) return false;
    C.pose(bl, 0);
    if (!(await C.wait(250))) return false;
    // he hops up into it
    if (!(await C.jump(M, bx, low - 6, 18, FR.jump, 520))) return false;
    M.el.style.opacity = "0";
    C.place(air, bx, low - 2, side);
    C.pose(air, 0);
    air.el.style.opacity = "1";
    const room = Math.max(8, high - 2 - air.h - (Math.max(0, KEEP.y) + 6));
    for (let i = 0; i < P.heights.length; i++) {
      const h = Math.min(room, P.heights[i]), y0 = high - 2;
      C.pose(bl, 1);
      C.pose(L, FR.high);
      C.pose(R, FR.high);
      C.pose(air, 1);
      if (ctx.family === "snow") puff(run, bx, low - 4, { n: 6, spread: 40 });
      // up with their arms, and off from there
      if (!(await Promise.all([slide(bl, bx, high, 120), slide(air, bx, y0, 120)])).every(Boolean)) return false;
      if (!(await slide(air, bx, y0 - h, 260 + h * 6, "ease-out"))) return false;
      for (let k = 0; k < P.claps[i]; k++) {
        C.pose(air, 2);
        puff(run, air.x, y0 - h - air.h + 4, { n: 3, spread: 10, colour: "#ffffff", ms: 300 });
        if (!(await C.wait(130))) return false;
        C.pose(air, 1);
        if (!(await C.wait(90))) return false;
      }
      C.pose(air, 0);
      if (!(await slide(air, bx, y0, 220 + h * 5, "ease-in"))) return false;
      C.pose(bl, 0);
      C.pose(L, FR.low);
      C.pose(R, FR.low);
      if (!(await Promise.all([slide(bl, bx, low, 120), slide(air, bx, low - 2, 120)])).every(Boolean)) return false;
      run.fx(bl.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,1.5)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 320, easing: "ease-out" });
      if (ctx.family === "rain" || ctx.family === "storm") puff(run, bx, low, { n: 6, spread: 34, colour: "#a8d4ff" });
      if (P.stamp && !(await Promise.all([bob(C, L), bob(C, R)])).every(Boolean)) return false;
      if (!(await C.wait(420))) return false;
    }
    // he climbs out, in front of the blanket, and bows
    air.el.style.opacity = "0";
    C.place(M, bx, low - 2, -side);
    toFront(M);
    M.el.style.opacity = "1";
    if (!(await C.jump(M, bx, g.y, 26, FR.jump, 560))) return false;
    C.pose(M, FR.stand, -side);
    if (P.cover) {
      // a storm: the blanket over all three heads, and they run off
      C.pose(M, FR.stand, side);
      C.pose(bl, 1);
      toFront(bl);
      C.pose(L, FR.high);
      C.pose(R, FR.high);
      C.pose(M, FR.high);
      if (!(await slide(bl, bx, g.y - 30, 300, "ease-out"))) return false;
      if (!(await C.wait(700))) return false;
      // the blanket goes off over their heads as they run (fading as it goes)
      bl.gone = true;
      C.move(bl.el, [{ ...C.at(bl, bx, g.y - 30), opacity: 1 }, { ...C.at(bl, bx + side * 90, g.y - 30), opacity: 0 }], 1400, "ease-in");
      return true;
    }
    if (!(await C.hold([[M, FR.bow]], 700))) return false;
    if (P.fan && !(await C.hold([[M, [FR.throw, FR.stand]]], 1600, 260))) return false;
    // the blanket rolled up and into the carrier's hands
    toFront(bl);
    C.pose(bl, 2, L.d);
    C.pose(M, FR.stand);
    if (!(await C.wait(400))) return false;
    if (!(await slide(bl, L.x, g.y - 14, 500))) return false;
    if (roll) roll.style.opacity = "1";
    bl.el.style.opacity = "0";
    bl.gone = true;
    C.pose(L, FR.stand);
    C.pose(R, FR.stand);
    if (coda) return throwMace(run, C, S, ctx, R, { ...T, throws: T.throws.slice(0, 1) });
    return C.wait(400);
  });
}

// ---- Saturday: the meadow made ready
// A young man sweeps his way along the card tops (dust, or snow, flies).
async function sweep(run, S, ctx, side) {
  const look = LOOKS.of(ctx);
  const p = cardPass(run, { sprite: S.june, name: "june", side, look, speed: 46, cycle: 600, dress: juneDress(run, S, look, { broom: true }) });
  const el = actorNamed(run, "june");
  let k = 0;
  if (el) follow(run, el, (pos) => { if (k++ % 2 || !shown(el)) return; puff(run, pos.x + pos.d * 12, pos.y - 2, { n: 3, spread: 14, colour: ctx.family === "snow" ? "#ffffff" : "#c9b08a", ms: 500 }); }, 480);
  return p;
}
// The cloth spread on the table (in rain it stays folded under the boards);
// at dusk, or by chance, the banner planted by the rocks: he walks there with
// it (from another card: he comes to the rocks' card for it).
async function clothScene(run, st, S, ctx, side, D) {
  const look = LOOKS.of(ctx), c = sceneCard(run, st.table, 120);
  const cx = centreOf(st.table, c);
  const plant = (D.plant || (D.plant == null && (FORCE.plant != null ? FORCE.plant : Math.random() < 0.5))) && !st.planted && DECOR.forPass(run.owner).length >= 2;
  let banner = null, spot = null;
  // where he stands to plant it: beside it, on the side away from the rocks
  const place = () => {
    st.planted = true;
    banner = rocksBanner(run, st, S);
    const b = firstBox(banner), r = firstBox(st.rocks);
    if (!b) return;
    const x = r && r.card.el === b.card.el && b.x > r.x ? b.x + b.w + 14 : b.x - 14;
    const at = Math.min(b.card.r - PAD, Math.max(b.card.l + PAD, x));
    spot = { card: b.card, x: at, d: Math.sign(b.x + b.w / 2 - at) || 1 };
  };
  const set = async (C, j) => {
    C.pose(j, FR.low, spot.d);
    if (!(await C.wait(350))) return false;
    showBanner(banner);
    if (!(await C.wait(600))) return false;
    C.pose(j, FR.stand, spot.d);
    return C.wait(900);
  };
  let later = false;
  const ok = await scene(run, ctx, c, side, [{ key: "j", sp: S.june, name: "june", x: -side * 30, d: side, walk: true, dress: juneDress(run, S, look) }], async (C, A) => {
    const j = A.j;
    if (!(await C.hold([[j, FR.low]], 600))) return false;
    if (D.cloth && st.table && !st.table.dead && st.table.data.stage === 0) {
      C.pose(j, FR.high);
      st.table.data.stage = 1;
      DECOR.redraw(st.table);
      const b = firstBox(st.table);
      if (b) b.el.animate([{ transform: "scaleX(.6)", opacity: 0.6 }, { transform: "none", opacity: 1 }], { duration: 500, easing: "ease-out" });
      if (!(await C.wait(700))) return false;
    } else if (!(await C.hold([[j, FR.low]], 900))) return false;
    if (!plant) return true;
    place();
    if (!spot || !c || spot.card.el !== c.el) { later = true; return true; }
    if (!(await C.walk(j, null, spot.x))) return false;
    return set(C, j);
  }, { cx: cx != null ? cx : undefined });
  if (later && spot && (await run.settle(1500))) {
    await scene(run, ctx, spot.card, side, [{ key: "j", sp: S.june, name: "june", x: 0, d: spot.d, walk: true, dress: juneDress(run, S, look) }], (C, A) => set(C, A.j), { cx: spot.x });
  }
  showBanner(banner); // cut short: it stands there all the same
  return ok;
}
// He reaches to the bridle and ties the red tassel on: there from then on.
async function tieTassel(C, S, j, h) {
  C.pose(j, FR.low);
  if (!(await C.wait(350))) return false;
  C.wear(h, S.tassel, "tassel").animate([{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
  if (!(await C.wait(500))) return false;
  C.pose(j, FR.stand);
  return true;
}
// A horse stands on a card; he walks up, brushes it (dust flies), ties the red
// tassel and it nods. At night it dozes and he leaves it be.
function groomScene(run, st, S, ctx, side) {
  const look = LOOKS.of(ctx), coat = coatOf(), avoid = [cardOf(st.table)].filter(Boolean);
  const c = sceneCard(run, null, 160, { avoid });
  const night = ctx.phase === "night", f0 = idleFrame(ctx, night ? IDLE.doze : IDLE.stand);
  return scene(run, ctx, c, side, [
    { key: "h", sp: S[`${night ? "idle" : "bare"}_${coat}`], name: "horse", x: side * 20, d: -side, stand: f0, idle: true, dress: horseDress(run, ctx, [20, 8]) },
    { key: "j", sp: S.june, name: "june", x: -side * 10, d: side, walk: true, delay: 300, dress: juneDress(run, S, look) },
  ], async (C, A) => {
    const h = A.h, j = A.j;
    if (night) return C.hold([[j, FR.stand]], 1400);
    if (f0 !== IDLE.rug) for (let k = 0; k < 3; k++) {
      C.pose(j, FR.low);
      puff(run, h.x - side * 4, h.y - 18, { n: 3, spread: 12, colour: "#c9b08a", ms: 500 });
      if (!(await C.wait(380))) return false;
      C.pose(j, FR.stand);
      if (!(await C.wait(260))) return false;
    }
    if (!(await tieTassel(C, S, j, h))) return false;
    if (!(await C.hold([[h, f0 === IDLE.rug ? IDLE.rug : [IDLE.graze, IDLE.stand]]], 900, 300))) return false;
    if (ctx.band === "hot") return C.hold([[h, IDLE.graze]], 800);
    return C.wait(400);
  });
}
async function meadow(run, st, S, ctx, side, D) {
  if (await run.settle(1500)) await sweep(run, S, ctx, side);
  const groomFirst = ctx.phase === "dawn" || Math.random() < 0.5;
  const beats = groomFirst ? [groomScene, clothScene] : [clothScene, groomScene];
  for (const [i, f] of beats.entries()) {
    if (!(await run.settle(1500))) return;
    await f(run, st, S, ctx, i % 2 ? side : -side, D);
  }
}

// ---- the day: the ride
// A rider's dress: the cloak in bad weather (not the Tineri), the Tineri's
// ribbons, snow on the cap and the horse's back, the leader's sash and mace,
// the piper's pipe; a glow at night and in fog (the leader's always); breath
// in the cold.
function riderDress(run, S, ctx, look, group, role, el) {
  if (cloaked(group, ctx)) run.wear(el, S.cloak, null, null, "cloak");
  if (group === "tineri") run.wear(el, S[`ribbons${ribbonsOf(ctx)}`], null, null, "ribbons");
  if (ctx.family === "snow") run.wear(el, S[`snow_${group}`], null, null, "snow");
  if (role === "leader") run.wear(el, S.leader, null, null, "leader");
  if (role === "piper") run.wear(el, S.pipe, null, null, "pipe");
  LOOKS.dress(run, el, look, { glow: role === "leader" || ctx.phase === "night" ? 80 : 0, brow: [2, 8] });
  const mouths = ctx.band === "freezing" ? [[20, 20], [3, 10]] : ctx.band === "cold" ? [[20, 20]] : null;
  if (mouths) follow(run, el, breather(run, mouths, { every: 1300 }), 150);
}
// One group rides the card tops in order: the leader (the red sash, the mace
// upright), the banner bearer, a rider, on wide screens the piper (a note
// every other leg). Coats by chance; the cloak in bad weather (not the
// Tineri); snow on caps and backs; breath in the cold; a skid on ice; a
// splash in the rain. Exceptional weather: they lead their horses on foot.
// o: side, n, start (a card element to start on), longNotes.
async function ride(run, S, ctx, group, o) {
  const look = LOOKS.of(ctx), afoot = ctx.family === "exceptional", k = look.hurry && !afoot ? LOOKS.HURRY : 1;
  const speed = (afoot ? 46 : ctx.band === "hot" ? 80 : 95) * k, cycle = (afoot ? 560 : 400) / k;
  const cards = DECOR.forPass(run.owner).filter((c) => c.room >= 64);
  const legs0 = cards.length >= 2 ? route(cards, 30, innerWidth, innerHeight, o.side, Math.random, o.start ? (c) => c.el === o.start : null) : null;
  const legs = legs0 && legs0.slice(0, 3);
  const bf = bannerFrame(ctx), wet = windOf(ctx) === 0 || ctx.family === "storm";
  const roles = ["leader", "banner", "plain", "piper"].slice(0, o.n);
  // who passes: a rider per role, or on foot a young man and his horse
  const M = [];
  roles.forEach((role, i) => {
    const coat = coatOf();
    if (afoot) {
      M.push({ role, kind: "june", sp: S.june, name: "june", gap: i ? 64 : 0 });
      M.push({ role: "led", kind: "horse", sp: S[`horse_${coat}`], name: "horse", gap: 38 });
    } else M.push({ role, kind: "rider", sp: S[`m_${group}_${coat}`], name: "rider", gap: i ? 58 : 0 });
  });
  let lag = 0;
  for (const m of M) { lag += (m.gap / speed) * 1000; m.lag = lag; }
  const piper = M.find((m) => m.role === "piper"); // no piper riding (narrow screens): only the call before they come
  const notesFrom = (x, y, n) => { y = Math.min(KEEP.floor - 4, Math.max(KEEP.y + 40, y)); for (let i = 0; i < n; i++) rise(run, run.stage, S.note, x + (Math.random() - 0.5) * 14, y, { delay: i * 450, up: 26, ms: 1700 }); };
  let done = false;
  const ok = await castPass(run, { side: o.side, legs, speed, cycle, halt: (C) => C.actors.forEach((a) => C.pose(a, FR.jump)) }, async (C) => {
    for (const m of M) {
      m.a = C.actor(m.sp, m.name, {
        n: 4, cycle: m.kind === "horse" ? cycle * 1.4 : cycle,
        dress: (el) => {
          el.style.opacity = "0";
          if (m.kind === "rider") riderDress(run, S, ctx, look, group, m.role, el);
          else if (m.kind === "june") LOOKS.dress(run, el, look, { strips: { snow: S.juneSnow }, glow: 70, mouth: [5, 10] });
          if (m.role === "banner") {
            const sp = S[`banner_${group}`], b = wearFrame(el, sp, m.kind === "june" ? 4 : 8, m.kind === "june" ? -16 : -18, "banner", Array.isArray(bf) ? 0 : afoot ? 4 : bf);
            if (Array.isArray(bf) && !afoot) run.loop(b.querySelector("img"), sp.w, 520, 2);
          }
        },
      });
    }
    // the pipe calls before they come (in fog well before)
    if (!legs) notesFrom(o.side > 0 ? 40 : innerWidth - 40, innerHeight - 60, 2);
    else {
      notesFrom(o.side > 0 ? legs[0].c.l + 20 : legs[0].c.r - 20, legs[0].y - 40, 3);
      if (ctx.family === "fog" && !(await C.wait(1500))) return;
    }
    const long = legs ? legs.map((L, i) => (Math.abs(L.x1 - L.x0) >= 110 ? i : -1)).filter((i) => i >= 0) : [];
    done = await groupPass(C, legs, M, {
      side: o.side, lag: (i, m) => m.lag, maxMs: 16000, edge: Math.ceil(Math.max(...M.map((m) => m.sp.w)) / 2),
      land: (m) => { if (wet) puff(run, m.a.x, m.a.y, { n: 4, spread: 18, colour: "#a8d4ff" }); },
      legStart: (m, g) => { if (legs && piper && m === piper && (g % 2 === 0 || o.longNotes)) notesFrom(m.a.x + m.a.d * 14, m.a.y - m.a.h + 10, o.longNotes ? 4 : 2); },
      // a skid on ice (the riders)
      slip: look.slip && long.length && { leg: long[0], frame: FR.slip, who: (m) => m.kind === "rider", by: 26, ms: 560, rest: 0, wobble: false },
    });
  });
  return ok && (done || !legs);
}

// ---- the day: the closing beats (on the rocks' or the table's card)
// saddle: a horse stands; a young man leads another one in by the bridle,
// ties its tassel, both nod, he leaves on foot.
function saddleBeat(run, st, S, ctx, side) {
  const look = LOOKS.of(ctx), c1 = coatOf(), c2 = coatOf(), c = sceneCard(run, st.rocks, 220, { st });
  return scene(run, ctx, c, side, [
    { key: "h", sp: S[`bare_${c1}`], name: "horse", x: side * 60, d: -side, stand: idleFrame(ctx, IDLE.stand), idle: true, dress: horseDress(run, ctx, [20, 8]) },
    { key: "j", sp: S.june, name: "june", x: side * 30, d: side, walk: true, dress: juneDress(run, S, look) },
    { key: "l", sp: S[`horse_${c2}`], name: "horse", x: -side * 30, d: side, walk: true, delay: 520, cycle: 640, stand: 0, dress: horseDress(run, ctx, [20, 20]) },
  ], async (C, A) => {
    if (!(await tieTassel(C, S, A.j, A.h))) return false;
    C.pose(A.j, FR.stand, -side);
    if (!(await C.hold([[A.l, [1, 0]], [A.h, [IDLE.graze, A.h.m.stand]]], 900, 300))) return false;
    return C.wait(300);
  });
}
// hora: the open line on the rocks' card steps to the left in time, bows;
// then a young man throws the mace.
function horaBeat(run, st, S, ctx, side) {
  const look = LOOKS.of(ctx), gap = 24, c = sceneCard(run, st.rocks, (innerWidth >= 700 ? 4 : 3) * gap + 120, { room: 90, st });
  // four dancers on wide screens, three on others, fewer when that is what fits beside the rocks
  const fit = (k) => besideRocks(st, c, ((k - 1) / 2) * gap + S.dancer.w / 2, ((k - 1) / 2) * gap + 40 + S.june.w / 2, true);
  let n = innerWidth >= 700 ? 4 : 3;
  while (n > 2 && fit(n) === null) n--;
  const list = Array.from({ length: n }, (_, i) => ({ key: `d${i}`, sp: S.dancer, name: "dancer", x: (i - (n - 1) / 2) * gap, d: 1, delay: i * 120, dress: (el) => LOOKS.dress(run, el, look, { glow: 60 }) }));
  list.push({ key: "j", sp: S.june, name: "june", x: ((n - 1) / 2) * gap + 40, d: -1, delay: 400, dress: juneDress(run, S, look, { mace: "down" }) });
  return scene(run, ctx, c, side, list, async (C, A) => {
    const D = list.slice(0, n).map((m) => A[m.key]), steps = ctx.band === "hot" ? 4 : ctx.band === "warm" ? 9 : 10;
    for (let k = 0; k < steps; k++) {
      D.forEach((a) => C.pose(a, k % 2));
      const moves = D.map((a) => { const x0 = a.x; a.x -= 2; return C.move(a.el, [C.at(a, x0, a.y), C.at(a, a.x, a.y)], 200, "ease-out"); });
      if (!(await Promise.all(moves)).every(Boolean) || !(await C.wait(280))) return false;
    }
    if (!(await C.hold(D.map((a) => [a, 2]), 800))) return false;
    D.forEach((a) => C.pose(a, 0));
    return throwMace(run, C, S, ctx, A.j, throwPlan(ctx));
  }, { cx: besideRocks(st, c, ((n - 1) / 2) * gap + S.dancer.w / 2, ((n - 1) / 2) * gap + 40 + S.june.w / 2) });
}
// A scene's centre beside the rocks, not on them: `left` px of it reaching
// left of the centre start 12 px right of the rocks, if its `right` px still
// fit on the card; else the card's centre (strict: null). Undefined: the
// rocks are on another card.
function besideRocks(st, c, left, right, strict) {
  const b = firstBox(st.rocks);
  if (!c || !b || b.card.el !== c.el) return undefined;
  const cx = b.x + b.w + 12 + left;
  return cx + right <= c.r - PAD ? cx : strict ? null : (c.l + c.r) / 2;
}
// feast: two young men at the table's ends; one throws, passes the mace over,
// the other throws lower and catches it with both hands; a horse grazes.
function feastBeat(run, st, S, ctx, side) {
  const look = LOOKS.of(ctx), c = sceneCard(run, st.table, 200, { room: 90, st }), cx = centreOf(st.table, c), coat = coatOf();
  const list = [
    { key: "a", sp: S.june, name: "june", x: -44, d: 1, delay: 0, dress: juneDress(run, S, look, { mace: "down" }) },
    { key: "b", sp: S.june, name: "june", x: 44, d: -1, delay: 200, dress: juneDress(run, S, look) },
  ];
  if (c && c.width >= 320 && horseClear(st, c, cx, -side * 110)) list.push({ key: "h", sp: S[`idle_${coat}`], name: "horse", x: -side * 110, d: side, stand: idleFrame(ctx, IDLE.graze), idle: true, delay: 300, dress: horseDress(run, ctx, [20, 8]) });
  return scene(run, ctx, c, side, list, async (C, A) => {
    const T = throwPlan(ctx);
    if (!T.throws.length) return true;
    const mc = takeMace(C, S, A.a);
    if (!(await throwMace(run, C, S, ctx, A.a, { ...T, throws: T.throws.slice(0, 1) }, { mc, keep: true }))) return false;
    // handed over the table: an arc from his raised hand to the other's
    C.pose(A.a, FR.throw);
    C.pose(A.b, FR.throw);
    if (!(await moveMace(C, mc, A.a, "up"))) return false;
    const from = { x: mc.x, y: mc.y }, to = { x: A.b.x + A.b.d * GRIP.up[0], y: A.b.y + GRIP.up[1] };
    const arc = arcFrames(from, to, 14, (x, y) => C.at(mc, x, y), 6);
    mc.x = to.x;
    mc.y = to.y;
    const sent = C.move(mc.el, arc, 700, "ease-in-out");
    if (!(await C.wait(300))) return false;
    C.pose(A.a, FR.stand);
    if (!(await sent)) return false;
    return throwMace(run, C, S, ctx, A.b, { ...T, throws: [{ h: 30, turns: 1.5, drop: false }] }, { mc, low: true, both: true });
  }, { cx: cx != null ? cx : undefined });
}
// Does a horse at dx from the scene's centre (as scene() clamps it) stay 40 px
// clear of the two men (±44) and of the rocks?
function horseClear(st, c, cx, dx) {
  const lo = c.l + PAD, hi = c.r - PAD, at = (x) => Math.min(hi, Math.max(lo, x));
  const mid = Math.min(hi - 20, Math.max(lo + 20, cx != null ? cx : (c.l + c.r) / 2)), h = at(mid + dx);
  if ([-44, 44].some((x) => Math.abs(h - at(mid + x)) < 40)) return false;
  const r = firstBox(st.rocks);
  return !(r && r.card.el === c.el && h > r.x - 40 && h < r.x + r.w + 40);
}
// rest: two horses doze beside the rocks (graze by day); one young man makes a
// single low throw, tips his hat and stands still.
function restBeat(run, st, S, ctx, side) {
  const look = LOOKS.of(ctx), c = sceneCard(run, st.rocks, 220, { st }), f = idleFrame(ctx, ctx.phase === "night" ? IDLE.doze : IDLE.graze);
  return scene(run, ctx, c, side, [
    { key: "h1", sp: S[`idle_${coatOf()}`], name: "horse", x: -30, d: 1, stand: f, idle: true, dress: horseDress(run, ctx, [20, 8]) },
    { key: "h2", sp: S[`idle_${coatOf()}`], name: "horse", x: 30, d: -1, stand: f, idle: true, delay: 250, dress: horseDress(run, ctx, [20, 8]) },
    { key: "j", sp: S.june, name: "june", x: side * 80, d: -side, walk: true, dress: juneDress(run, S, look, { mace: "down" }) },
  ], async (C, A) => {
    const T = throwPlan(ctx);
    if (!(await throwMace(run, C, S, ctx, A.j, { ...T, throws: T.throws.slice(0, 1) }, { low: true }))) return false;
    if (T.throws.length) wearMace(S, A.j.el, "up"); // the hat tipped, the mace still in that hand
    if (!(await C.hold([[A.j, FR.throw]], 900))) return false;
    if (T.throws.length) wearMace(S, A.j.el, "down");
    return C.hold([[A.j, FR.stand]], 1600);
  }, { cx: besideRocks(st, c, 30 + S.idle_bay.w / 2, Math.max(30 + S.idle_bay.w / 2, 80 + S.june.w / 2)) });
}
// The shelter's horse: at 84 px from the table's middle, on the scene's side
// or the other, where (as scene() clamps it) it stays 40 px clear of both men
// (±men) and its half width clear of the rocks; null: no room for it.
function shelterHorse(st, c, cx, side, men, rocks) { // rocks: how wide they are drawn
  const lo = c.l + PAD, hi = c.r - PAD, at = (x) => Math.min(hi, Math.max(lo, x));
  const mid = Math.min(hi - 20, Math.max(lo + 20, cx != null ? cx : (c.l + c.r) / 2)), r = firstBox(st.rocks);
  return [side * 84, -side * 84].find((dx) => {
    const h = at(mid + dx);
    return [-men, men].every((x) => Math.abs(h - at(mid + x)) >= 40) && !(r && r.card.el === c.el && h > r.x - 24 && h < r.x + rocks + 24);
  }) ?? null;
}
// shelter (storm, exceptional weather): two young men stand by the covered
// table, a horse under its blanket; nothing is held up.
function shelterBeat(run, st, S, ctx, side) {
  const look = LOOKS.of(ctx), c = sceneCard(run, st.table, 180, { st }), cx = centreOf(st.table, c);
  const list = [
    { key: "a", sp: S.june, name: "june", x: -(S.table.w / 2 + 8), d: 1, dress: juneDress(run, S, look) }, // at the table's ends, under the canvas
    { key: "b", sp: S.june, name: "june", x: S.table.w / 2 + 8, d: -1, delay: 200, dress: juneDress(run, S, look) },
  ];
  const dx = !c ? side * 84 : c.width >= 300 ? shelterHorse(st, c, cx, side, S.table.w / 2 + 8, decorPlan(ctx).bucket ? S.rocks.w + 4 + S.bucket.w : S.rocks.w) : null;
  if (dx != null) list.push({ key: "h", sp: S[`idle_${coatOf()}`], name: "horse", x: dx, d: -Math.sign(dx), stand: IDLE.rug, idle: true, delay: 300 });
  return scene(run, ctx, c, side, list, (C, A) => C.hold([[A.a, FR.stand], [A.b, FR.stand]], 4200), { cx: cx != null ? cx : undefined });
}
// dawn, before the ride: the group gathers under the church tower, the
// leader first, the banner beside him; the horses stand and nod a while,
// then they ride on (the ride then comes down past the gate).
function gatherBeat(run, st, S, ctx, side, group, n) {
  const look = LOOKS.of(ctx), c = sceneCard(run, st.church, 200, { st });
  const b = firstBox(st.church), tower = b && c && b.card.el === c.el ? b.x + (4 + 1) * 2 : undefined;
  const roles = ["leader", "banner", "plain", "piper"].slice(0, n), spots = [34, -34, 84, -84];
  const list = roles.map((role, i) => ({
    key: role, sp: S[`m_${group}_${coatOf()}`], name: "rider", x: spots[i], d: side, walk: true, delay: i * 650, stand: 0, speed: 80, cycle: 420,
    dress: (el) => {
      riderDress(run, S, ctx, look, group, role, el);
      if (role === "banner") {
        const bs = S[`banner_${group}`], f = bannerFrame(ctx), w = wearFrame(el, bs, 8, -18, "banner", Array.isArray(f) ? 0 : f);
        if (Array.isArray(f)) run.loop(w.querySelector("img"), bs.w, 520, 2);
      }
    },
  }));
  return scene(run, ctx, c, side, list, async (C, A) => {
    // they stand together under the tower; the horses nod
    const all = roles.map((r) => A[r]);
    if (!(await C.hold(all.map((a, i) => [a, i % 2 ? [1, 0] : [0, 1]]), 2600, 520))) return false;
    all.forEach((a) => C.pose(a, 0));
    return C.wait(300);
  }, { cx: tower != null ? tower : undefined });
}
const BEAT_FN = { saddle: saddleBeat, hora: horaBeat, feast: feastBeat, rest: restBeat, shelter: shelterBeat };

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  const st = run.jb || (run.jb = { step: 0 });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const D = decorate(run, st, S, ctx);
  if (ctx.part === "lead" && ctx.dayIndex === 0) {
    if (await run.settle(1500)) await toss(run, st, S, ctx, side);
  } else if (ctx.part === "lead") await meadow(run, st, S, ctx, side, D);
  else {
    if (!(await run.settle(1500))) return;
    const group = FORCE.group || groupOf(), beat = FORCE.beat || beatFor(ctx);
    const second = beat === "second" ? laterGroup(group) : null, n = riderCount(innerWidth);
    const start = D.gate ? cardOf(st.gate) : null;
    // dawn: first the group gathers under the church tower (on foot in
    // exceptional weather they go straight to the ride)
    const gather = D.church && st.church && !st.church.dead && !!firstBox(st.church) && ctx.family !== "exceptional";
    if (gather) {
      await gatherBeat(run, st, S, ctx, side, group, n);
      if (!(await run.settle(1500))) return;
    }
    if (!(await ride(run, S, ctx, group, { side, n, start, longNotes: beat === "second" && !second }))) return;
    if (gather) { /* the gathering was this dawn's closing beat */ } else if (beat === "second") {
      if (second && (await run.settle(1500))) await ride(run, S, ctx, second, { side: -side, n, start });
    } else if (await run.settle(1500)) await BEAT_FN[beat](run, st, S, ctx, -side);
  }
  await run.sleep(1200);
}

defineSeason({
  id: "junii-brasovului-ro",
  name: "Junii Brașovului",
  since: "0.2.2",
  version: 2,
  cultures: ["romania"],
  date: DATE.orthodoxEaster(7), // Duminica Tomii, the first Sunday after Orthodox Easter
  region: "Transilvania", // the region's Romanian name, as the other shows name theirs
  // Friday's blanket toss and Saturday's cleaning of the meadow are the
  // lead-up; the feast ends the same evening, so there is no afterglow.
  parts: { lead: { days: 2 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" },
    caps: true,
    actor: { name: "the riders", select: '[data-sf-actor="rider"]' },
    decor: { name: "the rocks", id: "rocks", min: 1 },
  },
  internals: {
    JB_PAL, ART, sprites, GROUPS, GROUP, COAT_IDS, RIDER, HEADS, JUNE, JUNE_AIR, DANCER, BLANKET, MACE, ROCKS, TABLE, GATE, CHURCH, BANNER_T, FR, IDLE, FORCE,
    groupOf, coatOf, laterGroup, cloaked, ribbonsOf, bannerFrame, beatFor, tossPlan, throwPlan, decorPlan, riderCount, BEATS, FAVOURED, EARLY, horseClear,
  },
});
} // end of the show's own code
}

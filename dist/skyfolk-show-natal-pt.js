// Skyfolk 0.3.0, show file "natal-pt": built from src/seasons/natal-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "natal-pt";
export const helpers = ["sleigh","tree"];
export default function (K) {
"use strict";
const { $, DATE, LOOKS, PAL, blank, breath, breather, bringerPass, bringerStops, defineSeason, dots, evening, follow, giftArt, giftsUnder, grid, lazyArt, onActor, out, pen, puff, px, shadesAt, shadesOn, shown, smallHours, snowTop, stamp, sweat, treeOn, wrapsOn } = K;
{ // the show's own code
// natal-pt: Natal, Christmas in Portugal, 24–25 Dec (lead-up 22–23 Dec: saucers of green wheat and oranges set on a stepped stand at the foot of the tree, then the fried sweets made at the stove and dusted with sugar and cinnamon; the 24th by day the bolo-rei and the sweets carried to the table, from dusk the consoada: the dish of salt cod, potatoes, cabbage and eggs set in the middle, the olive-oil cruet beside it; the 25th the presents found under the tree, the leftovers fried as roupa-velha, the roast carried in; afterglow 26 Dec: the wrappings on the cards, the tree and the wheat still up)
//
// The cards are the rooms of one home: the fir in a card's corner (the tree
// family) with a stepped stand at its foot, the table on another card, the
// stove on a third. A grandmother, a mother, a father and a child walk
// between them (the sleigh family's walk with stops; nothing else of that
// family is used). Only what the show's research records (source ids of the
// research notes): the consoada of the 24th, salt cod boiled with potatoes,
// cabbage and eggs, set in the middle of the table with the olive-oil cruet
// (s51, s52); the fried sweets, slices of soaked bread and filhós, fried and
// dusted with sugar and cinnamon, and the ring-shaped bolo-rei (s51, s52),
// made ahead of the supper (s51); wheat sown in saucers to sprout, set with
// oranges on the steps of a stand at home (s51); on the 25th, a public
// holiday (s1), the leftovers fried up as roupa-velha and a roast of kid,
// lamb or turkey (s51, s52); the decorations kept up into January (s30).
// The stand holds the saucers and the oranges. The presents are simply there
// under the tree on the morning of the 25th. The tree has the family's
// coloured lights and its balls.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead, 22 Dec: the wheat (the grandmother sets a saucer of green wheat on
//     the steps, the child an orange); 23 Dec: the sweets (the mother fries
//     them at the stove, dusts them, carries a plate away). In the small
//     hours of both: the father walks quietly past the tree.
//   day, 24 Dec: the small hours quiet; by day the table (the grandmother
//     brings the bolo-rei, the child the plate of sweets); from dusk the
//     consoada (the mother brings the dish of cod, the father the cruet).
//   day, 25 Dec: in the small hours (still the night of the 24th) the quiet
//     walk; from dawn the presents under the tree, and the child takes
//     one; in the morning the roupa-velha at the stove; from the afternoon
//     the roast carried to the table.
//   after, 26 Dec: the wrappings on the cards; the grandmother brings the
//     last sweets back to the table, the child walks by with a present.
// Weather (LOOKS on every walker, weatherOf() for the rest): umbrellas in
// rain and storm, snow on heads and on the fir, a lantern glow at night and
// in fog, a hurry in storms, one slip on ice, breath in a frost, sunglasses and sweat in
// the heat; the cod and the roast carried under a lid in rain, storm and
// snow; the tree's lights glow at dusk, at night and in fog.

// ---- art
const NT_PAL = {
  ...PAL,
  W: "#fbf8ef", P: "#d9d4c6", O: "#f08a1c", G: "#7cc04a", D: "#2f7a3a", Y: "#e0a93e", T: "#8a5226",
  X: "#efe4c8", R: "#a5582a", Q: "#a8962a", Z: "#3b3a40", M: "#8c8a94", N: "#6e4426", J: "#a87a48",
}; // W cloth, P plate and its shade, O orange, G D wheat, Y fried gold, T cinnamon, X salt cod, R roast, Q olive oil, Z M iron, N wood, J the stand's pale wood
const WHO = {
  avo: { H: "#c9c9cf", C: "#2c2a30", A: "#4b4552", L: "#2c2a30", B: "#4a3020" }, // grey bun, black dress, a dark shawl
  mae: { H: "#3a2a20", C: "#3f5f9f", A: "#fbf8ef", L: "#2c2a30", B: "#4a3020" }, // blue dress, white apron
  pai: { H: "#2a2020", C: "#7a4a2a", A: "#e8dcb8", L: "#3a3a48", B: "#2a2020" }, // brown jacket, a pale shirt
  crianca: { H: "#5a3420", C: "#c8323a", A: "#c8323a", L: "#3a5a9a", B: "#4a3020" }, // red jumper
};
const ntPal = (who) => ({ ...NT_PAL, ...WHO[who] });

// A grown-up facing right, 12 × 19: H hair, s face, k the eye, C the dress
// or jacket, A the shawl, apron or shirt, L legs, B shoes. pose: legs [back,
// front] offsets at the feet, "tuck" (a jump) or "split" (a slip); arm
// "down", "swing", "give" (both hands forward, to set a thing down), "up", "out".
function grownUp(who, pose) {
  const g = grid(12, 19), [P, H, V] = pen(g), man = who === "pai";
  H(4, 8, 0, "H"); H(3, 9, 1, "H");
  for (let y = 2; y <= 5; y++) H(4, 8, y, "s");
  P(9, 3, "s"); P(7, 3, "k");
  if (who === "avo") { P(2, 1, "H"); H(1, 2, 2, "H"); P(3, 2, "H"); }
  else if (who === "mae") V(3, 2, 6, "H");
  else P(3, 2, "H");
  H(4, 7, 6, "C");
  for (let y = 7; y <= 11; y++) H(3, 8, y, "C");
  if (who === "avo") { H(3, 8, 7, "A"); H(3, 8, 8, "A"); H(4, 7, 6, "A"); }
  if (man) { P(6, 6, "A"); P(6, 7, "A"); P(6, 8, "A"); H(3, 8, 12, "C"); }
  else for (let y = 12; y <= 15; y++) H(2, 9, y, "C");
  if (who === "mae") for (let y = 8; y <= 14; y++) H(6, 8, y, "A");
  const top = man ? 13 : 16, legs = pose.legs;
  if (legs === "tuck") {
    for (let y = top; y <= 16; y++) { H(4, man ? 5 : 4, y, "L"); H(7, man ? 8 : 7, y, "L"); }
    H(3, 5, 17, "B"); H(7, 9, 17, "B");
  } else {
    const [a, b] = legs === "split" ? [-3, 3] : legs;
    for (let y = top; y <= 17; y++) {
      const t = (y - top) / Math.max(1, 17 - top), A = Math.round(a * t), Bx = Math.round(b * t);
      H(4 + A, (man ? 5 : 4) + A, y, "L"); H(7 + Bx, (man ? 8 : 7) + Bx, y, "L");
    }
    H(3 + a, 5 + a, 18, "B"); H(7 + b, 9 + b, 18, "B");
  }
  const arm = pose.arm;
  if (arm === "down") { V(9, 7, 10, "C"); P(9, 11, "s"); }
  else if (arm === "swing") { P(9, 7, "C"); P(9, 8, "C"); P(10, 9, "C"); P(10, 10, "s"); }
  else if (arm === "give") { P(9, 7, "C"); H(9, 10, 8, "C"); P(11, 8, "s"); }
  else if (arm === "up") { P(9, 6, "C"); P(10, 5, "C"); P(11, 4, "s"); }
  else { H(9, 10, 8, "C"); P(11, 8, "s"); H(1, 2, 8, "C"); P(0, 8, "s"); }
  return out(g);
}
// The child, 10 × 14, the same letters and poses.
function child(pose) {
  const g = grid(10, 14), [P, H, V] = pen(g);
  H(3, 7, 0, "H"); H(2, 8, 1, "H"); P(2, 2, "H");
  for (let y = 2; y <= 4; y++) H(3, 7, y, "s");
  P(8, 3, "s"); P(6, 3, "k");
  for (let y = 5; y <= 9; y++) H(2, 7, y, "C");
  const legs = pose.legs;
  if (legs === "tuck") { H(3, 4, 10, "L"); H(6, 7, 10, "L"); H(3, 4, 11, "L"); H(6, 7, 11, "L"); H(2, 4, 12, "B"); H(6, 8, 12, "B"); }
  else {
    const [a, b] = legs === "split" ? [-2, 2] : legs;
    for (let y = 10; y <= 12; y++) { const t = (y - 10) / 2, A = Math.round(a * t), Bx = Math.round(b * t); H(3 + A, 4 + A, y, "L"); H(6 + Bx, 7 + Bx, y, "L"); }
    H(2 + a, 4 + a, 13, "B"); H(6 + b, 8 + b, 13, "B");
  }
  const arm = pose.arm;
  if (arm === "down") { V(8, 6, 8, "C"); P(8, 9, "s"); }
  else if (arm === "swing") { P(8, 6, "C"); P(8, 7, "C"); P(9, 8, "s"); }
  else if (arm === "give") { P(8, 6, "C"); P(8, 7, "C"); P(9, 7, "s"); }
  else if (arm === "up") { P(8, 5, "C"); P(9, 4, "s"); }
  else { P(8, 7, "C"); P(9, 7, "s"); P(1, 7, "C"); P(0, 7, "s"); }
  return out(g);
}
// Frames: walk 0–3, jump 4, slip 5, stand 6, give 7.
const POSES = [
  { legs: [-1, 1], arm: "down" }, { legs: [0, 0], arm: "swing" }, { legs: [1, -1], arm: "down" }, { legs: [0, 0], arm: "swing" },
  { legs: "tuck", arm: "up" }, { legs: "split", arm: "out" }, { legs: [0, 0], arm: "down" }, { legs: [0, 0], arm: "give" },
];
const STAND = 6, GIVE = 7;
const FRAMES_OF = (who) => POSES.map((pose) => (who === "crianca" ? child(pose) : grownUp(who, pose)));

// Things carried, held in front of the body.
const PIRES = ["G.G.G", "GDGDG", ".GDG.", "PPPPP"]; // a saucer of green wheat
const LARANJA = [".D.", "OOO", "OOO", ".O."]; // an orange
const DOCES = ["..YT.TY.", ".YTYYTYY", "YYYYTYYY", "PPPPPPPP"]; // rabanadas and filhós, sugar and cinnamon
const BOLO = ["..r.e.y..", ".YeYYrYY.", "YYYYYYYYY", "PPPPPPPPP"]; // the bolo-rei, its candied fruit
const BACALHAU = ["..e.n.l...", ".eeXXnyll.", "eeXXXXXlle", "PPPPPPPPPP"]; // salt cod, an egg, potatoes, cabbage
const ASSADO = ["...RRRR...", "..RRlRRRR.", ".RRRRRRRRR", "PPPPPPPPPP"]; // the roast
const TAPADO = ["....ZZ....", "..MMMMMM..", ".MMMMMMMM.", "PPPPPPPPPP"]; // under a lid
const GALHETA = [".ZZ.", ".QQ.", "QQQQ", "QQQQ", "QQQQ"]; // the olive-oil cruet

// The table, 34 × 11: a white cloth with a red-stitched edge. Frames: 0 laid,
// 1 the bolo-rei on it, 2 the sweets too, 3 the dish of cod in the middle, 4
// the cruet beside it, 5 the cod cleared (bolo-rei and sweets), 6 the roast.
const MESA_BASE = [
  ...blank(34, 5), "W".repeat(34), "W" + "rW".repeat(16) + "W",
  ...Array.from({ length: 4 }, () => "..N" + ".".repeat(28) + "N.."),
];
const PLATES = [[13, 4, "P"], [14, 4, "P"], [15, 4, "P"], [18, 4, "P"], [19, 4, "P"], [20, 4, "P"]];
const MESA_AT = { bolo: [BOLO, 1, 1], doces: [DOCES, 26, 1], bacalhau: [BACALHAU, 12, 1], galheta: [GALHETA, 22, 0], assado: [ASSADO, 12, 1] };
const mesaOf = (list) => list.reduce((rows, k) => stamp(rows, MESA_AT[k][0], MESA_AT[k][1], MESA_AT[k][2]), dots(MESA_BASE, PLATES));
const MESA = [[], ["bolo"], ["bolo", "doces"], ["bolo", "doces", "bacalhau"], ["bolo", "doces", "bacalhau", "galheta"], ["bolo", "doces"], ["bolo", "doces", "assado"]].map(mesaOf);
const LAID = 0, BOLO_ON = 1, SWEETS_ON = 2, COD_ON = 3, CRUET_ON = 4, CLEARED = 5, ROAST_ON = 6;

// The stove, 20 × 14: an iron range, the fire showing in its firebox door,
// the oven door beside it, the frying pan on its top, a plate beside it. Frames: 0 the pan empty, 1 the sweets frying and a plate of
// sugared ones, 2 the leftovers in the pan, 3 the leftovers fried brown.
const FOGAO_BASE = [
  ...blank(20, 3), "Z...Z...............", "aaaaZZZZZZZZZ.......",
  "ZZZZZZZZZZZZZZZZZZZZ", "ZMMMMMMMMMMMMMMMMMMZ", "ZMZZZZZZMMZZZZZZZZMZ", "ZMZOyOyZMMZMMMMMMZMZ",
  "ZMZyOyOZMMZMMPPMMZMZ", "ZMZOyOyZMMZMMMMMMZMZ", "ZMZZZZZZMMZZZZZZZZMZ", "ZMMMMMMMMMMMMMMMMMMZ", "Z.Z..............Z.Z",
].map((r) => r.slice(0, 20));
const FOGAO_PAN = [[], [["YTYYTYY", 5, 3]], [["XeXlXeX", 5, 3]], [["l.T.e", 6, 2], ["lXeYlXR", 5, 3]]];
const FOGAO = FOGAO_PAN.map((bits, f) => {
  let rows = FOGAO_BASE.map((r, y) => (y === 3 ? "...." + "Z" + ".......Z" + ".".repeat(7) : r));
  for (const [s, x, y] of bits) rows = stamp(rows, [s], x, y);
  return f === 1 ? stamp(rows, ["YT.TY.", "YYTYYT", "PPPPPP"], 14, 2) : rows;
});
const PAN_EMPTY = 0, FRYING = 1, LEFTOVERS = 2, FRIED = 3;

// The stand at the foot of the tree, 24 × 14: three steps, a white cloth
// on each, the wood below, its ends dark. Frames: 0 bare, 1 saucers of green wheat on the
// upper two steps, 2 oranges on the top and the bottom step too.
const ESCADA_BASE = (() => {
  const g = grid(24, 14), rows = () => out(g);
  [[8, 15, 4], [4, 19, 8], [0, 23, 12]].forEach(([a, b, y0]) => {
    const was = rows();
    for (let x = a; x <= b; x++) for (let y = y0; y <= 13; y++) if (was[y][x] === ".") px(g, x, y, y === y0 ? "W" : y === y0 + 1 || x === a || x === b ? "N" : "J");
  });
  return rows();
})();
const SAUCER = (x, y) => [[x, y + 2, "P"], [x + 1, y + 2, "P"], [x + 2, y + 2, "P"], [x, y, "G"], [x + 2, y, "G"], [x, y + 1, "D"], [x + 1, y + 1, "G"], [x + 2, y + 1, "D"], [x + 1, y - 1, "G"]];
const SAUCERS = [[8, 1], [13, 1], [4, 5], [17, 5]].flatMap(([x, y]) => SAUCER(x, y));
const ORANGES = [[11, 2], [1, 10], [21, 10]].flatMap(([x, y]) => [[x, y, "O"], [x + 1, y, "O"], [x, y + 1, "O"], [x + 1, y + 1, "O"], [x + 1, y - 1, "D"]]);
const ESCADA = [ESCADA_BASE, dots(ESCADA_BASE, SAUCERS), dots(ESCADA_BASE, [...SAUCERS, ...ORANGES])];
const BARE = 0, WHEAT = 1, ORANGES_ON = 2;

const NT = (frames, o = {}) => ({ frames, pal: NT_PAL, ...o });
const PEOPLE = ["avo", "mae", "pai", "crianca"];
const ART = {
  ...Object.fromEntries(PEOPLE.flatMap((who) => {
    const f = FRAMES_OF(who);
    return [[who, { frames: f, pal: ntPal(who) }], [`${who}Snow`, { frames: snowTop(f, { rel: true }), pal: ntPal(who), ring: false }],
      [`${who}Shades`, { frames: shadesOn(f, shadesAt([], true)), pal: ntPal(who), ring: false }]];
  })),
  pires: NT([PIRES]), laranja: NT([LARANJA]), doces: NT([DOCES]), bolo: NT([BOLO]), bacalhau: NT([BACALHAU]), assado: NT([ASSADO]), tapado: NT([TAPADO]), galheta: NT([GALHETA]),
  mesa: NT(MESA), fogao: NT(FOGAO), escada: NT(ESCADA),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
const NT_TREE = { stage: 3, topper: "none", lightColours: ["r", "y", "v", "i"], baubles: ["r", "y", "u"] };
const GIFTS = [["r", "y"], ["u", "n"], ["#2f7a3a", "y"]];
function weatherOf(ctx) {
  const f = ctx.family;
  return { covered: f === "rain" || f === "storm" || f === "snow" };
}
// The scene, and what the scenery shows as it starts: stand (the stand's
// frame), gifts (boxes under the tree), table and stove (their frames, or
// null: not out), wraps (the wrappings on the cards).
function plan(ctx) {
  const small = smallHours(ctx), base = { stand: ORANGES_ON, gifts: 0, table: null, stove: null, wraps: false };
  if (ctx.part === "lead") {
    if ((ctx.daysToDay || 2) >= 2) return { ...base, scene: small ? "sossego" : "trigo", stand: BARE };
    return small ? { ...base, scene: "sossego" } : { ...base, scene: "fritos", stove: PAN_EMPTY };
  }
  if (ctx.part === "after") return { ...base, scene: "depois", table: BOLO_ON, wraps: true };
  if (!ctx.dayIndex) {
    if (small) return { ...base, scene: "sossego" };
    return evening(ctx) ? { ...base, scene: "consoada", table: SWEETS_ON } : { ...base, scene: "mesa", table: LAID };
  }
  if (small) return { ...base, scene: "sossego", table: CRUET_ON };
  if (ctx.phase === "dawn") return { ...base, scene: "presentes", table: CLEARED, gifts: 3 };
  if (ctx.phase === "morning") return { ...base, scene: "roupa-velha", table: CLEARED, stove: LEFTOVERS, gifts: 2 };
  return { ...base, scene: "assado", table: CLEARED, gifts: 2 };
}
// What stands at the foot of the tree: the stand (frame s) and k boxes.
const row = (S, s, k) => [{ sprite: S.escada, frame: s }, ...GIFTS.slice(0, k).map((g) => giftArt(...g))];

// ---- the scenery: the tree, the stand and the boxes, the table, the stove, the wrappings
function scenery(run, ctx, p) {
  const S = sprites(), tree = treeOn(run, NT_TREE);
  run.ntTree = tree;
  const under = tree ? giftsUnder(run, tree, row(S, p.stand, p.gifts), { room: row(S, ORANGES_ON, 3) }) : null;
  run.ntUnder = under && !under.dead ? under : null;
  const keep = [tree, run.ntUnder].filter(Boolean).map((d) => d.data.el);
  if (p.wraps && tree) wrapsOn(run, { tree, cards: 1 }); // on the tree's own card, where the presents were opened
  if (p.table != null) keep.push(...onceStop(run, { sprite: S.mesa, id: "mesa", from: p.table, avoid: keep.slice() }, p.table, S.pai.h));
  if (p.stove != null) onceStop(run, { sprite: S.fogao, id: "fogao", from: p.stove, avoid: keep.slice() }, p.stove, S.mae.h);
}
// The show's picture as a stop on one card, put there the first time (where
// a walker of height h can go), shown in frame f. → the cards it is on.
function onceStop(run, st, f, h) {
  const key = `nt:${st.id}`, d = bringerStops(run, st, { frame: f, n: run[key] ? 0 : 1, h });
  if (d && d.data.spots.length) run[key] = true;
  return d ? d.data.spots.map((s) => s.el) : [];
}
// The foot of the tree as the stop of a walk (giftsUnder draws what is there).
function rowStop(run) {
  const st = { id: "pe", from: 0, n: 0, ms: 1300 };
  if (run.ntUnder) bringerStops(run, st, { at: [{ decor: run.ntUnder }], frame: 0 });
  return st;
}
const underIs = (run, s, k) => { if (run.ntTree) giftsUnder(run, run.ntTree, row(sprites(), s, k)); };

// ---- the walkers
const FIT = { kid: { umbrella: [2, -18], mouth: [6, 9], brow: [2, 2], glow: 70, hold: [10, 8] }, adult: { umbrella: [4, -16], mouth: [8, 11], brow: [2, 3], glow: 80, hold: [12, 12] } };
// The breath in a frost and the drops in the heat, fuller and more often
// than the shared puff so that they read over light cards.
const frostBreath = { every: 800, puff: { n: 5, spread: 10, colour: "#9fb4d2", ms: 900, dy: 3 } };
const drop3 = (run, x, y, o) => puff(run, x, y, { n: 3, spread: 6, colour: "#4f9fe0", ms: 700, dy: 14, ...o });
function walker(run, ctx, who, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx), fit = who === "crianca" ? FIT.kid : FIT.adult;
  return bringerPass(run, {
    sprite: S[who], name: o.name || who, look, side: run.ntSide, speed: o.speed, frames: { walk: 4, jump: 4, slip: 5, stand: STAND, give: GIVE },
    stops: o.stops, onStop: o.onStop,
    dress: (el) => {
      const fog = ctx.family === "fog";
      LOOKS.dress(run, el, look, { umbrella: fit.umbrella, strips: { snow: S[`${who}Snow`], shades: S[`${who}Shades`] }, glow: fog ? fit.glow * 1.6 : fit.glow, sweat: false });
      if (fog) run.glow(el, fit.glow, parseFloat(el.style.width) / 2, parseFloat(el.style.height) / 2); // a lantern's warmth that reads in a grey sky
      if (look.breath) follow(run, el, breather(run, fit.mouth, frostBreath), 150);
      if (look.sweat) follow(run, el, breather(run, fit.brow, { every: 700, fx: drop3 }), 150);
      if (o.prop) run.wear(el, o.prop, ...fit.hold, "prop");
    },
  });
}
const drop = (a) => { const img = a.el.querySelector('img[data-look="prop"]'); if (img) img.remove(); };
const hold = (run, a, sp, who) => run.wear(a.el, sp, ...(who === "crianca" ? FIT.kid : FIT.adult).hold, "prop");
// Over the pan: sugar and cinnamon (dust), or the steam of the frying.
function overPan(run, a, dust) {
  const q = onActor(a, [a.w + 6, 8]);
  puff(run, q.x, q.y, { n: 6, spread: 16, colour: dust ? "#a0703a" : "#f4f4f4", dy: -6 });
  if (dust) run.later(260, () => puff(run, q.x, q.y, { n: 5, spread: 14, colour: "#fff8ea", dy: -4 }));
}
const tableStop = (from) => ({ sprite: sprites().mesa, id: "mesa", from, n: 0, ms: 1300 });
const stoveStop = (from) => ({ sprite: sprites().fogao, id: "fogao", from, n: 0, ms: 1500 });

// ---- the scenes
async function sossego(run, ctx) {
  await walker(run, ctx, "pai", { speed: 42 });
  await run.sleep(1600);
}
async function trigo(run, ctx, p) {
  const S = sprites();
  const r = await walker(run, ctx, "avo", { speed: 44, prop: S.pires, stops: rowStop(run), onStop: (s, a) => { drop(a); underIs(run, WHEAT, p.gifts); } });
  if (run.dead || !r.done || !(await run.sleep(800))) return;
  await walker(run, ctx, "crianca", { speed: 56, prop: S.laranja, stops: rowStop(run), onStop: (s, a) => { drop(a); underIs(run, ORANGES_ON, p.gifts); } });
  await run.sleep(1400);
}
async function fritos(run, ctx) {
  const S = sprites();
  await walker(run, ctx, "mae", {
    speed: 50, stops: stoveStop(PAN_EMPTY),
    onStop: async (s, a, C) => {
      overPan(run, a, false);
      if (!(await C.wait(600))) return false;
      overPan(run, a, true);
      if (!(await C.wait(700))) return false;
      hold(run, a, S.doces, "mae");
    },
  });
  await run.sleep(1400);
}
async function mesa(run, ctx) {
  const S = sprites();
  const r = await walker(run, ctx, "avo", { name: "avo", speed: 44, prop: S.bolo, stops: tableStop(LAID), onStop: (s, a) => drop(a) });
  if (run.dead || !r.done || !(await run.sleep(700))) return;
  await walker(run, ctx, "crianca", { speed: 54, prop: S.doces, stops: tableStop(BOLO_ON), onStop: (s, a) => drop(a) });
  await run.sleep(1400);
}
async function consoada(run, ctx) {
  const S = sprites(), cover = weatherOf(ctx).covered;
  const r = await walker(run, ctx, "mae", { speed: 48, prop: cover ? S.tapado : S.bacalhau, stops: tableStop(SWEETS_ON), onStop: (s, a) => drop(a) });
  if (run.dead || !r.done || !(await run.sleep(700))) return;
  await walker(run, ctx, "pai", { speed: 50, prop: S.galheta, stops: tableStop(COD_ON), onStop: (s, a) => drop(a) });
  await run.sleep(1600);
}
async function presentes(run, ctx) {
  await walker(run, ctx, "crianca", {
    speed: 58, stops: rowStop(run),
    onStop: (s, a) => { underIs(run, ORANGES_ON, 2); run.wear(a.el, giftArt(...GIFTS[2]), ...FIT.kid.hold, "prop"); },
  });
  await run.sleep(1400);
}
async function roupaVelha(run, ctx) {
  await walker(run, ctx, "mae", {
    speed: 50, stops: stoveStop(LEFTOVERS),
    onStop: async (s, a, C) => { overPan(run, a, false); if (!(await C.wait(500))) return false; overPan(run, a, false); },
  });
  await run.sleep(1400);
}
async function assado(run, ctx) {
  const S = sprites(), cover = weatherOf(ctx).covered;
  await walker(run, ctx, "pai", { speed: 48, prop: cover ? S.tapado : S.assado, stops: tableStop(CLEARED), onStop: (s, a) => drop(a) });
  await run.sleep(1600);
}
async function depois(run, ctx) {
  const S = sprites();
  const r = await walker(run, ctx, "avo", { speed: 44, prop: S.doces, stops: tableStop(BOLO_ON), onStop: (s, a) => drop(a) });
  if (run.dead || !r.done || !(await run.sleep(600))) return;
  await walker(run, ctx, "crianca", { speed: 54, prop: giftArt(...GIFTS[0]) });
  await run.sleep(1400);
}
const SCENES = { sossego, trigo, fritos, mesa, consoada, presentes, "roupa-velha": roupaVelha, assado, depois };

// ---- one sequence
async function natal(run, ctx) {
  run.ntSide = -(run.ntSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const p = plan(ctx);
  scenery(run, ctx, p);
  await SCENES[p.scene](run, ctx, p);
}

defineSeason({
  id: "natal-pt",
  name: "Natal",
  since: "0.3.0",
  cultures: ["portugal"],
  date: DATE.fixed(12, 24, 12, 25),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 1 } },
  snowCaps: true,
  play: natal,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the grandmother", select: '[data-sf-actor="avo"]' },
    decor: { name: "the tree", id: "tree", min: 1 },
  },
  internals: {
    ART, NT_PAL, WHO, PEOPLE, POSES, STAND, GIVE, MESA, FOGAO, ESCADA, PIRES, LARANJA, DOCES, BOLO, BACALHAU, ASSADO, TAPADO, GALHETA,
    LAID, BOLO_ON, SWEETS_ON, COD_ON, CRUET_ON, CLEARED, ROAST_ON, PAN_EMPTY, FRYING, LEFTOVERS, FRIED, BARE, WHEAT, ORANGES_ON,
    NT_TREE, GIFTS, SCENE_NAMES: Object.keys(SCENES), plan, weatherOf, sprites,
  },
});
} // end of the show's own code
}

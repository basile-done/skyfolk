// srpska-nova-godina-rs: Srpska nova godina, the second New Year by the Julian calendar (13 January, the welcome: a stage goes up on a square by day, and at dusk a crowd in winter coats gathers under strings of steady lamps for a concert; 14 January: at midnight the people on the square embrace and a family at home is still up; in the morning small round breads come out of the oven on a tray for St Basil's Day; in the afternoon they are on the table and in some regions the last of the Christmas oak goes on the fire; at dusk the square is empty and the stage comes down)
//
// Every card is a piece of the town: the square, a street, a kitchen. Only
// what the research records (the sources' ids in the show's notes): the
// welcome on the evening of 13 January in squares, restaurants and homes,
// with a concert on a square (s15, s17); the small round breads called
// vasilica, named after St Basil, baked on the 14th (s15, s16, s7); in some
// regions the last of the badnjak burned that day (s15, s106); the new year
// met awake (s16, s106, one text: one small beat, the family still up).
// The show's own: the stage going up and coming down, the strings of lamps,
// the houses, who carries the tray, how the crowd stands and embraces, and
// everything the weather does. Left out: the saint (named only), gifts and a
// gift-bringer, a tree, numbers, drink and glasses, words or flags on the
// stage. The lights are steady and nothing flashes. No figure is ever on a
// card that carries embers, and the kitchen range shows no flame.
//
// The story, by part and phase (plan() decides; the unit tests pin it down):
//   lead (13 January): small hours street (a quiet winter street, a
//     passer-by); dawn to afternoon setup (two people carry planks, the stage
//     rises); dusk and night welcome (the crowd on the square).
//   day (14 January): small hours midnight (the square, embraces; a lit room
//     with a family still up, a clock just past twelve); dawn and morning
//     bake (the tray out of the range and onto the table); afternoon table
//     (the breads shared; the oak ends on the embers); dusk and night
//     takedown (the square empty, the stage coming down).
// Weather: rain and storm open umbrellas over the crowd and the walkers;
// snow lies on heads and the lamps wear halos; fog lights the lamps by day;
// wind swings the lamps; a hard frost makes people stamp, and breath shows
// in the cold. Indoor scenes take only the heat's sweat.

// ---- art
const SN_PAL = {
  ...PAL, P: "#e9e4da", t: "#2f8f86", h: "#d39a2c", m: "#4766a8", f: "#4f8a58", c: "#a5704a", z: "#8b93a6", q: "#8a4f8c", i: "#c8ccd4", I: "#4a4e59",
  J: "#2b2f45", j: "#3a3f5e", W: "#8a6b4a", M: "#9aa1ab", G: "#d99a45", H: "#f4cc7c", C: "#a9682c", x: "#c85a4a", X: "#8c3b33", D: "#d8c9ae", E: "#ff9a3c", F: "#ffd98a", A: "#8f8a84",
}; // coats t h m f c z q and PAL r; J j the stage's backdrop, W wood, M metal, G H C bread crust, light and shade, x X roof, D house wall, E F A embers and ash

// A person in winter clothes, 10 × 17: P pompom, H cap, A hair, S scarf,
// Q coat, L trousers, B boots. Views: front, back, side (facing right).
const HEADS = {
  front: ["....PP....", "..HHHHHH..", ".HHHHHHHH.", "..ssssss..", "..skssks..", "..ssssss.."],
  back: ["....PP....", "..HHHHHH..", ".HHHHHHHH.", ".HHHHHHHH.", "..AAAAAA..", "...AAAA..."],
  side: ["....PP....", "..HHHHHH..", "..HHHHHHH.", "..AAssss..", "..Asssks..", "...ssss..."],
};
const TORSO = {
  front: [".SSSSSSSS.", "QQQQSSQQQQ", "QQQQQSQQQQ", "QQQQQSQQQQ", "sQQQQQQQQs", ".QQQQQQQQ.", ".QQQQQQQQ."],
  back: ["..SSSSSS..", "QQQQQQQQQQ", "QQQQQQQQQQ", "QQQQQQQQQQ", "sQQQQQQQQs", ".QQQQQQQQ.", ".QQQQQQQQ."],
  side: ["..SSSSSS..", "..SQQQQQ..", "..SQQQQQQ.", "..QQQQQQQs", "..QQQQQQ..", "..QQQQQQ..", "..QQQQQQ.."],
};
const L_STAND = ["..LL..LL..", "..LL..LL..", "..LL..LL..", ".BBB..BBB."];
const L_WALK = [
  ["..LL..LL..", ".LL....LL.", ".LL....LL.", "BB......BB"], ["...LLLL...", "...LLL....", "...LL.....", "...BBB...."],
  ["..LL..LL..", "..LL...LL.", ".LL.....LL", ".BB.....BB"], ["...LLLL...", "....LL....", "....LL....", "....BBB..."],
];
const L_JUMP = ["..LL...LL.", ".LL.....LL", ".BB.....BB", ".........."];
const L_SLIP = [".LL....LL.", "LL......LL", "BB......BB", ".........."];
const L_STAMP = ["..LL..LL..", "..LL..LLL.", "..LL...BBB", ".BBB......"];
// Frames: walk 0–3, jump 4, slip 5, stand 6, stamp 7.
const figure = (view) => [...L_WALK, L_JUMP, L_SLIP, L_STAND, L_STAMP].map((legs) => [...HEADS[view], ...TORSO[view], ...legs]);
const STAND = 6, SLIP = 5;
// Coats and caps, the same five for every view.
const LOOK = [
  { Q: "t", H: "r", A: "a", S: "y" }, { Q: "r", H: "J", A: "k", S: "w" }, { Q: "h", H: "f", A: "b", S: "r" },
  { Q: "m", H: "h", A: "l", S: "r" }, { Q: "q", H: "t", A: "a", S: "w" }, { Q: "f", H: "w", A: "k", S: "h" }, { Q: "c", H: "m", A: "b", S: "y" }, { Q: "z", H: "q", A: "k", S: "t" },
].map((m) => ({ L: "J", B: "k", P: "P", ...m }));
const coat = (frames, k) => tint(frames, LOOK[k]);
const coatOne = (rows, k) => coat([rows], k)[0];
const PEOPLE = Object.fromEntries(Object.keys(HEADS).map((v) => [v, LOOK.map((_, k) => coat(figure(v), k))]));
// The same figure indoors, bareheaded: its own hair, no cap (side and front).
const BARE = {
  side: ["..........", "..AAAAAA..", "..AAAAAAA.", "..AAssss..", "..Asssks..", "...ssss..."],
  front: ["..........", "..AAAAAA..", ".AAAAAAAA.", ".Asssssss.", "..skssks..", "..ssssss.."],
};
const indoorFigure = (view, k) => coat(figure(view).map((f) => [...BARE[view], ...f.slice(6)]), k);
// At home: the woman (her hair in a bun), the man, and a child, 8 × 13.
const HOME = { woman: indoorFigure("side", 4).map((f) => dots(f, [[1, 3, "a"], [1, 4, "a"]])), man: indoorFigure("side", 6) };
// A child, 8 × 13: stand and stamp.
const KID_TOP = ["...PP...", ".HHHHHH.", "HHHHHHHH", ".ssssss.", ".skssks.", ".ssssss.", ".SSSSSS.", "QQQSSQQQ", "sQQQQQQs", ".QQQQQQ."];
const KID_LEGS = [[".LL..LL.", ".LL..LL.", "BBB..BBB"], [".LL..LLB", ".LL...BB", "BBB....."]];
const KIDS = [1, 2, 4].map((k) => KID_LEGS.map((l) => coatOne([...KID_TOP, ...l], k)));
// (the same eight frames as a grown-up: walk 0–3, jump 4, slip 5, stand 6, stamp 7)
const HOME_KID = [0, 1, 0, 1, 1, 1, 0, 1].map((i) => coatOne(["........", "..AAAA..", ".AAAAAA.", ...KID_TOP.slice(3), ...KID_LEGS[i]], 2));
// Two people embracing, 16 × 17: side figures face to face, an arm of each round the other.
function embrace(a, b) {
  const rows = stamp(stamp(blank(16, 17), PEOPLE.side[a][STAND], 0, 0), mirror(PEOPLE.side[b][STAND]), 6, 0).map((r) => r.split(""));
  for (let x = 6; x <= 12; x++) rows[8][x] = LOOK[a].Q;
  rows[8][13] = "s";
  for (let x = 3; x <= 9; x++) rows[10][x] = LOOK[b].Q;
  rows[10][2] = "s";
  return rows.map((r) => r.join(""));
}
const HUGS = [[0, 1], [2, 4], [3, 6], [5, 7]].map(([a, b]) => embrace(a, b));

// The players on the stage, 10 × 17: a singer at a microphone stand, an accordion, a guitar.
const PLAYERS = [
  stamp(PEOPLE.front[4][STAND], [".k", "kk", ".M", ".M", ".M", ".M", ".M", ".M", ".M", ".M"], 7, 6),
  stamp(PEOPLE.front[1][STAND], ["rwrwrwr", "rwrwrwr", "rwrwrwr", "s.....s"], 1, 8),
  stamp(PEOPLE.front[6][STAND], ["......l", ".....l.", "..bbl..", ".bblbb.", ".bbbbb.", "..bbb.."], 2, 6),
];
// The stage, 64 × 42 in four stages of building: 0 floor, 1 and posts, 2 and
// roof, 3 and the backdrop curtain and its lamps (lit or not, 3 and 4). No
// words, no flags.
function stage(k) {
  const g = grid(64, 42), [P, H, V] = pen(g);
  if (k >= 3) for (let x = 3; x <= 60; x++) V(x, 5, 27, x % 6 < 3 ? "J" : "j");
  if (k >= 1) for (const x of [1, 2, 61, 62]) V(x, 3, 27, x % 2 ? "M" : "I");
  if (k >= 2) { H(0, 63, 0, "M"); H(0, 63, 1, "I"); H(0, 63, 2, "I"); for (let x = 2; x < 62; x += 6) { P(x + 1, 1, "M"); P(x + 3, 1, "M"); } }
  if (k >= 3) for (let x = 6; x <= 58; x += 10) { H(x, x + 2, 3, "k"); H(x, x + 2, 4, k === 4 ? "F" : "I"); }
  H(0, 63, 28, "l"); H(0, 63, 29, "W"); H(0, 63, 30, "a");
  for (let x = 1; x <= 62; x++) V(x, 31, 41, x % 16 < 2 ? "M" : "I");
  return out(g);
}
const STAGE = [0, 1, 2, 3, 4].map(stage);
// A plank and a pole carried by the builders, 22 × 3.
const PLANK = [["llllllllllllllllllllll", "WWWWWWWWWWWWWWWWWWWWWW", "aaaaaaaaaaaaaaaaaaaaaa"], ["MMMMMMMMMMMMMMMMMMMMMM", "IIIIIIIIIIIIIIIIIIIIII", "......................"]];
// Lamp posts, 6 wide (the square's taller, a knot's lower: the lamps' glows
// stay inside their boxes), and a bulb, 3 × 4: 0 off, 1 lit.
const post = (h) => [[".IIII.", ".IMMI.", ...Array(h - 4).fill("..MI.."), ".IIII.", "IIIIII"]];
const BULB = [[".k.", "III", "MMM", ".I."], [".k.", "FFF", "FnF", ".F."]];
// A town house, 34 × 30: a pitched roof, two windows and a door; 0 dark, 1 windows lit.
function house(lit) {
  const g = grid(34, 30), [P, H, V] = pen(g);
  for (let y = 0; y < 10; y++) H(16 - Math.round(y * 1.75), 17 + Math.round(y * 1.75), y, y === 9 ? "X" : "x");
  for (let y = 10; y < 30; y++) H(2, 31, y, "D");
  for (let y = 1; y < 8; y++) H(24, 26, y, "X");
  for (const [x0, y0] of [[5, 13], [22, 13], [14, 3]]) {
    const w = y0 === 3 ? 5 : 7, h = y0 === 3 ? 5 : 8;
    for (let y = y0; y < y0 + h; y++) H(x0, x0 + w - 1, y, lit ? (y < y0 + 2 ? "F" : "y") : "J");
    V(x0 + (w >> 1), y0, y0 + h - 1, "a"); H(x0, x0 + w - 1, y0 + (h >> 1), "a"); H(x0 - 1, x0 + w, y0 + h, "W");
  }
  for (let y = 18; y < 30; y++) H(13, 19, y, "a");
  P(18, 24, "y");
  return out(g);
}
const HOUSE = [house(false), house(true)];
// A small umbrella, 14 × 9, in four colours.
const UMB = [{ U: "x" }, { U: "m" }, { U: "f" }, { U: "h" }].map((m) => tint([[
  "......kk......", "....UUUUUU....", "..UUUUUUUUUU..", ".UUUUUUUUUUUU.", "UUUUUUUUUUUUUU", "U.U.UUkkUU.U.U", "......k.......", "......k.......", "......k.......",
]], m)[0]);

// The small round bread, 9 × 7 and the tray of seven of them, 40 × 15: the
// back row three, the front row four, on a metal tray with a rim. No mark
// on the bread (the sources describe none).
const BUN = ["..CGGGC..", ".GGHHGGG.", "GHHHGGGGC", "GHGGGGGGC", "GGGGGGGCC", "CGGGGGCCC", ".CCCCCCC."];
function tray() {
  let g = blank(40, 15).map((r, y) => (y === 4 || y === 13 ? "M".repeat(40) : y > 4 && y < 13 ? `M${"i".repeat(38)}M` : r));
  g[14] = `.${"I".repeat(38)}.`;
  for (const x of [6, 16, 26]) g = stamp(g, BUN, x, 0);
  for (const x of [1, 11, 21, 31]) g = stamp(g, BUN, x, 6);
  return g;
}
const TRAY = tray();
// The kitchen range, 22 × 24: 0 the oven shut, 1 open (a dim warm inside, no flame).
function range(open) {
  const g = grid(22, 24), [P, H, V] = pen(g);
  for (let y = 0; y < 7; y++) V(17, y, y, "I"), P(18, y, "M");
  H(0, 21, 7, "I"); H(0, 21, 8, "M");
  for (let y = 9; y < 22; y++) H(1, 20, y, "w");
  for (let y = 11; y < 19; y++) H(4, 17, y, open ? "a" : "i");
  if (open) { H(4, 17, 15, "I"); H(3, 18, 19, "i"); H(3, 18, 20, "M"); } else { H(5, 16, 12, "M"); H(5, 16, 17, "M"); }
  H(1, 20, 21, "M");
  for (const x of [2, 19]) V(x, 22, 23, "I");
  return out(g);
}
const RANGE = [range(false), range(true)];
// The table, 48 × 14, with a white cloth and a red edge; and the tray's plate of one bread, BUN.
const TABLE = [
  "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww", "nnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnnn", "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww",
  "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr", "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww", ...Array(9).fill(`...aa${".".repeat(38)}aa...`),
];
// The hearth on the other card, 30 × 14: 0 embers, 1 with the last of the
// oak branch laid on them (twigs, brown dry leaves).
function hearth(oak) {
  const g = grid(30, 14), [P, H] = pen(g);
  H(3, 26, 12, "M"); H(2, 27, 13, "I");
  H(6, 23, 11, "A"); H(8, 21, 10, "E"); H(11, 18, 9, "E"); for (const x of [9, 13, 16, 20]) P(x, 10, "F");
  if (oak) {
    H(4, 22, 7, "a"); H(9, 27, 8, "b"); H(14, 20, 6, "a");
    for (const [x, y] of [[2, 4], [8, 2], [15, 3], [22, 1], [26, 4]]) { H(x + 1, x + 2, y, "c"); H(x, x + 3, y + 1, "b"); H(x + 1, x + 2, y + 2, "c"); P(x + 2, y + 3, "a"); }
  }
  return out(g);
}
const HEARTH = [hearth(false), hearth(true)];
// A lit room seen through its window, 44 × 30: a wall clock just past
// twelve (no numbers), a family of three still up round a table.
function room() {
  const g = grid(44, 30), [P, H, V] = pen(g);
  for (let y = 0; y < 30; y++) H(0, 43, y, y < 2 || y > 27 ? "a" : "D");
  for (const x of [0, 1, 42, 43]) V(x, 0, 29, "a");
  for (const [y, a, b] of [[3, 19, 24], [4, 18, 25], [5, 17, 26], [6, 17, 26], [7, 17, 26], [8, 17, 26], [9, 18, 25], [10, 19, 24]]) H(a, b, y, "n");
  V(21, 5, 7, "k"); P(22, 6, "k"); P(23, 5, "k"); P(24, 4, "k"); P(21, 3, "a"); P(21, 8, "k"); P(17, 7, "k"); P(26, 7, "k");
  let rows = out(g);
  rows = stamp(rows, coatOne([...BARE.side, ...TORSO.side], 1), 3, 11);
  rows = stamp(rows, coatOne([...BARE.front, ...TORSO.front], 4), 17, 12);
  rows = stamp(rows, mirror(coatOne([...BARE.side, ...TORSO.side], 2)), 31, 11);
  return stamp(rows, ["wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww", "rrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrrr", "wwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwwww", ...Array(5).fill(`..aa${".".repeat(32)}aa..`)], 2, 21);
}
const ROOM = [room()];

const SN = (frames, o = {}) => ({ frames, pal: SN_PAL, ...o });
const snowOf = (frames) => SN(snowTop(frames, { rel: true }), { ring: false });
const ART = {
  ...Object.fromEntries(Object.keys(HEADS).flatMap((v) => LOOK.map((_, k) => [`${v}${k}`, SN(PEOPLE[v][k])]))),
  ...Object.fromEntries(Object.keys(HEADS).flatMap((v) => LOOK.map((_, k) => [`${v}${k}Snow`, snowOf(PEOPLE[v][k])]))),
  ...Object.fromEntries(KIDS.map((f, k) => [`kid${k}`, SN(f)])),
  woman: SN(HOME.woman), man: SN(HOME.man), homeKid: SN(HOME_KID), hugs: SN(HUGS), players: SN(PLAYERS), stage: SN(STAGE), plank: SN(PLANK), post: SN(post(38)), lowPost: SN(post(27)), bulb: SN(BULB),
  house: SN(HOUSE), umbrella: SN(UMB), tray: SN([TRAY]), bun: SN([BUN]), range: SN(RANGE), table: SN([TABLE]), hearth: SN(HEARTH), room: SN(ROOM),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
// → { scene, lamps (lit: dusk, night, fog), crowd (the square's people) }
const SCENES = ["street", "setup", "welcome", "midnight", "bake", "table", "takedown"];
function sceneOfCtx(ctx) {
  const late = smallHours(ctx), eve = evening(ctx);
  if (ctx.part === "lead") return late ? "street" : eve ? "welcome" : "setup";
  if (late) return "midnight";
  if (eve) return "takedown";
  return ctx.phase === "afternoon" ? "table" : "bake";
}
function plan(ctx) {
  const scene = sceneOfCtx(ctx), crowd = scene === "welcome" || scene === "midnight";
  return { scene, lamps: lampsLit(ctx), crowd };
}
// What the sky asks of the crowd and the lamps.
function skyOf(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm";
  return { umbrellas: wet, snow: ctx.family === "snow", halo: ctx.family === "snow" || ctx.family === "fog", stamp: ctx.band === "freezing", breath: ctx.band === "freezing" || ctx.band === "cold", wind: windOf(ctx) };
}

// ---- layout (pure): the people of a crowd in a box of width w and height h.
// x, y: the top-left of each picture; k: which coat; view; flip. The back
// row stands a little higher and is drawn first; from x0 (past the stage,
// where only the front row stands).
const PW = 24, PH = 38, KW = 20, KH = 30;
function crowdLayout(w, h, x0 = 0, o = {}) {
  const list = [], views = ["back", "side", "back", "front", "side", "back"];
  const row = (from, to, dy, step, back, seed) => {
    for (let x = from, i = 0; x + PW <= to; x += step, i++) {
      const n = i + seed, kid = !back && n % 6 === 4, view = views[n % views.length];
      list.push(kid ? { kid: n % 3, x: x + 2, y: h - KH - dy, back } : { view, k: (n * 3 + (back ? 1 : 0)) % LOOK.length, x, y: h - PH - dy - (n % 3 === 1 ? 2 : 0), flip: view === "side" && n % 2 === 0, back, n });
    }
  };
  row(x0 + 6, w - (o.right || 0), 11, 17, true, 2);
  row(0, w - (o.right || 0), 0, 16, false, 0);
  return list;
}

// ---- the decorations
const glow = (size, x, y, o) => steadyGlowHtml(size, x, y, { opacity: 0.55, ...o });
// A string of lamps between (x0, y0) and (x1, y1), sagging, with a bulb every ~24 px.
function stringHtml(S, x0, y0, x1, y1, lit, halo, w, h, sag = 12) {
  const n = Math.max(2, Math.round((x1 - x0) / 24));
  const at = (t) => [x0 + (x1 - x0) * t, y0 + (y1 - y0) * t + 4 * sag * t * (1 - t)];
  let html = `<svg width="${w}" height="${h}" style="position:absolute;left:0;top:0;overflow:visible"><path d="M${x0} ${y0} Q${(x0 + x1) / 2} ${(y0 + y1) / 2 + 2 * sag} ${x1} ${y1}" fill="none" stroke="#6b6f7a" stroke-width="1.5"/></svg>`;
  for (let i = 1; i < n; i++) {
    const [x, y] = at(i / n), bx = Math.round(x - 5), by = Math.round(y);
    html += `<div data-bulb style="position:absolute;left:${bx}px;top:${by}px;width:10px;height:12px">${lit ? (halo ? glow(38, 5, 8, { opacity: 0.45 }) : "") + glow(22, 5, 8, { opacity: 0.85 }) : ""}${frameHtml(S.bulb, lit ? 1 : 0, 0, 0)}</div>`;
  }
  return html;
}
// One person of a crowd (with its umbrella, snow, stamping).
function personHtml(S, q, sky, i) {
  if (q.kid != null) return frameHtml(S[`kid${q.kid}`], 0, q.x, q.y, { attrs: `data-kid data-i="${i}"` });
  const sp = S[`${q.view}${q.k}`];
  let html = `<div data-p data-i="${i}" data-x="${q.x}" data-y="${q.y}" style="position:absolute;left:${q.x}px;top:${q.y}px;width:${sp.w}px;height:${sp.h}px">${frameHtml(sp, STAND, 0, 0, { cls: "sn-body", flip: q.flip })}`;
  if (sky.snow) html += frameHtml(S[`${q.view}${q.k}Snow`], STAND, 0, 0, { flip: q.flip });
  if (sky.umbrellas && i % 3 === 0) html += frameHtml(S.umbrella, (i / 3) % 4, -4, -12, { attrs: "data-umbrella" });
  return `${html}</div>`;
}
// The square: the stage (k 0–4), its players, the lamp posts and strings,
// and the crowd (data.crowd: "none", "wait", or "embrace").
function squareDraw(box) {
  const S = sprites(), D = box.data, sky = D.sky, w = D.w, h = D.h, st = S.stage, lit = D.lamps;
  const stx = 2, sty = h - st.h, pole = S.post, py = h - pole.h;
  let html = "";
  if (D.crowd !== "none") html += glow(Math.min(150, Math.round(w * 0.7)), Math.round(w * 0.6), h - 24, { opacity: 0.45 });
  if (D.k >= 0) html += frameHtml(st, D.k >= 3 && lit && D.crowd !== "none" ? 4 : Math.min(3, D.k), stx, sty, { attrs: `data-stage="${D.k}"` });
  if (D.crowd !== "none") {
    if (lit) html += glow(70, stx + st.w / 2, sty + 28, { opacity: 0.6 });
    const floor = sty + 58;
    [0, 1, 2].forEach((i) => { const sp = S.players; html += frameHtml(sp, i, stx + 14 + i * 38, floor - sp.h + 2, { attrs: `data-player="${i}"` }); });
    html += frameHtml(pole, 0, w - pole.w, py) + stringHtml(S, stx + st.w - 6, sty + 6, w - pole.w / 2, py + 4, lit, sky.halo, w, h);
    html += stringHtml(S, stx + 4, sty + 4, stx + st.w - 6, sty + 4, lit, sky.halo, w, h, 2);
  } else if (D.post) {
    html += frameHtml(pole, 0, w - pole.w - 4, py) + (lit ? glow(sky.halo ? 60 : 44, w - pole.w / 2 - 4, py + 6, { opacity: 0.9 }) : "") + frameHtml(S.bulb, lit ? 1 : 0, w - pole.w / 2 - 9, py + 1);
  }
  if (D.crowd !== "none") {
    const list = crowdLayout(w, h, st.w - 26, { right: 4 });
    const embraced = D.crowd === "embrace";
    let skip = 0;
    list.forEach((q, i) => {
      if (skip) { skip--; return; }
      if (embraced && !q.back && q.kid == null && q.n % 4 === 1 && q.x + 34 <= w) {
        html += frameHtml(S.hugs, (q.n >> 2) % 4, q.x, h - S.hugs.h, { attrs: "data-hug" });
        skip = 1;
        return;
      }
      html += personHtml(S, q, sky, i);
    });
  }
  box.el.innerHTML = html;
}
// A knot of the square on another card (or the quiet street): a lit house, a
// lamp post, a string between, and (data.crowd) people.
function knotDraw(box) {
  const S = sprites(), D = box.data, sky = D.sky, w = D.w, h = D.h, hs = S.house, pole = S.lowPost, lit = D.lamps;
  const hx = w - hs.w, hy = h - hs.h, py = h - pole.h;
  let html = (lit ? glow(90, hx + hs.w / 2, h - 30, { opacity: 0.45 }) : "") + frameHtml(hs, lit ? 1 : 0, hx, hy, { attrs: `data-house="${lit ? 1 : 0}"` });
  html += frameHtml(pole, 0, 0, py);
  if (D.crowd === "none" && lit) html += glow(sky.halo ? 56 : 40, pole.w / 2, py + 4, { opacity: 0.9 }) + frameHtml(S.bulb, 1, pole.w / 2 - 5, py + 1);
  if (D.crowd !== "none") {
    const embraced = D.crowd === "embrace";
    let skip = 0;
    crowdLayout(w - 16, h, 0, { right: 8 }).forEach((q, i) => {
      if (skip) { skip--; return; }
      const at = { ...q, x: q.x + 10 };
      if (embraced && !q.back && q.kid == null && q.n % 4 === 1) { html += frameHtml(S.hugs, (q.n >> 2) % 4, at.x, h - S.hugs.h, { attrs: "data-hug" }); skip = 1; return; }
      html += personHtml(S, at, sky, i);
    });
    html += stringHtml(S, pole.w / 2, py + 2, hx + 18, hy + 11, lit, sky.halo, w, h, 2); // over the heads
  }
  box.el.innerHTML = html;
}
// Small motions after each draw: bulbs swing in the wind, a few people sway,
// stamp in a hard frost.
function liven(run, box) {
  const S = sprites(), D = box.data, sky = D.sky;
  if (sky.wind >= 2) box.el.querySelectorAll("[data-bulb]").forEach((b) => sway(b, sky.wind, { origin: "50% 0", k: 2 }));
  box.el.querySelectorAll("[data-p]").forEach((el, j) => {
    const body = el.querySelector(".sn-body img");
    if (sky.stamp && j % 3 === 0 && body) run.loop(body, S.front0.w, 700 + (j % 4) * 90, 2, STAND);
    else if (j % 4 === 1) run.fx(el, [{ transform: "translateY(0)" }, { transform: "translateY(-2px)" }, { transform: "translateY(0)" }], { duration: 1500 + (j % 5) * 260, iterations: Infinity, easing: "ease-in-out" });
  });
  if (D.crowd === "embrace") box.el.querySelectorAll("[data-hug]").forEach((el, j) => run.fx(el, [{ transform: "rotate(-2deg)" }, { transform: "rotate(2deg)" }], { duration: 1600 + j * 200, iterations: Infinity, direction: "alternate", easing: "ease-in-out", transformOrigin: "50% 100%" }));
}
// Breath in the cold: now and then from someone in the crowd.
function breathe(run, d) {
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    const b = firstBox(d);
    if (b && d.data.sky.breath && d.data.crowd !== "none" && DECOR.state === "shown") {
      const people = [...b.el.querySelectorAll("[data-p]")];
      for (let i = 0; i < 2 && people.length; i++) {
        const el = people[Math.floor(Math.random() * people.length)];
        breath(run, b.x + +el.dataset.x + 16, b.y + +el.dataset.y + 14, { parent: d.g, ms: 900 });
      }
    }
    run.later(600, tick);
  };
  run.later(900, tick);
}

// The cards on which a w × up picture covers the least of what is drawn above
// (nothing at all first), the wider first among equals.
function leastCovered(cards, w, up) {
  const need = spotNeed({ w, up }), cost = new Map(cards.map((c) => [c, blankCost(c, need)]));
  return blankFirst(cards.slice().sort((a, b) => cost.get(a) - cost.get(b) || b.width - a.width), { w, up });
}
// The cards: the square's (the widest upper card with room for it), then up
// to two others for the knots of crowd, the room and the embers.
function places(run) {
  const W = run.sn, all = DECOR.forDecor(run.owner);
  if (W.home && all.some((c) => c.el === W.home && Math.abs(c.width - W.homeW) < 12)) return W;
  for (const k of ["square", "knot", "knot2", "kitchen", "hearth", "room"]) { if (W[k]) DECOR.retire(W[k]); W[k] = null; }
  const up = upperCards(all, 120, 0.85), roomy = up.filter((c) => (c.room == null || c.room >= 90) && c.width >= 200);
  const home = leastCovered(roomy.length ? roomy : up, 260, 86)[0] || null;
  const others = leastCovered(up.filter((c) => !home || c.el !== home.el), 150, 70);
  W.home = home ? home.el : null;
  W.homeW = home ? home.width : 0;
  W.others = others.slice(0, 2).map((c) => ({ el: c.el, width: c.width }));
  return W;
}
function cardBox(run, key, el, cardW, o) {
  const W = run.sn;
  if (propLive(W[key], true)) {
    Object.assign(W[key].data, o.data);
    DECOR.redraw(W[key]);
    return W[key];
  }
  if (!el) return null;
  const w = Math.min(o.w, Math.floor(cardW) - 8);
  return (W[key] = run.decorate({
    id: o.id || key, zone: o.zone || "centre-top", at: o.at, w, h: o.h, inset: 4, sink: o.sink != null ? o.sink : 3,
    data: { ...o.data, w, h: o.h }, pick: onCardEl(el), grow: fadeIn,
    draw: (box) => { o.draw(box); if (o.after) o.after(box); },
  }));
}
function squareOn(run, ctx, p, data) {
  const W = places(run), fresh = !propLive(W.square, true);
  const d = cardBox(run, "square", W.home, W.homeW, { w: 320, h: 92, draw: squareDraw, after: (b) => liven(run, b), data: { sky: skyOf(ctx), lamps: p.lamps, ...data } });
  if (d && fresh) breathe(run, d);
  return d;
}
function knotsOn(run, ctx, p, data, max = 2) {
  const W = places(run);
  return W.others.slice(0, max).map((c, i) => {
    const key = i ? "knot2" : "knot", fresh = !propLive(W[key], true);
    const d = cardBox(run, key, c.el, c.width, { id: "knot", w: 170, h: 72, draw: knotDraw, after: (b) => liven(run, b), zone: i ? "top-left" : "top-right", data: { sky: skyOf(ctx), lamps: p.lamps, ...data } });
    if (d && fresh) breathe(run, d);
    return d;
  });
}
// What this sequence's scene does not use goes.
function tidy(run, keep) {
  const W = run.sn;
  for (const k of ["square", "knot", "knot2", "kitchen", "hearth", "room"]) if (W[k] && !keep.includes(k)) { if (propLive(W[k], true)) DECOR.retire(W[k]); W[k] = null; }
}
// Where a decoration's box is: { el, x, w, b } or null.
function spot(d) {
  const b = propLive(d, true) && firstBox(d);
  return b ? { el: b.card.el, x: b.x, w: b.w, b } : null;
}
// The leg across a decoration's card for a figure h px tall, or null.
function legAt(run, s, h) {
  const c = s && DECOR.forPass(run.owner).find((k) => k.el === s.el && k.room >= h);
  return c ? cardLeg(c, 1, 14) : null;
}

// ---- the people who walk
const FIT = { umbrella: [4, -14], mouth: [6, 12], glow: 70 };
const ARRIVAL = { name: "neighbour" }; // the arrivals' actor name, written as `name: "neighbour"` for the self-test descriptor's check
const walkerSprite = (k) => sprites()[`side${k}`];
const dress = (run, el, look, k) => LOOKS.dress(run, el, look, { ...FIT, strips: { snow: sprites()[`side${k}Snow`] } });
const indoor = (run, el, ctx) => LOOKS.dress(run, el, LOOKS.of(ctx, { indoor: true }), {});

// Late arrivals walk in to the edge of the crowd, stand with it, and at the
// end walk off the way they came (embraceIt: two of them meet and embrace).
async function arrivals(run, ctx, d, coats, o = {}) {
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), s = spot(d), L = legAt(run, s, walkerSprite(0).h + 20), k = look.hurry ? LOOKS.HURRY : 1;
  await castPass(run, { side: run.snSide, legs: L ? [L] : null, speed: 50 * k, cycle: 480 / k, stand: STAND }, async (C) => {
    const A = coats.map((c) => C.actor(walkerSprite(c), ARRIVAL.name, { dress: (el) => dress(run, el, look, c) }));
    if (!L) {
      await Promise.all(A.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, run.snSide, 9000))));
      return;
    }
    const from = run.snSide > 0 ? L.x0 : L.x1, dir = run.snSide > 0 ? 1 : -1;
    const stops = A.map((_, i) => onLeg(L, o.hug ? s.x + s.w * 0.72 + (i ? dir : -dir) * 9 : s.x + s.w * (0.55 + i * 0.17)));
    const go = await Promise.all(A.map((a, i) => C.wait(i * 800).then((ok) => ok && C.drop(a, L, from, dir)).then((ok) => ok && C.walk(a, L, stops[i])).then((ok) => ok && (C.pose(a, STAND, stops[i] < s.x + s.w / 2 ? 1 : -1), true))));
    if (!go.every(Boolean)) return;
    if (o.hug && A.length === 2) {
      A.forEach((a, i) => C.pose(a, STAND, i ? -dir : dir));
      if (!(await C.wait(900))) return;
      const at = actorAt(A[0].el), at2 = actorAt(A[1].el);
      if (at && at2) { puff(run, (at.x + at2.x) / 2, at.y - 34, { n: 5, spread: 20, colour: "#ffd98a" }); }
      await Promise.all(A.map((a, i) => bob(run, a, [0, i ? -5 : 5, i ? -6 : 6, i ? -5 : 5, 0], 2600, "X").finished));
    }
    if (!(await C.wait(5000))) return;
    await Promise.all(A.map((a, i) => C.wait(i * 500).then((ok) => ok && C.walk(a, L, from)).then((ok) => ok && C.exit(a, -dir))));
  });
}

// ---- the scenes
async function street(run, ctx, p) {
  tidy(run, ["square", "knot", "knot2"]);
  const d = squareOn(run, ctx, p, { k: -1, crowd: "none", post: true });
  knotsOn(run, ctx, p, { crowd: "none" });
  await arrivals(run, ctx, d, [3]);
  await run.sleep(1500);
}
async function welcome(run, ctx, p) {
  tidy(run, ["square", "knot", "knot2"]);
  const d = squareOn(run, ctx, p, { k: 4, crowd: "wait", post: false });
  knotsOn(run, ctx, p, { crowd: "wait" });
  await arrivals(run, ctx, d, [1, 4]);
  await run.sleep(1500);
}
async function midnight(run, ctx, p) {
  tidy(run, ["square", "knot", "room"]);
  const d = squareOn(run, ctx, p, { k: 4, crowd: run.sn.embraced ? "embrace" : "wait", post: false });
  const [knot] = knotsOn(run, ctx, p, { crowd: run.sn.embraced ? "embrace" : "wait" }, 1);
  const W = places(run), other = W.others[1];
  // the one small beat: a family still up, the clock just past twelve
  if (other) cardBox(run, "room", other.el, other.width, { w: sprites().room.w, h: sprites().room.h, draw: (box) => { box.el.innerHTML = glow(80, box.data.w / 2, box.data.h / 2, { opacity: 0.5 }) + frameHtml(sprites().room, 0, 0, 0); }, data: {} });
  run.later(3500, () => {
    run.sn.embraced = true;
    for (const x of [d, knot]) if (x && !x.dead) fadeFrame(run, x, "embrace", 1200, "crowd");
  });
  await arrivals(run, ctx, d, [2, 7], { hug: true });
  await run.sleep(1500);
}
// The builders carry planks and poles across the square's card: up (dk 1) or down (dk -1).
async function builders(run, ctx, p, from, to, dk) {
  tidy(run, ["square", "knot", "knot2"]);
  const d = squareOn(run, ctx, p, { k: from, crowd: "none", post: true });
  knotsOn(run, ctx, p, { crowd: "none" });
  if (!(await run.settle(1500))) return;
  const S = sprites(), look = LOOKS.of(ctx), s = spot(d), L = legAt(run, s, walkerSprite(0).h + 14), k = look.hurry ? LOOKS.HURRY : 1;
  let stageK = from;
  const step = () => { if (stageK !== to && d && !d.dead) { stageK += dk; setDecor(d, "k", stageK); } };
  await castPass(run, { side: -1, legs: L ? [L] : null, speed: 46 * k, cycle: 520 / k, stand: STAND }, async (C) => {
    const A = [0, 6].map((c) => C.actor(walkerSprite(c), "worker", { dress: (el) => dress(run, el, look, c) }));
    if (!L) {
      A.forEach((a, i) => wearFrame(a.el, S.plank, -10, 14, "plank", i));
      await Promise.all(A.map((a, i) => C.wait(i * 900).then((ok) => ok && C.stroll(a, -1, 9000))));
      return;
    }
    const right = Math.max(L.x0, L.x1), near = onLeg(L, s.x + 90);
    await Promise.all(A.map(async (a, i) => {
      await $(C.wait(i * 2200));
      await $(C.drop(a, L, right, -1));
      let held = dk > 0 ? wearFrame(a.el, S.plank, -10, 14, "plank", i) : null;
      for (let trip = 0; trip < 2; trip++) {
        await $(C.walk(a, L, onLeg(L, near + i * 30)));
        C.pose(a, STAND, -1);
        await $(C.wait(600));
        if (held) { held.remove(); held = null; } else held = wearFrame(a.el, S.plank, -10, 14, "plank", i);
        step();
        await $(C.wait(500));
        await $(C.walk(a, L, right));
        if (dk > 0 && trip === 0) held = wearFrame(a.el, S.plank, -10, 14, "plank", 1 - i);
        if (dk < 0 && held) { held.remove(); held = null; }
      }
      await $(C.exit(a, 1));
    }));
  });
  while (d && !d.dead && stageK !== to && !run.dead) { step(); if (!(await run.sleep(900))) return; }
  await run.sleep(1500);
}
const setup = (run, ctx, p) => builders(run, ctx, p, 0, 3, 1);
const takedown = (run, ctx, p) => builders(run, ctx, p, 3, 0, -1);

// The kitchen: the range on the left, the table on the right; data.door (the
// oven), data.tray (on the table), data.range (drawn at all).
const TABLE_X = 58;
function kitchenDraw(box) {
  const S = sprites(), D = box.data, h = D.h, t = S.table;
  let html = D.lamps ? glow(80, box.data.w / 2, h - 30, { opacity: 0.4 }) : "";
  if (D.range) html += frameHtml(S.range, D.door ? 1 : 0, 0, h - S.range.h, { attrs: `data-range="${D.door ? 1 : 0}"` });
  html += frameHtml(t, 0, TABLE_X, h - t.h);
  if (D.tray) html += frameHtml(S.tray, 0, TABLE_X + Math.round((t.w - S.tray.w) / 2), h - t.h - S.tray.h + 8, { attrs: "data-tray" });
  box.el.innerHTML = html;
}
function kitchenOn(run, p, data) {
  const W = places(run);
  return cardBox(run, "kitchen", W.home, W.homeW, { w: TABLE_X + 100, h: 62, draw: kitchenDraw, data: { lamps: p.lamps, ...data } });
}
function steam(run, d, x) {
  const b = d && !d.dead && firstBox(d);
  if (b && DECOR.state === "shown") puff(run, b.x + x, b.y + b.h - 46, { n: 3, spread: 30, dy: -14, ms: 1500, colour: "#f4f1ea", parent: d.g });
}
// The morning: a woman takes the tray of small round breads out of the oven
// and sets it on the table; it steams.
async function bake(run, ctx, p) {
  tidy(run, ["kitchen"]);
  const d = kitchenOn(run, p, { range: true, door: false, tray: false });
  if (!(await run.settle(1500))) return;
  const S = sprites(), s = spot(d), L = legAt(run, s, walkerSprite(0).h + 14);
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 46, cycle: 520, stand: STAND }, async (C) => {
    const a = C.actor(S.woman, "baker", { dress: (el) => indoor(run, el, ctx) });
    const carry = () => wearFrame(a.el, S.tray, -28, 12, "tray", 0);
    if (!L) { carry(); return C.stroll(a, run.snSide, 9000); }
    const atRange = onLeg(L, s.x + 58), atTable = onLeg(L, s.x + TABLE_X + 84);
    await $(C.drop(a, L, Math.max(L.x0, L.x1), -1));
    await $(C.walk(a, L, atRange));
    C.pose(a, STAND, -1);
    await $(C.wait(800));
    setDecor(d, "door", true);
    await $(C.wait(900));
    let held = carry();
    await $(C.wait(1400));
    setDecor(d, "door", false);
    await $(C.walk(a, L, atTable));
    C.pose(a, STAND, -1);
    await $(C.wait(700));
    held.remove();
    setDecor(d, "tray", true);
    for (let i = 0; i < 4; i++) { steam(run, d, TABLE_X + 30 + i * 12); await $(C.wait(1100)); }
    await $(C.walk(a, L, Math.max(L.x0, L.x1)));
    await $(C.exit(a, 1));
  });
  if (d && !d.dead) setDecor(d, "tray", true);
  await run.sleep(1800);
}
// The afternoon: the breads on the table, a grown-up hands one to a child. On
// another card, with no one on it, the last ends of the oak go on the embers.
async function table(run, ctx, p) {
  tidy(run, ["kitchen", "hearth"]);
  const d = kitchenOn(run, p, { range: false, door: false, tray: true });
  const W = places(run), other = W.others[0];
  let oak = null;
  if (other) {
    oak = cardBox(run, "hearth", other.el, other.width, { w: sprites().hearth.w + 30, h: 44, data: { oak: false }, draw: (box) => {
      const sp = sprites().hearth, D = box.data;
      box.el.innerHTML = steadyGlowHtml(56, D.w / 2, D.h - 10, { opacity: 0.8 }) + frameHtml(sp, D.oak ? 1 : 0, (D.w - sp.w) / 2, D.h - sp.h, { attrs: `data-oak="${D.oak ? 1 : 0}"` });
    } });
  }
  if (!(await run.settle(1500))) return;
  const S = sprites(), s = spot(d), L = legAt(run, s, walkerSprite(0).h + 14);
  if (oak) run.later(4000, () => { if (oak && !oak.dead) fadeFrame(run, oak, true, 1500, "oak"); });
  await castPass(run, { side: 1, legs: L ? [L] : null, speed: 46, cycle: 520, stand: STAND }, async (C) => {
    const m = C.actor(S.man, "family", { dress: (el) => indoor(run, el, ctx) });
    const k = C.actor(S.homeKid, "family", { dress: (el) => indoor(run, el, ctx) });
    if (!L) { await C.stroll(m, run.snSide, 9000); return; }
    const xm = onLeg(L, s.x + TABLE_X - 8), xk = onLeg(L, s.x + TABLE_X + 108);
    await $(C.drop(m, L, Math.min(L.x0, L.x1), 1));
    await $(C.walk(m, L, xm));
    C.pose(m, STAND, 1);
    await $(C.drop(k, L, Math.max(L.x0, L.x1), -1));
    await $(C.walk(k, L, xk));
    C.pose(k, 0, -1);
    await $(C.wait(1200));
    const bun = wearFrame(m.el, S.bun, 14, 14, "bun", 0);
    await $(C.wait(900));
    await $(C.walk(m, L, onLeg(L, xk - 22)));
    C.pose(m, STAND, 1);
    await $(C.wait(600));
    bun.remove();
    wearFrame(k.el, S.bun, -4, 8, "bun", 0);
    bob(run, k, [0, -4, 0, -4, 0], 800);
    await $(C.wait(2600));
    await Promise.all([C.walk(m, L, Math.min(L.x0, L.x1)).then((ok) => ok && C.exit(m, -1)), C.walk(k, L, Math.max(L.x0, L.x1)).then((ok) => ok && C.exit(k, 1))]);
  });
  await run.sleep(1500);
}
const PLAY = { street, setup, welcome, midnight, bake, table, takedown };

// ---- one sequence
async function srpskaNovaGodina(run, ctx) {
  run.sn = run.sn || {};
  run.snSide = -(run.snSide || -1); // alternate the side arrivals come from
  const p = plan(ctx);
  if (p.scene !== "midnight") run.sn.embraced = false;
  if (!(await run.settle(1500))) return;
  await PLAY[p.scene](run, ctx, p);
}

defineSeason({
  id: "srpska-nova-godina-rs",
  name: "Srpska nova godina",
  since: "0.3.4",
  aka: ["Српска нова година", "Mali Božić", "Vasiljevdan"],
  cultures: ["serbia"],
  date: DATE.fixed(1, 14),
  region: "nationwide",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  snowCaps: true,
  play: srpskaNovaGodina,
  art: ART,
  selftest: {
    part: "lead",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "a neighbour", select: '[data-sf-actor="neighbour"]' },
    decor: { name: "the square", id: "square", min: 1 },
  },
  internals: { ART, SN_PAL, SCENES, PEOPLE, LOOK, HUGS, STAGE, TRAY, BUN, RANGE, HEARTH, ROOM, TABLE, STAND, PW, PH, plan, skyOf, crowdLayout },
});

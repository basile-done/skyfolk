// Skyfolk 0.3.4, show file "festzug-muenchen-de": built from src/seasons/festzug-muenchen-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "festzug-muenchen-de";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, breath, breather, byTop, cardLeg, cast, castPass, cell, defineSeason, diaryMark, diaryOf, dots, evening, fadeIn, firstBox, follow, fr, frameHtml, grid, groupPass, hl, imgHtml, keepChoice, lampsLit, lazyArt, line, onActor, out, propLive, px, rise, routeVia, safe, shadesOn, sharedArt, shown, snowTop, stamp, steadyGlowHtml, sweat, tint, wearFrame, windOf } = K;
{ // the show's own code
// festzug-muenchen-de: Münchner Festzug (the Saturday after 15 September and the Sunday: on Saturday heavy horses draw garlanded barrel wagons behind the Münchner Kindl, on Sunday a column in old festive dress walks with music and a flag tossed high; a big wheel turns behind)
//
// Two main days, no lead-up and no afterglow. Each time of day has a standing
// group on a card (there at once) and a sequence that plays:
//   Saturday  small hours  a dozing horse by the stable door; the stableman strokes it
//             dawn         the horse is brushed; a garland is hung on the wagon
//             morning      the parade along one card: the Kindl, the teams, the wagon;
//                          in turn a flower carriage with a horn and a drum
//             afternoon    the team draws the wagon home; in turn a couple strolls
//             dusk         the driver leads the horse away from the wagon, in turn back
//             evening      hay and the collar hung up at the stable
//   Sunday    small hours  a flag thrower brushes his hat by lantern light
//             dawn         dancers and a horn player meet the flag thrower
//             morning      the column; the flag thrower stops and tosses his flag
//             afternoon    the flag tossed and caught three times, the pair turns
//             dusk         they walk home with the flag furled, in turn come back
//             evening      a couple strolls; in turn a neighbour with a lantern
// Weather: capes, a cover on the garland and umbrellas in rain; snow on hats,
// backs and barrels; the flag fluttering in wind, a lower toss in a storm;
// a water bucket by the horses in the warmth; breath in the cold. No weather cancels the custom.

// ---- art (everything faces right)
const FM_PAL = {
  ...PAL, c: "#8a4b28", j: "#44241a", m: "#f0dcae", G: "#e3b53c", K: "#2a2833", Y: "#f2c230", E: "#3f7d3a", h: "#b9cf6a",
  P: "#7b3f6e", Q: "#2f8f8a", C: "#f3e6c8", z: "#3f5f8a", q: "#8b9098", F: "#ffd98a", R: "#b23a30", N: "#5a6470",
};
const pad1 = (rows) => [".".repeat(rows[0].length + 2), ...rows.map((r) => "." + r + "."), ".".repeat(rows[0].length + 2)];
const block = (w, h, list) => { const g = grid(w, h); list.forEach(([x0, x1, y0, y1, ch]) => { for (let y = y0; y <= y1; y++) hl(g, x0, x1, y, ch); }); return out(g); };

// The heavy horse, 22 × 18: 0 and 2 standing, 1 and 3 striding, 4 head down.
const H_BODY = [
  "...............c.c....", "..............mcccc...", ".............mmcckcc..", "............mmccccccc.", "...........mmccc.ccmm.", "..........mmccG.......",
  "...cccccccmccGc.......", "..mccccccccccGc.......", ".mmcccccccccGcc.......", ".mmccccccccGccc.......", ".m.cccccccccccc.......", ".m.cccccccccccc.......",
];
const H_LOW = [
  "......................", "......................", "......................", "......................", "......................", "......................",
  "...cccccccccGc........", "..mcccccccccccmm......", ".mmccccccccGcccmm.....", ".mmcccccccccc.cccm....", ".m.cccccccccc..cccm...", ".m.cccccccccc...ccc...",
];
const H_LEGS = {
  s: ["...cc.cc....cc.cc.....", "...cc.cc....cc.cc.....", "...cc.cc....cc.cc.....", "..mmm.mmm..mmm.mmm....", "..mmm.mmm..mmm.mmm....", "..kkk.kkk..kkk.kkk...."],
  a: ["...cc..cc...cc..cc....", "..cc....cc.cc....cc...", "..cc....cc.cc....cc...", ".mmm....mmmmm....mmm..", ".mmm....mmmmm....mmm..", ".kkk....kkkkk....kkk.."],
  b: ["....cccc.....cccc.....", "....cccc.....cccc.....", ".....cc.......cc......", "....mmmm.....mmmm.....", "....mmmm.....mmmm.....", "....kkkk.....kkkk....."],
};
const horse = (legs, head = H_BODY) => head.concat(H_LEGS[legs]);
const HORSE = [horse("s"), horse("a"), horse("s"), horse("b"), dots(horse("s", H_LOW), [[18, 12, "c"], [19, 12, "c"], [20, 12, "k"], [19, 13, "m"], [20, 13, "m"]])];
// A pair side by side, 27 × 19: the far horse darker, a step apart.
const far = (rows) => rows.map((r) => r.replace(/c/g, "j"));
const PAIR = [["s", "s"], ["a", "b"], ["s", "s"], ["b", "a"]].map(([n, f]) => stamp(stamp(blank(28, 20), far(horse(f)), 6, 0), horse(n), 0, 2));
// The Kindl: a black hooded habit edged with yellow, on the horse, 22 × 24.
const HABIT = [
  "....K.....", "...KKK....", "..KKYYY...", "..KYYss...", "..KYssk...", "..KKYss...", "...KKY....", "..KKKKKY..", ".KKKKKKKYs", ".KKKKKKY..", ".KKKKKK...", ".KKKKKK...", ".YYYKKKY..", ".....KKY..", ".....YY...",
];
const KINDL = [0, 1, 2, 3].map((f) => stamp(stamp(blank(22, 24), HORSE[f], 0, 6), HABIT, 4, 1));
const SHEET = block(22, 18, [[3, 10, 6, 10, "z"], [3, 10, 11, 11, "Y"]]);
const CAPE_K = block(22, 24, [[3, 8, 12, 15, "K"], [3, 8, 16, 16, "Y"]]);

// Wheels: a circle of 7 px, spokes upright (v 0) or slanted (v 1).
const WHEEL_R = ["..kkk..", ".k...k.", "k.....k", "k..G..k", "k.....k", ".k...k.", "..kkk.."];
const spoked = (v) => dots(WHEEL_R, v ? [[2, 2, "a"], [4, 4, "a"], [4, 2, "a"], [2, 4, "a"], [1, 1, "a"], [5, 5, "a"], [5, 1, "a"], [1, 5, "a"]] : [[3, 1, "a"], [3, 2, "a"], [3, 4, "a"], [3, 5, "a"], [1, 3, "a"], [2, 3, "a"], [4, 3, "a"], [5, 3, "a"]]);
// The barrel wagon, 32 × 22: closed wooden barrels with dark hoops, the driver
// on his box; 0 and 1 rolling, 2 before the garland is hung.
const BARREL = ["..kkk..", ".kkkkk.", "kbblbbk", "kbblbbk", ".kkkkk.", "..kkk.."];
const GARLAND = [[1, 9, "E"], [2, 10, "h"], [3, 10, "E"], [4, 9, "r"], [5, 7, "E"], [6, 6, "h"], [7, 5, "n"], [8, 4, "E"], [9, 3, "E"], [10, 3, "r"], [11, 4, "h"], [12, 4, "E"], [13, 3, "n"], [14, 3, "E"], [15, 4, "h"], [16, 5, "r"], [17, 6, "E"], [18, 7, "h"], [19, 9, "n"], [20, 10, "E"], [21, 9, "r"], [22, 10, "h"]];
const SWAG = [...Array(28).keys()].flatMap((i) => { const y = [13, 14, 15, 14][i % 4]; return [[i + 1, y, i % 4 === 2 ? ["r", "n", "h"][i % 3] : "E"], [i + 1, y - 1, "E"]]; });
function wagonRows(v, decked) {
  let g = blank(32, 22);
  [[1, 8], [8, 8], [15, 8], [4, 3], [11, 3]].forEach(([x, y]) => { g = stamp(g, BARREL, x, y); });
  g = stamp(g, block(31, 3, [[0, 30, 0, 0, "l"], [0, 30, 1, 2, "a"]]), 0, 14);
  g = stamp(g, ["..kkk.", ".kkkkk", "..sss.", "..sks.", ".EEEE.", "EEEEss", ".EEE..", ".LLLLL", ".L...L"].map((r) => r.replace(/L/g, "a")), 24, 5);
  if (decked) g = dots(g, [...GARLAND, ...SWAG]);
  return stamp(stamp(g, spoked(v), 3, 15), spoked(v), 20, 15);
}
const WAGON = [wagonRows(0, true), wagonRows(1, true), wagonRows(0, false)];
// In rain: a cover over the garlanded barrels and a cape on the box driver.
const BOX_CAPE = [[25, 9], [26, 9], [27, 9], [28, 9], [24, 10], [25, 10], [26, 10], [27, 10], [24, 11], [25, 11], [26, 11], [27, 11]].map(([x, y]) => [x, y, "N"]);
const COVER = [...Array(3)].map(() => pad1(dots(blank(32, 22), [...Array(22).keys()].flatMap((i) => [[i + 1, Math.max(2, Math.round(2 + Math.abs(i - 10.5) * 0.55)), "N"], [i + 1, Math.max(3, Math.round(3 + Math.abs(i - 10.5) * 0.55)), "q"]]).concat(BOX_CAPE))));
const WSNOW = snowTop(WAGON, { maxRow: 9 });
// The flower carriage, 30 × 20, two passengers seated; 0 and 1 rolling.
const SITTER = [".kkk.", "kkkkk", ".sss.", ".sks.", ".JJJ.", "JJJJs", "JJJJ."];
const CARRIAGE = [0, 1].map((v) => {
  let g = blank(30, 20);
  g = stamp(g, SITTER.map((r) => r.replace(/J/g, "P")), 6, 1);
  g = stamp(g, SITTER.map((r) => r.replace(/J/g, "Q")), 14, 1);
  g = stamp(g, block(28, 6, [[0, 2, 0, 1, "d"], [0, 25, 2, 4, "R"], [2, 23, 5, 5, "d"], [23, 27, 4, 4, "a"]]), 1, 7);
  g = dots(g, [...Array(12).keys()].flatMap((i) => [[2 + i * 2, 9, ["y", "n", "v", "r"][i % 4]], [3 + i * 2, 9, "E"]]).concat([[1, 6, "y"], [2, 6, "n"], [24, 8, "n"], [25, 8, "y"]]));
  return stamp(stamp(g, spoked(v), 3, 13), spoked(v), 18, 13);
});

// One person, 12 × 18, recoloured per role (H hat, J coat, S sleeves, L
// breeches or skirt, A apron, T stockings): 0–3 walk, 4 reaching, 5 bow, 6 arm up.
const HEAD = ["...HHHHH....", "..HHHHHHH...", "....ssss....", "....sksk....", "....ssss...."];
const TORSO = ["...JJSSJJ...", "..SJJSSJJS..", "..SJJJJJJS..", "..SJJJJJJS..", "..sJJJJJJs..", "...JJJJJJ..."];
const MAN_LEGS = [
  ["...LLLLLL...", "...LLLLLL...", "..LL....LL..", "..TT....TT..", ".TT......TT.", ".TT......TT.", "kkk......kkk"],
  ["...LLLLLL...", "...LLLLLL...", "...LL..LL...", "...TT..TT...", "...TT..TT...", "...TT..TT...", "..kkk..kkk.."],
  ["...LLLLLL...", "...LLLLLL...", "....LLLL....", "....TTTT....", ".....TT.....", ".....TT.....", "....kkkk...."],
];
const SKIRT = ["...LLAALL...", "..LLLAALLL..", "..LLLAALLL..", ".LLLLAALLLL.", ".LLLLLLLLLL."];
const WOM_LEGS = [[...SKIRT, "..TT....TT..", ".kk......kk."], [...SKIRT, "...TT..TT...", "...kk..kk..."], [...SKIRT, "....TTTT....", "....kkkk...."]];
function frames(legs) {
  const at = (i) => [...HEAD, ...TORSO, ...legs[i]];
  const stand = at(1);
  const reach = fr(stand, { 6: "..SJJSSJJSSs", 7: "..SJJJJJJ...", 8: "..SJJJJJJ...", 9: "..sJJJJJJ..." });
  const bow = [".".repeat(12), ".".repeat(12), ...stamp(blank(12, 5), HEAD, 2, 0).slice(0, 4), ...stand.slice(6)];
  const up = fr(stand, { 0: "...HHHHH..s.", 1: "..HHHHHHH.S.", 2: "....ssss..S.", 3: "....sksk..S.", 4: "....ssss.S..", 5: "...JJSSJJS..", 6: "..SJJSSJJ...", 7: "..SJJJJJJ...", 8: "..SJJJJJJ...", 9: "..sJJJJJJ..." });
  return [at(0), stand, at(2), stand, reach, bow, up];
}
const MAN = frames(MAN_LEGS), WOMAN = frames(WOM_LEGS);
const WHO = {
  driver: { H: "k", J: "E", S: "w", L: "a", T: "l" }, man: { H: "k", J: "a", S: "w", L: "k", T: "C" },
  lad: { H: "E", J: "R", S: "w", L: "k", T: "C" }, drum: { H: "j", J: "c", S: "C", L: "k", T: "C" }, horn: { H: "k", J: "z", S: "w", L: "a", T: "C" },
  thrower: { H: "k", J: "Q", S: "C", L: "k", T: "C" }, woman: { H: "k", J: "K", S: "w", L: "P", A: "C", T: "w" }, maid: { H: "E", J: "a", S: "w", L: "E", A: "C", T: "w" },
};
const PSNOW = snowTop(MAN, { rel: true, maxRow: 1 });
const PSHADE = shadesOn(MAN, (f, i) => (i === 5 ? [6, 6, 10] : [4, 4, 8]));
const PCAPE = MAN.map(() => pad1(block(12, 18, [[3, 8, 5, 5, "N"], [2, 9, 6, 9, "N"], [1, 3, 10, 11, "N"]])));

// Things.
const FLAGS = [0, 1, 2].map((v) => {
  const g = grid(14, 19);
  for (let y = 0; y < 19; y++) px(g, 13, y, "a");
  if (v === 2) { for (let y = 1; y < 12; y++) hl(g, 11, 12, y, y % 3 ? "Q" : "C"); return out(g); }
  for (let x = 0; x < 13; x++) {
    const dy = v ? (x < 4 ? 1 : 0) : (x >= 4 && x < 8 ? 1 : 0);
    for (let y = 0; y < 11; y++) { const r = Math.max(Math.abs(x - 6), Math.abs(y - 5)); px(g, x, y + dy, r < 2 ? "P" : r < 4 ? "C" : "Q"); }
  }
  return out(g);
});
const THINGS = {
  lantern: ["..k..", ".kkk.", "kFFFk", "kFyFk", "kFFFk", ".kkk."], bucket: ["k....k", "kvvvvk", "llllll", "lkkkkl", ".llll.", ".kkkk."],
  hay: ["..y..y.y..", ".yyyyyyyy.", "yylyyyylyy", "lyyylyyyyl"], brush: ["aaaa", "llll"], garland: [".E..r..E..n..E.", "EhEEEhEEEhEEEhE", "..r.......h...."],
  collar: [".aaa.", "a.G.a", "a...a", "aG.Ga", "a...a", ".aGa."], cornet: ["...GGG.", "..G..GG", "GGGGGGG", "...GG.."], tabor: ["wwwwwww", "kRwRwRk", "kwRwRwk", "kRwRwRk", "wwwwwww"],
  note: ["..kk", "..k.", "..k.", "kkk.", "kk.."],
};
// The stable door, 18 × 26.
const DOOR = [(() => {
  const g = grid(18, 26);
  for (let y = 0; y < 5; y++) hl(g, 8 - y * 2, 9 + y * 2, y, "R");
  for (let y = 5; y < 26; y++) { hl(g, 1, 16, y, "l"); hl(g, 4, 13, y, y < 8 ? "l" : "a"); px(g, 9, y, y < 8 ? "l" : "k"); }
  hl(g, 4, 13, 14, "k");
  return out(g);
})()];
// The big wheel, 17 × 19 (38 × 42 px, smaller than a pair of horses): 8
// spokes turned in 4 steps of a gondola's eighth; frames 4–7 the same with
// its steady lights.
const WHEEL = [0, 1].flatMap((lit) => [0, 1, 2, 3].map((v) => {
  const g = grid(17, 19), cx = 8, cy = 8, R = 7;
  line(g, 8, 8, 2, 18, "N"); line(g, 8, 8, 14, 18, "N"); hl(g, 1, 15, 18, "N");
  for (let a = 0; a < 64; a++) px(g, Math.round(cx + R * Math.cos((a * Math.PI) / 32)), Math.round(cy + R * Math.sin((a * Math.PI) / 32)), "q");
  for (let s = 0; s < 8; s++) {
    const t = ((s + v / 4) * Math.PI) / 4, x = Math.round(cx + R * Math.cos(t)), y = Math.round(cy + R * Math.sin(t)), c = ["r", "y", "u", "E"][s % 4];
    line(g, 8, 8, x, y, "q");
    if (lit) px(g, Math.round(cx + 4 * Math.cos(t)), Math.round(cy + 4 * Math.sin(t)), "F");
    px(g, x, y, lit ? "F" : "w"); hl(g, x - 1, x + 1, y + 1, c);
  }
  px(g, 8, 8, "G");
  return out(g);
}));

const person = (who) => tint(who === "woman" || who === "maid" ? WOMAN : MAN, WHO[who]);
const A = (f, o) => ({ frames: f, pal: FM_PAL, ...o });
const bare = (f) => A(f, { ring: false });
const ART = {
  horse: A(HORSE), pair: A(PAIR), kindl: A(KINDL), wagon: A(WAGON), carriage: A(CARRIAGE), flag: A(FLAGS), door: A(DOOR), wheel: A(WHEEL),
  // the flag as it is seen in the hand of a thrower facing left: tossed from there
  flagLeft: A(FLAGS.map((g) => g.map((r) => [...r].reverse().join("")))),
  ...Object.fromEntries(Object.keys(WHO).map((k) => [k, A(person(k))])),
  ...Object.fromEntries(Object.keys(THINGS).map((k) => [k, A([THINGS[k]])])),
  sheet: bare(HORSE.map(() => pad1(SHEET))), habit: bare(KINDL.map(() => pad1(CAPE_K))), cover: bare(COVER), wagonSnow: bare(WSNOW),
  horseSnow: bare(snowTop(HORSE, { rel: true, maxRow: 7 })), pairSnow: bare(snowTop(PAIR, { rel: true, maxRow: 7 })), kindlSnow: bare(snowTop(KINDL, { maxRow: 3 })),
  personSnow: bare(PSNOW), personShades: bare(PSHADE), cape: bare(PCAPE),
};
const sprites = lazyArt(ART);

// ---- the plan
const SCENES = [["asleep", "dress", "einzug", "homeward", "unharness", "stable"], ["brushing", "gather", "column", "flags", "goinghome", "lights"]];
// What the hour, the day and the weather decide. st: what the date has seen.
function plan(ctx, st = {}) {
  const c = cell(ctx), day = ctx.dayIndex ? 1 : 0, f = ctx.family, wind = windOf(ctx);
  const wet = f === "rain" || f === "storm";
  return {
    scene: SCENES[day][c], wet, snow: f === "snow", hot: ctx.band === "hot", warm: ctx.band === "warm" || ctx.band === "hot",
    cold: ctx.band === "cold" || ctx.band === "freezing", fog: f === "fog", flutter: wind >= 2,
    lamps: lampsLit(ctx), lit: c === 0 || c === 1 || c >= 4, decked: c > 1 || !!st.decked,
    pace: f === "exceptional" || ctx.band === "hot" ? 0.8 : f === "storm" ? 1.25 : 1,
    toss: f === "exceptional" ? 0.15 : f === "storm" ? 0.3 : wind >= 2 ? 0.55 : 1, flag: wind === 0 ? 0 : 1,
    turn: f === "storm" ? 6000 : 3600,
    // what the date has seen at the stable, and who has left the hour's group
    hay: !!st.hay, collar: !!st.collar, gone: [...((st.gone && st.gone[SCENES[day][c]]) || [])],
  };
}
const sceneOf = (ctx, st) => plan(ctx, st).scene;

// The standing groups, back to front (left to right when facing right):
// [key, sprite, frame, space before it].
const GROUPS = {
  asleep: [["door", "door", 0, 0], ["bucket", "bucket", 0, 2], ["lantern", "lantern", 0, 2], ["horse", "horse", 4, 4], ["man", "driver", 3, 6]],
  dress: [["bucket", "bucket", 0, 0], ["man", "driver", 3, 0], ["horse", "horse", 0, 6], ["wagon", "wagon", 0, 8]],
  einzug: [["bucket", "bucket", 0, 0], ["wagon", "wagon", 0, -4], ["pair", "pair", 0, 0], ["man", "driver", 3, 6]],
  homeward: [["bucket", "bucket", 0, 0], ["wagon", "wagon", 0, -4], ["pair", "pair", 0, 0], ["man", "driver", 3, 6]],
  unharness: [["wagon", "wagon", 0, 0], ["lantern", "lantern", 0, 2], ["bucket", "bucket", 0, 2], ["horse", "horse", 0, 4], ["man", "driver", 3, 8]],
  stable: [["door", "door", 0, 0], ["bucket", "bucket", 0, 2], ["collar", "collar", 0, 2], ["hay", "hay", 0, 4], ["horse", "horse", 4, -2], ["man", "driver", 3, 8]],
  brushing: [["furled", "flag", 2, 0], ["thrower", "thrower", 3, 6], ["lantern", "lantern", 0, 8]],
  gather: [["woman", "woman", 3, 0], ["man", "man", 3, 12], ["horn", "horn", 3, 12]],
  column: [["thrower", "thrower", 3, 14], ["man", "man", 3, 22], ["woman", "woman", 3, 8]],
  flags: [["thrower", "thrower", 3, 14], ["man", "man", 3, 22], ["woman", "woman", 3, 8]],
  goinghome: [["thrower", "thrower", 3, 14], ["woman", "woman", 3, 16], ["man", "man", 3, 10], ["horn", "horn", 3, 12]],
  lights: [["woman", "woman", 3, 0], ["man", "man", 3, 10]],
};
const sizeOf = (S, name) => ({ w: S[name].w, h: S[name].h });
// A group's pieces placed for facing right. → { items, w, h }.
function layout(S, scene) {
  let x = 0, h = 0;
  const items = GROUPS[scene].map(([k, sp, f, gap]) => { const s = sizeOf(S, sp); x += gap; const it = { k, sp, f, x, w: s.w, h: s.h }; x += s.w; h = Math.max(h, s.h); return it; });
  return { items, w: x, h };
}
// Which way a group faces: into the side of its card with more room; in the
// middle, the way the next walk goes.
function facesRight(x, w, l, r, side) {
  const left = x - l, right = r - x - w;
  return Math.abs(right - left) < 24 ? side > 0 : right > left;
}
// Who walks in a moving scene, leader first (a horse ahead of what it pulls); without cards (edge) also who
// stands for the hour.
function walkers(scene, phone, n) {
  // the driver sits on the wagon's box: two pairs fit one card with the wagon
  const team = phone ? ["pair", "wagon"] : ["pair", "pair", "wagon"];
  if (scene === "einzug") return n % 2 ? (phone ? ["horse", "carriage", "horn"] : ["horse", "carriage", "horn", "drum"]) : ["kindl", ...team];
  if (scene === "homeward") return n % 2 ? ["man", "woman"] : team;
  if (scene === "column") return phone ? ["horn", "woman", "man", "thrower"] : ["horn", "drum", "woman", "man", "maid", "lad", "thrower"];
  if (scene === "flags" && n % 2) return ["drum", "maid", "lad"];
  return {
    asleep: ["driver", "horse"], dress: ["driver", "horse"], unharness: ["driver", "horse"], stable: ["driver", "horse"], brushing: ["thrower"],
    gather: ["woman", "man", "horn"], flags: ["horn", "man", "woman", "thrower"], goinghome: ["horn", "man", "woman", "thrower"], lights: ["woman", "man"],
  }[scene];
}

// ---- what a figure wears
const BEASTS = { horse: 1, pair: 1, kindl: 1 };
const PEOPLE = (k) => !!WHO[k];
// The flag's box on the thrower (facing right): held, its pole in the back
// hand (column 2); raised, its pole in the raised hand (column 10, frame 6),
// the cloth above his hat.
const UMBRELLA_AT = [-10, -22], FLAG_AT = [-22, -14], RAISED_AT = [-6, -24];
function dress(X, el, kind, o = {}) {
  const { run, S, P, look } = X, sp = S[kind];
  if (kind === "kindl") { // she rides at a walk, hood up: no hurry, no slip
    if (P.wet) run.wear(el, S.habit, null, null, "cape");
    if (P.snow) run.wear(el, S.kindlSnow, null, null, "snow");
    LOOKS.dress(run, el, { ...look, acc: null, sweat: false, breath: false }, { glow: 70 });
  } else if (kind === "horse" || kind === "pair") {
    if (kind === "horse" && P.wet && !o.pass) run.wear(el, S.sheet, null, null, "sheet"); // the stable sheet: not in harness
    if (P.snow) run.wear(el, S[kind + "Snow"], null, null, "snow");
  } else if (kind === "wagon") {
    if (P.wet) run.wear(el, S.cover, null, null, "cover");
    if (P.snow) run.wear(el, S.wagonSnow, null, null, "snow");
    if (P.lamps) { run.wear(el, S.lantern, -4, 16, "lantern"); run.glow(el, 34, 3, 23); }
  } else if (PEOPLE(kind)) {
    const bareHead = kind === "thrower" || o.plays || kind === "driver";
    if (kind === "driver" && P.wet) run.wear(el, S.cape, null, null, "cape");
    LOOKS.dress(run, el, look, {
      umbrella: bareHead ? null : UMBRELLA_AT, strips: { snow: S.personSnow, shades: S.personShades }, glow: 60, mouth: [3, 9], brow: [3, 8],
    });
    if (o.plays) wearFrame(el, S[o.plays === "horn" ? "cornet" : "tabor"], o.plays === "horn" ? 16 : 10, o.plays === "horn" ? 14 : 20, o.plays);
  }
  if (BEASTS[kind] && P.cold) follow(run, el, breather(run, [[sp.w / 2 - 6, kind === "kindl" ? 20 : 8]], { every: 1500 }), 150);
}
// The pairs of horses are the actor the self-test looks for.
const TEAM = { name: "team" };
// One walking figure of the cast (its data-sf-actor: its kind, "team" for a
// pair). o: pass (in a passing line: a horse in harness wears no stable
// sheet), speed (px/s: the walk cycles follow it; a wheel's two frames are
// an eighth of a turn apart, 5.5 px of rolling on its 44 px rim).
function figure(X, C, kind, o = {}) {
  const { S } = X, who = kind, plays = kind === "horn" ? "horn" : kind === "drum" ? "drum" : null;
  const sp = S[who], wheels = who === "wagon" || who === "carriage", k = 66 / (o.speed || 66);
  const cycle = wheels ? Math.round((11 / (o.speed || 66)) * 1000) : Math.round((BEASTS[who] ? 760 : 520) * k);
  return C.actor(sp, who === "pair" ? TEAM.name : who, { n: wheels ? 2 : 4, cycle, dress: (el) => dress(X, el, who, { plays, pass: o.pass }) });
}

// ---- decorations
const hidden = (d, k) => (d.data.hide || "").split(" ").includes(k);
// The pieces of the group shown now, by what the date and weather say: water
// stands by the horses in the warmth; who has left stays away.
function shows(X, k) {
  const { P, W } = X;
  if (W.gone.includes(k)) return false;
  if (k === "bucket") return P.warm;
  if (k === "hay") return !!W.hay;
  if (k === "collar") return !!W.collar;
  return true;
}
function itemHtml(X, it, x, y, right) {
  const { S, P } = X, flip = !right, at = (sp, f = it.f) => frameHtml(S[sp], f, x, y, { flip });
  const f = it.k === "wagon" && !P.decked && !X.W.decked ? 2 : it.f;
  let h = frameHtml(S[it.sp], f, x, y, { flip, attrs: `data-k="${it.k}"` });
  const pin = (name, dx, dy, look) => frameHtml(S[name], 0, x + (right ? dx : it.w - dx - S[name].w), y + dy, { flip, attrs: `data-on="${it.k}" data-weather="${look || name}"` });
  if (it.sp === "horse") {
    if (P.wet) h += at("sheet", f);
    if (P.snow) h += at("horseSnow", f);
  } else if (it.sp === "pair") { if (P.snow) h += at("pairSnow", f); } else if (it.sp === "wagon") {
    if (P.wet) h += at("cover", f);
    if (P.snow) h += at("wagonSnow", f);
    if (P.lamps) h += pin("lantern", -4, 16) + steadyGlowHtml(34, x + (right ? 3 : it.w - 3), y + 23, { opacity: 0.4 });
  } else if (PEOPLE(it.sp)) {
    if (it.sp === "driver" && P.wet) h += at("cape");
    if (P.snow) h += at("personSnow");
    if (P.hot) h += at("personShades");
    if (it.k === "horn") h += pin("cornet", 16, 14, "cornet");
    else if (P.wet && it.sp !== "thrower" && it.sp !== "driver") h += imgHtml(sharedArt().umbrella, x + (right ? UMBRELLA_AT[0] : it.w - UMBRELLA_AT[0] - sharedArt().umbrella.w), y + UMBRELLA_AT[1], { attrs: `data-on="${it.k}" data-weather="umbrella"` });
  } else if (it.sp === "lantern") h += steadyGlowHtml(40, x + it.w / 2, y + it.h / 2, { opacity: P.lamps ? 0.45 : 0.25 });
  return h;
}
function groupDecor(X) {
  const { run, S, P, W } = X, L = layout(S, P.scene);
  return run.decorate({
    id: "fm-group", zone: "centre-top", at: 0.3, w: L.w, h: L.h, inset: 8, sink: 2,
    data: { cards: new Set(), hide: "", scene: P.scene },
    pick: (cards, d) => {
      const top = byTop(cards, () => true)[0];
      const r = keepChoice(cards, d.data.cards, 1, (c) => c.width >= L.w + 16 && c.el !== (top && top.el));
      return r.length ? r : keepChoice(cards, d.data.cards, 1, (c) => c.width >= L.w + 16);
    },
    draw: (box) => {
      const right = facesRight(box.x, box.w, box.card.l, box.card.r, W.side);
      box.el.innerHTML = L.items.filter((it) => !hidden(box, it.k) && shows(W.X, it.k))
        .map((it) => itemHtml(W.X, it, right ? it.x : L.w - it.x - it.w, L.h - it.h, right)).join("");
    },
    grow: fadeIn,
  });
}
function wheelDecor(X) {
  const { run, S, W } = X, sp = S.wheel;
  return run.decorate({
    id: "fm-wheel", zone: "centre-top", at: 0.85, w: sp.w, h: sp.h, inset: 6, sink: 2,
    data: { cards: new Set() },
    // a card of its own, never the group's; with no free card, no wheel
    pick: (cards, d) => {
      const g = firstBox(W.group), taken = g && g.card.el;
      const r = keepChoice(cards, d.data.cards, 1, (c) => c.el !== taken && c.width >= sp.w + 16);
      return r.length && r[0].el !== taken ? r : [];
    },
    draw: (box) => {
      const P = W.X.P, from = P.lit ? 4 : 0;
      box.el.innerHTML = (P.lit ? steadyGlowHtml(sp.w, sp.w / 2, sp.w / 2, { opacity: 0.25 }) : "") + frameHtml(sp, from, 0, 0, { attrs: "data-wheel" });
      run.loop(box.el.querySelector("[data-wheel] img"), sp.w, P.turn, 4, from);
    },
    grow: fadeIn,
  });
}
const redraw = (d) => { if (propLive(d)) DECOR.redraw(d); };
function setHide(X, keys) {
  const d = X.W.group;
  if (propLive(d) && d.data.hide !== keys) { d.data.hide = keys; DECOR.redraw(d); }
}
// The group's box and card for a scene now, or null.
function stage(X) {
  const d = X.W.group, b = propLive(d) && firstBox(d);
  if (!b) return null;
  const c = DECOR.forPass(X.run.owner).find((k) => k.el === b.card.el);
  if (!c) return null;
  const L = layout(X.S, X.P.scene), right = facesRight(b.x, b.w, c.l, c.r, X.W.side), dir = right ? 1 : -1;
  const y = c.top - (c.cap ? 2 : 0);
  // the free room in front of the group, up to the card's end or the wheel
  let end = right ? c.r - 4 : c.l + 4;
  const front = right ? b.x + b.w : b.x, w = firstBox(X.W.wheel);
  if (w && w.card.el === c.el && (w.x - front) * dir >= 0) end = right ? Math.min(end, w.x - 4) : Math.max(end, w.x + w.w + 4);
  const spot = (k) => { const it = L.items.find((i) => i.k === k); return { it, x: b.x + (right ? it.x : b.w - it.x - it.w) + it.w / 2 }; };
  return { c, b, L, right, dir, y, front, end, room: (end - front) * dir, leg: { c, x0: c.l + 4, x1: c.r - 4, y }, spot };
}

// ---- the sequences
// A piece of the group comes alive where it stands.
function take(X, C, G, k) {
  const { it, x } = G.spot(k), a = figure(X, C, k === "horn" ? "horn" : it.sp);
  C.place(a, x, G.y, G.dir);
  C.pose(a, it.f, G.dir);
  a.el.style.opacity = "1";
  return a;
}
// The group's card scene: script(C, G), the taken pieces back afterwards.
async function onStage(X, script) {
  const G = stage(X);
  if (!G) return edge(X);
  const ok = await castPass(X.run, { side: G.dir, legs: [G.leg], jump: 1 }, (C) => script(C, G));
  setHide(X, "");
  return ok;
}
// Someone comes to the front of the group from the free end, acts facing it
// and goes back. → false when there is no room.
async function visit(X, C, G, kind, act, o = {}) {
  const sp = X.S[kind === "horn" ? "horn" : kind];
  if (G.room < sp.w + 14) return false;
  const stop = G.front + G.dir * (10 + sp.w / 2), from = G.end - G.dir * (sp.w / 2);
  const a = figure(X, C, kind, o), x0 = (from - stop) * G.dir > 0 ? from : stop;
  if (o.hold) a.held = hold(X, a, o.hold);
  await $(C.drop(a, G.leg, x0, -G.dir));
  if (Math.abs(x0 - stop) > 2) await $(C.walk(a, G.leg, stop));
  C.pose(a, 3, -G.dir);
  await act(a);
  C.pose(a, 3, G.dir);
  if (Math.abs(x0 - a.x) > 2) await $(C.walk(a, G.leg, x0));
  await $(C.exit(a, G.dir));
  return true;
}
const AT_HAND = { brush: [20, 16], garland: [6, 18], lantern: [22, 22], furled: FLAG_AT, flag: FLAG_AT };
// Something put in a figure's hand (a wearFrame box; remove() takes it away).
function hold(X, a, what) {
  const at = AT_HAND[what], flag = what === "flag" || what === "furled";
  const el = wearFrame(a.el, X.S[flag ? "flag" : what], at[0], at[1], flag ? "flag" : what, what === "furled" ? 2 : flag ? X.P.flag : 0);
  if (what === "flag" && X.P.flutter) X.run.loop(el.querySelector("img"), X.S.flag.w, 700, 2, 0); // the cloth flutters in the wind
  if (what === "lantern") X.run.glow(a.el, 30, 27, 28);
  return el;
}
// The flag thrown straight up from the thrower's raised hand and caught: the
// held flag goes up with the arm (pole in the raised hand), leaves from
// there and comes back there, the way it was seen (mirrored facing left).
async function toss(X, C, a, c) {
  const { S, P } = X, pin = a.el.querySelector('[data-look="flag"]');
  const lift = Math.round(Math.max(6, Math.min(46, c ? c.room - 66 : 46)) * P.toss);
  const up = wearFrame(a.el, S.flag, RAISED_AT[0], RAISED_AT[1], "raised", P.flag);
  if (P.flutter) X.run.loop(up.querySelector("img"), S.flag.w, 700, 2, 0);
  C.pose(a, 6);
  if (pin) pin.style.visibility = "hidden";
  try {
    await $(C.wait(250));
    const at = onActor(a, [RAISED_AT[0] + S.flag.w / 2, RAISED_AT[1] + S.flag.h]);
    up.style.visibility = "hidden";
    await $(C.toss(a.d > 0 ? S.flag : S.flagLeft, P.flag, at, at, lift, 1100, { attrs: `data-sf-tied="" data-flag="${a.d}"` }));
    up.style.visibility = "";
    await $(C.wait(300));
  } finally {
    up.remove();
    if (pin) pin.style.visibility = "";
    C.pose(a, 3);
  }
  return true;
}
// The card element a decoration stands on now, or null.
const cardOf = (d) => { const b = propLive(d) && firstBox(d); return b ? b.card.el : null; };
// The cards a walk of people goes over: not the group's or the wheel's,
// while there are others.
function passRoute(X) {
  const all = DECOR.forPass(X.run.owner).filter((c) => c.r - c.l >= 160);
  const g = cardOf(X.W.group), w = cardOf(X.W.wheel);
  const cards = [all.filter((c) => c.el !== g && c.el !== w), all.filter((c) => c.el !== w), all].find((l) => l.length);
  if (!cards) return null;
  const long = (legs) => legs.reduce((n, L) => n + Math.abs(L.x1 - L.x0), 0); // the longest of a few: wide cards first
  const legs = cards.length > 1 ? routeVia(X.run, { cards, side: X.W.side, max: 2, room: 44, tries: 8, enough: Infinity, score: long }) : null;
  return legs || [cardLeg(cards[0], X.W.side, 26)];
}
// A decoration faded out (500 ms, awaited) and held hidden, or back in.
async function fadeAway(run, g) {
  if (!g || g.style.opacity === "0") return;
  const a = run.fx(g, [{ opacity: 1 }, { opacity: 0 }], { duration: 500, fill: "forwards" });
  await a.finished.catch(() => {});
  g.style.opacity = "0";
  a.cancel();
}
function fadeBack(run, g) {
  if (!g || g.style.opacity !== "0") return;
  g.style.opacity = "";
  run.fx(g, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
}
// The standing group and the wheel fade out only when a pass goes over their
// card (els: the card elements it uses). → a function that brings them back,
// or null when a scroll or a dialog came during the fade (no pass now).
async function clearFor(X, els) {
  const { run, W } = X, on = (d) => (els.includes(cardOf(d)) ? d : null), g = on(W.group), w = on(W.wheel);
  await Promise.all([g && fadeAway(run, g.g), w && fadeAway(run, w.g)]);
  const back = () => {
    if (w && propLive(w)) fadeBack(run, w.g);
    if (g) { setHide(X, ""); if (propLive(W.group)) fadeBack(run, W.group.g); }
  };
  if (run.dead || !run.calm()) { back(); return null; }
  if (g) setHide(X, GROUPS[X.P.scene].map((it) => it[0]).join(" "));
  return back;
}
// How far behind the leader each of a line walks, centre to centre (a wagon
// or carriage close behind the horses that pull it, its pole at them), and
// the whole line end to end, px. S: sprite sizes. → { backs, span }.
function lineOf(S, kinds) {
  let back = 0;
  const backs = kinds.map((k, i) => {
    if (!i) return 0;
    const p = kinds[i - 1], w = S[k].w;
    back += (S[p].w + w) / 2 + (p === k && k === "pair" ? -2 : k === "wagon" ? -2 : k === "carriage" ? -10 : PEOPLE(k) || w < 34 ? 12 : 8);
    return back;
  });
  return { backs, span: back + S[kinds[0]].w / 2 + S[kinds[kinds.length - 1]].w / 2 };
}
// A line with horses or wheels in it rolls along one card and never jumps.
const rolls = (kinds) => kinds.some((k) => BEASTS[k] || k === "wagon" || k === "carriage");
const ROLL_ROOM = 80; // px the whole line walks at the least
// The card such a line rolls along: the widest that holds it whole with
// ROLL_ROOM to walk, off the group's and the wheel's cards while another
// will do. → the card, or null.
function rollCard(X, span) {
  const cards = DECOR.forPass(X.run.owner).filter((c) => c.r - c.l - 12 >= span + ROLL_ROOM);
  const g = cardOf(X.W.group), w = cardOf(X.W.wheel);
  const list = [cards.filter((c) => c.el !== g && c.el !== w), cards.filter((c) => c.el !== w), cards].find((l) => l.length);
  if (!list) return null;
  const most = list.reduce((m, c) => Math.max(m, c.r - c.l), 0), widest = list.filter((c) => c.r - c.l === most);
  return widest[Math.floor(X.n / 2) % widest.length];
}
// Notes rise from the horn and the drum while they walk.
function music(X, C, list) {
  return (async () => {
    for (;;) {
      if (!(await C.wait(1500)) || C.done) return;
      for (const m of list) {
        if ((m.kind !== "horn" && m.kind !== "drum") || !m.moving) continue;
        const at = onActor(m.a, [m.a.w + (X.P.fog ? 14 : 2), 10]);
        C.toss(X.S.note, 0, at, { x: at.x + m.a.d * 16, y: at.y - 12 }, 4, 1100, { attrs: 'data-sf-tied="" data-note' });
      }
    }
  })();
}
// The whole line fades in on its card, the Kindl or the horse ahead and what
// they draw close behind, walks half the card, halts a moment, walks on to
// its end and fades out there: seen together all the way. → null when no
// card holds it.
async function rollPast(X, kinds, o) {
  const { run, S, P, W } = X, line = lineOf(S, kinds), c = rollCard(X, line.span);
  if (!c) return null;
  const speed = 48 * (o.calm ? Math.min(1, P.pace) : P.pace), d = W.side, L = cardLeg(c, d, 6), half = S[kinds[0]].w / 2;
  const lead0 = L.x0 + d * (line.span - half), lead1 = L.x1 - d * half, mid = Math.round((lead0 + lead1) / 2);
  const back = await clearFor(X, [c.el]);
  if (!back) return false;
  const all = (r) => r.every(Boolean);
  const ok = await castPass(run, { side: d, legs: [L], speed }, async (C) => {
    const list = kinds.map((kind, i) => ({ kind, i, back: line.backs[i], a: figure(X, C, kind, { pass: true, speed }) }));
    const stand = (m) => C.pose(m.a, PEOPLE(m.kind) ? 3 : 0, d);
    const fade = (from, to) => Promise.all(list.map((m) => C.move(m.a.el, [{ ...C.at(m.a, m.a.x, L.y), opacity: from }, { ...C.at(m.a, m.a.x, L.y), opacity: to }], 600))).then(all);
    list.forEach((m) => { m.a.el.style.opacity = "0"; C.place(m.a, lead0 - d * m.back, L.y, d); stand(m); });
    await $(fade(0, 1));
    list.forEach((m) => { m.a.el.style.opacity = "1"; });
    const tune = music(X, C, list);
    const go = async (x) => {
      list.forEach((m) => { m.moving = true; });
      const r = all(await Promise.all(list.map((m) => C.walk(m.a, L, x - d * m.back, speed))));
      list.forEach((m) => { m.moving = false; if (r) stand(m); });
      return r;
    };
    try {
      await $(go(mid));
      await $(C.wait(1800));
      await $(go(lead1));
      await $(C.wait(400));
      await $(fade(1, 0));
      list.forEach((m) => { m.a.el.style.opacity = "0"; });
    } finally {
      C.done = true;
      await tune;
    }
    return true;
  });
  back();
  return ok;
}
// A line of walkers, one after another: with horses or wheels along one card
// (rollPast); people over the cards; along the bottom without cards.
async function procession(X, kinds, o = {}) {
  if (!o.edge && rolls(kinds)) {
    const r = await rollPast(X, kinds, o);
    if (r !== null) return r;
    o = { ...o, edge: true };
  }
  const { run, S, P, W } = X, legs = o.edge ? null : passRoute(X);
  const speed = 66 * (o.calm ? Math.min(1, P.pace) : P.pace), line = lineOf(S, kinds);
  const back = await clearFor(X, legs ? legs.map((L) => L.c.el) : []);
  if (!back) return false;
  const ok = await castPass(run, { side: W.side, legs, speed, jump: 1 }, async (C) => {
    const list = kinds.map((kind, i) => {
      const a = figure(X, C, kind, { pass: true });
      if (kind === "thrower") hold(X, a, o.furled ? "furled" : "flag");
      return { a, kind, i, lag: (line.backs[i] / speed) * 1000 };
    });
    // one not yet on its way is not yet seen
    for (const m of list) {
      m.a.el.style.visibility = "hidden";
      C.wait(m.lag + 90).then((go) => { if (go) m.a.el.style.visibility = ""; });
    }
    const tune = music(X, C, list);
    const toPass = legs || [], stops = o.toss ? (legs ? toPass.map((L, k) => ({ leg: k, x: (L.x0 + L.x1) / 2 })) : [{ leg: 0, x: innerWidth / 2 }]) : [];
    stops.forEach((s) => Object.assign(s, {
      who: (m) => m.kind === "thrower",
      action: (m) => safe(() => toss(X, C, m.a, legs && legs[s.leg].c)),
    }));
    const done = await groupPass(C, legs, list, {
      side: W.side, lag: (i, m) => m.lag, stops, spot: (s) => ({ leg: s.leg, x: s.x }),
      slip: X.look.slip && o.slip ? { who: (m) => m.kind === "woman" || m.kind === "man", frame: 0, by: 12 } : null,
    });
    C.done = true;
    await tune;
    return done;
  });
  back();
  return ok;
}
// Without a card for the group: the hour's figures along the bottom edge.
const edge = (X) => procession(X, walkers(X.P.scene, X.phone, X.n), { edge: true, furled: X.P.scene === "brushing" || X.P.scene === "goinghome", toss: X.P.scene === "column" || X.P.scene === "flags" });

// Who has left the hour's group now: kept in W and in the diary at once, so
// that a new window carries on from it.
function setGone(X, list) {
  X.W.gone = list;
  diaryMark(X.D, "gone", { ...(X.D.st.gone || {}), [X.P.scene]: [...list] });
}
// Pieces of the group leave along the card, the front one first; the rest
// stay. Who has left stays away (W.gone, the diary's "gone") until the next
// repeat brings them back walking in.
function goOff(X, keys, o = {}) {
  const { W } = X;
  if (keys.every((k) => W.gone.includes(k))) return comeBack(X, keys, o);
  return onStage(X, async (C, G) => {
    const list = keys.map((k) => take(X, C, G, k));
    if (o.furled) list.forEach((a, i) => keys[i] === "thrower" && hold(X, a, "furled"));
    setHide(X, keys.join(" "));
    await Promise.all(list.map(async (a, i) => {
      await $(C.wait(i * 700 + 600));
      const stop = G.end - (G.dir * a.w) / 2;
      if ((stop - a.x) * G.dir > 2) await $(C.walk(a, G.leg, stop, 60 * X.P.pace));
      await $(C.exit(a, G.dir));
      setGone(X, [...W.gone, keys[i]]);
    }));
    await $(C.wait(1200));
  });
}
// The ones who left come back from the free end, the back one first, each
// to its own place, and stand as before.
function comeBack(X, keys, o = {}) {
  const { W } = X;
  return onStage(X, async (C, G) => {
    setHide(X, keys.join(" "));
    await $(C.wait(800));
    await Promise.all([...keys].reverse().map(async (k, i) => {
      const { it, x } = G.spot(k), a = figure(X, C, k === "horn" ? "horn" : it.sp);
      if (o.furled && k === "thrower") hold(X, a, "furled");
      const from = G.end - (G.dir * a.w) / 2, x0 = (from - x) * G.dir > 0 ? from : x;
      a.el.style.visibility = "hidden";
      await $(C.wait(i * 1800));
      a.el.style.visibility = "";
      await $(C.drop(a, G.leg, x0, -G.dir));
      if (Math.abs(x0 - x) > 2) await $(C.walk(a, G.leg, x, 60 * X.P.pace));
      C.pose(a, it.f, G.dir);
      setGone(X, W.gone.filter((g) => g !== k)); // back in its place
    }));
    await $(C.wait(1500));
  });
}
const PLAY = {
  asleep: (X) => onStage(X, async (C, G) => {
    const a = take(X, C, G, "man");
    setHide(X, "man");
    const home = a.x;
    await $(C.wait(1500));
    await $(C.walk(a, G.leg, home - G.dir * 5, 20));
    await $(C.hold([[a, [4, 3], -G.dir]], 5000, 700));
    await $(C.walk(a, G.leg, home, 20));
    C.pose(a, 3, G.dir);
    await $(C.wait(2000));
  }),
  dress: (X) => onStage(X, async (C, G) => {
    const a = take(X, C, G, "man");
    setHide(X, "man");
    const brush = hold(X, a, "brush");
    await $(C.hold([[a, [4, 3], G.dir]], 3600, 450));
    brush.remove();
    C.pose(a, 3, G.dir);
    if (X.W.decked || X.P.decked) return $(C.wait(2000));
    const hang = async (m) => {
      await $(C.hold([[m, 4]], 1400));
      m.held.remove();
      X.W.decked = true;
      redraw(X.W.group);
      diaryMark(X.D, "decked");
      await $(C.hold([[m, 3]], 900));
    };
    if (!(await visit(X, C, G, "man", hang, { hold: "garland" }))) {
      X.W.decked = true;
      redraw(X.W.group);
      diaryMark(X.D, "decked");
    }
    await $(C.wait(1500));
  }),
  einzug: (X) => procession(X, walkers("einzug", X.phone, X.n), { calm: true }),
  homeward: (X) => procession(X, walkers("homeward", X.phone, X.n), { calm: !(X.n % 2) }),
  unharness: (X) => goOff(X, ["man", "horse"]),
  stable: (X) => onStage(X, async (C, G) => {
    const a = take(X, C, G, "man");
    setHide(X, "man");
    await $(C.wait(800));
    // what is done stays done: once hay and collar are out he strokes the horse
    if (X.W.hay && X.W.collar) await $(C.hold([[a, [4, 3], -G.dir]], 5000, 700));
    if (!X.W.hay) {
      await $(C.hold([[a, [4, 3], -G.dir]], 2800, 500));
      X.W.hay = true;
      redraw(X.W.group);
      diaryMark(X.D, "hay");
      await $(C.hold([[a, 3, -G.dir]], 1600));
    }
    if (!X.W.collar) {
      await $(C.hold([[a, 6, -G.dir]], 1200));
      X.W.collar = true;
      redraw(X.W.group);
      diaryMark(X.D, "collar");
    }
    await $(C.hold([[a, 3, G.dir]], 2500));
  }),
  brushing: (X) => onStage(X, async (C, G) => {
    const a = take(X, C, G, "thrower");
    setHide(X, "thrower");
    const brush = hold(X, a, "brush");
    await $(C.hold([[a, [6, 4], -G.dir]], 4000, 500));
    brush.remove();
    await $(C.hold([[a, [3, 4], -G.dir]], 3000, 900));
    await $(C.hold([[a, 3, G.dir]], 2000));
  }),
  gather: (X) => onStage(X, async (C, G) => {
    const keys = ["woman", "man", "horn"], list = keys.map((k) => take(X, C, G, k));
    setHide(X, keys.join(" "));
    await $(C.wait(1000));
    const greet = async (m) => {
      await $(C.hold([...list.map((a) => [a, 5, G.dir]), [m, 5]], 1200));
      await $(C.hold([...list.map((a) => [a, 3, G.dir]), [m, 3]], 1800));
    };
    if (!(await visit(X, C, G, "thrower", greet, { hold: "flag" }))) await greet(list[0]);
    await $(C.wait(1200));
  }),
  column: (X) => procession(X, walkers("column", X.phone, X.n), { toss: true, slip: true }),
  flags: (X) => (X.n % 2 ? procession(X, walkers("flags", X.phone, X.n)) : onStage(X, async (C, G) => {
    const a = take(X, C, G, "thrower"), pair = ["man", "woman"].map((k) => take(X, C, G, k));
    hold(X, a, "flag");
    setHide(X, "thrower man woman");
    for (let k = 0; k < 3; k++) { await toss(X, C, a, G.c); await $(C.wait(500)); }
    await $(C.hold([[pair[0], [3, 5], G.dir], [pair[1], [5, 3], -G.dir]], 2400, 600));
    pair.forEach((m) => C.pose(m, 3, G.dir));
    await $(C.wait(800));
  })),
  goinghome: (X) => goOff(X, ["horn", "man", "woman", "thrower"], { furled: true }),
  lights: (X) => onStage(X, async (C, G) => {
    const pair = ["woman", "man"].map((k) => take(X, C, G, k));
    setHide(X, "woman man");
    await $(C.wait(1200));
    const step = Math.min(90, G.room - 8);
    if (X.n % 2) await visit(X, C, G, "lad", async (m) => { await $(C.hold([[m, 5], [pair[1], 5]], 1200)); C.pose(pair[1], 3); }, { hold: "lantern" });
    else if (step > 12) {
      for (const d of [G.dir, -G.dir]) {
        await Promise.all(pair.map((a) => $(C.walk(a, G.leg, a.x + d * step, 34))));
        pair.forEach((a) => C.pose(a, 3, d));
        await $(C.wait(1500));
      }
      pair.forEach((a) => C.pose(a, 3, G.dir));
    } else await $(C.hold([[pair[0], [3, 5], G.dir], [pair[1], [5, 3], -G.dir]], 3000, 700));
    await $(C.wait(1000));
  }),
};

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), D = diaryOf(run, "fmDate"), P = plan(ctx, D.st);
  const W = run.fm || (run.fm = { n: 0, turn: 0, gone: [] });
  if (W.scene !== P.scene) {
    if (W.group) await DECOR.retire(W.group);
    // a new window carries on from what the date has seen
    Object.assign(W, { scene: P.scene, n: 0, group: null, hay: P.hay, collar: P.collar, decked: false, gone: P.gone });
  }
  W.side = P.scene === "homeward" ? -1 : W.turn++ % 2 ? -1 : 1;
  const X = { run, S, P, D, W, n: W.n++, phone: innerWidth < 600, look: LOOKS.of(ctx) };
  W.X = X;
  const key = [P.wet, P.snow, P.hot, P.warm, P.lamps, P.lit, P.turn, P.decked].join();
  if (!propLive(W.group)) W.group = groupDecor(X);
  if (!propLive(W.wheel)) W.wheel = wheelDecor(X);
  else if (W.key !== key) redraw(W.wheel);
  if (W.key !== key) redraw(W.group);
  W.key = key;
  if (!(await run.settle(1500))) return;
  await PLAY[P.scene](X);
  await run.sleep(1500);
}

defineSeason({
  id: "festzug-muenchen-de",
  name: "Münchner Festzug",
  since: "0.3.3",
  cultures: ["germany"],
  date: DATE.weekdayOnOrAfter(9, 16, 6, 2), // the Saturday after 15 September and the Sunday
  region: ["Bavaria"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the team", select: '[data-sf-actor="team"]' },
    decor: { name: "the big wheel", id: "fm-wheel", min: 1 },
  },
  internals: { ART, sprites, plan, sceneOf, SCENES, GROUPS, WHO, layout, facesRight, walkers, lineOf, rolls, ROLL_ROOM, FLAG_AT, RAISED_AT },
});
} // end of the show's own code
}

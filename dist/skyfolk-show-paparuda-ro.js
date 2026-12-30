// Skyfolk 0.3.5, show file "paparuda-ro": built from src/seasons/paparuda-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.5";
export const id = "paparuda-ro";
export const helpers = ["route","spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, PARTS, actorAt, arcFrames, breather, byTop, cardSpots, castPass, defineSeason, dots, edgeLeg, flyby, follow, fr, frameHtml, glowHtml, grid, groupPass, imgHtml, lazyArt, legDir, line, orthodoxEaster, out, platforms, puff, px, route, routeStops, routeVia, setFrame, snowTop, spotFrame, stamp, sweat, wearFrame } = K;
{ // the show's own code
// paparuda-ro: Paparuda, the rain-calling dance (third Thursday after Orthodox Easter): leaves cut and buckets filled on the eve, a leaf-clad child doused at every house on the day, the gifts shared after.
//
// A small story over three days (Muntenia, Oltenia, Dobrogea; the folk
// custom only: no deity, no song text, the dancer a plain village child):
//   lead  (Wednesday)  green boz plants stand on two card corners and empty
//                      buckets on other cards. A child and a friend with a
//                      small pail cut the leaves (dawn, morning) and fill the
//                      buckets (morning, afternoon). At night the child walks
//                      alone with a lantern and looks into a full bucket; at
//                      dusk everything is ready and the pair walk home.
//   day   (Thursday)   villagers stand on the cards with buckets, a spare one
//                      beside each. The dancer, in green leaves tied above
//                      the head and hanging down to the knees like a cone,
//                      over a white shirt, leads two or three clapping
//                      friends; at each house the dancer whirls, the
//                      villager swings and throws (a small slow splash), the
//                      dancer shakes the water off, the friends cheer, and
//                      now and then a gift goes into the friend's pail. Dawn:
//                      the friends dress the dancer in leaves first. Dusk: the
//                      leaves come off and float away along the bottom of the
//                      screen. Night: by lantern, one dousing.
//   after (Friday)     buckets drying upside down, day-old leaves on the
//                      cards; the child (one leaf left in the hair) and a
//                      friend share out the gifts; at dawn and dusk the last
//                      leaves float by.
// Weather: rain means it worked (nothing is thrown, the villagers wear their
// buckets as rain hats, the dancer alone has no umbrella and dances a
// thank-you); a storm: no villagers, everyone hurries, no stops; snow: the
// buckets hold snow and a white puff lands on the dancer; freezing: the
// water comes out as a block of ice; cold: a sprinkle and a shiver; heat: a
// second bucket; fog and night: lamps at the villagers' feet and a glow.

// ---- art
const PP_PAL = {
  ...PAL,
  E: "#7ccc52", // young leaf, light green
  G: "#2f7a34", // leaf shadow, dark green
  h: "#b9c98a", // a leaf a day old
  c: "#e8d9a8", // straw hat
  L: "#fff2b0", // lantern light
};
const B14 = ".".repeat(14), B12 = ".".repeat(12);
const hop = (f) => [...f.slice(1), ".".repeat(f[0].length)]; // one pixel up (a skip)

// The child (the dancer's body), 14 × 18, seen from the side facing right:
// short brown hair, skin s, a knee-length white shirt, bare feet. Neither
// clearly a girl nor a boy. HEADROOM clear rows go on top of every frame for
// the leaves tied above the head: UP px that places on the body are lower.
const CH_HEAD = {
  side: [B14, ".....bbbb.....", "....bbbbbb....", "....bbbsss....", "....bbssks....", "....bssssss...", ".....ssss....."],
  up: [B14, ".....bbbb.....", "....bbbbss....", "....bbbsks....", "....bbsssss...", "....bssss.....", ".....ssss....."],
  front: [B14, ".....bbbb.....", "....bbbbbb....", "....bssssb....", "....skssks....", "....ssssss....", ".....ssss....."],
  back: [B14, ".....bbbb.....", "....bbbbbb....", "....bbbbbb....", "....bbbbbb....", "....sbbbbs....", ".....ssss....."],
};
const CH_TORSO = {
  down: [".....nnnn.....", "....nnnnnn....", "....wnnnnnn...", "....wnnnnns...", "....wnnnnn....", "....wnnnnn....", "....wwnnnn...."],
  plain: [".....nnnn.....", "....nnnnnn....", "....wnnnnn....", "....wnnnnn....", "....wnnnnn....", "....wnnnnn....", "....wwnnnn...."],
  out: [".....nnnn.....", ".snnnnnnnnnns.", "....wnnnnn....", "....wnnnnn....", "....wnnnnn....", "....wnnnnn....", "....wwnnnn...."],
  whirl: [".....nnnn.....", ".snnnnnnnnnns.", "....wnnnnn....", "....wnnnnn....", "....wnnnnn....", "...wnnnnnnn...", "..wwnnnnnnnn.."],
  hug: [".....nnnn.....", "....nnnnnn....", "....wsssss....", "....wnnnnn....", "....wnnnnn....", "....wnnnnn....", "....wwnnnn...."],
};
const CH_LEGS = {
  stand: [".....ss.ss....", ".....ss.ss....", ".....ss.ss....", ".....sss.sss.."],
  stride: [".....ss..ss...", "....ss...ss...", "....ss....ss..", "...sss....sss."],
  kneeF: [".....ss.ssss..", ".....ss...ss..", ".....ss.......", ".....sss......"],
  kneeB: [".....ss.ss....", "...sss..ss....", "...ss...ss....", "........sss..."],
  tuck: ["....ss..ss....", "...ss....ss...", B14, B14],
  apart: ["....ss..ss....", "....ss..ss....", "...ss....ss...", "...ss....ss..."],
};
// arms raised beside the head (hands at row 1)
const armsUp = (f, l = 3, r = 10) => dots(f, [[l, 1, "s"], [r, 1, "s"], ...[2, 3, 4, 5, 6, 7].flatMap((y) => [[l, y, "n"], [r, y, "n"]])]);
const chBody = (h, t, l) => [...CH_HEAD[h], ...CH_TORSO[t], ...CH_LEGS[l]];
// 0–3 the skipping dance step (knees high on 1 and 3), 4 jump, 5 slip (arms
// out), 6–7 the whirl (arms wide, from the front, then turned), 8 arms up,
// face to the sky, 9 a shiver (arms hugged).
const HEADROOM = 4, UP = HEADROOM * 2;
const CHILD = [
  chBody("side", "down", "stride"), hop(chBody("side", "down", "kneeF")), chBody("side", "down", "stand"), hop(chBody("side", "down", "kneeB")),
  hop(armsUp(chBody("side", "plain", "tuck"))), chBody("side", "out", "apart"),
  chBody("front", "whirl", "apart"), chBody("back", "whirl", "apart"),
  armsUp(chBody("up", "plain", "stand")), chBody("side", "hug", "stand"),
].map((f) => [...Array(HEADROOM).fill(B14), ...f]);
const FRAME = { walk: 0, jump: 4, slip: 5, whirl: 6, up: 8, shiver: 9, stand: 2 };
// The top row of the hair in a frame, and its columns.
function hairTop(f) {
  const y = f.findIndex((r) => r.includes("b"));
  const xs = [...f[y]].map((c, x) => (c === "b" ? x : -1)).filter((x) => x >= 0);
  return { y, x0: xs[0], x1: xs[xs.length - 1] };
}
// The afterglow child: one leaf left in the hair.
const CHILD_LEAF = CHILD.map((f) => { const t = hairTop(f); return dots(f, [[t.x0 + 1, t.y, "e"]]); });
// The leaves, an overlay on a frame's outlined grid (one pixel more each
// side): stalks tied in a knot above the head, stems up (b, the tie l), and
// from the knot the leaves hang down over the hair, the back and the shirt to
// the shirt's hem, tips down, wider and wider like a cone (e, a G shadow, an E
// tip). The face, the arms and the white hem of the shirt stay clear; and the dark outline goes round what reaches past the body. CONE:
// the first and last column of each row from the knot down.
const CONE = [[5, 8], [4, 9], [3, 10], [3, 10], [2, 10], [2, 11], [2, 11], [2, 11], [2, 11], [2, 11], [1, 12], [1, 12], [0, 13]];
const leafAt = (x, r) => { const k = (x + Math.floor(r / 3)) % 3; return k === 0 ? "G" : k === 1 && r % 3 === 2 ? "E" : "e"; };
function smockOf(f, i) {
  const H = f.length, W = f[0].length, g = Array.from({ length: H + 2 }, () => Array(W + 2).fill("."));
  const put = (x, y, ch) => { if (y >= -1 && y <= H && x >= -1 && x <= W) g[y + 1][x + 1] = ch; };
  const top = hairTop(f).y, chest = top + 6, arm = i < 4 ? 8 : 10; // the shoulders (hop frames sit a row higher); from here on the near sleeve
  for (const [x, dy, ch] of [[5, -4, "b"], [7, -4, "e"], [5, -3, "b"], [6, -3, "G"], [7, -3, "b"], [8, -3, "e"], [6, -2, "l"], [7, -2, "l"]]) put(x, top + dy, ch);
  CONE.forEach(([x0, x1], r) => {
    const y = top - 1 + r;
    for (let x = x0; x <= x1; x++) {
      const c = (f[y] && f[y][x]) || ".";
      // over the hair and the shirt's front, and beside the body: never over skin or a sleeve (but the nape, from behind: frame 7)
      const over = c === "." || (y < chest ? c === "b" : "nw".includes(c) && x > 3 && x < arm);
      if ((over || (i === 7 && c === "s" && y <= chest)) && (r < CONE.length - 1 || x % 2 === 0)) put(x, y, r < CONE.length - 1 ? leafAt(x, r) : "E");
    }
  });
  const body = (x, y) => (f[y - 1] && f[y - 1][x - 1]) || ".";
  const ring = [];
  for (let y = 0; y < H + 2; y++) for (let x = 0; x < W + 2; x++) {
    if (g[y][x] !== "." || body(x, y) !== ".") continue;
    if ([[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const q = g[y + dy] && g[y + dy][x + dx]; return q && q !== "." && q !== "o"; })) ring.push([x, y]);
  }
  for (const [x, y] of ring) g[y][x] = "o";
  return g.map((r) => r.join(""));
}
const SMOCK = CHILD.map(smockOf);
// Snow on the leaves: on the slope of the cone, from the knot to the brow (never on the tie, or the knot would float).
const SMOCK_SNOW = SMOCK.map((s) => {
  const g = s.map(() => ".".repeat(s[0].length)), top = s.findIndex((r) => r.includes("l")), list = [];
  for (let x = 0; x < s[0].length; x++) {
    const y = s.findIndex((r, k) => k > top && "eEG".includes(r[x]));
    if (y > 0 && y <= top + 5 && s[top][x] !== "l") list.push([x, y, "n"], ...(y - 1 > top ? [[x, y - 1, "n"]] : []));
  }
  return dots(g, list);
});
// Drops under the leaf tips and one beside the cone, in another place on
// every frame, so the dancer drips while moving.
const DRIPS = SMOCK.map((s, i) => {
  const tips = [];
  s.forEach((r, y) => [...r].forEach((c, x) => { if (c === "E" && y > 10 + HEADROOM) tips.push([x, y]); }));
  const list = [0, 1, 2].map((k) => tips[(i * 2 + k * 3) % Math.max(1, tips.length)]).filter(Boolean).map(([x, y], k) => [x, y + 1 + ((i + k) % 3), "v"]);
  const t = hairTop(CHILD[i]);
  return dots(s.map((r) => r.replace(/[^.]/g, ".")), [...list, [i % 2 ? 1 : 13, t.y + 4, "v"]]);
});
const CHILD_SNOW = snowTop(CHILD, { rel: true, maxRow: 2, thick: 2 });

// The friends, 12 × 16, two drawings: a girl in a white blouse and a red
// skirt, a boy in a white shirt, dark trousers and a straw hat. 0–3 the walk
// with a clap (hands apart on 0 and 2, together on 1 and 3), 4 jump, 5 slip,
// 6 tipping the small pail forward, 7 cheering with the arms up.
const FR_HEAD = {
  girl: [B12, "....bbbb....", "...bbbbbb...", "..bbbssks...", "...bsssss...", "....ssss...."],
  boy: ["....cccc....", "..cccccccc..", "...bbbbbb...", "...bbssks...", "...bsssss...", "....ssss...."],
};
const FR_TOP = {
  apart: ["....nnnn....", "...wnnnnns..", "...wnnnn..s."],
  together: ["....nnnn....", "...wnnnnnss.", "...wnnnn...."],
  plain: ["....nnnn....", "...wnnnn....", "...wnnnn...."],
  out: ["....nnnn....", ".snnnnnnnns.", "...wnnnn...."],
  tip: ["....nnnn....", "...wnnnnnnss", "...wnnnn...."],
};
const FR_LOW = {
  girl: {
    stand: ["...rrrrr....", "...rrrrrr...", "..rrrrrrr...", "....s..s....", "....s..s....", "....s..s....", "....ss.ss..."],
    stride: ["...rrrrr....", "...rrrrrr...", "..rrrrrrr...", "....s...s...", "...s....s...", "...s.....s..", "..ss.....ss."],
  },
  boy: {
    stand: ["...kkkkk....", "...kkkkk....", "...kk.kk....", "...kk.kk....", "...kk.kk....", "...kk.kk....", "...aaa.aaa.."],
    stride: ["...kkkkk....", "...kkkkk....", "..kk...kk...", "..kk...kk...", ".kk.....kk..", ".kk.....kk..", ".aaa....aaa."],
  },
};
function friend(kind) {
  const H = FR_HEAD[kind], L = FR_LOW[kind], up = (f) => dots(f, [[1, 2, "s"], [10, 2, "s"], ...[3, 4, 5, 6].flatMap((y) => [[1, y, "n"], [10, y, "n"]])]);
  const f = (t, l) => [...H, ...FR_TOP[t], ...L[l]];
  return [f("apart", "stride"), f("together", "stand"), f("apart", "stand"), f("together", "stride"), up(f("plain", "stride")), f("out", "stride"), f("tip", "stand"), up(f("plain", "stand"))];
}
const GIRL = friend("girl"), BOY = friend("boy");
const FRAME_F = { walk: 0, jump: 4, slip: 5, tip: 6, cheer: 7, stand: 2 };
// sunglasses on the outlined grid (the eyes are in column 7, row 3 of both)
const SHADES = Array(8).fill(dots(Array(18).fill(".".repeat(14)), [[7, 4, "k"], [8, 4, "k"], [9, 4, "k"], [6, 4, "k"]]));

// A small wooden pail with a wire handle: empty, two eggs, heaped (eggs and a loaf).
const PAIL = [
  [".kkkk.", "k....k", "lbbbbl", "llllll", "lbllbl", ".llll."],
  [".kkkk.", "kn..nk", "lbbbbl", "llllll", "lbllbl", ".llll."],
  [".kaak.", "knaank", "lbbbbl", "llllll", "lbllbl", ".llll."],
];
const ARMFUL = ["E.e.E..", "eGeEeG.", ".eGeGe.", "..bGb..", "..b.b..", ".b...b."];
const LAMP = [".kk.", "kkkk", "kLLk", "kLLk", "kkkk", ".kk."];

// The villagers, 14 × 20, facing right (mirrored to face the dancer): a
// woman in a white blouse and dark red apron, hair in a bun; a man in a
// white shirt, dark trousers and a straw hat. Frames: 0 waiting, the bucket
// at the hip; 1 swinging back; 2 the throw (the bucket tipped at arm's
// length); 3 bucket down, laughing; 4 the bucket upside down on the head as
// a rain hat; 5 a hand out with a gift; 6 tipping the bucket and looking in;
// 7 the gift held out under the rain hat.
const V_HEAD = {
  woman: [B14, "....bbb.......", "...bbbbbb.....", "...bbbbbbb....", "...bbssks.....", "....sssss.....", ".....sss......"],
  man: ["....cccc......", "..cccccccc....", "...bbbbbb.....", "...bbssks.....", "...bsssss.....", "....sssss.....", ".....sss......"],
};
const V_BODY = {
  woman: ["....nnnn......", "...nnnnnn.....", "...wnnnnn.....", "...wnnnnn.....", "...adddda.....", "...adddda.....", "..aaddddaa....", "..aaddddaa....", "..aadddda.....", "..aaaaaaaa....", "....s..s......", "....s..s......", "....ss.ss....."],
  man: ["....nnnn......", "...nnnnnn.....", "...wnnnnn.....", "...wnnnnn.....", "...wnnnnn.....", "...aaaaaa.....", "...kkkkkk.....", "...kkkkkk.....", "...kkk.kk.....", "...kk..kk.....", "...kk..kk.....", "...kk..kk.....", "...aaa.aaa...."],
};
const HB = { up: ["kkkk", "lbbl", "llll", ".ll."], tip: [".lll", "lllk", "lllk", ".lll"], down: [".ll.", "llll", "lbbl", "kkkk"] };
function villager(kind) {
  const base = [...V_HEAD[kind], ...V_BODY[kind]];
  const arm = (f, pts, hand) => dots(f, [...pts.map(([x, y]) => [x, y, "n"]), [...hand, "s"]]);
  const laugh = (f) => dots(f, [[7, 5, "k"]]);
  const look = (f) => dots(f, [[7, 4, "s"], [7, 5, "k"]]);
  return [
    stamp(arm(base, [[9, 8], [9, 9], [10, 10]], [10, 11]), HB.up, 9, 12),
    stamp(arm(base, [[2, 8], [1, 9]], [1, 10]), HB.up, 0, 11),
    stamp(arm(base, [[9, 8], [10, 8], [11, 8]], [12, 8]), HB.tip, 10, 4),
    stamp(laugh(arm(base, [[9, 8], [9, 9]], [9, 10])), HB.up, 10, 16),
    stamp(arm(base, [[9, 8], [9, 9]], [9, 10]), HB.down, 4, 0),
    stamp(dots(arm(base, [[9, 8], [10, 9], [11, 9]], [12, 9]), [[12, 8, "l"], [13, 8, "a"]]), HB.up, 0, 16),
    stamp(look(arm(base, [[9, 8], [10, 9]], [11, 9])), HB.tip, 10, 8),
    stamp(dots(arm(base, [[9, 8], [10, 9], [11, 9]], [12, 9]), [[12, 8, "l"], [13, 8, "a"]]), HB.down, 4, 0),
  ];
}
const WOMAN = villager("woman"), MAN = villager("man");
const VF = { wait: 0, swing: 1, throw: 2, laugh: 3, hat: 4, gift: 5, peer: 6, hatGift: 7 };

// A wooden bucket, 7 × 7: 0 empty, 1 full (a blue surface, a glint), 2
// brim-full with a drop on each side, 3 upside down, 4 heaped with snow, 5
// iced over.
const BK_BODY = [".kkkkk.", ".lbllb.", ".kkkkk.", "..lll.."];
const BUCKET = [
  ["..kkk..", ".k...k.", ".laaal.", ...BK_BODY],
  ["..kkk..", ".k...k.", ".luugl.", ...BK_BODY],
  ["..kkk..", ".k...k.", ".uuugu.", "vkkkkkv", ".lbllb.", ".kkkkk.", "v.lll.v"],
  [".......", ".......", "..lll..", ".kkkkk.", ".lbllb.", ".kkkkk.", ".lllll."],
  ["..kkk..", ".knnnk.", ".nnnnn.", ...BK_BODY],
  ["..kkk..", ".k...k.", ".lggnl.", ...BK_BODY],
];
const BK = { empty: 0, full: 1, brim: 2, upturned: 3, snow: 4, ice: 5 };
// Boz (dwarf elder), 9 × 14: a tall plant with four pairs of pointed
// leaves; cut to a stump with one pair; the same two with snow on them.
const BOZ_TALL = ["....E....", "...eGe...", "....G....", ".EeeGeeE.", "...eGe...", "....G....", "EeeeGeeeE", "..eeGee..", "....G....", ".EeeGeeE.", "...eGe...", "....G....", "....G....", "...GGG..."];
const BOZ_CUT = [...Array(10).fill("........."), ".EeeGeeE.", "....G....", "....G....", "...GGG..."];
const BOZ = [BOZ_TALL, BOZ_CUT, fr(BOZ_TALL, { 0: "...nEn...", 3: ".nneGenn.", 6: "nnneGennn" }), fr(BOZ_CUT, { 10: ".nneGenn." })];
const LEAF = [[".eeE.", "GeeeE", ".GG.."], [".hhe.", "Ghhhe", ".GG.."]];
const ICE = [".gnn.", "gnngg", "gggvg", ".ggg."];
// The water: a sheet leaving the bucket, an arc, a crown at impact, loose drops.
const SPLASH = [
  [B12, B12, "..vv........", ".vuuv.......", "vuuuuvv.....", "vuguuuuv....", ".vuuuuv.....", "..vvv.......", B12, B12],
  [B12, "...vvvvv....", ".vvuuuuuvv..", "vuuugnuuuuv.", "vuv.....vuuv", ".v.......vuv", ".........vv.", B12, B12, B12],
  [B12, B12, B12, "v....n....v.", ".v..vuv..v..", "..vvuuuvv...", ".vuuuguuuv..", "vuuuuuuuuuv.", ".vvvvvvvvv..", B12],
  [B12, "..v.....n...", B12, "v....g.....v", "...v.....v..", ".g.....v....", "....v.....g.", "..v.....v...", B12, "v....v.....v"],
];
// The bundle of leaves lying on its side, stems and tie to the left, the tips
// spread to the right, floating on the water (its ripples shift).
const RAFT_TOP = [".".repeat(22), "..........E...e..E....", "b.....eGeeGeEGeeG..E..", ".bb.eGeeGeeGeeGeeGeG..", "..bllGeeGeeGeeGeeGeeeE", ".bb.eeGeeGeeGeeGeE.E.."];
const RAFT = [
  [...RAFT_TOP, "vvvvgvvvvvvvvvgvvvvvvv", "...vvvvvg....vvvgvv..."],
  [...RAFT_TOP, "vvvvvvvgvvvvvvvvvgvvvv", ".vvvgvv....vvvvvgvv..."],
];

const ART = {
  child: { frames: CHILD, pal: PP_PAL }, childLeaf: { frames: CHILD_LEAF, pal: PP_PAL },
  smock: { frames: SMOCK, ring: false, pal: PP_PAL }, smockSnow: { frames: SMOCK_SNOW, ring: false, pal: PP_PAL }, drips: { frames: DRIPS, ring: false, pal: PP_PAL },
  childSnow: { frames: CHILD_SNOW, ring: false, pal: PP_PAL },
  girl: { frames: GIRL, pal: PP_PAL }, boy: { frames: BOY, pal: PP_PAL },
  girlSnow: { frames: snowTop(GIRL, { rel: true, maxRow: 2, thick: 2 }), ring: false, pal: PP_PAL },
  boySnow: { frames: snowTop(BOY, { rel: true, maxRow: 2, thick: 2 }), ring: false, pal: PP_PAL },
  shades: { frames: SHADES, ring: false, pal: PP_PAL },
  pail: { frames: PAIL, pal: PP_PAL }, armful: { frames: [ARMFUL], pal: PP_PAL }, lamp: { frames: [LAMP], pal: PP_PAL },
  woman: { frames: WOMAN, pal: PP_PAL }, man: { frames: MAN, pal: PP_PAL },
  bucket: { frames: BUCKET, pal: PP_PAL }, boz: { frames: BOZ, pal: PP_PAL }, leaf: { frames: LEAF, pal: PP_PAL },
  ice: { frames: [ICE], pal: PP_PAL }, splash: { frames: SPLASH, pal: PP_PAL }, raft: { frames: RAFT, pal: PP_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// What the water does at a house: rain or a storm, it worked (none); snow
// (a white puff); freezing (a block of ice); cold (a sprinkle); hot (a
// second bucket); else water. Exceptional weather: nothing is thrown either.
function throwOf(ctx) {
  const f = ctx.family, b = ctx.band;
  if (f === "rain" || f === "storm" || f === "exceptional") return "none";
  if (f === "snow") return "snow";
  if (b === "freezing") return "ice";
  if (b === "cold") return "sprinkle";
  if (b === "hot") return "double";
  return "water";
}
const PARTS = ["lead", "day", "after"], PHASES = ["night", "dawn", "morning", "afternoon", "dusk"];
const HOUSES = { night: (step) => 1 + (step % 2), dawn: () => 1, morning: () => 2, afternoon: () => 3, dusk: () => 1 };
// The bucket standing on a card, by the weather (rain fills it; snow heaps it;
// a frost ices it); `dry` is its frame otherwise.
function bucketOf(ctx, dry) {
  const f = ctx.family;
  if (f === "rain" || f === "storm") return BK.brim;
  if (f === "snow") return dry === BK.upturned ? dry : BK.snow;
  if (ctx.band === "freezing" && dry !== BK.upturned) return BK.ice;
  return dry;
}
// One sequence: step (0, 1, … in the window), wide (a screen 1100 px or more). → {
//   throw, houses (villagers), villager (their frame), bucket (the
//   frame of the buckets on the cards), boz (0 tall, 1 cut), bundle, cut,
//   fill, peek, share (the stops of the lead-up and afterglow), members
//   (who walks: "child" | "dancer" | "girl" | "boy", the first leads),
//   smock ("on" | "off" | "leaves-on" | "leaves-off"), drips, pail (the friend's
//   pail frame, or null), armful, lamp (the last member carries one),
//   villagerLamp, speed, stops, raft, wave, gifts ("all" | "last" | "some"),
//   throws (dousings at most), lookUp ("none" | "once" | "all"), rehearse }
function plan(ctx, step = 0, wide = false) {
  const f = ctx.family, ph = PHASES.includes(ctx.phase) ? ctx.phase : "afternoon", part = PARTS.includes(ctx.part) ? ctx.part : "day";
  const wet = f === "rain" || f === "storm", calm = f !== "storm" && f !== "exceptional", night = ph === "night", fog = f === "fog";
  const friends = wide ? ["girl", "boy", "girl"] : ["girl", "boy"];
  const p = {
    throw: throwOf(ctx), houses: 0, villager: VF.wait, bucket: BK.full, boz: 1, bundle: false,
    cut: false, fill: false, peek: false, share: false, members: ["child", "girl"], smock: "off", drips: false, pail: 0, armful: false,
    lamp: night || fog, villagerLamp: night || fog, speed: night ? 55 : 70, stops: calm, raft: false, wave: false,
    gifts: "some", throws: Infinity, lookUp: "none", rehearse: false,
  };
  if (part === "lead") {
    const ready = ph === "night" || ph === "dusk";
    p.boz = ph === "dawn" || ph === "morning" ? 0 : 1;
    p.bucket = bucketOf(ctx, ready ? BK.full : BK.empty);
    p.bundle = ready;
    p.cut = calm && (ph === "dawn" || ph === "morning");
    p.fill = calm && (ph === "morning" || ph === "afternoon") && p.bucket === BK.empty;
    p.peek = calm && night;
    if (night) p.members = ["child"];
    p.rehearse = calm && !night && step % 4 === 3;
    return p;
  }
  if (part === "after") {
    p.bucket = wet ? BK.brim : BK.upturned;
    p.members = night ? ["child"] : ["child", "girl"];
    p.pail = night ? null : ph === "afternoon" ? 1 : 2;
    p.share = calm && !night;
    p.raft = (ph === "dawn" || ph === "dusk") && step % 2 === 0;
    p.wave = calm && ph === "dusk";
    return p;
  }
  // the day
  p.members = ["dancer", ...friends];
  p.houses = f === "storm" ? 0 : HOUSES[ph](step);
  p.villager = wet ? VF.hat : VF.wait;
  p.bucket = bucketOf(ctx, BK.full);
  p.smock = ph === "dawn" ? "leaves-on" : ph === "dusk" ? "leaves-off" : "on";
  p.drips = wet || ph === "afternoon" || ph === "dusk";
  p.pail = ph === "afternoon" || night || ph === "dusk" ? 1 : 0;
  p.armful = ph === "dawn";
  p.raft = ph === "dusk";
  p.gifts = wet ? "all" : ph === "afternoon" ? "last" : "some";
  p.throws = night ? 1 : Infinity;
  p.lookUp = f === "cloudy" ? "all" : f === "partly" ? "once" : "none";
  return p;
}
// The looks each kind is dressed in (LOOKS.dress): the dancer takes no
// umbrella in rain (she is meant to get wet) and no sunglasses (the leaves
// are her shade); the child of the eve and the day after holds an
// umbrella; the friends carry the shared umbrella and shades.
function dressOpts(kind, S) {
  if (kind === "dancer") return { strips: { snow: S && S.childSnow }, glow: 80, mouth: [6, 12 + UP] };
  if (kind === "child") return { umbrella: [4, -18 + UP], strips: { snow: S && S.childSnow }, glow: 80, mouth: [6, 12 + UP], brow: [5, 6 + UP], sweat: true };
  return { umbrella: [2, -20], strips: { snow: S && S[`${kind}Snow`], shades: S && S.shades }, glow: 70, mouth: [5, 9] };
}
// A stop beside a thing at cx on leg g: `off` px before it, or past it when
// it is behind the entry point. → { x, face, ends } or null; ends: the thing
// is ahead, so the leg ends there (nobody walks through it).
function stopX(g, cx, off = 22) {
  const d = legDir(g), lo = g.c.l + 12, hi = g.c.r - 12;
  for (const x of [cx - d * off, cx + d * off]) {
    if (x < lo || x > hi || (x - g.x0) * d < 0) continue;
    const face = Math.sign(cx - x) || d;
    return { x, face, ends: face === d };
  }
  return null;
}
// Which dousing gives a gift: every one in rain, the last in the afternoon,
// else one in three.
const giftAt = (P, k, n, step) => P.gifts === "all" || (P.gifts === "last" ? k === n - 1 : (step + k) % 3 === 2);

// ---- decorations
// The cards for this window's things (platforms, kept by card element):
// the widest enough, the cards of this pass's route (legs) first, then top
// rows first.
function usable(run, legs) {
  const all = byTop(DECOR.forPass(run.owner), (c) => c.width >= 110), on = new Set((legs || []).map((g) => g.c.el));
  return [...all.filter((c) => on.has(c.el)), ...all.filter((c) => !on.has(c.el))];
}
// A decoration of little pictures standing on cards (one spot per card).
function spots(run, id, list, sp, drawn) {
  return cardSpots(run, id, list, { h: Math.max(...sp.map((s) => s.h)), sink: 2, sprite: (box) => { const s = box.data.spots.find((k) => k.el === box.card.el); return sp[(s && s.v) || 0]; }, drawn });
}
// The villagers: mirrored to face the dancer, a lamp at their feet at
// night and in fog.
const HOUSES_ID = { id: "houses" }; // data-sf-decor (the self-test looks for it)
function housesDecor(run, S, list, lamp) {
  return spots(run, HOUSES_ID.id, list, [S.woman, S.man], (box, s) => {
    const pic = box.el.querySelector("[data-spot]"), win = pic && pic.firstChild;
    if (win) win.style.transform = s.flip ? "scaleX(-1)" : "";
    if (!lamp) return;
    const L = S.lamp, x = s.x0 - box.x + (s.flip ? S.woman.w - 2 : -L.w + 2), y = box.h - L.h;
    box.el.insertAdjacentHTML("afterbegin", glowHtml(54, x + L.w / 2, y + L.h / 2));
    box.el.insertAdjacentHTML("beforeend", imgHtml(L, x, y));
  });
}
const vFrame = (st, s, f) => spotFrame(st.houses, s, f);
// The villager turns to face x.
function face(st, s, x) {
  s.flip = x < s.cx;
  const box = st.houses && !st.houses.dead && st.houses.boxes.get(s.el), pic = box && box.el.querySelector("[data-spot]"), win = pic && pic.firstChild;
  if (win) win.style.transform = s.flip ? "scaleX(-1)" : "";
}
// Leaves lying on card tops (frame 0 fresh, 1 a day old), a few per card.
function leavesDecor(run, S, frame) {
  return run.decorate({
    id: "leaves", zone: "top", inset: 10, sink: 1, h: S.leaf.h, data: { els: new Set(), frame },
    pick: (cards, d) => cards.filter((c) => d.data.els.has(c.el)),
    draw: (box) => {
      const sp = S.leaf, n = 1 + (box.i % 2), room = Math.max(0, box.w - sp.w);
      box.el.innerHTML = Array.from({ length: n }, (_, k) => frameHtml(sp, box.data.frame, Math.round(room * (0.2 + 0.55 * k + 0.1 * (box.i % 3))), 0, k % 2 ? { flip: true } : {})).join("");
    },
  });
}
// This window's things on the cards, made once and kept (more villagers or
// buckets when the phase asks for more).
function setScene(run, S, st, P, ctx, legs) {
  const cards = usable(run, legs), els = cards.map((c) => c.el);
  if (ctx.part === "day") {
    const need = P.houses || (P.throw === "none" && ctx.family === "storm" ? 2 : 0);
    if (!st.buckets) st.buckets = spots(run, "buckets", [], [S.bucket]);
    if (P.houses && !st.houses) st.houses = housesDecor(run, S, [], P.villagerLamp);
    const have = st.buckets.data.spots;
    for (const el of els) {
      if (have.length >= need) break;
      if (have.some((s) => s.el === el)) continue;
      const i = have.length, frac = i % 2 ? 0.7 : 0.3;
      have.push({ el, frac: frac < 0.5 ? frac - 0.16 : frac + 0.16, frame: P.bucket });
      if (st.houses) st.houses.data.spots.push({ el, frac, frame: P.villager, v: (i + st.v0) % 2, flip: false });
    }
    DECOR.redraw(st.buckets);
    if (st.houses) DECOR.redraw(st.houses);
    if (P.smock === "leaves-off" && !st.leaves) st.leaves = leavesDecor(run, S, 0);
    return;
  }
  if (ctx.part === "lead") {
    if (!st.boz) st.boz = spots(run, "boz", els.slice(0, 2).map((el, i) => ({ el, frac: i % 2 ? 1 : 0, frame: P.boz + (ctx.family === "snow" ? 2 : 0) })), [S.boz]);
    if (!st.buckets) {
      const rest = els.length > 3 ? els.slice(2, 5) : els.slice(0, 3);
      st.buckets = spots(run, "buckets", rest.map((el, i) => ({ el, frac: i % 2 ? 0.62 : 0.4, frame: P.bucket })), [S.bucket]);
    }
    if (P.bundle && !st.bundle) {
      const el = els.find((e) => !st.boz.data.spots.some((s) => s.el === e)) || els[0];
      if (el) st.bundle = spots(run, "bundle", [{ el, frac: 0.82, frame: 0 }], [S.armful]);
    }
    return;
  }
  if (!st.buckets) st.buckets = spots(run, "buckets", els.slice(0, 2).map((el, i) => ({ el, frac: i % 2 ? 0.66 : 0.34, frame: P.bucket })), [S.bucket]);
  if (!st.leaves) {
    st.leaves = leavesDecor(run, S, 1);
    for (const el of els.slice(0, 3)) st.leaves.data.els.add(el);
    DECOR.redraw(st.leaves);
  }
}

// ---- the group on the cards
const LAG = 520, GAP = 24, GAP_WET = 36, PAD = 26;
// data-sf-actor of each kind (the self-test looks for the dancer)
const DANCER = { name: "paparuda" }, FRIEND = { name: "friend" };
const ACTOR = { child: DANCER.name, dancer: DANCER.name, girl: FRIEND.name, boy: FRIEND.name };
// The stops of this sequence on the route: [{ leg, x, ends, kind, s }].
function planStops(legs, P, st, nFollow) {
  const out = [], used = new Set();
  const at = (kind, list, max = Infinity) => {
    let n = 0;
    legs.forEach((g, i) => {
      for (const s of list) {
        if (n >= max || used.has(s) || s.el !== g.c.el || s.cx == null) continue;
        const r = stopX(g, s.cx);
        if (!r) continue;
        used.add(s);
        n++;
        out.push({ leg: i, x: r.x, ends: r.ends, face: r.face, kind: typeof kind === "function" ? kind(n - 1) : kind, s });
      }
    });
  };
  const sp = (d) => (d && !d.dead ? d.data.spots : []);
  if (P.stops) {
    if (P.cut) at("cut", sp(st.boz));
    if (P.fill) at("fill", sp(st.buckets).filter((s) => s.frame === BK.empty));
    if (P.peek) at("peek", sp(st.buckets), 1);
    if (P.share) at("share", sp(st.buckets), 1);
    if (P.houses) at((k) => (k < P.throws ? "douse" : "wave"), sp(st.houses));
  } else if (P.houses) at("pass", sp(st.houses));
  const g0 = legs[0], d0 = legDir(g0), L = legs.length - 1, gl = legs[L];
  if (P.smock === "leaves-on") {
    // before anything else on the first card (a house there comes after it)
    const first = Math.min(Infinity, ...out.filter((s) => s.leg === 0).map((s) => (s.x - g0.x0) * d0 - 12));
    out.unshift({ leg: 0, x: g0.x0 + d0 * Math.max(0, Math.min(GAP * nFollow + 14, Math.abs(g0.x1 - g0.x0) * 0.6, first)), ends: false, kind: "leaves-on" });
  }
  const endStop = (kind) => {
    const last = out.filter((s) => s.leg === L && s.ends).pop();
    if (last) { last.ends = false; out.push({ leg: L, x: last.x, ends: true, kind }); } else out.push({ leg: L, x: gl.x1, ends: false, kind });
  };
  if (P.smock === "leaves-off") endStop("leaves-off");
  if (P.wave) endStop("wave-end");
  return out;
}

// One pass of the group: the leader (the child or the dancer) and the
// friends on its trail, stopping where it stops. A card pass on castPass
// (a scroll, resize or dialog hops everyone out); without two usable cards
// they stroll along the bottom edge.
async function group(run, S, st, P, ctx, side, step, legs) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, speed = P.speed * k, cycle = 480 / k;
  const sheet = (kind) => (kind === "dancer" ? S.child : kind === "child" ? (ctx.part === "after" ? S.childLeaf : S.child) : S[kind]);
  const lamp = P.lamp ? P.members.length - 1 : -1;
  let smockImg = null, snowImg = null, dripsImg = null, pailBox = null, pailF = P.pail || 0, splashAn = null;
  const ok = await castPass(run, { side, legs, speed, cycle, stand: FRAME.stand }, async (C, lg) => {
    const A = P.members.map((kind, i) => C.actor(sheet(kind), ACTOR[kind], {
      dress: (el) => {
        el.style.opacity = "0"; // hidden until its drop-in (or the stroll) shows it
        LOOKS.dress(run, el, look, dressOpts(kind, S)); // the leaves go over the snow on the hair
        if (kind === "dancer") {
          smockImg = run.wear(el, S.smock, null, null, "smock");
          dripsImg = run.wear(el, S.drips, null, null, "drips");
          if (look.acc === "snow") snowImg = run.wear(el, S.smockSnow, null, null, "smock-snow");
          for (const img of [smockImg, snowImg]) if (img) img.style.opacity = P.smock === "leaves-on" ? "0" : "1";
          dripsImg.style.opacity = P.drips ? "1" : "0";
        }
        const up = i ? 0 : UP; // the leader's body starts lower in its box
        if (ctx.band === "cold") follow(run, el, breather(run, kind === "girl" || kind === "boy" ? [5, 9] : [6, 12 + UP], { every: 1500 }), 150);
        if (i === 1 && P.pail != null) pailBox = wearFrame(el, S.pail, 18, 14, "pail", pailF);
        if (P.armful && i > 0) run.wear(el, S.armful, 14, 12, "armful");
        if (i === lamp) { run.wear(el, S.lamp, 20, 16 + up, "lamp"); run.glow(el.fl, 64, 24, 22 + up); }
      },
    }));
    A.forEach((a, i) => { a.kind = P.members[i]; a.friend = i > 0; });
    const sp = C.actor(S.splash, "splash");
    sp.el.style.opacity = "0";
    const lead = A[0], friends = A.slice(1);
    const pose = (a, f, dir) => C.pose(a, f, dir);
    const whirl = (a) => C.cycle(a, FRAME.whirl, 2, 480);
    const fade = (img, to, ms = 600) => img && run.fx(img, [{ opacity: +img.style.opacity || 0 }, { opacity: to }], { duration: ms, fill: "forwards" }).finished.then(() => { img.style.opacity = String(to); }, () => {});
    const squash = (a) => run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.14,.82)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 260, easing: "ease-out" });
    const shake = (a, n) => run.fx(a.el.sq, [0, ...Array(n).fill(0).flatMap(() => [6, -6]), 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 200 * n, easing: "ease-in-out" });
    const fixed = !lg;
    const drops = (x, y, o) => puff(run, x, y, { colour: "#9ad0ff", n: 6, spread: 24, fixed, ...o });
    const leafPuff = (x, y, n = 4) => puff(run, x, y, { colour: "#3f9a4a", n, spread: 22, dy: -4, fixed });
    const top = (a) => a.y - a.h + 10 + (a === lead ? UP : 0);
    const pailTo = (f) => { pailF = Math.max(0, Math.min(2, f)); if (pailBox) setFrame(pailBox, S.pail, pailF); };
    // The water from (x0, y0) to an actor: a sheet fading in at the bucket's
    // mouth (never above 0.9), a low arc of about 20 px, a crown at impact,
    // loose drops fading out. Transform and opacity only. → at the impact.
    const splashTo = async (x0, y0, a, short) => {
      const x1 = a.x, y1 = a.y - 8;
      if (splashAn) splashAn.cancel();
      const pts = arcFrames({ x: x0, y: y0 }, { x: x1, y: y1 }, 20, (x, y) => C.at(sp, x, y), 4);
      const T0 = 120, Tf = short ? 180 : 300, T = T0 + Tf + 400;
      const kf = [{ ...pts[0], opacity: 0 }, { ...pts[0], opacity: 0.9, offset: T0 / T }, ...pts.slice(1).map((p, i) => ({ ...p, opacity: 0.9, offset: (T0 + (Tf * (i + 1)) / 4) / T })), { ...C.at(sp, x1, y1 + 4), opacity: 0 }];
      C.place(sp, x0, y0);
      if (short) pose(sp, 2); else C.cycle(sp, 0, 3, Tf);
      splashAn = run.fx(sp.el, kf, { duration: T, fill: "forwards" });
      if (!(await C.wait(T0 + Tf))) return false;
      pose(sp, short ? 3 : 2);
      run.later(120, () => pose(sp, 3));
      return true;
    };
    const wet = () => { fade(dripsImg, 1, 300); };
    const impact = (a, n = 6, at = a) => { drops(at.x, at.y - 4, { n }); squash(a); wet(); };
    // the villager's bucket mouth
    const mouth = (s) => ({ x: s.cx + (s.flip ? -1 : 1) * 14, y: s.y0 + 16 });
    let warmDone = false, lookDone = false, dousings = 0, nDouse = 0;

    // ---- the stops (the leader runs them; the friends wait in their places)
    const douse = async (s) => {
      const a = lead, k0 = dousings++, cool = ctx.band === "cool";
      face(st, s, a.x);
      pose(a, FRAME.walk, Math.sign(s.cx - a.x) || a.d);
      if (P.throw === "none") {
        // it worked: a long thank-you whirl, arms up on the last beat
        whirl(a);
        if (!(await C.wait(2600))) return false;
        pose(a, FRAME.up);
        friends.forEach((f) => pose(f, FRAME_F.cheer));
        if (!(await C.wait(500))) return false;
      } else {
        whirl(a);
        if (P.throw === "ice") {
          if (!(await C.wait(500))) return false;
          vFrame(st, s, VF.peer);
          if (!(await C.wait(700))) return false;
          const m = mouth(s), ice = C.actor(S.ice, "ice");
          C.place(ice, m.x, m.y);
          await C.move(ice.el, [C.at(ice, m.x, m.y), C.at(ice, m.x + (s.flip ? -1 : 1) * 6, s.y0 + S.woman.h - 2)], 420, "ease-in");
          C.place(ice, m.x + (s.flip ? -1 : 1) * 6, s.y0 + S.woman.h - 2);
          pose(a, FRAME.walk);
          if (!(await C.wait(300))) return false;
          whirl(a); // a shrug
          if (!(await C.wait(500))) return false;
        } else {
          for (let rep = 0; rep < (P.throw === "double" ? 2 : 1); rep++) {
            if (!(await C.wait(rep ? 1000 : 500))) return false;
            vFrame(st, s, VF.swing);
            if (!(await C.wait(300))) return false;
            vFrame(st, s, VF.throw);
            const m = mouth(s);
            if (P.throw === "snow") {
              puff(run, m.x, m.y, { colour: "#ffffff", n: 8, spread: 18, dx: a.x - m.x, dy: 6, ms: 520 });
              if (!(await C.wait(300))) return false;
              squash(a);
            } else {
              if (!(await splashTo(m.x, m.y, a, P.throw === "sprinkle"))) return false;
              impact(a, P.throw === "sprinkle" ? 3 : 6);
            }
            if (P.throw === "sprinkle") { pose(a, FRAME.shiver); if (!(await C.wait(500))) return false; whirl(a); }
            if (!(await C.wait(200))) return false;
            vFrame(st, s, VF.laugh);
            shake(a, cool ? 4 : 3);
            if (friends.length) drops(a.x - a.d * 10, a.y - 10, { n: 4, dx: -a.d * 14 });
            friends.forEach((f) => pose(f, FRAME_F.cheer));
            if (ctx.band === "warm" && !warmDone && friends[0]) {
              // the nearest friend steps in for the tail of the splash, on purpose
              warmDone = true;
              const f = friends[0];
              C.jump(f, f.x, f.y, 10, FRAME_F.jump, 320).then((ok) => ok && drops(f.x, f.y - 4, { n: 4 }));
            }
          }
          if (P.throw === "double" && friends[0]) {
            // the heat: the first friend tips the small pail over their own head
            const f = friends[0];
            pose(f, FRAME_F.tip);
            drops(f.x, f.y - f.h + 6, { n: 5, dy: 4 });
          }
          if (!(await C.wait(cool ? 900 : 700))) return false;
        }
      }
      if (P.lookUp === "all" || (P.lookUp === "once" && !lookDone)) {
        lookDone = true;
        pose(a, FRAME.up);
        if (P.lookUp === "all") friends.forEach((f) => pose(f, FRAME_F.cheer));
        if (!(await C.wait(600))) return false;
      }
      vFrame(st, s, P.villager);
      if (giftAt(P, k0, nDouse, step)) return gift(s);
      return true;
    };
    const gift = async (s) => {
      vFrame(st, s, P.villager === VF.hat ? VF.hatGift : VF.gift);
      if (!(await C.wait(500))) return false;
      pailTo(pailF + 1);
      if (!(await C.wait(300))) return false;
      vFrame(st, s, P.villager);
      return true;
    };
    const handlers = {
      douse,
      wave: async (s) => { face(st, s, lead.x); pose(lead, FRAME.walk, Math.sign(s.cx - lead.x) || lead.d); return gift(s); },
      pass: async (s) => { face(st, s, lead.x); vFrame(st, s, P.villager === VF.hat ? VF.hatGift : VF.gift); run.later(1500, () => vFrame(st, s, P.villager)); return true; },
      "leaves-on": async () => {
        friends.forEach((f) => pose(f, FRAME_F.cheer, Math.sign(lead.x - f.x) || f.d));
        pose(lead, FRAME.stand);
        if (!(await C.wait(500))) return false;
        leafPuff(lead.x - 10, top(lead) + 14);
        leafPuff(lead.x + 10, top(lead) + 14);
        for (const f of friends) f.el.querySelectorAll('[data-look="armful"]').forEach((e) => e.remove());
        fade(smockImg, 1);
        fade(snowImg, 1);
        return C.wait(1500);
      },
      "leaves-off": async () => {
        pose(lead, FRAME.whirl);
        leafPuff(lead.x, top(lead) + 14, 6);
        fade(smockImg, 0);
        fade(snowImg, 0);
        const card = lg && lg[lg.length - 1].c;
        if (card && st.leaves && !st.leaves.dead) { st.leaves.data.els.add(card.el); DECOR.redraw(st.leaves); }
        if (!(await C.wait(900))) return false;
        pose(lead, FRAME.stand);
        if (friends[0]) { pailTo(2); pose(friends[0], FRAME_F.cheer); }
        return C.wait(1600);
      },
      cut: async (s) => {
        pose(lead, FRAME.up, Math.sign(s.cx - lead.x) || lead.d);
        if (!(await C.wait(500))) return false;
        leafPuff(s.cx, s.top - 22);
        spotFrame(st.boz, s, s.frame === 2 ? 3 : 1);
        if (!lead.el.querySelector('[data-look="armful"]')) run.wear(lead.el, S.armful, 10, 12 + UP, "armful");
        return rehearse(1100);
      },
      fill: async (s) => {
        const f = friends[0] || lead;
        if (f !== lead && !(await C.wait(LAG + 200))) return false; // the friend comes up behind
        const d = Math.sign(s.cx - f.x) || f.d, back = f.x;
        if (f !== lead && !(await C.walk(f, null, s.cx - d * 16))) return false;
        pose(f, FRAME_F.tip, d);
        const m = { x: s.cx - d * 4, y: s.top - 16 };
        pose(sp, 2);
        C.place(sp, m.x, m.y + 6);
        if (splashAn) splashAn.cancel();
        splashAn = run.fx(sp.el, [{ opacity: 0 }, { opacity: 0.9, offset: 0.2 }, { opacity: 0.9, offset: 0.55 }, { opacity: 0 }], { duration: 700, fill: "forwards" });
        if (!(await C.wait(380))) return false;
        pose(sp, 3);
        spotFrame(st.buckets, s, BK.full);
        s.frame = BK.full;
        if (!(await rehearse(1000))) return false;
        // the friend goes back to its place behind the leader (the group's gap)
        return f === lead || C.walk(f, null, back);
      },
      peek: async (s) => {
        pose(lead, FRAME.stand, Math.sign(s.cx - lead.x) || lead.d);
        if (!(await C.wait(700))) return false;
        puff(run, s.cx, s.top - 12, { colour: "#fff2b0", n: 3, spread: 8 });
        return C.wait(700);
      },
      share: async () => {
        const f = friends[0];
        if (f) pose(f, FRAME_F.tip, Math.sign(lead.x - f.x) || f.d);
        pose(lead, FRAME.stand, f ? Math.sign(f.x - lead.x) || lead.d : lead.d);
        if (!(await C.wait(500))) return false;
        pailTo(pailF - 1);
        const first = step % 2 ? "up" : "whirl";
        for (const what of [first, first === "up" ? "whirl" : "up"]) {
          if (what === "up") pose(lead, FRAME.up); else whirl(lead);
          if (!(await C.wait(650))) return false;
        }
        return true;
      },
      "wave-end": async () => { pose(lead, FRAME.up); return C.wait(1100); },
    };
    // in one sequence in four (lead-up), the friend flicks a few drops at the child, who whirls once
    async function rehearse(ms) {
      if (!P.rehearse || !friends[0] || rehearse.done) return C.wait(ms);
      rehearse.done = true;
      const f = friends[0];
      drops(f.x + f.d * 8, f.y - 18, { n: 3, dx: lead.x - f.x });
      whirl(lead);
      return C.wait(ms);
    }

    // the leader walks to each stop and plays it; the friends wait in their
    // places behind it (groupPass). Without cards: along the bottom edge,
    // fixed to the screen, with two cues on the way.
    const edge = lg ? null : edgeLeg(side, Math.ceil(Math.max(...A.map((a) => a.w)) / 2));
    const at = (u) => edge.x0 + (edge.x1 - edge.x0) * u;
    const stops = lg ? planStops(lg, P, st, friends.length) : [
      ...(P.smock === "leaves-on" ? [{ leg: 0, x: at(0.12), kind: "leaves-on" }] : []),
      ...[0.35, 0.7].map((u) => ({ leg: 0, x: at(u), cue: true, action: cue })),
      ...(P.smock === "leaves-off" ? [{ leg: 0, x: at(0.85), kind: "leaves-off" }] : []),
    ];
    if (lg) nDouse = routeStops(lg, stops).filter((s) => s.kind === "douse").length;
    await groupPass(C, lg || [edge], A.map((a, i) => ({ a, i })), {
      side, formation: "line", gap: look.acc === "umbrella" ? GAP_WET : GAP, lag: LAG, stand: FRAME.stand, stops, maxMs: 16000,
      act: (s) => (s.cue ? s.action() : safeStop(s)),
      // one slip on the ice, on a long walk
      slip: look.slip && lg && { min: 100, by: 30, frame: FRAME.slip, who: (m) => m.i === 0 },
    });
    async function safeStop(stop) {
      const fn = handlers[stop.kind];
      return fn ? (await fn(stop.s)) !== false && !C.halted : true;
    }
    // a cue in the bottom-edge walk: on the day the first friend tips the
    // pail over the dancer (or, in rain, the dancer whirls a thank-you)
    async function cue() {
      const f = friends[0];
      if (ctx.part === "day" && P.stops && f && P.throw !== "none" && P.throw !== "ice" && P.throw !== "snow") {
        const pf = actorAt(f.el), pl = actorAt(lead.el);
        if (!pf || !pl) return false;
        pose(f, FRAME_F.tip, side);
        whirl(lead);
        const target = { x: pl.x + side * 20, y: pl.y, h: lead.h, d: side };
        if (!(await splashTo(pf.x + side * 12, pf.top + 14, target, P.throw === "sprinkle"))) return false;
        impact(lead, 4, target);
        if (!(await C.wait(700))) return false;
        pose(f, -1, side);
      } else {
        whirl(lead);
        if (!(await C.wait(1000))) return false;
      }
      pose(lead, -1, side);
      return true;
    }
  });
  return ok;
}

// The leaves floating away on the water along the bottom of the screen
// (fixed to the screen), slowly; on the day after the leaves came off.
const raftBy = (run, S, dir) => flyby(run, { sprite: S.raft, name: "raft", dir, ms: 9000, frames: 2, frameMs: 600, path: (t) => ({ u: dir > 0 ? t : 1 - t, yv: 90 }) });

// ---- one sequence
// A test-only switch (browser tests): the villagers a day pass asks for.
const FORCE = { houses: null };
// The cards of this window's things.
const wantOf = (st) => new Set([st.houses, st.boz, st.buckets].filter((d) => d && !d.dead).flatMap((d) => d.data.spots.map((s) => s.el)));
async function play(run, ctx) {
  const S = sprites();
  const st = run.pp || (run.pp = { step: 0, v0: Math.floor(Math.random() * 2) });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const P = plan(ctx, step, innerWidth >= 1100);
  if (FORCE.houses != null && P.houses) P.houses = FORCE.houses;
  // The route first, over the cards carrying the things to stop at (all,
  // else most); new villagers, boz and buckets go on its cards, so every
  // pass meets its houses.
  const calm = await run.settle(1500);
  const legs = calm ? routeVia(run, { side, room: S.child.h + 26 - UP, want: wantOf(st) }) : null;
  setScene(run, S, st, P, ctx, legs);
  if (calm) await group(run, S, st, P, ctx, side, step, legs);
  // The leaves float away along the bottom once the group has left the cards
  // (the raft waits for the group; a scroll no longer ends a flyby).
  if (P.raft && !(await raftBy(run, S, -side))) return;
  await run.sleep(1200 + Math.random() * 600);
}

defineSeason({
  id: "paparuda-ro",
  name: "Paparuda",
  since: "0.2.2",
  version: 2,
  cultures: ["romania"],
  date: DATE.orthodoxEaster(18), // the third Thursday after Orthodox Easter (Easter Sunday + 4 is the first)
  region: ["Muntenia", "Oltenia", "Dobrogea"],
  // One eve (the leaves are cut fresh, the buckets filled) and one day of
  // echo (the buckets drying, the gifts shared): nothing older or later is
  // recorded. Caloianul shares this Thursday every year; the two take turns.
  parts: { lead: { days: 1 }, after: { days: 1 } },
  snowCaps: true, // the dance leaves its footprints in the caps
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "the leaf-clad dancer", select: '[data-sf-actor="paparuda"]' },
    decor: { name: "the villagers with buckets", id: "houses", min: 1 },
  },
  internals: {
    PP_PAL, HEADROOM, CHILD, CHILD_LEAF, SMOCK, SMOCK_SNOW, DRIPS, GIRL, BOY, SHADES, PAIL, ARMFUL, LAMP, WOMAN, MAN, BUCKET, BOZ, LEAF, ICE, SPLASH, RAFT,
    FRAME, FRAME_F, VF, BK, ART, FORCE, sprites, throwOf, bucketOf, plan, dressOpts, stopX, planStops, giftAt,
  },
});
} // end of the show's own code
}

// Skyfolk 0.1.2-beta.1, show file "boboteaza": built from src/seasons/boboteaza.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "boboteaza";
export default function (K) {
"use strict";
const { CAPS, DATE, DECOR, LOOKS, PAL, cardPass, defineSeason, fr, hopOut, lazyArt, puff, route, sharedArt } = K;
{ // the show's own code
// boboteaza: Boboteaza and Sf. Ion, 4–9 Jan (lead-up 4–5: the frost comes, icicles grow under the cards, a villager knocks on the ice and the horses are groomed and get ribbons; the day 6 Jan: three swimmers race over the cards, dive into the icy river and climb out in blankets, riders race their horses; 7 Jan, Sf. Ion: Ion gets a bucket of water for his name day and both laugh, the horses trot; afterglow 8–9: basil tied with red thread on the cards, the icicles drip, a swimmer in a blanket sips something hot)
//
// The Romanian Epiphany as a folk feast: "gerul Bobotezei" (the hardest frost
// of the year), the cold-water dive that young men make in many towns, the
// horse blessing and race (Încuratul cailor), the name day of every Ion and
// Ioana on 7 January (a playful splash of water for them), basil (busuioc)
// kept tied with red thread. Only the people of the custom are drawn:
// swimmers, riders and horses, villagers. Never clergy, saints, the rite or a
// cross: the swimmers race for a small wooden float, and the point is who
// gets back first.
//
// Card-tied things: the characters on the card tops (a small cast of several
// actors at once, see `cast`, card-tied like cardPass) and the decorations
// (icicles and frost, the grooming, the basil, the swimmer with the mug).
// Fixed to the screen: the river along the bottom of the viewport on the day
// (it carries no data-sf-* tag: it is scenery for the dive, removed with it).
// Weather: freezing (thicker ice, breath puffs, more shivering, the splash
// freezes into ice crystals, an icy river), snow (caps, footprints, snow on the
// hats), a mild winter (no ice; the swimmers come out relieved and sunbathe
// in the afterglow), rain (umbrella for the villagers; the swimmers do not
// mind), night and dusk (lanterns), fog (the horses come out of it as
// silhouettes first).

// ---- art
const BB_PAL = {
  ...PAL,
  f: "#2b2422", t: "#e8d9bb", c: "#efe0b9", m: "#b5403a", h: "#a35a2a", j: "#3a2416", x: "#dfe2e6", X: "#9ea6b0",
  i: "#eef9ff", z: "#a9daf6", q: "#5d9fd0", Q: "#3d78ad", p: "#2c6b35", S: "#5b636e", T: "#c48a4c", L: "#d9c4ef",
}; // f căciulă (black lamb), t sheepskin, c/m blanket, h chestnut, j mane, x/X grey horse, i/z/q/Q ice and water, p basil stem, S fog silhouette, T wood
const BLK = (w) => ".".repeat(w);
// Set single pixels: list of [x, y, ch] (outside the grid ignored).
function dots(rows, list) {
  const g = rows.map((r) => [...r]);
  for (const [x, y, ch] of list) if (g[y] && x >= 0 && x < g[y].length) g[y][x] = ch;
  return g.map((r) => r.join(""));
}
// Replace characters (all rows, or only some): pairs [from, to].
const recolour = (rows, pairs, only) => rows.map((r, i) => (only && !only.includes(i) ? r : pairs.reduce((s, [a, b]) => s.split(a).join(b), r)));
const padR = (rows, n) => rows.map((r) => r + BLK(n));
// An overlay on the outlined grid (1 px border): keep only the pixels of
// `ch` in the topmost row that has one, as snow `n` (snow on a hat).
function snowOn(frames, chars) {
  return frames.map((f) => {
    const w = f[0].length, top = f.findIndex((r) => [...r].some((c) => chars.includes(c)));
    const rows = f.map((r, y) => (y === top || y === top + 1 ? [...r].map((c, x) => (chars.includes(c) && (y === top || (f[y - 1][x] === "." || x === 0)) ? "n" : ".")).join("") : BLK(w)));
    return [BLK(w + 2), ...rows.map((r) => "." + r + "."), BLK(w + 2)];
  });
}

// The villager, 16 × 18: tall black căciulă, big moustache, sheepskin
// cojoc over a white shirt, red sash, white wool trousers, opinci. Facing
// right; the front hand at column 12, the back hand at column 1.
const V_TOP = [
  ".....ffff.......", "....ffffff......", "....ffffff......", "...ffffffff.....", "....sssssss.....", "....ssssskss....",
  "....sskkkkk.....", ".....sssss......", "...ttwwwwtt.....", "..tttwwwwttt....", ".stttwwwwttts...", "..rrrrrrrrrr....",
  "..tttttttttt....",
];
const V_LEGS = {
  a: ["..www....www....", ".www......www...", ".aaa......aaaa.."],
  p: [".....www........", ".....www........", ".....www........", ".....aaaa......."],
  b: ["...www..www.....", "..www....www....", "..aaa....aaaa..."],
  tuck: ["..www...www.....", "..aaa...aaa.....", BLK(16)],
  splay: ["www.......www...", "ww.........ww...", "aa.........aaa.."],
  stand: ["....www.www.....", "....www.www.....", "....aaa.aaaa...."],
};
const V_JUMP = { 8: "s..ttwwwwtt..s..", 9: ".stttwwwwttts...", 10: "..tttwwwwttt...." };
const V_SLIP = { 9: "stttwwwwwttts...", 10: "s.tttwwwwttt.s.." };
const V_LAUGH = { 5: "....ssssskks....", 6: "....sskkkkks....", 7: ".....srrrs......", 9: "s.tttwwwwttt.s..", 10: ".stttwwwwttts..." };
const V_THROW = { 8: "...ttwwwwttsss..", 9: "..tttwwwwttt..s.", 10: ".stttwwwwttt...." };
const V_BRUSH_UP = { 7: ".....sssss..s...", 8: "...ttwwwwttts...", 9: "..tttwwwwttt....", 10: ".stttwwwwttt...." };
const V_BRUSH_DN = { 9: "..tttwwwwtttt...", 10: ".stttwwwwttt.s..", 11: "..rrrrrrrrrr.s.." };
const V_CROUCH = [
  BLK(16), BLK(16), BLK(16), ".....ffff.......", "....ffffff......", "....ffffff......", "...ffffffff.....", "....sssssss.....",
  "....ssssskss....", "....sskkkkk.....", "...ttwwwwtt.....", "..tttwwwwtttt...", "..rrrrrrrrrrt...", ".tttttttttt..s..",
  ".www..wwww...s..", ".www...www..ss..", "aaaa...aaaa.....",
];
// 0–3 walk (1 and 3 ride 1 px higher), 4 jump, 5 slip, 6 crouch (knocking on the ice), 7 laugh, 8 throw, 9 stand, 10 brush up, 11 brush down
const villagerFrames = (top) => [
  [BLK(16), ...top, ...V_LEGS.a], [...top, ...V_LEGS.p], [BLK(16), ...fr(top, { 10: "..tttwwwwttts..." }), ...V_LEGS.b], [...top, ...V_LEGS.p],
  [BLK(16), ...fr(top, V_JUMP), ...V_LEGS.tuck], [BLK(16), ...fr(top, V_SLIP), ...V_LEGS.splay],
  null, [BLK(16), ...fr(top, V_LAUGH), ...V_LEGS.stand], [BLK(16), ...fr(top, V_THROW), ...V_LEGS.stand], [BLK(16), ...top, ...V_LEGS.stand],
  [BLK(16), ...fr(top, V_BRUSH_UP), ...V_LEGS.stand], [BLK(16), ...fr(top, V_BRUSH_DN), ...V_LEGS.stand],
];
const VILLAGER = villagerFrames(V_TOP).map((f) => f || V_CROUCH).map((f, i) => (i === 10 ? dots(f, [[13, 6, "b"], [13, 7, "a"], [14, 7, "a"]]) : i === 11 ? dots(f, [[14, 11, "b"], [14, 12, "a"], [15, 12, "a"]]) : f));
const VF = { walk: 4, jump: 4, slip: 5, crouch: 6, laugh: 7, throw: 8, stand: 9, brushUp: 10, brushDn: 11 };
// Ion on his name day: a sprig of basil in his căciulă.
const ION = VILLAGER.map((f) => { const top = f.findIndex((r) => r.includes("f")); return dots(f, [[9, top, "e"], [10, top - 1 < 0 ? 0 : top - 1, "e"], [9, top + 1, "p"]]); });
// The neighbour with the bucket: a red headscarf (basma) and a long skirt.
const W_TOP = recolour(fr(V_TOP, { 0: "................", 1: ".....rrrr.......", 2: "....rrrrrr......", 3: "...rrrrrrrr.....", 6: "....ssssss......", 7: ".....sssss......" }), [["t", "u"]], [8, 9, 10, 12]);
const W_SKIRT = {
  a: ["..rrrrrrrrr.....", "..rrrrrrrrrr....", ".aaa......aaa..."], p: ["..rrrrrrrrr.....", "..rrrrrrrrr.....", "..rrrrrrrrrr....", ".....aaaa......."],
  b: ["..rrrrrrrrr.....", "..rrrrrrrrrr....", "..aaa....aaa...."], stand: ["..rrrrrrrrr.....", "..rrrrrrrrrr....", "....aaa.aaa....."],
};
const W_SKIRT_ROWS = (rows) => fr(rows, { 11: "..yyyyyyyyyy....", 12: "..rrrrrrrrrr...." });
const NEIGHBOUR = [
  [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.a], [...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.p], [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.b], [...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.p],
  [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, V_JUMP)), ...W_SKIRT.stand], [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, V_SLIP)), ...W_SKIRT.a],
  [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.stand], [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, { 7: ".....srrs.......", 9: "s.uuuwwwwuuu.s..", 10: ".suuuwwwwuuus..." })), ...W_SKIRT.stand],
  [BLK(16), ...W_SKIRT_ROWS(fr(W_TOP, { 8: "...uuwwwwuusss..", 9: "..uuuwwwwuuu..s.", 10: ".suuuwwwwuuu...." })), ...W_SKIRT.stand], [BLK(16), ...W_SKIRT_ROWS(W_TOP), ...W_SKIRT.stand],
].map((f) => recolour(f, [["t", "u"]]));
// The bucket she carries (6 × 6) and the same tipped forward to pour.
const BUCKET = ["..kk..", ".k..k.", "uuuuuu", "uvvvvu", "uvvvvu", ".uuuu."];
const BUCKET_TIP = ["...uu.", "..uvvu", ".uvvvu", "uvvvu.", "uvvu.k", ".uu.k."];
// A small lantern (5 × 7) on a short handle.
const LANTERN = ["..k..", ".kkk.", ".kyk.", "kyyyk", "kyyyk", ".kyk.", ".kkk."];

// The swimmers, 12 × 17: a knitted hat with a pom-pom (it comes off before the
// dive), an old-fashioned striped swimsuit (A = their colour), bare arms and
// feet. Three colourways.
const SW_HAT = ["....nn......", "...AAAA.....", "..AAAAAA....", "..nnnnnn...."];
const SW_HAIR = [BLK(12), BLK(12), "..aaaaa.....", "..aaaaaa...."];
const SW_BODY = [
  "..ssssss....", "..sssskss...", "..ssssss....", "...ssrs.....", "..AAAAAA....", ".snnnnnns...", ".sAAAAAAs...", ".snnnnnns...", "..AAAAAA....", "..nnnnnn....",
];
const SW_LEGS = {
  a: [".ss....ss...", "ss......ss.."], p: ["....ss......", "....ss......", "....sss....."], b: ["..ss..ss....", ".ss....ss..."],
  stand: ["...ss.ss....", "...ss.ss...."], tuck: ["..ss..ss....", BLK(12)],
};
// Body overrides by row of the whole frame (head 4 rows + body 10 rows).
const SW_JUMP = { 6: "s.ssssss.s..", 7: "s..ssrs..s..", 8: ".sAAAAAAs...", 9: "..nnnnnn....", 10: "..AAAAAA....", 11: "..nnnnnn...." };
const SW_SLIP = { 9: "ssnnnnnnss..", 10: "..AAAAAA....", 11: "..nnnnnn...." };
const SW_HAPPY = { 7: "...srrrs....", 9: "snnnnnnnns..", 10: "s.AAAAAA.s..", 11: "..nnnnnn...." };
const SW_DIVE = [
  BLK(12), "...ss.......", "...ss.......", "..aaaaa.....", "..aaaaaa....", "..ssssss....", "..sssskss...", "..ssssss....", "...ssrs.....",
  "..AAAAAA....", "..nnnnnn....", "..AAAAAA....", "..nnnnnn....", "..AAAAAA....", "..nnnnnn....", "...ss.ss....", "...ss.ss....",
];
// 0–3 run, 4 jump, 5 slip, 6 dive (arms over the head), 7 happy (arms out), 8 stand
function swimmerFrames(head) {
  const top = [...head, ...SW_BODY];
  return [
    [BLK(12), ...top, ...SW_LEGS.a], [...top, ...SW_LEGS.p], [BLK(12), ...fr(top, { 13: ".nnnnnnns..." }), ...SW_LEGS.b], [...top, ...SW_LEGS.p],
    [BLK(12), ...fr(top, SW_JUMP), ...SW_LEGS.tuck], [BLK(12), ...fr(top, SW_SLIP), ...SW_LEGS.a],
    SW_DIVE, [BLK(12), ...fr(top, SW_HAPPY), ...SW_LEGS.stand], [BLK(12), ...top, ...SW_LEGS.stand],
  ];
}
const SWF = { walk: 4, jump: 4, slip: 5, dive: 6, happy: 7, stand: 8 };
const SUITS = ["r", "u", "e"]; // red, blue, green stripes
const suit = (frames, k) => frames.map((f) => recolour(f, [["A", k]]));
const SWIMMER_HAT = swimmerFrames(SW_HAT), SWIMMER = swimmerFrames(SW_HAIR);
// Swimming, 16 × 9: head and shoulders above the water, the arms stroking
// (the river is drawn over the lower rows). Frame 2: the winner, the float held up.
const SWIM = [
  [BLK(16), ".........aaaa...", "........aaaaaa..", "..ss....sssskss.", "...ss...ssssss..", "....sAAAAAAsrs..", "....AnnnnnnAA...", "....nAAAAAAnn...", "....AnnnnnnAA..."],
  [BLK(16), ".........aaaa...", "........aaaaaass", "........sssskss.", "........ssssss..", "....AAAAAAAAss..", "....nnnnnnnnn...", "....AAAAAAAAA...", "....nnnnnnnnn..."],
  ["............TT..", ".........aaaTTs.", "........aaaaa.s.", "........ssssks.s", "........ssssss.s", "....AAAAAAAAss..", "....nnnnnnnnn...", "....AAAAAAAAA...", "....nnnnnnnnn..."],
];
// Out of the water, 12 × 17: wrapped in a checked blanket, wet hair, bare
// feet; frames 0–1 shiver (teeth chattering), 2 still.
const BL_BODY = [".mmmmmmmm...", "mmcmmcmmmm..", "mmmmmmmmmm..", "mcmmcmmcmm..", "mmmmmmmmmm..", "mmcmmcmmcm..", ".mmmmmmmm...", "..ss..ss....", ".sss..sss..."];
const BL_HEAD = [BLK(12), BLK(12), "...aaaaa....", "..aaaaaa....", "..ssssss....", "..sssskss...", "..ssssss....", "...ssss....."];
const BLANKET = [
  [...BL_HEAD, ...BL_BODY],
  [...fr(BL_HEAD, { 7: "...srrs....." }), ...BL_BODY.slice(0, 7).map((r) => "." + r.slice(0, 11)), ...BL_BODY.slice(7)],
  [...BL_HEAD, ...BL_BODY],
];
// The float they race for: a small wooden block, 6 × 3.
const FLOAT = [".TTTT.", "TllllT", ".aaaa."];

// Horse and rider, 24 × 21, facing right; the horse trots (0–3), leaps (4),
// skids (5). Ribbons (R) in the mane on the feast days.
const HR_TOP = [
  "..........ffff..........", ".........ffffff.........", ".........ffffff.........", "..........ssssss........", "..........ssssks....j.j.",
  "..........skkkk....jjhj.", ".........ttwwtt...jjhhhh", "........tttwwttss.Rhhhkh", "........tttwwtt..jjhhhhh", "........rrrrrrr.jRhhhhhh",
  "........ttttttt.jhhh..hn", ".jj....hhhhaahhhhhh.....", "jjj..hhhhhhaahhhhhh.....", "jj..hhhhhhhaahhhhh......", "j...hhhhhhhhhhhhhh......",
  "j...hhhhhhhhhhhhhh......", "....hhhhhhhhhhhhhh......",
];
const HR_LEGS = [
  [".....hh..hh...hh..hh....", "....hh....hh..hh...hh...", "....jj....jj..jj...jj..."],
  [".....hh.hh.....hhhh.....", "......hhh.......hh......", "......jj........jj......"],
  [".....hh..hh...hh..hh....", "......hh.hh....hh.hh....", "......jj.jj....jj.jj...."],
  [".....hhhh.....hh.hh.....", "......hh.......hhh......", "......jj........jj......"],
  ["...hhh..........hhhh....", "..jj...............jj...", "........................"],
  ["..hh..............hh....", ".hh................hh...", "jj..................jj.."],
];
const HORSE = HR_LEGS.map((l) => [...HR_TOP, ...l]);
const greyHorse = (frames) => frames.map((f) => recolour(f, [["h", "x"], ["j", "X"]]).map((r, y) => (y >= 11 && y <= 15 ? [...r].map((c, x) => (c === "x" && (x * 7 + y * 3) % 11 === 0 ? "X" : c)).join("") : r)));
const ribbons = (frames, on) => frames.map((f) => recolour(f, [["R", on ? "r" : "j"]]));
const silhouette = (frames) => frames.map((f) => f.map((r) => r.replace(/[^.]/g, "S")));
// The horse alone (no rider, no saddle), 24 × 21, standing for the grooming:
// frames: ribbons 0, 1, 2, 3 (red, yellow, red on the mane), each with the tail still / swishing.
const H_ALONE = fr(HR_TOP, {
  0: BLK(24), 1: BLK(24), 2: BLK(24), 3: BLK(24), 4: "....................j.j.", 5: "...................jjhj.", 6: "..................jjhhhh",
  7: ".................jjhhhkh", 8: ".................jjhhhhh", 9: "................jjhhhhhh", 10: "...............jjhhh..hn", 11: ".jj....hhhhhhhhhhhh.....",
  12: "jjj..hhhhhhhhhhhhhh.....", 13: "jj..hhhhhhhhhhhhhh......",
});
const H_STAND = [".....hh..hh....hh.hh....", ".....hh..hh....hh.hh....", ".....jj..jj....jj.jj...."];
// The ribbons, one after the other: red at the top of the mane, yellow lower down, red on the forelock.
const RIBBON_AT = [[[16, 7, "r"], [17, 7, "r"], [16, 8, "r"]], [[15, 9, "y"], [16, 9, "y"], [14, 10, "y"]], [[21, 4, "r"], [21, 3, "r"], [22, 3, "r"]]];
const GROOM_HORSE = [0, 1, 2, 3].flatMap((n) => {
  const base = dots([...H_ALONE, ...H_STAND], RIBBON_AT.slice(0, n).flat());
  const swish = fr(base, { 11: "..j....hhhhhhhhhhhh.....", 12: ".jjj.hhhhhhhhhhhhhh.....", 13: "..jj.hhhhhhhhhhhhh......", 14: "...jhhhhhhhhhhhhhh......", 15: "...jhhhhhhhhhhhhhh......" });
  return [base, swish];
});
// Snow on the groomed horse's back (on the outlined 26 × 23 grid).
const SNOW_BACK = [dots(Array(23).fill(BLK(26)), [9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19].map((x) => [x, 12, "n"]).concat([[10, 11, "n"], [11, 11, "n"], [14, 11, "n"], [17, 11, "n"]]))];

// Ice and frost (no outline): icicles of three lengths, a frost crystal.
const ICICLES = [["izq", "izq", ".z."], ["izq", "izq", "izq", ".z.", ".q."], ["iizqq", ".izq.", ".izq.", ".izq.", ".izq.", "..z..", "..z..", "..q.."]];
const FROST = ["..i..", ".izi.", "izqzi", ".izi.", "..i.."];
// A strip tile per frost level: one crystal and a gap that narrows as the frost thickens (scale 1).
const frostTile = (w) => FROST.map((r) => r + BLK(w - 5));
// The river along the bottom of the screen (no outline), a 16 × 10 tile; the icy one has floes.
const WAVES = [
  "....ii..........", "..izzzi.....ii..", "izqqqqzi..izzzi.", "qqqqqqqqzzqqqqqz", "qqQqqqqqqqqqQqqq", "QqqqqQqqqqqqqqqQ",
  "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ", "QQQQQQQQQQQQQQQQ",
];
const WAVES_ICE = fr(WAVES, { 1: "..izzzi.nnnn....", 2: "izqqqqzinnnnnni.", 3: "qqqqqqqqzzqqqqqz", 5: "QqnnnQqqqqqqqqqQ", 6: "QQQQQQQQQQnnQQQQ" });
// Basil (busuioc) tied with red thread, 9 × 12.
const BASIL = [
  "..L...L..", "..e.L.e..", ".ee.e.ee.", "..pe.ep..", ".eepeeee.", "ee.ppp.ee", "...ppp...", "...rrr...", "...rpr.r.", "...ppp.r.", "..p.p.p..", "..p.p.p..",
];
// The swimmer sitting on a card in the blanket with a hot mug, 14 × 15
// (rows 13–14 hang over the front of the card): 0 holding, 1 sipping.
const SIT_BASE = [
  BLK(14), "...aaaaa......", "..aaaaaa......", "..ssssss......", "..sssskss.....", "..ssssss......", "...ssss.......", ".mmmmmmmm.....",
  "mmcmmcmmsuu...", "mmmmmmmmsuuu..", "mcmmcmmmmuu...", "mmmmmmmmmmmmm.", ".mmcmmcmmmmmm.", "..........ss..", ".........sss..",
];
const SIT = [SIT_BASE, fr(SIT_BASE, { 5: "..ssssssuu....", 6: "...sssssuuu...", 7: ".mmmmmmmsuu...", 8: "mmcmmcmmm.....", 9: "mmmmmmmmm.....", 10: "mcmmcmmmm....." })];
// A mild winter: sunbathing on a towel with sunglasses, 22 × 6 (A: the suit).
const SUNBATHE = [[
  "..aaa.................", ".asssss...............", ".skkgss.AAnnAAnnssss..", ".sssss.snnAAnnAAsssss.", "rrrrrrrrrrrrrrrrrrrrrr", "nrnrnrnrnrnrnrnrnrnrnr",
]];

const ART = {
  villager: { frames: VILLAGER, pal: BB_PAL }, villagerSnow: { frames: snowOn(VILLAGER, "f"), ring: false, pal: BB_PAL },
  ion: { frames: ION, pal: BB_PAL }, ionSnow: { frames: snowOn(ION, "f"), ring: false, pal: BB_PAL },
  neighbour: { frames: NEIGHBOUR, pal: BB_PAL }, neighbourSnow: { frames: snowOn(NEIGHBOUR, "r"), ring: false, pal: BB_PAL },
  bucket: { frames: [BUCKET], pal: BB_PAL }, bucketTip: { frames: [BUCKET_TIP], pal: BB_PAL }, lantern: { frames: [LANTERN], pal: BB_PAL },
  ...Object.fromEntries(SUITS.flatMap((k, i) => [
    [`swimHat${i}`, { frames: suit(SWIMMER_HAT, k), pal: BB_PAL }], [`swimBare${i}`, { frames: suit(SWIMMER, k), pal: BB_PAL }],
    [`swim${i}`, { frames: suit(SWIM, k), pal: BB_PAL }], [`hat${i}`, { frames: [suit([SW_HAT], k)[0]], pal: BB_PAL }],
  ])),
  blanket: { frames: BLANKET, pal: BB_PAL }, float: { frames: [FLOAT], pal: BB_PAL },
  horse: { frames: ribbons(HORSE, true), pal: BB_PAL }, horseGrey: { frames: greyHorse(ribbons(HORSE, true)), pal: BB_PAL },
  horseFog: { frames: silhouette(HORSE), pal: BB_PAL }, horseSnow: { frames: snowOn(HORSE, "f"), ring: false, pal: BB_PAL },
  groomHorse: { frames: GROOM_HORSE, pal: BB_PAL }, groomSnow: { frames: SNOW_BACK, ring: false, pal: BB_PAL },
  icicle0: { frames: [ICICLES[0]], ring: false, pal: BB_PAL }, icicle1: { frames: [ICICLES[1]], ring: false, pal: BB_PAL }, icicle2: { frames: [ICICLES[2]], ring: false, pal: BB_PAL },
  ...Object.fromEntries([40, 28, 20, 14].map((w, i) => [`frost${i}`, { frames: [frostTile(w)], ring: false, scale: 1, pal: BB_PAL }])),
  waves: { frames: [WAVES], ring: false, pal: BB_PAL }, wavesIce: { frames: [WAVES_ICE], ring: false, pal: BB_PAL },
  basil: { frames: [BASIL], pal: BB_PAL }, sit: { frames: SIT, pal: BB_PAL },
  sunbathe: { frames: SUNBATHE.map((f) => recolour(f, [["A", "r"]])), pal: BB_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure: the unit tests check them)
// How cold the story is: 2 freezing (thick ice, shivering, frozen splashes),
// 1 cold (ice, blankets), 0 cool (no ice), -1 a mild winter (relieved
// swimmers who sunbathe afterwards).
const chill = (ctx) => ({ freezing: 2, cold: 1, cool: 0 })[ctx.band] ?? -1;
// Which scene a sequence plays (pass counts from 1; the scenes take turns).
const SCENES = { lead: ["check", "groom"], day0: ["dive", "race"], day1: ["splash", "trot"], after: ["tea", "stroll"] };
function sceneFor(ctx, pass) {
  const key = ctx.part === "day" ? (ctx.dayIndex >= 1 ? "day1" : "day0") : ctx.part === "after" ? "after" : "lead";
  return SCENES[key][(pass - 1) % 2];
}
// How much ice (0 = none … 4): it grows over the lead-up, holds on the day,
// shrinks in the afterglow; thicker when freezing; none in a mild winter.
function iceLevel(ctx) {
  const c = chill(ctx);
  if (c <= 0) return 0;
  const f = c === 2 ? 1 : 0;
  if (ctx.part === "lead") return Math.min(4, 1 + Math.min(1, ctx.dayIndex) + f);
  if (ctx.part === "after") return f ? 3 : ctx.daysFromDay <= 1 ? 2 : 1;
  return 2 + f;
}
// Ribbons in the groomed horse's mane at the start: none two days before, one on the eve.
const ribbonsAt = (ctx) => (ctx.daysToDay <= 1 ? 1 : 0);
// How many basil sprigs on the cards in the afterglow.
const basilCount = (ctx) => (ctx.daysFromDay <= 1 ? 2 : 4);
// Icicles along a card's bottom edge of width W at a level: [{ x, k (0–2: length) }], the same for the same card.
function icicleRow(W, seed, level) {
  if (level <= 0) return [];
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const gap = [0, 34, 24, 17, 12][Math.min(4, level)], out = [];
  for (let x = 6 + rnd() * gap; x < W - 10; x += gap * (0.6 + rnd() * 0.8)) {
    const r = rnd(), k = level >= 3 ? (r < 0.4 ? 2 : r < 0.8 ? 1 : 0) : level === 2 ? (r < 0.15 ? 2 : r < 0.6 ? 1 : 0) : r < 0.3 ? 1 : 0;
    out.push({ x: Math.round(x), k });
  }
  return out;
}
// The card the swimmers climb out onto: a low card in view (not under the
// river), preferably one over the float, else the nearest of the lowest two.
function climbCard(cards, x, vh) {
  const ok = cards.filter((c) => c.r - c.l >= 90 && c.top < vh - 70).sort((a, b) => b.top - a.top);
  if (!ok.length) return null;
  const low = ok.filter((c) => c.top >= ok[0].top - 140);
  const over = low.find((c) => x >= c.l + 20 && x <= c.r - 20);
  if (over) return over;
  const near = (c) => Math.min(Math.abs(x - c.l), Math.abs(x - c.r));
  return ok.slice(0, 2).sort((a, b) => near(a) - near(b))[0];
}
// A card for a scene on its top: wide enough, upper screen, not avoided, not
// the weather card itself nor a card right under it (its text stays
// readable: the scene stands up to `tall` px over the card); one of the top four.
function pickCard(cards, need, avoid = [], own = null, rnd = Math.random, tall = 50) {
  let o = own && cards.find((c) => c.el === own);
  if (own && !o && own.getBoundingClientRect) { const b = own.getBoundingClientRect(); o = { top: b.top, height: b.height, l: b.left, r: b.right }; } // over the perch line: measured once here
  const under = (c) => o && c.top >= o.top && c.top - (o.top + (o.height || 0)) < tall && c.l < o.r && c.r > o.l;
  const fit = (c) => c.width >= need && !avoid.includes(c.el) && c.top < innerHeight * 0.75;
  const ok = cards.filter((c) => fit(c) && c.el !== own && !under(c)).sort((a, b) => a.top - b.top || a.left - b.left);
  const any = ok.length ? ok : cards.filter((c) => fit(c) && c.el !== own);
  return any.length ? any[Math.floor(rnd() * Math.min(4, any.length))] : null;
}
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;

// ---- the cast: several characters on the card tops at once
// cardPass (core/70-toolkit.js) runs one character; the dive and the race
// need several together, so this is a small local version with the same
// rules: card-tied (data-sf-tied), a scroll / resize / dialog (run.halt)
// ends it at once with a hop-out of everyone, footprints in the snow caps,
// a puff on landing; without two cards the actors are fixed to the screen
// (data-sf-fixed). The same as Ignat's (seasons/ignat.js) plus swap(): PROMOTE.
const PAD = 26;
// The actor names (data-sf-actor) the tests and the self-test look for.
const ACT = { swimmer: { name: "swimmer" }, rider: { name: "rider" }, villager: { name: "villager" }, ion: { name: "ion" }, neighbour: { name: "neighbour" } };
function cast(run, tied) {
  const live = new Set();
  const C = { halted: false, done: false, actors: [], hops: null, vw: innerWidth, vh: innerHeight };
  C.actor = (sp, name, o = {}) => {
    const el = run.actor(sp, name);
    el.dataset[tied ? "sfTied" : "sfFixed"] = "";
    if (o.dress) o.dress(el);
    const a = { el, sp, w: sp.w, h: sp.h, x: -999, y: -999, d: 1, walk: [], n: o.n || 4, speed: o.speed || 70, cycle: o.cycle || 480, strips: el.querySelectorAll("img.st") };
    C.actors.push(a);
    return a;
  };
  C.at = (a, x, y) => ({ transform: `translate(${Math.round(x - a.w / 2)}px,${Math.round(y - a.h + 2)}px)` });
  C.move = (el, kf, ms, easing = "linear") => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const an = run.fx(el, kf, { duration: Math.max(1, ms), easing, fill: "forwards" });
    live.add(an);
    an.finished.then(() => {
      live.delete(an);
      if (C.halted || run.dead) return res(false);
      Object.assign(el.style, kf[kf.length - 1]);
      an.cancel();
      res(true);
    }, () => { live.delete(an); res(false); });
  });
  C.wait = async (ms) => (await run.sleep(ms)) && !C.halted && !run.dead;
  C.pose = (a, frame, dir = a.d) => { // frame -1 = the walk cycle
    a.walk.forEach((w) => w.cancel());
    a.walk = [];
    a.d = dir;
    a.el.fl.style.transform = dir < 0 ? "scaleX(-1)" : "";
    a.strips.forEach((img) => {
      if (frame < 0) a.walk.push(run.loop(img, a.w, a.cycle, a.n));
      else img.style.transform = `translateX(${-frame * a.w}px)`;
    });
  };
  // Another sheet of the same size for the body (the hat comes off).
  C.swap = (a, sp) => { a.strips[0].src = sp.url; };
  C.place = (a, x, y, d = a.d) => { a.x = x; a.y = y; a.d = d; Object.assign(a.el.style, C.at(a, x, y)); };
  C.walk = (a, g, x1, speed = a.speed) => {
    const d = Math.sign(x1 - a.x) || a.d, x0 = a.x, ms = (Math.abs(x1 - x0) / speed) * 1000, step = a.cycle / 2;
    C.pose(a, -1, d);
    if (g && g.c && g.c.cap) for (let t = step / 2; t < ms; t += step) run.later(t, () => { if (!C.halted) CAPS.dent(g.c, x0 + ((x1 - x0) * t) / ms - d * 3); });
    a.x = x1;
    return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x1, a.y)], ms);
  };
  C.jump = (a, x1, y1, lift, frame = 4, ms) => {
    const x0 = a.x, y0 = a.y, dist = Math.hypot(x1 - x0, y1 - y0);
    C.pose(a, frame, Math.sign(x1 - x0) || a.d);
    const kf = Array.from({ length: 9 }, (_, i) => { const t = i / 8; return C.at(a, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t - lift * 4 * t * (1 - t)); });
    a.x = x1;
    a.y = y1;
    return C.move(a.el, kf, ms || Math.min(1400, 420 + dist * 0.7));
  };
  C.land = (a, g) => {
    run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.16,.8)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 240, easing: "ease-out" });
    if (g && g.c && g.c.cap) puff(run, a.x, a.y);
  };
  C.drop = async (a, g, x, d) => {
    C.place(a, x, g.y, d);
    C.pose(a, 4, d);
    const ok = await C.move(a.el, [C.at(a, x, -8), C.at(a, x, g.y)], Math.min(1000, 450 + g.y * 0.6), "cubic-bezier(.5,0,1,1)");
    if (ok) C.land(a, g);
    return ok;
  };
  C.exit = (a, d = a.d) => C.jump(a, d > 0 ? C.vw + a.w : -a.w, a.y + 100, 90);
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    for (const an of live) { try { an.commitStyles(); } catch (e) { /* not rendered */ } an.cancel(); }
    live.clear();
    C.hops = Promise.all(C.actors.filter((a) => a.el.isConnected).map((a) => {
      return run.fx(a.el, hopOut(a.el), { duration: 350, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
    }));
  };
  C.watch = async () => { // run.halt() (scroll, resize, dialog) only flags run.halted: look every 40 ms
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
// A scene on the cards: route from `side`, script(C, legs, cards); legs is
// null without two usable cards (the actors are then fixed to the screen).
async function onCards(run, side, script) {
  const cards = DECOR.forPass(run.owner), legs = route(cards, PAD, innerWidth, innerHeight, side);
  const C = cast(run, !!legs);
  run.halted = false;
  run.tied = !!legs;
  if (legs) C.watch();
  try {
    await script(C, legs, cards);
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const a of C.actors) { a.walk.forEach((w) => w.cancel()); a.el.remove(); }
    run.tied = false;
  }
  return !C.halted && !run.dead;
}
const bottomAt = (a, u) => ({ transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * a.w)}px),calc(100vh - ${a.h}px))` });
function stroll(C, a, d, ms) {
  C.pose(a, -1, d);
  return C.move(a.el, [bottomAt(a, d > 0 ? 0 : 1), bottomAt(a, d > 0 ? 1 : 0)], ms);
}

// ---- little effects
// Particles flying from (x0, y0) to (x1, y1) on an arc (the bucket's water,
// a splash); frozen: white crystals that twinkle and sink slowly.
function spray(run, parent, x0, y0, x1, y1, o = {}) {
  const n = o.n || 10, frozen = !!o.frozen;
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.background = frozen ? (i % 3 ? "#ffffff" : "#bfe6ff") : i % 3 ? "#9ad0ff" : "#5a8fd6";
    if (o.z) p.style.zIndex = o.z;
    parent.appendChild(p);
    const jx = (Math.random() - 0.5) * (o.spread || 14), jy = (Math.random() - 0.5) * 8, lift = o.lift != null ? o.lift : 18 + Math.random() * 12;
    const kf = [0, 0.5, 1].map((t) => ({
      transform: `translate(${(x0 + (x1 + jx - x0) * t).toFixed(1)}px,${(y0 + (y1 + jy - y0) * t - lift * 4 * t * (1 - t)).toFixed(1)}px) scale(${frozen && t === 1 ? 1.3 : 1})`, opacity: 1,
    }));
    if (frozen) kf.push({ transform: `${kf[2].transform} translateY(${10 + Math.random() * 10}px) scale(.8)`, opacity: 0.9 }, { transform: `${kf[2].transform} translateY(${18 + Math.random() * 10}px) scale(.5)`, opacity: 0 });
    else kf.push({ transform: `${kf[2].transform} translateY(6px)`, opacity: 0 });
    run.fx(p, kf, { duration: (frozen ? 1500 : 650) + Math.random() * 250, delay: (o.delay || 0) + i * (o.every || 25), easing: "ease-out", fill: "both" })
      .finished.then(() => p.remove(), () => p.remove());
  }
}
// Steam rising (from a hot mug, from swimmers out of the icy water).
function steam(run, parent, x, y, n = 3) {
  for (let i = 0; i < n; i++) {
    const p = document.createElement("div");
    p.className = "pt";
    p.style.cssText = "width:5px;height:5px;border-radius:3px;background:rgba(255,255,255,.95);box-shadow:0 0 0 1px rgba(110,130,155,.35)";
    parent.appendChild(p);
    const dx = (Math.random() - 0.5) * 8;
    run.fx(p, [{ transform: `translate(${x + dx}px,${y}px) scale(.6)`, opacity: 0 }, { transform: `translate(${x + dx * 1.5}px,${y - 8}px) scale(1)`, opacity: 0.9, offset: 0.3 },
      { transform: `translate(${x + dx * 2 + (Math.random() - 0.5) * 6}px,${y - 24}px) scale(1.6)`, opacity: 0 }], { duration: 1300, delay: i * 260, easing: "ease-out", fill: "both" })
      .finished.then(() => p.remove(), () => p.remove());
  }
}
// A puff of breath in front of a face (freezing air).
const breath = (run, x, y, d, parent) => puff(run, x + d * 4, y, { n: 3, spread: 8, colour: "#ffffff", ms: 700, parent });
// A sprite frame as HTML at x, y in a decoration box; cls names it; flip mirrors it.
function pix(sp, f, x, y, cls = "", flip = false) {
  return `<div class="${cls}" style="position:absolute;left:${x}px;top:${y}px;width:${sp.w}px;height:${sp.h}px${flip ? ";transform:scaleX(-1)" : ""}">`
    + `<div style="position:absolute;inset:0;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;left:0;top:0;max-width:none;image-rendering:pixelated;transform:translateX(${-f * sp.w}px)"></div></div>`;
}
const glowHtml = (size, x, y) => `<div class="glow" style="width:${size}px;height:${size}px;left:${x - size / 2}px;top:${y - size / 2}px"></div>`;
const lampOn = (ctx) => ctx.phase === "night" || ctx.phase === "dusk" || ctx.family === "fog";
const boxesOf = (d) => (d && !d.dead ? [...d.boxes.values()] : []);
// The look of a walking villager: umbrella in rain, snow on the hat, a lantern after dark.
function dressVillager(run, el, look, ctx, snowSp) {
  if (look.acc === "umbrella") run.wear(el, sharedArt().umbrella, 9, -14, "umbrella");
  else if (look.acc === "snow" && snowSp) run.wear(el, snowSp, null, null, "snow");
  if (lampOn(ctx)) { run.glow(el, 100, 30, 26); run.wear(el, sprites().lantern, 22, 22, "lantern"); }
}

// ---- decorations
// Icicles under the card bottoms and frost on the card tops; level 0–4,
// length factor k (they shrink while melting).
function iceOn(run, level) {
  const S = sprites(), sp = [S.icicle0, S.icicle1, S.icicle2];
  // One wrapper per card (it scales; cheap on phones), the icicles inside it.
  const wrap = (box) => box.el.firstChild;
  const ice = run.decorate({
    id: "ice", zone: "bottom", h: 20, inset: 5, sink: 1, data: { level, k: 1 },
    draw(box) {
      const c = box.card, row = icicleRow(box.w, Math.round(c.left) * 7919 + Math.round(c.width) * 104729, box.data.level);
      box.el.innerHTML = `<div class="bb-ice" style="position:absolute;inset:0;transform-origin:50% 0;transform:scaleY(${box.data.k})">`
        + row.map((ic) => `<img alt="" src="${sp[ic.k].url}" width="${sp[ic.k].w}" height="${sp[ic.k].h}" style="position:absolute;top:0;left:${ic.x}px;max-width:none;image-rendering:pixelated">`).join("") + "</div>";
    },
    grow: (box) => wrap(box).animate([{ transform: "scaleY(0)", opacity: 0.4 }, { transform: `scaleY(${box.data.k})`, opacity: 1 }], { duration: 2200, delay: 150 + (box.i % 6) * 160, easing: "ease-out", fill: "backwards" }),
    leave: (g) => Promise.all([...g.querySelectorAll(".bb-ice")].map((el) => run.fx(el, [{ opacity: 1 }, { transform: "scaleY(.2)", opacity: 0 }], { duration: 1200, easing: "ease-in", fill: "forwards" }).finished)),
  });
  const frost = run.decorate({
    id: "frost", zone: "top", h: 5, inset: 6, sink: 3, data: { level },
    keep: () => run.ctx().family !== "snow", // the snow caps cover the tops in snow
    draw(box) {
      const t = S[`frost${Math.min(3, Math.max(0, box.data.level - 1))}`]; // one strip of repeated crystals per card
      box.el.innerHTML = `<div style="position:absolute;inset:0;background:url(${t.url}) repeat-x ${(box.card.left * 3) % t.w}px 0/${t.w}px ${t.h}px;image-rendering:pixelated;opacity:.95"></div>`;
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 2200 }),
  });
  return { ice, frost };
}
// More ice (the frost tightens) or less (it melts): k = length factor.
function setIce(run, st, level, k) {
  const { ice, frost } = st;
  if (ice && !ice.dead) {
    const grow = level > ice.data.level, k0 = ice.data.k;
    Object.assign(ice.data, { level, k });
    DECOR.redraw(ice);
    for (const box of boxesOf(ice)) run.fx(box.el.firstChild, [{ transform: `scaleY(${grow ? 0.4 : k0})` }, { transform: `scaleY(${k})` }], { duration: grow ? 1400 : 1000, delay: (box.i % 6) * 90, easing: "ease-out", fill: "backwards" });
  }
  if (frost && !frost.dead && level !== frost.data.level) { frost.data.level = level; DECOR.redraw(frost); }
}
// Drops falling from a few icicle tips (melting).
function drips(run, ice, n = 4) {
  for (const box of boxesOf(ice)) {
    const imgs = [...box.el.querySelectorAll("img")];
    for (let i = 0; i < Math.min(n, imgs.length); i++) {
      const img = imgs[Math.floor(Math.random() * imgs.length)], x = img.offsetLeft + img.width / 2 - 1, y = img.offsetTop + img.height * ice.data.k;
      const p = document.createElement("div");
      p.className = "pt";
      p.style.cssText = "width:2px;height:3px;background:#5d9fd0";
      box.el.appendChild(p);
      run.fx(p, [{ transform: `translate(${x}px,${y - 2}px)`, opacity: 0 }, { transform: `translate(${x}px,${y}px)`, opacity: 1, offset: 0.3 }, { transform: `translate(${x}px,${y + 26}px)`, opacity: 0 }],
        { duration: 900, delay: i * 380 + Math.random() * 300, easing: "ease-in", fill: "both" }).finished.then(() => p.remove(), () => p.remove());
    }
  }
}
// The grooming on a card: the horse (no rider) and a villager with a brush,
// ribbons going into the mane; a lantern after dark, snow on the back in snow.
function groomSpot(run, c, at, ribbons) {
  const S = sprites(), hw = S.groomHorse.w, vw = S.villager.w, W = hw + vw - 6, H = S.groomHorse.h + 4;
  return run.decorate({
    id: "groom", zone: "centre-top", at, w: W, h: H, inset: 10, sink: 2,
    data: { card: c.el, ribbons, swish: 0, vf: VF.stand },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const ctx = run.dead ? box.ctx || {} : run.ctx(), dt = box.data, snow = ctx.family === "snow";
      let h = "";
      if (lampOn(ctx)) h += glowHtml(90, -10, H - 18) + pix(S.lantern, 0, -18, H - S.lantern.h);
      h += pix(S.groomHorse, dt.ribbons * 2 + dt.swish, 0, H - S.groomHorse.h, "bb-horse");
      if (snow) h += pix(S.groomSnow, 0, -2, H - S.groomHorse.h - 2);
      h += pix(S.villager, dt.vf, hw - 6, H - S.villager.h, "bb-groom", true);
      if (snow) h += pix(S.villagerSnow, dt.vf, hw - 8, H - S.villager.h - 2, "", true);
      box.el.innerHTML = h;
    },
    grow: (box) => box.el.animate([{ opacity: 0, transform: "translateY(-6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 800, easing: "ease-out" }),
  });
}
const setData = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } return true; };
const hop = (run, d, sel, px = 6, ms = 380) => { for (const b of boxesOf(d)) { const el = b.el.querySelector(sel); if (el) run.fx(el, [{ transform: "translateY(0)" }, { transform: `translateY(${-px}px)`, offset: 0.4 }, { transform: "translateY(0)" }], { duration: ms, easing: "ease-out" }); } return true; };
// Basil sprigs tied with red thread, on the top-left corners of n cards.
function basilOn(run, n) {
  const S = sprites(), cards = DECOR.forPass(run.owner).filter((c) => c.width >= 120).slice(0, n).map((c) => c.el);
  return run.decorate({
    id: "basil", zone: "top-left", w: S.basil.w, h: S.basil.h, inset: 8, sink: 4, data: { cards },
    pick: (cs, d) => cs.filter((c) => d.data.cards.includes(c.el)),
    draw: (box) => { box.el.innerHTML = pix(S.basil, 0, 0, 0, "bb-basil"); },
    grow: (box) => box.el.animate([{ transform: "translateY(-30px) rotate(-20deg)", opacity: 0 }, { transform: "translateY(0) rotate(4deg)", opacity: 1, offset: 0.7 }, { transform: "rotate(0)" }], { duration: 900, delay: box.i * 300, easing: "ease-in", fill: "backwards" }),
  });
}
// The swimmer of the day, still in the blanket, with a hot mug on a card
// (a mild winter: sunbathing on a towel instead).
function teaSpot(run, c, at, sun) {
  const S = sprites(), sp = sun ? S.sunbathe : S.sit, lamp = lampOn(run.ctx()), W = sp.w + (lamp ? 16 : 0), H = sp.h;
  return run.decorate({
    id: "warm-up", zone: "centre-top", at, w: W, h: H, inset: 10, sink: sun ? 3 : 8,
    data: { card: c.el, f: 0, sun, lamp },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const dt = box.data;
      let h = "";
      if (dt.lamp) h += glowHtml(80, W - 8, H - 18) + pix(S.lantern, 0, W - 14, H - S.lantern.h - (dt.sun ? 3 : 8));
      h += pix(sp, dt.f, 0, 0, "bb-sit");
      box.el.innerHTML = h;
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 900 }),
  });
}

// ---- the river (the day): fixed to the bottom of the screen, scenery for
// the dive (no data-sf-* tag), drawn over the swimmers' lower half so they
// are in the water; lanterns on the banks after dark.
function riverOn(run, ctx) {
  const S = sprites(), sp = chill(ctx) === 2 ? S.wavesIce : S.waves, H = sp.h;
  const el = document.createElement("div");
  el.className = "bb-river";
  el.style.cssText = `position:absolute;left:0;bottom:0;width:100%;height:${H}px;z-index:2;overflow:hidden;opacity:0`;
  el.innerHTML = `<div style="position:absolute;left:0;top:0;width:calc(100% + ${sp.w}px);height:${H}px;background:url(${sp.url}) repeat-x 0 0/${sp.w}px ${H}px;image-rendering:pixelated"></div>`;
  const fxl = document.createElement("div"); // splashes and the float, over the water
  fxl.style.cssText = "position:absolute;inset:0;z-index:3";
  run.stage.append(el, fxl);
  if (lampOn(ctx)) for (const u of [0.06, 0.94]) {
    const L = document.createElement("div");
    L.style.cssText = `position:absolute;left:calc(${u * 100}vw - ${S.lantern.w / 2}px);bottom:${H - 4}px;width:${S.lantern.w}px;height:${S.lantern.h}px`;
    L.innerHTML = `<img alt="" src="${S.lantern.url}" width="${S.lantern.w}" height="${S.lantern.h}">`;
    run.glow(L, 110, S.lantern.w / 2, S.lantern.h / 2);
    el.after(L);
    run.fx(L, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, fill: "both" });
    (fxl.lamps || (fxl.lamps = [])).push(L);
  }
  run.fx(el.firstChild, [{ transform: "translateX(0)" }, { transform: `translateX(${-sp.w}px)` }], { duration: 1500, iterations: Infinity });
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, fill: "forwards" });
  return {
    el, fxl, H, surface: () => innerHeight - H + 5,
    async remove() {
      const all = [el, fxl, ...(fxl.lamps || [])];
      if (!run.dead) await Promise.all(all.map((e) => run.fx(e, [{ opacity: 1 }, { opacity: 0 }], { duration: 700, fill: "forwards" }).finished.catch(() => {})));
      all.forEach((e) => e.remove());
    },
  };
}

// ---- the lead-up: the frost comes
// A villager drops onto a card, crouches and knocks on the ice (chips fly;
// the frost tightens), then goes on; in a mild winter there is only water,
// and he looks round, puzzled. Freezing: his breath shows, and he slips.
async function checkIce(run, ctx, S, look, side, st) {
  const c = chill(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  return onCards(run, side, async (C, legs) => {
    const v = C.actor(S.villager, ACT.villager.name, { speed: 62 * k, cycle: 480 / k, dress: (el) => dressVillager(run, el, look, ctx, S.villagerSnow) });
    if (!legs) { await stroll(C, v, side, 9000); return; }
    const g = legs[0], d = Math.sign(g.x1 - g.x0) || side;
    if (!(await C.drop(v, g, g.x0, d)) || !(await C.walk(v, g, g.x0 + (g.x1 - g.x0) * 0.5))) return;
    C.pose(v, VF.crouch);
    if (!(await C.wait(350))) return;
    for (let i = 0; i < 3; i++) {
      run.fx(v.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,.95)" }, { transform: "scale(1,1)" }], { duration: 180 });
      puff(run, v.x + d * 12, v.y - 1, { n: 4, spread: 12, colour: c >= 1 ? "#eef9ff" : "#5d9fd0", ms: 380 });
      if (c === 2 && i === 1) breath(run, v.x + d * 10, v.y - 22, d);
      if (!(await C.wait(420))) return;
    }
    C.pose(v, VF.stand);
    if (c >= 1) {
      if (st.ice && st.ice.ice && !st.ice.ice.dead && st.ice.ice.data.level < 4) setIce(run, st.ice, st.ice.ice.data.level + 1, 1); // the frost tightens
      if (c === 2) breath(run, v.x + d * 10, v.y - 26, d);
      if (!(await C.jump(v, v.x, v.y, 10, VF.jump, 300))) return; // a satisfied little hop: it holds
    } else {
      for (const dir of [-d, d]) { C.pose(v, VF.stand, dir); if (!(await C.wait(500))) return; }
    }
    if (!(await C.wait(300))) return;
    // on along the route; on ice without snow he slips once
    if (look.slip) {
      if (!(await C.walk(v, g, v.x + (g.x1 - v.x) * 0.4))) return;
      C.pose(v, VF.slip);
      run.fx(v.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
      const x1 = v.x + d * 34;
      if (!(await C.move(v.el, [C.at(v, v.x, v.y), C.at(v, x1, v.y)], 650, "cubic-bezier(.2,.7,.3,1)"))) return;
      v.x = x1;
    }
    if (!(await C.walk(v, g, g.x1))) return;
    for (let i = 1; i < Math.min(3, legs.length); i++) {
      if (!(await C.jump(v, legs[i].x0, legs[i].y, 30 + Math.abs(legs[i].x0 - v.x) * 0.15))) return;
      C.land(v, legs[i]);
      if (c === 2) breath(run, v.x + v.d * 10, v.y - 26, v.d);
      if (!(await C.walk(v, legs[i], legs[i].x1))) return;
    }
    await C.exit(v);
  });
}
// The horses are groomed and get ribbons in their manes (a card decoration).
async function groomBeat(run, ctx, S, st) {
  if (!st.groom || st.groom.dead) {
    if (!(await run.settle(1500))) return;
    const cards = DECOR.forPass(run.owner), need = S.groomHorse.w + S.villager.w + 8;
    const c = cards.length >= 2 ? pickCard(cards, need, [], ownCard(run)) : null;
    if (!c) { await run.sleep(2000); return; }
    st.groom = groomSpot(run, c, 0.5, ribbonsAt(ctx));
    if (st.groom.dead || !(await run.sleep(1000))) return;
  }
  const d = st.groom, c = chill(ctx);
  const brush = async (n) => {
    for (let i = 0; i < n; i++) {
      setData(d, { vf: VF.brushUp });
      if (!(await run.sleep(260))) return false;
      setData(d, { vf: VF.brushDn });
      if (!(await run.sleep(260))) return false;
    }
    return setData(d, { vf: VF.stand });
  };
  const swish = async () => { setData(d, { swish: 1 }); if (!(await run.sleep(300))) return false; return setData(d, { swish: 0 }); };
  const puffs = () => {
    for (const b of boxesOf(d)) {
      if (c === 2) { breath(run, b.x + S.groomHorse.w - 2, b.y + 18, 1, d.g); breath(run, b.x + S.groomHorse.w - 2, b.y + 22, -1, d.g); }
      else puff(run, b.x + S.groomHorse.w * 0.5, b.y + b.h - 18, { n: 4, spread: 26, colour: "#c99a63", ms: 500, parent: d.g }); // dust from the coat
    }
    return true;
  };
  const ribbon = async () => {
    if (d.dead || d.data.ribbons >= 3) return hop(run, d, ".bb-horse", 5);
    setData(d, { vf: VF.brushUp });
    if (!(await run.sleep(500))) return false;
    setData(d, { ribbons: d.data.ribbons + 1, vf: VF.stand });
    for (const b of boxesOf(d)) puff(run, b.x + S.groomHorse.w * 0.68, b.y + 10, { n: 5, spread: 14, colour: d.data.ribbons === 2 ? "#f2c443" : "#d63a33", parent: d.g });
    return hop(run, d, ".bb-horse", 7, 420);
  };
  await run.beats(() => brush(4), puffs, 600, swish, 700, () => brush(3), 400, ribbon, 1400, swish, 900, () => hop(run, d, ".bb-groom", 5), 1600);
}

// ---- the day: the cold-water dive
// Three swimmers race over the card tops, throw their hats off and dive
// from the last card into the river; they swim for the wooden float (who
// gets there first?), then climb out onto a low card, wrapped in blankets,
// shivering and steaming; in a mild winter they come out relieved.
async function dive(run, ctx, S, look, side) {
  const c = chill(ctx), k = look.hurry ? LOOKS.HURRY : 1, R = riverOn(run, ctx), first = run.pass % 3;
  try {
    await onCards(run, side, async (C, legs, cards) => {
      const vh = C.vh, vw = C.vw, surf = R.surface(), ids = [0, 1, 2].map((i) => (first + i) % 3);
      const glow = (el) => { if (look.glow) run.glow(el, 70, 14, 20); };
      const runners = ids.map((id) => C.actor(S[`swimHat${id}`], ACT.swimmer.name, { speed: (105 + Math.random() * 35) * k, cycle: 300 / k, dress: glow }));
      runners.forEach((a, i) => { a.id = ids[i]; });
      const swimY = surf + 4; // feet line of the swim sprite: head and shoulders above the water
      if (!legs) { // no cards: they just swim across
        const sw = runners.map((a) => C.actor(S[`swim${a.id}`], ACT.swimmer.name, { n: 2, cycle: 520 }));
        runners.forEach((a) => { a.el.style.opacity = "0"; });
        await Promise.all(sw.map(async (a, i) => {
          if (!(await C.wait(i * 600))) return;
          C.place(a, side > 0 ? -a.w : vw + a.w, swimY, side);
          C.pose(a, -1, side);
          a.x = side > 0 ? vw + a.w : -a.w;
          return C.move(a.el, [C.at(a, side > 0 ? -a.w : vw + a.w, swimY), C.at(a, a.x, swimY)], 7000 + i * 500);
        }));
        return;
      }
      const L = legs.slice(0, 3), last = L[L.length - 1], dEnd = Math.sign(last.x1 - last.x0) || side;
      const xDive = Math.min(vw - 40, Math.max(40, last.x1 + dEnd * 70));
      let xt = xDive + dEnd * 170;
      if (xt < 50 || xt > vw - 50) xt = Math.min(vw - 50, Math.max(50, xDive - dEnd * 170));
      const tDir = Math.sign(xt - xDive) || dEnd;
      const float = C.actor(S.float, "float");
      float.el.style.zIndex = "3";
      float.el.style.opacity = "0";
      C.place(float, xt, surf + 1);
      const out = []; // in the order they reach the float: the first one takes it
      // one swimmer, start to finish
      const swimmer = async (a, i) => {
        if (!(await C.wait(i * 420)) || !(await C.drop(a, L[0], L[0].x0, Math.sign(L[0].x1 - L[0].x0) || side))) return false;
        for (let j = 0; j < L.length; j++) {
          if (!(await C.walk(a, L[j], L[j].x1))) return false;
          if (j + 1 < L.length) { if (!(await C.jump(a, L[j + 1].x0, L[j + 1].y, 26 + Math.abs(L[j + 1].x0 - a.x) * 0.15, 4, Math.min(900, 380 + Math.abs(L[j + 1].x0 - a.x) * 0.6)))) return false; C.land(a, L[j + 1]); }
        }
        // hats off!
        const hat = C.actor(S[`hat${a.id}`], "hat");
        C.place(hat, a.x, a.y - a.h + 14);
        C.swap(a, S[`swimBare${a.id}`]);
        C.move(hat.el, [C.at(hat, a.x, a.y - a.h + 14), { ...C.at(hat, a.x - a.d * 30, a.y - a.h - 30), opacity: 1 }, { ...C.at(hat, a.x - a.d * 50, a.y - a.h + 10), opacity: 0 }], 900, "ease-out");
        if (c === 2) breath(run, a.x + a.d * 8, a.y - 26, a.d);
        if (!(await C.wait(250))) return false;
        // the dive: a leap off the card, head first, into the river
        const xw = Math.min(vw - 20, Math.max(20, xDive + (i - 1) * 26));
        run.fx(a.el.sq, [{ transform: "rotate(0deg)" }, { transform: `rotate(${dEnd * -20}deg)`, offset: 0.25 }, { transform: `rotate(${dEnd * 150}deg)` }], { duration: 900, easing: "ease-in", fill: "forwards" });
        if (!(await C.jump(a, xw, surf + a.h + 6, 46, SWF.dive, Math.min(1300, 600 + (surf - a.y) * 0.5)))) return false;
        a.el.style.opacity = "0";
        if (i === 0) run.fx(float.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
        spray(run, R.fxl, xw, surf, xw - 14, surf - 6, { n: 6, lift: 22, frozen: c === 2, every: 10 });
        spray(run, R.fxl, xw, surf, xw + 14, surf - 6, { n: 6, lift: 22, frozen: c === 2, every: 10 });
        // swimming for the float
        const s = C.actor(S[`swim${a.id}`], ACT.swimmer.name, { n: 2, cycle: 560, speed: 50 + Math.random() * 40 });
        s.el.style.zIndex = "1";
        C.place(s, xw, swimY + 14, tDir);
        C.pose(s, -1, tDir);
        if (!(await C.move(s.el, [C.at(s, xw, swimY + 14), C.at(s, xw, swimY)], 350, "ease-out"))) return false;
        s.y = swimY;
        const stopAt = xt - tDir * 4;
        if (!(await C.walk(s, null, stopAt))) return false;
        if (!float.taken) { // first there: the float is theirs
          float.taken = true;
          run.fx(float.el, [{ opacity: 1 }, { opacity: 0 }], { duration: 200, fill: "forwards" });
          s.won = true;
          C.pose(s, 2);
          run.fx(s.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-6px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 500, easing: "ease-out" });
          if (!(await C.wait(900))) return false;
        } else {
          C.pose(s, 0);
          if (!(await C.wait(400))) return false;
        }
        out.push({ s, a, i });
        return true;
      };
      const ok = await Promise.all(runners.map((a, i) => swimmer(a, i)));
      if (!ok.every(Boolean)) return;
      // out of the water, onto a low card
      const cc = climbCard(DECOR.forPass(run.owner), xt, vh) || null;
      const blanket = c >= 0;
      const outers = [];
      await Promise.all(out.map(async ({ s, a }, rank) => {
        if (!(await C.wait(rank * 260))) return false;
        const o = C.actor(blanket ? S.blanket : S[`swimBare${a.id}`], ACT.swimmer.name, { n: 2, cycle: c === 2 ? 160 : 260 });
        outers.push(o);
        o.won = s.won;
        const sx = s.x;
        s.el.style.opacity = "0";
        C.place(o, sx, surf + o.h, tDir);
        if (!cc) { C.pose(o, blanket ? 2 : SWF.stand, tDir); return C.jump(o, sx, surf + 8, 26, blanket ? 2 : SWF.stand, 500); }
        const cx = Math.min(cc.r - PAD - 34, Math.max(cc.l + PAD + 34, xt)), x = Math.min(cc.r - PAD, Math.max(cc.l + PAD, cx + (rank - 1) * 34 * tDir));
        if (!(await C.jump(o, x, cc.top - (cc.cap ? 2 : 0), 50, blanket ? 2 : SWF.jump, 750))) return false;
        C.land(o, { c: cc });
        return true;
      }));
      if (C.halted || run.dead) return;
      // shivering and steaming (or relieved, in a mild winter); the winner shows the float
      for (const o of outers) {
        if (o.won) run.wear(o.el, S.float, (o.w - S.float.w) / 2, -10, "float");
        if (blanket) C.pose(o, -1); else C.pose(o, SWF.happy);
      }
      for (let t = 0; t < 6; t++) {
        for (const o of outers) {
          if (blanket) steam(run, run.stage, o.x - 2, o.y - o.h + 10, 2);
          if (c === 2 && t % 2 === 0) breath(run, o.x + o.d * 6, o.y - o.h + 22, o.d);
          if (!blanket && t % 2 === 0) run.fx(o.el.sq, [{ transform: "translateY(0)" }, { transform: "translateY(-7px)", offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, easing: "ease-out" });
        }
        if (!(await C.wait(450))) return;
      }
      await Promise.all(outers.map(async (o, i) => (await C.wait(i * 220)) && C.exit(o, i % 2 ? -tDir : tDir)));
    });
  } finally {
    await R.remove();
  }
}
// The horse race: two riders gallop over the cards, the winner rears up.
// Fog: they come out of it as silhouettes first; night: lanterns; freezing:
// the horses' breath shows.
function horseLook(run, el, look, ctx, S) {
  if (look.acc === "snow") run.wear(el, S.horseSnow, null, null, "snow");
  if (ctx.family === "fog") {
    const sil = run.wear(el, S.horseFog, null, null, "fog");
    run.fx(sil, [{ opacity: 1 }, { opacity: 1, offset: 0.3 }, { opacity: 0 }], { duration: 3200, fill: "forwards" });
  }
  if (look.glow) run.glow(el, 120, 26, 24);
}
async function race(run, ctx, S, look, side) {
  const k = look.hurry ? LOOKS.HURRY : 1, c = chill(ctx);
  return onCards(run, side, async (C, legs) => {
    const pair = [S.horse, S.horseGrey].map((sp) => C.actor(sp, ACT.rider.name, { speed: (150 + Math.random() * 30) * k, cycle: 300 / k, dress: (el) => horseLook(run, el, look, ctx, S) }));
    if (!legs) { await Promise.all(pair.map(async (a, i) => (await C.wait(i * 500)) && stroll(C, a, side, 4200 - i * 300))); return; }
    let done = 0;
    await Promise.all(pair.map(async (a, i) => {
      if (!(await C.wait(i * 380)) || !(await C.drop(a, legs[0], legs[0].x0, Math.sign(legs[0].x1 - legs[0].x0) || side))) return;
      for (let j = 0; j < legs.length; j++) {
        if (c === 2 && j % 2 === 0) breath(run, a.x + a.d * 26, a.y - 26, a.d);
        if (!(await C.walk(a, legs[j], legs[j].x1))) return;
        if (j + 1 < legs.length) { if (!(await C.jump(a, legs[j + 1].x0, legs[j + 1].y, 30 + Math.abs(legs[j + 1].x0 - a.x) * 0.15))) return; C.land(a, legs[j + 1]); }
      }
      if (done++ === 0) { // the winner rears up
        C.pose(a, 4);
        if (!(await C.move(a.el.sq, [{ transform: "rotate(0)" }, { transform: `rotate(${-24 * a.d}deg)`, offset: 0.4 }, { transform: `rotate(${-24 * a.d}deg)`, offset: 0.7 }, { transform: "rotate(0)" }], 900, "ease-in-out"))) return;
      }
      await C.exit(a);
    }));
  });
}

// ---- Sf. Ion (7 Jan): the name-day splash, then the horses again, relaxed
async function splash(run, ctx, S, look, side) {
  const c = chill(ctx);
  return onCards(run, side, async (C, legs, cards) => {
    const ion = C.actor(S.ion, ACT.ion.name, { speed: 60, cycle: 480, dress: (el) => dressVillager(run, el, look, ctx, S.ionSnow) });
    const nb = C.actor(S.neighbour, ACT.neighbour.name, { speed: 60, cycle: 480, dress: (el) => { if (look.acc === "snow") run.wear(el, S.neighbourSnow, null, null, "snow"); if (lampOn(ctx)) run.glow(el, 90, 16, 20); } });
    const bucket = run.wear(nb.el, S.bucket, 21, 22, "bucket");
    if (!legs) { await Promise.all([stroll(C, ion, side, 8000), C.wait(1200).then((ok) => ok && stroll(C, nb, side, 8000))]); return; }
    // a card of its own for the scene (not the weather card, not right under it), else the longest leg
    const pc = pickCard(cards, 150, [], ownCard(run), Math.random, 44);
    const g = pc ? { c: pc, x0: side > 0 ? pc.l + PAD : pc.r - PAD, x1: side > 0 ? Math.min(pc.r - PAD, pc.l + PAD + 190) : Math.max(pc.l + PAD, pc.r - PAD - 190), y: pc.top - (pc.cap ? 2 : 0) }
      : legs.reduce((b, l) => (Math.abs(l.x1 - l.x0) > Math.abs(b.x1 - b.x0) ? l : b), legs[0]);
    const d = Math.sign(g.x1 - g.x0) || side, xn = g.x0 + (g.x1 - g.x0) * 0.8;
    if (!(await C.drop(nb, g, xn, -d))) return;
    C.pose(nb, VF.stand, -d);
    if (!(await C.wait(500)) || !(await C.drop(ion, g, g.x0, d))) return;
    const stop = (xn - d * 38 - g.x0) * d > 0 ? xn - d * 38 : g.x0;
    if (!(await C.walk(ion, g, stop))) return;
    C.pose(ion, VF.stand, d);
    if (!(await C.wait(450))) return;
    // the bucket!
    C.pose(nb, VF.throw, -d);
    bucket.src = S.bucketTip.url;
    Object.assign(bucket.style, { left: "24px", top: "12px" });
    const bx = nb.x - d * 16, by = nb.y - 26;
    spray(run, run.stage, bx, by, ion.x + d * 2, ion.y - 30, { n: 14, spread: 16, lift: 14, frozen: c === 2, every: 18 });
    if (!(await C.wait(320))) return;
    C.pose(ion, VF.jump, d);
    if (!(await C.jump(ion, ion.x - d * 6, ion.y, 14, VF.jump, 360))) return;
    spray(run, run.stage, ion.x, ion.y - 30, ion.x, ion.y, { n: 6, spread: 18, lift: 0, frozen: c === 2, every: 60 }); // drips
    if (c === 2) breath(run, ion.x + d * 10, ion.y - 26, d);
    bucket.src = S.bucket.url;
    Object.assign(bucket.style, { left: "21px", top: "22px" });
    // both laugh
    C.pose(ion, VF.laugh, d);
    C.pose(nb, VF.laugh, -d);
    for (let i = 0; i < 4; i++) {
      for (const a of [ion, nb]) run.fx(a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,.94) translateY(1px)" }, { transform: "scale(1,1)" }], { duration: 320, delay: a === nb ? 80 : 0 });
      if (!(await C.wait(360))) return;
    }
    // Ion shakes the water off and goes on his way, over her head; she the other way
    run.fx(ion.el.sq, [0, -6, 6, -4, 4, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 500 });
    puff(run, ion.x, ion.y - 20, { n: 8, spread: 30, colour: c === 2 ? "#ffffff" : "#9ad0ff" });
    if (!(await C.wait(600))) return;
    await Promise.all([C.exit(ion, d), C.wait(300).then((ok) => ok && C.exit(nb, -d))]);
  });
}
async function trot(run, ctx, S, look, side) {
  return cardPass(run, {
    sprite: run.pass % 4 === 2 ? S.horseGrey : S.horse, name: "rider", side, look: { ...look, slip: false }, speed: 58, cycle: 560,
    dress: (el) => horseLook(run, el, look, ctx, S),
  });
}

// ---- the afterglow (8–9 Jan)
async function tea(run, ctx, S, st) {
  const d = st.tea;
  if (!d || d.dead) { await run.sleep(3000); return; }
  const c = chill(ctx), sun = d.data.sun;
  const sip = async () => {
    if (sun) return hop(run, d, ".bb-sit", 2, 600);
    setData(d, { f: 1 });
    if (!(await run.sleep(900))) return false;
    return setData(d, { f: 0 });
  };
  const steamUp = () => { if (!sun) for (const b of boxesOf(d)) steam(run, d.g, b.x + 21, b.y + 12, 3); return true; };
  const shiver = () => { if (!sun && c >= 1 && ctx.daysFromDay <= 1) for (const b of boxesOf(d)) { const el = b.el.querySelector(".bb-sit"); if (el) run.fx(el, [0, 1, -1, 1, -1, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 500 }); } return true; };
  const melt = () => {
    if (st.ice && st.ice.ice && !st.ice.ice.dead && c < 2) drips(run, st.ice.ice, 3);
    return true;
  };
  await run.beats(steamUp, melt, 900, shiver, 700, sip, 900, steamUp, 1200, melt, 800, shiver, 600, sip, 900, steamUp, 1500, melt, 1200);
  // the icicles shrink a little with every sequence (unless it is still freezing)
  if (st.ice && st.ice.ice && !st.ice.ice.dead && c < 2) {
    const k = Math.max(0.25, st.ice.ice.data.k - 0.2);
    if (k <= 0.3) DECOR.retire(st.ice.ice); else setIce(run, st.ice, st.ice.ice.data.level, k);
  }
}
async function strollAfter(run, ctx, S, look, side, st) {
  if (st.ice && st.ice.ice && !st.ice.ice.dead && chill(ctx) < 2) drips(run, st.ice.ice, 2);
  if (await run.settle(1500)) {
    await cardPass(run, { sprite: S.ion, name: "ion", side, look, speed: 46, cycle: 560, dress: (el) => dressVillager(run, el, look, ctx, S.ionSnow) });
  }
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), look = LOOKS.of(ctx);
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1, st = run.bb || (run.bb = {});
  // the window's decorations, made once: the ice (all parts), the basil and the warm-up (afterglow)
  if (!st.made) {
    st.made = true;
    if (!(await run.settle(1500))) return;
    const lvl = iceLevel(ctx);
    if (lvl > 0) st.ice = iceOn(run, lvl);
    if (ctx.part === "after") {
      st.basil = basilOn(run, basilCount(ctx));
      const cards = DECOR.forPass(run.owner), sun = chill(ctx) < 0;
      const cc = cards.length >= 2 ? pickCard(cards, (sun ? S.sunbathe.w : S.sit.w) + 60, [], ownCard(run)) : null;
      if (cc) st.tea = teaSpot(run, cc, 0.6, sun);
      if (!(await run.sleep(1200))) return;
    }
  }
  const scene = sceneFor(ctx, run.pass);
  if (scene === "groom") return groomBeat(run, ctx, S, st);
  if (scene === "tea") return tea(run, ctx, S, st);
  if (scene === "stroll") return strollAfter(run, ctx, S, look, side, st);
  if (!(await run.settle(1500))) return;
  if (scene === "check") return checkIce(run, ctx, S, look, side, st);
  if (scene === "dive") return dive(run, ctx, S, look, side);
  if (scene === "race") return race(run, ctx, S, look, side);
  if (scene === "splash") return splash(run, ctx, S, look, side);
  return trot(run, ctx, S, look, side);
}

defineSeason({
  id: "boboteaza",
  name: "Boboteaza",
  date: DATE.fixed(1, 6, 1, 7),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy" },
    caps: true,
    actor: { name: "the swimmers", select: '[data-sf-actor="swimmer"]' },
  },
  internals: {
    ART, BB_PAL, VILLAGER, VF, ION, NEIGHBOUR, SWIMMER, SWIMMER_HAT, SWF, SWIM, BLANKET, HORSE, GROOM_HORSE, ICICLES, BASIL, SIT,
    chill, sceneFor, SCENES, iceLevel, ribbonsAt, basilCount, icicleRow, climbCard, pickCard, dots, recolour, snowOn, sprites,
  },
});
} // end of the show's own code
}

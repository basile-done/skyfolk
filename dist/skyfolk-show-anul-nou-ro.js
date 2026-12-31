// Skyfolk 0.3.6, show file "anul-nou-ro": built from src/seasons/anul-nou-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.6";
export const id = "anul-nou-ro";
export const helpers = ["fireworks","midnight","route","spots","trail"];
export default function (K) {
"use strict";
const { $, CAPS, DATE, DECOR, LOOKS, PAL, SEASONS, actorAt, actorNamed, blank, breath, breather, cardPass, cardSpots, castPass, clockArt, clockFrame, clockHands, clockOn, clockStrike, confettiBlow, confettiOn, confettiSweep, defineSeason, dots, evening, flyby, follow, followTrail, fr, fwRects, fwVolley, groupPass, lazyArt, line, midnightBeat, out, popperBurst, puff, px, route, rule, shown, spotFrame, stamp, upperCards } = K;
{ // the show's own code
// anul-nou-ro: Anul Nou, 29 Dec–3 Jan (lead-up 29–30: children rehearse Plugușorul on the cards with a bell and a cracking whip, then pull a little decorated plough, while a sorcova gets its paper flowers; 31 Dec: Plugușorul in full all day, at nightfall the goat and the bear of the masked bands dance to a drum between two rounds of Plugușorul, at night a clock strikes twelve and a child with a sparkler watches the town's fireworks; 1 Jan: in the morning the sorcova taps every card into flower among confetti, later the children play with the paper; afterglow 2–3 Jan: confetti thinning, a party hat, an empty glass and a burnt-out sparkler, a child sweeps)
//
// The Romanian New Year. On New Year's Eve children go from house to house
// with Plugușorul: a well-wishing verse, a bell (talanca), a whip that cracks
// and a small plough decorated with fir and ribbons; after sunset the buhai
// goes along, a small tub with a skin head and a tuft of horsehair that is
// pulled to make it bellow. At nightfall the masked bands of Moldova and
// Bucovina go round too: Capra (a dancer under a ribboned cloth, a goat's
// head with a clacking wooden jaw) and Ursul (a dancer in a bear costume with
// red tassels by the ears, his face showing under the bear's head), with a
// drummer. At midnight the fireworks of the town; the children on the cards
// light nothing but a sparkler. On the morning of 1 January children go with
// the sorcova, a stick of coloured paper flowers, and tap people lightly
// wishing them health; it is over at noon. The children: the bell boy (fur
// căciulă, sheepskin vest), the whip boy (black căciulă), the plough boy
// (cream căciulă), the buhai boy (grey căciulă, brown coat), the drummer
// (blue vest) and a girl in a red headscarf with the sorcova.
//
// The fireworks are the `fireworks` family's volley (dev/SEASONS.md,
// "Fireworks"): the town's rockets go up from below the cards, a burst every
// few seconds; the family keeps them small, one-off, two alive at most, and
// decides each rocket's fate by the weather. The clock, its strike, the
// confetti on the cards, the sweeping and the paper poppers are the
// `midnight` family's; the evening of the 31st is the eve ("before"), the
// small hours of 1 Jan still the party ("after"). The masks cross the cards
// as the `route` family's groupPass.
// Weather: rain (a rocket in three fizzles, the others fly; umbrellas; the
// bear shakes the drops off), a storm (the family's rule: no fireworks), fog
// (bursts become soft coloured glows), snow (snow on the hats, footprints,
// the plough cuts a furrow through the snow caps, confetti lies on the snow),
// freezing (breath puffs), wind (confetti blows off the cards sideways,
// bursts drift), night (a warm glow around the children).

// ---- art
const AN_PAL = {
  ...PAL,
  h: "#5b4638", f: "#eadcc0", m: "#d9a521", p: "#f49ac1", i: "#a46bd6", c: "#ee8a2c", x: "#7a7672", t: "#e2bd5a",
}; // h fur, f fleece, m brass, p pink, i violet, c orange, x ash grey, t straw
const MASK_PAL = { ...PAL, m: "#c4a57a", x: "#6b4428", q: "#b98b5e", c: "#e98a2b" }; // m the goat head's wood, x bear fur, q the bear's snout and paws, c orange
const sub = (rows, map) => rows.map((r) => [...r].map((ch) => map[ch] || ch).join(""));
const blank = (w, n) => Array.from({ length: n }, () => ".".repeat(w));
// A 3 × 3 paper flower (petals c, centre e) on rows at x, y (centre).
function flowerAt(rows, x, y, c, e = c === "y" ? "c" : "y") {
  const g = rows.map((r) => [...r]);
  const set = (cx, cy, ch) => { if (g[cy] && cx >= 0 && cx < g[cy].length) g[cy][cx] = ch; };
  set(x, y - 1, c); set(x - 1, y, c); set(x + 1, y, c); set(x, y + 1, c); set(x, y, e);
  return g.map((r) => r.join(""));
}

// The boys, 12 × 16, facing right: a template (H hat, F its fur, V vest,
// T embroidery, B sash) over 13 rows, then the legs. The front hand is at
// column 10, row 9 (props and umbrellas go there).
const BOY_TOP = [
  "...HHHHH....", "..HHFHHHH...", "..HHHHHFH...", "..FFFFFFF...", "..asssss....", "..assskss...", "...sssrs....",
  "..wwwwwww...", "..VwwTwwV...", "..VwwwwwVss.", "..VwTwTwV...", "..VVVVVVV...", "...BBBBB....",
];
// The girl: red headscarf with white dots, fleece collar, green coat with a fleece hem.
const GIRL_TOP = [
  "....rrr.....", "...rnrrr....", "..rrrrnrr...", "..rrrrrrr...", "..rsssss....", "..rssskss...", "..rrssds....",
  "...rffff....", "..eeeeeee...", "..eeeeeeess.", "..eneeene...", ".eeeeeeeee..", ".fffffffff..",
];
const LEGS = [
  ["...kk.kk....", "..kk...kk...", ".aaa....aaa."], ["....kkk.....", "....kkk.....", "....aaaa...."],
  ["...kk.kk....", "...kk..kk...", "..aaa..aaa.."], ["....kkk.....", "....kk.k....", "....aaaaa..."],
  ["...kk.kk....", "..kk...kk...", "..aa....aa.."], [".kk.....kk..", "kk.......kk.", "aa.......aa."],
];
const BOY_STYLES = {
  bell: { H: "h", F: "f", V: "l", T: "r", B: "r" },
  whip: { H: "k", F: "x", V: "b", T: "y", B: "e" },
  plough: { H: "f", F: "l", V: "d", T: "y", B: "y" },
  buhai: { H: "x", F: "f", V: "h", T: "e", B: "r" },
  drum: { H: "h", F: "l", V: "u", T: "y", B: "r" },
};
// Six frames (walk 0–3, jump 4: arms up, slip 5: arms out) from a 13-row top.
// o.snow: the hat's top row in snow; o.back: row 10 with the back hand out (the rope).
function kid(top, o = {}) {
  const row = (r) => top[r];
  const up = "s." + row(8).slice(2, 9) + ".s.", noHand = row(9).slice(0, 9) + "...", out = "s." + row(9).slice(2, 9) + ".s.";
  return LEGS.map((legs, f) => {
    let t = top;
    if (f === 4) t = fr(t, { 8: up, 9: noHand });
    if (f === 5) t = fr(t, { 9: out });
    if (o.back) t = fr(t, { 10: o.back });
    if (o.snow) t = fr(t, { 0: o.snow });
    return [...t, ...legs];
  });
}
const boy = (style, o) => kid(sub(BOY_TOP, BOY_STYLES[style]), o);
const BOY_SNOW = "...nnnnn....", GIRL_SNOW = "....nnn.....";
const girl = (o) => kid(GIRL_TOP, o);

// The little plough (14 × 16, rows 6–15): handle with a fir sprig and
// ribbons, the beam, a share and a small wheel; the rope runs to the boy's
// back hand. The plough boy is the plough + a boy: 26 × 16.
const PLOUGH = [
  ...blank(14, 6),
  ".e.e..........", "eeeee.........", ".rby..........", "..b...........", "..b.......llll", "..bbbbbbbbl...",
  "..bb.rr.b.....", "...kb...k.....", "...kkk.kbk....", "....kk..k.....",
];
const PLOUGH_BUMP = [...PLOUGH.slice(1), ".".repeat(14)]; // the plough bumps up 1 px on the passing steps
function ploughKid(snow) {
  return boy("plough", { snow: snow ? BOY_SNOW : null, back: "ls" + sub(BOY_TOP, BOY_STYLES.plough)[10].slice(2) }).map((rows, f) => {
    const pl = f === 1 || f === 3 ? PLOUGH_BUMP : PLOUGH;
    return rows.map((r, i) => pl[i] + r);
  });
}

// Props held in the front hand (pictures pinned to the child; they flip with it).
const BELL = ["..a..", ".aaa.", ".mmm.", "mmmmm", "mmnmm", "mmmmm", "..k.."];
const WHIP = [
  [".........", ".....kkk..", "....k...k.", "...b.....k", "...b.....k", "..b.....k.", "..b....k..", ".b........", ".b........", "b.........", "b.........", ".........."].map((r) => r.padEnd(10, ".")),
  [".........k", "........k.", ".......k..", "...bkkk...", "...b......", "..b.......", "..b.......", ".b........", ".b........", "b.........", "b.........", ".........."],
];
let SORCOVA = blank(7, 14).map((r, i) => (i >= 6 ? "...b..." : r));
for (const [x, y, c] of [[1, 1, "r"], [5, 1, "u"], [3, 3, "p"], [1, 5, "y"], [5, 5, "i"]]) SORCOVA = flowerAt(SORCOVA, x, y, c);
SORCOVA = fr(SORCOVA, { 6: "..gbg.." }); // a bit of tinsel under the flowers
// The buhai, a small tub lying on its side, its skin head to the front with the tuft of horsehair.
const BUHAI = [".bbbbbbf..", "baabaabff.", "bbbbbbbffk", "baabaabffk", "bbbbbbbf.k", ".bbbbbb..k"];
// The drum hung in front of the drummer, 5 × 7: the stick up, the stick on the skin.
const DRUM_SKIN = ["nnnnn", "ryryr", "rryrr", "ddddd"];
const DRUM = [["...b.", "..b..", ".....", ...DRUM_SKIN], [".....", ".....", ".bbb.", ...DRUM_SKIN]];
const SPARKLER = ["n.n", ".y.", "nyn", ".x.", ".x.", ".x.", ".x.", ".x.", ".x.", ".x."];
const BROOM = ["b.....", ".b....", "..b...", "..b...", ".rrr..", ".tttt.", "tttttt", "tttttt"];
const POP = ["y...y", ".n.n.", "..y..", ".n.n.", "y...y"]; // the whip's crack

// Capra: a dancer under a ribboned cloth; the goat head (wood, horns with
// ribbons, bells) on a stick in front, its lower jaw clacks. 20 × 16, facing
// right. Frames: walk 1–4 (the jaw clacks every other step), jump, slip,
// stand jaw shut, stand jaw open. The head reads as a goat's, not a horse's:
// short horns swept back, an ear sticking out behind, a short blunt muzzle
// and a dark beard under the chin (on the lower jaw: it drops when it opens;
// dark, so that it shows on white cards).
const GOAT_HEAD = [
  "aa.......",
  ".aar.....",
  "..aaau...",
  "...mmmmm.",
  "bbmmmkmmm",
  "...mmmmmm",
  "....mmmm.",
  "....bb...",
  ".....b...",
];
const GOAT_OPEN = fr(GOAT_HEAD, { 6: "....mmrr.", 7: "....bmmm." });
const GOAT_CLOTH = [
  ".......rrr.....",
  ".....rrryrrr...",
  "...rrurrrrrerr.",
  "..rrrrrnrrrrrrr",
  ".rrerrrrrurrrrr",
  ".rrrrryrrrrrrer",
  ".rrrurrrrrrnrrr",
  ".yeuvyeuvyeuvye",
  ".y.u.y.u.y.u.y.",
];
const GL = {
  a: [".....bb....bb.......", "....bb......bb......", "...kkk......kkk....."],
  b: ["......bb..bb........", "......bb..bb........", ".....kkk..kkk......."],
  c: ["....bb....bb........", ".....bb....bb.......", ".....kkk...kkk......"],
  stand: [".....bb....bb.......", ".....bb....bb.......", "....kkk...kkk......."],
  jump: ["....bb.....bb.......", "...kk.......kk......", ".".repeat(20)],
  slip: ["...bb.......bb......", "..bb.........bb.....", ".kk...........kk...."],
};
function goat(legs, open) {
  let g = stamp(blank(20, 13), GOAT_CLOTH, 0, 4);
  g = stamp(g, open ? GOAT_OPEN : GOAT_HEAD, 11, 0);
  g = dots(g, [[12, 9, "y"], [13, 10, "y"]]); // bells
  return [...g, ...legs];
}
const CAPRA = [goat(GL.a, false), goat(GL.b, true), goat(GL.c, false), goat(GL.b, true), goat(GL.jump, true), goat(GL.slip, true), goat(GL.stand, false), goat(GL.stand, true)];
const CAPRA_SNOW = CAPRA.map((f) => dots(f, [[7, 4, "n"], [8, 4, "n"], [9, 4, "n"], [6, 5, "n"], [14, 3, "n"], [15, 3, "n"]]));

// Ursul: a dancer in a bear costume, the bear's head worn as a hood with the
// dancer's face under it, red tassels by the ears, a red belt and his own
// boots. 16 × 20, facing right. Frames: walk 1–4, jump, slip, stand, arms up.
const BEAR_UP = [
  "..xx.....xx.....",
  ".rxqxxxxxqxr....",
  "rxxxxxxxxxxxrr..",
  "rxxxxxxkxxxqqq..",
  ".xxxxxxxxxxqqkq.",
  ".xxxxxxxxxxqqq..",
  "..xxxsssssxx....",
  "..xxxssksrxx....",
  "...xxxxxxxx.....",
  "..xxxxxxxxxxx...",
  ".xxxxxxxxxxxxx..",
  "xx.xxxxxxxxx.xx.",
  "xx.xxxxxxxxx.xq.",
  "q..rrcrrcrrr....",
  "...xxxxxxxxx....",
  "...xxxxxxxxx....",
  "...xxxxxxxxx....",
];
const BEAR_ARMS_UP = { 9: "q.xxxxxxxxxxxq..", 10: "xxxxxxxxxxxxxx..", 11: ".x.xxxxxxxxx.x..", 12: "...xxxxxxxxx....", 13: "...rrcrrcrrr...." };
const BL = {
  a: ["...xxx...xxx....", "..xxx.....xxx...", "..kkk.....kkkk.."],
  b: ["....xxx.xxx.....", "....xxx.xxx.....", "...kkkk.kkkk...."],
  stand: ["...xxx...xxx....", "...xxx...xxx....", "..kkkk...kkkk..."],
  jump: ["..xxx.....xxx...", ".kkk.......kkk..", ".".repeat(16)],
  slip: ["..xxx.......xxx.", ".xxx.........xxx", ".kk...........kk"],
};
const BEAR = [
  [...BEAR_UP, ...BL.a], [...BEAR_UP, ...BL.b], [...fr(BEAR_UP, { 12: "xx.xxxxxxxxx.xx.", 13: "...rrcrrcrrr.q.." }), ...BL.a], [...BEAR_UP, ...BL.b],
  [...fr(BEAR_UP, BEAR_ARMS_UP), ...BL.jump], [...fr(BEAR_UP, { 10: "xxxxxxxxxxxxxxxq", 11: "x..xxxxxxxxx..x." }), ...BL.slip],
  [...BEAR_UP, ...BL.stand], [...fr(BEAR_UP, BEAR_ARMS_UP), ...BL.stand],
];
const BEAR_SNOW = BEAR.map((f) => dots(f, [[3, 1, "n"], [4, 1, "n"], [5, 1, "n"], [6, 1, "n"], [7, 1, "n"], [8, 1, "n"], [1, 10, "n"], [13, 10, "n"]]));

// The sorcova being made, lying on a card (20 × 8): one more paper flower per frame, scraps of paper beside it.
const MAKE_FLOWERS = [[13, 4, "r"], [16, 3, "u"], [14, 1, "p"], [18, 1, "y"], [11, 2, "i"], [17, 6, "c"]];
const MAKING = MAKE_FLOWERS.map((_, n) => {
  let rows = [...blank(20, 6), ".bbbbbbbbbbbb.......", "..r.p..u.y.........."];
  for (const [x, y, c] of MAKE_FLOWERS.slice(0, n + 1)) rows = flowerAt(rows, x, y, c);
  return rows;
});
// A paper flower left on a tapped card, 5 × 6, in four colours.
const FLOWER = ["r", "u", "p", "y"].map((c) => flowerAt([".....", ".....", ".....", "..e..", ".ee..", "..e.."], 2, 1, c));
// What is left on a card after the party, 29 × 9: a party hat, an empty glass, a burnt-out sparkler (frame 1: the glass is gone).
const HAT = ["...n...", "...p...", "..pyp..", "..ypy..", ".pypyp.", ".ypypy.", "pypypyp", "yyyyyyy"];
const GLASS = ["gnnng", "gnnng", "gnnng", ".gng.", "..g..", "..g..", "..g..", ".ggg."];
const BURNT = ["kxkxkxkxxxxxx"];
function leftovers(glass) {
  const rows = blank(29, 9).map((r) => [...r]);
  const put = (art, x, y) => art.forEach((line, j) => [...line].forEach((ch, i) => { if (ch !== ".") rows[y + j][x + i] = ch; }));
  put(HAT, 0, 1);
  if (glass) put(GLASS, 10, 1);
  put(BURNT, 16, 8);
  return rows.map((r) => r.join(""));
}
const WITH_GLASS = 0, NO_GLASS = 1;
const LEFTOVERS = [leftovers(true), leftovers(false)];

const ART = {
  bell: { frames: boy("bell"), pal: AN_PAL }, bellSnow: { frames: boy("bell", { snow: BOY_SNOW }), pal: AN_PAL },
  whip: { frames: boy("whip"), pal: AN_PAL }, whipSnow: { frames: boy("whip", { snow: BOY_SNOW }), pal: AN_PAL },
  plough: { frames: ploughKid(false), pal: AN_PAL }, ploughSnow: { frames: ploughKid(true), pal: AN_PAL },
  buhai: { frames: boy("buhai"), pal: AN_PAL }, buhaiSnow: { frames: boy("buhai", { snow: BOY_SNOW }), pal: AN_PAL },
  drum: { frames: boy("drum"), pal: AN_PAL }, drumSnow: { frames: boy("drum", { snow: BOY_SNOW }), pal: AN_PAL },
  capra: { frames: CAPRA, pal: MASK_PAL }, capraSnow: { frames: CAPRA_SNOW, pal: MASK_PAL }, ursul: { frames: BEAR, pal: MASK_PAL }, ursulSnow: { frames: BEAR_SNOW, pal: MASK_PAL },
  girl: { frames: girl(), pal: AN_PAL }, girlSnow: { frames: girl({ snow: GIRL_SNOW }), pal: AN_PAL },
  bellProp: { frames: [BELL], pal: AN_PAL }, whipProp: { frames: WHIP, pal: AN_PAL }, sorcovaProp: { frames: [SORCOVA], pal: AN_PAL },
  sparklerProp: { frames: [SPARKLER], pal: AN_PAL }, broomProp: { frames: [BROOM], pal: AN_PAL }, buhaiProp: { frames: [BUHAI], pal: AN_PAL }, drumProp: { frames: DRUM, pal: AN_PAL },
  pop: { frames: [POP], pal: AN_PAL },
  making: { frames: MAKING, pal: AN_PAL },
  flower: { frames: FLOWER, pal: AN_PAL }, leftovers: { frames: LEFTOVERS, pal: AN_PAL },
};
const sprites = lazyArt(ART);

// ---- the story, as a plan per beat (pure; the unit tests check it)
//   scene: rehearse | plough (lead), plugusor | masks | fireworks (31 Dec),
//          sorcova | paper | sparkler (1 Jan), sweep (after)
//   troupe: who is on the cards, the first leads, the others follow
//   between: the Plugușorul band that takes every other sequence at nightfall
//   making: the sorcova's flowers [from, to] (frames of MAKING)
//   stops: the cards the masks dance on; volley: the town's rockets
//   clock: the midnight family's frame ("midnight": it strikes, "past")
//   confetti: how much lies on the cards; flowers: cards already in flower
// The 31st's evening is the eve ("before"); its small hours still belong to
// the 30th's night (Plugușorul), and the small hours of 1 Jan ("after") are
// still the fireworks, the clock already past twelve. The sorcova is over by
// noon on 1 Jan.
const BAND = ["plough", "bell", "whip"];
function plan(ctx) {
  const ph = ctx.phase, beat = midnightBeat(ctx, 0);
  if (ctx.part === "lead") {
    return ctx.daysToDay <= 1
      ? { scene: "plough", troupe: ["plough", "bell"], making: [3, 5] }
      : { scene: "rehearse", troupe: ["bell", "whip"], making: [0, 2] };
  }
  if (ctx.part === "after") {
    const first = ctx.daysFromDay <= 1;
    return { scene: "sweep", confetti: first ? 0.6 : 0.3, leftovers: first ? WITH_GLASS : NO_GLASS };
  }
  if (ctx.dayIndex === 0) {
    if (beat !== "before") return { scene: "plugusor", troupe: BAND, making: [5, 5] };
    return ph === "dusk" ? { scene: "masks", troupe: ["drum", "capra", "ursul"], stops: 2, between: [...BAND, "buhai"] } : { scene: "fireworks", volley: 8, clock: "midnight" };
  }
  if (beat === "after") return { scene: "fireworks", volley: 6, clock: "past" };
  if (ph === "dawn" || ph === "morning") return { scene: "sorcova", confetti: 1 };
  return ph === "night" ? { scene: "sparkler", confetti: 1, flowers: 3 } : { scene: "paper", troupe: ["friend", "mate"], confetti: 1, flowers: 3 };
}
const windy = (ctx) => ctx.condition === "windy" || ctx.condition === "windy-variant";

// The paper's colours (the confetti on the cards, the poppers, the blown pieces).
const CONFETTI = ["#d63a33", "#f2c443", "#2d5ea8", "#3f9a4a", "#f49ac1", "#a46bd6", "#ee8a2c"];

// ---- the children
// Where the front hand is (px on the outlined frame), the umbrella's top-left
// (in the other hand where the prop is held up in front) and the mouth (from
// the centre, from the top); the prop each one carries.
const HAND = [22, 20];
const KIDS = {
  bell: { name: "bell", key: "bell", prop: "bell", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  whip: { name: "whip", key: "whip", prop: "whip", umbrella: [-12, -16], mouth: [6, 14], glow: 64 },
  plough: { name: "plough", key: "plough", prop: null, umbrella: [32, -14], mouth: [18, 14], glow: 80 },
  buhai: { name: "buhai", key: "buhai", prop: "buhai", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  drum: { name: "drum", key: "drum", prop: "drum", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  friend: { name: "friend", key: "girl", prop: null, umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  mate: { name: "mate", key: "whip", prop: null, umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  sparkler: { name: "sparkler", key: "whip", prop: "sparkler", umbrella: [-12, -16], mouth: [6, 14], glow: 70 },
  sorcova: { name: "sorcova", key: "girl", prop: "sorcova", umbrella: [-12, -16], mouth: [6, 14], glow: 64 },
  sweeper: { name: "sweeper", key: "girl", prop: "broom", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
};
// Props: the sprite, its top-left on the child, the point it turns round (px in the prop).
const PROPS = {
  bell: { key: "bellProp", x: 16, y: 18, origin: [6, 2] },
  whip: { key: "whipProp", x: 20, y: -2, origin: [2, 22], tip: [40, 0] },
  sorcova: { key: "sorcovaProp", x: 14, y: -4, origin: [8, 24] },
  sparkler: { key: "sparklerProp", x: 18, y: 2, origin: [4, 18], tip: [22, 4] },
  broom: { key: "broomProp", x: 20, y: 16, origin: [2, 2] },
  buhai: { key: "buhaiProp", x: 10, y: 17, origin: [10, 6] },
  drum: { key: "drumProp", x: 15, y: 10, origin: [6, 8] },
};
const lookOf = (ctx) => ({ ...LOOKS.of(ctx), cold: ctx.band === "freezing" });
const kidSprite = (S, K, look) => S[K.key + (look.acc === "snow" ? "Snow" : "")];
// Pin a prop on the child (in its mirrored layer): a window on the prop's
// frames, turning round its origin. → { el, img, sp, set(frame) }
function holdProp(el, S, name) {
  const P = PROPS[name], sp = S[P.key], box = document.createElement("div");
  box.style.cssText = `position:absolute;left:${P.x}px;top:${P.y}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transform-origin:${P.origin[0]}px ${P.origin[1]}px`;
  box.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}">`;
  el.fl.appendChild(box);
  const img = box.firstChild;
  return { el: box, img, sp, P, set: (f) => { img.style.transform = `translateX(${-f * sp.w}px)`; } };
}
function dressKid(run, el, K, look) {
  LOOKS.dress(run, el, look, { umbrella: K.umbrella, glow: K.glow });
  return K.prop ? holdProp(el, sprites(), K.prop) : null;
}
// A point on the child (px on its unmirrored frame) in viewport px.
const ptOn = (pos, px, py) => ({ x: pos.left + (pos.d < 0 ? pos.w - px : px), y: pos.top + py });
// The card whose top the feet are on (the shared measurement, snow caps included), or null.
function cardAt(pos) {
  if (DECOR.state !== "shown") return null;
  return DECOR.cards.find((c) => Math.abs(pos.y - (c.top - (c.cap ? 2 : 0))) <= 3 && pos.x >= c.l - 2 && pos.x <= c.r + 2) || null;
}

// What a child does while walking (leader or follower): breath in the cold,
// the bell rings, the whip cracks, the buhai bellows, the sparkler sparkles.
// o.at(pos) for the scene's own business. → tick(pos)
function habits(run, ctx, K, prop, o = {}) {
  const S = sprites(), cold = ctx.band === "freezing";
  const breathe = cold ? breather(run, K.mouth, { every: 1300 }) : null;
  let act = performance.now() + 500 + Math.random() * 900, furrow = null;
  return (pos) => {
    const now = performance.now();
    if (pos.x < -200) return;
    if (breathe) breathe(pos);
    if (prop && K.prop === "bell" && now > act) {
      act = now + 1500 + Math.random() * 900;
      run.fx(prop.el, [0, -28, 22, -16, 10, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 640, easing: "ease-out" });
      const b = ptOn(pos, HAND[0], HAND[1] + 14);
      puff(run, b.x, b.y, { n: 3, spread: 14, colour: "#ffe27a", ms: 520 });
    }
    if (prop && K.prop === "whip" && now > act) {
      act = now + 2500 + Math.random() * 1000;
      prop.set(1);
      run.later(380, () => prop.set(0));
      const tip = ptOn(pos, prop.P.tip[0], prop.P.tip[1]), sp = S.pop, img = document.createElement("img");
      img.alt = "";
      img.src = sp.url;
      img.width = sp.w;
      img.height = sp.h;
      run.stage.appendChild(img);
      const at = `translate(${Math.round(tip.x - sp.w / 2)}px,${Math.round(tip.y - sp.h / 2)}px)`;
      run.fx(img, [{ transform: `${at} scale(.4)`, opacity: 1 }, { transform: `${at} scale(1.15)`, opacity: 1, offset: 0.4 }, { transform: `${at} scale(1.3)`, opacity: 0 }], { duration: 420, easing: "ease-out", fill: "forwards" })
        .finished.then(() => img.remove(), () => img.remove());
    }
    if (prop && K.prop === "buhai" && now > act) {
      act = now + 2000 + Math.random() * 900;
      run.fx(prop.el, [0, 2, 0, 2, 0, 2, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: 700 }); // the tuft is pulled, the tub shakes
      const b = ptOn(pos, HAND[0] + 8, HAND[1] + 4);
      puff(run, b.x, b.y, { n: 4, spread: 18, colour: "#c9a06a", ms: 700 });
    }
    if (o.furrow && K.name === "plough") {
      // the plough's share cuts a furrow through the snow cap behind the boy
      const c = cardAt(pos), x = pos.x - pos.d * 18;
      if (c && c.cap) {
        const from = furrow != null && Math.abs(x - furrow) < 30 ? furrow : x;
        for (let fx = from; Math.abs(fx - x) >= 0.5; fx += Math.sign(x - fx) * Math.min(3, Math.abs(x - fx))) CAPS.dent(c, fx);
        CAPS.dent(c, x);
        furrow = x;
      } else furrow = null;
    }
    if (prop && K.prop === "sparkler") {
      const tip = ptOn(pos, prop.P.tip[0], prop.P.tip[1]);
      puff(run, tip.x, tip.y, { n: 2, spread: 12, colour: Math.random() < 0.5 ? "#fff3b0" : "#ffd76a", ms: 300 });
    }
    if (o.at) o.at(pos);
  };
}

// A child crossing the cards (cardPass), with its prop and habits.
// → { el, done (resolves to the direction it left in), prop }
function kidPass(run, ctx, who, o = {}) {
  const S = sprites(), K = KIDS[who], look = lookOf(ctx);
  run.anSide = -(run.anSide || -1);
  let prop = null;
  const done = cardPass(run, { sprite: kidSprite(S, K, look), name: K.name, side: run.anSide, look, dress: (el) => { prop = dressKid(run, el, K, look); }, ...o.pass });
  const el = actorNamed(run, K.name);
  if (el) follow(run, el, habits(run, ctx, K, prop, o));
  return { el, done, prop };
}

// A child that follows the leader `lag` ms behind it on exactly its path
// (followTrail: the drop onto the first card, the legs, the jumps, the exit),
// with its own habits on the way and footprints in the snow caps.
function companion(run, ctx, who, lag, o = {}) {
  const S = sprites(), K = KIDS[who], look = lookOf(ctx), sp = kidSprite(S, K, look);
  const el = run.actor(sp, K.name);
  const prop = dressKid(run, el, K, look), tick = habits(run, ctx, K, prop, o);
  const strips = [...el.querySelectorAll("img.st")], cycle = look.hurry ? 480 / LOOKS.HURRY : 480;
  let loops = [], mode = "", dentAt = null;
  const setMode = (m) => {
    if (m === mode) return;
    mode = m;
    loops.forEach((a) => a.cancel());
    loops = [];
    strips.forEach((img) => { if (m === "walk") loops.push(run.loop(img, sp.w, cycle, 4)); else img.style.transform = `translateX(${-4 * sp.w}px)`; });
  };
  const pose = (m) => {
    const jumping = !m.first && Math.abs(m.dy) > 0.8;
    setMode(jumping || m.first ? "jump" : "walk");
    const c = !jumping && cardAt(m);
    if (c && c.cap && (dentAt === null || Math.abs(m.x - dentAt) >= 14)) { dentAt = m.x; CAPS.dent(c, m.x - m.d * 3); }
  };
  return { el, lag, pose, tick };
}

// The leader and its followers; the pass stays card-tied until the last
// follower is off the cards (so a scroll still sends them all away).
async function troupe(run, ctx, names, o = {}) {
  const lead = kidPass(run, ctx, names[0], o);
  if (!lead.el) return lead.done;
  const kids = names.slice(1).map((n, i) => companion(run, ctx, n, 1100 * (i + 1), o));
  await Promise.all([lead.done, followTrail(run, lead.el, kids, { pose: (f, m) => f.pose(m), tick: (f, pos) => f.tick(pos) })]);
}

// ---- things on the cards (decorations)
const pop = (run, g) => g && run.fx(g, [{ transform: "scale(1,1)" }, { transform: "scale(1.2,.8)", offset: 0.3 }, { transform: "translateY(-4px) scale(.95,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 460, easing: "ease-out" });
const colourPuff = (run, d, x, y, n = 2) => CONFETTI.forEach((colour) => puff(run, x, y, { parent: d.g, n, spread: 30, colour, ms: 560 }));

// The sorcova being made (lead-up; on 31 Dec it lies finished): one more paper flower each sequence.
function making(run, p) {
  const S = sprites(), [lo, hi] = p.making;
  const d = run.anMake;
  if (!d || d.dead) {
    const c = upperCards(DECOR.forDecor(run.owner), 120, 0.8)[1];
    if (c) run.anMake = cardSpots(run, "sorcova", [{ el: c.el, frac: 0.35, frame: lo }], { h: S.making.h, sink: 1, sprite: () => S.making });
    return;
  }
  const s = d.data.spots[0];
  if (s.frame >= hi) return;
  const g = spotFrame(d, s, s.frame + 1);
  pop(run, g);
  const [x, y] = MAKE_FLOWERS[s.frame];
  if (g) colourPuff(run, d, s.x0 + (x + 1) * 2, s.y0 + (y + 1) * 2, 1);
}

// The clock's card (pure): the first upper card whose top-right corner,
// where the clock stands (w × h px), has no card just above it, so that the
// clock stands in the open and not against the bottom of the card above;
// all: every card measured (those too near the strip for a decoration
// included). Where every card has one above, undefined (the family's first
// card).
function clockCard(cards, all, w, h) {
  const x0 = (c) => c.left + c.width - 14 - w, x1 = (c) => c.left + c.width - 6;
  const free = (c) => !all.some((k) => k.el !== c.el && k.left < x1(c) && k.left + k.width > x0(c) && k.top < c.top && k.top + (k.height || 0) > c.top - h - 4);
  return upperCards(cards, 100, 0.8).find(free);
}
// The midnight family's clock in a card's top-right corner (made once a
// window): on clockCard's card, else the first card. → the decoration or null
function setClock(run, frame) {
  if (run.anClock && !run.anClock.dead) return run.anClock;
  const sp = clockArt(), cards = DECOR.forDecor(run.owner);
  const all = DECOR.all && DECOR.all.length ? DECOR.all : cards; // every card measured with them, platform or not
  const c = clockCard(cards, all, sp.w, sp.h) || upperCards(cards, 100, 0.8)[0];
  return (run.anClock = c ? clockOn(run, { frame, card: c.el }) : null);
}
// The paper flowers the sorcova leaves (made once a window), on n cards already.
function flowersOn(run, n = 0) {
  if (run.anFlowers && !run.anFlowers.dead) return run.anFlowers;
  const S = sprites(), list = upperCards(DECOR.forDecor(run.owner), 100, 0.8).slice(0, n).map((c, i) => ({ el: c.el, frac: 0.3 + 0.4 * Math.random(), frame: i % 4 }));
  return (run.anFlowers = cardSpots(run, "flowers", list, { h: S.flower.h, sink: 1, sprite: () => S.flower }));
}

// ---- fireworks (the family's: fixed to the screen, under the weather strip)
// The bursts' colour pairs and their shapes, in turn.
const SPARKS = [["#ff5a4a", "#ffb000"], ["#3d8bff", "#a8d4ff"], ["#2fc25b", "#ffb000"]];
const SHAPES = ["ring", "double", "willow"];
const TRAIL = "#ffb347";
// The wind's one direction for the window: the confetti
// and the family's volley (run.fwWind, its drift) all go the same way.
const windDir = (run, ctx) => {
  if (!windy(ctx)) return 0;
  if (!run.anWind) run.anWind = run.fwWind ? Math.sign(run.fwWind) : Math.random() < 0.5 ? -1 : 1;
  run.fwWind = run.anWind * 30;
  return run.anWind;
};
// What a burst keeps off: the child with the sparkler and the clock.
const watchers = (run) => fwRects([actorNamed(run, "sparkler"), run.anClock], { pad: 12, up: 24 });
// The town's rockets: the family's volley from below the cards, a burst every
// few seconds, a gold finale; it keeps off the child with the sparkler and
// the clock; in wind it drifts the way the confetti goes (windDir).
const volley = (run, ctx, n) => (windDir(run, ctx), fwVolley(run, ctx, {
  n, colours: SPARKS, shape: SHAPES, finale: { n: 2, shape: "willow" }, colour: TRAIL, trail: TRAIL, wait: 400, avoid: () => watchers(run),
}));

// ---- the scenes
async function plugusor(run, ctx, p) {
  if (p.making) making(run, p);
  await troupe(run, ctx, p.troupe, { furrow: p.troupe[0] === "plough" });
  await run.sleep(1200);
}
// Nightfall on 31 Dec: the masks, and every other sequence the Plugușorul
// band again, with the buhai.
async function nightfall(run, ctx, p) {
  run.anTurn = (run.anTurn || 0) + 1;
  return run.anTurn % 2 ? masks(run, ctx, p) : plugusor(run, ctx, { troupe: p.between });
}
// One of the masked band: the drummer (a child like the others), Capra or
// Ursul (their hands are full: no umbrella).
const MASKS = { capra: { speed: 58, cycle: 420 }, ursul: { speed: 58, cycle: 640 }, drum: { speed: 58, cycle: 520 } };
const HELD = 1, DANCE = { from: 6, n: 2 }; // the frame with the legs together; stand jaw shut / open, stand / arms up
function masker(run, C, who, look) {
  const S = sprites(), K = KIDS[who];
  let prop = null;
  const a = C.actor(K ? kidSprite(S, K, look) : S[who + (look.acc === "snow" ? "Snow" : "")], who, {
    who, ...MASKS[who], dress: (el) => { if (K) prop = dressKid(run, el, K, look); else LOOKS.dress(run, el, look, {}); },
  });
  return { a, who, prop };
}
// The masks cross the cards in a line, the drummer first, and dance on some of them.
async function masks(run, ctx, p) {
  const look = lookOf(ctx), side = (run.anSide = -(run.anSide || -1)), GAP = 38;
  await castPass(run, { side, speed: 58, cycle: 520, stand: HELD }, (C, legs) => {
    const list = p.troupe.map((who) => masker(run, C, who, look)), room = GAP * (list.length - 1) + 8;
    const long = (L) => Math.abs(L.x1 - L.x0);
    const stops = legs
      ? legs.map((L, leg) => ({ L, leg })).sort((q, r) => Math.min(long(r.L), room) - Math.min(long(q.L), room) || q.leg - r.leg).slice(0, p.stops)
        .map(({ L, leg }) => ({ leg, x: L.x0 + Math.sign(L.x1 - L.x0) * Math.min(long(L), Math.max(room, long(L) * 0.6)) }))
      : [{ leg: 0, x: innerWidth / 2 }];
    return groupPass(C, legs, list, {
      side, formation: "line", beat: "all", gap: GAP, stops, stand: (m) => (m.who === "drum" ? HELD : DANCE.from),
      slip: look.slip ? { frame: 5, who: (m) => m.who === "drum", min: 60 } : null,
      act: () => dance(run, C, list, ctx, look.hurry ? 2600 : 4200),
    });
  });
  await run.sleep(1200);
}
// The dance on a card, on the drum's beat: the goat clacks its jaw, hops and
// turns round; the bear sways and stamps heavily (and shakes the rain off).
async function dance(run, C, list, ctx, ms) {
  const wet = ctx.family === "rain" || ctx.family === "storm", cold = ctx.band === "freezing", BEAT = 360;
  const by = (who) => list.find((m) => m.who === who), drum = by("drum"), capra = by("capra").a, ursul = by("ursul").a;
  const top = (a, dx, dy) => [a.x + a.d * dx, a.y - a.h + dy];
  C.pose(capra, { ...DANCE, ms: BEAT * 2 });
  C.pose(ursul, { ...DANCE, ms: BEAT * 4 });
  for (let i = 0; i * BEAT < ms; i++) {
    drum.prop.set(1);
    run.later(BEAT * 0.45, () => drum.prop.set(0));
    if (i % 2 === 0) {
      puff(run, ...top(drum.a, 7, 16), { n: 2, spread: 10, colour: "#ffe08a", ms: 300 });
      run.fx(capra.el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(-9px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 330, easing: "ease-out" });
      const lean = i % 4 ? -5 : 5;
      run.fx(ursul.el.sq, [{ transform: "rotate(0) scale(1,1)" }, { transform: `rotate(${lean}deg) scale(1,1)`, offset: 0.4 }, { transform: `rotate(${lean}deg) scale(1.08,.92)`, offset: 0.55 }, { transform: "rotate(0) scale(1,1)" }], { duration: BEAT * 1.9, easing: "ease-in-out" });
    } else {
      puff(run, ursul.x + (i % 4 === 1 ? 8 : -8), ursul.y - 2, { n: 3, spread: 16, colour: "#b7aea2", ms: 380 }); // the stamp
      if (i % 4 === 1) puff(run, ...top(capra, 6, 20), { n: 3, spread: 12, colour: "#ffd84a", ms: 380 }); // the bells
    }
    if (i === 4) run.fx(capra.el.fl, [1, -1, 1].map((x, k) => ({ transform: `scaleX(${x * capra.d})`, offset: k / 2 })), { duration: BEAT * 2, easing: "linear" });
    if (wet && i === 1) puff(run, ...top(ursul, 0, 12), { n: 9, spread: 44, colour: "#9ad0ff", ms: 520 });
    if (cold && i % 4 === 2) breath(run, ...top(ursul, 8, 18));
    if (!(await C.wait(BEAT))) return false;
  }
  return true;
}
// The night: on the eve the clock strikes twelve (once a window; after
// midnight it stands past twelve) and the town's volley goes up behind the
// cards, while a child with a sparkler walks slowly over them for as long
// as it lasts. In a storm nothing goes up (the family's rule).
async function fireworks(run, ctx, p) {
  const ck = setClock(run, p.clock === "past" ? "past" : "almost");
  if (!(await run.sleep(500))) return;
  if (ck && p.clock === "past") clockHands(run, ck, "past");
  else if (ck && ck.data.frame !== clockFrame("midnight") && !(await clockStrike(run, ck))) return;
  if (!(await run.settle(1500))) return;
  let on = true;
  const going = volley(run, ctx, p.volley).finally(() => { on = false; });
  do await sparkler(run, ctx); while (on && (await run.sleep(1000)) && (await run.settle(3000)));
  await going;
  await run.sleep(800);
}
// A child with a sparkler walks slowly over the cards.
const sparkler = (run, ctx) => kidPass(run, ctx, "sparkler", { pass: { speed: 45, cycle: 640 } }).done;
// The morning of 1 Jan: the girl walks the cards with the sorcova and taps each one;
// the tapped card gets a paper flower, a popper of confetti and a sparkle.
async function sorcova(run, ctx) {
  const fl = flowersOn(run);
  let cur = null, since = 0, busy = false;
  const tapped = new Set();
  const lead = kidPass(run, ctx, "sorcova", {
    at: (pos) => {
      const c = cardAt(pos), now = performance.now();
      if (!c) { cur = null; return; }
      if (c !== cur) { cur = c; since = now; return; }
      if (busy || tapped.has(c.el) || now - since < 450) return;
      tapped.add(c.el);
      busy = true;
      tap(run, lead, c, fl).then(() => { busy = false; });
    },
  });
  await lead.done;
  await run.sleep(1500);
}
async function tap(run, lead, c, fl) {
  const prop = lead.prop;
  if (prop) run.fx(prop.el, [{ transform: "rotate(0)" }, { transform: "rotate(108deg)", offset: 0.45 }, { transform: "rotate(96deg)", offset: 0.6 }, { transform: "rotate(0)" }], { duration: 760, easing: "ease-in-out" });
  if (!(await run.sleep(340)) || !lead.el.isConnected || run.halted) return;
  const pos = actorAt(lead.el), x = pos.x + pos.d * 24, y = c.top;
  if (!fl.data.spots.some((s) => s.el === c.el)) {
    const S = sprites(), inner = Math.max(1, c.width - 12 - S.flower.w);
    fl.data.spots.push({ el: c.el, frac: Math.min(1, Math.max(0, (x - c.left - 6 - S.flower.w / 2) / inner)), frame: Math.floor(Math.random() * 4) });
    DECOR.redraw(fl);
    const box = fl.boxes.get(c.el);
    if (box) run.fx(box.el.firstChild, [{ transform: "translateY(-8px) scale(.3)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 420, easing: "cubic-bezier(.3,1.6,.6,1)" });
  }
  popperBurst(run, x, y - 6, CONFETTI, { parent: fl.g, n: 14, up: 30, dir: pos.d });
  puff(run, x, y - 14, { parent: fl.g, n: 5, spread: 20, colour: "#fff3b0", ms: 520 });
}
// The rest of 1 Jan: the flowers stay on the cards and two children walk
// through the confetti, tossing a handful of paper up on each card.
async function paper(run, ctx, p) {
  const fl = run.anFlowers, tossed = new Set();
  await troupe(run, ctx, p.troupe, {
    at: (pos) => {
      const c = cardAt(pos);
      if (!c || tossed.has(c.el) || Math.abs(pos.x - (c.l + c.r) / 2) > 10) return;
      tossed.add(c.el);
      popperBurst(run, pos.x + pos.d * 16, pos.y - 22, CONFETTI, { parent: fl.g, n: 14, up: 34, dir: pos.d });
    },
  });
  await run.sleep(1500);
}
// The days after: a child sweeps the confetti off the cards it walks; the hat,
// the glass and the burnt-out sparkler are still lying on a card.
async function sweep(run, ctx, conf) {
  if (!run.anLeft || run.anLeft.dead) {
    const S = sprites(), c = upperCards(DECOR.forDecor(run.owner), 140, 0.8)[0];
    if (c) run.anLeft = cardSpots(run, "leftovers", [{ el: c.el, frac: 0.6, frame: run.anPlan.leftovers }], { h: S.leftovers.h, sink: 1, sprite: () => S.leftovers });
  }
  let swish = 0;
  const lead = kidPass(run, ctx, "sweeper", {
    pass: { speed: 52 },
    at: (pos) => {
      const c = cardAt(pos);
      if (!c || !conf || conf.dead || !conf.boxes.get(c.el)) return;
      confettiSweep(conf, c.el, pos.x - 6 + Math.min(0, pos.d * 16), pos.x + 6 + Math.max(0, pos.d * 16));
      const now = performance.now();
      if (now > swish && lead.prop) {
        swish = now + 520;
        run.fx(lead.prop.el, [0, -16, 14, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 500, easing: "ease-in-out" });
        puff(run, pos.x + pos.d * 18, c.top - 3, { parent: conf.g, n: 3, spread: 18, colour: CONFETTI[Math.floor(Math.random() * CONFETTI.length)], ms: 480 });
      }
    },
  });
  await lead.done;
  await run.sleep(1500);
}

// ---- one sequence
async function anulNou(run, ctx) {
  const p = plan(ctx);
  run.anPlan = p;
  if (!(await run.settle(1500))) return;
  const conf = p.confetti ? confettiOn(run, p.confetti, CONFETTI) : null;
  const wind = { go: windy(ctx) && !!conf };
  if (wind.go) confettiBlow(run, conf, windDir(run, ctx), wind);
  if (p.flowers) flowersOn(run, p.flowers);
  try {
    if (p.scene === "rehearse" || p.scene === "plough" || p.scene === "plugusor") await plugusor(run, ctx, p);
    else if (p.scene === "masks") await nightfall(run, ctx, p);
    else if (p.scene === "fireworks") await fireworks(run, ctx, p);
    else if (p.scene === "sorcova") await sorcova(run, ctx);
    else if (p.scene === "paper") await paper(run, ctx, p);
    else if (p.scene === "sparkler") await sparkler(run, ctx).then(() => run.sleep(1500));
    else await sweep(run, ctx, conf);
  } finally {
    wind.go = false;
  }
}

defineSeason({
  id: "anul-nou-ro",
  name: "Anul Nou",
  since: "0.1.0",
  version: 3,
  aka: ["Revelion"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["romania"],
  date: DATE.fixed(12, 31, 1, 1),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: anulNou,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "night", rising: false },
    caps: true,
    actor: { name: "the child with the sparkler", select: '[data-sf-actor="sparkler"]' },
    flyby: { name: "a rocket of the town's", select: '[data-fw="rocket"]' }, // the fireworks family's
    decor: { name: "the clock", id: "clock", min: 1 },
  },
  internals: {
    ART, BOY_TOP, GIRL_TOP, SORCOVA, MAKING, MAKE_FLOWERS, SPARKS, SHAPES, FLOWER, LEFTOVERS, WITH_GLASS, NO_GLASS,
    GOAT_HEAD, GOAT_OPEN, CAPRA, CAPRA_SNOW, BEAR, BEAR_SNOW, DRUM, BUHAI, boy, girl, ploughKid, plan, windy, clockCard, KIDS, PROPS, MASKS, sprites,
  },
});
} // end of the show's own code
}

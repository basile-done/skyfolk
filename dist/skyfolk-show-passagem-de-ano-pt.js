// Skyfolk 0.3.0, show file "passagem-de-ano-pt": built from src/seasons/passagem-de-ano-pt.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "passagem-de-ano-pt";
export const helpers = ["fireworks","midnight","trail"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, STOP, actorNamed, blank, breath, cardPass, cast, castPass, clockHands, clockOn, clockStrike, defineSeason, dots, evening, firstBox, follow, followTrail, frameHtml, fwRects, fwVolley, grid, lazyArt, line, midnightBeat, out, pen, puff, px, rise, rule, smallHours, snowTop, sweat, upperCards } = K;
{ // the show's own code
// passagem-de-ano-pt: Passagem de Ano, New Year in Portugal, 31 Dec–1 Jan (31 Dec: a child counts twelve raisins into a dish in the morning, a chair is carried to the table in the afternoon; in the evening the clock strikes twelve and a raisin is eaten at every stroke with a silent wish, the host steps down from the chair right foot first with a banknote in hand, lids and a pot are banged to chase the old year off and a few soft fireworks go up; 1 Jan: a guest walks home in the small hours, the brave swimmer runs into the sea in the morning, and the broom stays in its corner all day)
//
// A household story; every card is a room of the house, and on the 1st one
// card has a strip of beach. Only what the sources record (their ids in the
// show's research notes): twelve raisins eaten at the twelve strokes of
// midnight, one for each month, each with a silent wish (s53, s54);
// standing on a chair and stepping into the year with the right foot, a
// banknote in hand (s54, s53); pots and lids banged to chase off the old
// year, and fireworks (s54, s53, s70); sparkling wine for the toast (s53;
// two plain glasses on the table, nobody drinks); 1 January a public
// holiday with a dip in the sea for the brave, and no sweeping that day, so
// as not to sweep the luck out (s1, s54, s53). The show's own: the child
// counting the raisins into a dish, the chair carried in, the towel, the
// clock on a card (the midnight family's). No flag, no skyline, no bottle,
// no text.
//
// The story, by day and phase (plan() decides; the unit tests pin it down):
//   31 Dec: in the small hours a guest walks past; at dawn and in the
//     morning the child counts twelve raisins into the dish on the table;
//     in the afternoon the host carries a chair to the table, the child
//     following; in the evening (the midnight family's "before": dusk, or
//     a night whose sun is not rising) every window opens with the
//     midnight: three at the table, the host up on the chair, the clock
//     rings twelve times and at each ring everybody eats a raisin, the dish
//     loses one and a small wish rises over one head in turn; then the host
//     steps down right foot first with the banknote held up, the child
//     claps the lids and the guest bangs the pot. After it comes the noise
//     (lids and pot on a card, the clock past twelve), then the midnight
//     again with a full dish, and so on all evening: the raisins come back
//     every other sequence. The fireworks are few: two soft rockets after
//     the window's first midnight, one in its first noise, then none.
//   1 Jan: in the small hours (the "after") the guest walks home past the
//     clock, one rocket in the window's first walk; at dawn and in the morning the swim (the child
//     waits with the towel, the swimmer runs into the sea, splashes, runs
//     out and is wrapped up); in the afternoon the child reaches for the
//     broom in its corner and the host holds out a hand: not today; at
//     dusk and in the evening the host and the child stroll past it.
// Weather: the shared looks on everyone (umbrellas in rain and storm, snow
// on heads, a glow at night and in fog, a hurry in storms, one slip on ice,
// breath in a frost, sweat in the heat); the swimmer carries no umbrella.
// The swim keeps to the sky as it is: in rain and snow the custom goes on;
// in a storm or exceptional weather the sea is rough and the dip is to the
// knees and straight back out; in the cold and freezing bands the swimmer
// shivers in the towel; in fog the sea is grey. The fireworks keep the
// family's rule (none in a storm, glows in fog, fizzles in rain), small,
// few (ROCKETS a window at most) and never over the people or the table.

// ---- art
const PDA_PAL = {
  ...PAL,
  c: "#8a2f45", m: "#d9a23a", h: "#5d6470", p: "#4a2350", q: "#f3e3a0", i: "#c3c7cd", j: "#7a8089", x: "#86b86e", X: "#4f8a46",
  t: "#ead9ae", T: "#c9b07e", f: "#8c98a3", F: "#c5ced6", z: "#ffd36a", H: "#e0c27a",
}; // c burgundy, m mustard, h grey, p raisin, q glass, i j metal, x X banknote, t T sand, f F fog sea, z wish gold, H fair hair
// Template capitals → palette letters ({ A: "a", … }); an unknown capital stays.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ch)));
// A figure from its parts on a w × h grid: head rows, a torso, legs, arms ([x, y, ch]).
function figure(w, h, head, torso, legs, arms) {
  const g = grid(w, h), [P, H] = pen(g);
  head(P, H);
  for (let y = torso[1]; y <= torso[2]; y++) H(torso[0], torso[0] + torso[3] - 1, y, "B");
  legs.forEach((row, i) => [...row].forEach((ch, x) => { if (ch !== ".") P(x, h - legs.length + i, ch); }));
  for (const [x, y, ch] of arms) P(x, y, ch);
  return out(g);
}

// The grown-ups, 12 × 17, facing right: A hair, B top, L trousers.
// Frames: walk 0–3, jump 4, slip 5, stand 6, eat 7 (a raisin at the mouth),
// hold 8 (raisins in the hand), step 9 (the right foot forward, stepping
// down), note 10 (a banknote held up), stop 11 (a hand out: not today),
// bang 12–13 (a wooden spoon up and down on a pot).
const AD_HEAD = (P, H) => { H(4, 7, 0, "A"); H(3, 8, 1, "A"); P(3, 2, "A"); H(4, 8, 2, "s"); P(3, 3, "A"); H(4, 8, 3, "s"); P(7, 3, "k"); H(4, 7, 4, "s"); };
const AD_LEGS = {
  w0: ["...LLLLLL...", "...LL...LL..", "..LL.....LL.", "..LL.....LL.", ".kkk.....kkk"],
  w1: ["...LLLLLL...", "....LLLL....", ".....LL.....", ".....LL.....", ".....kkk...."],
  w2: ["...LLLLLL...", "....LL.LL...", "...LL...LL..", "..LL....LL..", "..kk....kkk."],
  w3: ["...LLLLLL...", "....LLLL....", "....LL......", "....LL......", "....kkk....."],
  jump: ["...LLLLLL...", "..LL....LL..", ".LL......LL.", ".kk.......kk", "............"],
  slip: ["...LLLLLL...", "..LL....LL..", ".LL......LL.", "LL........LL", "kk........kk"],
  stand: ["...LLLLLL...", "...LL..LL...", "...LL..LL...", "...LL..LL...", "..kkk..kkk.."],
  step: ["...LLLLLL...", "...LL...LL..", "...LL....LL.", "...LL....kkk", "..kkk......."],
};
const AD_ARMS = {
  down: [[9, 6, "B"], [9, 7, "B"], [9, 8, "B"], [9, 9, "s"]],
  swing: [[9, 6, "B"], [9, 7, "B"], [10, 8, "B"], [10, 9, "s"]],
  jump: [[9, 6, "B"], [10, 5, "B"], [11, 4, "s"], [2, 6, "B"], [1, 5, "B"], [0, 4, "s"]],
  slip: [[9, 6, "B"], [10, 6, "B"], [11, 6, "s"], [2, 6, "B"], [1, 6, "B"], [0, 6, "s"]],
  eat: [[9, 6, "B"], [10, 5, "B"], [9, 4, "s"], [8, 4, "p"]],
  hold: [[9, 6, "B"], [9, 7, "B"], [10, 8, "s"], [11, 8, "s"], [10, 7, "p"], [11, 7, "p"]],
  note: [[9, 5, "B"], [10, 4, "B"], [10, 3, "s"], [9, 1, "x"], [10, 1, "x"], [11, 1, "x"], [9, 2, "x"], [10, 2, "X"], [11, 2, "x"]],
  stop: [[9, 6, "B"], [10, 6, "B"], [11, 6, "B"], [11, 5, "s"], [11, 4, "s"]],
  bangUp: [[9, 5, "B"], [10, 4, "B"], [10, 3, "s"], [11, 2, "b"], [11, 1, "b"], [8, 9, "s"], [9, 9, "j"], [10, 9, "j"], [11, 9, "j"], [9, 10, "i"], [10, 10, "i"], [11, 10, "i"]],
  bangDown: [[9, 6, "B"], [10, 7, "B"], [10, 8, "s"], [11, 8, "b"], [8, 9, "s"], [9, 9, "j"], [10, 9, "j"], [11, 9, "j"], [9, 10, "i"], [10, 10, "i"], [11, 10, "i"]],
};
const AD_FRAMES = [["w0", "down"], ["w1", "swing"], ["w2", "down"], ["w3", "swing"], ["jump", "jump"], ["slip", "slip"], ["stand", "down"],
  ["stand", "eat"], ["stand", "hold"], ["step", "note"], ["stand", "note"], ["stand", "stop"], ["stand", "bangUp"], ["stand", "bangDown"]];
const ADULT = AD_FRAMES.map(([l, a]) => figure(12, 17, AD_HEAD, [3, 5, 11, 6], AD_LEGS[l], AD_ARMS[a]));
// The child, 10 × 14: Q hat and bobble, B coat, L trousers. Frames: walk
// 0–3, jump 4, slip 5, stand 6, eat 7, hold 8, lids apart 9, lids together
// 10 (two pot lids clapped), reach 11 (a raisin into the dish, the broom).
const KID_HEAD = (P, H) => { H(4, 5, 0, "Q"); H(3, 6, 1, "Q"); H(2, 7, 2, "Q"); H(3, 7, 3, "s"); P(6, 3, "k"); H(3, 6, 4, "s"); };
const KID_LEGS = {
  w0: ["..LLLLLL..", ".LL....LL.", ".LL....LL.", ".kk....kkk"], w1: ["..LLLLLL..", "...LLLL...", "....LL....", "....kkk..."],
  w2: ["..LLLLLL..", "..LL..LL..", ".LL....LL.", ".kk....kkk"], w3: ["..LLLLLL..", "...LLLL...", "...LL.....", "...kkk...."],
  jump: ["..LLLLLL..", ".LL....LL.", "kk......kk", ".........."], slip: ["..LLLLLL..", "LL......LL", "LL......LL", "kk......kk"],
  stand: ["..LLLLLL..", "..LL..LL..", "..LL..LL..", ".kkk..kkk."],
};
const KID_ARMS = {
  down: [[8, 5, "B"], [8, 6, "B"], [8, 7, "B"], [8, 8, "s"]], swing: [[8, 5, "B"], [8, 6, "B"], [9, 7, "B"], [9, 8, "s"]],
  jump: [[8, 5, "B"], [9, 4, "B"], [9, 3, "s"], [1, 5, "B"], [0, 4, "B"], [0, 3, "s"]], slip: [[8, 5, "B"], [9, 5, "s"], [1, 5, "B"], [0, 5, "s"]],
  eat: [[8, 5, "B"], [8, 4, "s"], [7, 4, "p"]], hold: [[8, 5, "B"], [8, 6, "B"], [9, 7, "s"], [9, 6, "p"]],
  apart: [[8, 5, "B"], [9, 3, "j"], [9, 4, "i"], [9, 5, "i"], [9, 6, "i"], [9, 7, "j"], [1, 5, "B"], [0, 3, "j"], [0, 4, "i"], [0, 5, "i"], [0, 6, "i"], [0, 7, "j"]],
  together: [[8, 6, "B"], [8, 2, "j"], [8, 3, "i"], [8, 4, "i"], [8, 5, "j"], [9, 2, "j"], [9, 3, "i"], [9, 4, "i"], [9, 5, "j"]],
  reach: [[8, 5, "B"], [9, 5, "B"], [9, 4, "s"]],
};
const KID_FRAMES = [["w0", "down"], ["w1", "swing"], ["w2", "down"], ["w3", "swing"], ["jump", "jump"], ["slip", "slip"], ["stand", "down"],
  ["stand", "eat"], ["stand", "hold"], ["stand", "apart"], ["stand", "together"], ["stand", "reach"]];
const KID = KID_FRAMES.map(([l, a]) => figure(10, 14, KID_HEAD, [2, 5, 9, 6], KID_LEGS[l], KID_ARMS[a]));
// The swimmer, the guest in a one-piece swimsuit (rows 6–12) and bare
// feet: walk 0–3, jump 4, slip 5, stand 6, wade 7 (in to the waist: a
// line of foam on row WAIST, nothing below it, so the beach's sea shows
// under the body), splash 8 (arms up in the waves), towel 9 (wrapped in
// the striped towel), shiver 10 (the same, a pixel over: stepped with 9, a shiver).
const WAIST = 10;
const WAVES = [".nvvnvvvnvn.", ...Array(16 - WAIST).fill(".".repeat(12))];
const SUITED = (f) => f.map((row, y) => [...row].map((ch, x) => (ch === "k" ? (y >= 13 ? "s" : "k") : ch === "B" || ch === "L" ? (y >= 6 && y <= 12 && x >= 3 && x <= 8 ? "U" : "s") : ch)).join(""));
const SW_BASE = [0, 1, 2, 3, 4, 5, 6].map((i) => SUITED(ADULT[i]));
const SW_TOWEL = SUITED(figure(12, 17, AD_HEAD, [2, 5, 12, 8], AD_LEGS.stand, [])).map((row, y) => (y >= 5 && y <= 12 ? row.replace(/[sU]/g, y % 2 ? "n" : "r") : row));
const SWIM = [...SW_BASE, [...SW_BASE[6].slice(0, WAIST), ...WAVES], [...SUITED(ADULT[4]).slice(0, WAIST), ...WAVES], SW_TOWEL, SW_TOWEL.map((row) => "." + row.slice(0, -1))];
const PEOPLE = {
  host: { frames: ADULT, tint: { A: "a", B: "c", L: "h" } },
  guest: { frames: ADULT, tint: { A: "H", B: "m", L: "a" } },
  kid: { frames: KID, tint: { Q: "r", B: "u", L: "h" } },
  swimmer: { frames: SWIM, tint: { A: "H", U: "u" } },
};
const people = (who) => tint(PEOPLE[who].frames, PEOPLE[who].tint);
const JUMP = 4, SLIP = 5, STAND = 6, EAT = 7, HOLD = 8, STEP = 9, NOTE = 10, STOP = 11, BANG = 12;
const LIDS = 9, REACH = 11, WADE = 7, SPLASH = 8, TOWEL = 9, SHIVER = 10;

// The table, 26 × 12: a white cloth on two legs, a blue dish with 0 to 12
// raisins (the bottom row of six first), and from the evening two plain
// glasses. Frame = glasses * 13 + raisins.
const RAISIN_AT = Array.from({ length: 12 }, (_, i) => (i < 6 ? [6 + 2 * i, 4] : [7 + 2 * (i - 6), 3]));
const TABLE = [0, 1].flatMap((gl) => Array.from({ length: 13 }, (_, n) => {
  const at = [];
  for (let x = 0; x < 26; x++) at.push([x, 6, "n"], [x, 7, "w"]);
  for (const x of [0, 1, 24, 25]) at.push([x, 8, "w"], [x, 9, "w"]);
  for (let y = 8; y < 12; y++) at.push([4, y, "b"], [21, y, "b"]);
  for (let x = 5; x <= 18; x++) at.push([x, 5, "v"]);
  at.push([5, 4, "v"], [18, 4, "v"]);
  RAISIN_AT.slice(0, n).forEach(([x, y]) => at.push([x, y, "p"]));
  if (gl) for (const x0 of [20, 23]) at.push([x0, 0, "q"], [x0 + 1, 0, "q"], [x0, 1, "q"], [x0 + 1, 1, "q"], [x0, 2, "q"], [x0 + 1, 2, "q"], [x0, 3, "i"], [x0, 4, "i"], [x0 - 1, 5, "i"], [x0, 5, "i"], [x0 + 1, 5, "i"]);
  return dots(blank(26, 12), at);
}));
const tableFrame = (n, glasses) => (glasses ? 13 : 0) + Math.max(0, Math.min(12, n));
// The chair, 8 × 10, its back on the left: the seat's top on row 5.
const CHAIR = ["bb......", "bl......", "bb......", "bl......", "bb......", "llllllll", "bbbbbbbb", "bb....bb", "bb....bb", "bb....bb"];
const SEAT_ROW = 5;
// The beach in a card's corner, 36 × 10: sand on the left, then the sea;
// calm (0), rough (1), grey in fog (2). The water starts at SAND; it stands
// as high as the swimmer's waist line (WAIST) when the swimmer is in it.
// The rough sea: tall peaked waves with white caps and spray, a dark body
// streaked with foam, and surf breaking on the sand.
const SAND = 10, BEACH_H = 10, CREST = [3, 2, 1, 0, 1, 2];
const BEACH = [0, 1, 2].map((f) => Array.from({ length: BEACH_H }, (_, y) => Array.from({ length: 36 }, (_, x) => {
  const bottom = BEACH_H - 1;
  if (x < SAND) return y >= bottom - Math.floor((SAND - 1 - x) / 4) ? (y === bottom || (x + y) % 5 ? "t" : "T") : ".";
  if (f === 1) {
    const i = x - SAND, top = CREST[i % 6];
    if (y < top) return ".";
    if (y === top) return top <= 1 ? "n" : "g";
    if (y === top + 1) return top === 0 ? "n" : "v";
    if (y === top + 2 && top <= 1) return "v";
    if (i < 2 && y >= bottom - 2) return "n"; // surf on the sand
    if ((y === 5 && (i + 1) % 9 < 3) || (y === 7 && (i + 5) % 9 < 2)) return "g";
    return "u";
  }
  const top = 3, light = f === 2 ? "F" : "v", deep = f === 2 ? "f" : "u";
  if (y < top) return ".";
  if (y === top) return (x + 2 * f) % 5 === 0 ? "n" : light;
  return y >= bottom - 1 ? deep : y === top + 1 ? light : f === 2 ? "F" : "g";
}).join("")));
// The broom, 7 × 16, leaning on the wall: the stick, then the bristles.
const BROOM = (() => {
  const g = grid(7, 16), [P, H] = pen(g);
  line(g, 6, 0, 3, 10, "b");
  H(1, 5, 11, "a");
  for (let y = 12; y < 16; y++) H(y > 13 ? 0 : 1, y > 13 ? 6 : 5, y, (y % 2 ? "y" : "l"));
  P(3, 11, "a");
  return out(g);
})();
// Carried: the striped towel; the chair on the host's arm.
const TOWEL_ART = ["rrrrrr", "nnnnnn", "rrrrrr", "nnnnnn"];
// A silent wish, 5 × 5: a small gold twinkle that rises and fades.
const WISH = ["..z..", ".zqz.", "zqqqz", ".zqz.", "..z.."];

const PD = (frames, o = {}) => ({ frames, pal: PDA_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.keys(PEOPLE).flatMap((who) => [[who, PD(people(who))], [`${who}Snow`, PD(snowTop(people(who), { rel: true }), { ring: false })]])),
  table: PD(TABLE), chair: PD([CHAIR]), beach: PD(BEACH), broom: PD([BROOM]), towel: PD([TOWEL_ART]), wish: PD([WISH]),
};
const sprites = lazyArt(ART);
// The fireworks' colours (the family keeps the limits): soft pairs, none white.
const PDA_SKY = [["#e8423f", "#ffc94a"], ["#7bc8f6", "#ffd36a"], ["#f49ac1", "#ffc94a"]];
const CLOCK = { face: "#f4ead2", bells: "#c9a227" };

// ---- the plan (pure; the unit tests pin it down)
// The most rockets a window sends up: the fireworks stay few.
const ROCKETS = 3;
// st: what this date has seen, kept on the card (counted: the twelve
// raisins in the dish; chair: the chair at the table). w: this window so
// far (struck: its last evening sequence was a midnight seen to the
// twelfth ring; fired: the rockets it has sent up). → { day, scene, opener,
// again, table, chair, clock, beach, broom, rockets }: opener plays in the
// scene's place; again: the scene's work is done already (a quiet look);
// table: its frame (null: not drawn); clock: "almost", "past" or null.
function plan(ctx, st = {}, w = {}) {
  const day = Math.min(1, Math.max(0, ctx.dayIndex || 0)), beat = midnightBeat(ctx, 0), small = smallHours(ctx);
  const none = { day, opener: null, again: false, table: null, chair: false, clock: null, beach: false, broom: false, rockets: 0 };
  const left = Math.max(0, ROCKETS - (w.fired || 0));
  if (day === 1) {
    if (beat === "after" || small) return { ...none, scene: "home", table: tableFrame(0, true), chair: true, clock: "past", rockets: w.fired ? 0 : 1 };
    if (evening(ctx)) return { ...none, scene: "stroll", broom: true };
    if (ctx.phase === "dawn" || ctx.phase === "morning") return { ...none, scene: "swim", beach: true };
    return { ...none, scene: "broom", broom: true };
  }
  if (beat === "before") { // the raisins every other sequence, the noise between
    return w.struck ? { ...none, scene: "noise", table: tableFrame(0, true), chair: true, clock: "past", rockets: Math.min(1, left) }
      : { ...none, opener: "midnight", scene: "noise", table: tableFrame(12, true), chair: true, clock: "almost", rockets: Math.min(2, left) };
  }
  if (small) return { ...none, scene: "quiet", table: tableFrame(0, false) };
  if (ctx.phase === "dawn" || ctx.phase === "morning") return { ...none, scene: "raisins", again: !!st.counted, table: tableFrame(st.counted ? 12 : 0, false), chair: !!st.chair };
  return { ...none, scene: "chair", again: !!st.chair, table: tableFrame(12, false), chair: !!st.chair };
}
// What a scene's change leaves for the rest of the date (pure), set the
// moment it is seen. → the new st
const MARK = { raisins: "counted", chair: "chair" };
const marks = (st, scene) => (MARK[scene] ? { ...st, [MARK[scene]]: true } : { ...st });
// What a sequence leaves for the rest of the window (pure): p its plan,
// did whether its scene played through. → the new w
const played = (w, p, did) => ({
  struck: p.opener === "midnight" ? !!did : p.scene === "noise" ? false : !!w.struck,
  fired: (w.fired || 0) + p.rockets,
});
// The swim in this weather (pure): "brief" (a storm or the exceptional:
// to the knees and straight out) or "swim"; shiver in the cold bands; the sea's frame.
const WILD_SEA = ["storm", "exceptional"];
const swimOf = (ctx) => ({
  dip: WILD_SEA.includes(ctx.family) ? "brief" : "swim",
  shiver: ctx.band === "freezing" || ctx.band === "cold",
  sea: WILD_SEA.includes(ctx.family) || /windy/.test(ctx.condition || "") ? 1 : ctx.family === "fog" ? 2 : 0,
});

// ---- the scenery
// Where the things go (pure): every thing of the show in the top-right
// corner of the main card (the widest card characters can stand on, 200 px
// wide at least; else the first upper card, where nobody walks), and the
// clock on another upper card (or the main card's other corner when it is
// 300 px wide or more). pass: DECOR.forPass's cards; upper: upperCards of DECOR.forDecor's.
function spots(pass, upper) {
  const wide = pass.filter((c) => c.width >= 200).sort((a, b) => b.width - a.width)[0];
  const main = wide ? wide.el : upper[0] ? upper[0].el : null, other = upper.find((c) => c.el !== main);
  return { main, clock: other ? { el: other.el, zone: "top-right" } : wide && wide.width >= 300 ? { el: main, zone: "top-left" } : null };
}
const THINGS = { table: { id: "pda-table", inset: 14 }, chair: { id: "pda-chair" }, beach: { id: "pda-beach", inset: 0 }, broom: { id: "pda-broom", inset: 18 } };
// One of the show's things on the main card (made once per window); the
// chair stands left of the table with room between for the host to step
// down into, on a card wide enough for both.
const CHAIR_GAP = () => sprites().host.w + 4;
function prop(run, id) {
  const W = run.pda, S = sprites();
  if (W[id]) return W[id].dead ? null : W[id];
  if (!W.at.main) return null;
  const sp = S[id];
  const inset = id === "chair" ? THINGS.table.inset + S.table.w + CHAIR_GAP() : THINGS[id].inset, need = inset + sp.w + 60;
  return (W[id] = run.decorate({
    id: THINGS[id].id, zone: "top-right", w: sp.w, h: sp.h, inset, sink: 2, data: { el: W.at.main, f: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el && k.width >= need),
    draw(box) {
      const f = id === "beach" ? swimOf(box.ctx).sea : box.data.f;
      box.el.innerHTML = frameHtml(sp, f, 0, 0, { foot: true, attrs: `data-pda="${id}" data-frame="${f}"` });
    },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-8px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// A thing's frame, redrawn; with a soft dip when it was on view (dip:
// false for the raisins counted one by one, which must not blink).
function setProp(run, d, f, dip = true) {
  if (!d || d.dead || d.data.f === f) return;
  d.data.f = f;
  DECOR.redraw(d);
  if (dip && d.g && d.boxes.size) run.fx(d.g, [{ opacity: 0.3, offset: 0 }], { duration: 300, easing: "ease-out" });
}
function scenery(run, ctx, p) {
  const W = run.pda;
  if (!W.at || !W.at.main) W.at = spots(DECOR.forPass(run.owner), upperCards(DECOR.forDecor(run.owner), 100, 0.8));
  if (p.table != null) setProp(run, prop(run, "table"), p.table);
  for (const id of ["chair", "beach", "broom"]) if (p[id]) prop(run, id);
  const at = W.at.clock;
  if (p.clock && at) {
    W.clock = clockOn(run, { ...CLOCK, card: at.el, zone: at.zone, frame: p.clock });
    clockHands(run, W.clock, p.clock);
  }
}
const live = (d) => (d && !d.dead ? d : null);

// ---- the people
const FIT = { adult: { umbrella: [4, -16], mouth: [6, 10], glow: 80 }, kid: { umbrella: [2, -18], mouth: [4, 10], glow: 70 } };
const HELD = { towel: [14, 14], chair: [13, 6] };
function dress(run, el, look, who, carry) {
  const S = sprites(), f = who === "kid" ? FIT.kid : FIT.adult;
  LOOKS.dress(run, el, look, { umbrella: who === "swimmer" ? null : f.umbrella, strips: { snow: S[`${who}Snow`] }, glow: f.glow, mouth: f.mouth });
  if (carry) run.wear(el, S[carry], HELD[carry][0], HELD[carry][1], carry);
}
const putDown = (a, carry) => { const img = a.el.querySelector(`img[data-look="${carry}"]`); if (img) img.remove(); };
const WHO = { host: { name: "host" }, guest: { name: "guest" }, kid: { name: "kid" }, swimmer: { name: "swimmer" } };
// The cast (names; the first leads) drops onto the main card one by one
// and walks up to the thing in its corner, in single file; beat(C, M, box,
// g) plays there; then they walk back and off. Without a card with room:
// they stroll along the bottom of the screen and o.fallback() makes the
// change. → true when the beat played (or the fallback made the change).
async function atThing(run, ctx, names, d, beat, o = {}) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, box = live(d) && firstBox(d);
  const tall = Math.max(...names.map((n) => S[n].h)) + (look.acc === "umbrella" ? 18 : 4) + (o.up || 0);
  const c = box && DECOR.forPass(run.owner).find((q) => q.el === box.card.el && q.room >= tall);
  const x1 = box ? box.x - (o.back || 14) : 0, gap = o.gap || 26, span = (names.length - 1) * gap;
  const legs = c && x1 - span - (c.l + 24) >= (o.min || 60) ? [{ c, x0: c.l + 24, x1, y: c.top - (c.cap ? 2 : 0) }] : null;
  let did = false;
  await castPass(run, { side: 1, legs, speed: (o.speed || 58) * k, cycle: 480 / k, stand: STAND, halt: (C) => C.actors.forEach((a) => C.pose(a, STAND)) }, async (C, L) => {
    const M = names.map((n) => C.actor(S[n], WHO[n].name, { dress: (el) => dress(run, el, look, n, o.carry && o.carry[n]) }));
    if (!L) {
      await Promise.all(M.map((a, i) => C.wait(i * 700).then((ok) => ok && C.stroll(a, run.pdaSide, 8000))));
      return;
    }
    const g = L[0];
    const go = async (a, i) => {
      const to = g.x1 - i * gap;
      if (!(await C.wait(i * 600)) || !(await C.drop(a, g, g.x0, 1))) return false;
      if (look.slip && i === 0 && to - g.x0 > 60) { // one slip on the ice
        if (!(await C.walk(a, g, (g.x0 + to) / 2))) return false;
        if (!(await C.hold([[a, SLIP]], 450))) return false;
      }
      return C.walk(a, g, to);
    };
    if ((await Promise.all(M.map(go))).includes(false)) return;
    if ((await beat(C, M, box, g)) === false || C.halted) return;
    did = true;
    await Promise.all(M.map((a, i) => C.wait(i * 300).then((ok) => ok && C.walk(a, g, g.x0)).then((ok) => ok && C.exit(a, -1))));
  });
  if (!did && !legs && !run.dead && o.fallback) { o.fallback(); did = true; }
  return did;
}
// A follower's frame from its movement on the trail: walking, jumping or standing.
function trailPose(run, s, m) {
  const f = Math.abs(m.dy) > 1.5 ? JUMP : Math.abs(m.dx) > 0.3 ? -1 : STAND;
  if (s.frame === f) return;
  s.frame = f;
  if (s.loops) s.loops.forEach((a) => a.cancel());
  s.loops = null;
  const imgs = [...s.el.querySelectorAll("img.st")];
  if (f < 0) s.loops = imgs.map((img) => run.loop(img, s.w, s.cycle, 4));
  else imgs.forEach((img) => { img.style.transform = `translateX(${-f * s.w}px)`; });
}
// A walk past over the cards: the leader, and a follower on its trail.
async function walkPast(run, ctx, lead, follow, o = {}) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), cycle = o.cycle || 480;
  const p = cardPass(run, { sprite: S[lead], name: WHO[lead].name, side: run.pdaSide, look, speed: o.speed || 48, cycle, dress: (el) => dress(run, el, look, lead) });
  const rockets = o.rockets ? volley(run, ctx, [actorNamed(run, WHO[lead].name)], { n: o.rockets, wait: 2600, ...o.fw }) : null;
  if (!follow) { await Promise.all([p, rockets]); return true; }
  const el = run.actor(S[follow], WHO[follow].name);
  dress(run, el, look, follow);
  await Promise.all([p, rockets, followTrail(run, actorNamed(run, WHO[lead].name), [{ el, lag: 900, cycle: cycle / (look.hurry ? LOOKS.HURRY : 1), frame: null, loops: null }], { pose: (s, m) => trailPose(run, s, m) })]);
  return true;
}
// A soft volley that keeps off the people and the show's things.
const volley = (run, ctx, list, o) => (o.n < 1 ? Promise.resolve(null) : fwVolley(run, ctx, { colours: PDA_SKY, shape: ["ring", "willow", "double"], avoid: () => fwRects([...list, ...["table", "chair", "clock"].map((id) => run.pda[id])], { pad: 12, up: 26 }), ...o }));
// The noise of a pot lid or a pot: a few grey and gold specks at (x, y).
const clang = (run, x, y) => { puff(run, x, y, { n: 3, spread: 12, colour: "#c3c7cd" }); puff(run, x, y, { n: 2, spread: 10, colour: "#ffd36a" }); };
// A wish rising over a head (a, where the cast keeps it).
const wish = (run, a) => rise(run, run.stage, sprites().wish, a.x, a.y - a.h - 2, { up: 22, ms: 1500, dx: 0, op: 0.9, clear: true });

// ---- the scenes
// The small hours of the 31st: a guest walks past.
const quiet = (run, ctx) => walkPast(run, ctx, "guest");
// The child counts twelve raisins into the dish, one by one. Counted already: a look.
async function raisins(run, ctx, p, D) {
  const d = run.pda.table, fill = () => { setProp(run, d, tableFrame(12, false)); see(D, "raisins"); };
  if (p.again) return atThing(run, ctx, ["kid"], d, (C, M) => C.hold([[M[0], STAND]], 1600));
  return atThing(run, ctx, ["kid"], d, async (C, M) => {
    const a = M[0];
    for (let n = 1; n <= 12; n++) {
      if (!(await C.hold([[a, REACH]], 300))) return false;
      setProp(run, d, tableFrame(n, false), false);
      if (!(await C.hold([[a, STAND]], 160))) return false;
    }
    see(D, "raisins");
    return C.hold([[a, STAND]], 700);
  }, { fallback: fill });
}
// The host carries a chair to the table, the child following; it stands
// there from then on. Set already: they look at the table.
async function chair(run, ctx, p, D) {
  const set = () => { prop(run, "chair"); see(D, "chair"); };
  if (p.again) return atThing(run, ctx, ["host", "kid"], run.pda.table, (C, M) => C.hold(M.map((a) => [a, STAND]), 1600), { back: 40 });
  return atThing(run, ctx, ["host", "kid"], run.pda.table, async (C, M) => {
    if (!(await C.hold([[M[0], STAND]], 500))) return false;
    putDown(M[0], "chair");
    set();
    return C.hold(M.map((a) => [a, STAND]), 1300);
  }, { back: 40, carry: { host: "chair" }, fallback: set });
}
// Midnight: three at the table, the host up on the chair; twelve rings,
// a raisin and a wish at each; the host steps down right foot first with
// the banknote; lids, pot and the plan's rockets (none after the window's
// first). → true once the twelfth ring is seen (without a card to stand
// on: the strike is the midnight).
async function midnight(run, ctx, p) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), W = run.pda, table = live(W.table), chairD = live(W.chair), clock = live(W.clock);
  const tb = table && firstBox(table), cb = chairD && firstBox(chairD), up = look.acc === "umbrella" ? 18 : 4;
  const c = tb && DECOR.forPass(run.owner).find((k) => k.el === tb.card.el && k.room >= S.host.h + up);
  const seat = S.chair.h - 2 - 2 * (SEAT_ROW + 1), climb = !!(c && cb && c.room >= S.host.h + seat + up + 4);
  const at = cb ? cb.x + cb.w / 2 : tb ? tb.x - 20 : 0, x0 = c ? c.l + 24 : 0;
  const legs = c && at - 56 - x0 >= 30 ? [{ c, x0, x1: at, y: c.top - (c.cap ? 2 : 0) }] : null;
  let did = false;
  await castPass(run, { side: 1, legs, speed: 56, stand: STAND, halt: (C) => C.actors.forEach((a) => C.pose(a, STAND)) }, async (C, L) => {
    // one ring of twelve: everybody eats a raisin (M: the three on the card), the dish loses one, a wish rises
    const ring = async (i, M) => {
      if (M) {
        M.forEach((a) => C.pose(a, EAT));
        wish(run, M[i % M.length]);
      }
      setProp(run, table, tableFrame(11 - i, true), false);
      const ok = clock ? await clockStrike(run, clock, { rings: 1, ms: 380, sparks: false }) : await run.sleep(380);
      if (!ok) return false;
      if (i === 11 && !run.dead) did = true;
      return true;
    };
    const [h, g, k] = ["host", "guest", "kid"].map((who) => C.actor(S[who], WHO[who].name, { dress: (el) => dress(run, el, look, who) }));
    if (!L) {
      const walks = [h, g, k].map((a, i) => C.wait(i * 700).then((ok) => ok && C.stroll(a, run.pdaSide, 9000)));
      for (let i = 0; i < 12; i++) if (!(await ring(i, null)) || !(await run.sleep(320))) break;
      clockHands(run, clock, "past");
      await Promise.all([...walks, volley(run, ctx, [h, g, k], { n: p.rockets, wait: 300 })]);
      return;
    }
    const lg = L[0], spot = [[h, at - (climb ? 16 : 0)], [g, at - 30], [k, at - 54]];
    await Promise.all(spot.map(([a, x], i) => C.wait(i * 600).then((ok) => ok && C.drop(a, lg, lg.x0, 1)).then((ok) => ok && C.walk(a, lg, x))));
    if (C.halted || run.dead) return;
    if (climb) {
      if (!(await C.jump(h, at, lg.y - seat, 14, JUMP, 500))) return;
      C.land(h, null);
    }
    const hold = [[h, HOLD], [g, HOLD], [k, HOLD]];
    if (!(await C.hold(hold, 900))) return;
    for (let i = 0; i < 12; i++) if (!(await ring(i, [h, g, k])) || !(await C.hold(hold, 320))) return;
    clockHands(run, clock, "past");
    if (climb) {
      if (!(await C.jump(h, at + cb.w / 2 + CHAIR_GAP() / 2, lg.y, 10, STEP, 520))) return; // into the room left for it
      C.land(h, lg);
    }
    if (!(await C.hold([[h, STEP], [g, STAND], [k, STAND]], 600)) || !(await C.hold([[h, NOTE]], 700))) return;
    const v = volley(run, ctx, [h, g, k], { n: p.rockets, wait: 500 });
    for (let i = 0; i < 8; i++) {
      if (!(await C.hold([[h, NOTE], [g, BANG + (i % 2)], [k, LIDS + (i % 2)]], 260))) return;
      if (i % 2) { clang(run, k.x + 8, k.y - 20); clang(run, g.x + 16, g.y - 14); }
    }
    await v;
    if (!(await C.hold([[h, STAND], [g, STAND], [k, STAND]], 500))) return;
    await Promise.all([k, g, h].map((a, i) => C.wait(i * 350).then((ok) => ok && C.walk(a, lg, lg.x0)).then((ok) => ok && C.exit(a, -1))));
  });
  await run.sleep(1000);
  return did;
}
// After midnight: the child and the guest bang the lids and the pot on a
// card, the specks fly; the plan's rockets (one at most) go up over the cards.
async function noise(run, ctx, p) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), side = run.pdaSide;
  await castPass(run, { side, speed: 58, stand: STAND, halt: (C) => C.actors.forEach((a) => C.pose(a, STAND)) }, async (C, L) => {
    const g = C.actor(S.guest, WHO.guest.name, { dress: (el) => dress(run, el, look, "guest") }), k = C.actor(S.kid, WHO.kid.name, { dress: (el) => dress(run, el, look, "kid") });
    const v = volley(run, ctx, [g, k], { n: p.rockets, wait: L ? 2400 : 800 });
    if (!L) { await Promise.all([C.stroll(k, side, 8000), C.wait(600).then((ok) => ok && C.stroll(g, side, 8000)), v]); return; }
    const lg = L[0], d = Math.sign(lg.x1 - lg.x0) || 1, mid = (lg.x0 + lg.x1) / 2;
    if (!(await C.drop(k, lg, lg.x0, d))) return;
    await Promise.all([C.walk(k, lg, mid + d * 14), C.wait(500).then((ok) => ok && C.drop(g, lg, lg.x0, d)).then((ok) => ok && C.walk(g, lg, mid - d * 16))]);
    if (C.halted || run.dead) return;
    let over = false;
    v.then(() => { over = true; });
    for (let i = 0; i < 40 && (i < 12 || !over); i++) {
      if (!(await C.hold([[g, BANG + (i % 2), d], [k, LIDS + (i % 2), d]], 280))) return;
      if (i % 2) clang(run, k.x + d * 8, k.y - 20); else clang(run, g.x + d * 16, g.y - 14);
    }
    await v;
    await Promise.all([k, g].map((a, i) => C.wait(i * 400).then((ok) => ok && C.walk(a, lg, lg.x1)).then((ok) => ok && C.exit(a, d))));
  });
  await run.sleep(1200);
  return true;
}
// 1 Jan, small hours: the guest walks home; one rocket in the window's first
// walk, a late one: a soft willow in pale blue and lilac, quieter than midnight's.
const LATE_SKY = [["#7bc8f6", "#b9a6e0"]];
const home = (run, ctx, p) => walkPast(run, ctx, "guest", null, { rockets: p.rockets, fw: { colours: LATE_SKY, shape: ["willow"] } });
// 1 Jan in the morning: the child waits with the towel; the swimmer runs
// into the sea, splashes, runs out and is wrapped up; in a storm only to
// the knees and straight back; a shiver in the cold.
async function swim(run, ctx) {
  if (!(await run.settle(1500))) return false;
  const S = sprites(), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, sw = swimOf(ctx), bd = live(run.pda.beach), box = bd && firstBox(bd);
  const c = box && DECOR.forPass(run.owner).find((q) => q.el === box.card.el && q.room >= S.swimmer.h + 4);
  const edge = box ? box.x + 2 * (SAND + 1) : 0, x0 = c ? c.l + 24 : 0;
  const legs = c && edge - x0 >= 110 ? [{ c, x0, x1: edge, y: c.top - (c.cap ? 2 : 0) }] : null;
  await castPass(run, { side: 1, legs, speed: 60 * k, cycle: 460 / k, stand: STAND, halt: (C) => C.actors.forEach((a) => C.pose(a, STAND)) }, async (C, L) => {
    const kid = C.actor(S.kid, WHO.kid.name, { dress: (el) => dress(run, el, look, "kid", "towel") });
    const s = C.actor(S.swimmer, WHO.swimmer.name, { speed: 84 * k, cycle: 360 / k, dress: (el) => dress(run, el, look, "swimmer") });
    if (!L) { await Promise.all([C.stroll(kid, run.pdaSide, 8000), C.wait(700).then((ok) => ok && C.stroll(s, run.pdaSide, 7000))]); return; }
    const g = L[0], wait = g.x1 - 44, big = sw.sea === 1;
    if (!(await C.drop(kid, g, g.x0, 1))) return;
    const kidTo = C.walk(kid, g, wait);
    if (!(await C.wait(500)) || !(await C.drop(s, g, g.x0, 1)) || !(await C.walk(s, g, g.x1 - 4))) return;
    const xw = g.x1 + (sw.dip === "brief" ? 8 : 22);
    if (!(await C.jump(s, xw, g.y, 12, JUMP, 420))) return;
    C.pose(s, WADE, 1);
    puff(run, xw, g.y - 10, { n: big ? 9 : 5, spread: big ? 26 : 16, colour: "#e8f4ff", dy: -6 });
    const wet = sw.dip === "brief" ? C.hold([[s, WADE]], 500) : C.hold([[s, [SPLASH, WADE]]], 2000, 450);
    if (!(await wet)) return;
    puff(run, xw, g.y - 10, { n: 4, spread: 14, colour: "#e8f4ff", dy: -4 });
    await kidTo;
    if (!(await C.jump(s, wait + 24, g.y, 14, JUMP, 520))) return;
    C.land(s, g);
    putDown(kid, "towel");
    C.pose(s, TOWEL, -1);
    if (sw.shiver) {
      if (!(await C.hold([[kid, STAND, 1], [s, [TOWEL, SHIVER], -1]], 1600, 110))) return;
    } else if (!(await C.hold([[kid, STAND, 1], [s, TOWEL, -1]], 1400))) return;
    // back along the card and off it with the shared hop out, the swimmer still in the towel
    await Promise.all([kid, s].map((a, i) => C.wait(i * 300).then((ok) => ok && C.walk(a, g, g.x0)).then((ok) => ok && (a === s ? C.jump(a, -a.w, a.y + 100, 90, TOWEL) : C.exit(a, -1)))));
  });
  await run.sleep(1200);
  return true;
}
// 1 Jan in the afternoon: the child reaches for the broom, the host holds
// out a hand, the child lets it be.
const broom = (run, ctx) => atThing(run, ctx, ["kid", "host"], run.pda.broom, async (C, M) => {
  const [kid, host] = M;
  if (!(await C.hold([[kid, REACH], [host, STAND]], 700))) return false;
  if (!(await C.hold([[kid, REACH], [host, STOP]], 900))) return false;
  return C.hold([[kid, STAND, -1], [host, STAND]], 900);
}, { back: 10, gap: 30 });
// 1 Jan, dusk and evening: the host and the child stroll past the broom.
const stroll = (run, ctx) => walkPast(run, ctx, "host", "kid", { speed: 42, cycle: 640 });
const SCENES = { quiet, raisins, chair, midnight, noise, home, swim, broom, stroll };

// ---- one sequence
// What this date has seen, kept on the card for the windows that follow (a new date starts afresh).
function dateState(run) {
  const o = run.owner, had = o.pdaDate;
  return had && had.day === run.day ? had : (o.pdaDate = { day: run.day, st: {} });
}
const see = (D, scene) => { D.st = marks(D.st, scene); };
async function passagemDeAno(run, ctx) {
  if (!run.pda) run.pda = {};
  run.pdaSide = -(run.pdaSide || -1); // alternate the side
  if (!(await run.settle(1500))) return;
  const D = dateState(run), p = plan(ctx, D.st, run.pda.w);
  scenery(run, ctx, p);
  const did = await SCENES[p.opener || p.scene](run, ctx, p, D);
  run.pda.w = played(run.pda.w || {}, p, did);
  await run.sleep(800);
}

defineSeason({
  id: "passagem-de-ano-pt",
  name: "Passagem de Ano",
  since: "0.3.0",
  aka: ["Ano Novo"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["portugal"],
  date: DATE.fixed(12, 31, 1, 1),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play: passagemDeAno,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child", select: '[data-sf-actor="kid"]' },
    decor: { name: "the table", id: "pda-table", min: 1 },
  },
  internals: {
    ART, PDA_PAL, PEOPLE, ADULT, KID, SWIM, TABLE, CHAIR, BEACH, BROOM, WISH, RAISIN_AT, PDA_SKY, LATE_SKY, SAND, SEAT_ROW,
    JUMP, SLIP, STAND, EAT, HOLD, STEP, NOTE, STOP, BANG, LIDS, REACH, WADE, SPLASH, TOWEL, SHIVER, WAIST, BEACH_H, ROCKETS,
    plan, marks, played, swimOf, spots, tableFrame, people, sprites,
  },
});
} // end of the show's own code
}

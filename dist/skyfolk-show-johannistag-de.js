// Skyfolk 0.3.3, show file "johannistag-de": built from src/seasons/johannistag-de.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "johannistag-de";
export const helpers = ["diary","embers","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, EMBER, LOOKS, PAL, STOP, WILD, blank, blankCost, cast, castPass, defineSeason, diaryMark, diaryOf, emberFire, emberHeight, emberSet, emberSmoke, evening, fadeIn, fadeOut, firstBox, frameHtml, grid, hl, lazyArt, legDir, nod, onCardEl, onLeg, out, ownCard, pickCard, propDrop, propLive, px, route, routeToCard, safe, shadesAt, shadesOn, shown, skyLook, smallHours, snowTop, stretchLeg, sway, tint, walkRoute, windOf } = K;
{ // the show's own code
// johannistag-de: Johannistag (24 June: a stone well is hung with flowers and ribbons and the last white asparagus is carried past; from dusk people stand round St John's fire on a hill, and in the evening, once it has burned down for a time, a couple jumps hand in hand over the embers; the embers and the well in the small hours and at dawn)
//
// Two decorations: a dressed stone well on one card, and, from the small
// hours to dawn and from dusk on, a grass hill with a plain pile of wood on
// another. The pile is one ember fire (helper family embers): a steady glow,
// states changed by slow cross-fades, nothing on it. The hill is a still
// picture behind it. The two never touch: where the only cards that fit lie
// right under one another, the hill wins and the well is left out. Nobody
// ever stands nearer to flames than NEAR: a place that a card has no room for
// is left out, and somebody comes close only to unlit wood, ash or embers.
//
// The story, by phase (plan() decides; the unit tests pin it down):
//   small hours (still): the embers; a man with a lantern looks from the foot.
//   dawn (frueh): ash and last embers; one woman looks at the dressed well.
//   morning and afternoon (tag): first the well is dressed (one dressed
//     already gets fresh flowers), then the last white asparagus is carried
//     past, then people stop to look.
//   dusk (abend): a man lays a light to the pile and steps back, the fire
//     catches; from then on it burns, with people round it.
//   evening (spaet): the fire burns, with people round it (it was lit at dusk;
//     a pile that was seen unlit is lit first). Once per date, in dry weather
//     and after the watches of WATCH, it burns down, a couple jumps hand in
//     hand over the flat embers (a past custom), and fresh wood is laid on:
//     from then on it burns for the rest of the evening.
// Weather, all the show's own: rain: hoods, two tries, a low fire, no jump;
// wind: smoke leans right, the ring stands left; storm: the pile covered and
// unlit, in the small hours and at dawn too, a burning fire dies to ash and
// is laid and lit anew afterwards; fog: pale flames in a soft glow; snow: the pile is brushed off; cold: hands to
// the fire; heat: the ring stands further back.

// ---- art
// Q flame orange (E and F are the shared ember colours), W D pale flames in
// fog, G M h grass, T t wood, P p q stone, V i roof, z Z Y the pile's cloth,
// m pink, x char, C j hoods, c dress, f N S asparagus.
const JT_PAL = {
  ...PAL, ...EMBER,
  Q: "#e4601f", W: "#f6c795", D: "#e6a27c", G: "#3c6b34", M: "#57903f", h: "#8cbb55", T: "#4a321f", t: "#7a5530", P: "#c6c9cc", p: "#969ca3", q: "#6b7077",
  V: "#b4573c", i: "#7d3a2a", z: "#7d8069", Z: "#a0a388", Y: "#5b5e4c", m: "#e06aa0", x: "#2c211b", C: "#3f6a5c", j: "#48637d", c: "#8a5a86",
  f: "#f4efd8", S: "#d3caa2", N: "#9a5f9c",
};

// People, 12 × 16, facing right. H hair (or hood), J top, L trousers or
// skirt, B boots. Frames: walk 0–3, jump 4, slip 5, stand 6, reach 7, up 8,
// carry 9, 10 (carry in mid-stride), palm 11 (a hand held out to the rain).
const STAND = 6, REACH = 7, UP = 8, CARRY = 9, PALM = 11;
const LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".BB......BBB"], ["....LLLL....", "....LLL.....", "....LL......", "....BBB....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..BB.....BBB"], ["....LLLL....", ".....LL.....", ".....LL.....", ".....BBB...."],
  ["..LL...LL...", ".LL.....LL..", ".BB......BB.", "............"], [".LL......LL.", "LL........LL", "BB........BB", "............"],
  ["...LL..LL...", "...LL..LL...", "...LL..LL...", "..BBB..BBB.."],
];
const HEAD = { man: ["....HHHH....", "...HHHHHH...", "...Hsssss...", "...Hsssks...", "....ssss...."], woman: ["....HHHH....", "...HHHHHH...", "..HHsssss...", "..HHsssks...", "..HHsssss..."] };
const HOOD = ["....HHHH....", "...HHHHHHH..", "..HHHsssHH..", "..HHHsksss..", "..HHHssssH.."];
const ARMS = ["down", "down", "down", "down", "out", "out", "down", "reach", "up", "carry", "carry", "palm"];
// A figure's 16 rows (13 for a child): head, torso, hips (a woman's skirt), legs, arms.
function figure(kind, i, hooded) {
  const kid = kind === "kid", g = grid(12, kid ? 13 : 16);
  const at = (rows, y) => rows.forEach((r, j) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y + j, ch)));
  const hips = kid ? 9 : 11;
  at(hooded ? HOOD : HEAD[kind] || HEAD.man, 0);
  for (let y = 5; y < hips; y++) hl(g, 3, 8, y, "J");
  hl(g, 3, 8, hips, "L");
  const legs = LEGS[i === 10 ? 0 : i < 6 ? i : 6];
  at(kid ? [legs[0], legs[1], legs[3]] : legs, hips + 1);
  if (hooded) hl(g, 2, 9, 5, "H");
  if (kind === "woman") {
    if (!hooded) { hl(g, 2, 3, 5, "H"); px(g, 2, 6, "H"); }
    hl(g, 3, 8, 10, "L"); hl(g, 3, 8, 12, "L"); hl(g, 2, 9, 13, "L");
  }
  const arm = ARMS[i], top = 6, len = kid ? 2 : 3;
  const down = (x) => { for (let y = top; y < top + len; y++) px(g, x, y, "J"); px(g, x, top + len, "s"); };
  if (arm === "down") { down(2); down(9); }
  if (arm === "out") { hl(g, 1, 2, top, "J"); hl(g, 9, 10, top, "J"); px(g, 0, top, "s"); px(g, 11, top, "s"); }
  if (arm === "reach") { down(2); hl(g, 9, 10, top, "J"); px(g, 11, top, "s"); }
  if (arm === "up") { for (let y = 2; y <= top; y++) { px(g, 1, y, "J"); px(g, 10, y, "J"); } px(g, 1, 1, "s"); px(g, 10, 1, "s"); px(g, 2, top, "J"); px(g, 9, top, "J"); }
  if (arm === "carry") { down(2); hl(g, 9, 10, top + 2, "J"); px(g, 11, top + 2, "s"); }
  if (arm === "palm") { down(2); px(g, 9, top, "J"); px(g, 10, top - 1, "J"); hl(g, 10, 11, top - 2, "s"); }
  return out(g);
}
const figures = (kind, hooded) => ARMS.map((_, i) => figure(kind, i, hooded));
// Who wears what: [kind, hair, top, trousers or skirt, hood].
const PEOPLE = {
  mann: ["man", "b", "u", "a", "C"], frau: ["woman", "a", "r", "c", "u"], kind: ["kid", "l", "y", "u", "r"],
  bauer: ["man", "a", "e", "a", "j"], alte: ["woman", "p", "c", "a", "C"],
};
const people = (who, hooded) => { const [kind, H, J, L, hood] = PEOPLE[who]; return tint(figures(kind, hooded), { H: hooded ? hood : H, J, L, B: "k" }); };
// The couple, hand in hand (a man behind, a woman in front), 23 wide; the same frames.
// It comes in dry weather only: no hoods, no snow.
function couple() {
  const a = people("mann"), b = people("frau");
  return a.map((_, i) => {
    const g = grid(23, a[i].length);
    a[i].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x, y, ch)));
    b[i].forEach((r, y) => [...r].forEach((ch, x) => ch !== "." && px(g, x + 11, y, ch)));
    // the hands meet between them: at the raised hands, the outstretched arms or the sides
    const y = i === UP ? 1 : i === 4 || i === 5 ? 6 : 9;
    px(g, 10, y, PEOPLE.mann[2]); px(g, 13, y, PEOPLE.frau[2]); hl(g, 11, 12, y, "s");
    return out(g);
  });
}

// ---- the hill, 104 × 30, and on it the fire, 40 × 30 (a sprite of its own,
// so that a cross-fade of the fire leaves the hill solid). The fire's
// frames: 0 the pile laid, 1 covered, 2–4 high flames, 5–6 low flames, 7 a
// flat bed of embers, 8 ash with the last embers, 9 fresh wood on embers,
// 10–12 and 13–14 the flames and 15 the embers, pale, in fog. SUMMIT is the
// hill's top row over the middle.
const HW = 104, HH = 30, HMID = 51.5, SUMMIT = 20, FW = 40, FMID = 19.5;
// The hill's height (art px) at dx art px from its middle.
const hillH = (dx) => { const d = Math.abs(dx); return d <= 18 ? 10 : d >= 51.5 ? 0 : 10 * Math.cos((Math.PI / 2) * ((d - 18) / 33.5)); };
const noise = (x, y) => (((x + 5) * 73856093) ^ ((y + 11) * 19349663)) >>> 0;
const hillTop = (x) => HH - Math.round(hillH(x - HMID));
const HILL = (() => {
  const g = grid(HW, HH);
  for (let x = 0; x < HW; x++) for (let top = hillTop(x), y = top; y < HH; y++) {
    const n = noise(x, y) % 9;
    px(g, x, y, y === top ? "h" : y < top + 3 ? (n < 2 ? "h" : "M") : n < 4 ? "G" : n < 5 ? "e" : "M");
  }
  return out(g);
})();
// A plain pile of logs on the summit, rows 12…19, seen from the front: log
// ends and lengths, a few branches leaning out. No pole, nothing on it.
const PILE = [
  "...t........t.....",
  "....tt....tt......",
  "...llTTTTTTTTll...",
  "...llttttttttll...",
  ".llTTTTTllTTTTTll.",
  ".lltttttllttttlll.",
  "llTTTTTTTTTTTTTTll",
  "llttttttttttttttll",
];
const PILE_X = 11, PILE_Y = 12;
const layPile = (g, from = 0) => PILE.forEach((r, j) => j >= from && [...r].forEach((ch, i) => ch !== "." && px(g, PILE_X + i, PILE_Y + j, ch)));
// The flames' column heights, from the pile's left end; a frame's heights are
// the same numbers with neighbours traded, so every frame holds about as much flame.
const FLAME = [3, 5, 8, 6, 10, 13, 11, 15, 17, 14, 16, 12, 10, 12, 8, 9, 6, 4];
const trade = (h, from) => { const o = h.slice(); for (let i = from; i + 1 < o.length; i += 2) [o[i], o[i + 1]] = [o[i + 1], o[i]]; return o; };
const FLAMES = [FLAME, trade(FLAME, 0), trade(FLAME, 1)];
function blaze(g, heights) {
  heights.forEach((h, i) => {
    const mid = Math.abs(i - 8.5);
    for (let j = 0; j < h; j++) px(g, PILE_X + i, 18 - j, mid <= 4 && j < h * 0.45 ? "F" : mid <= 7 && j < h * 0.75 ? "E" : "Q");
  });
}
// The cloth over the pile: its top row and its hem, column by column from
// x = 8: it sags between the logs, and their ends show under the hem.
const CLOTH = [17, 15, 14, 12, 11, 11, 10, 10, 11, 12, 11, 10, 9, 9, 10, 11, 11, 12, 12, 13, 13, 14, 16, 17], HEM = [18, 18, 17, 17, 16, 17, 17, 18, 17, 16, 16, 17, 18, 17, 17, 16, 16, 17, 18, 17, 17, 18, 18, 18];
function bed(g, ash) {
  for (let y = 16; y < SUMMIT; y++) {
    const hw = [7, 10, 12, 14][y - 16];
    for (let x = 20 - hw; x < 20 + hw; x++) {
      const n = noise(x, y) % 10, rim = y === 16 || x < 22 - hw || x >= 18 + hw;
      if (ash) y > 16 && px(g, x, y, n === 0 ? "E" : n < 3 ? "x" : n < 7 ? "A" : "p");
      else px(g, x, y, rim ? (n < 6 ? "F" : "E") : n < 1 ? "F" : n < 5 ? "E" : n < 9 ? "Q" : "x");
    }
  }
}
function fire(kind, heights) {
  const g = grid(FW, HH);
  if (kind === "holz") layPile(g);
  if (kind === "zu") {
    layPile(g, 4);
    CLOTH.forEach((top, i) => { for (let y = top; y <= HEM[i]; y++) px(g, 8 + i, y, y === top || (i % 6 === 2 && y < top + 4) ? "Z" : i % 6 === 4 || (y === HEM[i] && i % 2) ? "Y" : "z"); });
    for (const x of [6, 7, 32, 33]) { px(g, x, 19, "p"); px(g, x, 18, "P"); }
  }
  if (kind === "hoch" || kind === "klein") {
    layPile(g, kind === "klein" ? 2 : 5);
    blaze(g, kind === "klein" ? heights.map((h) => Math.max(2, Math.round(h * 0.45))) : heights);
    PILE.slice(6).forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && i % 5 > 1 && px(g, PILE_X + i, PILE_Y + 6 + j, "T")));
  }
  if (kind === "glut" || kind === "neu") bed(g, false);
  if (kind === "rauch") bed(g, true);
  if (kind === "neu") PILE.slice(0, 6).forEach((r, j) => [...r].forEach((ch, i) => ch !== "." && px(g, PILE_X + i, PILE_Y + j, ch)));
  return out(g);
}
// The same fire in fog: paler flames (the tips' colour stays).
const pale = (f) => f.map((r) => r.replace(/Q/g, "D").replace(/E/g, "W"));
const BURN = [...FLAMES.map((h) => fire("hoch", h)), fire("klein", FLAMES[0]), fire("klein", FLAMES[1])];
const FIRE = [fire("holz"), fire("zu"), ...BURN, fire("glut"), fire("rauch"), fire("neu"), ...BURN.map(pale), pale(fire("glut"))];
const STATES = { holz: 0, zu: 1, hoch: [2, 3], klein: [5, 2], glut: 7, rauch: 8, neu: 9, hochNebel: [10, 3], kleinNebel: [13, 2], glutNebel: 15 };
// Snow on the hill, and on the pile or its cloth; overlays.
const HILL_SNOW = (() => {
  const g = grid(HW, HH);
  for (let x = 0; x < HW; x++) { const top = hillTop(x); if (top < HH) { px(g, x, top, "n"); if (noise(x, top) % 3) px(g, x, top + 1, "n"); } }
  return out(g);
})();
const FIRE_SNOW = [0, 1].map((k) => {
  const g = grid(FW, HH);
  for (let x = 0; x < FW; x++) { const y = FIRE[k].findIndex((r) => r[x] !== "."); if (y >= 0) { px(g, x, y, "n"); if (y < 17) px(g, x, y + 1, "n"); } }
  return out(g);
});

// ---- the well, 34 × 30: a gabled roof on two posts, a winch with rope and
// bucket, a round stone basin with water. Its flowers and its snow are
// overlays, so the stone stays solid while they fade in.
const WW = 34, WH = 30;
const BLOOMS = [["r", "y"], ["n", "y"], ["m", "n"], ["y", "a"], ["v", "n"]];
function bloom(g, x, y, k) {
  const [petal, heart] = BLOOMS[k % BLOOMS.length];
  for (const [dx, dy] of [[0, -1], [-1, 0], [1, 0], [0, 1]]) px(g, x + dx, y + dy, petal);
  px(g, x, y, heart);
}
const WELL = (() => {
  const g = grid(WW, WH);
  // roof: a gable in shingle rows
  for (let y = 0; y < 8; y++) {
    const hw = 3 + y * 2;
    for (let x = 17 - hw; x < 17 + hw; x++) px(g, x, y, y === 7 ? "T" : (x + (y % 2) * 2) % 4 === 0 || y % 3 === 2 ? "i" : "V");
  }
  // posts, winch, rope and bucket
  for (let y = 8; y < 20; y++) { px(g, 5, y, "t"); px(g, 6, y, "T"); px(g, 27, y, "t"); px(g, 28, y, "T"); }
  hl(g, 7, 26, 10, "l"); hl(g, 7, 26, 11, "a"); px(g, 29, 10, "k"); px(g, 30, 10, "k"); px(g, 30, 11, "k");
  for (let y = 12; y < 15; y++) px(g, 17, y, "f");
  for (let y = 15; y < 19; y++) hl(g, 15, 19, y, y === 16 ? "k" : "l");
  // the basin: a rim with the water, then courses of stone
  hl(g, 3, 30, 19, "P"); px(g, 2, 20, "P"); px(g, 31, 20, "P"); hl(g, 3, 30, 20, "v"); hl(g, 9, 15, 20, "g"); hl(g, 2, 31, 21, "P");
  for (let y = 22; y < WH; y++) {
    const inset = y >= WH - 2 ? 4 : 3;
    for (let x = inset; x < WW - inset; x++) {
      const row = Math.floor((y - 22) / 3), joint = (y - 22) % 3 === 2 || (x + row * 4) % 8 === 0;
      px(g, x, y, joint ? "q" : x > 23 ? "p" : "P");
    }
  }
  return out(g);
})();
// Snow: two full rows along both slopes of the roof, and on the basin's rim.
const WELL_SNOW = (() => {
  const g = grid(WW, WH);
  hl(g, 14, 19, 0, "n");
  for (let y = 1; y < 8; y++) { const hw = 3 + y * 2; hl(g, 17 - hw, 20 - hw, y, "n"); hl(g, 13 + hw, 16 + hw, y, "n"); }
  hl(g, 2, 31, 21, "n"); hl(g, 3, 8, 22, "n"); hl(g, 21, 30, 22, "n");
  return out(g);
})();
// The flowers: a garland under the eaves, a wreath round the rim, sprays on the posts.
const DECK = (() => {
  const g = grid(WW, WH);
  for (let x = 3; x <= 30; x++) { px(g, x, 8 + (Math.floor(x / 3) % 2), "e"); px(g, x, 21 + (Math.floor(x / 2) % 2), "e"); }
  [4, 9, 14, 20, 25, 30].forEach((x, k) => bloom(g, x, 8 + (k % 2), k));
  [3, 8, 13, 19, 25, 30].forEach((x, k) => bloom(g, x, 21 + (k % 2), k + 2));
  [[5, 13, 0], [6, 16, 1], [28, 13, 2], [27, 16, 3], [17, 1, 0], [13, 4, 3], [21, 4, 1]].forEach(([x, y, k]) => { px(g, x - 1, y + 1, "e"); px(g, x + 1, y + 1, "e"); bloom(g, x, y, k); });
  return out(g);
})();
// Ribbons hung from the eaves, 3 × 11, one per colour.
const RIBBON = ["r", "u", "y", "m"].map((c) => [".c.", ".cc", "..c", ".cc", ".c.", "cc.", "c..", "cc.", ".c.", ".cc", "..c"].map((r) => r.replace(/c/g, c)));
// Where they hang (art px from the well's left edge, rows from its top).
const RIBBONS = [[1, 8], [7, 9], [24, 9], [30, 8]];

// ---- carried things. The asparagus, 11 × 13: single long pale spears with
// violet tips, held upright before the chest, tied with a band; a lantern on
// a short stick; a bunch of flowers; a loop of ribbons; an armful of logs.
const SPARGEL = [
  "....N......", "....NN.N...", ".N..fN.NN..", ".NN.ff.fN..", ".fN.fS.ff..", ".ff.fS.fS..", "..fSfS.fS..", "..fSfSfS...", "..bbbbbb...", "..aaaaaa...", "..fSfSfS...", "..fSfSfS...", "..ffffff...",
];
const SCHEITE = ["..tttttt.", ".llTTTTll", ".llttttll", "llTTTTll.", "llttttll."];
const LANTERN = ["..k..", ".kkk.", "kFyk.", "kyFk.", ".kkk."];
const FLOWERS = ["rr.nn..", "ryrnyn.", ".rmmnn.", "..mym..", ".e.e.e.", "..eee.."];
const BANDS = ["rruuyy.", "r.u.y..", ".r.u.y.", ".r.u.y.", "r.u.y.."];
const JT = (frames, o = {}) => ({ frames, pal: JT_PAL, ...o });
const over = (frames) => JT(frames, { ring: false });
const WHO = Object.keys(PEOPLE);
const ART = {
  ...Object.fromEntries(WHO.map((who) => [who, JT(people(who))])),
  ...Object.fromEntries(WHO.map((who) => [`${who}Hood`, JT(people(who, true))])),
  ...Object.fromEntries(WHO.flatMap((who) => [[`${who}Snow`, over(snowTop(people(who), { rel: true }))], [`${who}Shades`, over(shadesOn(people(who), shadesAt([], true)))]])),
  paar: JT(couple()),
  berg: JT([HILL]), bergSnow: over([HILL_SNOW]), feuer: JT(FIRE), feuerSnow: over(FIRE_SNOW),
  brunnen: JT([WELL]), brunnenSnow: over([WELL_SNOW]), schmuck: over([DECK]), band: over(RIBBON),
  spargel: JT([SPARGEL]), scheite: JT([SCHEITE]), laterne: JT([LANTERN]), blumen: JT([FLOWERS]), baender: JT([BANDS]),
};
const sprites = lazyArt(ART);
// Where each sits on a figure's painted picture (px); licht: the lantern in
// the other hand, while the arms hold wood.
const HOLD = { spargel: [18, 0], scheite: [16, 14], laterne: [20, 16], licht: [-2, 20], blumen: [16, 10], baender: [18, 14] };

// ---- the plan (pure; the unit tests pin it down)
// st: what this date has seen: dressed (the well), hung (the day's act at
// it), fresh (flowers at its foot, which stay), carried, fire (this
// evening's: "pile" unlit, "lit", "embers", "ash"; not yet seen: at dusk still to be lit, in the evening burning since dusk),
// the watches of WATCH seen in the evening, sprung.
// → { scene, beat, act (what the ring does on this watch), slump (the fire
// burns down at its end), hill (the fire's state, null: no hill), end (the
// lit state), dressed, glow, tries, windy, back, look }
const GLOW_MAX = 110;
const WATCH = ["stehen", "winken", "zulauf", "reden"];
const BURNING = ["hoch", "klein"];
const dry = (f) => f !== "rain" && f !== "snow" && !WILD(f);
const glowOf = (ctx) => (ctx.family === "fog" ? GLOW_MAX : ctx.family === "rain" || WILD(ctx.family) ? 56 : ctx.band === "hot" ? 72 : 92);
const BACK = { freezing: 0, cold: 0, cool: 0, mild: 0, warm: 10, hot: 18 };
function plan(ctx, st = {}) {
  const f = ctx.family, wild = WILD(f), ph = ctx.phase, late = ph === "night";
  const fire = st.fire || (late ? "lit" : "pile");
  const w = {
    end: f === "rain" ? "klein" : "hoch", glow: glowOf(ctx), tries: f === "rain" ? 2 : 1, windy: windOf(ctx) >= 2,
    back: BACK[ctx.band] || 0, look: skyLook(ctx, { warm: evening(ctx) && fire === "lit" }), dressed: true, act: null, slump: false,
  };
  if (smallHours(ctx)) return { ...w, scene: "still", beat: "still", hill: wild ? "zu" : "glut" };
  if (ph === "dawn") return { ...w, scene: "frueh", beat: "frueh", hill: wild ? "zu" : "rauch" };
  if (!evening(ctx)) {
    const beat = !st.hung ? (st.dressed ? "auffrischen" : "schmuecken") : !st.carried ? "spargel" : "schauen";
    return { ...w, scene: "tag", beat, hill: null, dressed: !!st.dressed };
  }
  const e = { ...w, scene: late ? "spaet" : "abend" };
  if (wild) return !st.fire || fire === "pile" ? { ...e, beat: "zugedeckt", hill: "zu" } : { ...e, beat: "asche", hill: "rauch" };
  if (fire === "pile") return { ...e, beat: "anzuenden", hill: "holz" };
  if (fire === "ash") return { ...e, beat: "nachlegen", hill: "rauch" };
  const jump = late && !st.sprung && dry(f);
  if (fire === "embers") return { ...e, beat: jump ? "sprung" : "nachlegen", hill: "glut" };
  const act = (late && WATCH.find((k) => !st[k])) || null;
  return { ...e, beat: "wachen", hill: w.end, act, slump: jump && !act };
}
// The fire of this evening once the hill shows a state of it.
const fireOf = (hill) => (BURNING.includes(hill) ? "lit" : { holz: "pile", zu: "pile", glut: "embers", rauch: "ash" }[hill]);
// What a sequence of plan p leaves seen, each mark set as its thing is seen
// (seenNow, below).
function marksOf(p) {
  switch (p.beat) {
    case "schmuecken": return { dressed: true, hung: true };
    case "auffrischen": return { dressed: true, hung: true, fresh: true };
    case "spargel": return { carried: true };
    case "anzuenden": case "nachlegen": return { fire: "lit" };
    case "wachen": return { ...(p.act ? { [p.act]: true } : {}), ...(p.slump ? { fire: "embers" } : {}) };
    case "sprung": return { sprung: true };
    default: return {};
  }
}
const seenNow = (X, mark) => { const m = marksOf(X.p); if (mark in m) diaryMark(X.D, mark, m[mark]); };
// Where people stand, px from the fire's or the well's middle. ringSpots: the
// ring's wishes, nearest first, both sides in turn, or the upwind (left) side
// only in wind; `back` further out.
const NEAR = 58, STEP = 27;
function ringSpots(n, back = 0, windy = false) {
  return Array.from({ length: n }, (_, i) => (windy ? -(NEAR + back + i * STEP) : (i % 2 ? 1 : -1) * (NEAR + back + Math.floor(i / 2) * STEP)));
}
const BY_WELL = [-52, 52, -80, 80, -108, 108, -136, 136], BY_FIRE = [-58, 58, -85, 85, -112, 112, -139, 139, -166, 166];
// The places people get beside a thing in the middle (cx) of the leg x0…x1:
// each wish (px from cx) that falls off the leg, or on somebody (within
// `gap`), takes the nearest free one of `spots`, else null: that one stays
// away. held: [[dx, clearance]] places kept free for others.
function fitSpots(wishes, cx, x0, x1, spots, gap = 24, held = []) {
  const lo = Math.min(x0, x1), hi = Math.max(x0, x1), used = held.slice();
  return wishes.map((dx) => {
    const free = (d) => cx + d >= lo && cx + d <= hi && used.every(([u, r]) => Math.abs(u - d) >= r);
    const got = free(dx) ? dx : spots.slice().sort((a, b) => Math.abs(a - dx) - Math.abs(b - dx)).find(free);
    if (got == null) return null;
    used.push([got, gap]);
    return got;
  });
}
// The same by the fire: in wind the left side only.
const fireSpots = (wishes, cx, x0, x1, windy, held) => fitSpots(wishes, cx, x0, x1, windy ? BY_FIRE.filter((d) => d < 0) : BY_FIRE, 24, held);
// Where the asparagus' bearer stops by the well (its middle cx) on leg L, his
// way d: before it, or past it where the leg starts at the well.
function bearerAt(L, cx, d) {
  const before = onLeg(L, cx - d * 74), past = Math.abs(before - cx) < 60;
  return { past, stop: past ? onLeg(L, cx + d * 64) : before };
}
// The hill's height (screen px, above the card) dx px from the fire.
const riseAt = (dx) => Math.max(0, Math.round(hillH(dx / 2) * 2) - 1);

// ---- the decorations
// HILL_MIN, WELL_MIN: the narrowest card with a place beside the fire or the
// well (26 px of the card stay free at each end).
const BERG_W = 2 * (HW + 2), BERG_H = 2 * (HH + 2), WELL_W_PX = 2 * (WW + 2), WELL_H_PX = 2 * (WH + 2), HILL_MIN = 2 * (NEAR + 28), WELL_MIN = 2 * (52 + 26);
const phoneOf = () => innerWidth < 600;
// The hill's box is higher than its picture: the glow stays inside it.
const FIRE_FOOT = 26, hillUp = () => emberHeight(sprites().feuer, BERG_H, GLOW_MAX, FIRE_FOOT);
// Would the pictures on cards a and b, ah and bh px high, meet? (One card,
// or two that overlap sideways, the lower one within a picture's height.)
const meet = (a, ah, b, bh) => a.l < b.r && b.l < a.r && a.top - ah < b.top && b.top - bh < a.top;
// The cards where the well keeps clear of the hill on card c (null: no hill, all).
const clearOfHill = (cards, c, up) => (c ? cards.filter((k) => k.el !== c.el && !meet(k, WELL_H_PX, c, up)) : cards);
// The hill's card: with no blank spot of its size (it is wide), one of those
// where it covers the least of the card above, not any of them; one clear of
// a well that stands already, if there is one.
function hillCard(run, W) {
  const all = DECOR.forDecor(run.owner), kept = W.hillEl && all.find((c) => c.el === W.hillEl);
  if (kept) return kept;
  const own = ownCard(run), spot = { w: BERG_W, up: BERG_H };
  const calm = (w) => {
    const ok = all.filter((k) => k.width >= w && k.el !== own && k.top >= 0 && k.top < innerHeight * 0.75), high = ok.filter((k) => k.room == null || k.room >= BERG_H + 2), list = high.length ? high : ok;
    const cost = list.map((k) => blankCost(k, spot)), least = Math.min(...cost);
    return list.filter((k, i) => cost[i] <= least * 1.2);
  };
  const well = wellOf(W) && all.find((c) => c.el === W.wellEl);
  const apart = (list) => { const l = well ? list.filter((k) => k.el !== well.el && !meet(well, WELL_H_PX, k, hillUp())) : []; return l.length ? l : list; };
  const pick = (w) => pickCard(apart(calm(w)), w, { room: BERG_H + 2, own, spot }), c = pick(BERG_W + 100) || pick(BERG_W) || pick(HILL_MIN);
  if (c) W.hillEl = c.el;
  return c;
}
// Data of a decoration to new values: the layers that change (LAYERS) fade
// out, the box is redrawn, and they fade in as they are now; the rest of it
// stays as it is. → Promise
const LAYERS = { glow: ".ember-g", snow: ".jt-snow", pileSnow: ".jt-psnow", deck: ".jt-deck", fresh: ".jt-fresh" };
async function refit(run, d, data, ms = 800) {
  const keys = Object.keys(data).filter((k) => d.data[k] !== data[k]), sel = keys.map((k) => LAYERS[k]).filter(Boolean).join();
  const parts = () => { const b = sel && DECOR.state === "shown" && firstBox(d); return b ? [...b.el.querySelectorAll(sel)] : []; };
  const op = (el) => +getComputedStyle(el).opacity;
  if (!keys.length) return true;
  const old = parts();
  if (old.length) await Promise.all(old.map((el) => run.fx(el, [{ opacity: op(el) }, { opacity: 0 }], { duration: ms, fill: "forwards" }).finished)).catch(() => {});
  if (run.dead || d.dead) return false;
  Object.assign(d.data, data);
  DECOR.redraw(d);
  for (const el of parts()) run.fx(el, [{ opacity: 0 }, { opacity: op(el) }], { duration: ms, easing: "ease-in-out" });
  return run.sleep(ms);
}
// The hill under the fire, with its snow, and the pile's snow over it until
// it is brushed off.
function drawHill(box) {
  const S = sprites(), b = box.data, y = box.h - S.berg.h, fire = box.el.querySelector(".ember-w");
  fire.insertAdjacentHTML("beforebegin", frameHtml(S.berg, 0, 0, y, { cls: "jt-hill" }) + (b.snow ? frameHtml(S.bergSnow, 0, 2, y + 2, { cls: "jt-snow" }) : ""));
  if (b.pileSnow && b.f < 2) fire.insertAdjacentHTML("beforeend", frameHtml(S.feuerSnow, b.f, 2, 2, { cls: "jt-psnow" }));
}
const hillOf = (W) => propLive(W.hill, true);
const stateIn = (ctx, s) => (ctx.family === "fog" && STATES[`${s}Nebel`] ? `${s}Nebel` : s);
const setFire = (X, s, ms) => { const d = hillOf(X.W); return d ? emberSet(X.run, d, stateIn(X.ctx, s), ms) : true; };
// What is in the way goes first: by day the small hours' and dawn's hill,
// else a well that would touch the hill. → Promise
async function makeRoom(X) {
  const { run, p, W } = X, hill = hillOf(W), well = wellOf(W);
  if (p.hill == null) return hill && DECOR.retire(hill);
  const c = hillCard(run, W), k = well && DECOR.forDecor(run.owner).filter((q) => q.el === W.wellEl);
  if (!k || !k.length || clearOfHill(k, c, hillUp()).length) return;
  W.well = null;
  return DECOR.retire(well);
}
function layHill(X) {
  const { run, ctx, p, W, S } = X, snow = ctx.family === "snow", d = hillOf(W);
  if (p.hill == null) return;
  if (evening(ctx)) diaryMark(X.D, "fire", fireOf(p.hill));
  if (d) return refit(run, d, { glow: p.glow, ...(d.data.snow !== snow ? { snow, pileSnow: snow } : {}) }).then((ok) => ok && emberSet(run, d, stateIn(ctx, p.hill), 2500));
  const card = hillCard(run, W);
  if (!card) return;
  W.hill = emberFire(run, card, {
    id: "johannisfeuer", sprite: S.feuer, frames: STATES, lit: FIRE, state: stateIn(ctx, p.hill), glow: p.glow, glowMax: GLOW_MAX,
    glowAt: [S.feuer.w / 2, FIRE_FOOT], smokeAt: [S.feuer.w / 2, 8], w: BERG_W, h: BERG_H, step: 700, grow: fadeIn, leave: fadeOut,
    data: { snow, pileSnow: snow }, drawn: drawHill,
  });
  // in wind the smoke of the flames is a plume, blown far to the right
  const fire = W.hill, plume = () => {
    if (fire.dead || fire.leaving || run.dead) return;
    if (windOf(run.ctx()) === 2 && fire.data.f >= STATES.hoch[0] && fire.data.f < STATES.glut) for (const [x, y] of [[0, 8], [9, 4], [20, 1]]) emberSmoke(run, fire, { n: 2, spread: 10, at: [S.feuer.w / 2 + 2 * x, 2 * y], dx: 40, dy: -12, ms: 1900 });
    run.later(500, plume);
  };
  plume();
}
function drawWell(run, box) {
  const S = sprites(), b = box.data, y = box.h - S.brunnen.h;
  let h = frameHtml(S.brunnen, 0, 0, y, { cls: "jt-well" });
  if (b.snow) h += frameHtml(S.brunnenSnow, 0, 2, y + 2, { cls: "jt-snow" });
  if (b.deck) h += `<div class="jt-deck" style="position:absolute;inset:0">${frameHtml(S.schmuck, 0, 2, y + 2)}${RIBBONS.map(([bx, by], i) => frameHtml(S.band, i, 2 * bx, y + 2 * by, { cls: "jt-band" })).join("")}</div>`;
  if (b.fresh) h += `<div class="jt-fresh" style="position:absolute;inset:0">${[2, box.w - S.blumen.w - 2].map((x) => frameHtml(S.blumen, 0, x, box.h - S.blumen.h)).join("")}</div>`;
  box.el.innerHTML = h;
  const wind = windOf(box.ctx || run.ctx());
  box.el.querySelectorAll(".jt-band").forEach((el, i) => sway(el, wind, { origin: "50% 0%", k: 1 + (i % 2) * 0.4 }));
}
const wellOf = (W) => propLive(W.well);
function layWell(X) {
  const { run, ctx, p, W } = X, data = { snow: ctx.family === "snow", wind: windOf(ctx), ...(p.dressed ? { deck: true } : {}), ...(X.D.st.fresh ? { fresh: true } : {}) };
  const d = wellOf(W);
  if (d) refit(run, d, data);
  else {
    const all = DECOR.forDecor(run.owner), own = ownCard(run), spot = { w: WELL_W_PX, up: WELL_H_PX };
    const free = clearOfHill(all, hillOf(W) && all.find((c) => c.el === W.hillEl), hillUp());
    const c = pickCard(free, WELL_W_PX + 150, { room: WELL_H_PX + 2, own, spot }) || pickCard(free, WELL_MIN, { own, spot });
    if (!c) return;
    W.wellEl = c.el;
    W.well = run.decorate({
      id: "brunnen", zone: "centre-top", at: 0.5, w: WELL_W_PX, h: WELL_H_PX, inset: 8, sink: 3, data,
      pick: onCardEl(c.el), draw: (box) => drawWell(run, box), grow: fadeIn, leave: fadeOut,
    });
  }
  if (p.dressed) diaryMark(X.D, "dressed");
}

// ---- the people
const CAST = { mann: { name: "man" }, frau: { name: "woman" }, kind: { name: "child" }, bauer: { name: "farmer" }, alte: { name: "elder" }, paar: { name: "couple" } };
function member(Y, s) {
  const { C, run, look, S, rain } = Y, kid = s.who === "kind", carry = s.carry || [];
  const lk = { ...look, acc: look.acc === "umbrella" ? null : look.acc };
  const a = C.actor(S[rain && s.who !== "paar" ? `${s.who}Hood` : s.who], CAST[s.who].name, { dress: (el) => LOOKS.dress(run, el, lk, {
    strips: s.who === "paar" ? {} : { snow: S[`${s.who}Snow`], shades: S[`${s.who}Shades`] }, mouth: kid ? [4, 9] : [6, 10],
    glow: carry.includes("laterne") || carry.includes("licht") ? 80 : 0,
  }) });
  for (const k of carry) run.wear(a.el, S[k === "licht" ? "laterne" : k], HOLD[k][0], HOLD[k][1], k);
  if (carry.includes("spargel") || carry.includes("scheite")) a.carry = CARRY;
  return { ...s, a, props: carry };
}
const hold = (C, m, f, ms, d = m.a.d) => $(C.hold([[m.a, f, d]], ms));
const toward = (cx, m) => Math.sign(cx - m.a.x) || 1;
const pace = (X) => { const k = X.look.hurry ? LOOKS.HURRY : 1; return { speed: 70 * k, cycle: 480 / k }; };
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm";

// A scene at a decoration: a route to its card, script(Y) on the card's leg
// (Y.cx its middle, Y.L the leg, Y.d the way the route comes). Without the
// decoration or a route to it: quick(X) and the cast strolls past.
async function atDecor(X, d, specs, script, quick) {
  const { run, look } = X, b = d && firstBox(d), r = b && routeToCard(run, b.card.el, X.side, { room: 44 });
  if (!r) { if (quick) await quick(X); return stroll(X, specs); }
  const cx = b.x + b.w / 2;
  return castPass(run, { side: X.side, legs: r.legs, stand: STAND, ...pace(X) }, async (C, legs) => {
    const L = legs[r.k], dir = legDir(L);
    stretchLeg(L, cx - 210, cx + 210);
    stretchLeg(L, cx + 210, cx - 210);
    await script({ ...X, C, legs, k: r.k, L, d: dir, cx, rain: wet(X.ctx), look });
  });
}
function stroll(X, specs) {
  return castPass(X.run, { side: X.side, legs: null }, async (C) => {
    const Y = { ...X, C, rain: wet(X.ctx) };
    const M = specs.slice(0, 3).map((s) => member(Y, s));
    await Promise.all(M.map((m, i) => C.wait(i * 900).then((ok) => ok && C.stroll(m.a, X.side, 9000))));
  });
}
// The members of specs that have a place on this card, at it (dx); the first
// ones choose first.
function castBy(Y, specs, fit) {
  const at = fit(specs.map((s) => s.dx), Y.cx, Y.L.x0, Y.L.x1);
  return specs.map((s, i) => ({ ...s, dx: at[i] })).filter((s) => s.dx != null).map((s) => member(Y, s));
}
const byWell = (Y, specs) => castBy(Y, specs, (w, cx, x0, x1) => fitSpots(w, cx, x0, x1, BY_WELL));
const byFire = (Y, specs, held) => castBy(Y, specs, (w, cx, x0, x1) => fireSpots(w, cx, x0, x1, Y.p.windy, held));
// A member comes to stand dx px from the fire or the well, on the hill when
// `up`: from the route's side on foot and up the slope; a place past the
// middle is dropped onto, so nobody ever crosses the fire. On ice one of
// them slips on the way.
async function arrive(Y, m, dx, up) {
  const { C, L, cx } = Y, x = onLeg(L, cx + dx), y = L.y - (up ? riseAt(x - cx) : 0);
  if (dx * Y.d > 0) await $(C.drop(m.a, { ...L, y }, x, -Math.sign(dx)));
  else {
    const foot = onLeg(L, cx - Y.d * Math.max(104, Math.abs(dx)));
    await $(walkRoute(C, Y.legs, m, Y.k, foot, { slip: () => Y.look.slip && !Y.slipped && (Y.slipped = true) }));
    if (up && riseAt(x - cx) > 0) await $(C.jump(m.a, x, y, 8, STAND, 500));
    else if (Math.abs(x - m.a.x) > 3) await $(C.walk(m.a, L, x));
  }
  C.pose(m.a, STAND, toward(cx, m));
  return true;
}
const arriveAll = (Y, M, up, gap = 700) => $(Promise.all(M.map((m, i) => Y.C.wait(i * gap).then((ok) => ok && safe(() => arrive(Y, m, m.dx, up))))).then((r) => r.every(Boolean)));
// They leave away from the middle, the outermost first, so nobody passes another.
const leaveAll = (Y, M, gap = 350) => Promise.all(M.slice().sort((a, b) => Math.abs(b.a.x - Y.cx) - Math.abs(a.a.x - Y.cx)).map((m, i) => Y.C.wait(i * gap).then((ok) => ok && Y.C.exit(m.a, Math.sign(m.a.x - Y.cx) || -Y.d))));
// How the ring answers the sky and the fire: palms to the fire in the cold;
// in rain or snow a hand held out, palm up, turned away from it; else a nod.
async function skyBeat(Y, M, ms = 1400) {
  const { C, p, run } = Y;
  if (p.look === "nod") { M.forEach((m) => nod(run, m.a)); return $(C.wait(700)); }
  const palm = p.look === "palm";
  return $(C.hold(M.map((m) => [m.a, palm ? PALM : REACH, (palm ? -1 : 1) * toward(Y.cx, m)]), ms));
}
const faceFire = (Y, M, ms) => $(Y.C.hold(M.map((m) => [m.a, STAND, toward(Y.cx, m)]), ms));

// The ring round the fire: who, and where they would like to stand.
const RING = ["frau", "kind", "mann", "alte"];
function ringCast(p, phone, who = RING) {
  const n = phone ? 3 : 4, spots = ringSpots(n, p.back, p.windy);
  return who.slice(0, n).map((w, i) => ({ who: w, dx: spots[i] }));
}
// A man lays a light to the pile, or fresh wood on the embers or the ash,
// alone; he steps back to his place before any flame stands up, and only
// then does it catch. The others come once he is at the pile.
function feuer(X) {
  const from = X.p.hill, fresh = from !== "holz", ring = ringCast(X.p, phoneOf()).slice(0, 3);
  const light = (Z) => { seenNow(Z, "fire"); return setFire(Z, Z.p.end, 4000); };
  const carry = !fresh ? ["laterne"] : from === "rauch" ? ["scheite", "licht"] : ["scheite"], he = { who: "bauer", carry };
  return atDecor(X, hillOf(X.W), [he, ...ring], async (Y) => {
    const { C, run, ctx, cx, p } = Y, side = p.windy ? -1 : -Y.d, d = hillOf(Y.W);
    const [m, ...rest] = byFire(Y, [{ ...he, dx: side * (NEAR + p.back) }, ...ring]);
    if (!m) return light(Y);
    // embers glow wider than the pile stands: he stops further from them
    await arrive(Y, m, side * (fresh ? 48 : 34), true);
    const others = arriveAll(Y, rest, true, 900).catch((e) => e !== STOP && Promise.reject(e));
    if (d && d.data.pileSnow && !fresh) {
      await $(C.hold([[m.a, [REACH, STAND], toward(cx, m)]], 1800, 300));
      await $(refit(run, d, { pileSnow: false }, 400));
    }
    if (fresh) {
      if (d) d.data.pileSnow = false; // fresh wood, nothing to brush off
      await hold(C, m, REACH, 700, toward(cx, m));
      propDrop(m.a, "scheite");
      diaryMark(Y.D, "fire", "pile"); // laid: from now on it only wants a light
      await $(setFire(Y, from === "glut" ? "neu" : "holz", 1200));
    }
    for (let i = 0; i < p.tries; i++) {
      await hold(C, m, REACH, 1200, toward(cx, m));
      if (i < p.tries - 1) { emberSmoke(run, d, { n: 3, up: 40 }); await hold(C, m, STAND, 900); }
    }
    const back = cx + m.dx;
    await $(C.jump(m.a, back, Y.L.y - riseAt(back - cx), 10, STAND, 700));
    C.pose(m.a, STAND, toward(cx, m));
    const burns = light(Y);
    await others;
    await burns;
    Y.p = { ...p, look: skyLook(ctx, { warm: true }) };
    await skyBeat(Y, rest, 1800);
    await faceFire(Y, [m, ...rest], 3500);
    await leaveAll(Y, [m, ...rest]);
  }, light);
}
// The well is hung with flowers and ribbons, or, dressed already, gets fresh
// flowers at its foot.
function kranz(X) {
  const layer = X.p.beat === "auffrischen" ? "fresh" : "deck";
  const specs = [{ who: "frau", carry: ["blumen"], dx: -52 }, { who: "kind", carry: [layer === "deck" ? "baender" : "blumen"], dx: 52 }, !phoneOf() && { who: "alte", dx: -80 }].filter(Boolean);
  const dress = (Z) => { seenNow(Z, "dressed"); seenNow(Z, "hung"); seenNow(Z, "fresh"); const d = wellOf(Z.W); return d ? refit(Z.run, d, { [layer]: true }, 1600) : true; };
  return atDecor(X, wellOf(X.W), specs, async (Y) => {
    const M = byWell(Y, specs), first = M.slice(0, 2);
    await arriveAll(Y, M, false);
    await $(Y.C.hold(first.map((m) => [m.a, [REACH, STAND], toward(Y.cx, m)]), 2400, 600));
    M.forEach((m) => m.props.forEach((k) => propDrop(m.a, k)));
    await dress(Y);
    await faceFire(Y, M, 1600);
    await $(Y.C.hold(first.slice(-1).map((m) => [m.a, UP, toward(Y.cx, m)]), 900));
    nod(Y.run, M[0].a);
    await $(Y.C.wait(600));
    await leaveAll(Y, M);
  }, dress);
}

// ---- the scenes
const SCENES = {
  // the small hours: a man with a lantern looks at the embers from the foot
  still: (X) => {
    const he = { who: "mann", carry: ["laterne"] };
    return atDecor(X, hillOf(X.W), [he], async (Y) => {
      const M = byFire(Y, [{ ...he, dx: -Y.d * 74 }]);
      await arriveAll(Y, M, true);
      await faceFire(Y, M, 2600);
      M.forEach((m) => nod(Y.run, m.a));
      if (Y.p.hill === "glut") emberSmoke(Y.run, hillOf(Y.W), { n: 2, up: 26 }); // none from a covered pile
      await $(Y.C.wait(1600));
      await leaveAll(Y, M);
    });
  },
  // dawn: one woman by the dressed well in the first light
  frueh: (X) => atDecor(X, wellOf(X.W), [{ who: "frau" }], async (Y) => {
    const M = byWell(Y, [{ who: "frau", dx: -Y.d * 52 }]);
    await arriveAll(Y, M, false);
    await faceFire(Y, M, 1800);
    await $(Y.C.hold(M.map((m) => [m.a, REACH, toward(Y.cx, m)]), 1400));
    await faceFire(Y, M, 1000);
    await leaveAll(Y, M);
  }),
  schmuecken: kranz,
  auffrischen: kranz,
  // the last white asparagus is carried past the well: its bearer stops clear
  // of the stone, before it or, where the route has no room before it, dropped
  // in on its far side, for somebody to see; then she goes, and he carries it on
  spargel: (X) => {
    const specs = [{ who: "bauer", carry: ["spargel"] }, { who: "frau" }];
    return atDecor(X, wellOf(X.W), specs, async (Y) => {
      const { C, L, cx, d } = Y, { past, stop } = bearerAt(L, cx, d), least = past ? 104 : 52;
      const b = member(Y, specs[0]), [f] = byWell(Y, [{ who: "frau", dx: d * (past ? 112 : 52) }]).filter((m) => m.dx * d >= least);
      seenNow(Y, "carried");
      const watcher = f && safe(() => arrive(Y, f, f.dx, false));
      await $(past ? C.drop(b.a, L, stop, d) : walkRoute(C, Y.legs, b, Y.k, stop));
      C.pose(b.a, CARRY, d);
      await watcher;
      await $(C.hold([[b.a, CARRY, d], ...(f ? [[f.a, STAND, -d]] : [])], 2600));
      if (f) {
        nod(Y.run, f.a);
        await hold(C, f, REACH, 900, -d);
        await leaveAll(Y, [f]);
      }
      await $(C.walk(b.a, L, onLeg(L, cx + d * 110)));
      await $(C.exit(b.a, d));
    }, (Z) => seenNow(Z, "carried"));
  },
  // people stop to look at the well
  schauen: (X) => {
    const specs = [{ who: "alte", dx: -52 }, { who: "kind", dx: 52 }, !phoneOf() && { who: "mann", dx: -80 }].filter(Boolean);
    return atDecor(X, wellOf(X.W), specs, async (Y) => {
      const M = byWell(Y, specs);
      await arriveAll(Y, M, false);
      await faceFire(Y, M, 1600);
      await $(Y.C.hold(M.slice(0, 2).slice(-1).map((m) => [m.a, REACH, toward(Y.cx, m)]), 1200));
      await faceFire(Y, M, 1400);
      await leaveAll(Y, M);
    });
  },
  anzuenden: feuer,
  nachlegen: feuer,
  // the ring round the burning fire; each watch does its one small thing
  // (p.act, else the next in turn); on the last one before the jump the fire
  // burns down
  wachen: (X) => {
    const act = X.p.act || WATCH[(X.W.n = (X.W.n || 0) + 1) % WATCH.length], ring = ringCast(X.p, phoneOf());
    const late = act === "zulauf" ? [{ who: "bauer", carry: ["laterne"], dx: -(NEAR + X.p.back + STEP) }] : [];
    const slump = (Z) => { seenNow(Z, "fire"); return setFire(Z, "glut", 3500); };
    const begin = (Z) => seenNow(Z, Z.p.act);
    return atDecor(X, hillOf(X.W), [...ring, ...late], async (Y) => {
      const { C, cx } = Y, M = byFire(Y, [...ring, ...late]), first = M.filter((m) => m.who !== "bauer"), more = M.filter((m) => m.who === "bauer");
      await arriveAll(Y, first, true);
      begin(Y);
      await faceFire(Y, first, 2000);
      if (act === "zulauf") { await arriveAll(Y, more, true); first.forEach((m) => nod(Y.run, m.a)); }
      if (act === "winken") await $(C.hold(first.map((m) => [m.a, m.who === "kind" ? [UP, STAND] : STAND, toward(cx, m)]), 2400, 400));
      // two neighbours turn to one another
      if (act === "reden") {
        const [a, b] = first.slice().sort((m, n) => m.dx - n.dx);
        if (b) { await $(C.hold([[a.a, STAND, 1], [b.a, STAND, -1]], 900)); nod(Y.run, a.a); await $(C.wait(600)); nod(Y.run, b.a); await $(C.wait(900)); }
      }
      await faceFire(Y, M, 1500);
      await skyBeat(Y, first.slice(0, 2), 1800);
      await faceFire(Y, M, 5000);
      if (Y.p.slump) { const s = slump(Y); await faceFire(Y, M, 3500); await s; }
      await leaveAll(Y, M);
    }, async (Z) => { begin(Z); if (Z.p.slump) await slump(Z); });
  },
  // in the evening, the fire burned down: a couple jumps hand in hand over the embers.
  // They come first; the places where they set off and land stay free.
  sprung: (X) => {
    const ring = ringCast({ ...X.p, back: 112 - NEAR }, phoneOf(), ["kind", "alte", "bauer"]).slice(0, phoneOf() ? 2 : 3);
    const spring = (Z) => seenNow(Z, "sprung");
    return atDecor(X, hillOf(X.W), [{ who: "paar" }, ...ring], async (Y) => {
      const { C, L, cx, run } = Y, d = Y.p.windy ? 1 : Y.d, from = onLeg(L, cx - d * JUMP_AT), to = onLeg(L, cx + d * JUMP_AT);
      if (Math.min(Math.abs(from - cx), Math.abs(to - cx)) < 54) return spring(Y);
      const pair = member(Y, { who: "paar" }), rest = byFire(Y, ring, HELD), M = [pair, ...rest];
      const others = C.wait(900).then((ok) => ok && safe(() => arriveAll(Y, rest, true, 500)));
      await arrive(Y, pair, from - cx, true);
      await $(others);
      await $(C.hold([[pair.a, STAND, d], ...rest.map((m) => [m.a, STAND, toward(cx, m)])], 1400));
      spring(Y);
      await $(C.jump(pair.a, to, L.y - riseAt(to - cx), 36, 4, 1000));
      C.pose(pair.a, STAND, d);
      run.fx(pair.a.el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.12,.86)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 260 });
      await $(C.hold([[pair.a, UP, d], ...rest.map((m) => [m.a, UP, toward(cx, m)])], 1300));
      await $(C.hold([[pair.a, STAND, -d], ...rest.map((m) => [m.a, STAND, toward(cx, m)])], 1200));
      await leaveAll(Y, M);
    }, spring);
  },
  // a storm put the burning fire out: people look at the ash and go
  asche: (X) => {
    const ring = ringCast(X.p, phoneOf()).slice(0, 2);
    return atDecor(X, hillOf(X.W), ring, async (Y) => {
      const M = byFire(Y, ring);
      await arriveAll(Y, M, true, 500);
      await faceFire(Y, M, 1600);
      await skyBeat(Y, M, 1400);
      await faceFire(Y, M, 900);
      await leaveAll(Y, M);
    });
  },
  // a storm: the pile is covered and stays unlit
  zugedeckt: (X) => {
    const specs = [{ who: "bauer", carry: ["laterne"], dx: -58 }, { who: "frau", dx: -85 }];
    return atDecor(X, hillOf(X.W), specs, async (Y) => {
      const M = byFire(Y, specs);
      await arriveAll(Y, M, true, 500);
      await $(Y.C.hold(M.slice(0, 1).map((m) => [m.a, REACH, toward(Y.cx, m)]), 1100));
      await faceFire(Y, M, 900);
      await leaveAll(Y, M);
    });
  },
};
// The couple sets off and lands this far from the middle; nobody stands
// within 47 px of either place (half the couple, half a person, a gap).
const JUMP_AT = 62, HELD = [[-JUMP_AT, 47], [JUMP_AT, 47]];

// ---- one sequence
async function play(run, ctx) {
  const W = run.jt || (run.jt = { side: -1 });
  W.side = -W.side;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "jtDate"), p = plan(ctx, D.st);
  const X = { run, ctx, p, D, W, S: sprites(), side: W.side, look: LOOKS.of(ctx) };
  await makeRoom(X);
  if (run.dead) return;
  layHill(X);
  layWell(X);
  await SCENES[p.beat](X);
  await run.sleep(200);
}

defineSeason({
  id: "johannistag-de",
  name: "Johannistag",
  aka: ["Johannisfeuer", "Johanni", "Johannisnacht"],
  since: "0.3.4",
  cultures: ["germany"],
  date: DATE.fixed(6, 24),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "a villager", select: '[data-sf-actor="woman"]' },
    decor: { name: "the fire on the hill", id: "johannisfeuer", min: 1 },
  },
  internals: {
    ART, JT_PAL, sprites, PEOPLE, people, FIRE, STATES, HILL, HILL_SNOW, FIRE_SNOW, WELL, WELL_SNOW, DECK, RIBBON, FLAMES, PILE, plan, marksOf, fireOf, WATCH, BURNING,
    ringSpots, fitSpots, fireSpots, ringCast, riseAt, hillH, glowOf, STAND, REACH, UP, CARRY, PALM, NEAR, HILL_MIN, JUMP_AT, HELD, GLOW_MAX, clearOfHill, bearerAt,
  },
});
} // end of the show's own code
}

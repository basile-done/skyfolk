// tucanijada-rs: Tucanijada, the egg-tapping championship of Mokrin in Banat, Orthodox Easter Sunday and the day before (Saturday: a player taps dyed eggs on his teeth and keeps the one that rings high, while the family hen looks on; Sunday: players arrive with one egg each, two tap their eggs end to end while the judge bends close, one cracks, a child wins the children's class; at dusk the champion lifts a small cup and the winning egg is cut in two for champion and judge; at night the shells are in a bowl and the hen asleep)
//
// One yard on one card (a decoration, "table"): the contest table, the two
// players, the judge behind it, the hen. In the morning the players walk in
// over the cards with their eggs. Only what the research records (the show's
// research notes): players choose an egg by tapping it on their teeth and
// listening for a high note; some families keep hens for it; two players tap
// dyed hen's eggs end to end while judges watch; knock-out rounds, a class for
// children; the winner gets a cup; the winning egg is cut in two and eaten by
// the champion and the judge. The show's own: the people as drawn, the hen's
// nest and fresh egg, the padded box, the bowl of shells, the lamp, the porch
// and everything the weather does. No church, no greeting, no named person, no
// egg pattern, no drink, no text.
//
// The story, by part and phase (plan() decides):
//   the day before: small hours "roost" (the hen asleep by the basket), dawn to
//     dusk "choose", evening "chosen" (the one egg in its box by the lamp);
//   the day: small hours "roost" (the hen asleep by the boxed egg), dawn "hen"
//     (a fresh egg), morning "arrive", afternoon "contest", dusk "cup",
//     evening "shells".
// Weather: rain and storm put a porch over the yard and a hat over a walker's
// egg; wind (windOf 2 and up) has the judge hold his hat and lean closer, the
// cloth flap and the hen ruffle; in the cold the players warm their eggs; in
// sun the hen dust-bathes; snow on hats; sweat in the heat; breath in a frost;
// the lantern at dusk, at night and in fog.

// ---- art
const TC_PAL = {
  ...PAL,
  j: "#8a9098", i: "#3b3f4a", q: "#7a2e3a", t: "#4a5266", z: "#d9b35a", c: "#c9b08a", h: "#b9773a", m: "#a4432f", x: "#e8c9a0", p: "#c4383a",
};
// The dyes: mixed plain colours, no pattern.
const TC_DYE = ["#c0302b", "#2f8a55", "#2f62b0", "#e0a21c", "#7d4292", "#d0692a"];

// A grown player in profile, 13 × 19, facing right: C cap or scarf, H hair,
// M moustache or chin, V waistcoat or dress, J sleeve, T trousers or skirt.
const TOP = [
  "...CCCCC.....", "..CCCCCCC....", "..CCCCCCCCC..", "..HHssssss...", "..HHsssksss..", "..HHssssss...", "...HssMMMM...", "....ssss.....",
  "..VVVVVV.....", "..VVVVVVV....", "..VVVVVVV....", "..VVVVVVV....", "..VVVVVVV....", "...TTTTT.....",
];
const arm = (rows) => {
  const out = TOP.slice();
  for (const [y, x, s] of rows) out[y] = out[y].slice(0, x) + s + out[y].slice(x + s.length);
  return out;
};
const ARM_DOWN = arm([[8, 5, "J"], [9, 5, "J"], [10, 5, "J"], [11, 5, "J"], [12, 5, "s"]]);
const ARM_HOLD = arm([[9, 5, "J"], [10, 5, "JJJJJss"]]);
const ARM_WARM = arm([[7, 9, "ss"], [8, 8, "JJs"], [9, 6, "JJJ"], [10, 5, "JJ"]]);
const ARM_SHRUG = arm([[7, 0, "s"], [7, 12, "s"], [8, 0, "J"], [8, 11, "J"], [9, 0, "JJ"], [9, 7, "JJJJ"], [9, 5, "JJ"]]);
const ARM_UP = arm([[0, 11, "ss"], [1, 11, "ss"], [2, 11, "J"], [3, 11, "J"], [4, 11, "J"], [5, 11, "J"], [6, 11, "J"], [7, 11, "J"], [8, 10, "JJ"], [9, 6, "JJJJJ"]]);
const ARM_MOUTH = arm([[6, 8, "nnss"], [7, 9, "JJ"], [8, 8, "JJ"], [9, 6, "JJ"], [10, 5, "JJ"]]);
const LEGS = [
  ["...TT..TT....", "..TT....TT...", "..TT....TT...", "..TT....TT...", ".kkk....kkk.."],
  ["....TTTT.....", "....TTT......", "....TT.......", "....TT.......", "....kkk......"],
  ["...TT.TT.....", "...TT..TT....", "..TT....TT...", "..TT....TT...", "..kk....kkk.."],
  ["....TTTT.....", ".....TT......", ".....TT......", ".....TT......", ".....kkk....."],
  ["..TT...TT....", ".TT.....TT...", ".kk.....kk...", ".............", "............."],
  [".TT......TT..", "TT........TT.", "kk........kk.", ".............", "............."],
  ["...TT.TT.....", "...TT.TT.....", "...TT.TT.....", "...TT.TT.....", "..kkk.kkk...."],
];
const SEAT = ["...TTTTTTTT..", "........TTT..", "........TT...", "........kkkk."];
const sitting = (top) => [".............", ...top, ...SEAT];
// Frames: walk 0–3, jump 4, slip 5, stand 6, hold 7, warm 8, shrug 9, up 10,
// mouth 11, sitting: hold 12, mouth 13, rest 14.
const ADULT = [
  ...[0, 1, 2, 3, 4].map((i) => [...ARM_HOLD, ...LEGS[i]]), [...ARM_SHRUG, ...LEGS[5]],
  ...[ARM_DOWN, ARM_HOLD, ARM_WARM, ARM_SHRUG, ARM_UP, ARM_MOUTH].map((top) => [...top, ...LEGS[6]]),
  sitting(ARM_HOLD), sitting(ARM_MOUTH), sitting(ARM_DOWN),
];
const WALK = 0, STAND = 6, HOLD = 7, WARM = 8, SHRUG = 9, UP = 10, MOUTH = 11, SIT_HOLD = 12, SIT_MOUTH = 13, SIT = 14;

// A child, 12 × 15, facing right, the same frames up to mouth.
const KTOP = [
  "...HHHH.....", "..HHHHHH....", "..HHssss....", "..HHssks....", "..HHsssss...", "...ssss.....",
  "...VVVV.....", "..VVVVV.....", "..VVVVV.....", "..VVVVV.....", "...TTTT.....",
];
const karm = (rows) => {
  const out = KTOP.slice();
  for (const [y, x, s] of rows) out[y] = out[y].slice(0, x) + s + out[y].slice(x + s.length);
  return out;
};
const K_DOWN = karm([[6, 4, "J"], [7, 4, "J"], [8, 4, "J"], [9, 4, "s"]]);
const K_HOLD = karm([[6, 4, "J"], [7, 4, "JJJJss"]]);
const K_WARM = karm([[5, 8, "ss"], [6, 6, "JJs"], [7, 4, "JJ"]]);
const K_SHRUG = karm([[5, 0, "s"], [5, 11, "s"], [6, 0, "J"], [6, 10, "J"], [7, 0, "JJ"], [7, 7, "JJJ"]]);
const K_UP = karm([[0, 10, "ss"], [1, 10, "ss"], [2, 10, "J"], [3, 10, "J"], [4, 10, "J"], [5, 10, "J"], [6, 7, "JJJJ"]]);
const K_MOUTH = karm([[4, 8, "ss"], [5, 8, "J"], [6, 7, "J"], [7, 4, "JJJ"]]);
const KLEGS = [
  ["..TT..TT....", ".TT....TT...", ".TT....TT...", "kkk....kkk.."], ["...TTT......", "...TT.......", "...TT.......", "...kkk......"],
  ["..TT..TT....", "..TT...TT...", "..TT...TT...", "..kk...kkk.."], ["....TTT.....", "....TT......", "....TT......", "....kkk....."],
  [".TT...TT....", ".kk...kk....", "............", "............"], ["TT......TT..", "kk......kk..", "............", "............"],
  ["...TT.TT....", "...TT.TT....", "...TT.TT....", "..kkk.kkk..."],
];
const KID = [
  ...[0, 1, 2, 3, 4].map((i) => [...K_HOLD, ...KLEGS[i]]), [...K_SHRUG, ...KLEGS[5]],
  ...[K_DOWN, K_HOLD, K_WARM, K_SHRUG, K_UP, K_MOUTH].map((top) => [...top, ...KLEGS[6]]),
];
// The players: nobody in particular.
const WHO = {
  man: [ADULT, { C: "a", H: "k", M: "a", V: "u", J: "w", T: "i" }],
  woman: [ADULT, { C: "p", H: "a", M: "s", V: "q", J: "c", T: "q" }],
  uncle: [ADULT, { C: "t", H: "j", M: "j", V: "e", J: "w", T: "a" }],
  girl: [KID, { H: "a", V: "p", J: "w", T: "q" }],
  boy: [KID, { H: "b", V: "e", J: "w", T: "i" }],
};
const dressed = (who) => tint(WHO[who][0], WHO[who][1]);
const isKid = (who) => who === "girl" || who === "boy";

// The judge, facing us, 16 × 22 (the table hides the lower part): a dark
// brimmed hat, a big moustache, white sleeves, a dark waistcoat.
const J_HEAD = [
  ".....kkkkkk.....", ".....kkkkkk.....", ".....rrrrrr.....", "...kkkkkkkkkk...", "....ssssssss....", "....saassaas....",
  "....snkssnks....", "....sssbbsss....", "....aaaaaaaa....", "....aasssaaa....", "......ssss......",
];
const J_BODY = [
  "...wwwiwwiwww...", "..wwwiiwwiiwww..", "..wwwiiiiiiwww..", "..ww.iiiiii.ww..", "..ww.iiiiii.ww..", "..ss.iiiiii.ss..",
  ".....iiiiii.....", ".....tttttt.....", ".....tt..tt.....", ".....tt..tt.....", "....kkk..kkk....",
];
const J_UP = [...J_HEAD, ...J_BODY];
// Bent: the head comes down and forward between raised shoulders.
const J_BENT = [
  "................", "................", ...J_HEAD.slice(0, 8), "..wwaaaaaaaaww..", ".wwwaasssaaawww.", ".wwwiissssiiwww.",
  ".wwwiiiiiiiiwww.", ".ss..iiiiii..ss.", ...J_BODY.slice(5, 11), "................",
].slice(0, 22);
// Its face on the last rows drawn: the same eyes, looking down.
const J_WIND = fr(J_BENT, {
  3: ".....kkkkkk.ss..", 4: ".....rrrrrr.ss..", 5: "...kkkkkkkkkkw..", 6: "....ssssssss.ww.", 7: "....saassaas..w.",
  8: "....snkssnks..w.", 9: "....sssbbsss.ww.",
});
const J_HAPPY = fr(J_UP, { 6: "....skksskks....", 9: "....aannnnaa...." });
const J_CUT = fr(J_UP, { 13: "..wwwiiiiiiwwww.", 14: "..ww.iiiiii..wws", 15: ".....iiiiii.....", 16: "..ss.iiiiii....." });
const J_EAT = fr(J_UP, { 9: "....aasssaass...", 10: "......ssss..ww..", 11: "...wwwiwwiwwww.." });
const JUDGE = [J_UP, J_BENT, J_WIND, J_HAPPY, J_CUT, J_EAT];
const J_STAND = 0, J_LOOK = 1, J_GALE = 2, J_SMILE = 3, J_KNIFE = 4, J_TASTE = 5;

// The family's brown hen, 13 × 11, facing left: stand, peck, asleep, dust
// bath, ruffled.
const HEN_BASE = [
  "..r.r........", "..rrr........", ".lllll.......", "ylklll....bb.", "yllll...bbbb.", ".rllllllllbb.",
  "..lllbbblll..", "..llllbblll..", "...lllllll...", "....y..y.....", "...yy.yy.....",
];
const HEN = [
  HEN_BASE,
  [".............", ".............", ".........bb..", "........bbbb.", "..lllllllbbb.", ".r.lllbbblll.", "rrlllllbblll.", "lklllllllll..", "yllr.lllll...", "yy..y..y.....", "...yy.yy....."],
  [".............", ".............", ".............", "....rr.......", "...llll...bb.", "..lkklllllbbb", ".yllllbbbllbb", ".llllllbbbll.", "..llllllllll.", "...llllllll..", "............."],
  [".............", ".............", "..r.r........", "..rrr.....bb.", ".lllll.bbbbb.", "ylklllbbbbbb.", "yllllbblllll.", ".rllllllllll.", "llllllllllll.", ".ll.llll.ll..", "............."],
  fr(HEN_BASE, { 1: "..rrr.....b.b", 2: ".lllll...b.b.", 5: ".rllllllllbbb", 6: ".lllbbblllll.", 8: "..llllllll.l." }),
];
const H_STAND = 0, H_PECK = 1, H_SLEEP = 2, H_BATH = 3, H_RUFFLE = 4;

// An egg in each dye (E the shell): lying, pointed end right; cracked;
// standing in its padded box; standing on its own.
const EGG_LIE = [".EEEE...", "EnEEEEE.", "EEEEEEEE", "EEEEEEE.", ".EEEE..."];
const EGG_BROKE = [".EEEk...", "EnEEkkE.", "EEEkkEEk", "EEEEkEE.", ".EEkk..."];
const EGG_STAND = [".EEE.", "EnEEE", "EnEEE", "EEEEE", "EEEEE", ".EEE."];
const lower = (rows, n) => [...blank(rows[0].length, n), ...rows];
const EGG_BOXED = ["...EEE...", "..EnEEE..", "..EnEEE..", "..EEEEE..", "lppEEEppl", "lpppppppl", "lbbbbbbbl"];
const flat = (rows) => [...rows.map((r) => r.padEnd(9, ".")), ...blank(9, 7 - rows.length)];
const EGG_FRAMES = [flat(EGG_LIE), flat(EGG_BROKE), EGG_BOXED, flat(lower(EGG_STAND, 1))];
const E_LIE = 0, E_BROKE = 1, E_BOXED = 2, E_STAND = 3;
const FRESH = [[".xxx.", "xnxxx", "xnxxx", "xxxxx", "xxxxx", ".xxx."]];

// The things.
const TABLE = [
  "wwwwwwwwwwwwwwwwwwwwwwwwwwwwww", "wwwwwwwwwwwwwwwwwwwwwwwwwwwwww", "pwpwpwpwpwpwpwpwpwpwpwpwpwpwpw",
  "..aa......................aa..", "..aa......................aa..", "..aa......................aa..",
];
const TABLE_WIND = fr(TABLE, { 2: "wpwpwpwpwpwpwpwpwpwpwpwpwpwpwp", 3: "pwaa......................aawp" });
const STOOL = ["lllllllll", "bbbbbbbbb", ".a.....a.", ".a.....a.", ".a.....a."];
const NEST = ["..z.z..z.z...", ".zzczzzczzcz.", "zczzhzzczzhzz", ".hzzczzhzzzh."];
const CUP = [["zyyyyyyyz", "y.yynyy.y", "y.yynyy.y", ".yyynyyy.", "..yyyyy..", "...yyy...", "....y....", "...yyy...", "..hhhhh.."]];
const PLATE = [["nnnnnnnnnnnnnn", ".gggggggggggg."]];
const KNIFE = [[".jjjjjaaa", ".ggggg..."]];
const HALF = [[".nnnn.", "nnyynn", "EnnnnE", "EEEEEE", ".EEEE."]];
const BOWL = [["....p..n.u....", "..n.upnzeqn...", ".pnenyynupnen.", "cccccccccccccc", ".cwccccccccc..", "..cccccccccc..", "....cccccc...."]];
const LANTERN = [["..k..", ".kkk.", "kyyyk", "kynyk", "kyyyk", "kyyyk", ".kkk."]];
const NOTE_LOW = [["..k.", "..k.", "..k.", "kkk.", "kk.."]];
const NOTE_HIGH = [["..uu.uu", "..u..u.", "..u..u.", "uuuuuuu", "uu.uu.."]];
const CAP = [["...aaaa...", ".aaaaaaaa.", "aaaaaaaaaa"]];
const ZED = [["gggg", "...g", "..g.", ".g..", "gggg"]];
// The porch: a tiled roof on two posts.
const PORCH = (() => {
  const g = grid(74, 36);
  for (let x = 0; x < 74; x++) {
    px(g, x, 0, "a");
    for (let y = 1; y < 5; y++) px(g, x, y, (x + (y > 2 ? 2 : 0)) % 4 === 0 ? "d" : "m");
    px(g, x, 5, x % 4 < 2 ? "d" : ".");
  }
  for (const x of [1, 72]) for (let y = 5; y < 36; y++) px(g, x, y, "a");
  return [out(g)];
})();
const snowy = (frames) => ({ frames: snowTop(frames, { rel: true }), ring: false, pal: TC_PAL });
const eggPals = TC_DYE.map((E) => ({ ...TC_PAL, E }));
const ART = {
  ...Object.fromEntries(Object.keys(WHO).flatMap((w) => [[w, { frames: dressed(w), pal: TC_PAL }], [`${w}Snow`, snowy(dressed(w))]])),
  judge: { frames: JUDGE, pal: TC_PAL }, judgeSnow: snowy(JUDGE),
  hen: { frames: HEN, pal: TC_PAL }, henSnow: snowy(HEN),
  ...Object.fromEntries(eggPals.flatMap((pal, i) => [[`egg${i}`, { frames: EGG_FRAMES, pal }], [`half${i}`, { frames: HALF, pal }]])),
  fresh: { frames: FRESH, pal: TC_PAL },
  table: { frames: [TABLE, TABLE_WIND], pal: TC_PAL },
  stool: { frames: [STOOL], pal: TC_PAL }, nest: { frames: [NEST], pal: TC_PAL }, cup: { frames: CUP, pal: TC_PAL },
  plate: { frames: PLATE, pal: TC_PAL }, knife: { frames: KNIFE, pal: TC_PAL }, bowl: { frames: BOWL, pal: TC_PAL },
  lantern: { frames: LANTERN, pal: TC_PAL }, low: { frames: NOTE_LOW, pal: TC_PAL }, high: { frames: NOTE_HIGH, pal: TC_PAL },
  cap: { frames: CAP, pal: TC_PAL }, zed: { frames: ZED, pal: TC_PAL },
  porch: { frames: PORCH, ring: false, pal: TC_PAL },
};
const sprites = lazyArt(ART);

// ---- the plan (pure)
// → { scene, porch, gale, cold, dust, lamp, snow }
function plan(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", small = smallHours(ctx), ph = ctx.phase;
  let scene;
  if (small) scene = "roost";
  else if (ctx.part === "lead") scene = ph === "night" ? "chosen" : "choose";
  else scene = ph === "dawn" ? "hen" : ph === "morning" ? "arrive" : ph === "afternoon" ? "contest" : ph === "dusk" ? "cup" : "shells";
  return {
    scene, day: ctx.part !== "lead", porch: wet, gale: windOf(ctx) >= 2, cold: ctx.band === "cold" || ctx.band === "freezing",
    dust: !wet && ctx.family !== "snow" && (ctx.family === "clear" || ctx.family === "partly") && (ph === "morning" || ph === "afternoon"),
    lamp: lampsLit(ctx), snow: ctx.family === "snow",
  };
}

// ---- the yard: one decoration, drawn from its state
// The box, and where things stand in it (px; x from the box's left, the
// ground is its bottom). C: where the two eggs meet.
const BOX_W = 148, BOX_H = 76, C = 72;
const TABLE_TOP = 14;
const PL = { adultL: C - 42, adultR: C + 12, kidL: C - 40, kidR: C + 12, judge: C - 18 };
// A player's picture: { who, pose }; an egg: { c (dye), f, x, y (from the ground), flip }.
function figure(S, who, pose, x, H, flip, snow, key) {
  const sp = S[who], y = H - sp.h;
  return frameHtml(sp, pose, x, y, { attrs: `data-k="${key}" data-who="${who}" data-pose="${pose}"`, flip, foot: true })
    + (snow ? frameHtml(S[`${who}Snow`], pose, x, y, { attrs: 'data-look="snow"', flip }) : "");
}
function eggHtml(S, e, H, key) {
  const sp = S[`egg${e.c}`];
  return frameHtml(sp, e.f || E_LIE, e.x, H - e.y - sp.h, { attrs: `data-k="${key}" data-egg="${e.f || E_LIE}"`, flip: e.flip, foot: true });
}
function drawYard(box) {
  const S = sprites(), D = box.data, H = box.h, P = D.P, mouths = [];
  let html = "";
  const at = (sp, x, y, o) => frameHtml(sp, (o && o.f) || 0, x, H - y - sp.h, o);
  if (P.porch) html += at(S.porch, 0, 0, { attrs: 'data-k="porch"' });
  if (P.lamp) html += glowHtml(44, D.lampX + 7, H - 8) + at(S.lantern, D.lampX, 0, { attrs: 'data-k="lantern"' });
  // the judge behind the table
  if (D.judge != null) {
    const sp = S.judge, y = H - sp.h - 6;
    html += frameHtml(sp, D.judge, PL.judge, y, { attrs: `data-k="judge" data-pose="${D.judge}"`, foot: true });
    if (P.snow && !P.porch) html += frameHtml(S.judgeSnow, D.judge, PL.judge, y, { attrs: 'data-look="snow"' });
    mouths.push([box.x + PL.judge + 18, box.y + y + 22]);
  }
  if (D.table != null) html += at(S.table, D.table, 0, { f: P.gale ? 1 : 0, attrs: 'data-k="table"' });
  if (D.cupAt) html += at(S.stool, D.cupAt[0] - 1, 0) + (D.cupUp ? "" : at(S.cup, D.cupAt[0], 12, { attrs: 'data-k="cup"' }));
  if (D.bowl) html += at(S.bowl, C - 16, TABLE_TOP - 2, { attrs: 'data-k="bowl"' });
  if (D.plate) html += at(S.plate, C - 16, TABLE_TOP - 2, { attrs: 'data-k="plate"' });
  if (D.basket != null) {
    const B = basketArt({ ribbon: null, eggs: TC_DYE }).basket;
    html += at(B, D.basketX, TABLE_TOP - 3, { f: D.basket, attrs: 'data-k="basket"' });
  }
  if (D.pbox != null) html += at(S[`egg${D.pbox}`], D.pboxX, TABLE_TOP - 3, { f: E_BOXED, attrs: 'data-k="pbox"' });
  if (D.stool != null) html += at(S.stool, D.stool, 0);
  if (D.nest != null) html += at(S.nest, D.nest, 0, { attrs: 'data-k="nest"' });
  if (D.fresh != null) html += at(S.fresh, D.fresh, 4, { attrs: 'data-k="fresh"' });
  for (const [i, c] of (D.aside || []).entries()) html += at(S[`egg${c}`], 1 + i * 11, 0, { f: E_STAND, attrs: 'data-k="aside"' });
  for (const key of ["left", "right"]) {
    const p = D[key];
    if (!p) continue;
    const flip = key === "right", sp = S[p.who];
    html += figure(S, p.who, p.pose, p.x, H, flip, P.snow && !P.porch, key);
    mouths.push([box.x + p.x + (flip ? sp.w - 20 : 20), box.y + H - sp.h + (isKid(p.who) ? 10 : 14)]);
  }
  if (D.cupUp) html += at(S.cup, D.cupUp[0], D.cupUp[1], { attrs: 'data-k="cup"' });
  if (D.eggL) html += eggHtml(S, D.eggL, H, "eggL");
  if (D.eggR) html += eggHtml(S, D.eggR, H, "eggR");
  if (D.knife) html += at(S.knife, D.knife[0], D.knife[1], { attrs: 'data-k="knife"' });
  for (const [i, h] of (D.halves || []).entries()) html += at(S[`half${h.c}`], h.x, h.y, { attrs: `data-k="half${i}" data-half="1"` });
  if (D.hen) {
    const sp = S.hen, y = H - sp.h - (D.hen.y || 0);
    html += frameHtml(sp, D.hen.f, D.hen.x, y, { attrs: `data-k="hen" data-pose="${D.hen.f}"`, foot: true, flip: D.hen.flip });
    if (P.snow && !P.porch) html += frameHtml(S.henSnow, D.hen.f, D.hen.x, y, { attrs: 'data-look="snow"', flip: D.hen.flip });
  }
  box.el.innerHTML = html;
  box.mouths = mouths;
}
const EMPTY = { judge: null, table: null, cupAt: null, cupUp: null, bowl: false, plate: false, basket: null, pbox: null, basketX: C - 4, stool: null, nest: null, fresh: null, aside: null, left: null, right: null, eggL: null, eggR: null, knife: null, halves: null, hen: null, lampX: 0, pboxX: 0 };
function yardFor(run) {
  if (run.tcYard && !run.tcYard.dead) return run.tcYard;
  const c = pickCard(DECOR.forDecor(run.owner), BOX_W, { room: BOX_H });
  if (!c) return null;
  return (run.tcYard = run.decorate({
    id: "table", zone: "centre-top", at: 0.5, w: BOX_W, h: BOX_H, inset: 6, sink: 2,
    data: { el: c.el, P: plan(run.ctx()), ...EMPTY },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: drawYard,
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  }));
}
const set = (d, o) => { if (d && !d.dead) { Object.assign(d.data, o); DECOR.redraw(d); } };
const part = (d, k) => { const b = firstBox(d); return b ? b.el.querySelector(`[data-k="${k}"]`) : null; };
const hop = (run, d, k, h = 6, delay = 0) => { const el = part(d, k); if (el) run.fx(el, [{ transform: "translateY(0)" }, { transform: `translateY(${-h}px)`, offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, delay, easing: "ease-out" }); };
const nudge = (run, d, k, dx) => { const el = part(d, k); if (el) run.fx(el, [{ transform: "translateX(0)" }, { transform: `translateX(${dx}px)`, offset: 0.5 }, { transform: "translateX(0)" }], { duration: 280, easing: "ease-in-out" }); };
const comeIn = (run, d, k) => { const el = part(d, k); if (el) run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 450 }); };
const chips = (run, d, x, y, colour, n = 5) => { const b = firstBox(d); if (b) puff(run, b.x + x, b.y + b.h - y, { parent: d.g, n, spread: 18, colour }); };
// A little picture floating up from (x, y above the ground).
const float = (run, d, sp, x, y, o) => { const b = firstBox(d); if (b) rise(run, b.el, sp, x, b.h - y, o); };
// Zs over the sleeping hen for ms.
async function snooze(run, d, ms, x, y) {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    float(run, d, sprites().zed, x, y, { dx: -6, up: 20, ms: 2200 });
    if (!(await run.sleep(2400))) return false;
  }
  return true;
}
// Breath in a frost and sweat in the heat from whoever stands in the yard.
async function ambient(run, ctx, d, st) {
  const look = LOOKS.of(ctx);
  if (!look.breath && !look.sweat) return;
  while (st.on && (await run.sleep(800 + Math.random() * 600))) {
    const b = firstBox(d), list = b && b.mouths;
    if (!list || !list.length) continue;
    const [x, y] = list[Math.floor(Math.random() * list.length)];
    if (look.breath) breath(run, x, y, { parent: d.g });
    else sweat(run, x, y - 6, { parent: d.g });
  }
}
// The hen's own life beside the table: a dust bath in the sun, ruffled in the
// wind, else a peck now and then. Runs while st.on.
async function henLife(run, d, st) {
  const P = d.data.P;
  while (st.on && (await run.sleep(900))) {
    const h = d.data.hen;
    if (!h || h.f === H_SLEEP) continue;
    if (P.dust) {
      set(d, { hen: { ...h, f: H_BATH } });
      for (let i = 0; i < 3 && st.on; i++) {
        nudge(run, d, "hen", 3);
        chips(run, d, h.x + 14, 4, "#b89a6a", 5);
        if (!(await run.sleep(500))) return;
      }
      set(d, { hen: { ...d.data.hen, f: H_STAND } });
    } else if (P.gale) {
      set(d, { hen: { ...h, f: h.f === H_RUFFLE ? H_STAND : H_RUFFLE } });
    } else if (Math.random() < 0.6) {
      set(d, { hen: { ...h, f: h.f === H_PECK ? H_STAND : H_PECK } });
    }
  }
}

// ---- the players of the contest
const faces = (run) => (run.tcSide > 0 ? ["man", "woman", "uncle"] : ["woman", "man", "uncle"]);
const dyes = (run) => (run.tcSide > 0 ? [0, 1, 2, 3, 4, 5] : [3, 2, 5, 0, 1, 4]);
// The player on a side, holding an egg out (the hand's height is the egg's).
const player = (who, side, pose = HOLD) => ({ who, pose, x: side ? (isKid(who) ? PL.kidR : PL.adultR) : isKid(who) ? PL.kidL : PL.adultL });
// The egg in a player's outstretched hand; apart: px short of meeting.
const held = (who, side, c, apart = 0, f = E_LIE) => ({ c, f, flip: !!side, x: side ? C - 2 + apart : C - 16 - apart, y: isKid(who) ? 10 : 12 });
// The egg in both hands up by the chin (warming it).
const cupped = (who, side, c) => ({ c, f: E_STAND, x: side ? C + 8 : C - 26, y: isKid(who) ? 14 : 20 });

// One bout: the two eggs brought together, three taps, one cracks. → false once halted.
async function bout(run, ctx, d, a, b, ca, cb, loser) {
  const P = d.data.P, look = P.gale ? J_GALE : J_LOOK;
  set(d, { left: player(a, 0, STAND), right: player(b, 1, STAND), judge: J_STAND, eggL: null, eggR: null });
  comeIn(run, d, "left");
  comeIn(run, d, "right");
  if (!(await run.sleep(600))) return false;
  if (P.cold) {
    set(d, { left: player(a, 0, WARM), right: player(b, 1, WARM), eggL: cupped(a, 0, ca), eggR: cupped(b, 1, cb) });
    if (!(await run.sleep(1300))) return false;
  }
  set(d, { left: player(a, 0), right: player(b, 1), eggL: held(a, 0, ca, 8), eggR: held(b, 1, cb, 8) });
  if (!(await run.sleep(500))) return false;
  set(d, { judge: look, eggL: held(a, 0, ca), eggR: held(b, 1, cb) });
  hop(run, d, "judge", 3);
  if (!(await run.sleep(700))) return false;
  for (let i = 0; i < 3; i++) {
    nudge(run, d, "eggL", -5);
    nudge(run, d, "eggR", 5);
    if (!(await run.sleep(420))) return false;
    chips(run, d, C, 19, "#fff3b0", i === 2 ? 8 : 3);
  }
  const lk = loser ? "eggR" : "eggL", lc = loser ? cb : ca, lw = loser ? b : a;
  set(d, { [lk]: held(lw, loser, lc, 0, E_BROKE) });
  chips(run, d, C + (loser ? 6 : -6), 18, TC_DYE[lc], 6);
  if (!(await run.sleep(800))) return false;
  // the winner hops, the loser shrugs and smiles
  const win = loser ? a : b, ws = loser ? 0 : 1;
  set(d, {
    judge: J_SMILE, [loser ? "right" : "left"]: player(lw, loser, SHRUG), [loser ? "eggR" : "eggL"]: null,
    [ws ? "right" : "left"]: player(win, ws), [ws ? "eggR" : "eggL"]: held(win, ws, ws ? cb : ca, 3),
  });
  float(run, d, sprites().high, ws ? C + 14 : C - 14, 46, { up: 12, ms: 1000 });
  hop(run, d, ws ? "right" : "left", 7);
  hop(run, d, ws ? "eggR" : "eggL", 7);
  return run.sleep(1300);
}

// ---- the scenes
// The hen asleep by the eggs: the basket the day before, the boxed egg on the day.
async function roost(run, ctx, p, d) {
  set(d, { table: C - 62, basket: p.day ? null : BASKET_FULL, basketX: C - 44, pbox: p.day ? dyes(run)[0] : null, pboxX: C - 36, nest: C + 14, hen: { f: H_SLEEP, x: C + 12, y: 4 }, lampX: BOX_W - 16 });
  await snooze(run, d, 12000, C + 18, 30);
}
// The day before: tapping eggs on his teeth, one after another, until one rings high.
async function choose(run, ctx, p, d) {
  const st = { on: true }, c = dyes(run);
  const seat = PL.adultL - 2, who = "man";
  const base = { table: C - 30, stool: seat + 6, basket: BASKET_FULL, pboxX: C + 24, pbox: null, left: { who, pose: SIT, x: seat }, hen: { f: H_STAND, x: BOX_W - 28 }, aside: [], lampX: BOX_W - 14 };
  set(d, base);
  ambient(run, ctx, d, st);
  henLife(run, d, st);
  try {
    if (!(await run.sleep(1200))) return;
    for (let i = 0; i < 4; i++) {
      const good = i === 3, egg = c[i];
      set(d, { left: { who, pose: SIT_HOLD, x: seat }, eggL: { c: egg, x: seat + 22, y: 11 }, basket: BASKET_FULL - i - 1 });
      if (!(await run.sleep(600))) return;
      if (p.cold && !i) {
        set(d, { eggL: { c: egg, f: E_STAND, x: seat + 17, y: 18 } });
        if (!(await run.sleep(1100))) return;
      }
      set(d, { left: { who, pose: SIT_MOUTH, x: seat }, eggL: { c: egg, x: seat + 20, y: 20, flip: true } });
      for (let k = 0; k < 2; k++) {
        nudge(run, d, "eggL", -3);
        float(run, d, sprites()[good ? "high" : "low"], seat + 36 + k * 6, good ? 42 + k * 6 : 36, { up: good ? 22 : 10, ms: 1100, dx: 6 });
        if (!(await run.sleep(420))) return;
      }
      if (!(await run.sleep(500))) return;
      if (good) break;
      set(d, { left: { who, pose: SIT_HOLD, x: seat }, eggL: null, aside: c.slice(0, i + 1) });
      comeIn(run, d, "aside");
      if (!(await run.sleep(400))) return;
    }
    // the one: held up, then into its padded box
    set(d, { left: { who, pose: SIT_HOLD, x: seat }, eggL: { c: c[3], f: E_STAND, x: seat + 24, y: 14 }, hen: { f: H_STAND, x: BOX_W - 28 } });
    hop(run, d, "left", 4);
    hop(run, d, "hen", 6, 200);
    if (!(await run.sleep(1500))) return;
    set(d, { left: { who, pose: SIT, x: seat }, eggL: null, pbox: c[3] });
    comeIn(run, d, "pbox");
    await run.sleep(2000);
  } finally {
    st.on = false;
  }
}
// The evening before: the one egg by the lamp, laid in its box; the hen asleep.
async function chosen(run, ctx, p, d) {
  const st = { on: true }, c = dyes(run)[3], seat = PL.adultL - 2, who = "man";
  set(d, { table: C - 30, stool: seat + 6, left: { who, pose: SIT_HOLD, x: seat }, eggL: { c, f: E_STAND, x: seat + 22, y: 13 }, hen: { f: H_SLEEP, x: BOX_W - 30 }, pboxX: C, lampX: C + 30 });
  ambient(run, ctx, d, st);
  try {
    const z = snooze(run, d, 11000, BOX_W - 22, 26);
    if (!(await run.sleep(3500))) return;
    set(d, { left: { who, pose: SIT, x: seat }, eggL: null, pbox: c });
    comeIn(run, d, "pbox");
    await z;
  } finally {
    st.on = false;
  }
}
// Dawn: the hen gets up from her nest beside one fresh egg.
async function henScene(run, ctx, p, d) {
  const nx = C - 2;
  set(d, { table: C - 66, pbox: dyes(run)[0], pboxX: C - 40, nest: nx, hen: { f: H_SLEEP, x: nx - 2, y: 4 }, lampX: BOX_W - 16 });
  if (!(await run.sleep(2000))) return;
  set(d, { hen: { f: H_STAND, x: nx - 2, y: 5 } });
  hop(run, d, "hen", 5);
  if (!(await run.sleep(900))) return;
  set(d, { hen: { f: H_STAND, x: nx + 34, y: 0 }, fresh: nx + 8 });
  hop(run, d, "hen", 10);
  comeIn(run, d, "fresh");
  if (!(await run.sleep(1400))) return;
  for (let i = 0; i < 2; i++) {
    set(d, { hen: { f: H_PECK, x: nx + 34, y: 0 } });
    if (!(await run.sleep(600))) return;
    set(d, { hen: { f: p.gale ? H_RUFFLE : H_STAND, x: nx + 34, y: 0 } });
    hop(run, d, "hen", 6);
    if (!(await run.sleep(1100))) return;
  }
  await run.sleep(1500);
}
// What stands in the yard on contest day.
const yard = (d, o = {}) => set(d, { ...EMPTY, table: C - 32, cupAt: [16], judge: J_STAND, hen: { f: H_STAND, x: BOX_W - 28 }, lampX: 0, ...o });
// A player walking in over the cards with one egg: in a padded box or in the hand.
async function walkIn(run, ctx, d, who, c, boxed, x) {
  const S = sprites(), look = LOOKS.of(ctx), box = firstBox(d), sp = S[who];
  const dress = (el) => {
    LOOKS.dress(run, el, look, { strips: { snow: S[`${who}Snow`] }, glow: 70, mouth: [8, isKid(who) ? 10 : 14] });
    const kid = isKid(who), ex = kid ? 16 : 18, ey = kid ? 8 : 12;
    wearFrame(el, S[`egg${c}`], ex, ey, "egg", boxed ? E_BOXED : E_STAND);
    // in the rain the egg travels under a hat
    if (look.acc === "umbrella") wearFrame(el, S.cap, ex - 2, ey - 6, "cap");
  };
  const r = box && (await eggVisit(run, { sprite: sp, name: "player", side: run.tcSide, speed: 55 * (look.hurry ? LOOKS.HURRY : 1), frames: { walk: 4, jump: 4, stand: HOLD, slip: 5 }, look, dress }, [{ el: box.card.el, x: box.x + x }], async (t, a, C2) => {
    set(d, { judge: J_SMILE });
    hop(run, d, "judge", 3);
    if (!(await C2.wait(1500))) return false;
    set(d, { judge: J_STAND });
    return true;
  }));
  if (r) return r.done;
  await cardPass(run, { sprite: sp, name: "player", side: run.tcSide, look, speed: 55, dress });
  return true;
}
// Morning: players arrive with one egg each.
async function arrive(run, ctx, p, d) {
  const st = { on: true }, c = dyes(run), f = faces(run);
  yard(d);
  ambient(run, ctx, d, st);
  henLife(run, d, st);
  try {
    if (!(await run.sleep(900)) || !(await run.settle(1500))) return;
    for (const [i, who] of [f[0], isKid(f[0]) ? f[1] : run.tcSide > 0 ? "girl" : "boy"].entries()) {
      if (!(await walkIn(run, ctx, d, who, c[i], !i, run.tcSide > 0 ? 30 : BOX_W - 40))) return;
    }
    await run.sleep(800);
  } finally {
    st.on = false;
  }
}
// Afternoon: the knock-out rounds, then the children's class.
async function contest(run, ctx, p, d) {
  const st = { on: true }, c = dyes(run), f = faces(run);
  yard(d);
  ambient(run, ctx, d, st);
  henLife(run, d, st);
  try {
    // the winner of the first goes on against the next
    if (!(await bout(run, ctx, d, f[0], f[1], c[0], c[1], 1))) return;
    if (!(await bout(run, ctx, d, f[0], f[2], c[0], c[2], 0))) return;
    if (!(await bout(run, ctx, d, "girl", "boy", c[3], c[4], run.tcSide > 0 ? 1 : 0))) return;
    await run.sleep(900);
  } finally {
    st.on = false;
  }
}
// Dusk: the cup, then the winning egg cut in two for champion and judge.
async function cupScene(run, ctx, p, d) {
  const st = { on: true }, c = dyes(run)[0], champ = faces(run)[2], kid = run.tcSide > 0 ? "girl" : "boy", S = sprites();
  const eggC = { c, f: E_LIE, x: C - 9, y: TABLE_TOP - 1 };
  yard(d, { judge: J_SMILE, left: player(champ, 0, UP), right: player(kid, 1), cupUp: [PL.adultL + 15, 42], eggL: eggC, eggR: held(kid, 1, dyes(run)[3], 8) });
  ambient(run, ctx, d, st);
  henLife(run, d, st);
  try {
    for (let i = 0; i < 3; i++) {
      hop(run, d, "cup", 5);
      hop(run, d, "left", 5);
      hop(run, d, "right", 7, 150);
      hop(run, d, "eggR", 7, 150);
      float(run, d, S.high, C - 4, 62, { up: 10, ms: 900 });
      if (!(await run.sleep(900))) return;
    }
    // the cup goes down, the egg onto the plate, the table knife comes down
    set(d, { left: player(champ, 0, STAND), right: player(kid, 1, STAND), cupUp: null, eggR: null, plate: true, eggL: eggC, judge: J_KNIFE, knife: [C - 2, 29] });
    if (!(await run.sleep(1100))) return;
    set(d, { knife: [C - 2, 20] });
    if (!(await run.sleep(500))) return;
    set(d, { eggL: null, knife: [C + 16, 14], halves: [{ c, x: C - 14, y: TABLE_TOP }, { c, x: C + 2, y: TABLE_TOP }] });
    chips(run, d, C, 20, "#f2c443", 5);
    if (!(await run.sleep(1300))) return;
    set(d, { judge: J_STAND, knife: null, left: player(champ, 0, HOLD), halves: [{ c, x: PL.adultL + 22, y: 14 }, { c, x: C - 2, y: 24 }] });
    if (!(await run.sleep(900))) return;
    set(d, { judge: J_TASTE, left: player(champ, 0, MOUTH), halves: [{ c, x: PL.adultL + 20, y: 23 }, { c, x: C + 4, y: 28 }] });
    if (!(await run.sleep(1300))) return;
    set(d, { judge: J_SMILE, left: player(champ, 0, STAND), halves: null, plate: true });
    hop(run, d, "judge", 4);
    hop(run, d, "left", 4, 120);
    if (!(await run.sleep(1500))) return;
    set(d, { left: player(champ, 0, UP), cupUp: [PL.adultL + 15, 42] });
    await run.sleep(2000);
  } finally {
    st.on = false;
  }
}
// Evening: the shells in a bowl, the hen asleep.
async function shells(run, ctx, p, d) {
  yard(d, { judge: null, cupAt: null, bowl: true, hen: { f: H_SLEEP, x: C + 36 }, lampX: C - 58 });
  await snooze(run, d, 13000, C + 44, 26);
}
const SCENES = { roost, choose, chosen, hen: henScene, arrive, contest, cup: cupScene, shells };

// ---- one sequence
async function tucanijada(run, ctx) {
  run.tcSide = -(run.tcSide || -1); // the sides take turns
  if (!(await run.settle(1500))) return;
  const p = plan(ctx), d = yardFor(run);
  if (!d || !firstBox(d)) {
    // no card for the yard: a player walks past with an egg
    const S = sprites(), look = LOOKS.of(ctx), who = faces(run)[0];
    await cardPass(run, {
      sprite: S[who], name: "player", side: run.tcSide, look, speed: 55, frames: { walk: 4, jump: 4, slip: 5 },
      dress: (el) => { LOOKS.dress(run, el, look, { strips: { snow: S[`${who}Snow`] }, glow: 70 }); wearFrame(el, S[`egg${dyes(run)[0]}`], 18, 12, "egg", E_STAND); },
    });
    return;
  }
  set(d, { ...EMPTY, P: p });
  await SCENES[p.scene](run, ctx, p, d);
}

defineSeason({
  id: "tucanijada-rs",
  name: "Tucanijada",
  since: "0.3.4",
  aka: ["Туцанијада"],
  cultures: ["serbia"],
  region: "Banat",
  date: DATE.orthodoxEaster(0),
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: tucanijada,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    decor: { name: "the contest table", id: "table", min: 1 },
  },
  internals: {
    ART, TC_DYE, ADULT, KID, JUDGE, HEN, EGG_FRAMES, WHO, dressed, plan, sprites, PL, C, BOX_W, BOX_H, player, held,
    HOLD, WARM, SHRUG, UP, MOUTH, SIT_MOUTH, J_STAND, J_LOOK, J_GALE, J_SMILE, J_KNIFE, J_TASTE, H_SLEEP, H_BATH, E_BROKE, E_BOXED,
  },
});

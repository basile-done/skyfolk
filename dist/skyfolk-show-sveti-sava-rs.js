// Skyfolk 0.3.0, show file "sveti-sava-rs": built from src/seasons/sveti-sava-rs.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.0";
export const id = "sveti-sava-rs";
export const helpers = ["route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, KEEP, LOOKS, PAL, SEASONS, WILD, blank, bob, boxesOf, castPass, cell, defineSeason, dots, edgeLeg, evening, fadeIn, firstBox, fr, frameHtml, grid, lampsLit, lazyArt, legDir, line, nod, onCardEl, onLeg, out, ownCard, pen, pickCard, px, rise, setFrame, shadesOn, shown, skyFlash, snowTop, stamp, steadyGlowHtml, sweat, wearFrame } = K;
{ // the show's own code
// sveti-sava-rs: Sveti Sava (Serbia, 27 January): a school keeps its slava with a pupils' programme, and a village keeps the day against wolves
//
// The saint is not drawn in any form, and nothing of the service is acted
// out: the bread and the wheat only stand on the table; no priest, no icon,
// no candle, no church. The hymn is singing with notes, never named. No
// red anywhere in the show (so never red, blue and white together, and
// nothing red in the village, where red is kept out on the day). The wolf
// is a plain grey wolf: it watches from its own card and never comes at
// the fold. Nothing flashes: the storm's lightning is the sky's own.
//
// One sequence is one scene, chosen from the sun's phase alone (plan):
// the small hours, dawn and the afternoon are the village's; the morning,
// dusk and the evening the school's. Schools give their programme in the
// morning; at dusk and after dark the show plays the same programme by
// lamplight, a placing of its own (some towns also hold an evening
// programme of recitals). So a day of night only, a day of morning and afternoon only,
// a day of night, dawn, dusk and night, and a day of dawn to dusk each
// see both scenes. Nothing is remembered between sequences: the
// decorations of a scene stay for the window while its phase lasts.

// ---- palette: PAL plus the show's own colours (no red of its own)
const SV_PAL = {
  ...PAL,
  c: "#f3efe4", h: "#c98b3e", z: "#e8be74", q: "#efe6c8", f: "#3f7d45", F: "#2a5a33", m: "#4f5563", M: "#33363f", B: "#7488a3",
  P: "#6a4c7d", t: "#8a6a4a", i: "#e9e4d6", x: "#4b4540", p: "#cfd6c0", G: "#8a8f98", H: "#c9ccd2", J: "#5a5f69", E: "#2e2a2a",
};
const NIGHT_PAL = { ...SV_PAL, E: "#f2e48a" }; // the wolf's eye after dark and in fog: pale, no light of its own
// Template capitals → palette letters; unknown capitals stay as they are.
const tint = (frames, map) => frames.map((g) => g.map((row) => row.replace(/[A-Z]/g, (ch) => map[ch] || ch)));

// ---- the pupils, 10 × 15 (24 × 34 px). Side frames walk; front frames
// perform. H hair, W collar or shirt, J dress or trousers, V the boy's
// vest, L legs, M the mouth (skin, or dark when singing).
const PU = { STAND: 5, SING: 6, RECITE: 7, DANCE: 8, BOW: 10 };
const SIDE_TOP = {
  girl: ["...HHHH...", "..HHHHHH..", "..Hsssss..", "..Hssssk..", ".HHssss...", ".H.WWWW...", "..JJJJJJ..", "..JJJJJJs.", "..sJJJJ...", "..JJJJJJ..", ".JJJJJJJJ."],
  boy: ["...HHHH...", "..HHHHHH..", "..HHssss..", "..Hssssk..", "...ssss...", "..WWWWWW..", "..WVVVVW..", "..WVVVVWs.", "..sVVVV...", "..JJJJJJ..", "..JJJJJJ.."],
};
const LEGS = {
  walk: [["..LL..LL..", ".LL....LL.", ".LL....LL.", ".kk....kkk"], ["...LLLL...", "....LL....", "....LL....", "....kkk..."], ["...LL.LL..", "...LL..LL.", "..LL...LL.", "..kk...kkk"], ["....LLL...", "....LL....", "....LL....", "....kkk..."]],
  jump: ["..LL..LL..", ".LL....LL.", ".kk....kk.", ".........."],
  stand: ["..LL..LL..", "..LL..LL..", "..LL..LL..", ".kkk..kkk."],
  danceA: ["..LL..LL..", "..LL..LL..", ".kkk..LL..", "......kkk."],
  danceB: ["..LL..LL..", "..LL..LL..", "..LL..kkk.", ".kkk......"],
};
const FRONT_HEAD = {
  girl: ["...HHHH...", "..HHHHHH..", ".HHssssHH.", ".HskssksH.", ".HssssssH.", ".H.sMMs.H."],
  boy: ["...HHHH...", "..HHHHHH..", "..HssssH..", "..skssks..", "..ssssss..", "...sMMs..."],
};
const BOWED = ["..........", "...HHHH...", "..HHHHHH..", "..HHHHHH..", "..HssssH..", "...ssss..."];
const FRONT_BODY = {
  girl: {
    down: ["..WWWWWW..", ".JJJJJJJJ.", ".sJJJJJJs.", "..JJJJJJ..", ".JJJJJJJJ."],
    clasp: ["..WWWWWW..", ".JJJJJJJJ.", "..JJssJJ..", "..JJJJJJ..", ".JJJJJJJJ."],
    sheet: ["..WnnnnW..", ".JnnnnnnJ.", ".snnnnnns.", "..JJJJJJ..", ".JJJJJJJJ."],
    out: ["..WWWWWW..", "sJJJJJJJJs", "..JJJJJJ..", "..JJJJJJ..", ".JJJJJJJJ."],
  },
  boy: {
    down: ["..WWWWWW..", ".WVVWWVVW.", ".sVVWWVVs.", "..JJJJJJ..", "..JJJJJJ.."],
    clasp: ["..WWWWWW..", ".WVVWWVVW.", "..VVssVV..", "..JJJJJJ..", "..JJJJJJ.."],
    sheet: ["..WnnnnW..", ".WnnnnnnW.", ".snnnnnns.", "..JJJJJJ..", "..JJJJJJ.."],
    out: ["..WWWWWW..", "sWVVWWVVWs", "..VVWWVV..", "..JJJJJJ..", "..JJJJJJ.."],
  },
};
const mouth = (rows, open) => rows.map((r) => r.replace(/M/g, open ? "k" : "s"));
function pupilFrames(kind) {
  const top = SIDE_TOP[kind], head = FRONT_HEAD[kind], body = FRONT_BODY[kind];
  const front = (b, legs, open, h = head) => [...mouth(h, open), ...b, ...legs];
  return [
    ...LEGS.walk.map((l) => [...top, ...l]),
    [...fr(top, { 7: "s.JJJJJJs.".replace(/J/g, kind === "boy" ? "V" : "J") }), ...LEGS.jump],
    front(body.down, LEGS.stand, false),
    front(body.clasp, LEGS.stand, true),
    front(body.sheet, LEGS.stand, true),
    front(body.out, LEGS.danceA, true),
    front(body.out, LEGS.danceB, true),
    front(body.clasp, LEGS.stand, false, BOWED),
  ];
}
// Their best clothes, three colourways: a green dress, a white shirt with a brown vest, a plum dress.
const PUPILS = {
  girl: tint(pupilFrames("girl"), { H: "a", W: "n", J: "e", L: "s" }),
  boy: tint(pupilFrames("boy"), { H: "k", W: "n", V: "b", J: "k", L: "k" }),
  girl2: tint(pupilFrames("girl"), { H: "y", W: "n", J: "P", L: "s" }),
};
const KIDS = ["girl", "boy", "girl2"];
const PUPIL = { name: "pupil" }; // data-sf-actor of every pupil (the self-test looks for it)

// ---- the grown-ups, 12 × 19 (28 × 42 px): the teacher, the host, the
// herder. Side frames walk; front frames stand and act. H hair, W collar,
// J jacket or coat, K skirt or trousers, L legs.
const AD = { STAND: 5, CONDUCT: 6, CLAP: 8, GATE: 6, RAZOR: 7, SKY: 8 };
const A_SIDE = ["....HHHH....", "...HHHHHH...", "...Hssssss..", "...Hsssssk..", "....ssssss..", ".....ssss...", "....WWWWW...", "...JJJJJJJ..", "...JJJJJJJ..", "...JJJJJJJs.", "...JJJJJJJ..", "...JJJJJJJ..", "...KKKKKKK.."];
const A_LEGS = {
  walk: [["...KKKKKKK..", "...LL...LL..", "...LL....LL.", "..LL.....LL.", "..LL.....LL.", ".kkk.....kkk"], ["...KKKKKKK..", ".....LLL....", ".....LL.....", ".....LL.....", ".....LL.....", ".....kkk...."],
    ["...KKKKKKK..", "....LL..LL..", "...LL....LL.", "...LL....LL.", "..LL.....LL.", "..kkk....kkk"], ["...KKKKKKK..", ".....LLL....", ".....LL.....", ".....LL.....", ".....LL.....", ".....kkk...."]],
  jump: ["...KKKKKKK..", "...LL...LL..", "..LL.....LL.", "..kk.....kk.", "............", "............"],
  side: ["...KKKKKKK..", "....LL.LL...", "....LL.LL...", "....LL.LL...", "....LL.LL...", "...kkk.kkk.."],
  front: ["...KKKKKK...", "...KKKKKK...", "....LL.LL...", "....LL.LL...", "....LL.LL...", "...kkk.kkk.."],
};
const A_HEAD = ["....HHHH....", "...HHHHHH...", "...HssssH...", "...skssks...", "...ssssss...", "....ssss...."];
const A_NOD = ["............", "....HHHH....", "...HHHHHH...", "...HssssH...", "...ssssss...", "....ssss...."];
const A_BODY = {
  folded: ["...JWWWWJ...", "..JJJWWJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..JJJssJJJ..", "...JJJJJJ...", "...KKKKKK..."],
  down: ["...JWWWWJ...", "..JJJWWJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJs..", "...JJJJJJ...", "...KKKKKK..."],
  up: ["...JWWWWJJ..", "..JJJWWJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJ...", "...JJJJJJ...", "...KKKKKK..."],
  level: ["...JWWWWJ...", "..JJJWWJJJJs", "..JJJJJJJJ..", "..JJJJJJJJ..", "..sJJJJJJ...", "...JJJJJJ...", "...KKKKKK..."],
  clap: ["...JWWWWJ...", "..JJJWWJJJ..", "..JJJssJJJ..", "..JJJJJJJJ..", "..JJJJJJJJ..", "...JJJJJJ...", "...KKKKKK..."],
};
const armUp = fr(A_HEAD, { 4: "...ssssss.s.", 5: "....ssss..J." });
const front = (head, body) => [...head, ...body, ...A_LEGS.front];
const walks = (top) => [...A_LEGS.walk.map((l) => [...top, ...l]), [...fr(top, { 9: ".s.JJJJJJs.." }), ...A_LEGS.jump]];
// The teacher: 0–3 walk, 4 jump, 5 stand, 6–7 conduct (a hand up, then level), 8 clap.
const TEACHER = tint([...walks(A_SIDE), front(A_HEAD, A_BODY.down), front(armUp, A_BODY.up), front(A_HEAD, A_BODY.level), front(A_HEAD, A_BODY.clap)], { H: "a", W: "n", J: "m", K: "m", L: "s" });
// The host, a parent in a light slate jacket and a green tie, in the table's
// box: 0 hands folded, 1 a nod, 2 clapping.
const TIE = { 0: "...JWTTWJ...", 1: "..JJJTTJJJ.." };
const HOST = tint([front(A_HEAD, fr(A_BODY.folded, TIE)), front(A_NOD, fr(A_BODY.folded, TIE)), front(A_HEAD, fr(A_BODY.clap, TIE))], { H: "k", W: "n", T: "e", J: "B", K: "M", L: "M" });
// The herder, a brimmed hat and a brown coat: 0–3 walk, 4 jump, 5 stand,
// 6 a hand on the gate, 7 an arm held out at chest height (the razor in
// the hand), 8 looking up at the sky.
const HAT = { 0: "....kkkk....", 1: "..kkkkkkkk.." };
const H_SIDE = fr(A_SIDE, HAT);
const HERDER = tint([
  ...walks(H_SIDE),
  [...H_SIDE, ...A_LEGS.side],
  [...fr(H_SIDE, { 9: "...JJJJJJJss" }), ...A_LEGS.side],
  [...fr(H_SIDE, { 8: "...JJJJJJJJ.", 9: "...JJJJJJJ.." }), ...A_LEGS.side],
  [...fr(H_SIDE, { 0: ".....kkkk...", 1: "...kkkkkkkk.", 2: "...Hsssssk..", 3: "...Hssssss.." }), ...A_LEGS.side],
], { H: "a", W: "i", J: "t", K: "a", L: "a" });
// The closed razor in the herder's hand (9 × 3): the hand, the dark handle
// with the blade folded into it, and the steel of the tang and the blade's
// back showing past its end, shorter than the handle. Worn at the end of
// his held-out arm (frame 7), clear of his face.
const RAZOR = [".aaaaapp.", "saaaaappp", "sooooo..."]; // brown, not black: it must show on a dark card too
const RAZOR_AT = [22, 14]; // px on the herder's box: the hand at the end of the arm, chest height

// ---- the slava table (28 × 12): a white cloth to the floor with a light
// border, the round slava bread (a braided rim, dough dots, no seal), the
// wooden bowl of boiled wheat heaped pale.
const TABLE = [
  "......hhhhhh................",
  "....hhzhhzhhzh......qqq.....",
  "...hzzzzzzzzzzh...qqzqqzqq..",
  "...hzhzzhzzhzzh..lllllllllll",
  "...hhzhhzhhzhhh...bbbbbbbbb.",
  "....hhhhhhhhhh.....bbbbbbb..",
  "cccccccccccccccccccccccccccc",
  "cccccccccccccccccccccccccccc",
  "clclclclclclclclclclclclclcl",
  "ccc.a..................a.ccc",
  "ccc.a..................a.ccc",
  "ccc.a..................a.ccc",
];
// A sung note (5 × 7): a round dark head, a stem and a flag, with a pale
// ring, so it reads on white and on dark cards.
const NOTE = ["..kk.", "..k.k", "..k.k", "..k..", ".kk..", "kkk..", ".k..."];

// ---- the village: the fold (44 × 16) with the flock inside, the gate on
// the right; frames 0 standing, 1 one looking up, 2 grazing, 3 lying, 4
// lying, one head up. The firs (26 × 24). The wolf (20 × 13).
const SHEEP = {
  stand: ["..........", ".......xx.", ".iiiii.xxx", "iiiiiiiixx", "iiiiiiii..", "iiiiiiii..", ".iiiiii..."],
  look: [".......xx.", ".......xxx", ".iiiii.xx.", "iiiiiiii..", "iiiiiiii..", "iiiiiiii..", ".iiiiii..."],
  graze: ["..........", "..........", ".iiiii....", "iiiiiiii..", "iiiiiiiix.", "iiiiiiiixx", ".iiiiiixxx"],
  lie: ["..........", "..........", "..........", ".iiiii....", "iiiiiiixx.", "iiiiiiixxx", "iiiiiiii.."],
  lieLook: ["..........", "..........", ".......xx.", ".iiiii.xxx", "iiiiiiixx.", "iiiiiiii..", "iiiiiiii.."],
};
function foldFrame(pose, look) {
  let rows = blank(44, 16);
  [1, 12, 23].forEach((x0, k) => { rows = stamp(rows, SHEEP[look && k === 1 ? (pose === "lie" ? "lieLook" : "look") : pose], x0, 1); });
  const g = rows.map((r) => [...r]), [P, H, V] = pen(g);
  if (pose === "graze") for (const x of [3, 9, 14, 20, 25, 31]) P(x, 7, "z");
  for (let y = 8; y <= 14; y++) H(0, 33, y, y % 2 ? "l" : "b");
  for (let x = 0; x <= 33; x += 5) V(x, 5, 15, "a");
  V(34, 5, 15, "a"); V(43, 5, 15, "a");
  for (const y of [7, 11, 14]) H(35, 42, y, "l");
  for (let k = 0; k < 7; k++) P(35 + k, 14 - k, "b");
  return out(g);
}
const FOLD = [foldFrame("stand"), foldFrame("stand", true), foldFrame("graze"), foldFrame("lie"), foldFrame("lie", true)];
const FOLD_SNOW = snowTop(FOLD, { maxRow: 8 });
function firs() {
  const g = grid(26, 24), [, H, V] = pen(g);
  const fir = (cx, top, h) => { for (let k = 0; k < h; k++) { const w = 1 + Math.floor((k % 6) * 0.9 + k / 4); H(cx - w, cx + w, top + k, k % 6 > 3 ? "F" : "f"); H(cx + Math.ceil(w / 2), cx + w, top + k, "F"); } V(cx, top + h, 23, "a"); };
  fir(5, 6, 15); fir(20, 8, 13); fir(13, 0, 21);
  return out(g);
}
const FOREST = [firs()];
const FOREST_SNOW = snowTop(FOREST, { maxRow: 8 });
const WF = { STAND: 5, SIT: 6, EARS: 7, LIE: 8 }; // 0–3 walk, 4 jump
function wolfOf(o = {}) {
  const g = grid(20, 13), [P, H] = pen(g), feet = o.feet || [0, 0, 0, 0];
  for (const [i, x] of [4, 6, 11, 13].entries()) for (let y = 8; y <= 12; y++) P(x + (y >= 11 ? feet[i] : 0), y, i % 2 ? "J" : y === 12 ? "J" : "G");
  H(4, 13, 3, "J"); for (let y = 4; y <= 6; y++) H(3, 14, y, "G"); H(4, 13, 7, "H");
  for (const [x, y] of [[2, 3], [1, 4], [1, 5], [0, 6], [0, 7], [1, 8]]) P(x, y, "J");
  for (let y = 1; y <= 6; y++) H(13, 16, y, "G");
  H(17, 18, 4, "H"); H(17, 18, 5, "H"); P(19, 4, "k"); P(15, 2, "E");
  P(14, 0, "J"); P(16, 0, "J"); P(16, 1, "J");
  return out(g);
}
const WOLF_SIT = [
  "..............J.J...", "..............GJJ...", ".............GGGG...", ".............GEGGHHk", "............GGGGHHH.",
  "...........GGGGG....", "........JJGGGGHG....", ".......GGGGGGGHG....", "......GGGGGGGGHG....", "J.....GGGGGGGGGG....",
  ".J....GGGGGGG.GG....", "..J..GGGGGGGG.GG....", "...JJJJJJJJJJ.JJ....",
];
const WOLF = [
  wolfOf({ feet: [-1, 1, 1, -1] }), wolfOf(), wolfOf({ feet: [1, -1, -1, 1] }), wolfOf(),
  wolfOf({ feet: [-1, -1, 1, 1] }), wolfOf(),
  WOLF_SIT,
  fr(WOLF_SIT, { 0: ".............J..J...", 1: ".............JGGJ..." }),
  [...blank(20, 7), "..........GGGG..J.J.", "J..JJJJJJJGGGGGGJJ..", ".JGGGGGGGGGGGGEGGHHk", ".GGGGGGGGGGGGGGGHHH.", "..HHHHHHHHHHHHHHGG..", "..JJJJJJJJJJJJJJJJ.."],
];

const snowOf = (frames) => ({ frames: snowTop(frames, { rel: true }), ring: false });
// Dark glasses in the heat: over both eyes on a front frame, over the one
// eye on a side frame; none on a bow (the face hidden).
const shadesOf = (frames) => ({
  frames: shadesOn(frames, (f) => {
    let y = f.findIndex((r) => /sk(?:ss|s)ks/.test(r));
    if (y >= 0) return [y, f[y].indexOf("k", f[y].search(/sk/)) - 1, f[y].lastIndexOf("k") + 1];
    y = f.findIndex((r) => /sk(?:\.|$)/.test(r));
    if (y < 0) return null;
    const k = f[y].search(/sk(?:\.|$)/) + 1;
    return [y, k - 2, k];
  }),
  ring: false,
});
const ART = {
  ...Object.fromEntries(KIDS.map((k) => [k, { frames: PUPILS[k], pal: SV_PAL }])),
  girlSnow: snowOf(PUPILS.girl), boySnow: snowOf(PUPILS.boy), girlShades: shadesOf(PUPILS.girl), boyShades: shadesOf(PUPILS.boy),
  teacher: { frames: TEACHER, pal: SV_PAL }, teacherSnow: snowOf(TEACHER), teacherShades: shadesOf(TEACHER),
  host: { frames: HOST, pal: SV_PAL },
  herder: { frames: HERDER, pal: SV_PAL }, herderSnow: snowOf(HERDER), herderShades: shadesOf(HERDER),
  razor: { frames: [RAZOR], pal: SV_PAL },
  table: { frames: [TABLE], pal: SV_PAL },
  note: { frames: [NOTE], pal: { ...PAL, o: PAL.w } },
  fold: { frames: FOLD, pal: SV_PAL }, foldSnow: { frames: FOLD_SNOW, ring: false },
  forest: { frames: FOREST, pal: SV_PAL }, forestSnow: { frames: FOREST_SNOW, ring: false },
  wolf: { frames: WOLF, pal: SV_PAL }, wolfNight: { frames: WOLF, pal: NIGHT_PAL }, wolfSnow: snowOf(WOLF),
};
const sprites = lazyArt(ART);

// ---- the plan of one sequence: pure, from the context alone
// The scene by the time of day (cell: small hours, dawn, morning, afternoon, dusk, night).
const SCENES = ["village", "village", "school", "village", "school", "school"];
const FOLD_POSE = ["lie", "stand", "stand", "graze", "stand", "lie"];
function plan(ctx) {
  const c = ctx || {}, k = cell(c), fam = c.family, band = c.band, wet = fam === "rain" || WILD(fam);
  const scene = SCENES[k];
  return {
    scene,
    dance: scene === "school" && !wet, // under umbrellas they sing longer instead
    song: wet ? 6000 : 4000,
    lamp: scene === "school" && lampsLit(c),
    snow: fam === "snow",
    fold: FOLD_POSE[k],
    sky: scene === "village" && fam === "storm", // thunder on the day: the herder looks up (the sky's own flash, never one of ours)
    wolfPose: band === "hot" ? WF.LIE : WF.SIT,
    wolfNight: c.phase === "night" || fam === "fog",
    wolfDim: fam === "fog" ? 0.65 : 1,
    shake: scene === "village" && (fam === "rain" || fam === "storm"),
  };
}

// ---- shared bits
const live = (d) => (d && !d.dead ? d : null);
const BOX_H = 58, HOST_W = 28, TABLE_W = 60, SLAVA_W = HOST_W + TABLE_W + 2;
const FIT = { kid: { umbrella: [4, -20], mouth: [4, 9], glow: 64 }, adult: { umbrella: [6, -18], mouth: [6, 10], glow: 76 } };
const kindOf = (who) => (who === "girl2" ? "girl" : who);
function dressOf(run, look, who) {
  const S = sprites(), f = FIT[KIDS.includes(who) ? "kid" : "adult"];
  return (el) => LOOKS.dress(run, el, look, { umbrella: f.umbrella, strips: { snow: S[`${kindOf(who)}Snow`], shades: S[`${kindOf(who)}Shades`] }, glow: f.glow, mouth: f.mouth });
}
const fadeTo = (C, a, from, to, ms = 400) => { const tr = a.el.style.transform; return C.move(a.el, [{ transform: tr, opacity: from }, { transform: tr, opacity: to }], ms); };
// Notes rising over a singer (above the umbrella, when there is one), in
// the table's decoration group (they fade with it on a scroll), kept under
// the keep-clear line.
function note(run, d, a, wet) {
  const sp = sprites().note, x = a.x + (Math.random() - 0.5) * 10, y = a.y - a.h + 2 - (wet ? 20 : 0), up = Math.min(28, y - sp.h - KEEP.y - 4);
  if (up < 6) return;
  rise(run, d ? d.g : run.stage, sp, x, y, { up, ms: 2400, cls: "sv-note" });
}

// ---- the school: the table and the host in one box at one end of a card
// (indoors: no umbrella and no snow on the host)
function drawSlava(box) {
  const S = sprites(), d = box.data, L = d.left, hx = L ? 0 : SLAVA_W - HOST_W, tx = L ? HOST_W + 2 : 0;
  let h = d.lamp ? steadyGlowHtml(70, tx + TABLE_W / 2, BOX_H - 26, { opacity: 0.6 }) : "";
  h += frameHtml(S.table, 0, tx, BOX_H - S.table.h, { attrs: "data-table" });
  h += frameHtml(S.host, d.host, hx, BOX_H - S.host.h, { attrs: "data-host", flip: !L });
  box.el.innerHTML = h;
}
function hostFrame(st, f) {
  const d = live(st.slava);
  if (!d) return true;
  d.data.host = f;
  for (const b of boxesOf(d)) setFrame(b.el.querySelector("[data-host]"), sprites().host, f);
  return true;
}
function slavaOn(run, st, ctx, P) {
  const want = { lamp: P.lamp, host: 0 };
  const d = live(st.slava);
  if (d) {
    if (Object.keys(want).some((k) => d.data[k] !== want[k])) { Object.assign(d.data, want); DECOR.redraw(d); }
    return d;
  }
  const cards = DECOR.forPass(run.owner), own = ownCard(run);
  const c = pickCard(cards, 250, { own, room: 64 }) || pickCard(cards, 200, { own, room: 64 });
  if (!c) return null;
  st.slavaEl = c.el;
  st.left = Math.random() < 0.5;
  st.fresh = true;
  return (st.slava = run.decorate({
    id: "slava", zone: st.left ? "top-left" : "top-right", w: SLAVA_W, h: BOX_H, inset: 8, sink: 2,
    pick: onCardEl(st.slavaEl),
    data: { left: st.left, ...want },
    draw: drawSlava,
    keep: () => plan(run.ctx()).scene === "school",
    grow: (b) => fadeIn(b, 800),
  }));
}
async function school(run, st, ctx, P, look) {
  const S = sprites(), d = slavaOn(run, st, ctx, P);
  if (st.fresh) { st.fresh = false; if (!(await run.sleep(800))) return; }
  if (!(await run.settle(1500))) return; // measured now: no pass starts under a dialog or a scroll
  const b = firstBox(d), c = b && DECOR.forPass(run.owner).find((k) => k.el === st.slavaEl);
  if (!c) return schoolEdge(run, ctx, P, look);
  const dir = st.left ? 1 : -1, inner = st.left ? b.x + b.w + 16 : b.x - 16, far = st.left ? c.r - 16 : c.l + 16;
  // under umbrellas (34 px wide) the line spreads out, as far as the card allows
  const wet = look.acc === "umbrella", first = wet ? 36 : 26, span = (far - inner) * dir;
  const gap = wet ? Math.max(24, Math.min(38, (span - first - 14) / 2)) : Math.max(20, Math.min(30, (span - 26) / 3));
  const L = { c, x0: far, x1: inner, y: c.top - (c.cap ? 2 : 0) };
  const k = look.hurry ? LOOKS.HURRY : 1;
  await castPass(run, { side: -dir, legs: [L], speed: 60 * k, cycle: 480 / k, stand: PU.STAND }, async (C) => {
    const order = Math.random() < 0.5 ? KIDS : [...KIDS].reverse();
    const t = C.actor(S.teacher, "teacher", { dress: dressOf(run, look, "teacher") });
    const kids = order.map((who) => C.actor(S[who], PUPIL.name, { dress: dressOf(run, look, who) }));
    const spots = kids.map((a, i) => inner + dir * (first + gap * i));
    // they come in: the teacher first, then the pupils into their line
    const come = [C.drop(t, L, far, -dir).then((ok) => ok && C.walk(t, L, inner)).then((ok) => ok && (C.pose(t, AD.STAND, dir), true))];
    kids.forEach((a, i) => come.push(C.wait(800 + i * 650).then((ok) => ok && C.drop(a, L, far, -dir)).then((ok) => ok && C.walk(a, L, spots[i])).then((ok) => ok && (C.pose(a, PU.STAND, -dir), true))));
    if (!(await Promise.all(come)).every(Boolean)) return;
    hostFrame(st, 1);
    if (!(await C.wait(600))) return;
    hostFrame(st, 0);
    // a poem: one pupil holds up the sheet
    const r = kids[Math.floor(Math.random() * kids.length)];
    bob(run, r, [0, -2, 0], { duration: 800, iterations: 3 });
    if (!(await C.hold([[r, PU.RECITE]], 2400))) return;
    C.pose(r, PU.STAND);
    if (!(await C.wait(400))) return;
    // the song, together: the teacher conducts, notes rise
    for (let i = 0; i < Math.floor(P.song / 700); i++) run.later(300 + i * 700, () => { const a = kids[i % kids.length]; if (shown(a.el)) note(run, live(st.slava), a, wet); });
    if (!(await C.hold([[t, [AD.CONDUCT, AD.CONDUCT + 1], dir], ...kids.map((a, i) => [a, i % 2 ? [PU.STAND, PU.SING] : [PU.SING, PU.STAND]])], P.song, 450))) return;
    // a round: hands joined, the line steps one way and back
    if (P.dance) {
      for (const a of kids) bob(run, a, [0, -6, 0, 6, 0], { duration: 1800, iterations: 2, easing: "ease-in-out" }, "X");
      if (!(await C.hold([[t, AD.STAND, dir], ...kids.map((a, i) => [a, i % 2 ? [PU.DANCE + 1, PU.DANCE] : [PU.DANCE, PU.DANCE + 1]])], 3600, 300))) return;
    }
    // the bow, and the host and the teacher clap
    hostFrame(st, 2);
    if (!(await C.hold([[t, [AD.CLAP, AD.STAND], dir], ...kids.map((a) => [a, PU.BOW])], 1500, 250))) return;
    hostFrame(st, 0);
    const off = [...kids].reverse().map((a, i) => C.wait(i * 350).then((ok) => ok && C.walk(a, L, far)).then((ok) => ok && C.exit(a, dir)));
    off.push(C.wait(1200).then((ok) => ok && C.walk(t, L, far)).then((ok) => ok && C.exit(t, dir)));
    await Promise.all(off);
  });
  hostFrame(st, 0);
}
// Without cards: the teacher and the pupils along the bottom of the screen, a song and a bow.
async function schoolEdge(run, ctx, P, look) {
  const S = sprites(), side = Math.random() < 0.5 ? 1 : -1, E = edgeLeg(side, 30), k = look.hurry ? LOOKS.HURRY : 1;
  return castPass(run, { side, legs: null, speed: Math.max(60, innerWidth / 12) * k }, async (C) => {
    const t = C.actor(S.teacher, "teacher", { dress: dressOf(run, look, "teacher") });
    const kids = KIDS.map((who) => C.actor(S[who], PUPIL.name, { dress: dressOf(run, look, who) }));
    const mid = innerWidth / 2, all = [t, ...kids];
    const step = look.acc === "umbrella" ? 38 : 28; // umbrellas apart
    const go = all.map((a, i) => C.wait(i * 500).then((ok) => { if (!ok) return false; C.place(a, E.x0, E.y, side); return C.walk(a, null, mid + side * (40 - i * step)); }).then((ok) => ok && (C.pose(a, a === t ? AD.STAND : PU.STAND, -side), true)));
    if (!(await Promise.all(go)).every(Boolean)) return;
    for (let i = 0; i < 6; i++) run.later(300 + i * 700, () => { const a = kids[i % 3]; if (shown(a.el)) note(run, null, a, look.acc === "umbrella"); });
    if (!(await C.hold([[t, [AD.CONDUCT, AD.CONDUCT + 1], -side], ...kids.map((a) => [a, [PU.SING, PU.STAND]])], P.song, 450))) return;
    if (!(await C.hold(kids.map((a) => [a, PU.BOW]), 1200))) return;
    await Promise.all(all.map((a, i) => C.wait(i * 300).then((ok) => ok && C.walk(a, null, E.x1))));
  });
}

// ---- the village: the fold on one card, the firs on another
const FOLD_W = 92, FOLD_H = 36, FOREST_W = 56, FOREST_H = 52, SAME_CARD = 300; // SAME_CARD: wide enough for the fold and the firs
function drawFold(box) {
  const S = sprites(), d = box.data;
  box.el.innerHTML = frameHtml(S.fold, d.f, 0, 0, { attrs: "data-fold", flip: !d.left }) + (d.snow ? frameHtml(S.foldSnow, d.f, 0, 0, { attrs: "data-fold-snow", flip: !d.left }) : "");
}
function drawForest(box) {
  const S = sprites();
  box.el.innerHTML = frameHtml(S.forest, 0, 0, 0, { attrs: "data-forest" }) + (box.data.snow ? frameHtml(S.forestSnow, 0, 0, 0) : "");
}
const FOLD_F = { stand: 0, graze: 2, lie: 3 };
function foldFrameOf(st, f) {
  const d = live(st.fold);
  if (!d) return true;
  d.data.f = f;
  for (const b of boxesOf(d)) {
    setFrame(b.el.querySelector("[data-fold]"), sprites().fold, f);
    const s = b.el.querySelector("[data-fold-snow]");
    if (s) setFrame(s, sprites().foldSnow, f);
  }
  return true;
}
// Two cards side by side in one row (the firs there would put the wolf close by the fence).
const besideOf = (c, cards) => cards.filter((k) => k.el !== c.el && Math.abs(k.top - c.top) < 8 && (Math.abs(k.l - c.r) < 40 || Math.abs(c.l - k.r) < 40)).map((k) => k.el);
function villageOn(run, st, ctx, P) {
  const keep = () => plan(run.ctx()).scene === "village", f = FOLD_F[P.fold];
  for (const [k, want] of [["fold", { snow: P.snow, f }], ["forest", { snow: P.snow }]]) {
    const d = live(st[k]);
    if (d && Object.keys(want).some((x) => d.data[x] !== want[x])) { Object.assign(d.data, want); DECOR.redraw(d); }
  }
  if (live(st.fold)) return;
  const cards = DECOR.forPass(run.owner), own = ownCard(run);
  const c = pickCard(cards, 200, { own, room: 64 }) || pickCard(cards, 150, { own, room: 64 });
  if (!c) return;
  st.foldEl = c.el;
  st.foldLeft = Math.random() < 0.5;
  st.fresh = true;
  st.fold = run.decorate({
    id: "fold", zone: st.foldLeft ? "top-left" : "top-right", w: FOLD_W, h: FOLD_H, inset: 10, sink: 2,
    pick: onCardEl(c.el), data: { left: st.foldLeft, snow: P.snow, f }, draw: drawFold, keep, grow: (b) => fadeIn(b, 800),
  });
  // The firs: on another card, not the fold's neighbour in its row when
  // another card fits, at its end away from the fold, so the wolf looks
  // across at it; else at the far end of the fold's own card when it is
  // wide enough; else none (the wolf comes along the bottom edge).
  const others = cards.filter((k) => k.el !== c.el), o = { own, room: 64 };
  let w = pickCard(others, 150, { ...o, avoid: besideOf(c, cards) });
  if (!w && c.width >= SAME_CARD) w = c;
  if (!w) w = pickCard(others, 150, o);
  if (!w) return;
  st.forestEl = w.el;
  if (w === c) st.forestRight = st.foldLeft;
  else { const fx = st.foldLeft ? c.l + 60 : c.r - 60, wx = (w.l + w.r) / 2; st.forestRight = wx !== fx ? wx > fx : Math.random() < 0.5; }
  st.forest = run.decorate({
    id: "forest", zone: st.forestRight ? "top-right" : "top-left", w: FOREST_W, h: FOREST_H, inset: 6, sink: 2,
    pick: onCardEl(w.el), data: { snow: P.snow }, draw: drawForest, keep, grow: (b) => fadeIn(b, 800),
  });
}
function wolfDress(run, look) {
  return (el) => LOOKS.dress(run, el, look, { strips: { snow: sprites().wolfSnow }, mouth: [18, 9], sweat: false });
}
// The wolf sitting (lying in the heat) and watching until the herder is
// done: in the rain a shake first (a quick sway, standing), now and then
// its ears up. → false once halted.
async function wolfSits(run, C, a, P, look, until) {
  if (P.shake) {
    C.pose(a, WF.STAND, look);
    bob(run, a, [0, -2, 2, -2, 2, 0], 500, "X");
    if (!(await C.wait(500))) return false;
  }
  C.pose(a, P.wolfPose, look);
  while (!until.done) {
    if (!(await C.wait(900 + Math.random() * 600))) return false;
    if (P.wolfPose === WF.SIT && Math.random() < 0.5 && !(await C.hold([[a, WF.EARS, look]], 700))) return false;
    C.pose(a, P.wolfPose, look);
  }
  return true;
}
// The wolf comes out of the trees, watches the fold, and goes back. → false once halted.
async function wolfWatch(run, C, a, L, P, until) {
  const out = legDir(L), home = L.x0;
  C.place(a, home, L.y, out);
  C.pose(a, WF.STAND, out);
  if (!(await fadeTo(C, a, 0, P.wolfDim, 600))) return false;
  if (!(await C.walk(a, L, onLeg(L, home + out * 40)))) return false;
  if (!(await wolfSits(run, C, a, P, out, until))) return false; // facing out of the trees, towards the fold
  C.pose(a, WF.STAND, -out);
  if (!(await C.wait(400)) || !(await C.walk(a, L, home))) return false;
  return fadeTo(C, a, P.wolfDim, 0, 500);
}
// The wolf along the bottom edge from side (1: in from the right), as far
// as `at`: it walks in, watches, and goes the way it came. → false once halted.
async function wolfEdge(run, C, a, side, at, P, until) {
  const E = edgeLeg(side, 30);
  C.place(a, E.x1, E.y, -side);
  a.el.style.opacity = String(P.wolfDim);
  if (!(await C.walk(a, null, at))) return false;
  if (!(await wolfSits(run, C, a, P, -side, until))) return false;
  C.pose(a, WF.STAND, side);
  return C.walk(a, null, E.x1);
}
// The herder at the gate: his hand on it (the flock stays home), then he
// turns (to `out`, clear of the fence) and holds the closed razor out in
// his hand, shakes his head, puts it away; a look at the sky in a storm.
async function herderBeat(run, C, h, st, P, d, out = -d) {
  if (!(await C.hold([[h, AD.GATE, d]], 1400))) return false;
  foldFrameOf(st, P.fold === "lie" ? 4 : 1);
  run.later(1600, () => foldFrameOf(st, FOLD_F[P.fold]));
  C.pose(h, AD.RAZOR, out);
  const rz = wearFrame(h.el, sprites().razor, RAZOR_AT[0], RAZOR_AT[1], "razor");
  if (!(await C.wait(1600))) return false;
  bob(run, h, [0, -1, 1, -1, 1, 0], 900, "X");
  if (!(await C.wait(1100))) return false;
  rz.remove();
  C.pose(h, AD.STAND, d);
  if (!(await C.wait(700))) return false;
  if (P.sky) {
    const f = skyFlash(), wait = f ? Math.max(0, Math.min(3000, f.in - 400)) : 300;
    if (!(await C.wait(wait)) || !(await C.hold([[h, AD.SKY, d]], 1400))) return false;
    C.pose(h, AD.STAND, d);
  }
  return C.wait(600);
}
async function village(run, st, ctx, P, look) {
  const S = sprites();
  villageOn(run, st, ctx, P);
  if (st.fresh) { st.fresh = false; if (!(await run.sleep(800))) return; }
  if (!(await run.settle(1500))) return; // measured now: no pass starts under a dialog or a scroll
  const fb = firstBox(live(st.fold)), cards = DECOR.forPass(run.owner);
  const c = fb && cards.find((k) => k.el === st.foldEl);
  if (!c) return villageEdge(run, ctx, P, look);
  const wb = firstBox(live(st.forest)), w = wb && cards.find((k) => k.el === st.forestEl);
  const gx = st.foldLeft ? fb.x + fb.w + 8 : fb.x - 8, d = st.foldLeft ? -1 : 1; // the herder stands at the gate facing it
  // on a card of its own he drops in at its far end; sharing it with the firs, a little way from the gate
  const x0 = w && w.el === c.el ? gx - d * 36 : st.foldLeft ? c.r - 18 : c.l + 18;
  const LH = { c, x0, x1: gx, y: c.top - (c.cap ? 2 : 0) };
  const legs = [LH];
  let LW = null;
  if (w) {
    const edge = st.forestRight ? wb.x + 6 : wb.x + wb.w - 6, far = st.forestRight ? w.l + 18 : w.r - 18;
    LW = { c: w, x0: edge, x1: far, y: w.top - (w.cap ? 2 : 0) };
    legs.push(LW);
  }
  // no firs: the wolf comes along the bottom edge from the side away from the fold
  const wside = fb.x + fb.w / 2 < innerWidth / 2 ? 1 : -1;
  const k = look.hurry ? LOOKS.HURRY : 1;
  await castPass(run, { side: -d, legs, speed: 56 * k, cycle: 520 / k, stand: AD.STAND }, async (C) => {
    const until = { done: false };
    const h = C.actor(S.herder, "herder", { dress: dressOf(run, look, "herder") });
    const wolf = C.actor(P.wolfNight ? S.wolfNight : S.wolf, "wolf", { speed: 46 * k, cycle: 600, dress: wolfDress(run, look) });
    wolf.el.style.opacity = "0";
    const ws = LW ? wolfWatch(run, C, wolf, LW, P, until) : wolfEdge(run, C, wolf, wside, wside > 0 ? innerWidth - 60 : 60, P, until);
    const hs = (async () => {
      if (!(await C.wait(1800)) || !(await C.drop(h, LH, LH.x0, -d)) || !(await C.walk(h, LH, gx))) return false;
      if (!(await herderBeat(run, C, h, st, P, d))) return false;
      until.done = true;
      if (!(await C.wait(1500))) return false;
      return (await C.walk(h, LH, LH.x0)) && C.exit(h, -d);
    })();
    await Promise.all([ws, hs.then((r) => { until.done = true; return r; })]);
  });
}
// Without cards: the herder along the bottom of the screen with the razor
// beat; the wolf sits near the far side (at least 150 px from him), watches
// and goes.
async function villageEdge(run, ctx, P, look) {
  const S = sprites(), side = Math.random() < 0.5 ? 1 : -1, E = edgeLeg(side, 30), k = look.hurry ? LOOKS.HURRY : 1;
  const wx = E.x1 - side * 90, hx = side > 0 ? Math.min(innerWidth / 2 - innerWidth * 0.1, wx - 150) : Math.max(innerWidth / 2 + innerWidth * 0.1, wx + 150);
  return castPass(run, { side, legs: null, speed: Math.max(56, innerWidth / 14) * k }, async (C) => {
    const h = C.actor(S.herder, "herder", { dress: dressOf(run, look, "herder") });
    const wolf = C.actor(P.wolfNight ? S.wolfNight : S.wolf, "wolf", { speed: 46 * k, cycle: 600, dress: wolfDress(run, look) });
    const until = { done: false };
    const ws = wolfEdge(run, C, wolf, side, wx, P, until);
    const hs = (async () => {
      C.place(h, E.x0, E.y, side);
      if (!(await C.walk(h, null, hx)) || !(await herderBeat(run, C, h, {}, P, side, side))) return false;
      until.done = true;
      return C.walk(h, null, E.x0);
    })();
    await Promise.all([ws, hs.then((r) => { until.done = true; return r; })]);
  });
}

// One sequence: the scene of the phase now.
async function play(run, ctx) {
  const st = run.sv || (run.sv = {});
  const P = plan(ctx), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  if (P.scene === "school") await school(run, st, ctx, P, look);
  else await village(run, st, ctx, P, look);
  await run.sleep(1200);
}

defineSeason({
  id: "sveti-sava-rs",
  name: "Sveti Sava",
  since: "0.3.0",
  aka: ["Savindan", "Свети Сава", "Савиндан"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["serbia"],
  date: DATE.fixed(1, 27),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true, // the table, the fold and the firs each cover only part of one card top
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "a pupil", select: '[data-sf-actor="pupil"]' },
    decor: { name: "the slava table", id: "slava", min: 1 },
  },
  internals: { plan, SCENES, ART, PUPILS, TEACHER, HOST, HERDER, WOLF, FOLD, FOREST, TABLE, RAZOR, NOTE, SV_PAL, NIGHT_PAL, PU, AD, WF, sprites },
});
} // end of the show's own code
}

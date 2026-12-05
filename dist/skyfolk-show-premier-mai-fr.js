// Skyfolk 0.2.6, show file "premier-mai-fr": built from src/seasons/premier-mai-fr.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.6";
export const id = "premier-mai-fr";
export const helpers = ["route","wind"];
export default function (K) {
"use strict";
const { DATE, DECOR, LOOKS, PAL, blank, boxesOf, cardLeg, castPass, defineSeason, dots, edgeLeg, firstBox, fr, frameHtml, glowHtml, grid, imgHtml, keepChoice, lazyArt, legDir, legOnCard, onLeg, out, puff, px, rise, route, routeVia, setFrame, shadesOn, sharedArt, shown, snowTop, stamp, sway, trailSpot, wearFrame, windOf } = K;
{ // the show's own code
// premier-mai-fr: Le 1er mai, a sprig of lily of the valley for luck (France, 1 May only: no lead-up, no afterglow; a street seller sits on a card with a zinc bucket of muguet, a child gets a sprig from her and gives it to a grown-up, who pins it on a lapel with a little red bow; at dawn the two pick it on the card tops, at dusk the seller hands over her last sprig and folds her stool, at night it goes in a glass of water)
//
// One day, as the street sale itself (anyone may sell muguet picked in a
// garden or the woods, on 1 May and on no other day). The show is the flower
// and the giving: no crowd, no banner, no money.
//   night      the child carries a sprig, gives it to the grown-up (granny or
//              papa), and it goes in a glass of water on a card.
//   dawn       muguet grows on one or two card tops; the pair pick it (the
//              grown-up's basket fills), the child gives the first sprig.
//   morning    the seller on her folding stool, the bucket full: the child
//              points, gets a sprig, and gives it to the grown-up, who smells
//              it (mild and warmer) and pins it on the lapel.
//   afternoon  the same, the bucket half full; in half the sequences the
//              grown-up buys it and gives it to the child, who holds it up.
//   dusk       the seller's last sprig; she stands up with her stool folded
//              and goes.
// In one sequence in four (morning, afternoon) the child gives a sprig back
// to the seller, who wears it for the rest of the window.
// Weather: rain, the seller under the shared umbrella, a drop on the sprig;
// storm, no stall, a quick hand-over on the move; snow, snow on the bunches,
// she brushes them; a freeze, frost on the bucket, she rubs her hands; heat,
// she sprinkles the bunches; wind, a hand on the bunches and the clumps sway;
// fog, a soft glow at her feet; exceptional weather, a hand-over in passing.

// ---- art
const PM_PAL = {
  ...PAL,
  E: "#5fa356", // fresh leaf green
  G: "#2e6b3a", // dark leaf green, stems
  j: "#dfe9d6", // bell shade
  R: "#c8282e", // the little red bow
  z: "#a3acb1", // zinc
  Z: "#6b757b", // zinc shadow, stool legs
  L: "#b49ad1", // lilac coat
  N: "#2c3e66", // navy jacket
  x: "#b8b8b8", // grey hair, trouser shade
  f: "#dff1f5", // frost
  q: "#eef6fa", // glass
};
const B12 = ".".repeat(12), B14 = ".".repeat(14), B18 = ".".repeat(18);

// The child (12 × 18): a chestnut bob, a mustard cardigan over a white
// collar, dark blue trousers, red shoes. Frames: 0–3 walk, 4 jump, 5 slip,
// 6 hold out, 7 take, 8 stoop, 9 stand, 10 point (arm up and forward).
const C_HEAD = ["...bbbbbb...", "..bbbbbbbb..", "..bbssssbb..", "..bskssksb..", "..bssssssb..", "..abssssba..", "....ssss...."];
const C_BODY = ["..yynnnnyy..", ".yyyyylyyyy.", ".yyyyylyyyy.", ".yyyyylyyyy.", ".syyyylyyys."];
const C_LEGS = {
  stand: ["...uuuuuu...", "...uu..uu...", "...uu..uu...", "...uu..uu...", "...uu..uu...", "..rrr..rrr.."],
  stride: ["...uuuuuu...", "...uu..uu...", "..uu....uu..", "..uu....uu..", ".uu......uu.", ".rr......rr."],
  tuck: ["...uuuuuu...", "..uu....uu..", "..rr....rr..", B12, B12, B12],
  splay: ["...uuuuuu...", "..uu....uu..", ".uu......uu.", ".uu......uu.", "uu........uu", "rr........rr"],
};
const C_STAND = [...C_HEAD, ...C_BODY, ...C_LEGS.stand];
const C_WALK = [...C_HEAD, ...C_BODY, ...C_LEGS.stride];
const C_OUT = ["..yynnnnyy..", "syyyyylyyyys", ".yyyyylyyyy.", ".yyyyylyyyy.", "..yyyylyyy.."];
const CHILD = [
  C_STAND, C_WALK, C_STAND, C_WALK,
  [...C_HEAD, ...C_OUT, ...C_LEGS.tuck],
  [...C_HEAD, ...C_OUT, ...C_LEGS.splay],
  [...C_HEAD, "..yynnnnyy..", ".yyyyylyyyys", ".yyyyylyyy..", ".yyyyylyyy..", ".syyyylyyy..", ...C_LEGS.stand],
  [...C_HEAD, "..yynnnnyy..", ".yyyyylyyy..", ".yyyyylyyyy.", ".yyyyylyyyys", ".syyyylyyy..", ...C_LEGS.stand],
  [B12, B12, B12, ...C_HEAD, "..yynnnnyy..", ".yyyyylyyyy.", ".yyyyylyyyy.", ".syyyylyyyy.", "..uuuuuuu.y.", ".uuu...uu.y.", ".uu.....uus.", ".rrr...rrr.."],
  C_STAND,
  [...fr(C_HEAD, { 5: "..abssssba.s", 6: "....ssss..y." }), "..yynnnnyyy.", ".yyyyylyyy..", ".yyyyylyyy..", ".yyyyylyyy..", ".syyyylyyy..", ...C_LEGS.stand],
];

// The grown-ups (14 × 20). Frames: 0–3 walk, 4 jump, 5 slip, 6 bend to
// take (hand low and forward), 7 smell (hand at the nose), 8 stand, 9 hold
// out, 10 pin (hand at the lapel).
// Granny: grey hair in a bun, a lilac coat to the knee over a white blouse,
// a brown handbag on the far arm.
const G_HEAD = ["......xx......", ".....xxxx.....", "....xxxxxx....", "....xssssx....", "....skssks....", "....ssssss....", ".....ssss....."];
const G_COAT = ["....LnssnL....", "...LLLnnLLL...", "..LLLLLdLLLL..", "..LLLLLLLLLL..", "..LLLLLdLLLL..", ".aaLLLLLLLLL..", ".aasLLLdLLLs..", "..aLLLLLLLL...", "...LLLLLLLL...", "...LLLLLLLL..."];
const G_LEGS = {
  stand: [".....s..s.....", ".....s..s.....", "....kk..kk...."],
  stride: ["....s....s....", "...s......s...", "..kk......kk.."],
  tuck: ["....s....s....", "...kk....kk...", B14],
  splay: ["...s......s...", "..s........s..", ".kk........kk."],
};
const G_ARMS_OUT = { 4: ".sLLLLLdLLLLs.", 5: "..LLLLLLLLLL..", 6: "..LLLLLdLLLL..", 7: "...LLLLLLLL..." };
const G_STAND = [...G_HEAD, ...G_COAT, ...G_LEGS.stand];
const G_WALK = [...G_HEAD, ...G_COAT, ...G_LEGS.stride];
const grownFrames = (head, coat, legs, poses) => [
  [...head, ...coat, ...legs.stand], [...head, ...coat, ...legs.stride], [...head, ...coat, ...legs.stand], [...head, ...coat, ...legs.stride],
  [...head, ...fr(coat, poses.out), ...legs.tuck],
  [...head, ...fr(coat, poses.out), ...legs.splay],
  [B14, ...head.map((r) => `.${r.slice(0, 13)}`), ...fr(coat, poses.bend).slice(0, 9), ...legs.stand],
  [...fr(head, poses.smellHead), ...fr(coat, poses.smell), ...legs.stand],
  [...head, ...coat, ...legs.stand],
  [...head, ...fr(coat, poses.hold), ...legs.stand],
  [...head, ...fr(coat, poses.pin), ...legs.stand],
];
const GRANNY = grownFrames(G_HEAD, G_COAT, G_LEGS, {
  out: G_ARMS_OUT,
  bend: { 0: ".....LnssnL...", 1: "...LLLLnnLLL..", 2: "..LLLLLLdLLLL.", 3: "..LLLLLLLLLLL.", 4: "..LLLLLLdLLLLs", 5: ".aaLLLLLLLLL..", 6: ".aaLLLLdLLLL..", 7: "..aLLLLLLLL..." },
  smellHead: { 5: "....sssssss...", 6: ".....ssssL...." },
  smell: { 0: "....LnssnLL...", 1: "...LLLnnLLL...", 2: "..LLLLLdLLL...", 4: "..LLLLLdLLL...", 6: ".aasLLLdLLL..." },
  hold: { 2: "..LLLLLdLLLLLs", 3: "..LLLLLLLLL...", 4: "..LLLLLdLLL...", 6: ".aasLLLdLLL..." },
  pin: { 2: "..LLLLLdLsLL..", 3: "..LLLLLLLLLL..", 4: "..LLLLLdLLL...", 6: ".aasLLLdLLL..." },
});
// Papa: dark hair, a navy jacket open over a white shirt, grey trousers,
// brown shoes.
const P_HEAD = ["....aaaaaa....", "...aaaaaaaa...", "...assssssa...", "....skssks....", "....ssssss....", "....ssssss....", ".....ssss....."];
const P_COAT = ["...NNNnnNNN...", "..NNNNnnNNNN..", "..NNNNnnNNNN..", "..NNNNnnNNNN..", "..NNNNnnNNNN..", "..sNNNnnNNNs..", "...NNNNNNNN...", "....wwwwww....", "....wwxxww....", "....ww..ww...."];
const P_LEGS = {
  stand: ["....ww..ww....", "....xw..xw....", "...bbb..bbb..."],
  stride: ["...ww....ww...", "..xw......xw..", ".bbb......bbb."],
  tuck: ["...ww....ww...", "..bb......bb..", B14],
  splay: ["..ww......ww..", ".xw........xw.", "bbb........bbb"],
};
const PAPA = grownFrames(P_HEAD, P_COAT, P_LEGS, {
  out: { 1: "sNNNNNnnNNNNNs", 5: "...NNNnnNNN..." },
  bend: { 0: "....NNNnnNNN..", 1: "...NNNNnnNNNN.", 2: "...NNNNnnNNNN.", 3: "...NNNNnnNNNs.", 5: "..sNNNnnNNN..." },
  smellHead: { 5: "....sssssss...", 6: ".....ssssN...." },
  smell: { 0: "...NNNnnNNNN..", 1: "..NNNNnnNNN...", 5: "..sNNNnnNNN..." },
  hold: { 1: "..NNNNnnNNNNNs", 2: "..NNNNnnNNN...", 5: "..sNNNnnNNN..." },
  pin: { 1: "..NNNNnnNsNN..", 2: "..NNNNnnNNNN..", 5: "..sNNNnnNNN..." },
});
// Where the right hand is on each frame (art px of the frame): the sprig
// stands in it.
const HANDS = {
  child: [[10, 11], [10, 11], [10, 11], [10, 11], [11, 8], [11, 8], [11, 8], [11, 10], [10, 16], [10, 11], [11, 5]],
  granny: [[11, 13], [11, 13], [11, 13], [11, 13], [12, 11], [12, 11], [13, 12], [10, 5], [11, 13], [13, 9], [9, 9]],
  papa: [[11, 12], [11, 12], [11, 12], [11, 12], [13, 8], [13, 8], [12, 11], [10, 5], [11, 12], [13, 8], [9, 8]],
};

// The sprig held upright (6 × 10): a broad leaf behind, a stem rising and
// arching right, bells hanging from one side, the lowest the largest.
// Frames: 0 fresh, 1 wet (a drop under the lowest bell), 2 snow, 3 frost.
const SPRIG0 = ["..GGG.", ".G...G", "EG.n.n", "EG.j.j", "EGn.n.", "EGj.j.", "EG.nn.", "EG.jj.", ".G....", ".G...."];
const SPRIG = [
  SPRIG0,
  fr(SPRIG0, { 8: ".G.v.." }),
  fr(SPRIG0, { 2: "nG.n.n", 3: "nG.j.j" }),
  fr(SPRIG0, { 4: "fGn.n.", 5: "fGj.j.", 6: "fG.nn.", 7: "fG.jj." }),
];
const SPRIG_FOOT = [1, 9]; // the stem's foot, in the hand

// The buttonhole sprig (2 × 5): two bells over a stem, the red bow under it.
const MARK = ["nn", "jG", ".G", "RR", ".R"];
// The mark on each frame of a figure's outlined grid: two rows under the
// collar (the first row with white and the coat colour), one pixel inside
// the coat on its front (right) side (out: that many pixels further out).
function lapelOf(frames, coat, out = 0) {
  return frames.map((f) => {
    const g = blank(f[0].length + 2, f.length + 2);
    const y = f.findIndex((r) => r.includes("n") && r.includes(coat));
    if (y < 0) return g;
    const xr = Math.min(f[y + 2].lastIndexOf(coat), f[y + 3].lastIndexOf(coat));
    return stamp(g, MARK, xr - 1 + out, y + 3);
  });
}
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const shadesOf = (frames) => shadesOn(frames, (f) => { const y = f.findIndex((r) => /sk(?:ss|s)ks/.test(r)); return y < 0 ? null : [y, f[y].indexOf("k"), f[y].lastIndexOf("k")]; });

// The seller (18 × 20), sitting on a folding stool, facing right: short
// white hair, a brown knitted cardigan with a cable stripe, a blue apron,
// a dark skirt. Frames: 0 sit, 1 hold out a sprig, 2 rub hands, 3 sprinkle,
// 4 wave, 5 standing with the stool folded under her arm, 6 sit holding an
// umbrella, 7 a hand on the bunches.
const S_HEAD = [B18, B18, "......wnnnnw......", ".....wnnnnnnw.....", ".....wssssssw.....", "......skssks......", "......ssssss......", ".......ssss......."];
const S_BODY = [".....bbbbbbbb.....", "....bbluuuulbb....", "....bbluuuulbb....", "....bbluuuulbb....", "....sbluuuulbs....", "....bbluuuuuuuuu..", ".....kkkkkkkkkkk.."];
const S_STOOL = [".....ZZZZZ...kk...", "......Z..Z...kk...", ".......ZZ....kk...", "......Z..Z...ss...", ".....Z....Z.aaa..."];
const S_SIT = [...S_HEAD, ...S_BODY, ...S_STOOL];
const SELLER = [
  S_SIT,
  dots(fr(S_SIT, { 9: "....bbluuuulbbbbs.", 12: "....sbluuuulb....." }), [[16, 8, "G"], [16, 7, "G"], [17, 7, "n"], [17, 8, "j"], [15, 6, "E"], [15, 7, "E"], [17, 6, "G"]]),
  fr(S_SIT, { 11: "....bbluussulbb...", 12: "....bbluuuulbb...." }),
  dots(fr(S_SIT, { 10: "....bbluuuulbbbs..", 12: "....sbluuuulb....." }), [[16, 9, "g"], [16, 10, "v"], [17, 11, "v"]]),
  fr(S_SIT, { 4: ".....wssssssw.s...", 5: "......skssks.b....", 6: "......ssssssb.....", 8: "....bbluuuulb.....", 12: "....sbluuuulb....." }),
  ["......wnnnnw......", ".....wnnnnnnw.....", ".....wssssssw.....", "......skssks......", "......ssssss......", ".......ssss.......", ".....bbbbbbbb.....", "....bbluuuulbbZ...", "....bbluuuulbbZ...", "....bbluuuulbbZ...", "....sbluuuulbsZ...", "....bbluuuulb.Z...", ".....uuuuuuuu.Z...", ".....kkkkkkkk.Z...", ".....kkkkkkkk.....", ".....kkkkkkkk.....", "......kk..kk......", "......kk..kk......", "......ss..ss......", ".....aaa..aaa....."],
  fr(S_SIT, { 8: ".....bbbbbbbbbs...", 12: "....sbluuuulb....." }),
  fr(S_SIT, { 11: "....bbluuuulbbb...", 12: "....sbluuuulb.bbs." }),
];
const SELLER_UMB = [14, 8]; // her hand on the shaft (frame 6)
// Her gift: the buttonhole sprig on her cardigan (an overlay on her grid).
const sellerGiftOf = (frames) => frames.map((f) => {
  const g = blank(f[0].length + 2, f.length + 2), y = f.findIndex((r) => r.includes("bbl"));
  return y < 0 ? g : stamp(g, MARK, f[y].lastIndexOf("l") + 1, y + 1);
});

// The zinc bucket (12 × 12): bunches of leaves and bells standing above the
// rim. Frames: 0 full, 1 half, 2 one last bunch, 3 empty, 4 full with snow,
// 5 full with frost, 6 half with snow, 7 half with frost, 8 the last bunch
// with snow, 9 the last bunch with frost.
const BK_BODY = ["zzzzzzzzzzzz", ".zzzzzzzzzZ.", ".ZZZZZZZZZZ.", ".zzzzzzzzzZ.", "..zzzzzzzZ..", "..ZZZZZZZZ..", "..zzzzzzzZ.."];
const BK_RIME = ["ffzzzzzzzzff", ...BK_BODY.slice(1)];
const BK_FULL = [".n..n..n..n.", "njEnjEnjEnj.", "jEGjnGEjnGE.", "EGnEjGnEjGEn", "GEjGEGjGEGEj"];
const BK_HALF = [B12, "....n..n....", "...nEnjEn...", "..jEGjEGjn..", ".EGEGEGEGEG."];
const BK_LAST = [B12, B12, ".....n......", "....nEn.....", "...EjGjE...."];
const BUCKET = [
  [...BK_FULL, ...BK_BODY],
  [...BK_HALF, ...BK_BODY],
  [...BK_LAST, ...BK_BODY],
  [B12, B12, B12, B12, ".Z........Z.", ...BK_BODY],
  [...fr(BK_FULL, { 1: "nnnnnnnnnnn.", 2: "nEGnnGEnnGE." }), ...BK_BODY],
  [...fr(BK_FULL, { 3: "fGnEjGnEjGEf", 4: "GfjGEGjGEGfj" }), ...BK_RIME],
  [...fr(BK_HALF, { 2: "...nnnjnn...", 3: "..jnGjnGjn.." }), ...BK_BODY],
  [...fr(BK_HALF, { 3: "..jfGjEGjf..", 4: ".fGEGEGEGEf." }), ...BK_RIME],
  [...fr(BK_LAST, { 3: "....nnn.....", 4: "...njGjn...." }), ...BK_BODY],
  [...fr(BK_LAST, { 4: "...fjGjf...." }), ...BK_RIME],
];

// Muguet growing on a card top (10 × 11): two separate upright pointed
// leaves, and beside them one stem arching clear to the right with its bells
// hanging from it in the open. Frames: 0 in flower, 1 picked (the leaves
// only), 2 snow on the leaf tips, 3 frost on the leaf edges.
const CLUMP0 = ["......GGG.", ".E...G.n.G", ".E..EG.jnn", "EE..EG..jj", "EE.EEG....", "EE.EEG....", "EE.EEG....", "EE.EEG....", "EE.EEG....", ".E.EEG....", "..GGGG...."];
const CLUMP = [
  CLUMP0,
  [".".repeat(10), ".E........", ".E..E.....", "EE..E.....", "EE.EE.....", "EE.EE.....", "EE.EE.....", "EE.EE.....", "EE.EE.....", ".E.EE.....", "..GGG....."],
  fr(CLUMP0, { 1: ".n...G.n.G", 2: ".E..nG.jnn" }),
  fr(CLUMP0, { 1: ".f...G.n.G", 2: ".f..fG.jnn", 3: "fE..fG..jj", 4: "fE.fEG....", 5: "fE.fEG...." }),
];

// A drinking glass on a card top (7 × 13): water two-thirds up; then the
// sprig in it.
const GLASS0 = [".......", ".......", ".......", ".......", "g.....g", "gqqqqqg", "gqqqqqg", "gvvvvvg", "ggggggg", "ggggggg", "ggggggg", "ggggggg", ".ggggg."];
const GLASS = [GLASS0, fr(GLASS0, { 0: "...GG..", 1: "..G..n.", 2: ".EG.nj.", 3: ".EGnj..", 4: "gEG...g", 5: "gEGqqqg", 6: "gqGqqqg" })];

// The basket on the grown-up's far arm at dawn (8 × 6): empty, then a few sprigs.
const BASKET0 = ["..bbbb..", ".b....b.", "lblblblb", "llllllll", "lblblblb", ".llllll."];
const BASKET = [BASKET0, fr(BASKET0, { 1: ".bnEnjb.", 2: "lEGnGEnb" })];
// The scent of the bells, rising (3 × 6): a small green curl with a white
// dot, no outline (it holds on white cards and on the sky).
const SCENT = ["..n", ".E.", "E..", ".E.", "..E", ".E."];

const ART = {
  child: { frames: CHILD, pal: PM_PAL },
  childSnow: { frames: snowOf(CHILD), ring: false, pal: PM_PAL },
  childShades: { frames: shadesOf(CHILD), ring: false, pal: PM_PAL },
  granny: { frames: GRANNY, pal: PM_PAL },
  grannySnow: { frames: snowOf(GRANNY), ring: false, pal: PM_PAL },
  grannyShades: { frames: shadesOf(GRANNY), ring: false, pal: PM_PAL },
  grannyLapel: { frames: lapelOf(GRANNY, "L"), ring: false, pal: PM_PAL },
  papa: { frames: PAPA, pal: PM_PAL },
  papaSnow: { frames: snowOf(PAPA), ring: false, pal: PM_PAL },
  papaShades: { frames: shadesOf(PAPA), ring: false, pal: PM_PAL },
  papaLapel: { frames: lapelOf(PAPA, "N", 1), ring: false, pal: PM_PAL },
  sprigHand: { frames: SPRIG, pal: PM_PAL },
  seller: { frames: SELLER, pal: PM_PAL },
  sellerGift: { frames: sellerGiftOf(SELLER), ring: false, pal: PM_PAL },
  bucket: { frames: BUCKET, pal: PM_PAL },
  clump: { frames: CLUMP, pal: PM_PAL },
  glass: { frames: GLASS, pal: PM_PAL },
  basket: { frames: BASKET, pal: PM_PAL },
  scent: { frames: [SCENT], ring: false, pal: PM_PAL },
};
const sprites = lazyArt(ART);
// Frame numbers: the child's and the grown-ups'.
const FR = {
  child: { stand: 9, jump: 4, slip: 5, hold: 6, take: 7, stoop: 8, up: 10, point: 10 },
  grown: { stand: 8, jump: 4, slip: 5, hold: 9, take: 6, bend: 6, smell: 7, pin: 10, point: 9 },
  seller: { sit: 0, give: 1, rub: 2, sprinkle: 3, wave: 4, stand: 5, umbrella: 6, hold: 7 },
};

// ---- the story's choices (pure; unit-tested)
// What the weather makes people do, in this order.
function wxOf(ctx) {
  const f = ctx.family;
  if (f === "storm") return "dash";
  if (f === "exceptional") return "pass";
  if (f === "snow") return "snow";
  if (f === "rain") return "wet";
  if (ctx.band === "freezing") return "frost";
  if (ctx.band === "hot") return "sprinkle";
  if (ctx.condition === "windy" || ctx.condition === "windy-variant") return "hold";
  return "none";
}
// The sprig's frame: wet, snow, frost, fresh.
const sprigFrame = (ctx) => (ctx.family === "rain" || ctx.family === "storm" ? 1 : ctx.family === "snow" ? 2 : ctx.band === "freezing" ? 3 : 0);
const frac = (v) => v - Math.floor(v);
// One sequence; r a chance in [0, 1). → { scene: home | pick | stall | last
// | dash, stall: full | half | last | null, giver, receiver, grown (granny |
// papa), wx, swap (the grown-up buys and gives to the child), gift (a
// sprig back to the seller), smell, lapel, glass, clumps (cards), sprig }
function plan(ctx, r = 0.5) {
  r = Math.min(0.999, Math.max(0, +r || 0));
  const wx = wxOf(ctx), ph = ctx.phase;
  const scene = wx === "dash" ? "dash" : ph === "night" ? "home" : ph === "dawn" ? "pick" : ph === "dusk" ? "last" : "stall";
  const stall = scene === "stall" ? (ph === "afternoon" ? "half" : "full") : scene === "last" ? "last" : null;
  const grown = r < 0.5 ? "granny" : "papa";
  const swap = scene === "stall" && ph === "afternoon" && wx !== "pass" && frac(r * 4) < 0.5;
  const gift = scene === "stall" && wx !== "pass" && !swap && frac(r * 16) < 0.25;
  const smell = (ctx.band === "mild" || ctx.band === "warm" || ctx.band === "hot") && wx !== "dash" && wx !== "pass";
  return {
    scene, stall, grown, wx, swap, gift, smell,
    giver: swap ? grown : "child", receiver: swap ? "child" : grown,
    lapel: !swap && ph !== "night", glass: ph === "night",
    clumps: scene === "pick" ? (frac(r * 8) < 0.5 ? 1 : 2) : 0,
    sprig: sprigFrame(ctx),
  };
}
// The bucket's frame for a plan: full, half, the last bunch; each with snow
// or frost on it in those weathers.
const BK_FRAMES = { none: [0, 1, 2], snow: [4, 6, 8], frost: [5, 7, 9] };
const bucketFrame = (P) => BK_FRAMES[P.wx === "snow" || P.wx === "frost" ? P.wx : "none"][P.stall === "last" ? 2 : P.stall === "half" ? 1 : 0];
// The seller's frame while she waits: under the umbrella, a hand on the bunches.
const sellerIdle = (P) => (P.wx === "wet" ? FR.seller.umbrella : P.wx === "hold" ? FR.seller.hold : FR.seller.sit);
// A test switch: r forces the sequence's chance.
const FORCE = { r: null };

// ---- decorations
const UMB_ROOM = 16, FRACS = [0.2, 0.55, 0.85];
const stallSize = (S) => ({ w: S.seller.w + S.bucket.w - 12, h: S.seller.h + UMB_ROOM });
// The stall: the seller on her stool facing the way customers come
// (data.face), the bucket beside her on that side, the umbrella over her in
// rain, a soft glow at her feet in fog, her gift on her cardigan.
function stallDecor(run, S, P, face) {
  const { w, h } = stallSize(S);
  return run.decorate({
    id: "premier-mai-stall", zone: "centre-top", at: 0.7, w, h, inset: 10, sink: 2,
    data: { cards: new Set(), f: sellerIdle(P), bucket: bucketFrame(P), face, gift: false, wet: P.wx === "wet" },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= 140 && c.top < innerHeight * 0.85),
    draw: (box) => {
      const dt = box.data, sp = S.seller, bk = S.bucket, flip = dt.face < 0, ctx = box.ctx || {};
      const sx = flip ? w - sp.w : 0, bx = flip ? 0 : sp.w - 12, sy = h - sp.h;
      const hx = (SELLER_UMB[0] + 1) * 2, ux = sx + (flip ? sp.w - hx - 2 : hx) - 16;
      box.el.innerHTML = (ctx.family === "fog" ? glowHtml(60, sx + sp.w / 2, h - 6) : "")
        + frameHtml(bk, dt.bucket, bx, h - bk.h, { attrs: 'data-k="bucket"' })
        + frameHtml(sp, dt.f, sx, sy, { attrs: 'data-k="seller"', flip })
        + (dt.gift ? frameHtml(S.sellerGift, dt.f, sx, sy, { attrs: 'data-k="gift"', flip }) : "")
        + (dt.wet ? imgHtml(sharedArt().umbrella, ux, Math.max(0, sy + (SELLER_UMB[1] + 1) * 2 - 32), { attrs: 'data-look="umbrella"' }) : "");
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
    leave: (g) => g.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, easing: "ease-in", fill: "forwards" }).finished,
  });
}
// The card a decoration stands on now (its live box), or null; all its cards.
const cardOf = (d) => { const b = firstBox(d); return b ? b.card.el : null; };
const cardsOf = (d) => boxesOf(d).map((b) => b.card.el);
// The seller's frame (and her gift's), now and on every redraw.
function sellerTo(st, S, f) {
  const d = st.stall, b = firstBox(d);
  if (!d || d.dead) return;
  d.data.f = f;
  if (!b) return;
  setFrame(b.el.querySelector('[data-k="seller"]'), S.seller, f);
  setFrame(b.el.querySelector('[data-k="gift"]'), S.sellerGift, f);
}
function bucketTo(st, S, f) {
  const d = st.stall, b = firstBox(d);
  if (!d || d.dead) return;
  d.data.bucket = f;
  if (b) setFrame(b.el.querySelector('[data-k="bucket"]'), S.bucket, f);
}
// Muguet clumps on one or two card tops (dawn); picked ones keep their leaves.
function woodsDecor(run, S, ctx, n) {
  const sp = S.clump;
  return run.decorate({
    id: "premier-mai-woods", zone: "top", h: sp.h, inset: 14, sink: 2,
    data: { cards: new Set(), picked: new Map() },
    pick: (cards, d) => keepChoice(cards, d.data.cards, n, (c) => c.width >= 120 && c.top < innerHeight * 0.85),
    draw: (box) => {
      const c = box.ctx || ctx, base = c.family === "snow" ? 2 : c.band === "freezing" ? 3 : 0, wind = windOf(c);
      const picked = box.data.picked.get(box.card.el) || new Set();
      box.el.innerHTML = FRACS.map((u, i) => frameHtml(sp, picked.has(i) ? 1 : base, Math.round(u * (box.w - sp.w)), 0, { attrs: `data-k="${i}"`, foot: true })).join("");
      if (wind >= 2) for (const el of box.el.children) sway(el, wind, { k: 0.8, origin: "50% 100%" });
    },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" }),
  });
}
// The clumps still in flower on a card, in viewport px: [{ i, x, box }].
function clumpsOn(d, el, S) {
  const box = boxesOf(d).find((b) => b.card.el === el);
  if (!box) return [];
  const picked = d.data.picked.get(el) || new Set();
  return FRACS.map((u, i) => ({ i, x: box.x + Math.round(u * (box.w - S.clump.w)) + S.clump.w / 2, box })).filter((c) => !picked.has(c.i));
}
function pickClump(run, d, c, ctx) {
  const el = c.box.card.el;
  if (!d.data.picked.has(el)) d.data.picked.set(el, new Set());
  d.data.picked.get(el).add(c.i);
  DECOR.redraw(d);
  if (ctx.family === "rain") puff(run, c.x, c.box.y + 6, { n: 2, spread: 4, colour: PM_PAL.v, dy: 6, parent: d.g });
}
// A glass of water on a card (night).
function glassDecor(run, S) {
  const sp = S.glass;
  return run.decorate({
    id: "premier-mai-glass", zone: "centre-top", at: 0.3, w: sp.w, h: sp.h, inset: 10, sink: 2,
    data: { cards: new Set(), f: 0 },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, (c) => c.width >= 100 && c.top < innerHeight * 0.85),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0); },
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 600, easing: "ease-out" }),
  });
}

// ---- the people
const KINDS = {
  child: { umbrella: [4, -14], mouth: [6, 12] },
  granny: { umbrella: [6, -12], mouth: [6, 12] },
  papa: { umbrella: [6, -12], mouth: [6, 12] },
};
// The shared looks, the sprig in the hand (shown when held), the lapel
// strip (hidden until pinned), the basket at dawn.
function dressAs(run, S, kind, look, P, o = {}) {
  return (el, a) => {
    a.kind = kind;
    a.fr = kind === "child" ? FR.child : FR.grown;
    a.hands = HANDS[kind];
    if (kind !== "child") {
      a.lapel = run.wear(el, S[`${kind}Lapel`], null, null, "lapel");
      a.lapel.style.opacity = "0";
      if (o.basket) a.basket = wearFrame(el, S.basket, -6, 26, "basket", 0);
    }
    a.sprig = wearFrame(el, S.sprigHand, 0, 0, "sprig", P.sprig);
    a.sprig.style.opacity = o.holding ? "1" : "0";
    LOOKS.dress(run, el, look, { umbrella: KINDS[kind].umbrella, strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, glow: 80, mouth: KINDS[kind].mouth });
  };
}
// The sprig follows the hand of the frame shown.
function placeSprig(a, f) {
  const i = f === -1 ? 0 : typeof f === "object" ? f.from : f, h = a.hands && a.hands[i];
  if (!a.sprig || !h) return;
  a.sprig.style.left = `${(h[0] + 1 - SPRIG_FOOT[0] - 1) * 2}px`;
  a.sprig.style.top = `${(h[1] + 1 - SPRIG_FOOT[1] - 1) * 2 + 2}px`;
}
const held = (run, a, on, ms = 250) => {
  if (!a.sprig) return;
  run.fx(a.sprig, [{ opacity: on ? 0 : 1 }, { opacity: on ? 1 : 0 }], { duration: ms, fill: "forwards" });
  a.sprig.style.opacity = on ? "1" : "0";
};

const GAP = 30;
// data-sf-actor names, written as name: "…" (the shared self-test check reads them so)
const WHO = { child: { name: "child" }, grown: { name: "grown-up" } };
// One sequence on the cards (or along the bottom edge without them).
async function scene(run, st, S, ctx, P, side) {
  const look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1;
  const speed = (ctx.phase === "night" && ctx.rising === true ? 55 : 66) * k, cycle = 480 / k;
  const stEl = P.stall ? cardOf(st.stall) : null, glEl = P.glass ? cardOf(st.glass) : null;
  const woods = P.scene === "pick" ? cardsOf(st.woods) : [];
  // the woods cards still in flower first
  const flower = woods.filter((el) => clumpsOn(st.woods, el, S).length), wood = flower.length ? flower : woods;
  let legs = null;
  if (stEl) legs = routeVia(run, { side, max: 4, score: (L) => { const i = legOnCard(L, stEl); return i < 0 ? 0 : i < L.length - 1 ? 2 : 1; }, enough: 2 });
  else if (glEl || wood.length) legs = routeVia(run, { side, max: 4, want: new Set(glEl ? [glEl] : wood) });
  else legs = routeVia(run, { side, max: 4 });
  // no route over the scene's card: one leg across it
  const need = stEl || glEl || wood[0];
  if (need && legs && legOnCard(legs, need) < 0 && !(wood.length && legs.some((g) => wood.includes(g.c.el)))) {
    const c = DECOR.forPass(run.owner).find((q) => q.el === need);
    if (c) legs = [cardLeg(c, side, 26)];
  }
  const quick = P.wx === "dash" ? 400 : P.wx === "pass" ? 600 : 0;
  return castPass(run, { side, legs, speed, cycle, stand: 0, halt: (C) => C.actors.forEach((a) => C.pose(a, 4)) }, async (C, route) => {
    const pose0 = C.pose;
    C.pose = (a, f, d) => { pose0(a, f, d); placeSprig(a, f); };
    const edge = !route, R = route || [edgeLeg(side, 24)], last = R.length - 1;
    const kid = C.actor(S.child, WHO.child.name, { dress: dressAs(run, S, "child", look, P) });
    const big = C.actor(S[P.grown], WHO.grown.name, { dress: dressAs(run, S, P.grown, look, P, { basket: P.scene === "pick" }) });
    big.el.dataset.kind = P.grown;
    const giver = P.swap ? big : kid, recv = P.swap ? kid : big;
    let slipped = !look.slip;
    // into the scene: dropped on a card, or placed off the screen's edge
    const enter = (a, i, x, d) => {
      a.leg = i;
      if (edge) { C.place(a, x, R[i].y, d); C.pose(a, 0, d); return Promise.resolve(!C.halted && !run.dead); }
      return C.drop(a, R[i], x, d);
    };
    const walk = async (a, g, x) => {
      if (!slipped && a === kid && Math.abs(x - a.x) > 140) {
        slipped = true;
        const d = Math.sign(x - a.x), x1 = a.x + d * Math.abs(x - a.x) * 0.35;
        if (!(await C.walk(a, g, x1))) return false;
        C.pose(a, a.fr.slip, d);
        a.x = onLeg(g, a.x + d * 30);
        if (!(await C.move(a.el, [C.at(a, x1, a.y), C.at(a, a.x, a.y)], 650, "ease-out"))) return false;
        if (!(await C.wait(200))) return false;
      }
      return C.walk(a, g, x);
    };
    // along the route from the leg it is on to x on leg i
    const go = async (a, i, x) => {
      while (a.leg < i) {
        const g = R[a.leg], n = R[a.leg + 1];
        if (!(await walk(a, g, g.x1))) return false;
        if (!(await C.jump(a, n.x0, n.y, 30 + 0.15 * Math.abs(n.x0 - g.x1)))) return false;
        C.land(a, n);
        a.leg++;
      }
      return walk(a, R[i], onLeg(R[i], x));
    };
    // to a spot from trailSpot (never back onto a leg already left)
    const goSpot = (a, sp) => (sp.leg < a.leg ? walk(a, R[a.leg], R[a.leg].x0) : go(a, sp.leg, sp.x));
    const leave = async (a) => (await go(a, last, R[last].x1)) && (edge || C.exit(a, legDir(R[last])));
    const both = (ms = 400) => Promise.all([leave(recv), C.wait(ms).then((ok) => ok && leave(giver))]);
    // the hand-over: giver holds it out, the receiver takes it; a grown-up
    // smells it (mild and warmer) and pins it on the lapel, the child holds it up
    const give = async (g, r, o = {}) => {
      const d = Math.sign(r.x - g.x) || 1;
      if (!(await C.hold([[g, g.fr.hold, d], [r, r.fr.take, -d]], o.quick || 900))) return false;
      held(run, g, false);
      held(run, r, true);
      if (o.quick) return true;
      C.pose(g, g.fr.stand, d);
      if (r === kid) return C.hold([[r, r.fr.up, -d]], 900);
      if (o.smell) {
        C.pose(r, r.fr.smell, -d);
        rise(run, r.el, S.scent, r.w / 2 - d * 8, 10, { up: 22, ms: 1600 });
        if (!(await C.wait(900))) return false;
      }
      if (o.lapel && r.lapel) {
        C.pose(r, r.fr.pin, -d);
        run.fx(r.lapel, [{ opacity: 0 }, { opacity: 1 }], { duration: 500, fill: "forwards" });
        r.lapel.style.opacity = "1";
        held(run, r, false, 400);
        if (!(await C.wait(700))) return false;
      }
      C.pose(r, r.fr.stand, -d);
      return C.wait(300);
    };
    const opts = { quick, smell: P.smell, lapel: P.lapel };
    // receiver ahead to mx on leg m, giver GAP behind it holding the sprig, then the hand-over
    const together = async (m, mx) => {
      const g0 = R[0], d0 = legDir(g0);
      held(run, giver, true, 1);
      if (!(await enter(recv, 0, g0.x0, d0))) return false;
      const ok = await Promise.all([go(recv, m, mx), C.wait(edge ? 900 : 600).then((v) => v && enter(giver, 0, g0.x0, d0)).then((v) => v && goSpot(giver, trailSpot(R, m, mx, GAP)))]);
      if (!ok.every(Boolean)) return false;
      return give(giver, recv, opts);
    };
    const mid = (g) => (g.x0 + g.x1) / 2;

    // night: given, then into the glass of water
    if (P.scene === "home" || (P.scene === "dash" && P.glass)) {
      const kg = edge ? -1 : legOnCard(R, glEl), gb = kg >= 0 ? firstBox(st.glass) : null;
      const dg = kg >= 0 ? legDir(R[kg]) : 1, gx = gb ? gb.x + gb.w / 2 : 0;
      // the hand-over half way (no glass on the way), else 60 px or more
      // before the glass, on the leg before it, or past it when neither has room
      let m = 0, mx = mid(R[0]);
      if (gb) {
        const at = gx - dg * 60;
        if ((at - R[kg].x0) * dg >= GAP) [m, mx] = [kg, at];
        else if (kg > 0) [m, mx] = [kg - 1, mid(R[kg - 1])];
        else [m, mx] = [kg, onLeg(R[kg], gx + dg * (60 + GAP))];
      }
      if (!(await together(m, mx))) return;
      if (gb && kg >= recv.leg) {
        // the receiver at the glass, the giver GAP behind on the side they come from
        const a = recv.leg < kg ? dg : Math.sign(gx - recv.x) || dg, rx = onLeg(R[kg], gx - a * 16);
        const sp = a === dg ? trailSpot(R, kg, rx, GAP) : { leg: kg, x: onLeg(R[kg], rx - a * GAP) };
        const ok = await Promise.all([go(recv, kg, rx), C.wait(500).then((v) => v && goSpot(giver, sp))]);
        if (!ok.every(Boolean)) return;
        if (!(await C.hold([[recv, recv.fr.take, a]], quick || 900))) return;
        held(run, recv, false, 200);
        st.glass.data.f = 1;
        DECOR.redraw(st.glass);
        if (!(await C.hold([[recv, recv.fr.stand, a], [giver, giver.fr.stand, a]], ctx.rising === true ? 1000 : 800))) return;
      }
      await both();
      return;
    }
    // dawn: picking on the card tops (a card still in flower), the first sprig given
    if (P.scene === "pick") {
      const kc = edge ? -1 : R.findIndex((g) => g.c && woods.includes(g.c.el) && clumpsOn(st.woods, g.c.el, S).length);
      const list = kc >= 0 ? clumpsOn(st.woods, R[kc].c.el, S) : [];
      if (!list.length) { if (await together(Math.min(1, last), mid(R[Math.min(1, last)]))) await both(); return; }
      const d = legDir(R[kc]), sorted = list.sort((p, q) => d * (p.x - q.x)), c1 = sorted[0], c2 = sorted[1] || null;
      if (!(await enter(big, 0, R[0].x0, legDir(R[0])))) return;
      const ok = await Promise.all([
        go(big, kc, c2 ? c2.x - d * 14 : c1.x + d * 40),
        C.wait(700).then((v) => v && enter(kid, 0, R[0].x0, legDir(R[0]))).then((v) => v && go(kid, kc, c1.x - d * 12)),
      ]);
      if (!ok.every(Boolean)) return;
      if (!(await C.hold([[kid, kid.fr.stoop, d], [big, big.fr.stand, d]], 700))) return;
      pickClump(run, st.woods, c1, ctx);
      held(run, kid, true);
      if (!(await C.hold([[kid, kid.fr.stand, d]], 500))) return;
      if (c2) {
        if (!(await C.hold([[big, big.fr.bend, d]], 900))) return;
        pickClump(run, st.woods, c2, ctx);
        if (big.basket) setFrame(big.basket, S.basket, 1);
        C.pose(big, big.fr.stand, -d);
      }
      if (!(await go(kid, kc, big.x - d * GAP))) return;
      if (!(await give(kid, big, opts))) return;
      await both();
      return;
    }
    // the stall: the buyer gets a sprig from the seller, then gives it on
    const ks = edge || !stEl || quick ? -1 : legOnCard(R, stEl);
    if (ks < 0 || !firstBox(st.stall)) {
      const m = Math.min(ks >= 0 ? ks + 1 : 1, last);
      if (await together(m, mid(R[m]))) await both();
      return;
    }
    const buyer = giver, L = R[ks], d = legDir(L), dt = st.stall.data, seller = (f) => sellerTo(st, S, f);
    // she faces the buyer's way: turned only while her box is faded out
    if (dt.face !== -d) {
      const b = firstBox(st.stall);
      b.el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 300, fill: "forwards" });
      const ok = await C.wait(320);
      dt.face = -d;
      DECOR.redraw(st.stall);
      const nb = firstBox(st.stall);
      if (nb) nb.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 400, easing: "ease-out" });
      if (!ok || !nb) return;
    }
    const box = firstBox(st.stall), bx = onLeg(L, d > 0 ? box.x - 16 : box.x + box.w + 16);
    if (!(await enter(buyer, 0, R[0].x0, legDir(R[0])))) return;
    if (!(await go(buyer, ks, bx))) return;
    // what the weather has her do first
    const first = P.wx === "sprinkle" ? FR.seller.sprinkle : P.wx === "frost" || ctx.band === "cold" ? FR.seller.rub : P.wx === "snow" ? FR.seller.hold : ctx.band === "warm" ? FR.seller.wave : null;
    if (first != null) {
      seller(first);
      if (first === FR.seller.sprinkle || first === FR.seller.hold) {
        const cx = box.x + (dt.face > 0 ? S.seller.w - 12 + S.bucket.w / 2 : S.bucket.w / 2);
        puff(run, cx, box.y + box.h - S.bucket.h + 4, { n: 4, spread: 10, colour: first === FR.seller.sprinkle ? PM_PAL.v : "#ffffff", dy: 4, parent: st.stall.g });
      }
      if (!(await C.hold([[buyer, buyer.fr.stand, d]], 800))) return;
    }
    if (!(await C.hold([[buyer, buyer.fr.point, d]], 600))) return;
    seller(FR.seller.give);
    if (!(await C.wait(900))) return;
    const lastOne = P.stall === "last";
    if (lastOne) {
      bucketTo(st, S, 3);
      st.stall.going = true; // her last: the next sequence brings a new stall
    }
    held(run, buyer, true);
    seller(FR.seller.wave);
    if (!(await C.hold([[buyer, buyer.fr.take, d]], 600))) return;
    // the child gives this sprig to the seller, and she hands over another
    if (P.gift && buyer === kid && !dt.gift) {
      if (!(await C.hold([[kid, kid.fr.hold, d]], 700))) return;
      held(run, kid, false, 200);
      dt.gift = true;
      DECOR.redraw(st.stall);
      if (!(await C.wait(600))) return;
      seller(FR.seller.give);
      if (!(await C.wait(700))) return;
      held(run, kid, true);
      seller(FR.seller.wave);
      if (!(await C.hold([[kid, kid.fr.take, d]], 500))) return;
    }
    // at dusk she stands up with her stool once the buyer is clear, and goes
    const gone = st.stall;
    const standUp = () => {
      if (!lastOne || gone.dead) return;
      sellerTo({ stall: gone }, S, FR.seller.stand);
      run.later(2000, () => { if (!gone.dead) DECOR.retire(gone); });
    };
    if (!lastOne) seller(sellerIdle(P));
    // the receiver meets the buyer on the next leg, or past the stall; with
    // no room past it (under 70 px), before it, coming from the buyer's side
    const room = (L.x1 - (d > 0 ? box.x + box.w : box.x)) * d;
    if (ks === last && room < 70) {
      standUp();
      const sp = trailSpot(R, ks, bx, GAP);
      if (!(await C.wait(300)) || !(await enter(recv, sp.leg, R[sp.leg].x0, legDir(R[sp.leg]))) || !(await go(recv, sp.leg, sp.x))) return;
    } else {
      const m = ks < last ? ks + 1 : ks, dm = legDir(R[m]);
      const mx = m === ks ? (d > 0 ? (box.x + box.w + L.x1) / 2 : (box.x + L.x1) / 2) : mid(R[m]);
      const ok = await Promise.all([
        go(buyer, m, mx - dm * GAP / 2).then((v) => { if (v) standUp(); return v; }),
        C.wait(200).then((v) => v && enter(recv, m, R[m].x1, -dm)).then((v) => v && go(recv, m, onLeg(R[m], mx + dm * GAP / 2))),
      ]);
      if (!ok.every(Boolean)) return;
    }
    if (!(await give(buyer, recv, opts))) return;
    await both();
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  const st = run.pm || (run.pm = { step: 0 });
  const step = st.step++, side = step % 2 ? -1 : 1;
  const P = plan(ctx, FORCE.r != null ? FORCE.r : Math.random());
  const drop = (key) => { if (st[key] && !st[key].dead) DECOR.retire(st[key]); st[key] = null; };
  // what this sequence does not use leaves; what it uses is made (or set to the plan)
  if (!P.stall) drop("stall");
  if (P.scene !== "pick") drop("woods");
  if (!P.glass || (st.glass && st.glass.data.f)) drop("glass"); // a fresh glass each night sequence
  if (P.stall) {
    const d = st.stall;
    if (!d || d.dead || d.leaving || d.going) { drop("stall"); st.stall = stallDecor(run, S, P, -side); }
    else {
      Object.assign(d.data, { f: sellerIdle(P), bucket: bucketFrame(P), wet: P.wx === "wet" });
      DECOR.redraw(d);
    }
  }
  if (P.scene === "pick") {
    const d = st.woods;
    if (d && !d.dead && cardsOf(d).every((el) => clumpsOn(d, el, S).length < 2)) drop("woods"); // all picked: new ones grow
    if (!st.woods || st.woods.dead) st.woods = woodsDecor(run, S, ctx, P.clumps);
  }
  if (P.glass && (!st.glass || st.glass.dead)) st.glass = glassDecor(run, S);
  if (!(await run.settle(1500))) return;
  await scene(run, st, S, ctx, P, side);
  await run.sleep(1400);
}

defineSeason({
  id: "premier-mai-fr",
  name: "Le 1er mai",
  since: "0.2.6",
  about: "On 1 May the French give each other a sprig of lily of the valley for luck. For this one day anyone may sell the flower in the street.",
  cultures: ["france"],
  region: "nationwide",
  date: DATE.fixed(5, 1),
  // The street sale is allowed on 1 May only, before or after it is not.
  parts: { lead: { days: 0 }, after: { days: 0 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the child with the sprig", select: '[data-sf-actor="child"]' },
    decor: { name: "the muguet seller", id: "premier-mai-stall", min: 1 },
  },
  internals: {
    ART, sprites, PM_PAL, CHILD, GRANNY, PAPA, SPRIG, BUCKET, SELLER, CLUMP, GLASS, BASKET, SCENT, MARK, HANDS, FR,
    lapelOf, plan, wxOf, sprigFrame, bucketFrame, sellerIdle, FORCE,
  },
});
} // end of the show's own code
}

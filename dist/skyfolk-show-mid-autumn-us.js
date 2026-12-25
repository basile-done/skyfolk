// Skyfolk 0.3.3, show file "mid-autumn-us": built from src/seasons/mid-autumn-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "mid-autumn-us";
export const helpers = ["diary","props","route","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, breath, cast, castPass, cell, defineSeason, diaryMark, diaryOf, dots, evening, fadeIn, fadeOut, firstBox, fr, frameHtml, grid, lampsLit, lazyArt, line, midAutumn, onCardEl, out, pickCard, propLeg, puff, px, routeStepIn, routeStepOut, setFrame, shadesOn, shown, snowTop, stamp, steadyGlowHtml, sway, sweat, tint, wearFrame, windOf } = K;
{ // the show's own code
// mid-autumn-us: Mid-Autumn Festival in the United States, one night (15th day of the 8th Chinese month): quiet preparation by day, children carrying lit lanterns in a line at dusk, a family outdoors cutting a mooncake into wedges in the evening
//
// One table on one card: two posts with three paper lanterns on a string, a
// family behind it, a mooncake on a plate. From the research (Chinese and
// Vietnamese American families): the family outdoors under the full moon
// shares a mooncake cut into wedges, children carry lit lanterns in a line
// through the dark, lanterns of many shapes and a five-pointed star. The
// moon is the dashboard's own sky. Everything before dusk, the lanterns at
// the table, the order of the walkers and the weather are the show's own.
//
// The story by time of day (plan() decides, from the phase alone, plus one
// mark: the cake is cut):
//   small hours: the bare table, lanterns dark, one grown-up looking at the
//     sky; a neighbour walks past. No children.
//   dawn: the cloth is on; a grandparent carries plates in.
//   morning: plates laid; a grown-up and a child try the lanterns.
//   afternoon: the whole mooncake stands ready; the two walk past.
//   dusk: lanterns lit; four children walk in a line, the star first.
//   evening: the family at the table cuts the cake and hands a wedge to the
//     child, then a line of three children passes. Seen once, the cake stays
//     cut and the wedges are shared.
// Weather changes what is worn and the table's cover, never the custom.

// ---- art
const MA_PAL = {
  ...PAL,
  H: "#241c1e", i: "#c4c6cc", m: "#7b3f6e", j: "#2f7f7a", z: "#d9762b", q: "#3d68a8", f: "#4c8a3f", c: "#c0392b", t: "#3a3a46", // hair, grey hair, plum, teal, orange, blue, green, red, trousers
  1: "#7a4c28", 2: "#9a6a3c", 3: "#f1e7ca", 4: "#cbb98f", 5: "#e8eef4", 6: "#8fa3ba", // wood, cloth and its fold, plate and its edge
  A: "#e3a94c", B: "#b9732a", L: "#f8d690", F: "#5e2413", G: "#d5dde4", // cake top, side, rim, filling; the knife
  R: "#d8342a", Q: "#8c201a", X: "#ff6a45", O: "#e07b1c", N: "#96500f", Z: "#ffab33", Y: "#c99c22", E: "#ffe36b", // lanterns: red, orange, yellow, dark then lit
  U: "#566f90", V: "#7d97b8", // the table's umbrella
};
const STAND = 5, LOOK = 6;

// Walkers facing right. H hair, s skin, k eye, C top, L trousers, T shoes.
// Frames: walk 0-3, jump 4, stand 5, look up 6. The front hand: adults (9, 9),
// children (8, 7).
const AD_TOP = ["....HHHH....", "...HHHHHH...", "...HHsssss..", "...Hssssks..", "...HHsssss..", ".....sss....",
  "...CCCCCC...", "..CCCCCCCC..", "..CCCCCCCC..", "..sCCCCCCs..", "...CCCCCC...", "...LLLLLL..."];
const AD_UP = fr(AD_TOP, { 1: "...HHHHHHs..", 2: "...HHHsssk..", 3: "...HHsssss..", 4: "....HHsss..." });
const AD_LEGS = [
  ["...LL..LL...", "..LL....LL..", "..LL....LL..", ".LL......LL.", ".LL......LL.", ".TT......TTT"],
  ["....LLLL....", "....LLL.....", "....LL......", "....LL......", "....LL......", "....TTT....."],
  ["...LL..LL...", "...LL...LL..", "..LL.....LL.", "..LL.....LL.", "..LL.....LL.", "..TT.....TTT"],
  ["....LLLL....", ".....LL.....", ".....LL.....", ".....LL.....", ".....LL.....", ".....TTT...."],
  ["..LL...LL...", ".LL.....LL..", ".TT......TT.", "............", "............", "............"],
  ["....LL.LL...", "....LL.LL...", "....LL.LL...", "....LL.LL...", "....LL.LL...", "....TTTTTT.."],
];
const ADULT = [...[0, 1, 2, 3, 4, 5].map((i) => [...AD_TOP, ...AD_LEGS[i]]), [...AD_UP, ...AD_LEGS[5]]];
const KID_TOP = ["...HHHH...", "..HHHHHH..", "..HHsssss.", "..Hssssks.", "...sssss..", "...CCCCC..", "..CCCCCCC.", "..sCCCCCs.", "...CCCCC..", "...LLLLL.."];
const KID_UP = fr(KID_TOP, { 1: "..HHHHHHs.", 2: "..HHHsssk.", 3: "..HHsssss.", 4: "...HHsss.." });
const KID_LEGS = [
  ["..LL..LL..", ".LL....LL.", ".LL....LL.", "LL......LL", "TT......TT"],
  ["...LLLL...", "...LLL....", "...LL.....", "...LL.....", "...TTT...."],
  ["..LL..LL..", "..LL...LL.", ".LL....LL.", ".LL....LL.", ".TT....TTT"],
  ["...LLLL...", "....LL....", "....LL....", "....LL....", "....TTT..."],
  [".LL...LL..", "LL.....LL.", "TT.....TT.", "..........", ".........."],
  ["...LL.LL..", "...LL.LL..", "...LL.LL..", "...LL.LL..", "...TTTTTT."],
];
const KID = [...[0, 1, 2, 3, 4, 5].map((i) => [...KID_TOP, ...KID_LEGS[i]]), [...KID_UP, ...KID_LEGS[5]]];
const cast = (frames, H, C, L) => tint(frames, { H, C, L, T: "k" });
// Hair and top of who walks and who sits. The neighbour is not one of the
// family: brown hair and a green top no seated figure has.
const WEAR = {
  grandparent: ["i", "m"], neighbour: ["b", "e"], kid0: ["H", "c"], kid1: ["H", "q"], kid2: ["H", "f"], kid3: ["H", "z"],
};
const SEAT_WEAR = { gp: ["i", "m"], par: ["H", "j"], kid: ["H", "z"] };
const PEOPLE = Object.fromEntries(Object.entries(WEAR).map(([k, [H, C]]) => [k, cast(k.startsWith("kid") ? KID : ADULT, H, C, "t")]));
// Dark glasses on each frame's eye, found in the head's rows only (the
// shoes are dark too), on the ringed sprite's grid.
const shadesOf = (frames, head) => shadesOn(frames, (f) => {
  for (let y = 0; y < head; y++) { const x = f[y].indexOf("k"); if (x > 0) return [y, x - 1, x + 1]; }
  return null;
});

// Seated behind the table, facing out. Frames: level, head tipped up, a
// wedge at the mouth, both arms forward (the parent at the cake).
const BUST = ["...HHHH...", "..HHHHHH..", "..HssssH..", "..skssks..", "..ssssss..", "...ssss...", ".CCCCCCCC.", "CCCCCCCCCC", "CCCCCCCCCC", "sCCCCCCCCs", "sCCCCCCCCs", ".CCCCCCCC.", ".CCCCCCCC."];
const bust = (b) => [
  b,
  fr(b, { 1: "..HssssH..", 2: "..skssks..", 3: "..ssssss.." }),
  fr(b, { 4: "..sssssAA.", 5: "...ssssssA", 6: ".CCCCCCCss", 7: "CCCCCCCCCC", 9: "sCCCCCCCC.", 10: "sCCCCCCCC." }),
  fr(b, { 9: "CCssCCssCC", 10: "CCCCCCCCCC" }),
];
// (A, the wedge at the mouth, is kept: tint leaves out a letter its map does not name)
const seat = (frames, [H, C]) => tint(frames, { H, C, A: "A" });
const SEATS = { gp: seat(bust(BUST), SEAT_WEAR.gp), par: seat(bust(BUST), SEAT_WEAR.par) };
const KID_BUST = ["..HHHH..", ".HHHHHH.", ".HssssH.", ".skssks.", "..ssss..", ".CCCCCC.", "CCCCCCCC", "sCCCCCCs", ".CCCCCC.", ".CCCCCC."];
SEATS.kid = seat([KID_BUST, fr(KID_BUST, { 1: ".HssssH.", 2: ".skssks." }), fr(KID_BUST, { 4: "..sssAA.", 5: ".CCCCCsA" })], SEAT_WEAR.kid);

// The mooncake, seen a little from above: a low round cake with a scalloped
// rim and a plain top. Frames: whole, one cut, quartered, the wedges eased
// apart, one wedge gone (to the child's place).
function cakeRows() {
  const W = 22, H = 10, inside = (x, y, cy) => ((x - 10.5) / 11) ** 2 + ((y - cy) / 3.6) ** 2 <= 1;
  return Array.from({ length: H }, (_, y) => Array.from({ length: W }, (_, x) => {
    if (inside(x, y, 3)) return !inside(x - 1, y, 3) || !inside(x + 1, y, 3) || !inside(x, y - 1, 3) || !inside(x, y + 1, 3) ? (x % 2 ? "L" : "A") : "A";
    return inside(x, y, 4.5) || inside(x, y, 6) ? "B" : ".";
  }).join(""));
}
const CAKE = (() => {
  const base = cakeRows();
  const place = (rows) => stamp(blank(26, 13), rows, 2, 1);
  const cutV = base.map((r) => r.split("").map((c, x) => (c !== "." && (x === 10 || x === 11) ? "F" : c)).join(""));
  const cutVH = cutV.map((r, y) => (y === 3 ? r.replace(/[^.]/g, "F") : r));
  // the four wedges, moved apart, their cut faces showing the filling
  const eased = (gone) => {
    const g = Array.from({ length: 13 }, () => Array(26).fill("."));
    base.forEach((r, y) => [...r].forEach((c, x) => {
      const right = x > 10, front = y > 3;
      if (c === "." || (gone && right && front)) return;
      const face = x === 10 || x === 11 || y === 3 || y === 4;
      g[y + (front ? 2 : 0)][x + 2 + (right ? 1 : -1)] = face ? "F" : c;
    }));
    return g.map((r) => r.join(""));
  };
  return [place(base), place(cutV), place(cutVH), eased(false), eased(true)];
})();
const WEDGE = [".....AL.", "...AAAL.", ".AAAAAL.","FFFFFFL.", "FFFFFFB."];
const PLATE = ["...55555555555555555555...", ".555555555555555555555555.", "55555555555555555555555555", "66555555555555555555555566", "..666666666666666666666...."].map((r) => r.slice(0, 26));
const SAUCER = [".555555.", "55555555", ".666666."];
const KNIFE = ["GGGGG111", "GGGG...."];
const HAND = [".ss.", "ssss", ".11.", ".GG.", ".GG.", ".GG.", "..G."];
const tableRows = (cloth) => Array.from({ length: 10 }, (_, y) => {
  if (y < 4) return (cloth ? "3" : "2").repeat(52);
  if (cloth) return y < 8 ? "3333344444".repeat(6).slice(0, 52) : "..11" + ".".repeat(44) + "11..";
  return y < 5 ? "1".repeat(52) : "..11" + ".".repeat(44) + "11..";
});
const TABLE = [tableRows(false), tableRows(true)];
const POSTS = Array.from({ length: 33 }, (_, y) => Array.from({ length: 60 }, (_, x) => {
  if (x <= 1 || x >= 58) return y === 0 ? "1" : "2";
  return y === (x > 14 && x < 46 ? 2 : 1) ? "k" : ".";
}).join(""));
const CANOPY = Array.from({ length: 10 }, (_, y) => Array.from({ length: 52 }, (_, x) => {
  const half = [7, 13, 18, 21, 23, 25, 26, 26, 26][y] || 26, d = Math.abs(x - 25.5);
  if (y === 9) return x % 8 < 3 ? "U" : ".";
  return d <= half ? (Math.floor(x / 8) % 2 ? "V" : "U") : ".";
}).join(""));
const SNOW = Array.from({ length: 34 }, (_, y) => Array.from({ length: 60 }, (_, x) => {
  if ((x <= 1 || x >= 58) && y === 0) return "n";
  if (y === (x > 14 && x < 46 ? 1 : 0) && x % 5 < 3) return "n";
  return y === 23 && x > 5 && x < 55 && x % 7 < 4 ? "n" : ".";
}).join(""));
const DROP = [".v.", "vvv", ".v."];
const PLATES = [".55555.", "6666666", ".55555.", "6666666"];
// Lantern bodies: A paper, E ribs, K the dark caps. [dark, lit] per colour.
const ROUND = ["..KKK..", ".AAAAA.", "AAEAEAA", "AAEAEAA", "AAEAEAA", ".AAAAA.", "..KKK.."];
const DRUM = [".KKKKK.", "AEAEAEA", "AEAEAEA", "AEAEAEA", "AEAEAEA", "AEAEAEA", "AEAEAEA", ".KKKKK."];
const TUBE = [".KKK.", "AAAAA", "AEEEA", "AAAAA", "AEEEA", "AAAAA", "AEEEA", "AAAAA", ".KKK."];
const STAR = ["......A......", ".....AEA.....", ".....AEA.....", "AAAAAEEEAAAAA", ".AEEEEEEEEEA.", "..AEEEEEEEA..", "...AEEEEEA...", "...AEEEEEA...", "..AEEAAAEEA..", "..AEA...AEA..", ".AA.......AA."];
const paper = (shape, dark, lit) => [tint([shape], { A: dark[0], E: dark[1], K: "k" })[0], tint([shape], { A: lit[0], E: lit[1], K: "k" })[0]];
const HUNG = { red: paper(ROUND, ["Q", "R"], ["X", "Z"]), orange: paper(DRUM, ["N", "O"], ["Z", "E"]), yellow: paper(TUBE, ["Y", "N"], ["E", "Z"]) };
// Carried: the lantern at the top of a short slanting stick held at its foot.
function onStick(frames, dx) {
  return frames.map((b) => {
    const w = Math.max(13, b[0].length + dx), h = b.length, g = stamp(blank(w, h + 6), b, dx, 0);
    const mid = dx + Math.floor(b[0].length / 2);
    return dots(g, Array.from({ length: 6 }, (_, i) => [Math.round(mid * (1 - (i + 1) / 6)), h + i, "1"]));
  });
}
const CARRY = {
  star: onStick(paper(STAR, ["Q", "Y"], ["X", "E"]), 0), round: onStick(HUNG.red, 3), drum: onStick(HUNG.orange, 3), tube: onStick(HUNG.yellow, 4),
};
const MA = (frames, o = {}) => ({ frames, pal: MA_PAL, ...o });
const ART = {
  ...Object.fromEntries(Object.entries(PEOPLE).flatMap(([k, f]) => [
    [k, MA(f)], [`${k}Snow`, MA(snowTop(f, { rel: true }), { ring: false })], [`${k}Shades`, MA(shadesOf(f, k.startsWith("kid") ? 5 : 6), { ring: false })],
  ])),
  // the family at the table, and snow on their heads (outdoors)
  ...Object.fromEntries(Object.entries(SEATS).flatMap(([k, f]) => [[k, MA(f)], [`${k}Snow`, MA(snowTop(f), { ring: false })]])),
  table: MA(TABLE), posts: MA([POSTS], { ring: false }), canopy: MA([CANOPY]), snow: MA([SNOW], { ring: false }),
  cake: MA(CAKE), wedge: MA([WEDGE]), plate: MA([PLATE]), saucer: MA([SAUCER]), knife: MA([KNIFE]), hand: MA([HAND]), sweat: MA([DROP]), plates: MA([PLATES]),
  red: MA(HUNG.red), orange: MA(HUNG.orange), yellow: MA(HUNG.yellow),
  carryStar: MA(CARRY.star), carryRound: MA(CARRY.round), carryDrum: MA(CARRY.drum), carryTube: MA(CARRY.tube),
};
const sprites = lazyArt(ART);

// ---- the plan (pure; the unit tests pin it down)
const SCENE_NAMES = ["quiet", "lay", "try", "ready", "parade", "cut"];
const child = (i, lantern, lit) => ({ who: `kid${i}`, name: "child", lantern, lit });
const kids = (n, lit) => ["carryStar", "carryRound", "carryDrum", "carryTube"].slice(0, n).map((lantern, i) => child(i, lantern, lit));
// The scene, the table's state as the sequence opens and who walks. st: what
// the date has seen (cut: the cut has been on view). What is done stays done
// in every later scene: the cloth from dawn, the plates from the morning, the
// cake from the afternoon. The family sits outdoors: in rain and in a storm
// the umbrella is up over the table, in snow it lies on their heads too.
function plan(ctx, st = {}) {
  const c = cell(ctx), scene = SCENE_NAMES[c], f = ctx.family;
  const lit = f === "fog" || (c > 0 && lampsLit(ctx));
  const cut = c === 5 && !!st.cut;
  const table = {
    cloth: c > 0, plates: c >= 2, cake: c < 3 ? 0 : cut ? 5 : 1, lit,
    gp: c > 1, par: true, kid: c === 5,
    canopy: f === "rain" || f === "storm", snow: f === "snow",
    sweat: ctx.band === "hot" && f !== "rain" && f !== "storm" && f !== "snow", wind: windOf(ctx),
  };
  const walk = [
    [{ who: "neighbour", name: "neighbour" }],
    [{ who: "grandparent", name: "grandparent", stack: true }],
    [{ who: "neighbour", name: "neighbour", lantern: "carryRound", lit }, child(0, "carryStar", lit)],
    [{ who: "neighbour", name: "neighbour", lantern: "carryDrum", lit }, child(1, "carryTube", lit)],
    kids(4, lit),
    kids(3, lit),
  ][c];
  return { scene, table, walk, cutNow: c === 5 && !cut };
}

// ---- the table: one picture in layers, so that nothing in it covers
// anything else and one thing can change without a redraw
const BOX = { w: 128, h: 72 };
// layer → [sprite, x, y] in art pixels
const LAYERS = [
  ["canopy", "canopy", 5, 0], ["posts", "posts", 1, 1],
  ["l0", "red", 12, 2], ["l1", "orange", 28, 3], ["l2", "yellow", 45, 2],
  ["gp", "gp", 9, 12], ["par", "par", 26, 12], ["kid", "kid", 43, 15],
  ["gpSnow", "gpSnow", 9, 12], ["parSnow", "parSnow", 26, 12], ["kidSnow", "kidSnow", 43, 15],
  ["table", "table", 5, 24], ["snow", "snow", 2, 1], ["saucerGp", "saucer", 9, 24], ["saucerKid", "saucer", 45, 24], ["plate", "plate", 17, 26], ["cake", "cake", 17, 19],
  ["wedge", "wedge", 45, 23], ["knife", "knife", 45, 29], ["hand", "hand", 27, 19], ["sweatGp", "sweat", 19, 13], ["sweatPar", "sweat", 36, 13], ["sweatKid", "sweat", 51, 16],
];
// The hand's place at each cut (art pixels along x): it slides from one to the other.
const HAND_X = [27, 33];
// What each layer shows for the state s: null (hidden) or its frame.
function frameOf(id, s) {
  const on = (v, f = 0) => (v ? f : null);
  switch (id) {
    case "canopy": case "snow": return on(s[id]);
    case "posts": return 0;
    case "l0": case "l1": case "l2": return s.lit ? 1 : 0;
    case "gp": case "gpSnow": return on(s.gp && (id === "gp" || s.snow), s.gpF | 0);
    case "par": case "parSnow": return on(s.par && (id === "par" || s.snow), s.parF | 0);
    case "kid": case "kidSnow": return on(s.kid && (id === "kid" || s.snow), s.kidF | 0);
    case "table": return s.cloth ? 1 : 0;
    case "saucerGp": return on(s.plates || s.cake >= 4);
    case "saucerKid": return on(s.plates || s.cake >= 4);
    case "plate": return on(s.cake);
    case "cake": return on(s.cake, s.cake - 1);
    case "wedge": return on(s.cake === 5 && s.kidF !== 2); // at the child's mouth, not on the saucer too
    case "knife": return on(s.cake >= 4);
    case "hand": return on(s.hand);
    case "sweatGp": return on(s.sweat && s.gp);
    case "sweatPar": return on(s.sweat && s.par);
    case "sweatKid": return on(s.sweat && s.kid);
    default: return null;
  }
}
function tableHtml(S) {
  const glows = [[12, 2], [28, 3], [45, 2]].map(([x, y], i) => steadyGlowHtml(26, x * 2 + 9, y * 2 + 10, { attrs: `data-glow="${i}"`, opacity: 0.85 })).join("");
  const style = (id) => (id[0] === "l" && id.length === 2 ? "transform-origin:50% 0;" : id === "hand" ? "transition:transform .6s ease-in-out;" : "");
  return glows + LAYERS.map(([id, k, x, y]) => frameHtml(S[k], 0, x * 2, y * 2, { attrs: `data-l="${id}"`, style: style(id) })).join("");
}
function showTable(el, s) {
  const S = sprites();
  for (const [id, k] of LAYERS) {
    const e = el.querySelector(`[data-l="${id}"]`), f = frameOf(id, s);
    if (!e) continue;
    e.style.display = f == null ? "none" : "";
    if (f == null) continue;
    setFrame(e, S[k], f);
    e.dataset.frame = f;
    if (id === "hand") e.style.transform = `translateX(${(HAND_X[s.hand - 1] - HAND_X[0]) * 2}px)`;
    if (id.length === 2 && id[0] === "l" && e.dataset.wind !== String(s.wind)) {
      for (const a of e.getAnimations()) a.cancel();
      e.dataset.wind = String(s.wind);
      sway(e, s.wind, { k: 0.6 });
    }
  }
  el.querySelectorAll("[data-glow]").forEach((g) => { g.style.display = s.lit ? "" : "none"; });
}
// The table as it stands: a decoration's box, or the one fixed at the foot
// of the screen when no card takes it.
const shown = (run) => { const M = run.ma, b = M.d && !M.d.dead ? firstBox(M.d) : null; return b ? b.el : M.fixed; };
function setTable(run, patch) {
  Object.assign(run.ma.state, patch);
  const el = shown(run);
  if (el) showTable(el, run.ma.state);
}
function tableOn(run) {
  const M = run.ma, S = sprites();
  if (M.d && !M.d.dead) { if (firstBox(M.d)) return; DECOR.retire(M.d); M.d = null; }
  const cards = DECOR.forDecor(run.owner), spot = { w: BOX.w, up: BOX.h };
  const c = pickCard(cards, 150, { room: 80, spot }) || pickCard(cards, BOX.w + 8, { room: BOX.h, spot });
  if (!c) {
    if (M.fixed) return;
    const el = (M.fixed = document.createElement("div"));
    el.dataset.sfFixed = "";
    el.dataset.maTable = "";
    el.style.cssText = `position:absolute;left:16px;top:${innerHeight - BOX.h - 2}px;width:${BOX.w}px;height:${BOX.h}px`;
    el.innerHTML = tableHtml(S);
    run.stage.appendChild(el);
    fadeIn({ el });
    return;
  }
  if (M.fixed) {
    const old = M.fixed, gone = () => old.remove();
    M.fixed = null;
    delete old.dataset.maTable;
    fadeOut(old).then(gone, gone);
  }
  const alone = DECOR.forPass(run.owner).filter((k) => k.el !== c.el && k.room >= ROOM && k.width >= 172).length === 0;
  M.d = run.decorate({
    id: "table", zone: "centre-top", at: alone ? 0 : 0.5, inset: 4, sink: 2, w: BOX.w, h: BOX.h, pick: onCardEl(c.el), grow: fadeIn, leave: fadeOut,
    draw: (box) => { box.el.innerHTML = tableHtml(sprites()); showTable(box.el, M.state); },
  });
}

// ---- the walkers
const GAP = 52, PAD = 26, ROOM = 58, CLEAR = 52;
const legY = (c) => c.top - (c.cap ? 2 : 0);
// Beside the table, on the longer free side of [lo, hi]: walked from the far
// end towards the table's box and back. → { far, near, d, count } or null.
function beside(lo, hi, box, n) {
  const left = { far: lo, near: box.x - CLEAR, d: 1 }, right = { far: hi, near: box.x + box.w + CLEAR, d: -1 };
  const s = (left.near - left.far) * left.d >= (right.near - right.far) * right.d ? left : right;
  const len = (s.near - s.far) * s.d;
  return len < 8 ? null : { ...s, count: Math.min(n, Math.floor(len / GAP) + 1) };
}
// Where the walkers go: → { L (the leg's card, or the screen's foot with no
// card to walk on), start,
// lead (where the first one stops), end, d, tied }. through: a card without
// the table, walked from end to end; else the longer free side beside the
// table, walked towards it and back.
function ground(run, side, n) {
  const d0 = run.ma.d && !run.ma.d.dead ? firstBox(run.ma.d) : null, T = d0 && d0.card;
  const near = (c) => T && c.l < T.r && c.r > T.l && Math.abs(c.top - T.top) < 68;
  // cards without the table, the roomiest first; a tight one only when
  // there is no side beside the table (cards that touch, as in a column)
  const wide = DECOR.forPass(run.owner).filter((c) => c.r - c.l - 2 * PAD >= Math.max(60, (n - 1) * GAP) && (!T || (c.el !== T.el && !near(c))))
    .sort((a, b) => (b.room >= ROOM) - (a.room >= ROOM) || b.r - b.l - (a.r - a.l));
  const through = (c, x0, x1, y, tied) => {
    const d = Math.sign(x1 - x0), len = Math.abs(x1 - x0), count = Math.min(n, Math.floor(len / GAP) + 1);
    return { L: { c, x0, x1, y }, start: x0, lead: x0 + d * Math.min(len, Math.max((count - 1) * GAP, len * 0.55)), end: x1, d, count, tied };
  };
  const card = (other) => {
    const len = Math.min(520, other.r - other.l - 2 * PAD), a = side > 0 ? other.l + PAD : other.r - PAD;
    return through(other, a, a + side * len, legY(other), true);
  };
  if (wide[0] && wide[0].room >= ROOM) return card(wide[0]);
  const along = (c, lo, hi, box, y, tied) => {
    const b = beside(lo, hi, box, n);
    return b && { L: { c, x0: b.far, x1: b.near, y }, start: b.far, lead: b.near, end: b.far, d: b.d, count: b.count, tied };
  };
  if (d0) {
    const p = propLeg(run, run.ma.d, 0);
    const g = p && p.box && along(p.leg.c, p.leg.c.l + PAD, p.leg.c.r - PAD, p.box, p.leg.y, true);
    if (g) return g;
  }
  if (wide[0]) return card(wide[0]);
  const foot = innerHeight - 2;
  if (run.ma.fixed) {
    const g = along(null, PAD, innerWidth - PAD, { x: 16, w: BOX.w }, foot, false);
    if (g) return g;
  }
  // nothing to walk on and no table there: across the whole foot of the screen
  return { L: { c: null, x0: side > 0 ? -24 : innerWidth + 24, x1: side > 0 ? innerWidth + 24 : -24, y: foot }, d: side, count: n, tied: false, across: true };
}
// across: the walk along the foot of the screen with nothing to walk on: no
// puffs of breath there, which would trail from beyond the screen's edge.
function dress(run, el, look, m, across) {
  const S = sprites(), kid = m.who.startsWith("kid");
  LOOKS.dress(run, el, look, {
    umbrella: kid ? [0, -20] : [2, -16], mouth: across ? null : kid ? [6, 9] : [8, 9],
    strips: { snow: S[`${m.who}Snow`], shades: S[`${m.who}Shades`] },
  });
  const hx = kid ? 18 : 20, hy = kid ? 16 : 20;
  if (m.lantern) {
    const sp = S[m.lantern], f = m.lit ? 1 : 0;
    const box = wearFrame(el, sp, hx - 2, hy - sp.h + 3, "lantern", f);
    box.dataset.kind = m.lantern;
    box.dataset.frame = f;
    if (m.lit) el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(34, hx - 2 + sp.w / 2, hy - sp.h + 16, { opacity: 0.85 }));
  }
  // the stack at the hands, its top below the chin (the face ends at 14 px)
  if (m.stack) run.wear(el, S.plates, hx - 8, hy - 6, "stack");
}
// The walkers come one after another, stop (the leader at lead, the others
// GAP px behind each other), do what the scene does there and walk on to
// the end, each fading out as it gets there.
async function walkers(run, ctx, p) {
  const S = sprites(), look = LOOKS.of(ctx), k = look.hurry ? LOOKS.HURRY : 1, side = run.ma.side;
  const g = ground(run, side, p.walk.length), list = p.walk.slice(0, g.count), L = g.L, speed = (g.across ? 100 : g.L.c ? 60 : 80) * k;
  return castPass(run, { cards: [], legs: g.tied ? [L] : null, speed, cycle: 480 / k, stand: STAND }, async (C) => {
    const X = { C, L }, A = list.map((m) => C.actor(S[m.who], m.name, { dress: (el) => dress(run, el, look, m, g.across) }));
    if (g.across) {
      // all in step from past one side to past the other, nobody waiting
      await Promise.all(A.map(async (a, i) => {
        C.place(a, L.x0 - g.d * i * GAP, L.y, g.d);
        await $(C.walk(a, null, L.x1 + g.d * (A.length - 1 - i) * GAP));
      }));
      return;
    }
    const lag = (GAP / speed) * 1000 + 120;
    await Promise.all(A.map(async (a, i) => {
      await $(C.wait(i * lag));
      await routeStepIn(X, a, g.start, g.d, 450, L.y, STAND);
      const to = g.lead - g.d * i * GAP;
      if (Math.abs(to - g.start) > 2) await $(C.walk(a, L, to));
      C.pose(a, STAND, g.d);
    }));
    // at the place: a look at the sky, the lantern kept in the hand
    if (p.scene !== "parade" && p.scene !== "cut") {
      A.forEach((a) => C.pose(a, LOOK, g.d));
      await $(C.wait(1500));
      A.forEach((a) => C.pose(a, STAND, g.d));
    } else await $(C.wait(300));
    const back = Math.sign(g.end - g.lead) || g.d;
    await Promise.all(A.map(async (a) => {
      if (Math.abs(g.end - a.x) > 2) await $(C.walk(a, L, g.end));
      await $(routeStepOut(X, a, back, 0));
    }));
  });
}
// The heart: the parent takes the small knife, cuts twice, lays it down, the
// wedges ease apart and one goes to the child. The date has seen the cut the
// moment the first one shows, so a scroll or the window's end after it never
// brings the whole cake back: the next sequence shares the wedges.
async function cutCake(run, D) {
  const step = async (patch, ms) => { setTable(run, patch); return run.sleep(ms); };
  if (!(await step({}, 700))) return false;
  if (!(await step({ parF: 3, hand: 1 }, 900))) return false;
  setTable(run, { cake: 2 });
  diaryMark(D, "cut");
  if (!(await run.sleep(800))) return false;
  if (!(await step({ hand: 2 }, 800))) return false;
  if (!(await step({ cake: 3 }, 900))) return false;
  if (!(await step({ parF: 0, hand: 0, cake: 4 }, 900))) return false;
  // the wedge lands on the saucer, the child lifts it, then puts it down
  if (!(await step({ cake: 5 }, 700))) return false;
  if (!(await step({ kidF: 2 }, 1400))) return false;
  setTable(run, { kidF: 0 });
  return true;
}
// Cut already: the wedges are shared.
async function share(run) {
  setTable(run, { gpF: 2, kidF: 2 });
  if (!(await run.sleep(1400))) return false;
  setTable(run, { gpF: 0, kidF: 0, parF: 2 });
  if (!(await run.sleep(1400))) return false;
  setTable(run, { parF: 0 });
  return true;
}
// Breath at the table in a frost, at each seated mouth (px in the table's box).
const MOUTHS = [["gp", 30, 34], ["par", 64, 34], ["kid", 96, 40]];
function breathe(run, ctx, p) {
  if (ctx.band !== "freezing") return;
  const el = shown(run);
  if (!el) return;
  for (let t = 300; t < 6000; t += 1500) run.later(t, () => {
    const b = el.getBoundingClientRect();
    if (!b.width || !run.calm()) return;
    for (const [who, x, y] of MOUTHS) if (p.table[who]) puff(run, b.left + x, b.top + y, { n: 2, spread: 3, colour: "#eef3f8", dy: -3, fixed: !!run.ma.fixed });
  });
}

// ---- one sequence
async function midAutumn(run, ctx) {
  const M = run.ma || (run.ma = { d: null, fixed: null, side: -1, state: {} });
  M.side = -M.side;
  if (!(await run.settle(1500))) return;
  const D = diaryOf(run, "maDiary"), p = plan(ctx, D.st);
  M.state = { ...p.table, gpF: 0, parF: 0, kidF: 0, hand: 0 };
  tableOn(run);
  setTable(run, {});
  breathe(run, ctx, p);
  if (p.scene === "quiet") {
    run.later(1200, () => setTable(run, { parF: 1 }));
    run.later(3800, () => setTable(run, { parF: 0 }));
  }
  if (p.scene === "cut" && !(await (p.cutNow ? cutCake(run, D) : share(run)))) return;
  if (!(await run.settle(1500))) return;
  await walkers(run, ctx, p);
  await run.sleep(1500);
}

defineSeason({
  id: "mid-autumn-us",
  name: "Mid-Autumn Festival",
  since: "0.3.4",
  aka: ["Moon Festival", "Tết Trung Thu"],
  cultures: ["usa"],
  date: DATE.midAutumn(),
  region: ["Chinese American communities", "Vietnamese American communities"],
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: midAutumn,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "dusk" },
    actor: { name: "a child with a lantern", select: '[data-sf-actor="child"]' },
    decor: { name: "the table", id: "table", min: 1 },
  },
  internals: { ART, MA_PAL, PEOPLE, WEAR, SEAT_WEAR, CAKE, CARRY, HUNG, LAYERS, STAND, LOOK, GAP, plan, frameOf, beside, BOX },
});
} // end of the show's own code
}

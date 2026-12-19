// Skyfolk 0.3.1, show file "halloween-us": built from src/seasons/halloween-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.1";
export const id = "halloween-us";
export const helpers = ["spots","trail","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, UMBRELLA, actorNamed, blank, breath, cardPass, cardSpots, defineSeason, dots, evening, flyby, follow, followTrail, fr, frameHtml, glowHtml, glowOver, lazyArt, line, mirror, out, puff, px, snowTop, spotFrame, stamp, sway, sweat, upperCards, windOf } = K;
{ // the show's own code
// halloween-us: Halloween, 29 Oct – 1 Nov (lead-up 29: a child carves the pumpkins on the cards and lights them from dusk; 30: paper bats and cobwebs go up on the porches; the day 31: by day a small costume parade, from dusk children in costume go trick-or-treating card to card past glowing jack-o'-lanterns; late that night, the small hours of 1 Nov, a black cat and a few bats keep watch; afterglow 1 Nov: two children count and swap their sweets while the pumpkins slump)
//
// The United States' Halloween: pumpkins carved into jack-o'-lanterns and
// porches dressed in the days before; on the 31st children in costume go
// from house to house for sweets ("Trick or treat?"), towns hold small
// parades; black and orange, black cats and bats. Here every costume is a
// child in a costume (a sheet ghost with sneakers under the hem, a witch, a
// skeleton suit, a pumpkin suit, a cat suit): no devils, no gore, no graves,
// no occult signs, no characters from films or comics. The jack-o'-lanterns
// glow soft: their glow breathes slowly, as every lantern's does, and never blinks.
//
// The porch of each card is a cardSpots decoration (one jack-o'-lantern a
// card, its frame the story's state), with a string of paper bats beside it
// and a cobweb in the corner of some cards. The walkers go through cardPass
// (the leader) and followTrail (the others on its trail); a follow tick
// finds the pumpkin a walker stands at, so something happens at each door.
// Weather: the shared looks on every walker (umbrella, snow on the head,
// glow at night and in fog, hurry, slip, breath, sweat), snow on the
// pumpkins, the paper bats swinging on their threads with the wind, the
// sitting pair under an umbrella in rain and snow.

// ---- art
const HW_PAL = {
  ...PAL,
  p: "#f28a1d", q: "#b8560e", j: "#ffd25a", t: "#4f7a2a", x: "#2a2433", m: "#6b3fa0", h: "#eeeae0", c: "#9a98a6", z: "#4b3d58", i: "#8c79a8",
}; // p pumpkin, q its shade, j candle light, t stem green, x costume black, m witch purple, h sheet white, c cobweb grey, z paper bat, i a bat in the sky

// The children, 12 × 16: 13 rows of costume (headgear 0–5, face 6–8, body
// 9–12 with the pumpkin bucket in the front hand at columns 9–11), then 3
// rows of legs ("L" trousers or tights, "F" shoes).
const LEGS = [
  ["...LL.LL....", "..LL...LL...", ".FFF....FFF."], ["....LLL.....", "....LLL.....", "....FFFF...."],
  ["...LL.LL....", "...LL..LL...", "..FFF..FFF.."], ["....LLL.....", "....LL.L....", "....FFFFF..."],
  ["...LL.LL....", "..LL...LL...", "..FF....FF.."], [".LL.....LL..", "LL.......LL.", "FF.......FF."], // jump, slip
];
const COSTUME = {
  // a sheet ghost: eye holes, a wavy hem, jeans and red sneakers showing under it
  ghost: {
    L: "u", F: "r", top: [
      "....hhhh....", "...hhhhhh...", "..hhhhhhhh..", "..hhhhkhkh..", "..hhhhkhkh..", "..hhhhhhhh..",
      "..hhhhhhhh..", ".hhhhhhhhh..", ".hhhhhhhhhk.", ".hhhhhhhhppp", ".hhhhhhhhpkp", ".whhhhhhwppp", "..hwhwhwh...",
    ],
  },
  // a witch: pointed purple hat with a yellow band, a black dress, black tights
  witch: {
    L: "x", F: "k", top: [
      "......m.....", ".....mm.....", ".....mmm....", "....mmmm....", "...mmyymm...", ".mmmmmmmmmm.",
      "...bsssss...", "...bssskss..", "....sssss.k.", "..xxxxxxsppp", "..xxxxxxxpkp", ".xxxxxxxxppp", "xxxxxxxxxx..",
    ],
  },
  // a skeleton suit: a dark hoodie with white bones printed on it, the child's face in the hood
  skeleton: {
    L: "x", F: "k", top: [
      "............", "............", "....xxxx....", "...xxxxxx...", "..xxxxxxxx..", "..xxssssxx..",
      "..xsssssx...", "..xsssksx...", "...xssssx.k.", "..xnxnxnsppp", "..xnnnnnxpkp", "..xnxnxnxppp", "..xxxxxxx...",
    ],
  },
  // a pumpkin suit: a round orange body, a green cap with a stem, green tights
  pumpkin: {
    L: "t", F: "k", top: [
      "............", "............", "......t.....", ".....tt.....", "...tttttt...", "...bsssss...",
      "...bssskss..", "....sssss...", "..pppppp..k.", ".ppqppqpsppp", ".ppqppqp.pkp", ".ppqppqp.ppp", "..pppppp....",
    ],
  },
  // a cat suit: a black hood with ears, a black suit with a tail
  catsuit: {
    L: "x", F: "k", top: [
      "............", "............", "...x....x...", "...xx..xx...", "...xxxxxx...", "...xsssssx..",
      "...xssskss..", "....sssss...", "...xxxxxx.k.", "..xxxxxxsppp", "x.xxxxxxxpkp", "xxxxxxxxxppp", "..xxxxxxx...",
    ],
  },
};
const COSTUMES = Object.keys(COSTUME); // ghost, witch, skeleton, pumpkin, catsuit
// The child in everyday clothes (the lead-up): brown hair, green sweater, jeans, no bucket.
const KID_TOP = [
  "............", "............", "............", "....bbbb....", "...bbbbbb...", "...bsssss...",
  "...bssskss..", "....sssss...", "...eeeeee...", "..eeeeeeess.", "..eeeeeee...", "..eeeeeee...", "...uuuuu....",
];
// Six frames (walk 0–3, jump 4, slip 5) of a costume's 13 rows over legs L, shoes F.
function kidFrames(top, L, F) {
  return LEGS.map((legs) => [...top, ...legs.map((r) => r.replace(/L/g, L).replace(/F/g, F))]);
}
const costumeFrames = (id) => kidFrames(COSTUME[id].top, COSTUME[id].L, COSTUME[id].F);
const KID = kidFrames(KID_TOP, "u", "k");
const snowOf = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
// Where the shared umbrella goes on a child (its shaft in the front hand), its mouth (breath), its glow.
const KID_UMBRELLA = [4, -12], KID_MOUTH = [6, 16], KID_GLOW = 64;

// The black cat (the animal), 14 × 10, walking right: walk 0–3, jump 4, slip 5. Yellow eyes.
const CAT_TOP = [
  "...........x.x", "x..........xxx", "x.........xxyx", ".x........xxxx", ".xxxxxxxxxxxx.", "..xxxxxxxxxxx.", "..xxxxxxxxxx..",
];
const CAT_LEGS = [
  ["..x.x....x.x..", "..x.x....x.x..", ".xx.xx..xx.xx."], ["...xx....xx...", "...xx....xx...", "..xxx...xxx..."],
  [".x...x..x...x.", ".x...x..x...x.", "xx..xx.xx..xx."], ["...xx....xx...", "...xx....xx...", "..xxx...xxx..."],
  ["..xx.....xx...", ".x.........x..", ".............."], [".x..........x.", "x............x", ".............."],
];
const CAT = CAT_LEGS.map((legs) => [...CAT_TOP, ...legs]);
const CAT_MOUTH = [12, 8];

// A bat (the animal) for the night flyby, 11 × 6: wings up, wings down. A
// lighter body than the night sky, so its dark outline shows it.
const BAT = [
  ["i.........i", "ii..i.i..ii", ".iiiiiiiii.", "..iiiiiii..", "....iii....", "..........."],
  ["...........", "....i.i....", "...iiiii...", ".iiiiiiiii.", "ii.iiiii.ii", "i.........i"],
];

// The jack-o'-lantern, 11 × 10: a plain pumpkin, carved and dark, carved and
// lit (the face in candle light), slumped (the morning after).
const PUMPKIN = [
  ".....tt....", "....tt.....", "..ppppppp..", ".ppqpppqpp.", "pppqpppqppp", "pppqpppqppp", "pppqpppqppp", "pppqpppqppp", ".ppqpppqpp.", "..ppppppp..",
];
const CARVED_FACE = { 4: "ppkkpppkkpp", 5: "pppkpppkppp", 6: "ppkkkkkkkpp", 7: "pppkpkpkppp" };
const CARVED = fr(PUMPKIN, CARVED_FACE);
const LIT = fr(PUMPKIN, Object.fromEntries(Object.entries(CARVED_FACE).map(([k, r]) => [k, r.replace(/k/g, "j")])));
const SLUMPED = [
  "...........", "...........", "...........", "......t....", "..ppppppp..", ".pqkqpqkqp.", "ppqkpppkqpp", "pqpqkkkqpqp", "ppqpqpqpqpp", ".ppppppppp.",
];
const LANTERN = [PUMPKIN, CARVED, LIT, SLUMPED];
const PLAIN = 0, CARVE = 1, LIGHT = 2, SLUMP = 3;
// Snow on top: the first row of pumpkin under the stem turns white.
const LANTERN_SNOW = LANTERN.map((f) => { const y = f.findIndex((r) => r.includes("p")); return fr(f, { [y]: f[y].replace(/[pq]/g, "n") }); });

// A string between two stakes, 35 × 11, painted without the outline ring so
// it reads as a thin line, not a rail: the stakes stand 2 px above it and it
// sags a pixel in the middle; bare, then with three knots and short threads
// where the paper bats are tied on. The bats themselves are pictures of their
// own (PAPER_BAT, 7 × 3, notched wings, outlined) hung under the threads, so
// only they swing in the wind and the stakes stand still.
const BAT_AT = [6, 17, 28], BAT_THREAD = 3;
const sagRow = (x) => (x >= 12 && x <= 22 ? 3 : 2); // the string's row at column x
const BATS_BARE = Array.from({ length: 11 }, (_, y) => "a" + Array.from({ length: 33 }, (_, i) => (sagRow(i + 1) === y ? "c" : ".")).join("") + "a");
const BATS_KNOT = dots(BATS_BARE, BAT_AT.flatMap((x) => [[x, sagRow(x), "k"], ...Array.from({ length: BAT_THREAD }, (_, i) => [x, sagRow(x) + 1 + i, "c"])]));
const BATS = [BATS_BARE, BATS_KNOT];
const BARE = 0, HUNG = 1;
const PAPER_BAT = ["z.z.z.z", "zzzzzzz", "z.zzz.z"];
// A cobweb spun from a card's top-left corner, 9 × 9 (no outline: thin grey threads).
const WEB = ["ccccccccc", "cc...c.c.", "c.c.c..c.", "c..cc.c..", "c.cc.c...", "cc..c....", "c.cc.....", "cc.......", "c........"];
// Sweet wrappers on a card top, 12 × 3.
const WRAPPERS = ["..r....v....", ".yy..e...yr.", "....rr..v..."];

// Two children sitting on a card with their heap of sweets between them, 30 × 20
// (rows 0–8 free for the umbrella): 0 both look at the heap, 1 the left one
// holds up a sweet, 2 the right one does, 3 both cheer.
const SIT_L = [
  "....bbbb....", "...bbbbbb...", "...bsssss...", "...bssskss..", "....sssss...", "...eeeeee...",
  "..eeeeeeess.", "..eeeeeee...", "..uuuuuuuu..", "..uuuuuuuuu.", "..kk....kkk.",
];
const SIT_R = fr(SIT_L, { 0: ".....mm.....", 1: ".mmmmmmmmm..", 5: "...mmmmmm...", 6: "..mmmmmmmss.", 7: "..mmmmmmm..." }); // still in the witch's hat
const SIT_UP = { 3: "...bssskssr.", 4: "....sssss.s.", 6: "..eeeeeeee..", 7: "..eeeeeee..." }; // a sweet held up
const SIT_CHEER = { 2: "...bsssss.s.", 3: "...bssskss..", 6: "..eeeeeeee.." };
const HEAP = ["......", "......", "......", "......", "......", "......", "...y..", "..rve.", ".yerry", "vyeyre", "......"];
function pairFrame(l, r) {
  const R = mirror(r);
  return [...Array(9).fill(".".repeat(30)), ...l.map((row, i) => row + HEAP[i] + R[i])];
}
const recolour = (rows, from, to) => rows.map((r) => r.split(from).join(to));
const wideR = (o) => fr(SIT_R, Object.fromEntries(Object.entries(o).map(([k, v]) => [k, recolour([v], "e", "m")[0]])));
const PAIR = [
  pairFrame(SIT_L, SIT_R), pairFrame(fr(SIT_L, SIT_UP), SIT_R), pairFrame(SIT_L, wideR(SIT_UP)), pairFrame(fr(SIT_L, SIT_CHEER), wideR(SIT_CHEER)),
];
// The same pair under one shared umbrella, held between them.
const PAIR_UMB = PAIR.map((f) => stamp(stamp(blank(30, 20), UMBRELLA.slice(0, 6), 6, 0), f, 0, 0))
  .map((f) => f.map((row, y) => (y >= 6 && y <= 14 && row[14] === "." ? row.slice(0, 14) + "k" + row.slice(15) : row)));

const ART = {
  ...Object.fromEntries(COSTUMES.flatMap((id) => [[id, { frames: costumeFrames(id), pal: HW_PAL }], [`${id}Snow`, { frames: snowOf(costumeFrames(id)), ring: false, pal: HW_PAL }]])),
  kid: { frames: KID, pal: HW_PAL }, kidSnow: { frames: snowOf(KID), ring: false, pal: HW_PAL },
  cat: { frames: CAT, pal: HW_PAL }, bat: { frames: BAT, pal: HW_PAL }, paperBat: { frames: [PAPER_BAT], pal: HW_PAL },
  lantern: { frames: LANTERN, pal: HW_PAL }, lanternSnow: { frames: LANTERN_SNOW, pal: HW_PAL },
  bats: { frames: BATS, ring: false, pal: HW_PAL }, web: { frames: [WEB], ring: false, pal: HW_PAL }, wrappers: { frames: [WRAPPERS], pal: HW_PAL },
  pair: { frames: PAIR, pal: HW_PAL }, pairUmb: { frames: PAIR_UMB, pal: HW_PAL },
};
const sprites = lazyArt(ART);
// The actor names of the costumes (data-sf-actor).
const LEADER = { name: "ghost" }; // the ghost leads every troupe (the self-test looks for it)
const ACTOR = { ghost: LEADER.name, witch: "witch", skeleton: "skeleton", pumpkin: "pumpkin-kid", catsuit: "cat-kid" };

// ---- the story, as a plan per beat (pure; the unit tests check it)
//   scene: carve | light | hang (lead), parade | trick | cat (day), pair | cat (after)
//   lanterns: how many pumpkins stand on cards; frame: their state; bats: the
//   paper bat strings (null: none); webs: cobwebs; bats in the sky (flyby);
//   wrappers on a card (after)
// A date starts at solar midnight: its small hours (night, rising true) come
// before its dawn, so they show the night before; its evening (night, rising
// false or unknown) the night after.
function plan(ctx) {
  const small = ctx.phase === "night" && ctx.rising === true; // the small hours, before this date's dawn
  const evening = ctx.phase === "dusk" || (ctx.phase === "night" && !small);
  const fog = ctx.family === "fog";
  const base = { lanterns: 0, frame: PLAIN, bats: null, webs: 0, flyby: false, wrappers: false };
  if (ctx.part === "lead") {
    if (ctx.daysToDay >= 2) { // 29 Oct: carving
      if (small) return { ...base, scene: "cat", lanterns: 3, frame: PLAIN }; // chosen, not yet carved
      return { ...base, scene: evening ? "light" : "carve", lanterns: 3, frame: evening ? CARVE : PLAIN };
    }
    // 30 Oct: the porches are dressed (the small hours: the three carved yesterday, lit last evening)
    if (small) return { ...base, scene: "cat", lanterns: 3, frame: LIGHT };
    return { ...base, scene: "hang", lanterns: 4, frame: evening || fog ? LIGHT : CARVE, bats: BARE, webs: 2 };
  }
  const dressed = { ...base, lanterns: 4, bats: HUNG, webs: 2 };
  if (ctx.part === "after") {
    // the small hours of 1 Nov are Halloween's late night: the porches still lit, the cat and the bats
    if (small) return { ...dressed, scene: "cat", frame: LIGHT, flyby: true };
    return { ...base, scene: ctx.phase === "night" ? "cat" : "pair", lanterns: 4, frame: SLUMP, wrappers: true };
  }
  if (evening) return { ...dressed, scene: "trick", frame: LIGHT, flyby: ctx.phase === "night" };
  if (small) return { ...dressed, scene: "cat", frame: LIGHT }; // the eve: dressed and lit, nobody out yet
  return { ...dressed, scene: ctx.phase === "dawn" ? "cat" : "parade", frame: fog ? LIGHT : CARVE };
}
// Which costumes walk this sequence: the ghost leads (with sneakers under its
// sheet, the show's signature), two others go trick-or-treating with it, three
// in the parade, a different set each time.
function troupeOf(scene, turn) {
  const others = COSTUMES.filter((id) => id !== "ghost"), n = scene === "parade" ? 3 : 2;
  return ["ghost", ...Array.from({ length: n }, (_, i) => others[(turn + i) % others.length])];
}

// ---- things on the cards
// The spot of a cardSpots decoration an actor's feet are at (on that card's top, within reach), or null.
const spotAt = (d, pos, reach = 15) => (d && !d.dead ? d.data.spots.find((s) => s.top != null && Math.abs(pos.y - s.top) < 8 && Math.abs(pos.x - s.cx) < reach) : null);
// The picture of a spot now (its frame kept), or null.
const spotEl = (d, s) => spotFrame(d, s, s.frame);
// Take a decoration of the window away (it leaves), if it is up.
function retire(run, key) {
  if (run[key] && !run[key].dead) DECOR.retire(run[key]);
  run[key] = null;
}
// The candle's glow (LANTERN_GLOW px) is centred LANTERN_AT of the
// pumpkin's height up from its foot; the lanterns' boxes keep room over the
// pumpkin for its visible part, pulse included (glowOver), so it stays in
// the box (and under the keep-clear line, where the box is lowered onto a
// stand-in card on one row of cards).
const LANTERN_GLOW = 40, LANTERN_AT = 0.45;
const glowUp = (sp) => Math.round(sp.h * LANTERN_AT);
const glowPad = (sp) => Math.max(0, Math.ceil(glowOver(LANTERN_GLOW, sp.h - glowUp(sp))));
const SWEETS = ["#f28a1d", "#f2c443", "#d63a33", "#5a8fd6", "#3f9a4a", "#b070e0"];
const pop = (run, g) => g && run.fx(g, [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.85)", offset: 0.3 }, { transform: "translateY(-3px) scale(.95,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 480, easing: "ease-out" });

// The cards of this window's porches: chosen once, the upper cards.
function porchCards(run) {
  if (!run.hwCards) run.hwCards = upperCards(DECOR.forDecor(run.owner), 100, 0.8).slice(0, 4).map((c) => c.el);
  return run.hwCards;
}
// The jack-o'-lanterns: one decoration for the window, its count and frames
// brought in line with the plan at each sequence (a pumpkin more on the 30th,
// lit from dusk, dark by day, slumped on 1 November). While the child carves
// or lights them, each keeps the state it has reached. The candle's glow
// breathes slowly, as every lantern's does, and never blinks.
function lanternsFor(run, p) {
  const S = sprites(), spotFor = (el) => ({ el, frac: 0.02 + Math.random() * 0.16, frame: p.frame });
  let d = run.hwLanterns;
  if (!d || d.dead) {
    const cards = porchCards(run).slice(0, p.lanterns);
    if (!cards.length) return null;
    return (run.hwLanterns = cardSpots(run, "lanterns", cards.map(spotFor), {
      h: S.lantern.h + glowPad(S.lantern), sink: 2, sprite: (box) => (box.ctx && box.ctx.family === "snow" ? S.lanternSnow : S.lantern),
      drawn: (box, s) => {
        if (s.frame !== LIGHT) return;
        const sp = S.lantern, x = s.x0 - box.x + sp.w / 2, y = box.h - glowUp(sp);
        box.el.insertAdjacentHTML("afterbegin", glowHtml(LANTERN_GLOW, x, y));
        if (s.fresh) { s.fresh = false; run.fx(box.el.firstChild, [{ opacity: 0 }, { opacity: 0.8 }], { duration: 2000, easing: "ease-out" }); }
      },
    }));
  }
  const spots = d.data.spots, added = [];
  for (const el of porchCards(run).slice(0, p.lanterns)) if (!spots.some((s) => s.el === el)) { const s = spotFor(el); spots.push(s); added.push(s); }
  let changed = added.length > 0 || spots.length > p.lanterns;
  spots.splice(p.lanterns);
  for (const s of spots) {
    const f = p.scene === "carve" ? (s.frame === LIGHT ? CARVE : s.frame) // carving goes on where it was
      : p.scene === "light" ? (s.frame === PLAIN ? CARVE : s.frame) // all carved by the evening; the child lights them
      : p.frame;
    if (f !== s.frame) { s.fresh = f === LIGHT; s.frame = f; changed = true; }
  }
  if (changed) {
    DECOR.redraw(d);
    added.forEach((s) => pop(run, spotEl(d, s)));
  }
  return d;
}
// The paper bats under the knots of a hung string: each its own picture,
// swinging from its thread with the wind (the stakes and the string stand still).
function hangBats(run, box, s, fresh) {
  const S = sprites(), sp = S.paperBat, left = s.x0 - box.x, top = box.h - S.bats.h; // the string is unringed: pixel c at 2c
  BAT_AT.forEach((x, i) => {
    const y = 2 * (sagRow(x) + 1 + BAT_THREAD) - 2; // under its thread (the bat's ring above it)
    box.el.insertAdjacentHTML("beforeend", frameHtml(sp, 0, left + 2 * x - 8, top + y, { attrs: "data-bat" }));
    const el = box.el.lastElementChild;
    sway(el, windOf(box.ctx), { k: 1.4, origin: `50% ${2 * (sagRow(x) + 1) - y}px` }); // about the top of its thread
    if (fresh) run.fx(el.firstChild, [{ transform: "translateY(-6px) scale(.4)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 380, delay: i * 120, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" });
  });
}
// The strings of paper bats, beside the pumpkins (none before the 30th, taken down on 1 November).
function batsFor(run, p) {
  if (p.bats == null) { retire(run, "hwBats"); return null; }
  if (run.hwBats && !run.hwBats.dead) return run.hwBats;
  const S = sprites(), cards = porchCards(run).slice(0, p.lanterns);
  if (!cards.length) return null;
  const list = cards.map((el) => ({ el, frac: 0.45 + Math.random() * 0.35, frame: p.bats }));
  return (run.hwBats = cardSpots(run, "bats", list, {
    h: S.bats.h, sink: 2, sprite: () => S.bats,
    drawn: (box, s) => { if (s.frame === HUNG) hangBats(run, box, s); },
  }));
}
// Cobwebs in the top-left corner of some porch cards.
function websFor(run, p) {
  if (!p.webs) { retire(run, "hwWebs"); return null; }
  if (run.hwWebs && !run.hwWebs.dead) return run.hwWebs;
  const S = sprites(), cards = new Set(porchCards(run).filter((_, i) => i % 2 === 0).slice(0, p.webs));
  if (!cards.size) return null;
  return (run.hwWebs = run.decorate({
    id: "webs", zone: "top-left", w: S.web.w, h: S.web.h, inset: 3, sink: S.web.h - 1,
    pick: (list) => list.filter((c) => cards.has(c.el)),
    draw: (box) => { box.el.innerHTML = frameHtml(S.web, 0, 0, 0); },
  }));
}
// Wrappers left on the first porch (the afterglow).
function wrappersFor(run, p) {
  if (!p.wrappers || (run.hwWrappers && !run.hwWrappers.dead)) return;
  const el = porchCards(run)[0], S = sprites();
  if (el) run.hwWrappers = cardSpots(run, "wrappers", [{ el, frac: 0.7, frame: 0 }], { h: S.wrappers.h, sink: 1, sprite: () => S.wrappers });
}

// ---- the walkers
// A child or the cat, dressed in the shared looks.
function dressFor(run, ctx, kind) {
  const S = sprites(), look = LOOKS.of(ctx);
  if (kind === "cat") return { sp: S.cat, name: "cat", look, dress: (el) => LOOKS.dress(run, el, look, { sweat: false, mouth: CAT_MOUTH }) };
  const sp = S[kind], snow = S[`${kind}Snow`];
  return {
    sp, name: ACTOR[kind] || kind, look,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: KID_UMBRELLA, strips: { snow }, glow: KID_GLOW, mouth: KID_MOUTH }),
  };
}
// A follower on the leader's trail: dressed, its walk cycle on every strip, the jump frame in the air.
function follower(run, ctx, kind, lag) {
  const w = dressFor(run, ctx, kind), el = run.actor(w.sp, w.name);
  w.dress(el);
  const strips = [...el.querySelectorAll("img.st")], cycle = w.look.hurry ? 480 / LOOKS.HURRY : 480;
  let loops = [], mode = "";
  const setMode = (m) => {
    if (m === mode) return;
    mode = m;
    loops.forEach((a) => a.cancel());
    loops = [];
    strips.forEach((img) => { if (m === "walk") loops.push(run.loop(img, w.sp.w, cycle, 4)); else img.style.transform = `translateX(${-4 * w.sp.w}px)`; });
  };
  const stop = () => { loops.forEach((a) => a.cancel()); loops = []; };
  return { el, lag, kind, stop, pose: (m) => setMode(m.first || Math.abs(m.dy) > 0.8 ? "jump" : "walk") };
}
// The leader on cardPass and the others on its trail; tick(walker, pos, el) for each.
async function troupe(run, ctx, kinds, o = {}) {
  run.hwSide = -(run.hwSide || -1);
  const w = dressFor(run, ctx, kinds[0]);
  const done = cardPass(run, { sprite: w.sp, name: w.name, side: run.hwSide, look: w.look, dress: w.dress, ...o.pass });
  const lead = actorNamed(run, w.name), me = { kind: kinds[0] };
  if (lead && o.tick) follow(run, lead, (pos, el) => o.tick(me, pos, el));
  if (!lead || kinds.length < 2) return done;
  const lag = o.lag || 1000;
  const list = kinds.slice(1).map((k, i) => { const f = follower(run, ctx, k, lag * (i + 1)); f.tick = (pos) => o.tick && o.tick(f, pos, f.el); return f; });
  const [r] = await Promise.all([done, followTrail(run, lead, list, { pose: (f, m) => f.pose(m), tick: (f, pos) => f.tick(pos) })]);
  list.forEach((f) => f.stop()); // their walk cycles end with them
  return r;
}
// A little hop for joy on the spot (the frame window jumps; the walk goes on).
const hop = (run, el) => el && el.fr && run.fx(el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(-12px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 440, easing: "ease-out" });
// Bats fluttering across the night sky, three of them a little apart, low
// enough to cross the cards (where their outline shows) rather than the headings.
function batsFlyby(run) {
  const S = sprites(), d = run.hwSide > 0 ? -1 : 1;
  const one = (y0, ms) => flyby(run, {
    sprite: S.bat, name: "bat", dir: d, ms, frames: 2, frameMs: 150,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: y0 + 3 * Math.sin(t * Math.PI * 5) }), slope: () => 0,
  });
  return Promise.all([one(22, 5200), run.sleep(600).then((go) => go && one(28, 5800)), run.sleep(1300).then((go) => go && one(25, 5500))]);
}

// ---- one sequence
async function halloween(run, ctx) {
  const p = plan(ctx);
  run.hwTurn = (run.hwTurn || 0) + 1;
  if (!(await run.settle(1500))) return;
  const d = lanternsFor(run, p), bats = batsFor(run, p);
  websFor(run, p);
  wrappersFor(run, p);
  const once = (w, s) => { w.seen = w.seen || new Set(); if (w.seen.has(s)) return false; w.seen.add(s); return true; };
  // The lead-up's chores: one a sequence, at the first unfinished spot the
  // child reaches; once all are done, a hop at each instead. With no card
  // tops to walk (the child strolls along the screen's bottom edge) the
  // chore is done on a spot as it strolls by.
  const chore = (dec, todo, work, reach) => {
    const all = !dec || !dec.data.spots.some(todo);
    let did = false;
    if (!all && DECOR.forPass(run.owner).length < 2) {
      did = true;
      run.sleep(2500).then((go) => { const s = go && !dec.dead && dec.data.spots.find(todo); if (s) work(s); });
    }
    return (w, pos, el) => {
      const s = spotAt(dec, pos, reach);
      if (!s || !once(w, s)) return;
      if (all) hop(run, el);
      else if (!did && todo(s)) { did = true; work(s); }
    };
  };

  if (p.scene === "carve") {
    // 29 Oct by day: the child carves a pumpkin (seeds fly).
    await troupe(run, ctx, ["kid"], {
      tick: chore(d, (s) => s.frame === PLAIN, (s) => {
        pop(run, spotFrame(d, s, CARVE));
        puff(run, s.cx, s.top - 10, { parent: d.g, n: 6, spread: 22, colour: "#f2c443" });
        puff(run, s.cx, s.top - 12, { parent: d.g, n: 4, spread: 18, colour: "#f28a1d" });
      }),
    });
    await run.sleep(1500);
  } else if (p.scene === "light") {
    // 29 Oct from dusk: the child lights a carved pumpkin; its glow comes up.
    await troupe(run, ctx, ["kid"], {
      tick: chore(d, (s) => s.frame !== LIGHT, (s) => { s.frame = LIGHT; s.fresh = true; DECOR.redraw(d); pop(run, spotEl(d, s)); }),
    });
    await run.sleep(1500);
  } else if (p.scene === "hang") {
    // 30 Oct: the child ties paper bats on a string.
    await troupe(run, ctx, ["kid"], {
      tick: chore(bats, (s) => s.frame === BARE, (s) => {
        const box = bats.boxes.get(s.el);
        pop(run, spotFrame(bats, s, HUNG));
        if (box) hangBats(run, box, s, true);
        puff(run, s.cx, s.top - 12, { parent: bats.g, n: 5, spread: 22, colour: "#2a2433" });
      }, 24),
    });
    await run.sleep(1500);
  } else if (p.scene === "parade") {
    // The day, by day: a small costume parade; each child hops for joy at every pumpkin.
    await troupe(run, ctx, troupeOf("parade", run.hwTurn), {
      lag: 650, pass: { speed: 55 },
      tick: (w, pos, el) => { const s = spotAt(d, pos); if (s && once(w, s)) hop(run, el); },
    });
    await run.sleep(1200);
  } else if (p.scene === "trick") {
    // From dusk: trick-or-treating, card to card; at each lit pumpkin sweets pop into the bucket.
    const walk = troupe(run, ctx, troupeOf("trick", run.hwTurn), {
      lag: 1100, pass: { speed: 60 },
      tick: (w, pos, el) => {
        const s = spotAt(d, pos);
        if (!s || !once(w, s)) return;
        hop(run, el);
        const bx = pos.x + (pos.d || 1) * 8, by = pos.top + 22;
        SWEETS.forEach((colour) => puff(run, bx, by, { parent: d ? d.g : undefined, n: 1, spread: 14, colour, dy: -6 }));
      },
    });
    await Promise.all([walk, p.flyby ? run.sleep(2500).then((go) => go && batsFlyby(run)) : null]);
    await run.sleep(1200);
  } else if (p.scene === "cat") {
    // The small hours (the night before each date; on 1 Nov Halloween's late night,
    // with bats across the sky), dawn on the 31st and the evening of 1 Nov: the black cat walks the porches.
    await Promise.all([troupe(run, ctx, ["cat"], { pass: { speed: 48, cycle: 560 } }), p.flyby ? run.sleep(1500).then((go) => go && batsFlyby(run)) : null]);
    await run.sleep(1500);
  } else {
    // 1 Nov: two children sit on a card counting and swapping their sweets.
    await pairScene(run, ctx);
  }
}

// The pair on a card for the window: frames stepped in a loop; a sweet now and then.
async function pairScene(run, ctx) {
  const S = sprites(), wet = ctx.family === "rain" || ctx.family === "storm" || ctx.family === "snow";
  if (!run.hwPair || run.hwPair.dead) {
    const porch = porchCards(run), cards = upperCards(DECOR.forDecor(run.owner), 120, 0.8);
    const c = cards.find((k) => !porch.slice(0, 2).includes(k.el)) || cards.find((k) => k.el === porch[1]) || cards[0];
    if (!c) return run.sleep(4000);
    const sp = wet ? S.pairUmb : S.pair;
    run.hwPair = cardSpots(run, "pair", [{ el: c.el, frac: 0.55, frame: 0 }], {
      h: sp.h, sink: 3, sprite: () => sp,
      drawn: (box) => {
        const img = box.el.querySelector("img"), w = sp.w, k = (n) => ({ transform: `translateX(${-n * w}px)`, easing: "steps(1,end)" });
        if (wet) box.el.querySelector("[data-spot]").dataset.look = "umbrella";
        if (run.hwPairLoop) run.hwPairLoop.cancel(); // a redraw: the old picture's loop goes with it
        run.hwPairLoop = run.fx(img, [0, 0, 1, 0, 2, 0, 1, 2, 3, 3, 0].map((n, i, a) => ({ ...k(n), offset: i / (a.length - 1) })), { duration: 8800, iterations: Infinity });
      },
    });
  }
  const pair = run.hwPair;
  for (let i = 0; i < 4; i++) {
    if (!(await run.sleep(2600 + Math.random() * 1400))) return;
    const s = pair && !pair.dead && pair.data.spots[0];
    if (!s || s.top == null) continue;
    puff(run, s.cx, s.top - 10, { parent: pair.g, n: 2, spread: 12, colour: SWEETS[i % SWEETS.length], ms: 600 });
    if (ctx.band === "freezing") breath(run, s.cx + (i % 2 ? 18 : -18), s.top - 22, { parent: pair.g });
  }
}

defineSeason({
  id: "halloween-us",
  name: "Halloween",
  since: "0.2.6",
  cultures: ["usa"],
  date: DATE.fixed(10, 31),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 1 } },
  play: halloween,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "dusk" },
    actor: { name: "the ghost", select: '[data-sf-actor="ghost"]' },
    decor: { name: "the jack-o'-lanterns", id: "lanterns", min: 1 },
  },
  internals: {
    ART, HW_PAL, COSTUME, COSTUMES, ACTOR, KID, CAT, BAT, LANTERN, LANTERN_SNOW, BATS, PAPER_BAT, BAT_AT, WEB, PAIR, PAIR_UMB, WRAPPERS,
    PLAIN, CARVE, LIGHT, SLUMP, BARE, HUNG, costumeFrames, plan, troupeOf, sprites,
  },
});
} // end of the show's own code
}

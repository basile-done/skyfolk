// Skyfolk 0.3.3, show file "mummers-us": built from src/seasons/mummers-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "mummers-us";
export const helpers = ["diary","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, WILD, blank, blankCost, blankFirst, bob, breath, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, fadeIn, firstBox, fr, frameHtml, grid, groupPass, hl, lampsLit, lazyArt, line, out, propLive, propSet, px, rise, route, routeVia, shadesOn, shown, snowTop, spotNeed, stamp, steadyGlowHtml, trailSpot, windOf } = K;
{ // the show's own code
// mummers-us: the Mummers Parade (Philadelphia, 1 January: a string band in feathered suits struts by, a comic under a tiered umbrella in the afternoon; in rain they wait under an awning)
//
// One day, nothing before or after. By the time of day:
//   small hours  the three players try the march in their suits; the tall
//                feather pieces wait on a rack
//   dawn         they set off wearing them; one spare on the rack
//   morning      the band (banjo, saxophone, accordion) marches, stops once
//                and plays; two neighbours watch and wave
//   afternoon    the band, then the comic strutting under a tiered umbrella;
//                once in the day a huge feathered costume stands far off
//   dusk, night  the last band passes, a little slower
// The watchers stand on a card of their own that the walk never uses.
// Weather: rain, storm and exceptional weather: the parade waits, the band
// plays under an awning; windy: no tall feather pieces, no huge costume, the
// umbrella of two canopies held low; snow on caps and feathers; breath and
// stamping when freezing; dark glasses for the watchers in the heat.

// ---- art
const MM_PAL = {
  ...PAL,
  x: "#c68a5e", z: "#8a5a3c", // the skins (with s)
  T: "#1f9e9a", t: "#136c6c", m: "#d6388e", i: "#ff9ccd", C: "#f7ecc8", G: "#ffd23a", q: "#a87410",
  M: "#8a3d34", O: "#ff8a2a", L: "#9ad83a", P: "#7c4fc4", H: "#7a8a99",
};
const SKINS = ["s", "x", "z"];
const sheet = (w, h, draw) => { const g = blank(w, h).map((r) => [...r]); draw(g); return out(g); };
const put = (g, rows, x, y) => rows.forEach((r, j) => [...r].forEach((ch, k) => ch !== "." && px(g, x + k, y + j, ch)));

// A player, 16 × 20: walk 0–3, jump 4, stand 5, playing 6 and 7.
const UPPER = [
  ".......nm.......", ".....TTTTTT.....", "....TTTTTTTT....", ".....ssssss.....", ".....skssks.....", ".....ssMMss.....", ".....ssssss.....",
  "..mnmTTTTTTmnm..", ".nmnmTTTTTTmnmn.", "..mmTTTTTTTTmm..", "...TTTTTTTTTT...", "....TTTTTTTT....", "....GnGnGnGn....", "....tttttttt....",
];
const LEGS = {
  a: ["...ttt....ttt...", "...tt......tt...", "..mm........mm..", "..mm........mm..", "..kk........kk..", ".kkk........kkk."],
  b: ["....ttt..ttt....", "....tt....tt....", "....tt....tt....", "....mm....mm....", "....kk....kk....", "...kkk....kkk..."],
  c: ["....ttt..ttt....", "...tt......tt...", "...tt......tt...", "..mm........mm..", "..kk........kk..", "..kk........kk.."],
  tuck: ["...ttt....ttt...", "..mm........mm..", "..kk........kk..", "................", "................", "................"],
};
const STEPS = ["a", "b", "c", "b", "tuck", "b", "b", "b"];
const BANJO_DRUM = ["..aaaa..", ".aCCCCa.", "aCCCCCCa", "aCCCCCCa", "aCCCCCCa", ".aCCCCa.", "..aaaa.."];
const INSTRUMENT = {
  banjo(g, f) {
    line(g, 8, 11, 15, 4, "a");
    line(g, 9, 11, 15, 5, "a");
    put(g, BANJO_DRUM, 2, 9);
    put(g, ["ss", "ss"], 12, 6); // the hand on the neck
    put(g, ["ss"], 8, f === 7 ? 13 : 12); // the strumming hand
  },
  sax(g, f) {
    const up = f === 7 ? -1 : 0;
    line(g, 8, 6, 8, 8, "q");
    for (let y = 8; y <= 15 + up; y++) { hl(g, 8, 9, y, "G"); px(g, 10, y, "q"); }
    put(g, ["....GGGG.", "....qyyq.", ".....GGq.", "G....GGq.", "GG..GGq..", ".GGGGq..."], 8, 10 + up);
    put(g, ["ss"], 7, 10);
    put(g, ["ss"], 7, 13);
  },
  accordion(g, f) {
    const open = f === 1 || f === 3 || f === 7, x0 = open ? 1 : 3, x1 = open ? 14 : 12;
    for (let x = x0; x <= x1; x++) for (let y = 9; y <= 14; y++) px(g, x, y, x < x0 + 3 || x > x1 - 3 ? (x === x0 + 1 || x === x1 - 1) && y % 2 ? "n" : "r" : x % 2 ? "d" : "C");
    put(g, ["s", "s"], x0, 11);
    put(g, ["s", "s"], x1, 11);
  },
};
const player = (kind) => STEPS.map((l, f) => sheet(16, 20, (g) => { put(g, [...UPPER, ...LEGS[l]], 0, 0); INSTRUMENT[kind](g, f); }));
// Written as { name } so that the conformance test finds the self-test's
// actor ("banjo") named in the source.
const PLAYERS = [{ name: "banjo" }, { name: "sax" }, { name: "accordion" }].map((p) => p.name);
const PLAYER_SKIN = { banjo: "s", sax: "x", accordion: "z" };
const dressed = (frames, skin) => frames.map((f) => f.map((row) => row.replace(/s/g, skin)));

// The tall feather piece worn on a player's back, 20 × 17: a fan of plumes
// rising from the shoulders (worn at FAN_AT, below the head's top).
const FAN = sheet(20, 17, (g) => {
  for (let y = 0; y < 17; y++) for (let x = 0; x < 20; x++) {
    const dx = x - 9.5, dy = 13.5 - y, r = Math.hypot(dx, dy * 0.82), a = Math.atan2(dy, dx) * (180 / Math.PI);
    if (r > 10 || r < 1 || dy < -2.5) continue;
    const ray = Math.floor((a + 200) / 18) % 2;
    if (r > 8.6 && !ray) continue; // scalloped tips
    px(g, x, y, r > 7.2 ? "C" : r > 4 ? (ray ? "m" : "i") : "G");
  }
});
// Where it is worn, [dx, dy] px from the player's top left: behind the back,
// the plumes rising from the shoulders.
const FAN_AT = [-12, -6];
// Snow on it, an overlay on its outlined grid: on the top of the coloured
// rays of the upper half, where white shows (the cream tips would hide it).
const FAN_SNOW = sheet(22, 19, (g) => {
  for (let x = 0; x < 20; x++) for (let y = 0; y <= 11; y++) {
    const ch = FAN[y][x];
    if (ch === "m" || ch === "i") { px(g, x + 1, y + 1, "n"); break; }
    if (ch === "G") break;
  }
});

// The comic, 24 × 34, front three-quarter: a plain brimmed hat, a patch
// jacket and trousers, arms out; the umbrella's canopies stacked on one pole
// held in one hand. Frames 0–3 strut, 4 jump, 5 stand.
const CANOPY = [
  ["..rrrr..", ".rrrrrr.", "rrrrrrrr", "r.r..r.r"],
  ["...yyyyyy...", ".yyyyyyyyyy.", "yyyyyyyyyyyy", "y.y.y..y.y.y"],
  ["....uuuuuuuu....", "..uuuuuuuuuuuu..", "uuuuuuuuuuuuuuuu", "u.u.u.u..u.u.u.u"],
];
function comicFrame(f, tiers) {
  return sheet(24, 34, (g) => {
    const low = tiers === 2 ? 2 : 0, pump = [0, -1, 0, -1, -1, 0][f] + low, lift = [0, 1, 0, 1, 1, 0][f];
    // the pole and canopies (two are held lower and lean over)
    line(g, 15, 3 + pump + (tiers === 2 ? 4 : 0), 15, 22 + pump, "a");
    CANOPY.slice(3 - tiers).forEach((c, k) => put(g, c, 15 - (c[0].length >> 1) + (tiers === 2 ? 2 - k : 0), pump + 1 + k * 4 + (tiers === 2 ? 4 : 0)));
    // hat, face
    put(g, ["..aaaa..", "..aGGa..", "aaaaaaaa"], 3, 14);
    put(g, ["ssssss", "skssks", "ssssss", ".sMMs."], 4, 17);
    // jacket in patches
    for (let y = 21; y <= 26; y++) for (let x = 3; x <= 10; x++) px(g, x, y, (Math.floor((x - 3) / 2) + Math.floor((y - 21) / 2)) % 2 ? "L" : "O");
    // the arm holding the pole, and the free arm pumping
    line(g, 11, 22, 14, 21 + pump, "O");
    put(g, ["ss", "ss"], 15, 20 + pump);
    line(g, 2, 22, 0, 23 - lift * 3, "L");
    put(g, ["ss", "ss"], 0, 23 - lift * 3);
    // trousers and shoes: the knees alternately high
    const leg = (x, up, ch) => {
      for (let y = 27; y <= 31 - up; y++) hl(g, x, x + 2, y, ch);
      hl(g, x, x + 2, 32 - up, "a");
      hl(g, x, x + 2, 33 - up, "k");
    };
    leg(3, f === 1 || f === 4 ? 3 : 0, "O");
    leg(8, f === 3 || f === 4 ? 3 : 0, "L");
  });
}
const COMIC = [0, 1, 2, 3, 4, 5].map((f) => comicFrame(f, 3));
const COMIC_LOW = [0, 1, 2, 3, 4, 5].map((f) => comicFrame(f, 2));

// The neighbours: a watcher and a child, standing and waving.
const WATCHER = [
  ["....aaaa....", "...aaaaaa...", "...ssssss...", "...skssks...", "...ssssss...", "....sMMs....", "...uuuuuu...", "..uuuuuuuu..", "..uuuuuuuu..", "..uuuuuuuu..", "..suuuuuus..", "...uuuuuu...", "...HHHHHH...", "...HH..HH...", "...HH..HH...", "...HH..HH...", "...kk..kk...", "..kkk..kkk.."],
];
WATCHER.push(fr(WATCHER[0], { 2: "...ssssss.ss", 3: "...skssks.ss", 4: "...ssssss.u.", 5: "....sMMs.uu.", 7: "..uuuuuuuu..", 10: "..suuuuuu..." }));
const CHILD = [
  ["...bbbb...", "..bbbbbb..", "..ssssss..", "..skssks..", "...sMMs...", "..rrrrrr..", ".rrrrrrrr.", ".rrrrrrrr.", ".srrrrrrs.", "..HHHHHH..", "..HH..HH..", "..HH..HH..", "..kk..kk..", ".kkk..kkk."],
];
CHILD.push(fr(CHILD[0], { 1: "..bbbbbbss", 2: "..ssssssss", 3: "..skssks.r", 4: "...sMMs.rr", 8: ".srrrrrr.." }));
// dark glasses one pixel past each eye of the face's eye row
const shadesOf = (frames, row) => shadesOn(frames, (f) => [row, f[row].indexOf("k") - 1, f[row].lastIndexOf("k") + 1]);

// The rack, 26 × 24: frame 0 two feather pieces, 1 one.
const RACK = [2, 1].map((n) => sheet(26, 24, (g) => {
  hl(g, 0, 25, 2, "a");
  for (const x of [1, 24]) line(g, x, 2, x, 23, "a");
  hl(g, 0, 3, 23, "a");
  hl(g, 22, 25, 23, "a");
  if (n > 1) put(g, FAN, 6, 1);
  put(g, FAN, 0, 5);
}));
// The huge costume seen far off, 42 × 36 at scale 1: a wide half-circle of
// plumes with fixed sequins, a small wearer in front.
const FAR = [sheet(42, 36, (g) => {
  for (let y = 0; y < 34; y++) for (let x = 0; x < 42; x++) {
    const dx = x - 20.5, dy = 24 - y, r = Math.hypot(dx * 0.95, dy * 0.95), a = Math.atan2(dy, dx) * (180 / Math.PI);
    if (r > 21 || dy < -5) continue;
    const ray = Math.floor((a + 200) / 12) % 2;
    if (r > 19 && !ray) continue;
    px(g, x, y, (x * 7 + y * 5) % 23 === 0 ? "n" : r > 14 ? (ray ? "G" : "P") : r > 8 ? (ray ? "P" : "i") : "G");
  }
  put(g, ["..ssss..", "..skks..", "..ssss..", ".TTTTTT.", "TTTTTTTT", "sTTTTTTs", ".TTTTTT.", ".tttttt.", ".tt..tt.", ".tt..tt.", ".tt..tt.", ".kk..kk."], 17, 24);
})];
// The awning, 108 × 46 (tall enough for the comic's umbrella) or 108 × 36
// (the players only): a striped roof with a scalloped edge on two posts.
const awning = (h) => [sheet(108, h, (g) => {
  for (let x = 0; x < 108; x++) {
    const ch = Math.floor(x / 9) % 2 ? "n" : "r";
    for (let y = 0; y < 6 + (x % 9 > 1 && x % 9 < 7 ? 2 : 0); y++) px(g, x, y, ch);
  }
  for (const x of [1, 105]) for (let y = 6; y < h; y++) hl(g, x, x + 1, y, "a");
})];
const NOTE = [["..kk.", "..k.k", "..k..", "..k..", "kkk..", "kkk.."]];

const ART = {};
for (const k of PLAYERS) ART[k] = { frames: dressed(player(k), PLAYER_SKIN[k]), pal: MM_PAL };
Object.assign(ART, {
  comic: { frames: COMIC, pal: MM_PAL }, comicLow: { frames: COMIC_LOW, pal: MM_PAL },
  fan: { frames: [FAN], pal: MM_PAL }, fanSnow: { frames: [FAN_SNOW], ring: false, pal: MM_PAL },
  playerSnow: { frames: snowTop(player("sax"), { maxRow: 2, rel: true }), ring: false },
  comicSnow: { frames: snowTop(COMIC, { maxRow: 12 }), ring: false }, comicLowSnow: { frames: snowTop(COMIC_LOW, { maxRow: 8, rel: true }), ring: false },
  watcher: { frames: dressed(WATCHER, "x"), pal: MM_PAL }, child: { frames: CHILD, pal: MM_PAL },
  watcherSnow: { frames: snowTop(WATCHER, { maxRow: 2 }), ring: false }, childSnow: { frames: snowTop(CHILD, { maxRow: 2 }), ring: false },
  watcherShades: { frames: shadesOf(WATCHER, 3), ring: false }, childShades: { frames: shadesOf(CHILD, 3), ring: false },
  rack: { frames: RACK, pal: MM_PAL }, far: { frames: FAR, scale: 1, pal: MM_PAL }, awning: { frames: awning(46), pal: MM_PAL }, awningLow: { frames: awning(36), pal: MM_PAL },
  note: { frames: NOTE, ring: false },
});
const sprites = lazyArt(ART);

// ---- the plan (pure)
const SCENES = ["gather", "setoff", "march", "strut", "last", "last"]; // by cell(ctx)
const sceneOf = (ctx) => SCENES[cell(ctx)];
// st: what the date has seen ({ far: the huge costume was shown }).
function plan(ctx, st) {
  st = st || {};
  const scene = sceneOf(ctx), f = ctx.family, under = f === "rain" || WILD(f), windy = windOf(ctx) === 2;
  return {
    scene, under, windy,
    packs: !windy && scene !== "gather",
    rack: scene === "gather" ? 2 : scene === "setoff" ? 1 : 0,
    comic: scene === "strut",
    child: !under && scene !== "gather" && scene !== "setoff",
    far: scene === "strut" && !under && !windy && f !== "snow" && !st.far,
    speed: scene === "last" ? 38 : 45,
    stamp: ctx.band === "freezing", lamps: lampsLit(ctx),
  };
}

// Would a walk over legs cross box { x, y, w, h }? The legs, the jumps
// between them, the drop in at the start and the leap off at the end, which
// goes on to the screen's edge (vw wide) the way the last leg goes.
function hits(legs, box, height = 80, vw = typeof innerWidth === "number" ? innerWidth : 1e5) {
  const over = (x0, x1, y0, y1) => Math.min(x0, x1) < box.x + box.w && Math.max(x0, x1) > box.x && y0 < box.y + box.h && y1 > box.y;
  const half = 28, first = legs[0], last = legs[legs.length - 1], d = Math.sign(last.x1 - last.x0) || 1;
  if (over(first.x0 - half, first.x0 + half, 0, first.y)) return true;
  if (over(last.x1 - d * half, d > 0 ? vw + 60 : -60, last.y - height - 60, last.y + 100)) return true;
  return legs.some((L, g) => {
    if (over(Math.min(L.x0, L.x1) - half, Math.max(L.x0, L.x1) + half, L.y - height, L.y)) return true;
    const P = legs[g - 1];
    return !!P && over(Math.min(P.x1, L.x0) - half, Math.max(P.x1, L.x0) + half, Math.min(P.y, L.y) - height - 30 - Math.abs(L.x0 - P.x1) * 0.15, Math.max(P.y, L.y));
  });
}
// Where the band stops: at least need px along the route, on a leg's middle
// or further. → { leg, x } or null.
function stopSpot(legs, need) {
  let before = 0;
  for (let g = 0; g < legs.length; g++) {
    const L = legs[g], len = Math.abs(L.x1 - L.x0), at = Math.max(len / 2, need - before);
    if (at <= len) return { leg: g, x: L.x0 + Math.sign(L.x1 - L.x0) * at };
    before += len;
  }
  return null;
}

// ---- where a standing thing goes
// The cards with a blank spot for { w, up } above them first (#81), then the
// others by how much their least bad spot covers, each in the order given:
// when no card is blank, the one that hides least, not the first in order.
// (Each pick wraps it in blankFirst, which then keeps that order.)
function leastFirst(cards, spot) {
  const need = spotNeed(spot), cost = new Map(cards.map((c) => [c, need ? blankCost(c, need) : 0]));
  return cards.slice().sort((a, b) => cost.get(a) - cost.get(b));
}

// ---- the watchers' stand (and the rack), on a card of its own
const STAND_W = 96, STAND_H = 52;
function standOn(X) {
  const { run, S, ctx, P, W, phone } = X, look = LOOKS.of(ctx);
  const data = { rack: P.rack, child: P.child && !phone, lamp: P.lamps, acc: look.acc === "snow" ? "Snow" : look.acc === "shades" ? "Shades" : "" };
  if (propLive(W.stand)) { propSet(run, W.stand, data, false); return W.stand; }
  return (W.stand = run.decorate({
    id: "mm-stand", zone: "centre-top", at: 0.8, w: STAND_W, h: STAND_H, inset: 8, sink: 2,
    data: { ...data, el: null, wave: 0, flip: false },
    pick: (cards, d) => {
      if (!cards.some((c) => c.el === d.data.el)) {
        const fit = cards.filter((c) => c.room >= 56 && c.width >= STAND_W + 20 && c.top < innerHeight - 90).sort((a, b) => b.top - a.top || a.left - b.left);
        const spot = { w: STAND_W, up: STAND_H - 2 }, best = blankFirst(leastFirst(fit, spot), spot)[0];
        d.data.el = best ? best.el : null;
      }
      return cards.filter((c) => c.el === d.data.el);
    },
    draw: (box) => {
      const d = box.data;
      const figure = (name, x, flip) => {
        const sp = S[name], f = d.wave, acc = d.acc && S[name + d.acc];
        return `<div data-figure="${name}" style="position:absolute;left:${x}px;top:${STAND_H - sp.h}px;width:${sp.w}px;height:${sp.h}px;transform-origin:50% 100%${flip ? ";transform:scaleX(-1)" : ""}">${frameHtml(sp, f)}${acc ? frameHtml(acc, f, 0, 0, { attrs: `data-look="${d.acc.toLowerCase()}"` }) : ""}</div>`;
      };
      box.el.innerHTML = (d.lamp ? steadyGlowHtml(80, STAND_W / 2, STAND_H - 20, { opacity: 0.45 }) : "")
        + (d.rack ? frameHtml(S.rack, 2 - d.rack, 0, STAND_H - S.rack.h, { attrs: `data-rack="${d.rack}"` }) : "")
        + figure("watcher", d.rack ? 62 : 18, d.rack ? true : d.flip)
        + (d.child && !d.rack ? figure("child", 56, d.flip) : "");
    },
    grow: (box) => fadeIn(box, 600),
  }));
}
// The watchers wave for ms.
async function wave(X, ms) {
  const { run, W } = X;
  for (let t = 0, k = 1; t < ms; t += 420, k++) {
    propSet(run, W.stand, { wave: k % 2 }, false);
    if (!(await run.sleep(420))) return;
  }
  propSet(run, W.stand, { wave: 0 }, false);
}
// The huge costume, once in the day, on a card of its own: placed before the
// band's route is chosen, which then keeps off its card and its box in every
// sequence it stands (bandRoute); never low enough for the bottom-edge walk.
function farOn(X) {
  const { run, S, W, D } = X;
  if (propLive(W.far)) return;
  const stand = W.stand && W.stand.data.el;
  const free = DECOR.forPass(run.owner).filter((c) => c.el !== stand && c.room >= 48 && c.width >= 80 && c.top < innerHeight - 90).sort((a, b) => a.top - b.top);
  const spot = { w: S.far.w, up: S.far.h - 2 }, card = blankFirst(leastFirst(free, spot), spot)[0];
  if (!card) return;
  W.far = run.decorate({
    id: "mm-far", zone: "top-right", w: S.far.w, h: S.far.h, inset: 10, sink: 2, data: { el: card.el },
    pick: (cards, d) => cards.filter((c) => c.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(S.far, 0, 0, 0, { attrs: "data-far" }); },
    grow: (box) => fadeIn(box, 1200),
  });
  if (firstBox(W.far)) diaryMark(D, "far");
}

// ---- the walkers
function walker(X, C, kind) {
  const { run, S, P, look } = X, comic = kind === "comic", key = comic ? (P.windy ? "comicLow" : "comic") : kind, sp = S[key];
  const a = C.actor(sp, kind, {
    dress: (el) => {
      LOOKS.dress(run, el, look, { strips: { snow: S[comic ? key + "Snow" : "playerSnow"] }, glow: 56, ...(comic ? COMIC_FACE : PLAYER_FACE) });
      if (!comic && P.packs) {
        const snow = look.acc === "snow";
        el.fl.insertBefore(run.wear(el, S.fan, FAN_AT[0], FAN_AT[1], "fan"), el.fr);
        if (snow) el.fl.insertBefore(run.wear(el, S.fanSnow, FAN_AT[0], FAN_AT[1], "fan-snow"), el.fr);
      }
      if (comic) { // the weave of the strut: a slight lean to and fro
        el.fr.style.transformOrigin = "50% 100%";
        run.fx(el.fr, [{ transform: "rotate(-6deg)" }, { transform: "rotate(6deg)" }], { duration: cycleOf(look), iterations: Infinity, direction: "alternate", easing: "ease-in-out" });
      }
    },
  });
  return { kind, a };
}
// Sweat and breath from the face, [dx, dy] px from the centre (towards the way
// it faces) and the top: a player's face is in the middle of its head; the
// comic's (52 × 72 px) is 10 px behind his middle, under the canopies.
const PLAYER_FACE = { brow: [3, 9], mouth: [3, 13] }, COMIC_FACE = { brow: [-10, 37], mouth: [-10, 43] };
const cycleOf = (look) => (look.hurry ? 320 : 480);
// Notes rise from the players for as long as the scene lasts.
async function notes(X, C, M) {
  const { run, S, P } = X;
  for (let i = 0; !C.done && !C.halted && !run.dead; i++) {
    const m = M[i % 3];
    if (shown(m.a.el)) rise(run, m.a.el, S.note, m.a.w / 2 + 10, 8, { up: 16, ms: 1300, dx: P.windy ? 18 : 0 });
    if (!(await run.sleep(450))) return;
  }
}
// The route: never over the card of the stand or of the huge costume, nor
// across either of them on the way in, between cards or on the way out; a
// last leg towards the nearer edge (a shorter leap off) is preferred. → legs,
// or null (then the band walks the bottom edge, below both).
function bandRoute(X) {
  const { run, W, side } = X, props = [W.stand, W.far].filter((w) => propLive(w));
  const boxes = props.map((w) => firstBox(w)).filter(Boolean), els = new Set([...props.map((w) => w.data.el), ...boxes.map((b) => b.card.el)]);
  const cards = DECOR.forPass(run.owner).filter((c) => !els.has(c.el));
  const free = (legs) => !boxes.some((b) => hits(legs, b));
  const near = (legs) => { const L = legs[legs.length - 1]; return (L.x1 - L.x0 > 0) === (L.x1 > innerWidth / 2); };
  for (const room of [76, 64]) {
    const legs = routeVia(run, { cards, side, room, max: 3, score: (l) => (free(l) ? (near(l) ? 2 : 1) : 0), enough: 2 });
    if (legs && free(legs)) return legs;
  }
  return null;
}
async function parade(X) {
  const { run, P, W, side, phone, look } = X;
  if (P.far) farOn(X);
  const legs = bandRoute(X);
  const box = propLive(W.stand) && firstBox(W.stand);
  if (box) propSet(run, W.stand, { flip: (legs ? legs[0].x0 : side > 0 ? 0 : innerWidth) < box.x + box.w / 2 }, false);
  const gap = phone ? 46 : 48, total = legs ? legs.reduce((n, L) => n + Math.abs(L.x1 - L.x0), 0) : 0;
  const speed = Math.max(P.speed, total / 14) * (look.hurry ? LOOKS.HURRY : 1);
  return castPass(run, { side, legs, speed, cycle: cycleOf(look), stand: 5 }, async (C) => {
    const M = [...PLAYERS, ...(P.comic ? ["comic"] : [])].map((k, i) => ({ ...walker(X, C, k), back: i < 3 ? i * gap : 2 * gap + 62 }));
    const need = M[M.length - 1].back + 16;
    const at = legs ? stopSpot(legs, need) : { leg: 0, x: innerWidth / 2 };
    const stops = at ? [{
      leg: at.leg, x: at.x,
      action: async () => {
        wave(X, 3000);
        for (const m of M) {
          if (m.kind === "comic") C.cycle(m.a, 0, 4, 560);
          else C.cycle(m.a, 6, 2, 420);
          if (P.stamp) bob(run, m.a, [0, -3, 0, -3, 0], 1200);
        }
        if (!(await C.wait(3000))) return false;
        M.forEach((m) => C.pose(m.a, 5));
        return true;
      },
    }] : [];
    notes(X, C, M);
    await groupPass(C, legs, M, {
      side, stops, stand: 5, maxMs: 15000,
      lag: (i, m) => (m.back / speed) * 1000,
      spot: (s, m) => trailSpot(legs || [edgeLeg(side)], s.leg, s.x, m.back),
    });
  });
}

// ---- waiting under the awning (rain): the same players, at one place
// The roof is only as tall as who stands under it: the comic's umbrella
// needs 96 px, the players and the rack 76.
const COVER_W = 220, coverH = (tall) => (tall ? 96 : 76), roofOf = (tall) => (tall ? "awning" : "awningLow");
// Who stands under the roof, left to right: [sprite, left px].
function underRoof(P) {
  const list = P.rack ? [["rack", 6]] : [];
  const x0 = P.rack ? 68 : P.comic ? 10 : 44;
  PLAYERS.forEach((k, i) => list.push([k, x0 + i * 48]));
  if (P.comic) list.push([P.windy ? "comicLow" : "comic", 158]);
  return list;
}
async function cover(X) {
  const { run, S, P, W } = X, list = underRoof(P);
  const data = { rack: P.rack, comic: P.comic, packs: P.packs, lamp: LOOKS.of(X.ctx, { indoor: true }).glow }, H = coverH(P.comic);
  const fits = (c) => c.width >= COVER_W + 12 && c.room >= H - 4;
  if (propLive(W.cover)) propSet(run, W.cover, data, false);
  else if (DECOR.forPass(run.owner).some(fits)) {
    W.cover = run.decorate({
      id: "mm-cover", zone: "centre-top", at: 0.5, w: COVER_W, h: H, inset: 6, sink: 2, data: { ...data, tall: P.comic, el: null },
      pick: (cards, d) => {
        if (!cards.some((c) => c.el === d.data.el)) {
          const spot = { w: COVER_W, up: H - 2 }, best = blankFirst(leastFirst(cards.filter(fits).sort((a, b) => b.width - a.width || a.top - b.top), spot), spot)[0];
          d.data.el = best ? best.el : null;
        }
        return cards.filter((c) => c.el === d.data.el);
      },
      draw: (box) => {
        const d = box.data;
        const roof = S[roofOf(d.tall)];
        box.el.innerHTML = frameHtml(roof, 0, 0, H - roof.h, { attrs: "data-awning" })
          + (d.lamp ? steadyGlowHtml(150, COVER_W / 2, H - 30, { opacity: 0.45 }) : "")
          + underRoof({ ...X.P, rack: d.rack, comic: d.comic }).map(([name, x]) => {
            const sp = S[name], isPlayer = PLAYERS.includes(name), y = H - sp.h;
            if (name === "rack") return frameHtml(sp, 2 - d.rack, x, y, { attrs: `data-rack="${d.rack}"` });
            return (isPlayer && d.packs ? frameHtml(S.fan, 0, x + FAN_AT[0], y + FAN_AT[1], { attrs: "data-fan" }) : "") + frameHtml(sp, 5, x, y, { attrs: `data-under="${name}"` });
          }).join("");
        box.el.querySelectorAll("[data-under]").forEach((el, i) => {
          const sp = S[el.dataset.under], comic = el.dataset.under.startsWith("comic"), from = comic ? 0 : 6, n = comic ? 4 : 2;
          run.fx(el.querySelector("img"), [{ transform: `translateX(${-from * sp.w}px)` }, { transform: `translateX(${-(from + n) * sp.w}px)` }], { duration: comic ? 640 : 460, easing: `steps(${n})`, iterations: Infinity, delay: -i * 110 });
        });
      },
      grow: (box) => fadeIn(box, 700),
    });
  }
  if (firstBox(W.cover)) {
    for (let i = 0; i < 28; i++) {
      const box = firstBox(W.cover);
      const [name, x] = list.filter(([n]) => PLAYERS.includes(n))[i % 3];
      if (box) rise(run, box.el, S.note, x + S[name].w / 2 + 8, H - S[name].h + 4, { up: 14, ms: 1300 });
      if (!(await run.sleep(500))) return;
    }
    return;
  }
  // no card for the roof: they stand under it at the bottom of the screen
  return castPass(run, { legs: null }, async (C) => {
    const left = Math.max(0, Math.round((innerWidth - COVER_W) / 2)), floor = innerHeight - 2;
    const stand = (name, x, label) => {
      const sp = S[name], a = C.actor(sp, label);
      C.place(a, left + x + sp.w / 2, floor, 1);
      return a;
    };
    stand(roofOf(P.comic), 0, "awning");
    const players = [];
    for (const [name, x] of list) {
      const a = stand(name, x, name);
      if (name === "rack") C.pose(a, 2 - P.rack);
      else if (name.startsWith("comic")) C.cycle(a, 0, 4, 640);
      else {
        C.cycle(a, 6, 2, 460);
        if (P.packs) a.el.fl.insertBefore(run.wear(a.el, S.fan, FAN_AT[0], FAN_AT[1], "fan"), a.el.fr);
        players.push({ a });
      }
    }
    notes(X, C, players);
    await C.wait(14000);
  });
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites(), W = run.mm || (run.mm = { step: 0 }), D = diaryOf(run, "mmDate");
  const side = W.step++ % 2 ? -1 : 1, P = plan(ctx, D.st), phone = innerWidth < 600;
  const X = { run, S, ctx, P, D, W, side, phone, look: LOOKS.of(ctx) };
  // what no longer belongs goes; what stands comes at once
  const gone = [];
  if (P.under && propLive(W.stand)) { gone.push(DECOR.retire(W.stand)); W.stand = null; }
  if (propLive(W.cover) && (!P.under || W.cover.data.tall !== P.comic)) {
    const out = DECOR.retire(W.cover);
    W.cover = null;
    if (P.under) await out; // a roof of the other height takes its place: the old one has gone first
    else gone.push(out);
  }
  if ((P.scene !== "strut" || P.under || P.windy) && propLive(W.far)) { gone.push(DECOR.retire(W.far)); W.far = null; }
  if (!P.under) standOn(X);
  if (!(await run.settle(1500))) return;
  await (P.under ? cover(X) : parade(X));
  await Promise.all(gone);
  await run.sleep(1000 + Math.random() * 600);
}

defineSeason({
  id: "mummers-us",
  name: "Mummers Parade",
  since: "0.3.4",
  cultures: ["usa"],
  region: "Pennsylvania",
  date: DATE.fixed(1, 1),
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    actor: { name: "the banjo player", select: '[data-sf-actor="banjo"]' },
    decor: { name: "the watchers", id: "mm-stand", min: 1 },
  },
  internals: { ART, MM_PAL, SKINS, SCENES, PLAYERS, PLAYER_SKIN, UPPER, WATCHER, CHILD, FAN, FAN_SNOW, COMIC_FACE, sprites, plan, sceneOf, hits, stopSpot, underRoof, coverH, leastFirst },
});
} // end of the show's own code
}

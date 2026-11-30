// Skyfolk 0.1.2-beta.1, show file "anul-nou": built from src/seasons/anul-nou.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "anul-nou";
export default function (K) {
"use strict";
const { CAPS, DATE, DECOR, LOOKS, PAL, cardPass, defineSeason, flyby, fr, lazyArt, puff } = K;
{ // the show's own code
// anul-nou: Anul Nou, 29 Dec–3 Jan (lead-up 29–30: children rehearse Plugușorul on the cards with a bell and a cracking whip, then pull a little decorated plough, while a sorcova gets its paper flowers; 31 Dec: Plugușorul in full with wheat tossed for luck, from dusk rockets stand ready in bottles and a clock nears twelve, at night a child with a sparkler lights them and they burst as slow fireworks; 1 Jan: the sorcova taps every card into flower among confetti, a late rocket or two at night; afterglow 2–3 Jan: confetti thinning, a party hat, an empty glass and a spent rocket stick, a child sweeps)
//
// The Romanian New Year. On New Year's Eve children go from house to house
// with Plugușorul: a well-wishing verse, a bell (talanca), a whip that cracks
// and a small plough decorated with fir and ribbons; wheat is tossed for a
// good year. At midnight the fireworks. On the morning of 1 January children
// go with the sorcova, a stick of coloured paper flowers, and tap people
// lightly wishing them health. Four children carry the story: the bell boy
// (fur căciulă, sheepskin vest), the whip boy (black căciulă), the plough boy
// (cream căciulă) and a girl in a red headscarf with the sorcova.
//
// Fireworks are slow and elegant and stay small: each burst is a ring of a
// few dozen pixels that opens, droops and fades over ~2 s; never more than a
// handful at once and never a change of the whole screen (epilepsy-safe).
// Weather: rain or storm (a rocket in three fizzles with a sad puff, the
// others fly; umbrellas), fog (bursts become soft coloured glows), snow (snow
// on the hats, footprints, the plough cuts a furrow through the snow caps,
// confetti lies on the snow), freezing (breath puffs), wind (confetti blows
// off the cards sideways, bursts drift), night (fireworks; a warm glow around
// the children), by day paper poppers instead of fireworks.

// ---- art
const AN_PAL = {
  ...PAL,
  h: "#5b4638", f: "#eadcc0", m: "#d9a521", p: "#f49ac1", i: "#a46bd6", c: "#ee8a2c", x: "#7a7672", t: "#e2bd5a",
}; // h fur, f fleece, m brass, p pink, i violet, c orange, x ash grey, t straw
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
const SPARKLER = ["n.n", ".y.", "nyn", ".x.", ".x.", ".x.", ".x.", ".x.", ".x.", ".x."];
const BROOM = ["b.....", ".b....", "..b...", "..b...", ".rrr..", ".tttt.", "tttttt", "tttttt"];
const BUNDLE = ["yy.yy.yy", "rr.uu.ee", "rw.uw.ew", "rr.uu.ee", ".b..b..b", ".b..b..b", ".b..b..b"];
const POP = ["y...y", ".n.n.", "..y..", ".n.n.", "y...y"]; // the whip's crack

// Rockets. In flight 3 × 11 (red, blue, green); on the cards a rocket stands
// in a glass bottle, 7 × 16: frames loaded red / blue / green, then empty.
const ROCKET = [".y.", "yyy", "rrr", "rwr", "rrr", "rwr", "rrr", ".b.", ".b.", ".b.", ".b."];
const BODY = [{}, { r: "u" }, { r: "e" }];
const PAD_ROCKET = ["...y...", "..yyy..", "..rrr..", "..rwr..", "..rrr..", "..rwr..", "..rrr.."];
const BOTTLE = ["..eee..", ".eeeee.", ".egeee.", ".egeee.", ".egeee.", ".eeeee."];
const PAD = [
  ...BODY.map((m) => [...sub(PAD_ROCKET, m), "..ebe..", "..ebe..", "..ebe..", ...BOTTLE]),
  [...blank(7, 7), "..e.e..", "..e.e..", "..e.e..", ...BOTTLE],
];
const EMPTY = 3;
// A fountain (a small cone firework) on the first row of cards, 7 × 8: not set yet, ready, spent.
const CONE = ["...k...", "...y...", "..ryr..", "..yry..", ".ryryr.", ".yryry.", "ryryryr", "kkkkkkk"];
const FOUNTAIN = [blank(7, 8), CONE, fr(CONE, { 0: ".......", 1: ".......", 2: "..xxx..", 3: "..xkx.." })];
const UNSET = 0, READY = 1, SPENT = 2;
// The alarm clock, 11 × 12: ALMOST (the hands in a V before twelve), MIDNIGHT (both up).
const CLOCK_FACE = [
  "..k.....k..", ".kmk...kmk.", "..kkkkkkk..", ".kwwwrwwwk.", "kwwwwwwwwwk", "kwwwwwwwwwk",
  "krwwwkwwwrk", "kwwwwwwwwwk", "kwwwwwwwwwk", ".kwwwrwwwk.", "..kkkkkkk..", ".kk.....kk.",
];
const ALMOST = 0, MIDNIGHT = 1;
const CLOCK = [
  fr(CLOCK_FACE, { 4: "kwwkwwwwwwk", 5: "kwwwkkwwwwk" }),
  fr(CLOCK_FACE, { 3: ".kwwwkwwwk.", 4: "kwwwwkwwwwk", 5: "kwwwwkwwwwk" }),
];
// The sorcova being made, lying on a card (20 × 8): one more paper flower per frame, scraps of paper beside it.
const MAKE_FLOWERS = [[13, 4, "r"], [16, 3, "u"], [14, 1, "p"], [18, 1, "y"], [11, 2, "i"], [17, 6, "c"]];
const MAKING = MAKE_FLOWERS.map((_, n) => {
  let rows = [...blank(20, 6), ".bbbbbbbbbbbb.......", "..r.p..u.y.........."];
  for (const [x, y, c] of MAKE_FLOWERS.slice(0, n + 1)) rows = flowerAt(rows, x, y, c);
  return rows;
});
// A paper flower left on a tapped card, 5 × 6, in four colours.
const FLOWER = ["r", "u", "p", "y"].map((c) => flowerAt([".....", ".....", ".....", "..e..", ".ee..", "..e.."], 2, 1, c));
// What is left on a card after the party, 29 × 9: a party hat, an empty glass, a spent rocket stick (frame 1: the glass is gone).
const HAT = ["...n...", "...p...", "..pyp..", "..ypy..", ".pypyp.", ".ypypy.", "pypypyp", "yyyyyyy"];
const GLASS = ["gnnng", "gnnng", "gnnng", ".gng.", "..g..", "..g..", "..g..", ".ggg."];
const STICK = [".xx..........", "kxxkbbbbbbbbb", ".xx.........."];
function leftovers(glass) {
  const rows = blank(29, 9).map((r) => [...r]);
  const put = (art, x, y) => art.forEach((line, j) => [...line].forEach((ch, i) => { if (ch !== ".") rows[y + j][x + i] = ch; }));
  put(HAT, 0, 1);
  if (glass) put(GLASS, 10, 1);
  put(STICK, 16, 6);
  return rows.map((r) => r.join(""));
}
const WITH_GLASS = 0, NO_GLASS = 1;
const LEFTOVERS = [leftovers(true), leftovers(false)];

const ART = {
  bell: { frames: boy("bell"), pal: AN_PAL }, bellSnow: { frames: boy("bell", { snow: BOY_SNOW }), pal: AN_PAL },
  whip: { frames: boy("whip"), pal: AN_PAL }, whipSnow: { frames: boy("whip", { snow: BOY_SNOW }), pal: AN_PAL },
  plough: { frames: ploughKid(false), pal: AN_PAL }, ploughSnow: { frames: ploughKid(true), pal: AN_PAL },
  girl: { frames: girl(), pal: AN_PAL }, girlSnow: { frames: girl({ snow: GIRL_SNOW }), pal: AN_PAL },
  bellProp: { frames: [BELL], pal: AN_PAL }, whipProp: { frames: WHIP, pal: AN_PAL }, sorcovaProp: { frames: [SORCOVA], pal: AN_PAL },
  sparklerProp: { frames: [SPARKLER], pal: AN_PAL }, broomProp: { frames: [BROOM], pal: AN_PAL }, bundleProp: { frames: [BUNDLE], pal: AN_PAL },
  pop: { frames: [POP], pal: AN_PAL },
  rocket0: { frames: [ROCKET], pal: AN_PAL }, rocket1: { frames: [sub(ROCKET, BODY[1])], pal: AN_PAL }, rocket2: { frames: [sub(ROCKET, BODY[2])], pal: AN_PAL },
  pad: { frames: PAD, pal: AN_PAL }, fountain: { frames: FOUNTAIN, pal: AN_PAL }, clock: { frames: CLOCK, pal: AN_PAL }, making: { frames: MAKING, pal: AN_PAL },
  flower: { frames: FLOWER, pal: AN_PAL }, leftovers: { frames: LEFTOVERS, pal: AN_PAL },
};
const sprites = lazyArt(ART);

// ---- the story, as a plan per beat (pure; the unit tests check it)
//   scene: rehearse | plough (lead), plugusor | setup | fireworks (31 Dec),
//          sorcova | late (1 Jan), sweep (after)
//   troupe: the children on the cards, the first leads, the others follow
//   making: the sorcova's flowers [from, to] (frames of MAKING)
//   pads: rockets in bottles (lower cards); fountains: cones on the first row
//   (the child with the sparkler lights them); clock: its frame; confetti: how much lies on the cards
function plan(ctx) {
  const ph = ctx.phase;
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
    if (ph === "night") return { scene: "fireworks", pads: 3, fountains: 2, clock: MIDNIGHT };
    if (ph === "dusk") return { scene: "setup", pads: 3, fountains: 2, clock: ALMOST };
    return { scene: "plugusor", troupe: ["plough", "bell", "whip"], grains: true, making: [5, 5] };
  }
  return ph === "night" ? { scene: "late", pads: 2, fountains: 1, confetti: 1 } : { scene: "sorcova", confetti: 1 };
}
// What happens to the n-th rocket of a window: in rain or a storm every third
// fizzles; in fog it opens as a soft glow; otherwise a burst of sparks.
function rocketFate(ctx, n) {
  if (ctx.family === "rain" || ctx.family === "storm") return n % 3 === 1 ? "fizzle" : "burst";
  return ctx.family === "fog" ? "glow" : "burst";
}
const windy = (ctx) => ctx.condition === "windy" || ctx.condition === "windy-variant";

// Confetti and paper streamers lying along a card top W px wide, from a seed
// (the same pieces on every redraw): [{ x, y, w, h, c }], y ≤ 0 up from the
// surface. density 1 on New Year's Day, less as the days go by.
const CONFETTI = ["#d63a33", "#f2c443", "#2d5ea8", "#3f9a4a", "#f49ac1", "#a46bd6", "#ee8a2c"];
function confettiBits(W, density, seed) {
  let s = seed >>> 0;
  const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  const out = [], n = Math.round((W / 7) * density), streamers = Math.round((W / 140) * density);
  for (let i = 0; i < n; i++) out.push({ x: Math.round(rnd() * (W - 4)), y: -2 * Math.floor(rnd() * 2) - 2, w: rnd() < 0.3 ? 4 : 2, h: 2, c: CONFETTI[Math.floor(rnd() * CONFETTI.length)] });
  for (let k = 0; k < streamers; k++) {
    const x0 = Math.round(rnd() * Math.max(0, W - 24)), c = CONFETTI[Math.floor(rnd() * CONFETTI.length)];
    for (let j = 0; j < 10; j++) out.push({ x: x0 + j * 2, y: -2 - 2 * [0, 1, 2, 1][j % 4], w: 2, h: 2, c });
  }
  return out;
}

// Cards in the upper part of the screen, top to bottom, left to right.
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.8).sort((a, b) => a.top - b.top || a.left - b.left);
}

// ---- the children
// Where the front hand is (px on the outlined frame), the umbrella's top-left
// and the mouth (from the centre, from the top); the prop each one carries.
const HAND = [22, 20];
const KIDS = {
  bell: { name: "bell", key: "bell", prop: "bell", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  whip: { name: "whip", key: "whip", prop: "whip", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  plough: { name: "plough", key: "plough", prop: null, umbrella: [32, -14], mouth: [18, 14], glow: 80 },
  carrier: { name: "carrier", key: "bell", prop: "bundle", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  sparkler: { name: "sparkler", key: "whip", prop: "sparkler", umbrella: [4, -14], mouth: [6, 14], glow: 70 },
  sorcova: { name: "sorcova", key: "girl", prop: "sorcova", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
  sweeper: { name: "sweeper", key: "girl", prop: "broom", umbrella: [4, -14], mouth: [6, 14], glow: 64 },
};
// Props: the sprite, its top-left on the child, the point it turns round (px in the prop).
const PROPS = {
  bell: { key: "bellProp", x: 16, y: 18, origin: [6, 2] },
  whip: { key: "whipProp", x: 20, y: -2, origin: [2, 22], tip: [40, 0] },
  sorcova: { key: "sorcovaProp", x: 14, y: -4, origin: [8, 24] },
  sparkler: { key: "sparklerProp", x: 18, y: 2, origin: [4, 18], tip: [22, 4] },
  broom: { key: "broomProp", x: 20, y: 16, origin: [2, 2] },
  bundle: { key: "bundleProp", x: 10, y: 12, origin: [10, 8] },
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
// Where an actor stands now (its feet), read from its running transform (no layout).
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42, left: m.m41, w, h, d: el.fl && el.fl.style.transform ? -1 : 1 };
}
// A point on the child (px on its unmirrored frame) in viewport px.
const ptOn = (pos, px, py) => ({ x: pos.left + (pos.d < 0 ? pos.w - px : px), y: pos.top + py });
// The card whose top the feet are on (the shared measurement, snow caps included), or null.
function cardAt(pos) {
  if (DECOR.state !== "shown") return null;
  return DECOR.cards.find((c) => Math.abs(pos.y - (c.top - (c.cap ? 2 : 0))) <= 3 && pos.x >= c.l - 2 && pos.x <= c.r + 2) || null;
}
// Follow an actor while it is on the stage: tick(pos) every ~100 ms.
async function track(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el));
    if (!(await run.sleep(100))) return;
  }
}

// What a child does while walking (leader or follower): breath in the cold,
// the bell rings, the whip cracks, wheat is tossed, the sparkler sparkles.
// o.at(pos) for the scene's own business. → tick(pos)
function habits(run, ctx, K, prop, o = {}) {
  const S = sprites(), cold = ctx.band === "freezing";
  let breath = 0, act = performance.now() + 500 + Math.random() * 900, grain = performance.now() + 900, furrow = null;
  return (pos) => {
    const now = performance.now();
    if (pos.x < -200) return;
    if (cold && now > breath) {
      breath = now + 1300 + Math.random() * 600;
      puff(run, pos.x + pos.d * K.mouth[0], pos.top + K.mouth[1], { n: 3, spread: 7, colour: "#eef3fb", ms: 650 });
    }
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
    if (o.grains && K.prop === "bell" && now > grain) {
      grain = now + 1200 + Math.random() * 700;
      const g = ptOn(pos, HAND[0] + 2, HAND[1] - 2);
      puff(run, g.x + pos.d * 8, g.y, { n: 6, spread: 34, colour: "#e8c25a", ms: 760 });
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
  const el = [...run.stage.querySelectorAll(`[data-sf-actor="${K.name}"]`)].pop();
  if (el) track(run, el, habits(run, ctx, K, prop, o));
  return { el, done, prop };
}

// A child that follows another `lag` ms behind it on exactly its path (the
// drop onto the first card, the legs, the jumps, the exit), card-tied or
// fixed like the leader. It hops out as soon as the pass is halted (scroll,
// resize, dialog). Resolves true when it walked the whole way.
function companion(run, lead, ctx, who, lag, o = {}) {
  const S = sprites(), K = KIDS[who], look = lookOf(ctx), sp = kidSprite(S, K, look), { w, h } = sp;
  const el = run.actor(sp, K.name);
  for (const k of ["sfTied", "sfFixed"]) if (k in lead.dataset) el.dataset[k] = "";
  const prop = dressKid(run, el, K, look), tick = habits(run, ctx, K, prop, o);
  const strips = [...el.querySelectorAll("img.st")], cycle = look.hurry ? 480 / LOOKS.HURRY : 480;
  let loops = [], mode = "";
  const pose = (m) => {
    if (m === mode) return;
    mode = m;
    loops.forEach((a) => a.cancel());
    loops = [];
    strips.forEach((img) => { if (m === "walk") loops.push(run.loop(img, w, cycle, 4)); else img.style.transform = `translateX(${-4 * w}px)`; });
  };
  const trail = [];
  return (async () => {
    let placed = null, dentAt = null, last = 0;
    try {
      for (;;) {
        if (run.dead) return false;
        const now = performance.now();
        if (lead.isConnected) { const q = actorAt(lead); if (q.x > -400) trail.push({ t: now, x: q.x, y: q.y, d: q.d }); }
        if (run.halted) {
          if (placed) await run.fx(el, [{ opacity: 1 }, { opacity: 0 }], { duration: 240, fill: "forwards" }).finished.catch(() => {});
          return false;
        }
        const target = now - lag;
        while (trail.length > 1 && trail[1].t <= target) trail.shift();
        const s = trail.length && trail[0].t <= target ? trail[0] : null;
        if (s && s !== placed) {
          const jumping = placed && Math.abs(s.y - placed.y) > 0.8;
          pose(jumping || !placed ? "jump" : "walk");
          el.fl.style.transform = s.d < 0 ? "scaleX(-1)" : "";
          el.style.transition = placed ? "transform 90ms linear" : "none";
          el.style.transform = `translate(${Math.round(s.x - w / 2)}px,${Math.round(s.y - h + 2)}px)`;
          const pos = { x: s.x, y: s.y, top: s.y - h + 2, left: s.x - w / 2, w, h, d: s.d };
          if (!jumping) {
            const c = cardAt(pos);
            if (c && c.cap && (dentAt === null || Math.abs(s.x - dentAt) >= 14)) { dentAt = s.x; CAPS.dent(c, s.x - s.d * 3); }
          }
          if (now - last > 95) { last = now; tick(pos); }
          placed = s;
        }
        if (!lead.isConnected && (!trail.length || (trail.length === 1 && placed === trail[0]))) return true;
        if (!(await run.sleep(60))) return false;
      }
    } finally {
      loops.forEach((a) => a.cancel());
      el.remove();
    }
  })();
}

// The leader and its followers; the pass stays card-tied until the last
// follower is off the cards (so a scroll still sends them all away).
async function troupe(run, ctx, names, o = {}) {
  const lead = kidPass(run, ctx, names[0], o);
  if (!lead.el) return lead.done;
  const tied = "sfTied" in lead.el.dataset;
  const follow = names.slice(1).map((n, i) => companion(run, lead.el, ctx, n, 1100 * (i + 1), o));
  await lead.done;
  if (tied && !run.halted && !run.dead) run.tied = true;
  await Promise.all(follow);
  run.tied = false;
}

// ---- things on the cards (decorations)
// One thing per chosen card: spots = [{ el (the card), frac (along its top),
// frame }]. Remembers where each one is drawn (cx, top; x0, y0: the picture's
// top-left), so the story can find it after every redraw.
function spots(run, id, list, o) {
  return run.decorate({
    id, zone: "top", h: o.h, inset: 6, sink: o.sink != null ? o.sink : 2,
    data: { spots: list },
    pick: (cards, d) => cards.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const s = box.data.spots.find((k) => k.el === box.card.el), sp = o.sprite(box);
      const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
      box.el.innerHTML = `<div style="position:absolute;left:${left}px;top:${box.h - sp.h}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transform-origin:50% 100%"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-(s.frame || 0) * sp.w}px)"></div>`;
      Object.assign(s, { cx: box.x + left + sp.w / 2, top: box.card.top, x0: box.x + left, y0: box.y + box.h - sp.h });
    },
    grow: (box) => run.fx(box.el.firstChild, [{ transform: "translateY(-12px) scale(.6)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 520, delay: box.i * 140, easing: "cubic-bezier(.3,1.5,.6,1)", fill: "backwards" }),
  });
}
// Change one spot's frame in place (remembered for redraws); → its picture, or null.
function setFrame(d, s, frame) {
  s.frame = frame;
  const box = d && !d.dead && d.boxes.get(s.el), img = box && box.el.querySelector("img");
  if (!img) return null;
  img.style.transform = `translateX(${-frame * parseFloat(img.parentNode.style.width)}px)`;
  return box.el.firstChild;
}
const pop = (run, g) => g && run.fx(g, [{ transform: "scale(1,1)" }, { transform: "scale(1.2,.8)", offset: 0.3 }, { transform: "translateY(-4px) scale(.95,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 460, easing: "ease-out" });
const spotAt = (d, pos, reach = 15) => (d && !d.dead ? d.data.spots.find((s) => s.top != null && Math.abs(pos.y - s.top) < 8 && Math.abs(pos.x - s.cx) < reach) : null);
const colourPuff = (run, d, x, y, n = 2) => CONFETTI.forEach((colour) => puff(run, x, y, { parent: d.g, n, spread: 30, colour, ms: 560 }));

// The sorcova being made (lead-up; on 31 Dec it lies finished): one more paper flower each sequence.
function making(run, p) {
  const S = sprites(), [lo, hi] = p.making;
  const d = run.anMake;
  if (!d || d.dead) {
    const c = upperCards(DECOR.forPass(run.owner), 120)[1];
    if (c) run.anMake = spots(run, "sorcova", [{ el: c.el, frac: 0.35, frame: lo }], { h: S.making.h, sink: 1, sprite: () => S.making });
    return;
  }
  const s = d.data.spots[0];
  if (s.frame >= hi) return;
  const g = setFrame(d, s, s.frame + 1);
  pop(run, g);
  const [x, y] = MAKE_FLOWERS[s.frame];
  if (g) colourPuff(run, d, s.x0 + (x + 1) * 2, s.y0 + (y + 1) * 2, 1);
}

// The first row of cards, left to right.
const firstRow = (ok) => ok.filter((c) => c.top <= ok[0].top + 40).sort((a, b) => a.left - b.left);
// Cards for n fountains: on the first row, the third card from each end (the
// child with the sparkler drops onto one of the three outer cards of its
// side and walks inwards, so it passes them).
function fountainCards(cards, n) {
  const ok = upperCards(cards, 100);
  if (!ok.length) return [];
  const row = firstRow(ok), out = [row[Math.min(2, row.length - 1)]], far = row[Math.max(0, row.length - 3)];
  if (n > 1 && !out.includes(far)) out.push(far);
  return out.slice(0, n);
}
// Cards for n rockets: lower down, where a burst has room above it (the
// higher ones first), spread across the width; never a fountain's card.
function padCards(cards, n, avoid = []) {
  const ok = upperCards(cards, 100).filter((c) => !avoid.includes(c.el));
  const roomy = ok.filter((c) => c.top >= Math.min(260, innerHeight * 0.34)), pool = (roomy.length >= n ? roomy : ok).slice(0, 2 * n).sort((a, b) => a.left - b.left);
  const out = [];
  for (let j = 0; j < n && pool.length; j++) { const c = pool[Math.floor(((j + 0.5) * pool.length) / n)]; if (!out.includes(c)) out.push(c); }
  return out;
}
// Rockets standing in bottles on cards (made once a window).
function padsFor(run, n) {
  if (run.anPads && !run.anPads.dead) return run.anPads;
  const S = sprites(), all = DECOR.forPass(run.owner), avoid = run.anCones && !run.anCones.dead ? run.anCones.data.spots.map((x) => x.el) : [];
  const cards = all.length >= 2 ? padCards(all, n, avoid) : [];
  if (!cards.length) return null;
  const list = cards.map((c, i) => ({ el: c.el, frac: 0.15 + Math.random() * 0.6, colour: i % 3, frame: i % 3 }));
  return (run.anPads = spots(run, "rockets", list, { h: S.pad.h, sink: 2, sprite: () => S.pad }));
}
// Fountains on the first row (made once a window; at dusk not set yet).
function conesFor(run, n, frame) {
  if (run.anCones && !run.anCones.dead) return run.anCones;
  const S = sprites(), all = DECOR.forPass(run.owner), cards = all.length >= 2 ? fountainCards(all, n) : [];
  if (!cards.length) return null;
  const list = cards.map((c) => ({ el: c.el, frac: 0.25 + Math.random() * 0.5, frame }));
  return (run.anCones = spots(run, "fountains", list, { h: S.fountain.h, sink: 1, sprite: () => S.fountain }));
}
// A lit fountain sprays golden sparks for ms, then it is spent.
async function spray(run, ctx, d, s, ms) {
  setFrame(d, s, SPENT);
  const wind = windDir(run, ctx) * 22, end = performance.now() + ms, wet = ctx.family === "rain" || ctx.family === "storm";
  const colours = ["#ffb000", "#ffd76a", "#ff8a00", "#ffffff"];
  while (performance.now() < end && !run.dead && !d.dead) {
    if (DECOR.state === "shown") for (let i = 0; i < (wet ? 1 : 3); i++) {
      const p = document.createElement("div"), x = s.cx, y = s.y0 + 3, up = 26 + Math.random() * (wet ? 14 : 40), dx = (Math.random() - 0.5) * 34 + wind, a = `translate(${Math.round(x - 1)}px,${Math.round(y)}px)`;
      p.className = "pt";
      p.style.cssText = `width:3px;height:3px;background:${colours[Math.floor(Math.random() * colours.length)]};${RIM}`;
      d.g.appendChild(p);
      run.fx(p, [{ transform: `${a} translate(0,0)`, opacity: 1 }, { transform: `${a} translate(${dx * 0.6}px,${-up}px)`, opacity: 1, offset: 0.5, easing: "ease-in" }, { transform: `${a} translate(${dx}px,${-up * 0.4 + 10}px)`, opacity: 0 }],
        { duration: 700 + Math.random() * 300, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(90))) return false;
  }
  if (wet) puff(run, s.cx, s.y0 + 2, { parent: d.g, n: 5, spread: 14, colour: "#9aa3ad", ms: 800 });
  return true;
}
// Fill again what is used up (rockets: the empty bottles; fountains: the spent
// ones and any not set yet), one by one with a pop.
async function reload(run, d, full = (s) => s.colour, used = (s) => s.frame === EMPTY) {
  if (!d || d.dead) return;
  for (const s of d.data.spots) {
    if (!used(s)) continue;
    pop(run, setFrame(d, s, full(s)));
    if (!(await run.sleep(260))) return;
  }
}
// The alarm clock on the first card's top-right corner.
function clockFor(run, frame) {
  const S = sprites(), sp = S.clock;
  if (run.anClock && !run.anClock.dead) return run.anClock;
  const pads = [run.anPads, run.anCones].flatMap((d) => (d && !d.dead ? d.data.spots.map((s) => s.el) : []));
  const ok = upperCards(DECOR.forPass(run.owner), 100), c = ok.find((k) => !pads.includes(k.el) && k.top >= 150) || ok[0];
  if (!c) return null;
  return (run.anClock = run.decorate({
    id: "clock", zone: "top-right", w: sp.w, h: sp.h, inset: 8, sink: 2, data: { el: c.el, frame },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.style.overflow = "hidden"; box.el.style.transformOrigin = "50% 100%"; box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-box.data.frame * sp.w}px)">`; },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-12px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  }));
}
// Midnight strikes: the clock rings three times.
async function strike(run, d) {
  for (let i = 0; i < 3; i++) {
    const box = d && !d.dead && [...d.boxes.values()][0];
    if (box) {
      run.fx(box.el, [0, -12, 10, -8, 6, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 520, easing: "ease-out" });
      puff(run, box.x + box.w / 2, box.y + 4, { parent: d.g, n: 4, spread: 24, colour: "#ffe27a", ms: 520 });
    }
    if (!(await run.sleep(650))) return false;
  }
  return true;
}

// Confetti and streamers on every card (New Year's Day and after), and the
// parts already swept away (box-local px ranges per card).
function confettiFor(run, density) {
  if (run.anConf && !run.anConf.dead) return run.anConf;
  return (run.anConf = run.decorate({
    id: "confetti", zone: "top", h: 12, inset: 4, sink: 2, data: { density, swept: new Map() },
    draw(box) {
      const snow = box.ctx && box.ctx.family === "snow", base = box.h - 2 - (snow ? 4 : 0);
      const bits = confettiBits(box.w, density, Math.round(box.card.left) * 7919 + Math.round(box.card.width) * 104729);
      box.el.innerHTML = `<svg width="${box.w}" height="${box.h}" shape-rendering="crispEdges" style="filter:none">${bits.map((b) => `<rect x="${b.x}" y="${base + b.y}" width="${b.w}" height="${b.h}" fill="${b.c}"/>`).join("")}</svg>`;
      sweptOut(box);
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, delay: box.i * 60, fill: "backwards" }),
  }));
}
// Hide the pieces in the swept part of this box.
function sweptOut(box) {
  const r = box.data.swept && box.data.swept.get(box.card.el);
  if (!r) return;
  for (const el of box.el.querySelectorAll("rect")) if (+el.getAttribute("x") >= r[0] && +el.getAttribute("x") <= r[1]) el.style.display = "none";
}
// In the wind, now and then a few pieces blow off a card sideways (while `on.go`).
async function blow(run, d, dir, on) {
  while (on.go && !run.dead && d && !d.dead) {
    const boxes = [...d.boxes.values()], box = boxes[Math.floor(Math.random() * boxes.length)];
    if (box && DECOR.state === "shown") for (let i = 0; i < 3; i++) {
      const p = document.createElement("div"), x = box.x + Math.random() * box.w, y = box.y + box.h - 4;
      p.className = "pt";
      p.style.cssText = `width:${Math.random() < 0.4 ? 4 : 2}px;height:2px;background:${CONFETTI[Math.floor(Math.random() * CONFETTI.length)]}`;
      d.g.appendChild(p);
      const dx = dir * (50 + Math.random() * 60), lift = 6 + Math.random() * 14, a = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
      run.fx(p, [{ transform: `${a} translate(0,0) rotate(0)`, opacity: 1 }, { transform: `${a} translate(${dx * 0.5}px,${-lift}px) rotate(${dir * 180}deg)`, opacity: 1, offset: 0.5 }, { transform: `${a} translate(${dx}px,${lift * 0.4}px) rotate(${dir * 360}deg)`, opacity: 0 }],
        { duration: 1300 + Math.random() * 500, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(650 + Math.random() * 400))) return;
  }
}

// ---- fireworks (fixed to the screen)
const FLYER = { name: "rocket" }; // data-sf-actor of a rocket in the air
const SPARKS = [["#ff5a4a", "#ffb000"], ["#3d8bff", "#a8d4ff"], ["#2fc25b", "#ffb000"]];
const ACCENTS = ["#b55cff", "#ff5fb0", "#ffb000", "#ffffff"];
const RIM = "box-shadow:0 0 0 1px rgba(46,32,31,.55)"; // the sprites' dark outline: sparks read on white cards and on a dark sky
const windDir = (run, ctx) => (windy(ctx) ? (run.anWind || (run.anWind = Math.random() < 0.5 ? -1 : 1)) : 0);
// A spark or glow element on the stage at viewport px (data-an = kind); removed when its animation ends.
function particle(run, css, kf, opts, kind = "spark") {
  const p = document.createElement("div");
  p.className = "pt";
  p.dataset.an = kind;
  p.style.cssText = css;
  run.stage.appendChild(p);
  return run.fx(p, kf, { fill: "forwards", ...opts }).finished.then(() => { p.remove(); return true; }, () => { p.remove(); return false; });
}
// A burst: a ring of sparks opens slowly, droops and fades (peony, a double
// ring, or a golden willow that hangs longer). Small: a radius of ~60 px.
function burst(run, ctx, x, y, colour) {
  const [main, second] = SPARKS[colour], accent = ACCENTS[Math.floor(Math.random() * ACCENTS.length)];
  const kind = ["peony", "ring2", "willow"][Math.floor(Math.random() * 3)], wind = windDir(run, ctx) * 34;
  const R = (kind === "willow" ? 54 : 62) * (0.85 + Math.random() * 0.3) * Math.min(1, 0.65 + innerWidth / 2000);
  const all = [particle(run, `width:56px;height:56px;border-radius:50%;background:radial-gradient(circle,${main}66 0%,${main}00 70%)`,
    [{ transform: `translate(${x - 28}px,${y - 28}px) scale(.5)`, opacity: 0.6 }, { transform: `translate(${x - 28}px,${y - 28}px) scale(1.3)`, opacity: 0 }], { duration: 900, easing: "ease-out" }, "flash")];
  const ring = (n, r, c, size, ms, droop) => {
    const turn = Math.random() * Math.PI * 2;
    for (let i = 0; i < n; i++) {
      const a = turn + (i / n) * Math.PI * 2, k = r * (0.9 + Math.random() * 0.2), dx = Math.cos(a) * k, dy = Math.sin(a) * k;
      const at = (fx, fy, s) => `translate(${Math.round(x + fx - size / 2)}px,${Math.round(y + fy - size / 2)}px) scale(${s})`;
      const col = typeof c === "function" ? c(i) : c, t = ms + Math.random() * 300;
      all.push(particle(run, `width:${size}px;height:${size}px;background:${col};${RIM}`, [
        { transform: at(0, 0, 0.6), opacity: 1 },
        { transform: at(dx * 0.85, dy * 0.85, 1), opacity: 1, offset: 0.42 },
        { transform: at(dx + wind * 0.6, dy + droop * 0.5, 0.9), opacity: 0.85, offset: 0.7 },
        { transform: at(dx + wind, dy + droop, 0.5), opacity: 0 },
      ], { duration: t, easing: "cubic-bezier(.2,.75,.35,1)" }));
      all.push(particle(run, `width:2px;height:2px;background:${col}`, [ // its tail
        { transform: at(0, 0, 1), opacity: 0.9 },
        { transform: at(dx * 0.6, dy * 0.6, 1), opacity: 0.8, offset: 0.42 },
        { transform: at(dx * 0.75 + wind * 0.5, dy * 0.75 + droop * 0.6, 1), opacity: 0 },
      ], { duration: t * 0.8, easing: "cubic-bezier(.2,.75,.35,1)" }));
    }
  };
  if (kind === "willow") ring(22, R, (i) => (i % 2 ? "#ffb000" : "#ff8a00"), 4, 2700, 46);
  else if (kind === "ring2") { ring(20, R, main, 4, 2100, 20); ring(12, R * 0.5, accent, 4, 1900, 14); }
  else ring(24, R, (i) => (i % 3 ? main : second), 4, 2200, 22);
  return Promise.all(all);
}
// In fog: a soft coloured glow opens and fades instead of sparks.
function glowBurst(run, x, y, colour) {
  const [main, second] = SPARKS[colour];
  return Promise.all([[main, 150, 0, 0], [second, 90, 14, -10]].map(([c, size, ox, oy], i) =>
    particle(run, `width:${size}px;height:${size}px;border-radius:50%;background:radial-gradient(circle,${c}aa 0%,${c}44 35%,${c}00 70%)`,
      [{ transform: `translate(${x + ox - size / 2}px,${y + oy - size / 2}px) scale(.4)`, opacity: 0 },
        { transform: `translate(${x + ox - size / 2}px,${y + oy - size / 2}px) scale(1)`, opacity: 0.75, offset: 0.4 },
        { transform: `translate(${x + ox - size / 2}px,${y + oy - size / 2 + 8}px) scale(1.15)`, opacity: 0 }],
      { duration: 2600, delay: i * 180, easing: "ease-out" }, "glow")));
}
// A rocket rises from x, y (its picture's top-left, viewport px) with a spark
// trail, drifting a little, and bursts; in rain every third one fizzles: it
// sputters, gives a sad grey puff and drops back. Resolves when it is over.
async function rocket(run, ctx, x, y, colour) {
  const S = sprites(), sp = S["rocket" + colour], el = run.actor(sp, FLYER.name);
  el.dataset.sfFixed = "";
  const n = (run.anFired = (run.anFired || 0) + 1), fate = rocketFate(ctx, n);
  const fizzle = fate === "fizzle", vh = innerHeight;
  el.dataset.fate = fate;
  const top = fizzle ? y - 34 - Math.random() * 26 : Math.max(86, Math.min(y - 130, vh * (0.14 + Math.random() * 0.2)));
  let drift = (Math.random() - 0.5) * 36 + windDir(run, ctx) * 26;
  if (Math.abs(drift) < 6) drift = drift < 0 ? -6 : 6;
  const at = (px, py, deg) => ({ transform: `translate(${Math.round(px)}px,${Math.round(py)}px) rotate(${deg}deg)` });
  const tilt = Math.round((Math.atan2(drift, Math.max(40, y - top)) * 180) / Math.PI);
  const ms = fizzle ? 1300 : Math.min(2000, 1100 + (y - top) * 1.4);
  const kf = fizzle
    ? [at(x, y, 0), at(x + drift * 0.3, y - (y - top) * 0.6, 8), at(x + drift * 0.4, top + 6, -12), at(x + drift * 0.5, top, 10)]
    : [at(x, y, 0), at(x + drift, top, tilt)];
  let flying = true;
  const flight = run.fx(el, kf, { duration: ms, easing: fizzle ? "linear" : "cubic-bezier(.3,.6,.45,1)", fill: "forwards" }).finished.then(() => !run.dead, () => false).then((ok) => { flying = false; return ok; });
  while (flying) {
    const q = actorAt(el);
    if (q.x > -400) particle(run, `width:3px;height:3px;background:${Math.random() < 0.5 ? "#ffd76a" : "#ffb347"}`,
      [{ transform: `translate(${Math.round(q.x - 1)}px,${Math.round(q.top + sp.h - 4)}px)`, opacity: fizzle ? 0.6 : 1 }, { transform: `translate(${Math.round(q.x - 1 + (Math.random() - 0.5) * 6)}px,${Math.round(q.top + sp.h + 8)}px) scale(.4)`, opacity: 0 }],
      { duration: 420 }, "trail");
    if (!(await run.sleep(fizzle ? 140 : 70))) break;
  }
  if (!(await flight)) { el.remove(); return false; }
  const cx = x + drift + sp.w / 2, cy = top + 4;
  if (fizzle) {
    puff(run, cx, cy, { n: 9, spread: 22, colour: "#9aa3ad", ms: 900 });
    puff(run, cx, cy, { n: 3, spread: 10, colour: "#ffb347", ms: 380 });
    await run.fx(el, [at(x + drift * 0.5, top, 10), at(x + drift * 0.5 + 6, top + 4, 70), { ...at(x + drift * 0.5 + 10, y + 10, 160), opacity: 0 }], { duration: 900, easing: "ease-in", fill: "forwards" }).finished.catch(() => {});
    el.remove();
    return !run.dead;
  }
  el.remove();
  return fate === "glow" ? glowBurst(run, cx, cy, colour) : burst(run, ctx, cx, cy, colour);
}
// Light the rocket in this bottle: a spark at the fuse, then it goes.
function light(run, ctx, d, s) {
  if (s.frame === EMPTY || DECOR.state !== "shown") return null;
  const colour = s.frame, x = s.x0 + 4, y = s.y0;
  setFrame(d, s, EMPTY);
  puff(run, s.cx, s.y0 + 17, { parent: d.g, n: 4, spread: 10, colour: "#ffd76a", ms: 360 });
  return rocket(run, ctx, x, y, colour);
}
// The rockets go up one by one, after a first pause (only while the cards are shown).
async function launches(run, ctx, d, flying, first) {
  if (!(await run.sleep(first))) return;
  for (const s of d ? d.data.spots.slice().sort(() => Math.random() - 0.5) : []) {
    if (s.frame === EMPTY) continue;
    if (!(await run.settle(4000))) return;
    const r = light(run, ctx, d, s);
    if (r) flying.push(r);
    if (!(await run.sleep(1700 + Math.random() * 900))) return;
  }
}

// ---- the scenes
async function plugusor(run, ctx, p) {
  if (p.making) making(run, p);
  await troupe(run, ctx, p.troupe, { grains: p.grains, furrow: p.troupe[0] === "plough" });
  await run.sleep(1200);
}
// Dusk on 31 Dec: rockets stand ready in bottles on the cards, the clock is
// nearly at twelve; the bell boy carries fountains along the first row and
// sets one down at each place he passes (the rest after him).
async function setup(run, ctx, p) {
  const cones = conesFor(run, p.fountains, UNSET);
  const d = padsFor(run, p.pads);
  clockFor(run, p.clock);
  if (!(await run.sleep(600))) return;
  const lead = kidPass(run, ctx, "carrier", {
    at: (pos) => {
      const s = spotAt(cones, pos, 16);
      if (!s || s.frame !== UNSET) return;
      pop(run, setFrame(cones, s, READY));
      puff(run, s.cx, s.y0 + 6, { parent: cones.g, n: 3, spread: 12, colour: "#fff3b0", ms: 400 });
    },
  });
  await lead.done;
  await reload(run, cones, () => READY, (s) => s.frame === UNSET);
  for (const s of d ? d.data.spots : []) { const g = d.boxes.get(s.el); if (g) run.fx(g.el.firstChild, [0, -6, 5, -3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 600 }); }
  await run.sleep(1500);
}
// The night: the clock strikes twelve; the rockets go up one by one and burst;
// a child with a sparkler walks the first row and lights the fountains it
// passes; the rest are lit after it; then everything is set up again.
async function fireworks(run, ctx, p) {
  const cones = conesFor(run, p.fountains, READY), d = padsFor(run, p.pads), flying = [];
  if (p.clock != null) {
    const ck = clockFor(run, p.clock);
    if (!(await run.sleep(500))) return;
    if (ck && !(await strike(run, ck))) return;
  }
  await Promise.all([reload(run, d), reload(run, cones, () => READY, (s) => s.frame !== READY)]);
  if (!(await run.settle(1500))) return;
  const going = launches(run, ctx, d, flying, 1800);
  const lead = kidPass(run, ctx, "sparkler", {
    pass: p.scene === "late" ? { speed: 45, cycle: 640 } : {},
    at: (pos) => { const s = spotAt(cones, pos, 16); if (s && s.frame === READY) flying.push(spray(run, ctx, cones, s, 3200)); },
  });
  if (!d) {
    // No cards: rockets go up from the bottom edge of the screen.
    for (let i = 0; i < p.pads; i++) {
      if (!(await run.sleep(1500 + Math.random() * 800))) break;
      flying.push(rocket(run, ctx, innerWidth * (0.15 + Math.random() * 0.7), innerHeight + 4, i % 3));
    }
  }
  await lead.done;
  for (const s of cones ? cones.data.spots : []) if (s.frame === READY && (await run.settle(3000))) flying.push(spray(run, ctx, cones, s, 2600));
  await going;
  await Promise.all(flying);
  await run.sleep(800);
}
// New Year's Day: the girl walks the cards with the sorcova and taps each one;
// the tapped card gets a paper flower, a popper of confetti and a sparkle.
async function sorcova(run, ctx) {
  const S = sprites(), fl = run.anFlowers && !run.anFlowers.dead ? run.anFlowers
    : (run.anFlowers = spots(run, "flowers", [], { h: S.flower.h, sink: 1, sprite: () => S.flower }));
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
  colourPuff(run, fl, x, y - 6, 2);
  puff(run, x, y - 14, { parent: fl.g, n: 5, spread: 20, colour: "#fff3b0", ms: 520 });
}
// The days after: a child sweeps the confetti off the cards it walks; the hat,
// the glass and the spent rocket stick are still lying on a card.
async function sweep(run, ctx, conf) {
  if (!run.anLeft || run.anLeft.dead) {
    const S = sprites(), c = upperCards(DECOR.forPass(run.owner), 140)[0];
    if (c) run.anLeft = spots(run, "leftovers", [{ el: c.el, frac: 0.6, frame: run.anPlan.leftovers }], { h: S.leftovers.h, sink: 1, sprite: () => S.leftovers });
  }
  let swish = 0;
  const lead = kidPass(run, ctx, "sweeper", {
    pass: { speed: 52 },
    at: (pos) => {
      const c = cardAt(pos), box = c && conf && !conf.dead && conf.boxes.get(c.el);
      if (!box) return;
      const lx = pos.x - box.x, r = conf.data.swept.get(c.el) || [lx, lx];
      r[0] = Math.min(r[0], lx - 6 + Math.min(0, pos.d * 16));
      r[1] = Math.max(r[1], lx + 6 + Math.max(0, pos.d * 16));
      conf.data.swept.set(c.el, r);
      sweptOut(box);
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
  const conf = p.confetti ? confettiFor(run, p.confetti) : null;
  const wind = { go: windy(ctx) && !!conf };
  if (wind.go) blow(run, conf, windDir(run, ctx), wind);
  try {
    if (p.scene === "rehearse" || p.scene === "plough" || p.scene === "plugusor") await plugusor(run, ctx, p);
    else if (p.scene === "setup") await setup(run, ctx, p);
    else if (p.scene === "fireworks" || p.scene === "late") await fireworks(run, ctx, p);
    else if (p.scene === "sorcova") await sorcova(run, ctx);
    else await sweep(run, ctx, conf);
  } finally {
    wind.go = false;
  }
}

defineSeason({
  id: "anul-nou",
  name: "Anul Nou",
  date: DATE.fixed(12, 31, 1, 1),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: anulNou,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "night" },
    caps: true,
    actor: { name: "the child with the sparkler", select: '[data-sf-actor="sparkler"]' },
    flyby: { name: "a rocket", select: '[data-sf-actor="rocket"]' },
    decor: { name: "the rockets in bottles", id: "rockets", min: 2 },
  },
  internals: {
    ART, AN_PAL, BOY_TOP, GIRL_TOP, PLOUGH, SORCOVA, MAKING, MAKE_FLOWERS, PAD, EMPTY, FOUNTAIN, UNSET, READY, SPENT, CLOCK, ALMOST, MIDNIGHT, FLOWER, LEFTOVERS, WITH_GLASS, NO_GLASS,
    boy, girl, ploughKid, plan, rocketFate, windy, confettiBits, upperCards, fountainCards, padCards, KIDS, PROPS, sprites,
  },
});
} // end of the show's own code
}

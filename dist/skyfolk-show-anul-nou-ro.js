// Skyfolk 0.2.9, show file "anul-nou-ro": built from src/seasons/anul-nou-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.9";
export const id = "anul-nou-ro";
export const helpers = ["fireworks","midnight","spots","trail"];
export default function (K) {
"use strict";
const { $, CAPS, DATE, DECOR, FW_CLIMB_MIN, FW_EDGE, KEEP, LOOKS, PAL, SEASONS, actorAt, actorNamed, blank, breath, breather, cardPass, cardSpots, clockArt, clockFrame, clockHands, clockOn, clockStrike, confettiOn, confettiSweep, defineSeason, dots, evening, flyby, follow, followTrail, fr, fwBurst, fwGlow, fwRects, fwRocket, fwRoom, fwSky, fwVolley, keepClear, lazyArt, line, midnightBeat, out, popperBurst, puff, px, rise, rule, shown, spotFrame, upperCards } = K;
{ // the show's own code
// anul-nou-ro: Anul Nou, 29 Dec–3 Jan (lead-up 29–30: children rehearse Plugușorul on the cards with a bell and a cracking whip, then pull a little decorated plough, while a sorcova gets its paper flowers; 31 Dec: Plugușorul in full with wheat tossed for luck, from dusk rockets stand ready in bottles and a clock nears twelve, at night a child with a sparkler lights them and they burst as slow fireworks; 1 Jan: the sorcova taps every card into flower among confetti, a late rocket or two at night; afterglow 2–3 Jan: confetti thinning, a party hat, an empty glass and a spent rocket stick, a child sweeps)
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
// The fireworks are the `fireworks` family's (dev/SEASONS.md, "Fireworks"):
// the rockets in the bottles rise as the show's own rocket picture and open
// as the family's bursts in the show's colours, and on the night of the 31st
// the town's rockets go up from below the cards as a volley between them, a
// burst every few seconds; the family keeps them small, one-off, two alive at
// most, and decides each rocket's fate by the weather. The clock, its strike,
// the confetti on the cards, the sweeping and the paper poppers of the
// sorcova are the `midnight` family's; the evening of the 31st is the eve
// ("before"), the small hours of 1 Jan still the party ("after").
// Weather: rain (a rocket in three fizzles, the others fly; umbrellas), a
// storm (the family's rule: no fireworks; the rockets stay in their bottles
// and the fountains unlit), fog (bursts become soft coloured glows), snow
// (snow on the hats, footprints, the plough cuts a furrow through the snow
// caps, confetti lies on the snow), freezing (breath puffs), wind (confetti
// blows off the cards sideways, bursts drift), night (fireworks; a warm glow
// around the children), by day paper poppers instead of fireworks.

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

// Rockets. In flight 3 × 11 (red, blue, green: the family's rocket picture); on the cards a rocket stands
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
  pad: { frames: PAD, pal: AN_PAL }, fountain: { frames: FOUNTAIN, pal: AN_PAL }, making: { frames: MAKING, pal: AN_PAL },
  flower: { frames: FLOWER, pal: AN_PAL }, leftovers: { frames: LEFTOVERS, pal: AN_PAL },
};
const sprites = lazyArt(ART);

// ---- the story, as a plan per beat (pure; the unit tests check it)
//   scene: rehearse | plough (lead), plugusor | setup | fireworks (31 Dec),
//          sorcova | late (1 Jan), sweep (after)
//   troupe: the children on the cards, the first leads, the others follow
//   making: the sorcova's flowers [from, to] (frames of MAKING)
//   pads: rockets in bottles (lower cards); fountains: cones on the first row
//   (the child with the sparkler lights them); volley: the town's rockets
//   between them; clock: the midnight family's frame ("almost", "midnight":
//   it strikes, "past"); confetti: how much lies on the cards
// The 31st's evening is the eve ("before"); its small hours still belong to
// the 30th's night (Plugușorul), and the small hours of 1 Jan ("after") are
// still the fireworks, the clock already past twelve.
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
    if (beat === "before") return ph === "dusk" ? { scene: "setup", pads: 3, fountains: 2, clock: "almost" } : { scene: "fireworks", pads: 3, fountains: 2, volley: 8, clock: "midnight" };
    return { scene: "plugusor", troupe: ["plough", "bell", "whip"], grains: true, making: [5, 5] };
  }
  if (beat === "after") return { scene: "fireworks", pads: 3, fountains: 2, volley: 6, clock: "past" };
  return ph === "night" ? { scene: "late", pads: 2, fountains: 1, confetti: 1 } : { scene: "sorcova", confetti: 1 };
}
const windy = (ctx) => ctx.condition === "windy" || ctx.condition === "windy-variant";

// The paper's colours (the confetti on the cards, the poppers, the blown pieces).
const CONFETTI = ["#d63a33", "#f2c443", "#2d5ea8", "#3f9a4a", "#f49ac1", "#a46bd6", "#ee8a2c"];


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
// A point on the child (px on its unmirrored frame) in viewport px.
const ptOn = (pos, px, py) => ({ x: pos.left + (pos.d < 0 ? pos.w - px : px), y: pos.top + py });
// The card whose top the feet are on (the shared measurement, snow caps included), or null.
function cardAt(pos) {
  if (DECOR.state !== "shown") return null;
  return DECOR.cards.find((c) => Math.abs(pos.y - (c.top - (c.cap ? 2 : 0))) <= 3 && pos.x >= c.l - 2 && pos.x <= c.r + 2) || null;
}

// What a child does while walking (leader or follower): breath in the cold,
// the bell rings, the whip cracks, wheat is tossed, the sparkler sparkles.
// o.at(pos) for the scene's own business. → tick(pos)
function habits(run, ctx, K, prop, o = {}) {
  const S = sprites(), cold = ctx.band === "freezing";
  const breathe = cold ? breather(run, K.mouth, { every: 1300 }) : null;
  let act = performance.now() + 500 + Math.random() * 900, grain = performance.now() + 900, furrow = null;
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
const spotAt = (d, pos, reach = 15) => (d && !d.dead ? d.data.spots.find((s) => s.top != null && Math.abs(pos.y - s.top) < 8 && Math.abs(pos.x - s.cx) < reach) : null);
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

// The first row of cards, left to right.
const firstRow = (ok) => ok.filter((c) => c.top <= ok[0].top + 40).sort((a, b) => a.left - b.left);
// Cards for n fountains: on the first row, the third card from each end (the
// child with the sparkler drops onto one of the three outer cards of its
// side and walks inwards, so it passes them).
function fountainCards(cards, n) {
  const ok = upperCards(cards, 100, 0.8);
  if (!ok.length) return [];
  const row = firstRow(ok), out = [row[Math.min(2, row.length - 1)]], far = row[Math.max(0, row.length - 3)];
  if (n > 1 && !out.includes(far)) out.push(far);
  return out.slice(0, n);
}
// Cards for n rockets: lower down, where a burst has room above it (the
// higher ones first), spread across the width; never a fountain's card.
// minTop: the cards from where a rocket has room to climb (their top at
// minTop or lower) are taken when there are any (on one or two rows under
// the strip there may be none: then the others, and their rockets stay in
// the bottles).
function padCards(cards, n, avoid = [], minTop = -Infinity) {
  const free = upperCards(cards, 100, 0.8).filter((c) => !avoid.includes(c.el)), climb = free.filter((c) => c.top >= minTop);
  const ok = climb.length ? climb : free;
  const roomy = ok.filter((c) => c.top >= Math.min(260, innerHeight * 0.34)), pool = (roomy.length >= n ? roomy : ok).slice(0, 2 * n).sort((a, b) => a.left - b.left);
  const out = [];
  for (let j = 0; j < n && pool.length; j++) { const c = pool[Math.floor(((j + 0.5) * pool.length) / n)]; if (!out.includes(c)) out.push(c); }
  return out;
}
// The lowest a burst opens under the cloud deck (px below the family's room).
const lowerSky = (ctx) => (ctx.family === "cloudy" ? innerHeight * 0.1 : 0);
// Rockets standing in bottles on cards (made once a window): on cards from
// where a rocket can climb the family's shortest climb to the room for its
// burst, where there are such cards.
function padsFor(run, ctx, n) {
  if (run.anPads && !run.anPads.dead) return run.anPads;
  const S = sprites(), all = DECOR.forDecor(run.owner), avoid = run.anCones && !run.anCones.dead ? run.anCones.data.spots.map((x) => x.el) : [];
  const minTop = KEEP.y + FW_EDGE + lowerSky(ctx) + FW_CLIMB_MIN + S.pad.h;
  const cards = all.length >= 2 ? padCards(all, n, avoid, minTop) : [];
  if (!cards.length) return null;
  const list = cards.map((c, i) => ({ el: c.el, frac: 0.15 + Math.random() * 0.6, colour: i % 3, frame: i % 3 }));
  return (run.anPads = cardSpots(run, "rockets", list, { h: S.pad.h, sink: 2, sprite: () => S.pad }));
}
// Fountains on the first row (made once a window; at dusk not set yet).
function conesFor(run, n, frame) {
  if (run.anCones && !run.anCones.dead) return run.anCones;
  const S = sprites(), all = DECOR.forDecor(run.owner), cards = all.length >= 2 ? fountainCards(all, n) : [];
  if (!cards.length) return null;
  const list = cards.map((c) => ({ el: c.el, frac: 0.25 + Math.random() * 0.5, frame }));
  return (run.anCones = cardSpots(run, "fountains", list, { h: S.fountain.h, sink: 1, sprite: () => S.fountain }));
}
// A lit fountain sprays golden sparks for ms, then it is spent.
async function spray(run, ctx, d, s, ms) {
  spotFrame(d, s, SPENT);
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
    pop(run, spotFrame(d, s, full(s)));
    if (!(await run.sleep(260))) return;
  }
}
// The clock's card (pure): the first upper card off the rockets' and the
// fountains' cards (used) whose top-right corner, where the clock stands
// (w × h px), has no card just above it, so that the clock stands in the
// open and not against the bottom of the card above; all: every card
// measured (those too near the strip for a decoration included). Where
// every card has one above, undefined (the family's first card).
function clockCard(cards, all, used, w, h) {
  const x0 = (c) => c.left + c.width - 14 - w, x1 = (c) => c.left + c.width - 6;
  const free = (c) => !all.some((k) => k.el !== c.el && k.left < x1(c) && k.left + k.width > x0(c) && k.top < c.top && k.top + (k.height || 0) > c.top - h - 4);
  return upperCards(cards, 100, 0.8).find((c) => !used.includes(c.el) && free(c));
}
// The midnight family's clock in a card's top-right corner (made once a
// window): on clockCard's card, else the first card without rockets or
// fountains, else (a phone, where they take every card) the first card,
// beside a fountain. → the decoration or null
function setClock(run, frame) {
  if (run.anClock && !run.anClock.dead) return run.anClock;
  const used = [run.anPads, run.anCones].flatMap((d) => (d && !d.dead ? d.data.spots.map((s) => s.el) : [])), sp = clockArt(), cards = DECOR.forDecor(run.owner);
  const all = DECOR.all && DECOR.all.length ? DECOR.all : cards; // every card measured with them, platform or not
  const ok = upperCards(cards, 100, 0.8), c = clockCard(cards, all, used, sp.w, sp.h) || ok.find((k) => !used.includes(k.el)) || ok[0];
  return (run.anClock = c ? clockOn(run, { frame, card: c.el }) : null);
}
// In the wind, now and then a few pieces blow off a card sideways (while
// `on.go`), lifting no higher than the keep-clear line.
async function blow(run, d, dir, on) {
  while (on.go && !run.dead && d && !d.dead) {
    const boxes = [...d.boxes.values()], box = boxes[Math.floor(Math.random() * boxes.length)];
    if (box && DECOR.state === "shown") for (let i = 0; i < 3; i++) {
      const p = document.createElement("div"), x = box.x + Math.random() * box.w, y = box.y + box.h - 4;
      p.className = "pt";
      p.style.cssText = `width:${Math.random() < 0.4 ? 4 : 2}px;height:2px;background:${CONFETTI[Math.floor(Math.random() * CONFETTI.length)]}`;
      d.g.appendChild(p);
      const dx = dir * (50 + Math.random() * 60), lift = Math.max(0, Math.min(6 + Math.random() * 14, y - KEEP.y - 2)), a = `translate(${Math.round(x)}px,${Math.round(y)}px)`;
      run.fx(p, [{ transform: `${a} translate(0,0) rotate(0)`, opacity: 1 }, { transform: `${a} translate(${dx * 0.5}px,${-lift}px) rotate(${dir * 180}deg)`, opacity: 1, offset: 0.5 }, { transform: `${a} translate(${dx}px,${lift * 0.4}px) rotate(${dir * 360}deg)`, opacity: 0 }],
        { duration: 1300 + Math.random() * 500, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(650 + Math.random() * 400))) return;
  }
}

// ---- fireworks (the family's: fixed to the screen, under the weather strip)
// The bursts' colour pairs, one per rocket picture (red, blue, green), and their shapes in turn.
const SPARKS = [["#ff5a4a", "#ffb000"], ["#3d8bff", "#a8d4ff"], ["#2fc25b", "#ffb000"]];
const SHAPES = ["ring", "double", "willow"];
const TRAIL = "#ffb347";
const RIM = "box-shadow:0 0 0 1px rgba(46,32,31,.55)"; // the sprites' dark outline: sparks read on white cards and on a dark sky
// The wind's one direction for the window: the confetti, the bottles' bursts
// and the family's volley (run.fwWind, its drift) all go the same way.
const windDir = (run, ctx) => {
  if (!windy(ctx)) return 0;
  if (!run.anWind) run.anWind = run.fwWind ? Math.sign(run.fwWind) : Math.random() < 0.5 ? -1 : 1;
  run.fwWind = run.anWind * 30;
  return run.anWind;
};
// What a burst keeps off: the child with the sparkler and the clock.
const watchers = (run) => fwRects([actorNamed(run, "sparkler"), run.anClock], { pad: 12, up: 24 });
// Does a burst at (x, y) (its spread and droop) cover rect q?
const covers = (x, y, q) => x + 80 > q.l && x - 80 < q.r && y + 128 > q.t && y - 80 < q.b;
// The rocket from a bottle at (x, y0) rises (the show's picture, the
// family's rocket) to y and opens there in the weather's way: a burst, a
// soft glow in fog, or it fizzles (fate). A burst that would cover a
// watcher is held back.
async function fly(run, ctx, x, y0, y, colour, fate, i) {
  const ok = await fwRocket(run, x, y0, y, { sprite: sprites()[`rocket${colour}`], trail: TRAIL, fizzle: fate === "fizzle" });
  if (!ok || run.dead || watchers(run).some((q) => covers(x, y, q))) return false;
  if (fate === "glow") return fwGlow(run, x, y, { colours: SPARKS[colour] });
  return fwBurst(run, x, y, { colours: SPARKS[colour], shape: SHAPES[i % SHAPES.length], r: 50 + Math.random() * 10, sparks: innerWidth >= 1100 ? 20 : 16, drift: windDir(run, ctx) * 30 });
}
// Pure: where the rocket from a bottle at y0 opens: in the upper part of the
// room (over the gaps and the sky more than the cards), FW_CLIMB_MIN px at
// least above y0 (the family's shortest climb: a shorter one is no rocket).
// → y, or null when the bottle stands too near the strip for that.
function bottleTop(room, y0, rnd = Math.random) {
  if (y0 - room.y0 < FW_CLIMB_MIN) return null;
  const hi = Math.max(room.y0, Math.min(room.y1, y0 - 150));
  return room.y0 + rnd() * 0.7 * (hi - room.y0);
}
// Light the rocket in this bottle: a spark at the fuse, the bottle is
// empty, and the rocket goes up over it to a height in the room under the
// strip. The family decides its fate (fwSky: the i-th of the window; in a
// storm nothing is lit). Without room to climb (a card near the strip) the
// rocket stays in its bottle. → a Promise, or null when nothing went up.
function light(run, ctx, d, s) {
  if (s.frame === EMPTY || DECOR.state !== "shown") return null;
  const i = run.anFired || 0, fate = fwSky(ctx, i), sp = sprites().rocket0, kc = keepClear(run.owner);
  const room = fate === "none" ? null : fwRoom(kc, innerWidth, innerHeight, lowerSky(ctx), sp.h);
  const y = room && bottleTop(room, kc.floor < Infinity ? Math.min(s.y0, kc.floor - sp.h - 2) : s.y0); // its start held above a lower strip, as the family holds it
  if (y == null) return null;
  run.anFired = i + 1;
  const colour = s.frame;
  spotFrame(d, s, EMPTY);
  puff(run, s.cx, s.y0 + 17, { parent: d.g, n: 4, spread: 10, colour: "#ffd76a", ms: 360 });
  return fly(run, ctx, s.cx, s.y0, y, colour, fate, i);
}
// The rockets in the bottles go up one by one, after a first pause (only
// while the cards are shown); → how many went up, or false once the window
// has ended.
async function launches(run, ctx, d, flying, first) {
  if (!(await run.sleep(first))) return false;
  let gap = 0, n = 0;
  for (const s of d ? d.data.spots.slice().sort(() => Math.random() - 0.5) : []) {
    if (s.frame === EMPTY) continue;
    if (gap && !(await run.sleep(gap))) return false;
    if (!(await run.settle(4000))) return false;
    const r = light(run, ctx, d, s);
    if (r) { flying.push(r); n++; gap = 2400 + Math.random() * 800; }
  }
  return n;
}
// The town's rockets between the bottles' (the night of the 31st): the
// family's volley from below the cards, a burst every few seconds, a gold
// finale; it keeps off the child with the sparkler and the clock; in wind
// it drifts the way the bottles' bursts and the confetti go (windDir).
const volley = (run, ctx, n) => (windDir(run, ctx), fwVolley(run, ctx, {
  n, colours: SPARKS, shape: SHAPES, finale: { n: 2, shape: "willow" }, sprite: sprites().rocket0, trail: TRAIL, wait: 400, avoid: () => watchers(run),
}));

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
  const d = padsFor(run, ctx, p.pads);
  setClock(run, p.clock);
  if (!(await run.sleep(600))) return;
  const lead = kidPass(run, ctx, "carrier", {
    at: (pos) => {
      const s = spotAt(cones, pos, 16);
      if (!s || s.frame !== UNSET) return;
      pop(run, spotFrame(cones, s, READY));
      puff(run, s.cx, s.y0 + 6, { parent: cones.g, n: 3, spread: 12, colour: "#fff3b0", ms: 400 });
    },
  });
  await lead.done;
  await reload(run, cones, () => READY, (s) => s.frame === UNSET);
  for (const s of d ? d.data.spots : []) { const g = d.boxes.get(s.el); if (g) run.fx(g.el.firstChild, [0, -6, 5, -3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 600 }); }
  await run.sleep(1500);
}
// The night: on the eve the clock strikes twelve (once a window; after
// midnight it stands past twelve); the rockets in the bottles go up one by
// one, then the town's volley; a child with a sparkler walks the first row
// and lights the fountains it passes; the rest are lit after it; then
// everything is set up again. In a storm nothing is lit (the family's rule).
async function fireworks(run, ctx, p) {
  const cones = conesFor(run, p.fountains, READY), d = padsFor(run, ctx, p.pads), flying = [], lit = fwSky(ctx) !== "none";
  if (p.clock) {
    const ck = setClock(run, p.clock === "past" ? "past" : "almost");
    if (!(await run.sleep(500))) return;
    if (ck && p.clock === "past") clockHands(run, ck, "past");
    else if (ck && ck.data.frame !== clockFrame("midnight") && !(await clockStrike(run, ck))) return;
  }
  await Promise.all([reload(run, d), reload(run, cones, () => READY, (s) => s.frame !== READY)]);
  if (!(await run.settle(1500))) return;
  // the bottles first, then the town's volley (without bottles: the volley alone, or the late rocket or two)
  // (or when no bottle's rocket could go up: on cards too near the strip)
  const going = launches(run, ctx, d, flying, 1000).then((n) => n !== false && (p.volley || !n) && volley(run, ctx, p.volley || p.pads));
  const lead = kidPass(run, ctx, "sparkler", {
    pass: p.scene === "late" ? { speed: 45, cycle: 640 } : {},
    at: (pos) => { const s = lit && spotAt(cones, pos, 16); if (s && s.frame === READY) flying.push(spray(run, ctx, cones, s, 3200)); },
  });
  await lead.done;
  for (const s of cones && lit ? cones.data.spots : []) if (s.frame === READY && (await run.settle(3000))) flying.push(spray(run, ctx, cones, s, 2600));
  await going;
  await Promise.all(flying);
  await run.sleep(800);
}
// New Year's Day: the girl walks the cards with the sorcova and taps each one;
// the tapped card gets a paper flower, a popper of confetti and a sparkle.
async function sorcova(run, ctx) {
  const S = sprites(), fl = run.anFlowers && !run.anFlowers.dead ? run.anFlowers
    : (run.anFlowers = cardSpots(run, "flowers", [], { h: S.flower.h, sink: 1, sprite: () => S.flower }));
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
// The days after: a child sweeps the confetti off the cards it walks; the hat,
// the glass and the spent rocket stick are still lying on a card.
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
  id: "anul-nou-ro",
  name: "Anul Nou",
  since: "0.1.0",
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
    weather: { condition: "snowy", phase: "night" },
    caps: true,
    actor: { name: "the child with the sparkler", select: '[data-sf-actor="sparkler"]' },
    flyby: { name: "a rocket", select: '[data-fw="rocket"]' }, // the fireworks family's
    decor: { name: "the rockets in bottles", id: "rockets", min: 2 },
  },
  internals: {
    ART, AN_PAL, BOY_TOP, GIRL_TOP, PLOUGH, SORCOVA, MAKING, MAKE_FLOWERS, PAD, EMPTY, FOUNTAIN, UNSET, READY, SPENT, SPARKS, SHAPES, FLOWER, LEFTOVERS, WITH_GLASS, NO_GLASS,
    boy, girl, ploughKid, plan, windy, fountainCards, padCards, clockCard, bottleTop, KIDS, PROPS, sprites,
  },
});
} // end of the show's own code
}

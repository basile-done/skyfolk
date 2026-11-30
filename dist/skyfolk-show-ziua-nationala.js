// Skyfolk 0.1.2-beta.1, show file "ziua-nationala": built from src/seasons/ziua-nationala.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "ziua-nationala";
export default function (K) {
"use strict";
const { DATE, DECOR, LOOKS, PAL, cardPass, clearPath, defineSeason, flyby, fr, keepClear, lazyArt, puff, sharedArt } = K;
{ // the show's own code
// ziua-nationala: 1 Decembrie, Romania's National Day, 29 Nov–3 Dec (lead-up 29–30: a child strings tricolour bunting from card to card; the day 1 Dec: hora dancers in folk costume on the cards, a tricolour smoke fly-past (fireworks at night), a child waving the flag, a steaming pot of beans; afterglow 2–3 Dec: the bunting sags, a dancer walks home humming, the last pennant flutters away)
//
// A small story over five days:
//   lead  (29–30 Nov)  a child walks the card tops and strings blue-yellow-red
//                      bunting behind them, card by card (up to 3 cards on the
//                      first day; on the second 2 are already up and it goes on
//                      to 6). Sf. Andrei usually owns these dates through the
//                      resolver; the lead-up still plays with seasonal_preview.
//   day   (1 Dec)      bunting on the top cards, a child waving a small flag on
//                      one card, a pot of beans with sausage on another; a hora
//                      (3 dancers, or 4 on wide screens) hops onto the cards and
//                      dances along them in step, then three small planes cross
//                      the sky trailing blue, yellow and red smoke. At night a
//                      little fireworks show in the three colours instead.
//   after (2–3 Dec)    the bunting sags, with gaps; a dancer walks home humming
//                      (notes in the three colours). On the second day only one
//                      bare string with a last pennant is left, and it
//                      flutters away.
// Weather: wind makes the bunting and the flag flap harder, rain makes it hang
// limp and the dancers share umbrellas, snow puts snow on the bunting, hats and
// scarves (and caps on the cards), fog hides the planes (only the coloured
// smoke shows), night brings lantern glows and fireworks, freezing air shows
// the dancers' breath, and the pot steams whenever it is cold.
// Only the Romanian tricolour (blue at the hoist, yellow, red: three clean
// vertical bands); no other flags or symbols. No soldiers, no weapons.

// ---- art
const ZN_PAL = {
  ...PAL,
  B: "#0f43a6", Y: "#fcd116", R: "#ce1126", // the tricolour
  m: "#4a4448", f: "#c0703a", h: "#9c2f22", // the pot, beans, sausage
  x: "#c9ced6", // the planes' grey
};
const COLOURS = ["B", "Y", "R"];
const SMOKE = { B: "#3a6fd0", Y: "#ffd84a", R: "#e0383f" }; // softer on a sky than the flag colours
const SPARK = { B: "#5a8cff", Y: "#ffe066", R: "#ff4a50" }; // readable on a night sky

// Dancers seen from the front, 10 columns each; neighbours join hands at the
// cell edges. Rows 0–4 head, 5–10 body (arms up "W" or low "V"), 11–16 skirt or
// trousers and feet. Woman: red headscarf, embroidered white blouse (ie),
// dark wrap skirt with red stripes (fotă). Man: black hat with a red band,
// moustache, long embroidered shirt, red sash (brâu), white trousers.
const HEAD = {
  w: ["...rrrr...", "..rrrrrr..", "..rssssr..", "..rksskr..", "...ssss..."],
  m: ["...kkkk...", "...krrk...", ".kkkkkkkk.", "..skssks..", "...sbbs..."],
};
const ARMS = {
  w: {
    up: ["s..nrrn..s", "n.nnnnnn.n", ".nnrnnrnn.", "..nnrrnn..", "..kkkkkk..", "..krkkrk.."],
    lo: ["...nrrn...", "..nnnnnn..", ".nnrnnrnn.", "n.nnrrnn.n", "s.kkkkkk.s", "..krkkrk.."],
  },
  m: {
    up: ["s..nrrn..s", "n.nnnnnn.n", ".nnrnnrnn.", "..rrrrrr..", "..nnnnnn..", "..nrnrnr.."],
    lo: ["...nrrn...", "..nnnnnn..", ".nnrnnrnn.", "n.rrrrrr.n", "s.nnnnnn.s", "..nrnrnr.."],
  },
};
const SKIRT = [".kkrkkrkk.", ".kkrkkrkk.", ".nnnnnnnn."];
const LEGS = {
  w: {
    stand: [...SKIRT, "...s..s...", "...s..s...", "..aa..aa.."],
    together: [...SKIRT, "....ss....", "....ss....", "...aaaa..."],
    kickR: [...SKIRT, "...s...s..", "...s....aa", "..aa......"],
    kickL: [...SKIRT, "..s...s...", "aa....s...", "......aa.."],
    wide: [...SKIRT, "..s....s..", ".s......s.", "aa......aa"],
  },
  m: {
    stand: ["...wwww...", "...w..w...", "...w..w...", "...w..w...", "...w..w...", "..aa..aa.."],
    together: ["...wwww...", "....ww....", "....ww....", "....ww....", "....ww....", "...aaaa..."],
    kickR: ["...wwww...", "...w..w...", "...w..w...", "...w...w..", "...w....aa", "..aa......"],
    kickL: ["...wwww...", "...w..w...", "...w..w...", "..w...w...", "aa....w...", "......aa.."],
    wide: ["...wwww...", "...w..w...", "..w....w..", "..w....w..", ".w......w.", "aa......aa"],
  },
};
const CELL = 10, BLANK10 = ".".repeat(CELL);
// One dancer, 18 rows: a blank row on top, or (hop) at the bottom.
const dancer = (kind, arms, legs, hop) => {
  const body = [...HEAD[kind], ...ARMS[kind][arms], ...LEGS[kind][legs]];
  return hop ? [...body, BLANK10] : [BLANK10, ...body];
};
// The hora's six frames for cardPass: four steps of the dance (step, kick,
// close with a hop, kick the other way), a jump (arms up, feet together) and
// a slip (arms up, feet wide).
const HORA_STEPS = [["lo", "stand", false], ["up", "kickR", false], ["lo", "together", true], ["up", "kickL", false], ["up", "together", true], ["up", "wide", false]];
// The walk home: arms low, feet stepping; jump and slip as above.
const WALK_STEPS = [["lo", "stand", false], ["lo", "kickR", true], ["lo", "stand", false], ["lo", "kickL", true], ["up", "together", true], ["up", "wide", false]];
// A chain of dancers holding hands, all in step: kinds "wmw" etc.
const chain = (kinds, steps = HORA_STEPS) => steps.map(([a, l, hop]) => {
  const cells = [...kinds].map((k) => dancer(k, a, l, hop));
  return cells[0].map((_, r) => cells.map((c) => c[r]).join(""));
});
const HORA3 = chain("wmw"), HORA4 = chain("mwmw");
const WALK_M = chain("m", WALK_STEPS), WALK_W = chain("w", WALK_STEPS);

// Snow on what sticks up (hats, scarves, a pompom): drawn on the outlined grid
// (ring: false), on the outline above the top pixel of each column whose top
// pixel is within the first maxRow rows, and on that pixel.
function autoSnow(frames, maxRow) {
  return frames.map((f) => {
    const g = Array.from({ length: f.length + 2 }, () => Array(f[0].length + 2).fill("."));
    for (let x = 0; x < f[0].length; x++) {
      let y = 0;
      while (y < f.length && f[y][x] === ".") y++;
      if (y > maxRow || y >= f.length) continue;
      g[y][x + 1] = "n";
      g[y + 1][x + 1] = "n";
    }
    return g.map((r) => r.join(""));
  });
}

// The child of the lead-up, in profile facing right: red knit hat with a
// yellow pompom, blue coat; the back hand holds the end of the bunting string.
const KID_TOP = [
  ".....y.....", "...rrrrr...", "..rrrrrrr..", "..rrsssks..", "...sssssss.", "....ssss...",
  "...uuuuu...", "..uuuuuuu..", ".suuuuuuus.", "k.uuuuuuu..", "...uuuuu...",
];
const KID_LEGS = {
  stride: ["...kk.kk...", "..kk...kk..", ".aaa...aaa."],
  pass: ["....kkk....", "....kkk....", "...aaaa...."],
  tuck: ["..kk...kk..", "..kk...kk..", "..aa...aa.."],
  wide: [".kk.....kk.", "kk.......kk", "aa.......aa"],
};
const B11 = ".".repeat(11);
const KID = [
  [B11, ...KID_TOP, ...KID_LEGS.stride],
  [...KID_TOP, ...KID_LEGS.pass, B11],
  [B11, ...fr(KID_TOP, { 8: "suuuuuuuus." }), ...KID_LEGS.stride],
  [...fr(KID_TOP, { 8: "suuuuuuuus." }), ...KID_LEGS.pass, B11],
  [...fr(KID_TOP, { 7: "suuuuuuuus", 8: "..uuuuuuu.." }).map((r) => r.padEnd(11, ".")), ...KID_LEGS.tuck, B11],
  [B11, ...fr(KID_TOP, { 7: "suuuuuuuus", 8: "..uuuuuuu.." }).map((r) => r.padEnd(11, ".")), ...KID_LEGS.wide],
];

// The child of the day, from the front, waving a small tricolour: the flag
// (6 × 4: blue at the hoist, by the pole) moves between two positions; its
// bands stay straight so it reads at this size.
const FLAG = "kBBYYRR";
const KID_FRONT = [
  "...yy...", "..rrrr..", ".rrrrrr.", ".ssssss.", ".skssks.", ".ssrrss.", "..uuuuu.",
  ".uuuuuuu", "suuuuuu.", "..uuuu..", "..k..k..", "..k..k..", ".aa..aa.",
];
const flagKid = (pole, lift) => {
  const rows = Array.from({ length: 17 }, () => ".".repeat(16).split(""));
  KID_FRONT.forEach((r, i) => [...r].forEach((ch, x) => { if (ch !== ".") rows[i + 4][x] = ch; }));
  // the flag: 4 rows at the top of the pole
  for (let i = 0; i < 4; i++) [...FLAG].forEach((ch, x) => { rows[lift + i][pole + x] = ch; });
  // the pole down to the hand at row 10, col 8
  for (let y = lift + 4; y < 10; y++) rows[y][y >= 8 ? 8 : pole] = "k";
  rows[10][8] = "s"; // the hand (its arm: the coat's shoulder below)
  rows[11][8] = "u";
  return rows.map((r) => r.join(""));
};
const FLAG_KID = [flagKid(8, 0), flagKid(9, 1)];

// Pennants (5 × 4) in the three colours, and with snow on top.
const PENNANT = ["xxxxx", "xxxxx", ".xxx.", "..x.."];
const pennant = (c, snow) => [PENNANT.map((r, i) => (snow && i === 0 ? r.replace(/x/g, "n") : r.replace(/x/g, c)))];

// The pot of beans with sausage (fasole cu cârnați), with a ladle.
const POT = [
  ".........a..", "........a...", "kkkkkkkakkkk", "kfhffhffhfhk", ".kmmmmmmmmk.",
  ".kmmmmmmmmk.", "..kmmmmmmk..", "...kkkkkk...", "..k......k..",
];

// A small aerobatic plane in profile, facing right, with a stripe in its
// smoke's colour (c).
const plane = (c) => [[
  "nn..............", "nnn.......gg....", ".nnnnnnnngggnn..", "..xccccccccccnnk",
  "...nnnnxxxxnnnnk", "......xxxxx.....", ".......k..k.....",
]].map((f) => f.map((r) => r.replace(/c/g, c)));

// An eighth note (humming), and a firework rocket.
const NOTE = [".xx.", ".x.x", ".x..", ".x..", "xx..", "xx.."];
const note = (c) => [NOTE.map((r) => r.replace(/x/g, c))];
const ROCKET = [".y.", "yry", "yry", ".r.", ".k.", ".k.", ".k.", ".k."];

const ART = {
  hora3: { frames: HORA3, pal: ZN_PAL }, hora4: { frames: HORA4, pal: ZN_PAL },
  hora3Snow: { frames: autoSnow(HORA3, 3), ring: false, pal: ZN_PAL }, hora4Snow: { frames: autoSnow(HORA4, 3), ring: false, pal: ZN_PAL },
  walkM: { frames: WALK_M, pal: ZN_PAL }, walkW: { frames: WALK_W, pal: ZN_PAL },
  walkMSnow: { frames: autoSnow(WALK_M, 3), ring: false, pal: ZN_PAL }, walkWSnow: { frames: autoSnow(WALK_W, 3), ring: false, pal: ZN_PAL },
  kid: { frames: KID, pal: ZN_PAL }, kidSnow: { frames: autoSnow(KID, 3), ring: false, pal: ZN_PAL },
  flagKid: { frames: FLAG_KID, pal: ZN_PAL }, flagKidSnow: { frames: autoSnow(FLAG_KID.map((f) => f.map((r) => r.slice(0, 8).padEnd(16, "."))), 6), ring: false, pal: ZN_PAL }, // on the child, not the flag
  penB: { frames: pennant("B"), pal: ZN_PAL }, penY: { frames: pennant("Y"), pal: ZN_PAL }, penR: { frames: pennant("R"), pal: ZN_PAL },
  penBs: { frames: pennant("B", true), pal: ZN_PAL }, penYs: { frames: pennant("Y", true), pal: ZN_PAL }, penRs: { frames: pennant("R", true), pal: ZN_PAL },
  pot: { frames: [POT], pal: ZN_PAL },
  planeB: { frames: plane("B"), pal: ZN_PAL }, planeY: { frames: plane("Y"), pal: ZN_PAL }, planeR: { frames: plane("R"), pal: ZN_PAL },
  noteB: { frames: note("B"), pal: ZN_PAL }, noteY: { frames: note("Y"), pal: ZN_PAL }, noteR: { frames: note("R"), pal: ZN_PAL },
  rocket: { frames: [ROCKET], pal: ZN_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// How hard the wind blows for the bunting and the flag: 0 still, 1 a breeze,
// 2 windy, 3 a storm; rain makes wet pennants hang limp.
function windOf(ctx) {
  if (!ctx) return 1;
  if (ctx.family === "storm") return 3;
  if (ctx.condition === "windy" || ctx.condition === "windy-variant") return 2;
  if (ctx.family === "rain") return 0;
  return 1;
}
const FLAP = [{ deg: 3, ms: 2200 }, { deg: 6, ms: 1600 }, { deg: 15, ms: 650 }, { deg: 22, ms: 420 }];
// The bunting for a beat: which cards, how it hangs, which pennants are left.
//   auto: fill the top cards up to max (else only the cards the child strung)
//   pre: cards already strung when a lead-up window starts
function buntingPlan(ctx) {
  if (ctx.part === "lead") return { auto: false, max: ctx.dayIndex >= 1 ? 6 : 3, pre: ctx.dayIndex >= 1 ? 2 : 0, sag: 3, holes: 0, lone: null };
  if (ctx.part === "day") return { auto: true, max: 8, pre: 0, sag: 3, holes: 0, lone: null };
  if (ctx.dayIndex >= 1) return { auto: true, max: 1, pre: 0, sag: 9, holes: 0, lone: "mid" }; // the last pennant
  return { auto: true, max: 4, pre: 0, sag: 7, holes: 4, lone: null }; // every 4th pennant gone
}
// The sky's beat on the day: fireworks at night, else the fly-past (in fog
// the planes are hidden and only their smoke shows).
const skyShow = (ctx) => (ctx.phase === "night" ? "fireworks" : ctx.family === "fog" ? "smoke" : "flypast");
// Steam from the pot / breath in the air.
const steams = (ctx) => ["freezing", "cold", "cool"].includes(ctx.band);
const breath = (ctx) => ctx.band === "freezing";
// Pennants along a string of width W: centres, colours in flag order from the left.
function pennants(W, plan) {
  const n = Math.max(2, Math.floor((W - 12) / 16)), out = [];
  const lone = plan.lone === "mid" ? Math.floor(n / 2) : plan.lone;
  for (let i = 0; i < n; i++) {
    if (plan.holes && i % plan.holes === plan.holes - 1) continue;
    if (lone != null && i !== lone) continue;
    out.push({ i, x: 2 + ((i + 0.5) * (W - 4)) / n, c: COLOURS[i % 3], askew: plan.holes && i % 5 === 2 ? 9 : 0 });
  }
  return out;
}
// Keep a choice of cards by element: the chosen ones still measured, topped
// up (if auto) with the top-most cards that pass ok, up to max.
function keepChoice(cards, chosen, max, auto, ok = () => true) {
  const vis = cards.filter((c) => chosen.has(c.el));
  if (auto) for (const c of cards.slice().sort((a, b) => a.top - b.top || a.left - b.left)) {
    if (vis.length >= max) break;
    if (!chosen.has(c.el) && ok(c)) { chosen.add(c.el); vis.push(c); }
  }
  return vis.slice(0, max);
}

// ---- decorations
const BUNT_H = 20, POST = 14; // the string's ends sit POST px above the card top
const pxImg = (sp, css = "") => `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="position:absolute;display:block;max-width:none;image-rendering:pixelated;${css}">`;

function drawBunting(box, S) {
  const D = box.data, W = box.w, ctx = box.ctx || {}, snow = ctx.family === "snow", top = BUNT_H - 2 - POST;
  const sag = D.plan.sag, y = (x) => top + 4 * sag * ((x - 2) / (W - 4)) * (1 - (x - 2) / (W - 4));
  const flap = FLAP[windOf(ctx)];
  box.el.innerHTML = `<div style="position:absolute;left:0;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<div style="position:absolute;left:${W - 2}px;top:${top - 2}px;width:2px;height:${BUNT_H - top}px;background:#6a4a2a"></div>`
    + `<svg width="${W}" height="${BUNT_H}" style="left:0;top:0;filter:none"><path d="M1 ${top}Q${W / 2} ${top + 2 * sag} ${W - 1} ${top}" fill="none" stroke="${snow ? "#ffffff" : "#3a2a20"}" stroke-width="${snow ? 2 : 1}"/></svg>`;
  const fresh = D.fresh && (D.fresh.all || D.fresh.el === box.card.el) ? D.fresh : null;
  if (fresh && !fresh.all) {
    // the string unrolls behind the child, from where they landed
    const from = Math.min(1, Math.max(0, (fresh.x - box.x) / W));
    const svg = box.el.querySelector("svg");
    svg.style.transformOrigin = `${from * 100}% 50%`;
    svg.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: (W / fresh.speed) * 1000, easing: "linear", fill: "backwards" });
  }
  D.spots = [];
  for (const p of pennants(W, D.plan)) {
    const sp = S[`pen${p.c}${snow ? "s" : ""}`], left = Math.round(p.x - sp.w / 2), t = Math.round(y(p.x)) - 2;
    const wrap = document.createElement("div");
    wrap.style.cssText = `position:absolute;left:${left}px;top:${t}px;width:${sp.w}px;height:${sp.h}px`;
    wrap.innerHTML = pxImg(sp, `left:0;top:0;transform-origin:50% 0;transform:rotate(${p.askew}deg)`);
    box.el.appendChild(wrap);
    D.spots.push({ x: box.x + left, y: box.y + t, c: p.c, i: p.i });
    const img = wrap.firstChild, a = flap.deg;
    img.animate([{ transform: `rotate(${p.askew - a}deg)` }, { transform: `rotate(${p.askew + a}deg)` }],
      { duration: flap.ms * (0.85 + Math.random() * 0.3), iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -Math.random() * flap.ms });
    if (fresh) {
      const delay = fresh.all ? p.i * 60 : Math.min(4000, Math.max(0, ((box.x + p.x - fresh.x) * fresh.dir) / fresh.speed) * 1000);
      wrap.animate([{ opacity: 0, transform: "translateY(-5px) scale(.3)" }, { opacity: 1, transform: "none" }], { duration: 320, delay, easing: "ease-out", fill: "backwards" });
    }
  }
}

function buntingDecor(run, S, plan) {
  return run.decorate({
    id: "bunting", zone: "top", inset: 4, sink: 2, h: BUNT_H,
    data: { plan, cards: new Set(), fresh: null, spots: [] },
    pick: (cards, d) => keepChoice(cards.filter((c) => c.width >= 100), d.data.cards, d.data.plan.max, d.data.plan.auto),
    draw: (box) => drawBunting(box, S),
    grow: (box) => box.el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 500, easing: "ease-out" }),
  });
}

// One thing standing on one card (the flag child, the pot), kept on its card.
function standOn(run, id, sp, zone, at, avoid, draw) {
  return run.decorate({
    id, zone, at, w: sp.w, h: sp.h, inset: 12, sink: 2,
    data: { cards: new Set() },
    pick: (cards, d) => keepChoice(cards, d.data.cards, 1, true, (c) => c.width >= sp.w + 60 && !avoid().has(c.el)),
    draw, grow: (box) => box.el.animate([{ transform: "translateY(-14px)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 450, easing: "ease-out" }),
  });
}

function flagKidDecor(run, S, avoid) {
  const sp = S.flagKid;
  return standOn(run, "flag-kid", sp, "top-right", null, avoid, (box) => {
    const ctx = box.ctx || {}, wind = windOf(ctx);
    box.el.style.overflow = "hidden";
    box.el.innerHTML = pxImg(sp, "left:0;top:0") + (ctx.family === "snow" ? pxImg(S.flagKidSnow, "left:0;top:0") : "");
    for (const img of box.el.querySelectorAll("img")) img.animate([{ transform: "translateX(0)" }, { transform: `translateX(${-2 * sp.w}px)` }],
      { duration: [900, 760, 420, 300][wind], easing: "steps(2)", iterations: Infinity });
  });
}

function potDecor(run, S, avoid) {
  const sp = S.pot;
  return standOn(run, "pot", sp, "centre-top", 0.32, avoid, (box) => { box.el.innerHTML = pxImg(sp, "left:0;top:0"); });
}

// The pot steams in the cold: a wisp every 650 ms while it is shown.
function steam(run, d) {
  const tick = () => {
    if (d.dead || d.leaving || run.dead) return;
    if (DECOR.state === "shown") for (const box of d.boxes.values()) puff(run, box.x + box.w * 0.4 + Math.random() * 6, box.y + 4, { parent: d.g, n: 2, spread: 8, colour: "#f4f6f8", ms: 900 });
    run.later(650, tick);
  };
  tick();
}

// ---- things that follow an actor while it is on the cards
// Every ms, while the named actor is on the stage and its pass not halted,
// call fn(rect, actor).
async function follow(run, name, ms, fn) {
  const el = run.stage.querySelector(`[data-sf-actor="${name}"]`);
  while (el && el.isConnected && !run.dead) {
    if (!run.halted) fn(el.getBoundingClientRect(), el);
    if (!(await run.sleep(ms))) return;
  }
}
// Breath in freezing air: a small puff at each dancer's mouth.
const breathe = (run, name, n) => follow(run, name, 1300, (r) => {
  for (let i = 0; i < n; i++) puff(run, r.left + (1 + i * CELL + 5) * 2, r.top + 12, { n: 2, spread: 10, colour: "#eef3f8", ms: 700 });
});
// Humming on the way home: notes in the three colours rising from the head.
function hum(run, S) {
  let k = 0;
  return follow(run, "walker", 850, (r) => {
    const sp = S[`note${COLOURS[k++ % 3]}`], n = document.createElement("img");
    n.alt = "";
    n.src = sp.url;
    n.width = sp.w;
    n.height = sp.h;
    run.stage.appendChild(n);
    const x = r.left + r.width / 2 + 6, y = r.top - 6, dx = (Math.random() - 0.3) * 24;
    run.fx(n, [{ transform: `translate(${x}px,${y}px)`, opacity: 0 }, { transform: `translate(${x + dx * 0.4}px,${y - 12}px)`, opacity: 1, offset: 0.25 }, { transform: `translate(${x + dx}px,${y - 38}px) rotate(12deg)`, opacity: 0 }],
      { duration: 1700, easing: "ease-out", fill: "forwards" }).finished.then(() => n.remove(), () => n.remove());
  });
}
// The lead-up: string the bunting on each card the child lands on.
function stringAlong(run, d, side) {
  let px = null;
  return follow(run, "child", 110, (r) => {
    const x = r.left + r.width / 2, foot = r.bottom, D = d.data, dir = px == null || Math.abs(x - px) < 0.5 ? side : Math.sign(x - px);
    px = x;
    if (d.dead || DECOR.state !== "shown" || D.cards.size >= D.plan.max) return;
    const c = DECOR.cards.find((k) => k.width >= 100 && foot >= k.top - 5 && foot <= k.top + 5 && x >= k.l && x <= k.r && !D.cards.has(k.el));
    if (!c) return;
    D.cards.add(c.el);
    D.fresh = { el: c.el, x, dir, speed: 70 };
    DECOR.redraw(d);
    D.fresh = null;
  });
}

// ---- the sky
// Three planes in echelon, each with its own smoke trail (a soft ribbon of
// puffs that widen and fade). In fog the planes are hidden in the mist and
// only the smoke shows.
function flypast(run, S, dir, hidden) {
  const lag = 0.035, ms = 4400, base = 11 + Math.random() * 5;
  return Promise.all(COLOURS.map((c, i) => {
    const sp = S[`plane${c}`];
    // under the weather strip (the keep-clear zone); the smoke follows the same lowered path
    const path = clearPath(run, (t) => { const u = t * (1 + 2 * lag) - i * lag; return { u: dir > 0 ? u : 1 - u, yv: base + i * 3.4 - 6 * Math.sin(t * Math.PI) }; }, sp.h, false, { w: sp.w });
    const p = flyby(run, { sprite: sp, name: "plane", dir, path, ms });
    if (hidden) for (const el of run.stage.querySelectorAll('[data-sf-actor="plane"]')) el.sq.style.opacity = "0.06";
    smoke(run, sp, path, ms, dir, SMOKE[c], hidden ? 1 : 0.85);
    return p;
  }));
}
async function smoke(run, sp, path, ms, dir, colour, alpha) {
  // puffs every ~7 px along the way flown since the last tick, so the trail
  // reads as one ribbon whatever the frame rate
  const t0 = performance.now();
  let last = null;
  for (;;) {
    const t = (performance.now() - t0) / ms;
    if (t > 0.98 || run.dead) return;
    const { u, yv } = path(t), vw = innerWidth, vh = innerHeight;
    const x = u * vw + (u - 1) * sp.w + (dir > 0 ? 2 : sp.w - 2), y = (yv * vh) / 100 + 2;
    const from = last || [x, y], steps = Math.min(12, Math.max(1, Math.round(Math.hypot(x - from[0], y - from[1]) / 7)));
    last = [x, y];
    for (let k = 1; k <= steps; k++) {
      const px = from[0] + ((x - from[0]) * k) / steps, py = from[1] + ((y - from[1]) * k) / steps;
      const p = document.createElement("div");
      p.className = "pt";
      p.style.cssText = `width:7px;height:7px;border-radius:4px;background:${colour}`;
      run.stage.appendChild(p);
      const at = `translate(${Math.round(px - 3)}px,${Math.round(py - 3)}px)`;
      run.fx(p, [{ transform: `${at} scale(1)`, opacity: alpha }, { transform: `${at} translate(${-dir * 6}px,6px) scale(2.2)`, opacity: 0 }],
        { duration: 1300 + Math.random() * 300, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(50))) return;
  }
}
// Night: three rockets, each bursting in one colour of the flag, then one
// burst in all three.
async function fireworks(run, S) {
  // the bursts (rings up to ~75 px) stay under the weather strip (the keep-clear zone)
  const low = ((keepClear(run.owner).y + 76) / innerHeight) * 100, at = (yv) => Math.max(yv, low);
  const spots = [[22, 22], [50, 15], [76, 23]].map(([x, y]) => [x, at(y)]).sort(() => Math.random() - 0.5);
  for (let i = 0; i < 3; i++) {
    const [xv, yv] = spots[i];
    if (!(await rocket(run, S, xv, yv))) return false;
    burst(run, xv, yv, [SPARK[COLOURS[i]]]);
    if (!(await run.sleep(900))) return false;
  }
  if (!(await rocket(run, S, 50, at(18)))) return false;
  burst(run, 50, at(18), COLOURS.map((c) => SPARK[c]));
  return run.sleep(1500);
}
async function rocket(run, S, xv, yv) {
  const sp = S.rocket, el = run.actor(sp, "firework");
  el.dataset.sfFixed = "";
  const at = (y) => ({ transform: `translate(calc(${xv}vw - ${sp.w / 2}px),calc(${y} - ${sp.h / 2}px))` });
  const ok = await run.move(el, [at("100vh"), at(`${yv}vh`)], 1100, "cubic-bezier(.2,.6,.4,1)");
  el.remove();
  return ok;
}
function burst(run, xv, yv, colours) {
  // two rings of sparks (an outer and an inner one), drooping as they fade
  for (const [n, r0, size] of [[22, 62, 6], [12, 30, 5]]) for (let i = 0; i < n; i++) {
    const p = document.createElement("div"), a = (i / n) * Math.PI * 2 + Math.random() * 0.15, r = r0 * (0.85 + Math.random() * 0.3);
    p.className = "pt";
    p.style.cssText = `width:${size}px;height:${size}px;border-radius:${size / 2}px;background:${colours[i % colours.length]};box-shadow:0 0 6px ${colours[i % colours.length]}`;
    run.stage.appendChild(p);
    const at = `translate(calc(${xv}vw - ${size / 2}px),calc(${yv}vh - ${size / 2}px))`, dx = Math.cos(a) * r, dy = Math.sin(a) * r;
    run.fx(p, [{ transform: `${at} translate(0,0) scale(1.5)`, opacity: 1 }, { transform: `${at} translate(${dx}px,${dy}px) scale(1)`, opacity: 1, offset: 0.5 }, { transform: `${at} translate(${dx * 1.12}px,${dy * 1.12 + 26}px) scale(.5)`, opacity: 0 }],
      { duration: 1700 + Math.random() * 400, easing: "ease-out", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
  }
}

// After, second day: the last pennant comes loose and flutters off the screen.
async function flutterAway(run, d, S) {
  const D = d.data, spot = D.spots && D.spots[0];
  if (d.dead || !spot || DECOR.state !== "shown" || !run.calm()) return false;
  const sp = S[`pen${spot.c}`], vw = innerWidth, vh = innerHeight, dir = spot.x > vw / 2 ? 1 : -1;
  D.plan = { ...D.plan, lone: -1 }; // a bare string is left
  DECOR.redraw(d);
  const u0 = (spot.x + sp.w) / (vw + sp.w), yv0 = ((spot.y + sp.h / 2) / vh) * 100, u1 = dir > 0 ? 1 : 0;
  // it rises at most to just under the weather strip (the keep-clear zone), from where it hangs
  const top = ((keepClear(run.owner).y + 8 + sp.h / 2) / vh) * 100, rise = Math.max(0, Math.min(26, yv0 - 3 - top));
  return flyby(run, { sprite: sp, name: "pennant", dir, ms: 5600, path: (t) => ({ u: u0 + (u1 - u0) * t, yv: yv0 - rise * t + 3 * Math.sin(t * Math.PI * 5) }) });
}

// ---- characters on the cards
function horaPass(run, S, ctx, side) {
  const look = LOOKS.of(ctx), n = innerWidth >= 700 && run.pass % 2 === 0 ? 4 : 3, sp = S[`hora${n}`];
  const p = cardPass(run, {
    sprite: sp, name: "hora", side, look, speed: 42, cycle: 760,
    dress: (el) => {
      // in the rain they share two umbrellas, held over the chain
      if (look.acc === "umbrella") for (const f of [0.25, 0.75]) run.wear(el, sharedArt().umbrella, Math.round(sp.w * f) - 19, -22, "umbrella");
      else if (look.acc === "snow") run.wear(el, S[`hora${n}Snow`], null, null, "snow");
      if (look.glow) run.glow(el, 140, sp.w / 2, sp.h / 2);
    },
  });
  if (breath(ctx)) breathe(run, "hora", n);
  return p;
}
function walkerPass(run, S, ctx, side) {
  const look = LOOKS.of(ctx), k = run.pass % 2 ? "M" : "W", sp = S[`walk${k}`];
  const p = cardPass(run, {
    sprite: sp, name: "walker", side, look, speed: 36, cycle: 640,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [sp.w / 2 - 19, -22], strips: { snow: S[`walk${k}Snow`] }, glow: 90 }),
  });
  hum(run, S);
  if (breath(ctx)) breathe(run, "walker", 1);
  return p;
}
function childPass(run, S, ctx, side, d) {
  const look = LOOKS.of(ctx), sp = S.kid;
  const p = cardPass(run, {
    sprite: sp, name: "child", side, look,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [2, -20], strips: { snow: S.kidSnow }, glow: 90 }),
  });
  if (d && !d.dead) stringAlong(run, d, side);
  if (breath(ctx)) follow(run, "child", 1300, (r) => puff(run, r.left + r.width / 2 + 8, r.top + 12, { n: 2, spread: 8, colour: "#eef3f8", ms: 700 }));
  return p;
}

// ---- one sequence
async function play(run, ctx) {
  const S = sprites();
  run.pass = (run.pass || 0) + 1;
  const side = run.pass % 2 ? 1 : -1;
  const st = run.zn || (run.zn = {});
  if (!st.bunting) {
    st.bunting = buntingDecor(run, S, buntingPlan(ctx));
    const D = st.bunting.data;
    if (D.plan.pre && !st.bunting.dead) {
      // the second lead-up day: some strings are already up
      const cs = DECOR.forPass(run.owner).filter((c) => c.width >= 100).sort((a, b) => a.top - b.top || a.left - b.left);
      for (const c of cs.slice(0, D.plan.pre)) D.cards.add(c.el);
      D.fresh = { all: true };
      DECOR.redraw(st.bunting);
      D.fresh = null;
    }
  }
  if (ctx.part === "lead") {
    if (await run.settle(1500)) await childPass(run, S, ctx, side, st.bunting);
    return void (await run.sleep(1200));
  }
  if (ctx.part === "day") {
    if (!st.kid) {
      st.kid = flagKidDecor(run, S, () => (st.pot ? st.pot.data.cards : new Set()));
      st.pot = potDecor(run, S, () => (st.kid ? st.kid.data.cards : new Set()));
      if (steams(ctx) && !st.pot.dead) steam(run, st.pot);
    }
    let d = side;
    if (await run.settle(1500)) d = await horaPass(run, S, ctx, side);
    if (!(await run.sleep(800 + Math.random() * 1200))) return;
    const sky = skyShow(run.ctx());
    if (sky === "fireworks") await fireworks(run, S);
    else await flypast(run, S, d || 1, sky === "smoke");
    return;
  }
  // after
  const walk = run.settle(1500).then((ok) => ok && walkerPass(run, S, ctx, side));
  if (buntingPlan(ctx).lone && !st.flown) {
    if (await run.sleep(3500)) st.flown = await flutterAway(run, st.bunting, S);
  }
  await walk;
  await run.sleep(1500);
}

defineSeason({
  id: "ziua-nationala",
  name: "1 Decembrie",
  date: DATE.fixed(12, 1),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "afternoon" }, // like Christmas: snow caps too; the fly-past still flies (by day)
    caps: true,
    actor: { name: "the hora dancers", select: '[data-sf-actor="hora"]' },
    flyby: { name: "the fly-past", select: '[data-sf-actor="plane"]' },
    decor: { name: "the tricolour bunting", id: "bunting", min: 1 },
  },
  internals: {
    ZN_PAL, COLOURS, HEAD, ARMS, LEGS, CELL, dancer, chain, HORA3, HORA4, WALK_M, WALK_W, autoSnow, KID, FLAG, FLAG_KID, flagKid,
    PENNANT, pennant, POT, plane, NOTE, ROCKET, ART, sprites, windOf, FLAP, buntingPlan, skyShow, steams, breath, pennants, keepChoice,
  },
});
} // end of the show's own code
}

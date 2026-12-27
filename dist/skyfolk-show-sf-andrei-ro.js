// Skyfolk 0.3.4, show file "sf-andrei-ro": built from src/seasons/sf-andrei-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "sf-andrei-ro";
export const helpers = [];
export default function (K) {
"use strict";
const { $, CAPS, DATE, DECOR, LOOKS, PAL, actorNamed, breath, byTop, cardPass, defineSeason, evening, flyby, follow, fr, frameHtml, grid, imgHtml, keepClear, lazyArt, out, puff, px, rise, setFrame, settleIn, shown, smallHours } = K;
{ // the show's own code
// sf-andrei-ro: Sfântul Andrei, 28 Nov – 2 Dec (lead-up 28–29: a girl fills a dish with earth for the wheat, a wolf is about, and on the evening of the 29th she hangs garlic on the cards; 30 Nov: by night wolves run the cards and friendly ghosts shy away from the garlic, by day she sows wheat in a dish; afterglow: the wheat sprouts, a last ghost peeks and leaves)
//
// Romanian folklore of St Andrew's (the night of 29–30 November, "the night
// of the wolves and the spirits"): garlic at doors and windows keeps the
// spirits (strigoi) away, wolves gather and are said to speak, and on the day
// wheat is sown in a dish to read the coming year's luck. The saint himself
// is not shown. Spooky-cute, never frightening: round friendly wolves, sheet
// ghosts with pink cheeks that shut their eyes at the garlic.
//
// The story (ctx.part, ctx.dayIndex, ctx.phase; the weather through ctx):
//   lead 0 (28 Nov)  by day the girl sets a dish on a card and fills it with
//                    earth for the wheat, then walks the cards; at dusk and
//                    night a wolf: howling on a card under a clear night sky,
//                    else a dark shape trotting along the bottom edge of the
//                    screen. No garlic yet
//   lead 1 (29 Nov)  the dish of earth stands on a card. By day she walks the
//                    cards and a grey wolf trots along the bottom edge;
//                    nothing hangs yet. In the evening (dusk, and the night
//                    before solar midnight) she hangs garlic on the cards she
//                    walks on (up to 6; by night the first two are up), the
//                    wolf is about and a first ghost tries the garlic and
//                    swerves around it
//   day (30 Nov)     dusk and night: the grey and the pale wolf run the card
//                    tops, 2–3 ghosts drift across, keeping a circle around
//                    every braid (eyes shut as they pass); a howl under a
//                    clear sky. Dawn to afternoon: she sows wheat in a dish on
//                    a card, then walks the cards; at dawn a sleepy ghost
//                    heads home
//   after 0 / 1      the dish shows short sprouts / tall wheat; a last ghost
//                    peeks over a card edge (shy of the garlic still up on
//                    the first day; waving goodbye on the second) and leaves.
//                    1 Dec is National Day: with 1 Decembrie on, neither 1 nor 2 Dec
//                    plays Sf. Andrei (the afterglow plays for anyone who switches it off)
// Weather: fog → more, fainter ghosts; rain → the ghosts shelter under card
// bottoms, the girl has an umbrella; snow → snow caps with wolf tracks (paired paw prints), snow
// on her scarf; freezing → breath clouds from the wolves and the girl (and the
// toolkit's slip on ice); night or fog → her lantern glow.

// ---- art: one string per pixel row ("." = clear); extra colours on top of PAL.
const AND_PAL = {
  ...PAL,
  G: "#7f8794", H: "#c3c9d2", J: "#565d69", P: "#f29aa6", // wolf grey, light grey, dark grey, pink
  W: "#f4efe1", Q: "#d8ccb0", V: "#a97bb5", S: "#cfa955", // garlic bulb, its shade, violet streak, straw
  T: "#c0683f", U: "#7e3b22", M: "#5b3b25", F: "#8fd16f", E: "#3c8a3a", // dish, dish rim, soil, sprout, sprout dark
  Z: "#d5dff0", X: "#e8d9bb", // ghost shade, sheepskin
};
// White wolf: the same frames, a paler coat.
const PALE_PAL = { ...AND_PAL, G: "#bcc3cd", H: "#eef1f5", J: "#8d95a2" };
// Night silhouette: one dark ink, two warm eyes.
const SHADOW_PAL = { ...AND_PAL, G: "#2b3245", H: "#2b3245", J: "#2b3245", P: "#2b3245", n: "#2b3245", k: "#ffd46b" };

// The wolf, 20 × 14, facing right: big head and ears, fluffy tail, a pink
// cheek. Friendly: no teeth. Walk 1–4, jump (legs stretched), slip (legs out, "oh").
const WOLF_TOP = [
  "............J...J...",
  "............JJ.JJ...",
  "...........GJGGGJG..",
  "...........GGGGGGG..",
  "HH........GGGnkGGGH.",
  "HGH.......GGGGGGHHHk",
  ".GGH.JJJJGGGGGPHHHH.",
  "..GGGGGGGGGGGGGHHH..",
  "..GGGGGGGGGGGGGGG...",
  "..GGGGGGGGGGGGGGG...",
  "...HHHHGGGGHHHHGG...",
];
const WOLF_LEGS = [
  ["..GG..GG...GG...GG..", ".GG....GG.GG.....GG.", ".JJ....JJ.JJ.....JJ."], // stride
  ["...GG.GG....GG.GG...", "...GG.GG....GG.GG...", "...JJ.JJ....JJ.JJ..."], // passing
  ["...GGGG.....GGGG....", "..GG..GG...GG..GG...", "..JJ..JJ...JJ..JJ..."], // stride, the other pair
  ["...GG.GG....GG.GG...", "...GG.GG....GG.GG...", "...JJ.JJ....JJ.JJ..."],
];
const WOLF = [
  ...WOLF_LEGS.map((l) => [...WOLF_TOP, ...l]),
  [...WOLF_TOP, "..GG.........GGG....", ".GG.............GG..", "JJ...............JJ."], // jump
  [...fr(WOLF_TOP, { 4: "HH........GGkkkkGGH.", 6: ".GGH.JJJJGGGGGPHHkH." }), "..GG.........GG.....", ".GG...........GG....", "JJ.............JJ..."], // slip
];

// Sitting wolf howling at the moon, 16 × 19: [rest, howl].
const HOWL_BODY = [
  "........GGGGHH..",
  ".......GGGGGHH..",
  "......GGGGGGHHH.",
  ".....GGGGGGGHHH.",
  "....GGGGGGGGHHH.",
  "...GGGGGGGGGGHH.",
  "..GGGGGGGGGGGHH.",
  "HGGGGGGGGGGGGGH.",
  "HHGGGGGGGGGGGGG.",
  ".HHGGGGGG.GG.GG.",
  "...JJJJJJ.JJ.JJ.",
];
const HOWL = [
  ["................", "................", ".........J...J..", ".........JJ.JJ..", "........GGGGGGG.", "........GGnkGGHH", "........GGGGPHHk", ".........GGGHHH.", ...HOWL_BODY],
  ["..............k.", ".............HH.", ".........J..HHP.", ".........JJGHHH.", "........GGGGGG..", "........GkkGGG..", "........GGGGGG..", ".........GGGHH..", ...HOWL_BODY],
];
// A note of the howl rising, 6 × 7.
const NOTE = [["...nnn", "...n.n", "...n..", "...n..", ".nnn..", "nnnn..", ".nn..."]];

// The girl, 14 × 18, red headscarf (basma), embroidered blouse, sheepskin
// vest, dark skirt with a red band, opinci. Walk 1–4, jump (arms up), slip.
const GIRL_TOP = [
  ".....rrrr.....",
  "....rryyrr....",
  "...rrrrrrrr...",
  "...rssssssr...",
  "...rsksskssr..",
  "...rPssssPsr..",
  "....rssssrr...",
  "...XwwrrwwX...",
  "..XXwrwwrwXX..",
  "..XXwwrrwwXX..",
  "..sXwrwwrwXs..",
  "....rrrrrr....",
  "...kkkkkkkk...",
  "...krrrrrrk...",
  "...kkkkkkkk...",
];
const GIRL_TOP_B = fr(GIRL_TOP, { 10: "...XwrwwrwXs.." });
const GIRL_STEP = [["....ww..ww....", "...bb....bb...", "..bbb....bbb.."], ["....ww.ww.....", "....bb.bb.....", "...bbb.bbb...."]];
const GIRL = [
  [...GIRL_TOP, ...GIRL_STEP[0]],
  [...GIRL_TOP_B, ...GIRL_STEP[1]],
  [...GIRL_TOP, ...GIRL_STEP[0]],
  [...GIRL_TOP_B, ...GIRL_STEP[1]],
  [...fr(GIRL_TOP, { 7: ".s.XwrrwwX.s..", 8: ".sXXwrwwrwXXs.", 10: "...XwrwwrwX..." }), "...ww....ww...", "..bb......bb..", ".bb........bb."], // jump: arms up
  [...fr(GIRL_TOP, { 4: "...rskssksr...", 9: "ssXXwwrrwwXXss", 10: "...XwrwwrwX..." }), "..ww......ww..", ".bb........bb.", "bbb........bbb"], // slip: arms out
];
// Snow on her headscarf, on the outlined 16 × 20 grid.
const GIRL_SNOW = (() => {
  const e = ".".repeat(16), still = [e, "......nnnn......", ".....n....n.....", ...Array(17).fill(e)];
  return [still, still, still, still, still, still];
})();

// A garlic braid of five bulbs hung from a nail, 8 × 19.
const BULB_L = ["..W.....", ".WWW....", "WWVWW...", "WWWWW...", ".QQQ...."];
const BULB_R = [".....W..", "....WWW.", "...WWVWW", "...WWWWW", "....QQQ."];
const BRAID_TOP = ["...aa...", "...SS...", "...SS..."];
const GARLIC = [
  ...BRAID_TOP, ...fr(BULB_L, { 4: ".QQQS..." }), ...fr(BULB_R, { 0: "...S.W..", 4: "...SQQQ." }), ...fr(BULB_L, { 4: ".QQQS..." }), ...fr(BULB_R, { 0: "...S.W..", 4: "...SQQQ." }), ...BULB_L,
].slice(0, 19);

// A friendly ghost, 14 × 13 (a free column each side for the waving arm):
// [float, float (hem waves), shy (eyes shut, arms up), wave with the arm up,
// wave with the arm out, peek (last: the shelter shows only that one)].
const GHOST_HEAD = [
  "....nnnn....",
  "..nnnnnnnn..",
  ".nnnnnnnnnn.",
  ".nnknnnnknn.",
  ".nnknnnnknn.",
  "nnPnnnnnnPnn",
  "nnnnnkknnnnn",
  ".nnnnnnnnnn.",
  ".nnnnnnnnnn.",
  ".ZnnnnnnnnZ.",
  ".ZZnnnnnnZZ.",
];
const GHOST = [
  [...GHOST_HEAD, ".Zn.nZZn.nZ.", ".n...nn...n."],
  [...GHOST_HEAD, "..nZn..nZn..", "..n.n..n.n.."],
  [...fr(GHOST_HEAD, { 2: "nnnnnnnnnnnn", 3: "nnkknnnnkknn", 4: ".nnnnnnnnnn.", 5: ".nPnnnnnnPn.", 6: ".nnnnkknnnn." }), ".Zn.nZZn.nZ.", ".n...nn...n."],
  [...GHOST_HEAD, "..nZn..nZn..", "..n.n..n.n.."], // waving, the arm up (drawn below)
  [...GHOST_HEAD, "..nZn..nZn..", "..n.n..n.n.."], // waving, the arm out
  [...fr(GHOST_HEAD, { 4: ".nnknnnnknnn", 5: "nnPnnnnnnPnn", 6: "nnnnnnnnnnn." }), "..nZn..nZn..", "..n.n..n.n.."],
].map((f) => f.map((r) => `.${r}.`));
// The waving arm, on its right side: raised, then held out (the free column
// between it and the body is outlined, so it reads as an arm).
GHOST[3] = fr(GHOST[3], { 1: GHOST[3][1].slice(0, 13) + "n", 2: GHOST[3][2].slice(0, 13) + "n", 3: GHOST[3][3].slice(0, 13) + "n", 4: GHOST[3][4].slice(0, 12) + "n." });
GHOST[4] = fr(GHOST[4], { 4: GHOST[4][4].slice(0, 13) + "n", 5: GHOST[4][5].slice(0, 13) + "n" });
const WAVE = [3, 4], PEEK = GHOST.length - 1;

// The wheat dish (strachină), 16 × 12: [earth, sown, short sprouts, tall wheat, empty].
const DISH = ["MMMMMMMMMMMMMMMM", "UTTTTTTTTTTTTTTU", ".TTyTTTyTTTyTTT.", "..TTTTTTTTTTTT..", "....UUUUUUUU...."];
const EMPTY = Array(7).fill(".".repeat(16));
const WHEAT = [
  [...EMPTY, ...DISH],
  [...EMPTY, "MyMMyMMMyMMyMMyM", ...DISH.slice(1)],
  [...EMPTY.slice(0, 4), "..F..F...F..F...", ".FE.FE.F.EF.FE.F", ".E..E..E..E..E..", ...DISH],
  ["..F...F....F....", ".FE..FE.F..EF.F.", ".E.F.E..E.F.E.EF", "FE.E.EF.EFE.FE.E", "E..EFE..E.E.E..E", ".EFE.E.FE.EFE.E.", ".E.E..E.E..E..E.", ...DISH],
  [...EMPTY, "UTTTTTTTTTTTTTTU", "UUUUUUUUUUUUUUUU", ...DISH.slice(2)],
];
const SOIL = 0, SOWN = 1, SPROUTS = 2, TALL = 3, BARE = 4;

// A breath cloud in the frost, 5 × 3: white with a soft blue-grey outline, so
// it reads on a white card face as well as on the night sky.
const BREATH = [[".nn..", "nnnnn", ".nnn."]];
const BREATH_PAL = { ...AND_PAL, n: "#f4f8fd", o: "#8a9bb5" };

const ART = {
  breath: { frames: BREATH, pal: BREATH_PAL },
  wolf: { frames: WOLF, pal: AND_PAL }, wolfPale: { frames: WOLF, pal: PALE_PAL }, wolfShadow: { frames: WOLF, pal: SHADOW_PAL },
  howl: { frames: HOWL, pal: AND_PAL }, note: { frames: NOTE, pal: AND_PAL },
  girl: { frames: GIRL, pal: AND_PAL }, girlSnow: { frames: GIRL_SNOW, ring: false, pal: AND_PAL },
  garlic: { frames: [GARLIC], pal: AND_PAL }, ghost: { frames: GHOST, pal: AND_PAL }, wheat: { frames: WHEAT, pal: AND_PAL },
};
const sprites = lazyArt(ART);

// ---- small helpers
const spooky = (ctx) => ctx.phase === "dusk" || ctx.phase === "night";
const moonlit = (ctx) => ctx.phase === "night" && (ctx.family === "clear" || ctx.family === "partly");
// The lead-up by day and phase: garlic: it goes up now (the evening of the
// 29th only, never by day, in the small hours or on the 28th), up: braids
// already hanging; dish: "fill" (she fills it with earth), "stands", or
// null; wolf: "dark" (dusk and night), "day" or null; ghost: a first one.
function leadPlan(ctx) {
  const eve = ctx.dayIndex > 0, dark = spooky(ctx), garlic = eve && evening(ctx);
  return { garlic, up: garlic && ctx.phase === "night" ? 2 : 0, dish: eve || evening(ctx) ? "stands" : dark ? null : "fill", wolf: dark ? "dark" : eve ? "day" : null, ghost: garlic };
}
const wet = (ctx) => ctx.family === "rain" || ctx.family === "storm";
const rnd = (a, b) => a + Math.random() * (b - a);
// One breath cloud from a mouth at (x, y) (viewport px), drifting the way the
// actor faces (d) and fading.
const exhale = (run, x, y, d) => rise(run, run.stage, sprites().breath, x + d * 4, y, { cls: "sfa-breath", dx: d * 12, up: 8, ms: 900, op: 0.95, clear: true });


// ---- garlic braids on the top-right corners of cards: a nail just above the
// edge, the braid hanging down the card's face. data.cards: the card elements
// that carry one (kept by element, so they follow re-measuring).
function garlicOn(run, ctx) {
  const sp = sprites().garlic, cards = DECOR.forDecor(run.owner).filter((c) => c.el !== dishOf(run));
  const lead = ctx.part === "lead";
  // Already up: on the eve by night the first two; on the day every other
  // card; in the afterglow the first two (the next day: taken down).
  const ok = (c) => c.width >= 90;
  const pre = lead ? byTop(cards, ok).slice(0, leadPlan(ctx).up)
    : ctx.part === "day" ? byTop(cards, ok).filter((c, i) => i % 3 !== 1).slice(0, 6) // about every other card, both columns on a phone
    : ctx.dayIndex === 0 ? byTop(cards, ok).slice(0, 2) : [];
  const d = run.decorate({
    id: "garlic", zone: "top-right", w: sp.w, h: sp.h, inset: 14, sink: sp.h - 8,
    data: { cards: pre.map((c) => c.el), fresh: new Set(), max: lead ? 6 : 0 },
    pick: (cards, d) => cards.filter((c) => d.data.cards.includes(c.el)),
    draw(box) {
      box.el.style.overflow = "hidden";
      box.el.style.transformOrigin = "50% 7px";
      box.el.innerHTML = imgHtml(sp);
      if (box.data.fresh.delete(box.card.el)) {
        run.fx(box.el, [-28, 16, -9, 5, -2, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1300, easing: "ease-out" });
        puff(run, box.x + box.w / 2, box.y + 7, { parent: box.el.parentNode, n: 5, spread: 16, colour: "#cfa955" });
      }
    },
  });
  return d;
}
// The card the dish stands on: no braid goes there, it would hang behind the dish.
const dishOf = (run) => run.sfa.dish && !run.sfa.dish.dead && run.sfa.dish.data.card;
// Hang one more braid on card c (an entry of DECOR.cards).
function hang(d, c) {
  if (d.dead || d.data.cards.includes(c.el) || d.data.cards.length >= d.data.max) return false;
  d.data.cards.push(c.el);
  d.data.fresh.add(c.el);
  DECOR.redraw(d);
  return true;
}
// The braids now: their centres in viewport px (the ghosts keep away from them).
const braids = (run) => (run.sfa.garlic && !run.sfa.garlic.dead ? [...run.sfa.garlic.boxes.values()].map((b) => ({ x: b.x + b.w / 2, y: b.y + b.h / 2 })) : []);

// ---- the girl on the card tops (umbrella in rain, snow on her scarf, a
// lantern glow at night or in fog, her breath when freezing). With `garlic`,
// she hangs a braid on each card she walks on, up to 6 in all.
async function girlPass(run, ctx, look, side, garlic) {
  const S = sprites();
  const pass = cardPass(run, {
    sprite: S.girl, name: "girl", side, look, speed: 62,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: [6, -12], strips: { snow: S.girlSnow }, glow: 96 }),
  });
  const el = actorNamed(run, "girl");
  let puffs = 0;
  if (el) follow(run, el, (p) => {
    if (ctx.band === "freezing" && (puffs = (puffs + 1) % 6) === 0) exhale(run, p.x + p.d * 7, p.top + 16, p.d);
    if (!garlic || garlic.dead) return;
    const c = DECOR.cards.find((k) => Math.abs(p.y - (k.top - (k.cap ? 2 : 0))) <= 3 && p.x >= k.l + 10 && p.x <= k.r - 10 && k.width >= 90);
    if (c && c.el !== dishOf(run)) hang(garlic, c);
  }, 160);
  return pass;
}

// ---- wolf tracks in the snow caps: each print a notch in the cap's top
// (CAPS.dent) with a blue-grey mark pressed in under it, so a pair reads on
// the white snow over a white card as well as against the night sky. The
// marks are a decoration on the cards walked (data.prints: card element →
// offsets from its left edge), so they follow the cards; gone with the snow.
// A print where one already is (within PRINT_NEAR px) is not added again, and
// a card keeps its last PRINT_MAX: a snowy night of passes stays bounded.
const TRACK_INK = "#5d7194", PRINT_NEAR = 3, PRINT_MAX = 40;
// The prints of a card after adding fresh ones (pure): those close to one
// already there are dropped, then only the last PRINT_MAX kept. → { list, added }.
function addPrints(list, fresh) {
  const added = [];
  for (const v of fresh) if (![...list, ...added].some((o) => Math.abs(o - v) < PRINT_NEAR)) added.push(v);
  return { list: [...list, ...added].slice(-PRINT_MAX), added };
}
function printHtml(box, ox) {
  const k = box.card.cap;
  if (!k) return "";
  const x = box.card.l + ox, lx = x - k.x;
  if (lx < 4 || lx > k.W - 4) return "";
  return `<div class="sfa-print" style="position:absolute;left:${Math.round(x - box.x - 2)}px;top:${Math.round(box.h - k.shape(lx) + 1)}px;width:4px;height:2px;border-radius:1px;background:${TRACK_INK}"></div>`;
}
// The notch of a print in its card's cap, once per cap (a redraw of the
// caps makes a new cap, so the notches of the prints kept are made again).
const notched = new WeakMap();
function notch(c, ox) {
  const k = c.cap;
  if (!k) return;
  let done = notched.get(k);
  if (!done) notched.set(k, (done = new Set()));
  if (done.has(ox)) return;
  done.add(ox);
  CAPS.dent(c, c.l + ox);
}
function pawPrints(run, c, x, d) {
  const st = run.sfa;
  if (!st.tracks || st.tracks.dead) {
    st.tracks = run.decorate({
      id: "wolf-tracks", zone: "top", inset: 3, sink: 3, h: 13, data: { prints: new Map() },
      pick: (cards, t) => cards.filter((k) => t.data.prints.has(k.el)),
      draw(box) {
        const list = box.data.prints.get(box.card.el) || [];
        for (const ox of list) notch(box.card, ox);
        box.el.innerHTML = list.map((ox) => printHtml(box, ox)).join("");
      },
      keep: () => run.ctx().family === "snow",
    });
  }
  const t = st.tracks, old = t.data.prints.get(c.el) || [], { list, added } = addPrints(old, [x, x - d * PAW].map((v) => v - c.l));
  if (!added.length) return;
  t.data.prints.set(c.el, list);
  const box = t.boxes.get(c.el);
  if (box && old.length && list.length > old.length) {
    for (const ox of added) notch(c, ox);
    box.el.insertAdjacentHTML("beforeend", added.map((ox) => printHtml(box, ox)).join(""));
  } else DECOR.redraw(t); // the card's first prints, or the oldest dropped
}

// ---- a wolf on the card tops (the grey one or the pale one); in a snow cap
// it leaves its own tracks (below); breath clouds from the snout when freezing.
// Tracks: a pair of paw prints every PRINT_GAP px (the toolkit's single
// footprints are too like the cap's own bumps to read as tracks).
const PRINT_GAP = 22, PAW = 6;
async function wolfPass(run, ctx, look, side, pale) {
  const S = sprites();
  const pass = cardPass(run, { sprite: pale ? S.wolfPale : S.wolf, name: "wolf", side, look, speed: 92, cycle: 380, footprints: false });
  const el = actorNamed(run, "wolf");
  if (el) el.dataset.coat = pale ? "pale" : "grey";
  let n = 0, last = null;
  if (el) follow(run, el, (p) => {
    const c = DECOR.cards.find((k) => k.cap && Math.abs(p.y - (k.top - 2)) <= 3 && p.x >= k.l && p.x <= k.r);
    if (!c) last = null;
    else if (!last || last.c !== c || Math.abs(p.x - last.x) >= PRINT_GAP) {
      last = { c, x: p.x };
      pawPrints(run, c, p.x - p.d * 4, p.d);
    }
  }, 50);
  if (el && ctx.band === "freezing") follow(run, el, (p) => {
    if ((n = (n + 1) % 5) === 0) exhale(run, p.d > 0 ? p.left + p.w - 2 : p.left + 2, p.top + 14, p.d);
  }, 150);
  return pass;
}

// ---- a wolf trotting along the bottom of the screen (fixed to the screen):
// in the dark a silhouette with two warm eyes, by day the grey wolf.
const TROT_ACTOR = { dark: { name: "wolf-shadow" }, day: { name: "wolf-far" } };
async function trot(run, dir, light) {
  const S = sprites(), sp = light === "day" ? S.wolf : S.wolfShadow, { w, h } = sp, el = run.actor(sp, TROT_ACTOR[light].name);
  el.dataset.sfFixed = "";
  if (dir < 0) el.fl.style.transform = "scaleX(-1)";
  const cyc = run.loop(el.querySelector("img.st"), w, 380, 4);
  const at = (t) => { const u = dir > 0 ? t : 1 - t; return { transform: `translate(calc(${(u * 100).toFixed(2)}vw + ${Math.round((u - 1) * w)}px),calc(100vh - ${h - 2}px))` }; };
  const ok = await run.move(el, Array.from({ length: 5 }, (_, i) => at(i / 4)), Math.min(9000, ((innerWidth + 2 * w) / 120) * 1000));
  cyc.cancel();
  el.remove();
  return ok;
}

// ---- a friendly ghost drifting across the screen (fixed to the screen).
// It keeps a circle of R px around every garlic braid (going over or under
// it), shutting its eyes as it passes. o: { dir, yv (vh), alpha, ms, to:
// { x, y } (stop there instead of leaving; the ghost stays and is returned) }.
const SHY_R = 66;
const GHOST_HALO = "drop-shadow(0 0 3px rgba(140,180,255,.85))";
const HALO_PAD = 8; // how far the halo reaches past the figure (px), room for it round a clipped box
const GHOST_ACTOR = { name: "ghost" }; // data-sf-actor of the drifting ghosts (the self-test looks for it)
// top: the highest the ghost's centre may go (under the weather strip, the
// keep-clear zone): braids it could not pass over are passed under; bottom:
// the lowest (above the strip when it sits lower down).
function ghostPath(from, to, garlic, ampl, phase, N = 64, top = -Infinity, bottom = Infinity) {
  const base = (t) => from.y + (to.y - from.y) * t + ampl * Math.sin(phase + t * Math.PI * 3) * (to.stop ? 1 - t : 1);
  // Each braid is passed on one side, over or under, as the ghost's own course
  // would take it there (so it never cuts through a braid between samples).
  const at = (g) => base(Math.max(0, Math.min(1, (g.x - from.x) / (to.x - from.x || 1e-6))));
  const side = garlic.map((g) => (at(g) > g.y ? 1 : -1));
  // Two braids too close to slip between (one above the other): go round both
  // on the side nearer the course.
  for (let changed = true, n = 0; changed && n < 8; n++) {
    changed = false;
    garlic.forEach((a, i) => garlic.forEach((b, j) => {
      if (a.y >= b.y || side[i] !== 1 || side[j] !== -1 || Math.abs(a.x - b.x) >= 2 * SHY_R || b.y - a.y >= 2 * SHY_R) return;
      const y = (at(a) + at(b)) / 2, s = y - a.y < b.y - y ? -1 : 1; // a is the upper braid
      side[i] = side[j] = s;
      changed = true;
    }));
  }
  garlic.forEach((g, j) => { if (g.y - SHY_R < top) side[j] = 1; });
  const pts = [], shy = [];
  let near = false;
  for (let i = 0; i <= N; i++) {
    const t = i / N, X = from.x + (to.x - from.x) * t;
    let Y = base(t), hit = false;
    for (let pass = 0; pass < 2; pass++) garlic.forEach((g, j) => {
      const dx = X - g.x, dy = Y - g.y;
      if (Math.abs(dx) >= SHY_R) return;
      const lim = Math.sqrt(SHY_R * SHY_R - dx * dx);
      if (dy * side[j] < lim) { Y = g.y + side[j] * lim; hit = true; }
    });
    if (hit && !near) shy.push(t);
    near = hit;
    pts.push({ t, x: X, y: Math.max(top, Math.min(bottom, Y)) });
  }
  return { pts, shy };
}
async function drift(run, o) {
  const sp = sprites().ghost, { w, h } = sp, vw = innerWidth, vh = innerHeight, d = o.dir || 1;
  const el = run.actor(sp, GHOST_ACTOR.name), img = el.querySelector("img.st");
  el.dataset.sfFixed = "";
  el.style.opacity = String(o.alpha || 0.92);
  el.style.filter = GHOST_HALO; // reads on white cards and on a dark sky alike
  if (d < 0) el.fl.style.transform = "scaleX(-1)";
  const from = { x: d > 0 ? -w : vw + w, y: (o.yv * vh) / 100 };
  const to = o.to ? { ...o.to, stop: true } : { x: d > 0 ? vw + w : -w, y: from.y + rnd(-0.08, 0.08) * vh };
  // fixed to the screen, but clear of the weather strip: under it, or above it when it sits lower down
  const z = keepClear(run.owner), top = z.y + h / 2 + 4, bottom = z.under < Infinity ? z.under - h / 2 - 4 : Infinity;
  const { pts, shy } = ghostPath(from, to, braids(run), o.ampl != null ? o.ampl : 16, rnd(0, 6), 64, top, bottom);
  let cyc = run.loop(img, w, 900, 2);
  const ms = o.ms || rnd(6500, 9000);
  for (const t of shy) run.later(Math.max(0, t * ms - 250), () => {
    if (!el.isConnected) return;
    cyc.cancel();
    img.style.transform = `translateX(${-2 * w}px)`;
    run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(.88,1.12)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
    run.later(900, () => { if (el.isConnected) { img.style.transform = ""; cyc = run.loop(img, w, 900, 2); } });
  });
  const ok = await run.move(el, pts.map((p) => ({ transform: `translate(${Math.round(p.x - w / 2)}px,${Math.round(p.y - h / 2)}px)` })), ms, o.to ? "ease-out" : "linear");
  cyc.cancel();
  if (o.to && ok) return el;
  el.remove();
  return null;
}

// Where a ghost can hang under a card's bottom edge without sitting on the
// card below: { c, x } (x = the ghost's centre), preferring free space; else
// any card bottom in view. used: card elements already taken.
function shelterSpot(cards, used, w, h, vh, rand = Math.random) {
  const ok = byTop(cards, (k) => k.width >= 110 && !used.has(k.el) && k.top + k.height < vh - h - 12 && k.top + k.height > 140);
  const free = (c, x) => !cards.some((k) => k !== c && k.l < x + w / 2 + 4 && k.r > x - w / 2 - 4 && k.top < c.top + c.height + h + 6 && k.top + k.height > c.top + c.height);
  const spots = [];
  for (const c of ok) for (const f of [0.2, 0.35, 0.5, 0.65, 0.8]) { const x = c.left + c.width * f; if (free(c, x)) spots.push({ c, x }); }
  if (spots.length) return spots[Math.floor(rand() * Math.min(spots.length, 8))];
  return ok.length ? { c: ok[0], x: ok[0].left + ok[0].width * (0.25 + 0.5 * rand()) } : null;
}

// In rain a ghost takes shelter under a card's bottom edge (a decoration on
// that card: it fades with scrolling like the card's other things), peeks out
// for a while, then slips away.
async function shelter(run, dir, alpha) {
  const sp = sprites().ghost, vh = innerHeight;
  const cards = DECOR.forPass(run.owner), used = run.sfa.sheltered || (run.sfa.sheltered = new Set());
  const g = run.sfa.garlic, skip = new Set([...used, ...(g && !g.dead ? g.data.cards : [])]); // not under the garlic
  const spot = shelterSpot(cards, skip, sp.w, sp.h, vh);
  if (!spot) return drift(run, { dir, yv: rnd(25, 60), alpha });
  const { c, x } = spot, y = c.top + c.height + sp.h / 2 - 2;
  used.add(c.el);
  const el = await drift(run, { dir, yv: rnd(20, 50), alpha, to: { x, y }, ms: rnd(3800, 5200), ampl: 10 });
  if (!el) return null;
  el.remove();
  if (run.dead || !run.calm() || DECOR.state !== "shown") return null; // the cards moved while it flew
  const inset = 3, dx = x - (c.left + inset) - sp.w / 2;
  const d = run.decorate({
    id: "shelter", zone: "bottom", h: sp.h, inset, sink: 2, data: { card: c.el, dx },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      // the strip's last frame (peeking), its halo round the outline (past the frame's edges)
      box.el.innerHTML = frameHtml(sp, PEEK, box.data.dx, 0, { filter: GHOST_HALO, style: `opacity:${alpha}` });
      run.fx(box.el.firstChild, [{ transform: "translateY(0)" }, { transform: "translateY(2px)" }, { transform: "translateY(0)" }], { duration: 1500, iterations: Infinity, easing: "ease-in-out" });
    },
    leave: (g) => run.fx(g, [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(10px)" }], { duration: 700, fill: "forwards" }).finished,
  });
  if (!(await run.sleep(rnd(5000, 7000)))) return null;
  await DECOR.retire(d);
  return null;
}

// A handful of ghosts: fewer and clearer normally, more and fainter in fog;
// in rain they shelter under the cards.
function ghosts(run, ctx) {
  const fog = ctx.family === "fog", n = fog ? 4 + Math.floor(rnd(0, 2)) : wet(ctx) ? 2 : 2 + Math.floor(rnd(0, 2));
  const out = [];
  let dir = Math.random() < 0.5 ? 1 : -1;
  for (let i = 0; i < n; i++, dir = -dir) {
    const alpha = fog ? rnd(0.4, 0.6) : 0.92, yv = 18 + ((i * 47) % 55) + rnd(-4, 4), go = dir;
    out.push(run.sleep(i * rnd(1000, 1700)).then((ok) => ok && (wet(ctx) ? shelter(run, go, alpha) : drift(run, { dir: go, yv, alpha }))));
  }
  return Promise.all(out);
}

// ---- a wolf sits on a card and howls at the moon (a decoration: it settles in,
// howls two or three times with little rings of sound rising, hops off).
async function howl(run) {
  const S = sprites(), sp = S.howl, cards = DECOR.forDecor(run.owner), dish = run.sfa.dish && run.sfa.dish.data.card;
  const c = byTop(cards, (k) => k.width >= 100 && k.top < innerHeight * 0.7 && k.el !== dish)[Math.floor(rnd(0, 3))];
  if (!c) return run.sleep(2000);
  const d = run.decorate({
    id: "howl", zone: "centre-top", at: rnd(0.3, 0.7), w: sp.w, h: sp.h, inset: 8, sink: 2, data: { card: c.el, frame: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) { box.el.style.overflow = "hidden"; box.el.innerHTML = `<img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="transform:translateX(${-box.data.frame * sp.w}px)">`; },
    grow: (box) => settleIn(run, box, { ms: 450 }),
    leave: (g) => run.fx(g, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-24px)", opacity: 0 }], { duration: 400, fill: "forwards" }).finished,
  });
  const set = (f) => { d.data.frame = f; for (const b of d.boxes.values()) if (b.el.firstChild) b.el.firstChild.style.transform = `translateX(${-f * sp.w}px)`; };
  const ring = () => {
    for (const b of d.boxes.values()) {
      const n = document.createElement("div"), x = b.x + b.w - 6, y = b.y - 2;
      n.className = "db";
      n.style.cssText = `left:${x}px;top:${y}px;width:${S.note.w}px;height:${S.note.h}px`;
      n.innerHTML = `<img alt="" src="${S.note.url}" width="${S.note.w}" height="${S.note.h}">`;
      d.g.appendChild(n);
      run.fx(n, [{ transform: "translate(0,0) scale(.8)", opacity: 1 }, { transform: `translate(${8 + rnd(0, 10)}px,-36px) scale(1)`, opacity: 0 }], { duration: 1400, easing: "ease-out", fill: "forwards" }).finished.then(() => n.remove(), () => n.remove());
    }
  };
  if (!(await run.sleep(1100))) return;
  for (let k = 2 + Math.floor(rnd(0, 2)); k > 0; k--) {
    if (d.dead) break;
    set(1);
    ring();
    if (!(await run.sleep(500))) return;
    ring();
    if (!(await run.sleep(900))) return;
    set(0);
    if (!(await run.sleep(rnd(700, 1100)))) return;
  }
  await DECOR.retire(d);
}

// ---- the wheat dish on a card; with the girl beside it while she sows.
// data: { card, frame (WHEAT), sower, gf (her frame) }.
function dishOn(run, c, frame, sower) {
  const S = sprites(), g = S.girl, sp = S.wheat, gap = 2, w = g.w + gap + sp.w, h = g.h;
  return run.decorate({
    id: "wheat", zone: "centre-top", at: rnd(0.3, 0.6), w, h, inset: 8, sink: 2,
    data: { card: c.el, frame, sower, gf: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      const D = box.data;
      box.el.innerHTML = (D.sower ? frameHtml(g, D.gf, 0, 0, { attrs: 'data-part="girl"' }) : "")
        + frameHtml(sp, D.frame, g.w + gap, h - sp.h, { attrs: 'data-part="dish"' });
    },
    grow: (box) => run.fx(box.el, [{ transform: "scale(.4)", opacity: 0 }, { transform: "scale(1.08)", opacity: 1, offset: 0.7 }, { transform: "scale(1)", opacity: 1 }], { duration: 500, easing: "ease-out" }),
  });
}
const setGirl = (d, f) => { d.data.gf = f; DECOR.redraw(d); };
// A good card for the dish: wide, in the upper part of the screen; one of the
// top four, without garlic on it (hung: card elements) when there is one.
function dishCard(cards, hung = []) {
  const wide = byTop(cards, (c) => c.width >= 150 && c.top < innerHeight * 0.7), free = wide.filter((c) => !hung.includes(c.el)), ok = free.length ? free : wide;
  return ok.length && cards.length >= 2 ? ok[Math.floor(Math.random() * Math.min(4, ok.length))] : null;
}

const hungOn = (run) => (run.sfa.garlic && !run.sfa.garlic.dead ? run.sfa.garlic.data.cards : []);

// The girl hops onto a card with her dish and works at it: arms up, a handful
// falls into the dish, again; the dish shows it; she hops off. SOW: seed into
// the soil (the day), FILL: earth into the empty dish (two days before).
const SOW = { from: SOIL, to: SOWN, colour: "#f2c443" }, FILL = { from: BARE, to: SOIL, colour: "#5b3b25" };
async function tend(run, job) {
  if (!(await run.settle(1500))) return false;
  const old = run.sfa.dish && !run.sfa.dish.dead && run.sfa.dish, c = old ? null : dishCard(DECOR.forDecor(run.owner), hungOn(run));
  if (!old && !c) return false;
  const d = old || (run.sfa.dish = dishOn(run, c, job.from, true)), S = sprites();
  if (d.dead) return false;
  if (old) { Object.assign(old.data, { sower: true, gf: 0 }); DECOR.redraw(old); } // she comes to the dish that stands there
  if (!(await run.sleep(900))) return false;
  for (let k = 0; k < 4 && !d.dead; k++) {
    setGirl(d, 4);
    for (const b of d.boxes.values()) for (let i = 0; i < 5; i++) {
      const p = document.createElement("div"), x0 = b.x + S.girl.w - 6, y0 = b.y + 16, x1 = b.x + S.girl.w + 6 + rnd(0, S.wheat.w - 10), y1 = b.y + b.h - 10;
      p.className = "pt";
      p.style.background = job.colour;
      d.g.appendChild(p);
      run.fx(p, [{ transform: `translate(${x0}px,${y0}px)`, opacity: 1 }, { transform: `translate(${(x0 + x1) / 2}px,${y0 - 8}px)`, opacity: 1, offset: 0.35 }, { transform: `translate(${x1}px,${y1}px)`, opacity: 0.9 }], { duration: 650 + i * 70, easing: "ease-in", fill: "forwards" }).finished.then(() => p.remove(), () => p.remove());
    }
    if (!(await run.sleep(550))) return false;
    setGirl(d, 0);
    if (k === 1) { d.data.frame = job.to; DECOR.redraw(d); }
    if (!(await run.sleep(650))) return false;
  }
  if (d.dead) return false;
  for (const b of d.boxes.values()) {
    const girl = b.el.querySelector('[data-part="girl"]');
    if (girl) run.fx(girl, [{ transform: "translateY(0)", opacity: 1 }, { transform: "translateY(-28px)", opacity: 0 }], { duration: 380, easing: "ease-out", fill: "forwards" });
  }
  if (!(await run.sleep(400))) return false;
  d.data.sower = false;
  DECOR.redraw(d);
  return true;
}

// The dish stands on a card as it is that day, nobody by it.
async function standDish(run, frame) {
  if (run.sfa.dish || !(await run.settle(1500))) return;
  const c = dishCard(DECOR.forDecor(run.owner), hungOn(run));
  if (c) run.sfa.dish = dishOn(run, c, frame, false);
}

// ---- a last ghost peeks over a card's top edge (from behind the card: the
// box clips it), looks around, then floats up and away; on the last day it
// waves goodbye. A decoration: it follows the card.
async function peek(run, ctx) {
  const sp = sprites().ghost, cards = DECOR.forDecor(run.owner);
  const dish = run.sfa.dish && run.sfa.dish.data.card;
  const c = byTop(cards, (k) => k.width >= 100 && k.top < innerHeight * 0.75 && k.el !== dish)[Math.floor(rnd(0, 3))];
  if (!c) return false;
  const H = sp.h * 2, Y = { hide: sp.h, peek: Math.round(sp.h * 0.45), up: 0, gone: -sp.h };
  const d = run.decorate({
    id: "peek", zone: "centre-top", at: rnd(0.25, 0.75), w: sp.w, h: H, inset: 10, sink: 0, data: { card: c.el, y: "hide", frame: 0 },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.card),
    draw(box) {
      // cut along the card's top edge only (it rises from behind the card); its halo shows on the other three sides
      box.el.style.clipPath = `inset(-${HALO_PAD}px -${HALO_PAD}px 0 -${HALO_PAD}px)`;
      box.el.innerHTML = frameHtml(sp, box.data.frame, 0, sp.h, { filter: GHOST_HALO, style: `transform:translateY(${Y[box.data.y]}px)` });
    },
  });
  const to = async (y, ms, frame = d.data.frame) => {
    const a = Y[d.data.y];
    d.data.y = y;
    d.data.frame = frame;
    const anims = [...d.boxes.values()].map((b) => {
      setFrame(b.el.firstChild, sp, frame);
      return run.fx(b.el.firstChild, [{ transform: `translateY(${a}px)` }, { transform: `translateY(${Y[y]}px)` }], { duration: ms, easing: "ease-in-out", fill: "forwards" }).finished.catch(() => {});
    });
    await Promise.all(anims);
    return run.sleep(1);
  };
  const shy = braids(run).length > 0;
  // On the last day it rises with the arm up and waves goodbye: out and up
  // again, three times (it rose in the first frame, so the list starts at 1).
  const wave = ctx.dayIndex > 0 ? [1, 2, 3, 4, 5].flatMap((i) => [() => to("up", 1, WAVE[i % 2]), 300]) : [];
  const steps = [() => to("peek", 900), 1400, () => to("peek", 1, shy ? 2 : 0), 900, () => to("up", 600, ctx.dayIndex > 0 ? WAVE[0] : 0), ...wave, ctx.dayIndex > 0 ? 500 : 400, () => to("gone", 1500, 0)];
  const ok = await run.beats(...steps);
  if (!d.dead) DECOR.remove(d, false);
  return ok;
}

// ---- the story: one sequence per call
async function play(run, ctx) {
  const st = run.sfa || (run.sfa = { pass: 0 });
  const look = LOOKS.of(ctx);
  st.pass++;
  let side = st.pass % 2 ? 1 : -1;
  const plan = ctx.part === "lead" ? leadPlan(ctx) : null;
  if (!st.garlic && (plan ? plan.garlic : ctx.part === "day" || ctx.dayIndex === 0)) st.garlic = garlicOn(run, ctx);
  if (ctx.part === "lead") {
    // Preparations: the dish of earth for the wheat; on the evening of the
    // 29th she hangs garlic on the cards she walks on; a wolf is about
    // (howling on a card under a clear night sky, else trotting along the
    // bottom); then a first ghost tries the garlic.
    if (plan.dish === "fill" && !st.dish) await tend(run, FILL);
    else if (plan.dish) await standDish(run, SOIL);
    if (run.dead) return;
    if (await run.settle(1500)) side = await girlPass(run, ctx, look, side, st.garlic);
    if (!plan.wolf) return void (await run.sleep(1500));
    if (!(await run.sleep(rnd(800, 1800)))) return;
    if (moonlit(ctx)) await howl(run);
    else await trot(run, -side, plan.wolf);
    if (plan.ghost && (await run.sleep(600))) await drift(run, { dir: side, yv: rnd(25, 45), alpha: ctx.family === "fog" ? 0.5 : 0.85 });
  } else if (ctx.part === "day" && spooky(ctx)) {
    // The night of the wolves: two wolves run the card tops, ghosts drift
    // over (keeping clear of the garlic), and under a clear sky a wolf howls.
    // The dish stands by: earth before the morning, sown by the evening.
    await standDish(run, smallHours(ctx) ? SOIL : SOWN);
    if (run.dead) return;
    const g = run.sleep(2500).then((ok) => ok && ghosts(run, ctx));
    if (await run.settle(1500)) side = await wolfPass(run, ctx, look, side, false);
    if ((await run.sleep(rnd(300, 900))) && (await run.settle(1500))) side = await wolfPass(run, ctx, look, -side, true);
    await g;
    if (moonlit(ctx) && !run.dead) await howl(run);
  } else if (ctx.part === "day") {
    // Daytime of St Andrew's: she sows wheat in a dish (it will tell the
    // year's luck), then walks the cards; at dawn a sleepy ghost heads home.
    if ((!st.dish || st.dish.data.frame === SOIL) && !(await tend(run, SOW)) && run.dead) return;
    if (ctx.phase === "dawn" && !st.home) { st.home = true; drift(run, { dir: -side, yv: 30, alpha: 0.7, ms: 9000, ampl: 24 }); }
    if (await run.settle(1500)) await girlPass(run, ctx, look, side, null);
  } else {
    // Afterglow: the wheat has sprouted (taller on the second day); a last
    // ghost peeks over a card and leaves; she comes to look at the wheat.
    await standDish(run, ctx.dayIndex > 0 ? TALL : SPROUTS);
    if (run.dead) return;
    if (!st.peeked && (await run.settle(1500))) { st.peeked = true; if (!(await peek(run, ctx)) && run.dead) return; }
    if (await run.settle(1500)) await girlPass(run, ctx, look, side, null);
  }
}

defineSeason({
  id: "sf-andrei-ro",
  name: "Sfântul Andrei",
  since: "0.1.0",
  version: 2,
  cultures: ["romania"],
  date: DATE.fixed(11, 30),
  region: "nationwide",
  snowCaps: true, // wolf tracks in the snow
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "night" }, // the night of the wolves, tracks in the snow
    caps: true,
    actor: { name: "the wolf", select: '[data-sf-actor="wolf"]' },
    flyby: { name: "a ghost", select: '[data-sf-actor="ghost"]' },
    decor: { name: "garlic braids", id: "garlic", min: 1 },
  },
  internals: { ART, WOLF, HOWL, GIRL, GIRL_SNOW, GARLIC, GHOST, PEEK, WAVE, BREATH, PRINT_GAP, PAW, PRINT_NEAR, PRINT_MAX, addPrints, WHEAT, AND_PAL, spooky, moonlit, leadPlan, sprites, ghostPath, SHY_R, dishCard, shelterSpot, play },
});
} // end of the show's own code
}

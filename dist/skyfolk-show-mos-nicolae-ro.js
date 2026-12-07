// Skyfolk 0.2.9, show file "mos-nicolae-ro": built from src/seasons/mos-nicolae-ro.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.9";
export const id = "mos-nicolae-ro";
export const helpers = ["spots"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, SEASONS, actorNamed, breath, breather, cardPass, cardSpots, defineSeason, flyby, follow, fr, frameHtml, grid, lazyArt, out, puff, px, route, spotFrame, upperCards } = K;
{ // the show's own code
// mos-nicolae-ro: Moș Nicolae, 4–8 Dec (lead-up 4–5: a child polishes boots and sets them out, on the 5th from dusk they stand ready; the day 6: at night Moș Nicolae walks the cards and fills each boot he passes (one gets the twig), by day the child finds them full and he leaves far away; afterglow 7–8: the child eats an orange among the wrappers, then only the twig is left)
//
// The Romanian St Nicholas eve: on 5 December children polish their boots and
// set them by the door; in the night Moș Nicolae, an old man in a long
// burgundy coat, a fur căciulă and a walking staff, with a sack on his back,
// fills them with an orange, sweets and nuts; a child who was a little
// naughty also finds a thin twig (nuielușa), alongside the sweets. He is a
// folk gift-bringer, drawn deliberately unlike this card's Santa: long coat
// to the ankles, round fur hat, staff and sack, burgundy and fur-brown
// instead of red and white trim. Not a bishop: no mitre, crozier or cross.
//
// The boots are the heart: one card decoration ("boots", a pair per card)
// whose state per card goes plain → polished → full → full with the twig.
// Card-tied things go through cardPass and run.decorate; the far figure on
// the day is a viewport flyby. Weather: snow (snow on hats, cuffs and toes,
// footprints in the caps), rain (umbrellas; no staff then), night or fog (a
// lantern hangs from his staff; the child carries a warm glow), freezing
// (breath puffs), hot (he carries his coat over his arm), storm (hurry).

// ---- art
const MN_PAL = {
  ...PAL,
  m: "#7d2140", q: "#521629", f: "#5b4638", h: "#8d7461", i: "#dfe3ea", c: "#f28a1d", t: "#7a4b25", x: "#3a2b2a",
}; // m burgundy coat, q its dark hem, f / h fur hat, i beard shade, c orange, t staff wood, x boot leather
const pad = (rows, n) => rows.map((r) => r + ".".repeat(n));
// Lay a layer over rows: every non-"." character of the layer wins.
const over = (rows, layer) => rows.map((r, i) => (layer[i] ? [...r].map((ch, j) => (layer[i][j] && layer[i][j] !== "." ? layer[i][j] : ch)).join("") : r));
// Replace characters in some rows: { row: [[from, to], …] }.
const recolour = (rows, map) => rows.map((r, i) => (map[i] ? map[i].reduce((s, [a, b]) => s.split(a).join(b), r) : r));

// Moș Nicolae, 16 × 22 art before the staff column (18 × 22 with it). Rows
// 0–19: căciulă, face, long beard, the sack on his back (left), the coat
// with a woven sash; rows 20–21: the feet under the long hem.
const MN_BODY = [
  ".....hhhhh......", "....hfhhfhfh....", "....ffffffff....", "....fhffhffh....", "....nsssssss....", "....nssssskss...",
  "....nnnnnnnns...", "...lnnnnnnnnn...", "..llmnnnnnnnm...", ".lllmmnnnnnmmm..", ".lblmmmnnnmmmm..", ".lllmmmmnmmmmss.",
  ".lblaaaaaaaaa...", ".lllmmmmmmmmm...", "..lbmmmmmmmmm...", "...mmmmmmmmmm...", "...qmmmmmmmmm...", "...qmmmmmmmmmm..",
  "..qqmmmmmmmmmm..", "..qqqqqqqqqqqq..",
];
const MN_FEET = [
  ["...kk.....kk....", "..kkk.....kkk..."], [".....kk.kk......", "....kkk.kkk....."],
  ["..kk.......kk...", ".kkk.......kkk.."], ["......kkkk......", ".....kkkkkk....."],
  ["...kkk...kkk....", "................"], [".kk..........kk.", "kkk..........kkk"], // jump, slip
];
const MN_HEMS = ["..qqqqqqqqqqqq..", "...qqqqqqqqqqq..", "..qqqqqqqqqqqq..", "...qqqqqqqqqqq..", "..qqqqqqqqqqqq..", ".qqqqqqqqqqqqqq."];
// In the heat: shirt sleeves and trousers, the coat folded over his arm.
const MN_HOT = {
  8: "..llwnnnnnnnw...", 9: ".lllwwnnnnnwww..", 10: ".lblwwwnnnwwww..", 11: ".lllwwwwnwwwwss.", 12: ".lblaaaaaaammm..",
  13: ".lll.aaaaaqmmm..", 14: "..lb.aaaaaqmmq..", 15: ".....aaaaa.qmq..", 16: ".....aa.aa..q...", 17: ".....aa.aa......",
  18: ".....aa.aa......", 19: ".....aa.aa......",
};
const MN_HOT_FEET = [
  ["....kk..kk......", "....kkk.kkk....."], ["....kk.kk.......", "....kkkkkk......"], ["....kk..kk......", "....kkk.kkk....."],
  [".....kkkk.......", ".....kkkkk......"], ["....kkk.kkk.....", "................"], ["...kk....kk.....", "..kkk....kkk...."],
];
// Snow on the căciulă, the shoulders and the sack.
const MN_SNOW = { 0: [["h", "n"]], 1: [["f", "n"]], 7: [["l", "n"]], 8: [["m", "n"]] };
// The staff (col 14, gripped at row 11), optionally with a lantern on a short arm.
const STAFF = Array.from({ length: 22 }, (_, i) => (i === 1 ? "..............a..." : i >= 2 ? "..............t..." : ".................."));
const LANTERN = fr(STAFF, { 1: "..............aaa.", 2: "..............t.k.", 3: "..............tkkk", 4: "..............tkyk", 5: "..............tkyk", 6: "..............tkkk" });
// The six frames (walk 0–3, jump, slip) of one look: hold "staff" | "lantern" | "none" (umbrella), coat "coat" | "snow" | "hot".
function nicolae(hold, coat) {
  return MN_FEET.map((feet, f) => {
    let body = [...fr(MN_BODY, { 19: MN_HEMS[f] }), ...(coat === "hot" ? MN_HOT_FEET[f] : feet)];
    if (coat === "hot") body = fr(body, MN_HOT);
    if (coat === "snow") body = recolour(body, MN_SNOW);
    if (f === 5) body = fr(body, { 9: "slllmmnnnnnmmm.." }); // slip: the back arm flung out
    body = pad(body, 2);
    return hold === "none" ? body : over(hold === "lantern" ? LANTERN : STAFF, body);
  });
}
const HOLDS = ["staff", "lantern", "none"], COATS = ["coat", "snow", "hot"];
const mnKey = (hold, coat) => `mn_${hold}_${coat}`;
// Which of his looks for this sequence (pure: the unit tests check it).
function nicolaeLook(look, band) {
  const hold = look.acc === "umbrella" ? "none" : look.glow ? "lantern" : "staff";
  const coat = band === "hot" ? "hot" : look.acc === "snow" ? "snow" : "coat";
  return { key: mnKey(hold, coat), hold, coat };
}
// Where the umbrella goes on him (its shaft ends in his front hand) and the lantern's centre (px on the outlined grid).
const MN_UMBRELLA = [13, -8], MN_LAMP = [34, 11], MN_MOUTH = [8, 15];

// The child, 12 × 16: knitted green hat with a pom-pom, yellow scarf, blue coat.
const CH_TOP = [
  "....nn......", "...eeee.....", "..eeeeee....", "..wewewe....", "..asssss....", "..assskss...", "...sssrs....",
  "...yyyyyy...", "..yuuuuuu...", "..uuuuuuuss.", "..uuuuuuu...", "..uuuuuuu...", "...kkkkk....",
];
const CH_LEGS = [
  ["...kk.kk....", "..kk...kk...", ".aaa....aaa."], ["....kkk.....", "....kkk.....", "....aaaa...."],
  ["...kk.kk....", "...kk..kk...", "..aaa..aaa.."], ["....kkk.....", "....kk.k....", "....aaaaa..."],
  ["...kk.kk....", "..kk...kk...", "..aa....aa.."], [".kk.....kk..", "kk.......kk.", "aa.......aa."],
];
function child(snow) {
  return CH_LEGS.map((legs, f) => {
    let top = CH_TOP;
    if (f === 4) top = fr(top, { 8: "s.yuuuuuu.s.", 9: "..uuuuuuu..." }); // jump: arms up
    if (f === 5) top = fr(top, { 9: ".suuuuuuuus." }); // slip: arms out
    if (snow) top = fr(top, { 1: "...nnnn....." });
    return [...top, ...legs];
  });
}
const CH_UMBRELLA = [5, -12], CH_MOUTH = [6, 15];
// The child sitting on a card's edge eating an orange, 13 × 15 (rows 12–14
// hang over the front of the card): orange in the lap, a segment to the
// mouth, chewing (eyes shut, happy).
const SIT = [
  "....nn.......", "...eeee......", "..eeeeee.....", "..wewewe.....", "..asssss.....", "..assskss....", "...sssrs.....",
  "...yyyyyy....", "..yuuuuuu....", "..uuuuuuscc..", "..uuuuuuucc..", "..kkkkkkkkkk.", ".........kk..", ".........kk..", ".........aaa.",
];
const SITTING = [SIT, fr(SIT, { 6: "...sssrsc....", 7: "...yyyyyys...", 9: "..uuuuuuucc.." }), fr(SIT, { 5: "..assskks....", 6: "...sssrk....." })];

// A pair of boots, 13 × 13: rows 0–4 the filling (or nothing), rows 5–12 the
// boots (dark leather, light cuffs; a white glint when polished). Frames:
// plain, polished, full (an orange, wrapped sweets, nuts), full with the twig.
const BOOTS = [
  ".llll.llll...", ".xxxx.xxxx...", ".xxxx.xxxx...", ".xxxx.xxxx...", ".xxxx.xxxx...", ".xxxxxxxxxx..", ".xxxxxxxxxxxx", ".aaaaaaaaaaaa",
];
const EMPTY5 = Array(5).fill(".".repeat(13));
const FILL = ["........e....", ".......ccc...", "..v...ccccc..", ".yry..ccccc..", ".lvl.l.ccc..."];
const TWIG_IN = ["...b.b.......", "....b........", "...rbr.......", "....b........", "....b........"];
// Once polished the boots stay shiny: the glint is in every frame but the plain one.
const SHINY = fr(BOOTS, { 2: ".xnxx.xnxx...", 3: ".xnxx.xnxx..." });
const BOOT_FRAMES = [
  [...EMPTY5, ...BOOTS],
  [...EMPTY5, ...SHINY],
  [...FILL, ...SHINY],
  [...over(FILL, TWIG_IN), ...SHINY],
];
const BOOT_SNOW = BOOT_FRAMES.map((f) => fr(f, { 5: ".nnnn.nnnn...", 10: ".xxxxxxxxxxnn" }));
const PLAIN = 0, POLISHED = 1, FULL = 2, TWIG = 3;
// The twig left over, propped on a card corner, 7 × 14, with a little red bow.
const TWIG_ART = [
  ".....b.", ".b...b.", "..b.b..", "...bb..", "..rbr..", "...b...", "..b....", "..b....", "..b....", ".b.....", ".b.....", ".b.....", "b......", "b......",
];
// Sweet wrappers and orange peel, 16 × 4.
const LITTER = ["......r.........", ".cc..yry.....v..", "c..c.........vv.", "........ll..c.cc"];

const ART = {
  ...Object.fromEntries(HOLDS.flatMap((hold) => COATS.map((coat) => [mnKey(hold, coat), { frames: nicolae(hold, coat), pal: MN_PAL }]))),
  far: { frames: nicolae("staff", "coat").slice(0, 4), scale: 1, pal: MN_PAL },
  farLamp: { frames: nicolae("lantern", "coat").slice(0, 4), scale: 1, pal: MN_PAL },
  child: { frames: child(false), pal: MN_PAL }, childSnow: { frames: child(true), pal: MN_PAL },
  sitting: { frames: SITTING, pal: MN_PAL },
  boots: { frames: BOOT_FRAMES, pal: MN_PAL }, bootsSnow: { frames: BOOT_SNOW, pal: MN_PAL },
  twig: { frames: [TWIG_ART], pal: MN_PAL }, litter: { frames: [LITTER], pal: MN_PAL },
};
const sprites = lazyArt(ART);

// ---- the story, as a plan per beat (pure; the unit tests check it)
//   scene: polish | tiptoe (lead), fill | joy (day), orange | twig (after)
//   boots: how many pairs stand on cards; frame: their state at the start
function plan(ctx) {
  const late = ctx.phase === "dusk" || ctx.phase === "night";
  if (ctx.part === "lead") {
    const eve = ctx.daysToDay <= 1; // 5 Dec
    // By day the pairs start plain and the child polishes them; at dusk on the eve they stand ready, shiny.
    return eve && late ? { scene: "tiptoe", boots: 4, frame: POLISHED } : { scene: "polish", boots: eve ? 4 : 2, frame: PLAIN };
  }
  if (ctx.part === "after") {
    return ctx.daysFromDay <= 1 ? { scene: "orange", boots: 2, frame: POLISHED, litter: true } : { scene: "twig", boots: 0, frame: PLAIN, twig: true };
  }
  return ctx.phase === "night" || ctx.phase === "dawn" ? { scene: "fill", boots: 5, frame: POLISHED } : { scene: "joy", boots: 5, frame: FULL, far: true };
}



// The boots of this window: made once (on the first sequence), on the upper cards.
function bootsFor(run, p) {
  if (run.mnBoots && !run.mnBoots.dead) return run.mnBoots;
  const cards = upperCards(DECOR.forDecor(run.owner), 100, 0.8);
  if (cards.length < 2 || !p.boots) return null;
  const list = cards.slice(0, p.boots).map((c) => ({ el: c.el, frac: 0.18 + Math.random() * 0.64, frame: p.frame }));
  if (p.scene === "joy") list[Math.floor(Math.random() * list.length)].frame = TWIG;
  const S = sprites();
  return (run.mnBoots = cardSpots(run, "boots", list, { h: S.boots.h, sink: 3, sprite: (box) => (box.ctx && box.ctx.family === "snow" ? S.bootsSnow : S.boots) }));
}

// The spot an actor's feet are at (on that card's top, within reach), or null.
const spotAt = (d, pos, reach = 15) => (d && !d.dead ? d.data.spots.find((s) => s.top != null && Math.abs(pos.y - s.top) < 8 && Math.abs(pos.x - s.cx) < reach) : null);
// Where the child's walk may drop in to reach a pair. cardPass enters a card
// at its end on the entry side and walks its first leg at least 110 px (the
// route's shortest walk) towards the other end, so a pair whose middle is at
// most NEAR from that end is always reached. The pairs to aim for: those in
// frame f (any if none is). → { side, start } for the next pass: the entry
// side (the usual turn, or the other one when only that side has a pair in
// reach) and a test for cardPass's start that accepts the cards whose pair is
// in reach from that side, or, with none in reach, any card with a pair.
// Measured from the boots' own boxes (their card as last drawn), no layout read.
const NEAR = 110;
const reach = (s, card, side) => (side > 0 ? s.cx - card.l : card.r - s.cx);
function bootsStart(d, f, side) {
  const all = d && !d.dead ? d.data.spots.filter((s) => s.top != null && s.cx != null && d.boxes.get(s.el)) : [];
  const want = f != null && all.some((s) => s.frame === f) ? all.filter((s) => s.frame === f) : all;
  const near = (sd) => want.filter((s) => reach(s, d.boxes.get(s.el).card, sd) <= NEAR);
  if (!want.length) return { side, start: null };
  if (!near(side).length && near(-side).length) side = -side;
  const els = new Set((near(side).length ? near(side) : want).map((s) => s.el));
  return { side, start: (c) => els.has(c.el) };
}
// The shine of a pair just polished: gold and white sparkles (they read on a
// white card face and on the sky alike).
const shine = (run, d, s) => {
  puff(run, s.cx, s.top - 18, { parent: d.g, n: 5, spread: 22, colour: "#f2c443", ms: 560 });
  puff(run, s.cx, s.top - 18, { parent: d.g, n: 3, spread: 16, colour: "#fff3b0", ms: 560 });
};
const SWEETS = ["#f28a1d", "#f2c443", "#d63a33", "#5a8fd6", "#3f9a4a"];
const sweetsPuff = (run, d, x, y) => SWEETS.forEach((colour) => puff(run, x, y, { parent: d.g, n: 2, spread: 26, colour, ms: 520 }));

// A character pass on the cards with the season's looks; tick follows it.
function pass(run, ctx, who, o = {}) {
  const S = sprites(), look = { ...LOOKS.of(ctx), cold: ctx.band === "freezing" };
  run.mnSide = -(run.mnSide || -1);
  let sp, dress;
  if (who === "nicolae") {
    const nl = nicolaeLook(look, ctx.band);
    sp = S[nl.key];
    dress = (el) => {
      LOOKS.dress(run, el, look, { umbrella: MN_UMBRELLA });
      if (nl.hold === "lantern") run.glow(el.fl, 72, MN_LAMP[0], MN_LAMP[1]);
      else if (look.glow) run.glow(el.fl, 72, MN_UMBRELLA[0] + 17, 26); // under the umbrella at night
    };
  } else {
    sp = look.acc === "snow" ? S.childSnow : S.child;
    dress = (el) => LOOKS.dress(run, el, look, { umbrella: CH_UMBRELLA, glow: 64 });
  }
  const id = who === "nicolae" ? { name: "nicolae" } : { name: "child" };
  const p = cardPass(run, { sprite: sp, ...id, side: run.mnSide, look, dress, ...o.pass });
  const el = actorNamed(run, id.name);
  const puffs = look.cold ? breather(run, who === "nicolae" ? MN_MOUTH : CH_MOUTH, { every: 1300 }) : () => {};
  if (el) follow(run, el, (pos, e) => { puffs(pos); if (o.tick) o.tick(pos, e); });
  return p;
}
// A little hop for joy on the spot (the frame window jumps; cardPass keeps walking).
const hop = (run, el) => run.fx(el.fr, [{ transform: "translateY(0)" }, { transform: "translateY(-14px)", offset: 0.45 }, { transform: "translateY(0)" }], { duration: 460, easing: "ease-out" });

// The child peeks up from the bottom corner of the screen at the boots, looks
// round and ducks away (fixed to the screen).
async function peek(run, ctx) {
  const S = sprites(), sp = ctx.family === "snow" ? S.childSnow : S.child, el = run.actor(sp, "child-peek");
  el.dataset.sfFixed = "";
  const left = run.mnSide > 0 ? "6vw" : `calc(94vw - ${sp.w}px)`;
  if (run.mnSide < 0) el.fl.style.transform = "scaleX(-1)";
  const at = (dy) => ({ transform: `translate(${left},calc(100vh - ${dy}px))` });
  const ok = await run.beats(
    () => run.move(el, [at(0), at(sp.h * 0.6)], 700, "ease-out"), 1200,
    () => { el.fl.style.transform = el.fl.style.transform ? "" : "scaleX(-1)"; return true; }, 700,
    () => { el.fl.style.transform = el.fl.style.transform ? "" : "scaleX(-1)"; return true; }, 900,
    () => run.move(el, [at(sp.h * 0.6), at(0)], 500, "ease-in"),
  );
  el.remove();
  return ok;
}

// The far figure: Moș Nicolae small and slow along the top of the screen, leaving.
function farAway(run, ctx) {
  const S = sprites(), lamp = ctx.phase === "dusk" || ctx.family === "fog", d = run.mnSide > 0 ? 1 : -1;
  return flyby(run, {
    sprite: lamp ? S.farLamp : S.far, name: "nicolae-far", dir: d, ms: 15000, frames: 4, frameMs: 720,
    path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 9 + 0.6 * Math.sin(t * Math.PI * 14) }), slope: () => 0,
    glow: lamp ? { size: 40, x: 17, y: 5 } : null,
  });
}

// ---- one sequence
async function mosNicolae(run, ctx) {
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  const d = bootsFor(run, p);
  if (p.scene === "polish" || p.scene === "tiptoe") {
    if (p.scene === "tiptoe") {
      for (const box of d ? d.boxes.values() : []) run.fx(box.el.firstChild, [{ opacity: 1 }, { opacity: 0.75 }, { opacity: 1 }], { duration: 1800, iterations: 3, delay: box.i * 300 });
      if (!(await peek(run, ctx)) || !(await run.settle(1500))) return;
    }
    // By day the child walks past, giving each pair a last shine; at dusk on the eve it tiptoes.
    // It drops in at the end of a card nearer a pair still to shine (any pair
    // at dusk): a pass reaches one whenever such a pair stands within NEAR of a
    // card's end; with none, it drops in on a card with such a pair.
    const done = new Set(), aim = bootsStart(d, p.scene === "polish" ? PLAIN : null, -(run.mnSide || -1)), start = aim.start;
    run.mnSide = -aim.side; // pass() turns it round to aim.side
    await pass(run, ctx, "child", {
      pass: { ...(p.scene === "tiptoe" ? { speed: 34, cycle: 820, footprints: true } : {}), ...(start ? { start } : {}) },
      tick: (pos) => { const s = spotAt(d, pos); if (s && !done.has(s)) { done.add(s); if (p.scene === "polish") spotFrame(d, s, POLISHED); shine(run, d, s); } },
    });
    await run.sleep(1500);
  } else if (p.scene === "fill") {
    // In the night: he fills every pair he passes; one per sequence also gets the twig.
    let twig = !run.mnTwig;
    await pass(run, ctx, "nicolae", {
      pass: { speed: 46, cycle: 640 },
      tick: (pos) => {
        const s = spotAt(d, pos, 17);
        if (!s || s.frame >= FULL) return;
        const g = spotFrame(d, s, twig ? TWIG : FULL);
        if (twig) run.mnTwig = true;
        twig = false;
        if (g) run.fx(g, [{ transform: "scale(1,1)" }, { transform: "scale(1.15,.85)", offset: 0.3 }, { transform: "translateY(-4px) scale(.95,1.08)", offset: 0.6 }, { transform: "scale(1,1)" }], { duration: 480, easing: "ease-out" });
        sweetsPuff(run, d, s.cx, s.top - 22);
      },
    });
    await run.sleep(2000);
  } else if (p.scene === "joy") {
    // By day: the child finds the boots full and jumps for joy; far away he leaves.
    const found = new Set();
    await pass(run, ctx, "child", {
      tick: (pos, el) => { const s = spotAt(d, pos); if (s && !found.has(s)) { found.add(s); hop(run, el); sweetsPuff(run, d, s.cx, s.top - 22); } },
    });
    if (await run.sleep(800)) await farAway(run, ctx);
  } else if (p.scene === "orange") {
    // The day after: the boots still shiny, wrappers and peel; the child sits on a card eating an orange.
    if (!run.mnSit) {
      const cards = upperCards(DECOR.forDecor(run.owner), 120, 0.8).filter((c) => !(d && d.data.spots.some((s) => s.el === c.el)));
      const c = cards[0];
      if (c) {
        const S = sprites();
        run.mnSit = cardSpots(run, "child-orange", [{ el: c.el, frac: 0.3, frame: 0 }], {
          h: S.sitting.h, sink: 8, sprite: () => S.sitting,
          drawn: (box) => {
            const img = box.el.querySelector("img"), w = S.sitting.w, k = (n) => ({ transform: `translateX(${-n * w}px)`, easing: "steps(1,end)" });
            run.fx(img, [0, 0, 1, 2, 2, 1, 2, 0, 0].map((n, i, a) => ({ ...k(n), offset: i / (a.length - 1) })), { duration: 6400, iterations: Infinity });
          },
        });
        cardSpots(run, "wrappers", [{ el: c.el, frac: 0.62, frame: 0 }], { h: S.litter.h, sink: 1, sprite: () => S.litter });
      }
    }
    const sit = run.mnSit;
    for (let i = 0; i < 4; i++) {
      if (!(await run.sleep(3000 + Math.random() * 1500))) return;
      const box = sit && !sit.dead && [...sit.boxes.values()][0];
      if (box) puff(run, box.data.spots[0].cx + 8, box.y + 14, { parent: sit.g, n: 3, spread: 14, colour: "#f28a1d", ms: 600 });
    }
  } else {
    // The last day: only the twig is left on a card corner; the child strolls past, the twig sways.
    if (!run.mnTwigLeft) {
      const c = upperCards(DECOR.forDecor(run.owner), 90, 0.8)[1], S = sprites();
      if (c) run.mnTwigLeft = run.decorate({
        id: "twig", zone: "top-right", w: S.twig.w, h: S.twig.h, inset: 8, sink: 2, data: { el: c.el },
        pick: (cards, dd) => cards.filter((k) => k.el === dd.data.el),
        draw: (box) => { box.el.style.transformOrigin = "30% 100%"; box.el.innerHTML = frameHtml(S.twig); },
        grow: (box) => run.fx(box.el, [{ transform: "rotate(-30deg)", opacity: 0 }, { transform: "rotate(0)", opacity: 1 }], { duration: 700, easing: "ease-out" }),
      });
    }
    const tw = run.mnTwigLeft;
    let swayed = 0;
    await pass(run, ctx, "child", {
      pass: { speed: 55 },
      tick: (pos) => {
        const box = tw && !tw.dead && [...tw.boxes.values()][0];
        if (!box || performance.now() < swayed || Math.abs(pos.y - box.card.top) > 8 || Math.abs(pos.x - (box.x + box.w / 2)) > 24) return;
        swayed = performance.now() + 2000;
        run.fx(box.el, [0, 9, -6, 3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1100, easing: "ease-in-out" });
      },
    });
    await run.sleep(1500);
  }
}

defineSeason({
  id: "mos-nicolae-ro",
  name: "Moș Nicolae",
  since: "0.1.0",
  aka: ["Sfântul Nicolae"], // other names in its own language, for the editor's search (dev/SEASONS.md, "aka")
  cultures: ["romania"],
  date: DATE.fixed(12, 6),
  region: "nationwide",
  parts: { lead: { days: 2 }, after: { days: 2 } },
  snowCaps: true,
  play: mosNicolae,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "night" },
    caps: true,
    actor: { name: "Moș Nicolae", select: '[data-sf-actor="nicolae"]' },
    decor: { name: "the boots", id: "boots", min: 2 },
  },
  internals: { ART, MN_PAL, MN_BODY, BOOT_FRAMES, BOOT_SNOW, TWIG_ART, SITTING, nicolae, child, nicolaeLook, plan, PLAIN, POLISHED, FULL, TWIG, sprites },
});
} // end of the show's own code
}

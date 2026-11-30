// Skyfolk 0.1.2-beta.1, show file "sanziene": built from src/seasons/sanziene.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due (docs/DECISIONS.md, "Show files").
export const version = "0.1.2-beta.1";
export const id = "sanziene";
export default function (K) {
"use strict";
const { DATE, DECOR, LOOKS, PAL, SHOW, cardPass, defineSeason, flyby, fr, hopOut, lazyArt, puff, route, rule, sharedArt } = K;
{ // the show's own code
// sanziene: Sânziene (Drăgaica), 22–26 Jun (lead-up 22–23: yellow sânziene flowers spring up on the cards, a girl in an ia gathers them, on the 23rd she sits on a card weaving a wreath; 24 Jun: by day she tosses flower wreaths onto the card "roofs" (most stay, now and then one slides off and she tries again), at dusk and night the Sânziene fairies dance in a ring from card to card among fireflies, the flowers glow and on a clear night the heavens open with shooting stars; afterglow 25–26: the wreaths that stayed dry on the roofs, fewer fireflies, a bundle of healing herbs drying on a card corner)
//
// The Romanian folk midsummer. The Sânziene are gentle fairies who dance at
// night around 24 June and bless the crops; sânziene are also the yellow
// wildflowers (lady's bedstraw) that bloom then. Girls weave wreaths of them
// and throw them onto the roof of the house: a wreath that stays is a good
// sign. It is also the day of the Romanian blouse (ia) and a night of
// fireflies and healing herbs; it is said the heavens open that night. The
// church feast on the same day is not depicted: this is the folk midsummer.
//
// The cards are roofs. Everything on them goes through DECOR (flowers,
// wreaths, the girl standing or sitting, the herbs, lights peeking in a
// storm), cardPass (the girl walking) or a small local troupe (the fairies:
// several actors at once, card-tied, hop-out on scroll). Fireflies and
// shooting stars are fixed to the screen.
//
// Weather: clear night → more fireflies and shooting stars; rain → the girl
// shelters the wreath (umbrella, shawl), the fireflies hide under the cards'
// bottom edges and glow there; wind (condition windy) → wreaths roll along
// the roof and slide off more often, the flowers sway; fog → the fairies'
// glow spreads into wide halos; heat → she fans herself and the flowers
// droop in the afternoon (they revive at dusk); storm → no dance, only a few
// lights peek from behind the cards. Night → the girl carries a soft glow.

// ---- art
const SZ_PAL = { ...PAL, y: "#f5c833", j: "#ffe680", q: "#e3c97a", m: "#8a9a4a", x: "#b39466" };
// y / j: the sânziene yellows; q: straw; m: olive (drying leaves); x: dry brown
const FAIRY_PAL = { ...SZ_PAL, p: "#fbfaf4", i: "#cfd6f2", c: "#f3d27a", t: "#fbe0cc", o: "#6d6496" };
// p: the white dress; i: its lavender shade; c: golden hair; t: pale skin; o: a soft violet outline

// The girl, 14 × 22: dark braid, an ia (white blouse, red-black altiță on the
// shoulders, red-black bands on chest and sleeves), a red brâu, a dark red
// fota with black stripes, the white hem of the ia, opinci. Faces right.
const GIRL_TOP = [
  "....aaaaaa....", "...aaaaaaaa...", "..aaaaassss...", "..aaaasssks...", "..aaaassssss..", "..aaaasssrs...", "..aa...sss....",
  "..a.nnnrnnnn..", "..arkrnnnrkr..", "..annnnnnnnn..", "...rnnnknnnr..", "...nnnrkrnnn..", "...s.rrrrr.s..",
  ".....dkdkd....", ".....dkdkd....", "....ddkdkdd...", "....ddkdkdd...", "....rrrrrrr...", "....nnnnnnn...",
];
// The flower crown she wears from the day on (and a red ribbon at the back).
const CROWN = { 0: "...yeyjyey....", 2: ".raaaaassss..." };
const GIRL_LEGS = [
  [".....s..s.....", "....s....s....", "...kk....kk..."], [".....s.s......", ".....s.s......", ".....kkkk....."],
  ["......s..s....", "......s..s....", ".....kk...kk.."], ["......ss......", "......ss......", "......kkk....."],
  ["....s....s....", "...s......s...", "..kk......kk.."], [".....s...s....", "....s.....s...", "..kk.......kk."],
];
const ARMS_UP = { 6: ".saa...sss..s.", 7: ".nanrnnrnnnrn.", 8: "..akrnnnnnrk..", 9: "..a.nnnnnnn...", 10: "....nnnknnn...", 11: "....nnrkrnn...", 12: ".....rrrrr...." };
const ARMS_OUT = { 9: "srnnnnnnnnnnrs", 10: "....nnnknnn...", 11: "....nnrkrnn...", 12: ".....rrrrr...." };
// Walk 0–3, jump (arms up), slip (arms out): what cardPass expects.
function girl(crown) {
  const top = crown ? fr(GIRL_TOP, CROWN) : GIRL_TOP;
  return GIRL_LEGS.map((legs, f) => [...(f === 4 ? fr(top, ARMS_UP) : f === 5 ? fr(top, ARMS_OUT) : top), ...legs]);
}
// Standing on a roof, tossing (always with the crown): stand, arms up
// (release / cheer), hands clasped (oh! / holding the wreath close in the
// rain), fanning herself (two frames).
const STAND_LEGS = [".....s..s.....", ".....s..s.....", "....kk..kk...."];
const STAND = 0, UP = 1, CLASP = 2, FAN_A = 3, FAN_B = 4;
const FAN_ARM = { 6: "..aa...sss.s..", 10: "...rnnnknnn...", 11: "...nnnrkrnn...", 12: "...s.rrrrr...." };
function stander() {
  const top = fr(GIRL_TOP, CROWN);
  return [
    top, fr(top, ARMS_UP),
    fr(top, { 10: "...nnnsssnnn..", 11: "...nnnnrnnnn..", 12: ".....rrrrr...." }),
    fr(top, { ...FAN_ARM, 3: "..aaaasssks.rl", 4: "..aaaassssssrl", 5: "..aaaasssrs.rl" }),
    fr(top, { ...FAN_ARM, 3: "..aaaasssksrl.", 4: "..aaaassssssr.", 5: "..aaaasssrs.lr" }),
  ].map((f) => [...fr(f, { 0: "...yeyjyey...." }), ...STAND_LEGS]);
}
// Where the wreath she holds goes (px, top-left of the wreath sprite, on her unmirrored box).
const HOLD_AT = { [STAND]: [17, 18], [CLASP]: [3, 15], [FAN_A]: [-8, 20], [FAN_B]: [-8, 20] };
const STAND_UMBRELLA = [-3, -14]; // the shared umbrella's top-left: its shaft ends in her clasped hands
// Sitting on a roof's edge, 16 × 16 (rows 13–15 hang over the front):
// weaving (two frames), holding the finished wreath up, under a shawl in
// the rain (the wreath tucked in), fanning (two frames).
const SIT = [
  ".....aaaaaa.....", "....aaaaaaaa....", "...aaaaassss....", "...aaaasssks....", "...aaaassssss...", "...aaaasssrs....", "...aa...sss.....",
  "...a.nnnrnnnn...", "...arkrnnnrkr...", "...annnnnnnnnn..", "....rnnnknnnrs..", ".....rrrrrr.yey.", "....ddddddddjey.",
  "..........dd....", "..........ss....", ".........kkk....",
];
const WEAVE_A = 0, WEAVE_B = 1, SHOW = 2, SHAWL = 3, SFAN_A = 4, SFAN_B = 5;
const SFAN = { 4: "...aaaassssss.s.", 5: "...aaaasssrs..s.", 6: "...aa...sss...s.", 7: "...a.nnnrnnnnn..", 9: "...annnnnnnnn...", 10: "....rnnnknnnr..." };
const SITTING = [
  SIT,
  fr(SIT, { 9: "...annnnnnnnns.y", 10: "....rnnnknnnr...", 11: ".....rrrrrr.eyj.", 12: "....ddddddddyje." }),
  fr(SIT, {
    0: ".....aaaaaa.yjy.", 1: "....aaaaaaaay.e.", 2: "...aaaaasssseyj.", 3: "...aaaasssks.s..", 4: "...aaaassssss.s.", 5: "...aaaasssrs..s.",
    6: "...aa...sss..s..", 7: "...a.nnnrnnnns..", 8: "...arkrnnnrkr...", 9: "...annnnnnnnn...", 10: "....rnnnknnn....", 11: ".....rrrrrr.....", 12: "....dddddddd....",
  }),
  fr(SIT, {
    0: ".....dddddd.....", 1: "....dkdddddd....", 2: "...dddddssss....", 3: "...ddddsssks....", 4: "...ddddssssss...", 5: "...ddddsssrs....", 6: "...dddd.sss.....",
    7: "...dddddddddd...", 8: "...ddrdddrdddd..", 9: "...dddddddddddd.", 10: "....ddkdkdkddsd.", 11: ".....rrrrrrrddd.", 12: "....dddddddddkd.",
  }),
  fr(SIT, { ...SFAN, 2: "...aaaaassss.rl.", 3: "...aaaasssks.lr." }),
  fr(SIT, { ...SFAN, 2: "...aaaaassss..rl", 3: "...aaaasssks.rl." }),
];
// A Sânziană, 12 × 17: a white flowing dress, golden hair down her back, a
// crown of white flowers, bare feet barely touching. Four dance frames
// (arms out / up, the hem swirling).
const FAIRY = [
  "....nynyn...", "...cccccc...", "..cccctttt..", "..ccccttkt..", "..cccctttt..", "..ccc.ttt...", ".ccc..tt....", ".cc.ppppp...",
  ".ctpppppppt.", "...ppippp...", "...pppipp...", "..ppipppip..", "..pppippppp.", ".pppipppippp", "pppppipppipp", ".ipp.ipp.ip.", "....t..t....",
];
const F_UP = { 6: "tccc..tt..t.", 7: "pcc.ppppp.p.", 8: ".c.ppppppp.." };
const F_SWIRL = { 13: "pppipppipppp", 14: "ppppipppippp", 15: "..ipp.ipp.ip" };
const FAIRIES = [FAIRY, fr(FAIRY, F_UP), fr(FAIRY, F_SWIRL), fr(fr(FAIRY, F_UP), F_SWIRL)];
// A wreath of sânziene, 11 × 6, with a red ribbon; fresh, drying, dry.
const WREATH = ["...yjyey...", ".ey.....ye.", "y.........j", "j.........y", ".ye.....ej.", "...eyryj..."];
const FRESH = 0, DRYING = 1, DRY = 2, WREATH_W = (WREATH[0].length + 2) * 2; // px, painted
const recolour = (rows, map) => rows.map((r) => [...r].map((ch) => map[ch] || ch).join(""));
const WREATHS = [WREATH, recolour(WREATH, { y: "q", e: "m" }), recolour(WREATH, { y: "x", j: "q", e: "x", r: "l" })];
// A tuft of sânziene (lady's bedstraw), 7 × 9: sprouting, in bloom, drooping in the heat.
const SPROUT = 0, BLOOM = 1, DROOP = 2;
const TUFTS = [
  [".......", ".......", ".......", ".......", ".......", "...y...", ".e.e.e.", "..eee..", "...e..."],
  ["..jyj..", ".yjyjy.", "jy.e.yj", ".y.e.y.", "..eee..", "...e...", ".e.e.e.", "..eee..", "...e..."],
  [".......", ".......", ".....j.", "...eyjy", "..e.jyj", "..e..y.", ".e.e...", "..eee..", "...e..."],
];
const POSY = [".yjy.", "yjyjy", ".yey.", "..e..", "..e.."];
const FAN = ["rlr", "lrl", ".a."];
// Healing herbs drying upside down from a little peg on the roof's corner, 9 × 16.
const HERBS = [
  ".b.......", ".bbbbbbb.", ".b....r..", ".b....r..", ".b...rrr.", ".b...eme.", ".b..ememe", ".b..meme.",
  ".b.emmeem", ".b.mememe", ".b.yemuey", ".b.uyjyuy", ".b..yuyj.", ".b...y...", ".b.......", "bbb......",
];
// A shooting star (no outline), 14 × 3.
const STAR = ["..........jn..", "..jjjjjnnnnnnn", "..........jn.."];

const ART = {
  girl: { frames: girl(false), pal: SZ_PAL }, girlCrown: { frames: girl(true), pal: SZ_PAL },
  stand: { frames: stander(), pal: SZ_PAL }, sitting: { frames: SITTING, pal: SZ_PAL },
  fairy: { frames: FAIRIES, pal: FAIRY_PAL },
  wreath: { frames: WREATHS, pal: SZ_PAL }, tuft: { frames: TUFTS, pal: SZ_PAL },
  posy: { frames: [POSY], pal: SZ_PAL }, fan: { frames: [FAN], pal: SZ_PAL }, herbs: { frames: [HERBS], pal: SZ_PAL },
  star: { frames: [STAR], ring: false, pal: SZ_PAL },
};
const sprites = lazyArt(ART);
const GIRL_UMBRELLA = [7, -10], POSY_AT = [20, 16], FAN_AT = [24, 2];

// ---- the story, as a plan per beat (pure; the unit tests check it)
const windy = (ctx) => ctx.condition === "windy" || ctx.condition === "windy-variant";
const dark = (ctx) => ctx.phase === "dusk" || ctx.phase === "night";
// Fireflies over the screen for this beat (0: none; in rain they shelter under the cards instead).
function fireflies(ctx) {
  const f = ctx.family;
  if (!dark(ctx) || f === "rain" || f === "storm" || f === "snow") return 0;
  let n;
  if (ctx.part === "day") n = { clear: 14, partly: 10, cloudy: 8, fog: 6 }[f] || 8;
  else if (ctx.part === "lead") n = ctx.daysToDay <= 1 ? 3 : 0; // the eve: the first few
  else n = ctx.daysFromDay <= 1 ? 5 : 3; // fewer each night after
  return ctx.phase === "dusk" ? Math.ceil(n / 2) : n;
}
// scene: gather | weave (lead), toss | dance | hide (day), omen | herbs (after)
function plan(ctx) {
  const wet = ctx.family === "rain" || ctx.family === "storm", hot = ctx.band === "hot";
  const base = { ff: fireflies(ctx), shelter: dark(ctx) && ctx.family === "rain", fan: hot && !wet, cover: wet, windy: windy(ctx) };
  if (ctx.part === "lead") {
    return ctx.daysToDay >= 2
      ? { ...base, scene: "gather", flowers: { cards: 3, per: 3, young: true } }
      : { ...base, scene: "weave", flowers: { cards: 5, per: 5, young: false } };
  }
  if (ctx.part === "after") {
    return ctx.daysFromDay <= 1
      ? { ...base, scene: "omen", flowers: { cards: 3, per: 3, young: false }, wreaths: 3, wreathFrame: DRYING }
      : { ...base, scene: "herbs", flowers: { cards: 2, per: 2, young: false }, wreaths: 2, wreathFrame: DRY, herbs: true };
  }
  const flowers = { cards: 5, per: 5, young: false };
  if (!dark(ctx)) return { ...base, scene: "toss", flowers, wreaths: ctx.phase === "afternoon" ? 2 : 0, wreathFrame: FRESH };
  if (ctx.family === "storm") return { ...base, scene: "hide", flowers, wreaths: 4, wreathFrame: FRESH };
  return {
    ...base, scene: "dance", flowers, wreaths: 4, wreathFrame: FRESH, fairies: ctx.family === "rain" ? 2 : 3,
    halo: ctx.family === "fog", stars: ctx.family === "clear" && ctx.phase === "night" ? 2 : 0,
  };
}
// The flowers' frame for this context: drooping on a hot afternoon, else blooming (or sprouting).
const tuftFrame = (ctx, young) => (young ? SPROUT : ctx && ctx.band === "hot" && ctx.phase === "afternoon" ? DROOP : BLOOM);
// The flowers glow faintly on the night of the day itself.
const tuftsGlow = (ctx) => !!ctx && ctx.part === "day" && dark(ctx);
// Chance that a tossed wreath slides off the roof (the first of a window and a retry always stay).
const slideChance = (p) => (p.windy ? 0.5 : 0.22);
// How the walking girl looks: the crown from the day on, an umbrella in the
// wet, a fan in the heat when dry, a soft glow at night or in fog.
function girlLook(look, ctx) {
  return { key: ctx.part === "lead" ? "girl" : "girlCrown", umbrella: look.acc === "umbrella", fan: ctx.band === "hot" && look.acc !== "umbrella", glow: look.glow };
}
// A dancer's place in the ring at angle th (seen from the side: the ones
// behind sit a little higher, smaller and dimmer), light hops, facing the
// way she moves (the ring turns with growing th).
function ringAt(i, n, cx, y, R, th) {
  const a = th + (2 * Math.PI * i) / n, s = Math.sin(a);
  return { x: cx + R * Math.cos(a), y: y - 3 - 4 * (1 - s) / 2 - 5 * Math.abs(Math.sin(2 * a)), scale: 0.84 + 0.16 * (s + 1) / 2, opacity: 0.78 + 0.22 * (s + 1) / 2, d: -s >= 0 ? 1 : -1 };
}

// ---- small helpers (local; see "Promote" in the report)
function upperCards(cards, minW = 90) {
  return cards.filter((c) => c.width >= minW && c.top < innerHeight * 0.85).sort((a, b) => a.top - b.top || a.left - b.left);
}
const ownCard = (run) => (run.owner && run.owner.shadowRoot && run.owner.shadowRoot.querySelector("ha-card")) || null;
// Roofs for a scene: the upper cards, not the weather card itself nor a card
// right under it (its text stays readable: a scene stands up to `tall` px
// over a card). Falls back to every upper card but its own.
function roofs(run, minW = 90, tall = 56) {
  const own = ownCard(run), o = own && own.getBoundingClientRect ? own.getBoundingClientRect() : null;
  const all = upperCards(DECOR.forPass(run.owner), minW).filter((c) => c.el !== own);
  const ok = all.filter((c) => !(o && c.top >= o.top && c.top - o.bottom < tall && c.l < o.right && c.r > o.left));
  return ok.length >= 2 ? ok : all;
}
const shuffle = (a) => a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const side = (run) => (run.szSide = -(run.szSide || -1));
// Where an actor stands now (feet), from its running transform (no layout).
function actorAt(el) {
  const t = getComputedStyle(el).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : { m41: -999, m42: -999 };
  const w = parseFloat(el.style.width), h = parseFloat(el.style.height);
  return { x: m.m41 + w / 2, y: m.m42 + h - 2, top: m.m42 };
}
async function follow(run, el, tick) {
  while (el.isConnected && !run.dead && !run.halted) {
    tick(actorAt(el), el);
    if (!(await run.sleep(100))) return;
  }
}
const sparkle = (run, x, y, parent) => { for (const colour of ["#ffe680", "#f5c833", "#ffffff"]) puff(run, x, y, { parent, n: 3, spread: 22, colour, ms: 560 }); };
const hop = (run, el, px = 12) => run.fx(el, [{ transform: "translateY(0)" }, { transform: `translateY(-${px}px)`, offset: 0.45 }, { transform: "translateY(0)" }], { duration: 440, easing: "ease-out" });
// Nested images in decoration boxes get none of DECOR's ".db>img" rule: crisp pixels and no max-width here.
const PIX = "position:absolute;left:0;top:0;display:block;max-width:none;image-rendering:crisp-edges;image-rendering:pixelated;";
// A frame of a sprite strip as HTML (a window onto the strip).
const frameHtml = (sp, frame, x, y, extra = "") => `<div style="position:absolute;left:${Math.round(x)}px;top:${Math.round(y)}px;width:${sp.w}px;height:${sp.h}px;overflow:hidden;transform-origin:50% 100%;${extra}"><img alt="" src="${sp.url}" width="${sp.w * sp.n}" height="${sp.h}" style="${PIX}transform:translateX(${-frame * sp.w}px)"></div>`;
// A soft glow (pale gold for the flowers, moonlight white for the fairies).
const GLOWS = { gold: "radial-gradient(circle,rgba(255,236,130,.8) 0%,rgba(255,220,90,.32) 42%,rgba(255,220,90,0) 70%)",
  moon: "radial-gradient(circle,rgba(255,255,245,.7) 0%,rgba(215,225,255,.28) 42%,rgba(210,220,255,0) 70%)",
  halo: "radial-gradient(circle,rgba(255,255,245,.42) 0%,rgba(225,232,255,.2) 50%,rgba(220,228,255,0) 72%)" };
const glowHtml = (size, x, y, kind) => `<div class="glow" style="width:${size}px;height:${size}px;left:${Math.round(x - size / 2)}px;top:${Math.round(y - size / 2)}px;background:${GLOWS[kind]}"></div>`;
// A deterministic number 0…1 for a card (stable across redraws).
const cardRnd = (c, k = 1) => { const v = Math.sin(Math.round(c.left) * 12.9898 + Math.round(c.width) * 78.233 + k * 37.719) * 43758.5453; return v - Math.floor(v); };

// ---- decorations
// The sânziene along the card tops: per card a few tufts at fractions along
// the top. Picked ones are gone until the next sequence (they bloom again).
function flowersFor(run, p) {
  if (run.szFlowers && !run.szFlowers.dead) return run.szFlowers;
  // on the gathering day along the top-most roofs (where her walk goes), else spread over the upper ones
  const cards = p.scene === "gather" ? roofs(run, 90, 0).slice(0, p.flowers.cards) : shuffle(roofs(run, 90, 30).slice(0, 10)).slice(0, p.flowers.cards);
  if (cards.length < 2) return null;
  const spots = [];
  cards.forEach((c, ci) => { for (let k = 0; k < p.flowers.per; k++) spots.push({ el: c.el, frac: (k + 0.5 + (Math.random() - 0.5) * 0.5) / p.flowers.per, young: p.flowers.young && (k + ci) % 2 === 0 }); });
  const S = sprites(), sp = S.tuft;
  return (run.szFlowers = run.decorate({
    id: "sanziene", zone: "top", h: sp.h + 10, inset: 6, sink: 3, data: { spots },
    pick: (cs, d) => cs.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      const ctx = box.ctx, glow = tuftsGlow(ctx), sway = ctx && windy(ctx);
      let html = "";
      box.data.spots.forEach((s, i) => {
        if (s.el !== box.card.el) return;
        const left = Math.round(s.frac * Math.max(0, box.w - sp.w));
        s.cx = box.x + left + sp.w / 2;
        s.top = box.card.top;
        if (s.picked) return;
        if (glow && !s.young) html += glowHtml(30, left + sp.w / 2, box.h - sp.h + 8, "gold");
        html += frameHtml(sp, tuftFrame(ctx, s.young), left, box.h - sp.h, "").replace("<div ", `<div data-k="${i}" `);
      });
      box.el.innerHTML = html;
      if (sway) box.el.querySelectorAll("[data-k]").forEach((el, i) => run.fx(el, [{ transform: "rotate(-7deg)" }, { transform: "rotate(5deg)" }], { duration: 900 + (i % 3) * 140, direction: "alternate", iterations: Infinity, easing: "ease-in-out" }));
    },
    grow: (box) => box.el.querySelectorAll("[data-k]").forEach((el, i) => run.fx(el, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 700, delay: box.i * 120 + i * 90, easing: "ease-out", fill: "backwards" })),
  }));
}
// The picked flowers bloom again (a new sequence of the lead-up).
function regrow(run, d) {
  const back = d.data.spots.filter((s) => s.picked);
  if (!back.length) return;
  back.forEach((s) => { s.picked = false; });
  DECOR.redraw(d);
  for (const box of d.boxes.values()) box.el.querySelectorAll("[data-k]").forEach((el) => {
    if (back.includes(d.data.spots[+el.dataset.k])) run.fx(el, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 800, easing: "ease-out", fill: "backwards" });
  });
}

// The wreaths on the roofs: spots { el (card), frac, frame }.
function wreathsFor(run) {
  if (run.szWreaths && !run.szWreaths.dead) return run.szWreaths;
  const sp = sprites().wreath;
  return (run.szWreaths = run.decorate({
    id: "wreaths", zone: "top", h: sp.h, inset: 4, sink: 3, data: { spots: [] },
    pick: (cs, d) => cs.filter((c) => d.data.spots.some((s) => s.el === c.el)),
    draw(box) {
      let html = "";
      box.data.spots.forEach((s, i) => {
        if (s.el !== box.card.el) return;
        const left = Math.min(box.w - sp.w, Math.max(0, s.frac * box.w - sp.w / 2));
        s.cx = box.x + left + sp.w / 2;
        s.top = box.card.top;
        html += frameHtml(sp, s.frame, left, 0).replace("<div ", `<div data-k="${i}" `);
      });
      box.el.innerHTML = html;
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" }),
  }));
}
// Wreaths already on the roofs when the window starts (from earlier in the day, or drying after).
function placeWreaths(run, p) {
  const W = wreathsFor(run);
  if (W.data.spots.length || !p.wreaths) return W;
  // the day after, on the top-most roofs (where her walk goes, so she finds them); else anywhere up there
  const cards = p.scene === "omen" ? roofs(run, 80, 0).slice(0, p.wreaths) : shuffle(roofs(run, 80, 24).slice(0, 8)).slice(0, p.wreaths);
  W.data.spots.push(...cards.map((c) => ({ el: c.el, frac: 0.2 + Math.random() * 0.6, frame: p.wreathFrame })));
  DECOR.redraw(W);
  return W;
}
const wreathAt = (W, i) => { for (const box of W.boxes.values()) { const el = box.el.querySelector(`[data-k="${i}"]`); if (el) return el; } return null; };

// ---- fireflies: fixed to the screen, for the whole window (each one drifts and blinks)
const FIREFLY = { name: "firefly" }; // data-sf-actor (the self-test looks for it)
function fireflyEl(run, i) {
  const el = document.createElement("div");
  el.className = "a";
  el.dataset.sfActor = FIREFLY.name;
  el.dataset.sfFixed = "";
  el.style.cssText = "width:5px;height:5px";
  el.innerHTML = '<div style="position:absolute;inset:0;border-radius:50%;background:#f1ff9a;box-shadow:0 0 6px 3px rgba(215,255,110,.65)"></div>';
  run.stage.appendChild(el);
  const pts = Array.from({ length: 5 }, () => ({ u: 4 + Math.random() * 92, v: 28 + Math.random() * 66 }));
  run.fx(el, pts.map((q) => ({ transform: `translate(${q.u.toFixed(1)}vw,${q.v.toFixed(1)}vh)` })), { duration: 11000 + Math.random() * 7000, iterations: Infinity, direction: "alternate", easing: "ease-in-out", delay: -i * 900 });
  run.fx(el.firstChild, [{ opacity: 0.1 }, { opacity: 1, offset: 0.25 }, { opacity: 0.35, offset: 0.55 }, { opacity: 0.95, offset: 0.75 }, { opacity: 0.1 }], { duration: 1800 + Math.random() * 1800, iterations: Infinity, delay: -Math.random() * 2000 });
  return el;
}
function ensureFireflies(run, n) {
  const have = (run.szFlies = (run.szFlies || []).filter((e) => e.isConnected));
  for (let i = have.length; i < n; i++) have.push(fireflyEl(run, i));
}
// In the rain: fireflies tucked under the cards' bottom edges, glowing there (card-tied).
function shelterFor(run) {
  if (run.szShelter && !run.szShelter.dead) return run.szShelter;
  const cards = upperCards(DECOR.forPass(run.owner), 80).slice(0, 5).map((c) => c.el);
  return (run.szShelter = run.decorate({
    id: "fireflies-shelter", zone: "bottom", h: 12, inset: 10, sink: 0, data: { cards },
    pick: (cs, d) => cs.filter((c) => d.data.cards.includes(c.el)),
    draw(box) {
      const n = 2 + Math.floor(cardRnd(box.card) * 3);
      let html = "";
      for (let k = 0; k < n; k++) {
        const x = Math.round((0.12 + 0.76 * cardRnd(box.card, k + 2)) * box.w), y = 3 + Math.round(cardRnd(box.card, k + 9) * 5);
        html += `<div data-f style="position:absolute;left:${x}px;top:${y}px;width:4px;height:4px;border-radius:50%;background:#f1ff9a;box-shadow:0 0 6px 3px rgba(215,255,110,.65)"></div>`;
      }
      box.el.innerHTML = html;
      box.el.querySelectorAll("[data-f]").forEach((el, k) => run.fx(el, [{ opacity: 0.15 }, { opacity: 1 }, { opacity: 0.15 }], { duration: 1600 + k * 450, iterations: Infinity, delay: -k * 500 }));
    },
  }));
}
// In a storm: a few lights peek over the cards' top edges from behind and duck again.
function peekFor(run) {
  if (run.szPeek && !run.szPeek.dead) return run.szPeek;
  const cards = shuffle(roofs(run, 80, 30).slice(0, 8)).slice(0, 4).map((c) => c.el);
  return (run.szPeek = run.decorate({
    id: "peeking-lights", zone: "top", h: 22, inset: 14, sink: 0, data: { cards },
    pick: (cs, d) => cs.filter((c) => d.data.cards.includes(c.el)),
    draw(box) {
      box.el.style.overflow = "hidden";
      const x = Math.round((0.15 + 0.7 * cardRnd(box.card, 5)) * (box.w - 22));
      box.el.innerHTML = `<div data-p style="position:absolute;left:${x}px;top:0;width:22px;height:22px;transform:translateY(24px)">${glowHtml(22, 11, 11, "moon")}<div style="position:absolute;left:9px;top:9px;width:4px;height:4px;border-radius:50%;background:#fffef0"></div></div>`;
      run.fx(box.el.firstChild, [{ transform: "translateY(24px)" }, { transform: "translateY(24px)", offset: 0.3 }, { transform: "translateY(6px)", offset: 0.45 }, { transform: "translateY(6px)", offset: 0.7 }, { transform: "translateY(24px)", offset: 0.85 }, { transform: "translateY(24px)" }],
        { duration: 5200 + box.i * 700, iterations: Infinity, delay: -box.i * 1900, easing: "ease-in-out" });
    },
  }));
}

// ---- the girl walking the roofs (cardPass), with a tick that follows her
function girlPass(run, ctx, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx), gl = girlLook(look, ctx);
  const dress = (el) => {
    LOOKS.dress(run, el, look, { umbrella: GIRL_UMBRELLA, glow: 70 });
    if (gl.fan) {
      const fan = run.wear(el, S.fan, FAN_AT[0], FAN_AT[1], "fan");
      fan.style.transformOrigin = "50% 100%";
      run.fx(fan, [{ transform: "rotate(-18deg)" }, { transform: "rotate(14deg)" }], { duration: 260, direction: "alternate", iterations: Infinity });
    }
  };
  const p = cardPass(run, { sprite: S[gl.key], name: "girl", side: side(run), look, dress, ...o.pass });
  const el = [...run.stage.querySelectorAll('[data-sf-actor="girl"]')].pop();
  if (el && o.tick) follow(run, el, (pos) => o.tick(pos, el));
  return p;
}

// Lead-up, 22 Jun: the flowers spring up; she walks the roofs and picks a posy.
async function gather(run, ctx, p) {
  const F = flowersFor(run, p);
  if (F) regrow(run, F);
  let posy = false;
  await girlPass(run, ctx, {
    tick: (pos, el) => {
      if (!F || F.dead) return;
      const s = F.data.spots.find((k) => !k.picked && !k.young && k.top != null && Math.abs(pos.y - k.top) < 8 && Math.abs(pos.x - k.cx) < 9);
      if (!s) return;
      s.picked = true;
      const i = F.data.spots.indexOf(s);
      for (const box of F.boxes.values()) { const t = box.el.querySelector(`[data-k="${i}"]`); if (t) t.style.opacity = "0"; }
      puff(run, s.cx, s.top - 10, { parent: F.g, n: 5, spread: 16, colour: "#f5c833", ms: 520 });
      if (!posy) { posy = true; run.wear(el, sprites().posy, POSY_AT[0], POSY_AT[1], "posy"); }
    },
  });
  await run.sleep(1500);
}

// Lead-up, 23 Jun: she sits on a roof's edge weaving; each finished wreath is set beside her.
function weaverOn(run, c) {
  const S = sprites(), sp = S.sitting;
  return run.decorate({
    id: "weaver", zone: "centre-top", at: 0.3, w: sp.w, h: sp.h, inset: 10, sink: 8, data: { el: c.el, mode: "weave", fan: false },
    pick: (cs, d) => cs.filter((k) => k.el === d.data.el),
    draw(box) {
      const m = box.data.mode, f = m === "show" ? SHOW : m === "shawl" ? SHAWL : WEAVE_A;
      box.el.innerHTML = (box.ctx && LOOKS.of(box.ctx).glow ? glowHtml(70, sp.w / 2, sp.h / 2, "gold") : "") + frameHtml(sp, f, 0, 0);
      box.data.x = box.x;
      box.data.y = box.y;
      if (m !== "weave") return;
      const seq = box.data.fan ? [WEAVE_A, WEAVE_B, WEAVE_A, WEAVE_B, SFAN_A, SFAN_B, SFAN_A, SFAN_B] : [WEAVE_A, WEAVE_B, WEAVE_A, WEAVE_A, WEAVE_B, WEAVE_B];
      run.fx(box.el.querySelector("img"), [...seq, seq[0]].map((n, i, a) => ({ transform: `translateX(${-n * sp.w}px)`, easing: "steps(1,end)", offset: i / (a.length - 1) })), { duration: seq.length * 420, iterations: Infinity });
    },
    grow: (box) => run.fx(box.el, [{ opacity: 0, transform: "translateY(-10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 600, easing: "ease-out" }),
  });
}
async function weave(run, ctx, p) {
  const F = flowersFor(run, p);
  if (F) regrow(run, F);
  if (!run.szWeaver || run.szWeaver.dead) {
    const c = roofs(run, 150, 40)[0];
    run.szWeaver = c ? weaverOn(run, c) : null;
  }
  const d = run.szWeaver;
  if (!d || d.dead || !d.boxes.size) return gather(run, ctx, p); // no roof to sit on: she walks instead
  d.data.fan = p.fan;
  d.data.mode = p.cover ? "shawl" : "weave";
  DECOR.redraw(d);
  const W = wreathsFor(run);
  for (let k = 0; k < 2; k++) {
    if (!(await run.sleep(6500))) return;
    if (p.cover || d.dead) continue; // in the rain the wreath stays under her shawl
    d.data.mode = "show";
    DECOR.redraw(d);
    const box = [...d.boxes.values()][0];
    if (box) sparkle(run, box.x + 28, box.y + 2, d.g);
    run.szWoven = run.szWoven || 0;
    if (box && run.szWoven < 3) {
      const c = box.card, inset = 4, frac = Math.min(0.92, (box.x + box.w + 10 + run.szWoven * 30 - c.left - inset) / Math.max(1, c.width - 2 * inset));
      W.data.spots.push({ el: c.el, frac, frame: FRESH });
      run.szWoven++;
      DECOR.redraw(W);
    }
    if (!(await run.sleep(1800))) return;
    if (d.dead) return;
    d.data.mode = "weave";
    DECOR.redraw(d);
  }
}

// ---- the day by day: she stands on a roof and tosses wreaths onto the others
function standOn(run, c, at, p) {
  const S = sprites(), sp = S.stand;
  return run.decorate({
    id: "girl", zone: "centre-top", at, w: sp.w, h: sp.h, inset: 16, sink: 2, data: { el: c.el, frame: p.cover ? CLASP : STAND, dir: 1, hold: true, umbrella: p.cover },
    pick: (cs, d) => cs.filter((k) => k.el === d.data.el),
    draw(box) {
      const b = box.data, hold = b.hold && HOLD_AT[b.frame];
      let html = frameHtml(sp, b.frame, 0, 0);
      if (hold) html += frameHtml(S.wreath, FRESH, hold[0], hold[1]);
      if (b.umbrella) { const u = sharedArt().umbrella; html += `<img alt="" src="${u.url}" width="${u.w}" height="${u.h}" style="${PIX}left:${STAND_UMBRELLA[0]}px;top:${STAND_UMBRELLA[1]}px">`; }
      if (box.ctx && LOOKS.of(box.ctx).glow) html = glowHtml(72, sp.w / 2, sp.h / 2, "gold") + html;
      box.el.innerHTML = `<div style="position:absolute;inset:0;transform:scaleX(${b.dir});transform-origin:50% 100%">${html}</div>`;
    },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-36px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 520, easing: "cubic-bezier(.3,1.4,.6,1)" }),
  });
}
const setGirl = (d, o) => { Object.assign(d.data, o); DECOR.redraw(d); return [...d.boxes.values()][0] || null; };
// A roof to aim at: another card, not too far, with room between the wreaths already there.
function pickTarget(cards, from, own, W) {
  const sp = { w: WREATH_W }, taken = (W && W.data.spots) || [];
  const ok = cards.filter((c) => c.el !== own && c.r - c.l >= 70 && c.top < innerHeight * 0.88 && Math.abs((c.l + c.r) / 2 - from.x) < Math.max(360, innerWidth * 0.55)
    && taken.filter((s) => s.el === c.el).length < 2)
    .sort((a, b) => Math.hypot((a.l + a.r) / 2 - from.x, a.top - from.y) - Math.hypot((b.l + b.r) / 2 - from.x, b.top - from.y));
  for (const c of ok.slice(0, 4).sort(() => Math.random() - 0.5)) {
    for (let tries = 0; tries < 6; tries++) {
      const X = c.l + 16 + sp.w / 2 + Math.random() * Math.max(1, c.r - c.l - 32 - sp.w);
      if (!taken.some((s) => s.el === c.el && s.cx != null && Math.abs(s.cx - X) < 34)) return { c, X };
    }
  }
  return null;
}
// The wreath flies in an arc (spinning) from her hands onto the target roof.
// → "stay" (it is now a decoration spot), "slid" (rolled off the edge), or false.
async function flyWreath(run, from, t, o) {
  const sp = sprites().wreath, { w, h } = sp, el = run.actor(sp, "wreath");
  el.dataset.sfTied = "";
  const y1 = t.c.top + 3, g = { el, card: t.c.el, x: t.X, top: t.c.top };
  run.gifts.add(g);
  const at = (x, y, r = 0) => ({ transform: `translate(${Math.round(x - w / 2)}px,${Math.round(y - h)}px) rotate(${Math.round(r)}deg)` });
  const lift = Math.max(50, from.y - y1 + 70), spin = 720 * (t.X >= from.x ? 1 : -1);
  const kf = Array.from({ length: 13 }, (_, i) => { const u = i / 12; return at(from.x + (t.X - from.x) * u, from.y + (y1 - from.y) * u - lift * 4 * u * (1 - u), spin * u); });
  const live = () => run.gifts.has(g) && !run.dead;
  const go = (k, ms, easing = "linear") => run.fx(el, k, { duration: ms, easing, fill: "forwards" }).finished.then(() => live(), () => false);
  try {
    if (!(await go(kf, 900 + Math.min(500, Math.hypot(t.X - from.x, y1 - from.y)), "cubic-bezier(.3,.1,.7,.9)"))) return false;
    run.fx(el.sq, [{ transform: "scale(1,1)" }, { transform: "scale(1.2,.75)", offset: 0.35 }, { transform: "scale(1,1)" }], { duration: 260, easing: "ease-out" });
    let x = t.X;
    const roll = (x1, ms) => { const a = at(x, y1), b = at(x1, y1, ((x1 - x) / (Math.PI * w * 0.8)) * 360); x = x1; return go([a, b], ms, "ease-out"); };
    if (o.slide) {
      const d = o.windDir || (x - t.c.l < t.c.r - x ? -1 : 1), edge = d > 0 ? t.c.r + w / 2 : t.c.l - w / 2;
      if (!(await run.sleep(250)) || !live() || !(await roll(edge, Math.min(1600, 300 + Math.abs(edge - x) * 6)))) return false;
      await go([at(x, y1, 0), at(x + d * 22, y1 + 70, d * 160)].map((k, i) => ({ ...k, opacity: 1 - i })), 600, "ease-in");
      return "slid";
    }
    if (o.windDir) { // in the wind it rolls on a little before it settles
      const x1 = Math.min(t.c.r - w / 2 - 4, Math.max(t.c.l + w / 2 + 4, x + o.windDir * (18 + Math.random() * 24)));
      if (!(await roll(x1, 700))) return false;
    }
    const W = wreathsFor(run), inset = 4;
    if (W.dead) return false;
    W.data.spots.push({ el: t.c.el, frac: (x - t.c.left - inset) / Math.max(1, t.c.width - 2 * inset), frame: FRESH });
    DECOR.redraw(W);
    return "stay";
  } finally {
    run.gifts.delete(g);
    el.remove();
  }
}
async function toss(run, ctx, p) {
  flowersFor(run, p);
  const W = placeWreaths(run, p);
  const cards = roofs(run, 110, 56);
  const c = cards.length >= 2 ? cards[Math.floor(Math.random() * Math.min(4, cards.length))] : null;
  if (!c) { await girlPass(run, ctx); return; } // no roofs: she strolls along the bottom of the screen
  if (run.szGirl && !run.szGirl.dead) await DECOR.retire(run.szGirl);
  const G = (run.szGirl = standOn(run, c, 0.25 + Math.random() * 0.5, p));
  if (G.dead) return;
  const windDir = p.windy ? (run.szWind = run.szWind || (Math.random() < 0.5 ? -1 : 1)) : 0;
  if (p.cover) { // the rain: she keeps her wreath close under the umbrella and waits
    for (let k = 0; k < 4; k++) {
      if (!(await run.sleep(3200))) return;
      const box = [...G.boxes.values()][0];
      if (box) hop(run, box.el, 3);
    }
    return;
  }
  let retry = false;
  for (let k = 0; k < 4; k++) {
    if (!(await run.settle(3000)) || G.dead) return;
    let box = [...G.boxes.values()][0];
    if (!box) { if (!(await run.sleep(1200))) return; continue; }
    const from0 = { x: box.x + box.w / 2, y: box.y + 10 };
    const t = pickTarget(roofs(run, 70, 24), from0, c.el, W);
    if (!t) { box = setGirl(G, { frame: UP, hold: false }); if (box) hop(run, box.el); if (!(await run.sleep(2500))) return; continue; }
    const dir = t.X >= from0.x ? 1 : -1;
    box = setGirl(G, { frame: STAND, hold: true, dir });
    if (!(await run.sleep(700)) || G.dead) return;
    if (box) run.fx(box.el, [{ transform: "scale(1,1)" }, { transform: "scale(1.06,.9)" }, { transform: "scale(1,1)" }], { duration: 360, easing: "ease-in-out" });
    if (!(await run.sleep(300)) || G.dead || !run.calm()) continue;
    box = setGirl(G, { frame: UP, hold: false });
    if (!box) continue;
    const from = { x: box.x + box.w / 2 + dir * 6, y: box.y + 8 };
    const stay = retry || !W.data.spots.length || Math.random() >= slideChance(p);
    const r = await flyWreath(run, from, t, { slide: !stay, windDir });
    if (r === false) { if (run.dead) return; continue; }
    retry = r === "slid";
    box = setGirl(G, { frame: r === "stay" ? UP : CLASP, hold: false });
    if (box) { if (r === "stay") { hop(run, box.el); sparkle(run, t.X, t.c.top - 10, W.g); } else run.fx(box.el, [{ transform: "scale(1,1)" }, { transform: "scale(1.04,.94)" }, { transform: "scale(1,1)" }], { duration: 420 }); }
    if (!(await run.sleep(900))) return;
    if (p.fan) for (let f = 0; f < 6; f++) { setGirl(G, { frame: f % 2 ? FAN_B : FAN_A, hold: true }); if (!(await run.sleep(260))) return; }
    setGirl(G, { frame: STAND, hold: true });
    if (!(await run.sleep(500))) return;
  }
}

// ---- the night of the day: the Sânziene dance in a ring from roof to roof
// A small local troupe (several actors on the cards at once), with
// cardPass's rules: card-tied (data-sf-tied); a scroll, resize or dialog
// (run.halt) ends it at once with a hop-out of everyone. (Like Ignat's and
// Boboteaza's cast(): PROMOTE together.)
function troupe(run) {
  const live = new Set(), C = { halted: false, done: false, list: [], hops: null };
  C.add = (sp, name, halo) => {
    const el = run.actor(sp, name);
    el.dataset.sfTied = "";
    el.style.opacity = "0";
    el.insertAdjacentHTML("afterbegin", glowHtml(halo ? 130 : 64, sp.w / 2, sp.h / 2, halo ? "halo" : "moon"));
    el.loop = run.loop(el.querySelector("img.st"), sp.w, 3200, 4);
    C.list.push(el);
    return el;
  };
  C.move = (el, kf, ms, easing = "linear", delay = 0) => new Promise((res) => {
    if (run.dead || C.halted) return res(false);
    const an = run.fx(el, kf, { duration: Math.max(1, ms), delay, easing, fill: "both" });
    live.add(an);
    an.finished.then(() => {
      live.delete(an);
      if (C.halted || run.dead) return res(false);
      Object.assign(el.style, kf[kf.length - 1]);
      an.cancel();
      res(true);
    }, () => { live.delete(an); res(false); });
  });
  C.halt = () => {
    if (C.halted) return;
    C.halted = true;
    for (const an of live) { try { an.commitStyles(); } catch (e) { /* not rendered */ } an.cancel(); }
    live.clear();
    C.hops = Promise.all(C.list.filter((el) => el.isConnected).map((el) => {
      return run.fx(el, hopOut(el), { duration: 300, easing: "ease-out", fill: "forwards" }).finished.catch(() => {});
    }));
  };
  C.watch = async () => {
    while (!C.done && !run.dead) {
      if (run.halted) return C.halt();
      if (!(await run.sleep(40))) return;
    }
  };
  return C;
}
const place = (sp, x, y, scale = 1, extra = "") => `translate(${Math.round(x - sp.w / 2)}px,${Math.round(y - sp.h + 2)}px) scale(${scale.toFixed(3)})${extra}`;
// One turn (or more) of the ring on a roof: every dancer's keyframes, and her facing.
function ringDance(run, C, fs, st, th0, revs, ms) {
  const sp = sprites().fairy, n = fs.length, K = Math.round(24 * revs);
  return Promise.all(fs.map((el, i) => {
    const pts = Array.from({ length: K + 1 }, (_, k) => ringAt(i, n, st.cx, st.y, st.R, th0 + (2 * Math.PI * revs * k) / K));
    run.fx(el.fl, pts.map((q, k) => ({ transform: `scaleX(${q.d})`, easing: "steps(1,end)", offset: k / K })), { duration: ms, fill: "forwards" });
    return C.move(el, pts.map((q) => ({ transform: place(sp, q.x, q.y, q.scale), opacity: q.opacity })), ms);
  }));
}
// Float, light as air, from where each dancer is to her place in the next ring.
function floatTo(C, fs, from, to, th) {
  const sp = sprites().fairy, n = fs.length;
  return Promise.all(fs.map((el, i) => {
    const a = ringAt(i, n, from.cx, from.y, from.R, th), b = ringAt(i, n, to.cx, to.y, to.R, th), lift = 46 + Math.abs(b.y - a.y) * 0.3;
    el.fl.style.transform = b.x < a.x ? "scaleX(-1)" : "";
    const kf = Array.from({ length: 9 }, (_, k) => { const u = k / 8, s = a.scale + (b.scale - a.scale) * u; return { transform: place(sp, a.x + (b.x - a.x) * u, a.y + (b.y - a.y) * u - lift * 4 * u * (1 - u), s), opacity: 1 }; });
    return C.move(el, kf, 1500, "ease-in-out", i * 170);
  }));
}
async function dance(run, ctx, p) {
  flowersFor(run, p);
  placeWreaths(run, p);
  for (let i = 0; i < p.stars; i++) run.later(5000 + i * 6500 + Math.random() * 1500, () => shootingStar(run));
  if (!(await run.settle(1500))) return;
  const S = sprites(), sp = S.fairy, legs = route(roofs(run, 80, 50), 46, innerWidth, innerHeight, side(run));
  if (!legs) return fairiesFly(run, p); // no roofs: they float across the screen
  const stops = legs.slice(0, Math.random() < 0.5 ? 2 : 3).map((g) => ({ cx: (g.x0 + g.x1) / 2, y: g.c.top - (g.c.cap ? 2 : 0), R: Math.max(16, Math.min(40, (g.c.r - g.c.l) / 2 - 20)) }));
  const C = troupe(run);
  run.halted = false;
  run.tied = true;
  C.watch();
  try {
    const fs = Array.from({ length: p.fairies }, () => C.add(sp, "fairy", p.halo));
    let th = Math.random() * Math.PI * 2;
    // they come down softly onto the first roof
    const ok = await Promise.all(fs.map((el, i) => {
      const q = ringAt(i, fs.length, stops[0].cx, stops[0].y, stops[0].R, th);
      return C.move(el, [{ transform: place(sp, q.x, q.y - 90, q.scale), opacity: 0 }, { transform: place(sp, q.x, q.y, q.scale), opacity: q.opacity }], 1400, "ease-out", i * 260);
    }));
    if (ok.includes(false)) return;
    for (let s = 0; s < stops.length; s++) {
      const revs = s === 0 ? 1.25 : 1, ms = 5200 * revs;
      if ((await ringDance(run, C, fs, stops[s], th, revs, ms)).includes(false)) return;
      th += 2 * Math.PI * revs;
      if (s + 1 < stops.length && (await floatTo(C, fs, stops[s], stops[s + 1], th)).includes(false)) return;
    }
    // and rise into the night
    const last = stops[stops.length - 1];
    await Promise.all(fs.map((el, i) => {
      const q = ringAt(i, fs.length, last.cx, last.y, last.R, th);
      return C.move(el, [{ transform: place(sp, q.x, q.y, q.scale), opacity: q.opacity }, { transform: place(sp, q.x + (i - 1) * 16, q.y - 130, q.scale), opacity: 0 }], 1800, "ease-in", i * 200);
    }));
  } finally {
    C.done = true;
    if (C.hops) await C.hops;
    for (const el of C.list) { el.loop.cancel(); el.remove(); }
    run.tied = false;
  }
  await run.sleep(1200);
}
// Without roofs: the fairies drift across the screen in a gentle wave (fixed to the screen).
async function fairiesFly(run, p) {
  const S = sprites(), d = side(run), n = p.fairies;
  for (let i = 0; i < n; i++) {
    const f = flyby(run, { sprite: S.fairy, name: "fairy", dir: d, ms: 9000, frames: 4, frameMs: 800, slope: () => 0, glow: { size: p.halo ? 120 : 60, x: S.fairy.w / 2 },
      path: (t) => ({ u: d > 0 ? t : 1 - t, yv: 46 + i * 7 + 6 * Math.sin(t * Math.PI * 4 + i) }) });
    if (i === n - 1) await f;
    else if (!(await run.sleep(900))) return;
  }
}
// The heavens open: a shooting star across the top of the screen.
function shootingStar(run) {
  const d = Math.random() < 0.5 ? 1 : -1, y0 = 5 + Math.random() * 8;
  return flyby(run, { sprite: sprites().star, name: "shooting-star", dir: d, ms: 1300, trail: { colour: "#fff6c8", rear: 4 },
    path: (t) => ({ u: d > 0 ? 0.12 + 0.6 * t : 0.88 - 0.6 * t, yv: y0 + 16 * t }) });
}
// A stormy night: no dance; a few lights peek from behind the cards.
async function hide(run, ctx, p) {
  flowersFor(run, p);
  placeWreaths(run, p);
  peekFor(run);
  await run.sleep(14000);
}

// ---- the afterglow: the wreaths that stayed, drying; the herbs
async function omen(run, ctx, p) {
  flowersFor(run, p);
  const W = placeWreaths(run, p);
  const seen = new Set();
  await girlPass(run, ctx, {
    tick: (pos, el) => { // a wreath still on the roof: a good sign, a little hop for joy
      const s = W.data.spots.find((k) => k.top != null && !seen.has(k) && Math.abs(pos.y - k.top) < 8 && Math.abs(pos.x - k.cx) < 16);
      if (!s) return;
      seen.add(s);
      hop(run, el.fr);
      sparkle(run, s.cx, s.top - 12, W.g);
    },
  });
  await run.sleep(1500);
}
function herbsFor(run) {
  if (run.szHerbs && !run.szHerbs.dead) return run.szHerbs;
  const c = roofs(run, 120, 40)[1] || roofs(run, 120, 40)[0], sp = sprites().herbs;
  if (!c) return null;
  return (run.szHerbs = run.decorate({
    id: "herbs", zone: "top-right", w: sp.w, h: sp.h, inset: 8, sink: 2, data: { el: c.el },
    pick: (cs, d) => cs.filter((k) => k.el === d.data.el),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, 0, 0, 0, "transform-origin:30% 10%"); },
    grow: (box) => run.fx(box.el, [{ transform: "translateY(-12px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 700, easing: "ease-out" }),
  }));
}
async function herbs(run, ctx, p) {
  flowersFor(run, p);
  placeWreaths(run, p);
  const H = herbsFor(run);
  let swayed = 0;
  await girlPass(run, ctx, {
    pass: { speed: 50, cycle: 600 },
    tick: (pos) => {
      const box = H && !H.dead && [...H.boxes.values()][0];
      if (!box || performance.now() < swayed || Math.abs(pos.y - box.card.top) > 8 || Math.abs(pos.x - (box.x + box.w / 2)) > 26) return;
      swayed = performance.now() + 2000;
      const b = box.el.firstChild;
      if (b) run.fx(b, [0, 8, -6, 3, 0].map((r) => ({ transform: `rotate(${r}deg)` })), { duration: 1200, easing: "ease-in-out" });
      puff(run, box.x + box.w / 2 + 4, box.y + box.h - 8, { parent: H.g, n: 4, spread: 14, colour: "#8a9a4a", ms: 600 });
    },
  });
  await run.sleep(1500);
}

// ---- one sequence
const SCENES = { gather, weave, toss, dance, hide, omen, herbs };
async function sanziene(run, ctx) {
  const p = plan(ctx);
  if (!(await run.settle(1500))) return;
  ensureFireflies(run, p.ff);
  if (p.shelter) shelterFor(run);
  await SCENES[p.scene](run, ctx, p);
}

defineSeason({
  id: "sanziene",
  name: "Sânziene",
  date: DATE.fixed(6, 24),
  parts: { lead: { days: 2 }, after: { days: 2 } },
  play: sanziene,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    flyby: { name: "a firefly", select: '[data-sf-actor="firefly"]' },
    decor: { name: "the sânziene flowers", id: "sanziene", min: 2 },
  },
  internals: {
    ART, SZ_PAL, FAIRY_PAL, GIRL_TOP, SITTING, FAIRIES, WREATHS, TUFTS, HERBS, STAR, POSY, FAN, girl, stander, plan, fireflies, tuftFrame, tuftsGlow, slideChance, girlLook, ringAt, upperCards, pickTarget,
    FRESH, DRYING, DRY, SPROUT, BLOOM, DROOP, STAND, UP, CLASP, FAN_A, FAN_B, WEAVE_A, WEAVE_B, SHOW, SHAWL, sprites,
  },
});
} // end of the show's own code
}

// Skyfolk 0.2.8, show file "groundhog-day-us": built from src/seasons/groundhog-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.2.8";
export const id = "groundhog-day-us";
export const helpers = [];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, boxesOf, breath, cardPass, defineSeason, evening, firstBox, follow, fr, frameHtml, glowHtml, grid, imgHtml, lazyArt, out, pickCard, puff, px, rise, setFrame, sharedArt, snowTop, stamp, sweat, upperCards, wetOf } = K;
{ // the show's own code
// groundhog-day-us: Groundhog Day, 2 Feb (the day only: in the small hours a crowd waits with lanterns by a burrow on a card; at dawn and in the morning two handlers in top hats wait as the groundhog comes up and looks for its shadow under the real sky (clear or partly cloudy: a shadow, it scurries back in, six more weeks of winter; otherwise it stays out and stretches, an early spring); in the afternoon it goes about its day and looks again; at dusk it yawns and goes to bed; in the evening it sleeps)
//
// A plain, unnamed groundhog in its burrow: a mound on one card top (a card
// decoration, "burrow", that holds the mound, the groundhog in a clipped
// window at the hole's mouth, its shadow on the card beside the mound, a
// sprout or a snowflake stake and, at the ceremony, the two handlers). The
// crowd stands on other cards (a second decoration, "crowd"). Walkers on the
// cards (a latecomer before dawn, the groundhog by day, a sleepy groundhog in
// the evening when no card can hold the burrow) go through cardPass.
//
// The core idea: the card knows the sky. forecast(ctx) is "winter" (a
// shadow) under a clear or partly cloudy sky (a clear night's state and the
// windy states included), "spring" under any other; the verdict is given at
// dawn, in the morning and in the afternoon, never at dusk or at night. On
// a spring verdict it stays out for the rest of the sequence. Nobody ever
// touches the groundhog: it comes out by itself, the handlers stand a step
// away, one leans in to listen, and in rain one tilts his umbrella over the
// hole from where he stands.
//
// Weather: rain and storm (umbrellas for the handlers and the crowd, the
// groundhog shakes off drops), snow (snow on hats, mound and fur; caps),
// night and fog (lanterns), freezing (breath; a slip for walkers), hot
// (sweat drops; no costume change).

// ---- art
const GH_PAL = {
  ...PAL,
  c: "#3a3f4b", h: "#22232a", t: "#4a4f5c", p: "#efe3c2", x: "#1d2433", m: "#7a5230", j: "#a5774a",
}; // c handler's coat, h top hat, t trousers, p parchment, x shadow, m mound earth, j mound light
// The groundhog sitting up, 12 × 15, facing right: sit, look down, startled,
// stretch, yawn. Rows 0–2 are free for the stretch and the startled ears.
const HOG_SIT = [
  "............", "............", "............", "....b..b....", "...bbbbbb...", "..bbbbbkbb..", "..bbbbbbblk.", "..bbbbbbll..",
  "..bbbbbbb...", "..bblllbaa..", ".bbblllll...", ".bbblllll...", ".bbbllllb...", "bbbbbbbbbb..", ".aa..aa.....",
];
const HOG_DOWN = fr(HOG_SIT, { 3: "............", 4: "....b..b....", 5: "...bbbbbb...", 6: "..bbbbbbbb..", 7: "..bbbbbkbb..", 8: "..bbbbbbblk." });
const HOG_STARTLE = fr(HOG_SIT, { 2: "....b..b....", 5: "..bbbbnkbb..", 8: "..bbbbbbb.a.", 9: "..bblllb.a.." });
const HOG_STRETCH = [
  "...a....a...", "...a....a...", "...ab..ba...", "...bbbbbb...", "..bbbbbabb..", "..bbbbbbblk.", "..bbbbbbll..", "...bbbbbb...",
  "..bblllllb..", "..bblllllb..", ".bbblllll...", ".bbblllll...", ".bbbllllb...", "bbbbbbbbbb..", ".aa..aa.....",
];
const HOG_YAWN = fr(HOG_SIT, { 5: "..bbbbbabb..", 6: "..bbbbbbbrk.", 7: "..bbbbbbrl.." });
const HOG_UP = [HOG_SIT, HOG_DOWN, HOG_STARTLE, HOG_STRETCH, HOG_YAWN];
const SIT = 0, DOWN = 1, STARTLE = 2, STRETCH = 3, YAWN = 4;

// The groundhog on all fours, 18 × 11, facing right: walk 0–3, jump, slip.
const HOG_BODY = [
  "..................", "............b.b...", "......bbbbbbbbbb..", "....bbbbbbbbbbkbb.", "..bbbbbbbbbbbbbblk",
  ".bbbbbbbbbbbbbbll.", "bbbbbbbbbbblllll..", "b.bbllllllllll....", "...bbllllllbb.....",
];
const HOG_LEGS = [
  ["...aa.....aa......", "..aa.....aa......."], ["....aa...aa.......", "....aa...aa......."],
  ["...aa.....aa......", "...aa......aa....."], ["....aa....aa......", "....aa....aa......"],
  ["..aa........aa....", ".................."], [".aa.........aa....", "aa............aa.."],
];
const HOG_WALK = HOG_LEGS.map((legs) => [...HOG_BODY, ...legs]);

// The burrow: an earth mound with the hole on top, 30 × 9; and its snowy look.
const MOUND = [
  "...........akkkkkka...........", ".........aakkkkkkkkaa.........", ".......jbbaakkkkkkaabbj.......",
  ".....jbbbbbbaaaaaabbbbbbj.....", "....bbbmbbbbbbbbbbbbbbmbbb....", "...bbbbbbbbbmbbbbbbbbbbbbbb...",
  "..bbmbbbbbbbbbbbbbbbmbbbbbbb..", ".bbbbbbbbmbbbbbbbbbbbbbbbmbbb.", "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
];
// Snowy: snow on the mound's shoulders, the hole and its rim bare.
const MOUND_SNOW = [
  "...........akkkkkka...........", ".........aakkkkkkkkaa.........", ".......nnnaakkkkkkaannn.......",
  ".....nnnnbbbaaaaaabbbnnnn.....", "....nnnmbbbbbbbbbbbbbbmnnn....", "...nnbbbbbbbmbbbbbbbbbbbbnn...",
  "..nbmbbbbbbbbbbbbbbbmbbbbbbn..", ".bbbbbbbbmbbbbbbbbbbbbbbbmbbb.", "bbbbbbbbbbbbbbbbbbbbbbbbbbbbbb",
];
const MOUND_FRAMES = [MOUND, MOUND_SNOW];

// Its shadow, 28 × 7: the sitting groundhog's silhouette laid long on the
// card beside the mound (about one and a half times its length), the round
// back and the ears at the far end; drawn without an outline, dark.
const SHADOW = [
  ".......................x.x..", "..............xxx.....xxxxx.", "..........xxxxxxxxx.xxxxxxxx", ".....xxxxxxxxxxxxxxxxxxxxxxx",
  "..xxxxxxxxxxxxxxxxxxxxxxxxx.", "xxxxxxxxxxxxxxxxxxxxxxxxx...", ".xxxxxxxxxxxxxxxxxxxxxx.....",
];

// A handler, 11 × 23, facing right: black coat, white shirt, a tall top hat
// (a crown of five rows, a band, the brim). Frames: stand, tip the hat,
// listen (a hand cupped to the ear), read the scroll, hold an umbrella out.
// Never anything to do with holding the groundhog.
const HANDLER = [
  "...........", "...hhhhh...", "...hhhhh...", "...hhhhh...", "...hhhhh...", "...hhhhh...", "...hdddh...", ".hhhhhhhhh.",
  "...sssks...", "...sssss...", "...cwwwc...", "..ccwwwcc..", "..cccwccc..", "..cccwccc..", "..scccccs..", "..ccccccc..",
  "..ccccccc..", "..ccc.ccc..", "...tt.tt...", "...tt.tt...", "...tt.tt...", "...tt.tt...", "..kkk.kkk..",
];
const H_TIP = fr(HANDLER, {
  0: "...hhhhh...", 1: "...hhhhh...", 2: "...hhhhh...", 3: "...hhhhh...", 4: "...hhhhh...", 5: "...hdddh...", 6: ".hhhhhhhhs.", 7: "........s..",
  10: "...cwwwcs..", 11: "..ccwwwcc..", 14: "..sccccc...",
});
const H_LISTEN = fr(HANDLER, { 8: "..ssssks...", 9: ".s.sssss...", 10: ".c.cwwwc...", 11: "..ccwwwcc..", 14: "...ccccccs." });
const H_READ = fr(HANDLER, { 12: "..cccwccss.", 13: "..cccwccc..", 14: "...ccccc..." });
const H_UMBRELLA = fr(HANDLER, { 10: "...cwwwcccs", 11: "..ccwwwcc..", 14: "..sccccc..." });
const HANDLER_FRAMES = [HANDLER, H_TIP, H_LISTEN, H_READ, H_UMBRELLA];
const STAND = 0, TIP = 1, LISTEN = 2, READ = 3, HOLD = 4;

// The handler's scroll, 9 × 7: blank, a snowflake (more winter), a sprout (spring).
const SCROLL = ["lpppppppl", "lpppppppl", "lpppppppl", "lpppppppl", "lpppppppl", "lpppppppl", "lpppppppl"];
const ICON_SNOW = ["v.v.v", ".vvv.", "vvvvv", ".vvv.", "v.v.v"];
const ICON_SPROUT = ["ee.ee", ".eee.", "..e..", "..e..", ".bbb."];
const withIcon = (base, icon, x, y) => base.map((r, i) => (i >= y && i < y + icon.length ? r.slice(0, x) + [...icon[i - y]].map((ch, j) => (ch === "." ? r[x + j] : ch)).join("") + r.slice(x + icon[0].length) : r));
const SCROLL_FRAMES = [SCROLL, withIcon(SCROLL, ICON_SNOW, 2, 1), withIcon(SCROLL, ICON_SPROUT, 2, 1)];
const SCROLL_SNOW = 1, SCROLL_SPROUT = 2;

// A small lantern, 3 × 5.
const LANTERN = [".k.", "kkk", "kyk", "kyk", "kkk"];
// The early-spring sprout on the mound, 5 × 7 (just up, then open); and the
// snowflake stake by the mound, 7 × 9 (six more weeks of winter).
const SPROUT = [
  [".....", ".....", ".....", ".....", "..e..", "..e..", "..e.."],
  ["ee.ee", ".eee.", "..e..", "..e..", "..e..", "..e..", "..e.."],
];
const STAKE = withIcon(["ggggggg", "ggggggg", "ggggggg", "ggggggg", "ggggggg", "...b...", "...b...", "...b...", "...b..."].map((r, i) => (i < 5 ? r.replace(/g/g, "n") : r)), ICON_SNOW, 1, 0);
// A sleepy "Z", 4 × 5.
const ZED = ["gggg", "...g", "..g.", ".g..", "gggg"];

// The townspeople, 11 × 20, facing right; rows 0–5 are the sign above the
// head. q knit hat (with a pom-pom), c coat, f scarf. Frames: stand, lantern, cheer, groan,
// snowflake sign, sprout sign, umbrella hold.
const FOLK = [
  "...........", "...........", "...........", "...........", "...........", "...........",
  "....ff.....", "..qqqqqq...", "..qqqqqq...", "..sssks....", "..sssss....", "..ffffff...", "..cccccf...", ".ccccccf...",
  ".sccccccs..", "..cccccc...", "..cccccc...", "...aa.aa...", "...aa.aa...", "..kkk.kkk..",
];
const F_LANTERN = fr(FOLK, { 14: ".scccccc.s.", 15: "..cccccc.k.", 16: "..cccccckyk", 17: "...aa.aa.k." });
const F_CHEER = fr(FOLK, { 7: "s.qqqqqq.s.", 8: "s.qqqqqq.s.", 9: ".cssskssc..", 10: "..csssssc..", 14: "..cccccc..." });
const F_GROAN = fr(FOLK, { 7: "..sqqqqs...", 8: "..cqqqqc...", 9: "..cssksc...", 10: "..csssssc..", 14: "..cccccc..." });
const signed = (icon) => fr(FOLK, {
  0: "...nnnnnnn.", 1: "...n" + icon[0] + "n.", 2: "...n" + icon[1] + "n.", 3: "...n" + icon[2] + "n.", 4: "...nnnnnnn.",
  5: "......b....", 6: "....ffb....", 7: "..qqqqbs...", 8: "..qqqqqqs..", 14: "..ccccccc..",
});
const ICON_SNOW3 = ["v.v.v", ".vvv.", "v.v.v"], ICON_SPROUT3 = ["ee.ee", ".eee.", "..e.."];
const fill = (icon) => icon.map((r) => r.replace(/\./g, "n"));
const F_SIGN_SNOW = signed(fill(ICON_SNOW3)), F_SIGN_SPROUT = signed(fill(ICON_SPROUT3));
const F_UMBRELLA = fr(FOLK, { 9: "..sssks.s..", 10: "..sssss.c..", 11: "..ffffffc..", 14: ".scccccc...", 13: ".ccccccf..." });
const FOLK_FRAMES = [FOLK, F_LANTERN, F_CHEER, F_GROAN, F_SIGN_SNOW, F_SIGN_SPROUT, F_UMBRELLA];
const F_STAND = 0, F_LAMP = 1, F_CHEERS = 2, F_GROANS = 3, F_SNOWSIGN = 4, F_SPROUTSIGN = 5, F_HOLD = 6;
const FOLK_PALS = [
  { ...GH_PAL, q: "#d63a33", c: "#2d5ea8", f: "#f2c443" },
  { ...GH_PAL, q: "#3f9a4a", c: "#8e2320", f: "#f6f6f2" },
  { ...GH_PAL, q: "#f2c443", c: "#5b6b3a", f: "#d63a33" },
];
// A latecomer on the cards, 11 × 14: the townsperson without the sign rows, walking.
const WALK_TOP = FOLK.slice(6, 17);
const WALK_LEGS = [
  ["...aa.aa...", "..aa...aa..", ".kkk...kkk."], ["....aaa....", "....aaa....", "....kkkk..."],
  ["...aa.aa...", "...aa..aa..", "..kkk..kkk."], ["....aaa....", "....aa.a...", "....kkkkk.."],
  ["...aa.aa...", "..aa...aa..", "..kk....kk."], [".aa.....aa.", "aa.......aa", "kk.......kk"],
];
const WALKER = WALK_LEGS.map((legs, f) => [...(f === 4 ? fr(WALK_TOP, { 8: "s.cccccc.s." }) : f === 5 ? fr(WALK_TOP, { 8: "scccccccs.." }) : WALK_TOP), ...legs]);

// Snow resting on them (overlays on the outlined grid, painted without a
// ring): on the groundhog's head and back (its paws stay bare), on the top
// hats' crowns and brims (raised hands bare), on the knit hats.
const HOG_UP_SNOW = snowTop(HOG_UP, { rel: true, maxRow: 2, skip: "a" });
const HOG_WALK_SNOW = snowTop(HOG_WALK, { rel: true, maxRow: 3, skip: "k" });
const HANDLER_SNOW = snowTop(HANDLER_FRAMES, { rel: true, maxRow: 6, skip: "s" });
const FOLK_SNOW = snowTop(FOLK_FRAMES, { on: "q" });
const WALKER_SNOW = snowTop(WALKER, { on: "q" });
const ART = {
  hogUp: { frames: HOG_UP, pal: GH_PAL }, hogUpSnow: { frames: HOG_UP_SNOW, ring: false, pal: GH_PAL },
  hog: { frames: HOG_WALK, pal: GH_PAL }, hogSnow: { frames: HOG_WALK_SNOW, ring: false, pal: GH_PAL },
  mound: { frames: MOUND_FRAMES, pal: GH_PAL },
  shadow: { frames: [SHADOW], ring: false, pal: GH_PAL },
  handler: { frames: HANDLER_FRAMES, pal: GH_PAL }, handlerSnow: { frames: HANDLER_SNOW, ring: false, pal: GH_PAL },
  scroll: { frames: SCROLL_FRAMES, pal: GH_PAL },
  lantern: { frames: [LANTERN], pal: GH_PAL },
  sprout: { frames: SPROUT, pal: GH_PAL }, stake: { frames: [STAKE], pal: GH_PAL },
  zed: { frames: [ZED], pal: GH_PAL },
  ...Object.fromEntries(FOLK_PALS.map((pal, i) => [`folk${i}`, { frames: FOLK_FRAMES, pal }])),
  folkSnow: { frames: FOLK_SNOW, ring: false, pal: GH_PAL },
  walker: { frames: WALKER, pal: FOLK_PALS[0] }, walkerSnow: { frames: WALKER_SNOW, ring: false, pal: GH_PAL },
};
// A sprite's size on screen (scale 2, the outline one pixel each side),
// from the art alone: the burrow's geometry needs no painting.
const sizeOf = (k) => { const f = ART[k].frames[0], b = ART[k].ring === false ? 0 : 2; return { w: (f[0].length + b) * 2, h: (f.length + b) * 2 }; };
const sprites = lazyArt(ART);

// ---- the story (pure; the unit tests check it)
// The forecast from the sky alone: a clear or partly cloudy sky (a clear
// night's state and the windy states included) → a shadow, six more weeks of
// winter; any other sky → no shadow, an early spring. plan() says when it is
// asked (dawn, morning, afternoon), so dawn and morning always agree.
function forecast(ctx) {
  return ctx.family === "clear" || ctx.family === "partly" ? "winter" : "spring";
}
// The scene of a sequence, from the phase and the small hours:
//   wait (small hours: the crowd with lanterns), ceremony (dawn, morning: the
//   verdict), day (afternoon: its own day and a replay of the verdict; dusk:
//   its own day, no verdict, a yawn and to bed), sleep (the evening).
// side: the way its shadow falls (away from the morning or afternoon sun).
function plan(ctx) {
  const fog = ctx.family === "fog";
  if (ctx.phase === "night") {
    return ctx.rising === true
      ? { scene: "wait", crowd: true, handlers: false, lamps: true, verdict: null }
      : { scene: "sleep", crowd: false, handlers: false, lamps: false, verdict: null };
  }
  if (ctx.phase === "dawn" || ctx.phase === "morning") {
    return { scene: "ceremony", crowd: true, handlers: true, lamps: ctx.phase === "dawn" || fog, verdict: forecast(ctx), side: 1 };
  }
  const dusk = ctx.phase === "dusk";
  return { scene: "day", crowd: false, handlers: false, lamps: fog, verdict: dusk ? null : forecast(ctx), side: -1, dusk };
}
const wetOf = (ctx) => !!ctx && (ctx.family === "rain" || ctx.family === "storm");
const snowOf = (ctx) => !!ctx && ctx.family === "snow";

// ---- the burrow (one card): geometry inside its box
const BURROW_H = 64, CROWD_H = 60, CLIP_H = 26, HIDE = 30, PEEK = 15, SHADOW_OP = 0.8;
// Where everything stands in a burrow box of w × h px (pure): the mound
// centred, the hole's window, the handlers a step away on either side in any
// weather, the umbrella hand of the right-hand handler and the shadow.
function burrowAt(box) {
  const M = sizeOf("mound"), U = sizeOf("hogUp"), H = sizeOf("handler"), Sh = sizeOf("shadow");
  const mx = Math.round(box.w / 2 - M.w / 2), my = box.h - M.h, rimY = my + 6, hx = mx + 31, hy = box.h - H.h;
  // a step away; in the dry, with room, far enough out for the shadow to lie
  // clear between the mound and his shoes (in rain he stays close, to reach
  // the hole with his umbrella)
  const gap = wetOf(box.ctx) ? 4 : Math.max(4, Math.min(48, Math.floor((box.w - M.w) / 2 - H.w - 2)));
  const ax = mx - H.w - gap, bx = mx + M.w + gap;
  return {
    mx, my, rimY, hx, clipX: hx - Math.round(U.w / 2), clipW: U.w, ax, bx, hy, hw: H.w, hh: H.h,
    hand: [bx + 4, hy + 22], // the umbrella hand of the right-hand handler (facing left)
    shadowAt: (side) => [side > 0 ? mx + M.w - 10 : mx - Sh.w + 10, box.h - Sh.h],
  };
}
function drawBurrow(box) {
  const S = sprites(), D = box.data, k = burrowAt(box), ctx = box.ctx || {}, wet = wetOf(ctx), snow = snowOf(ctx);
  const HD = S.handler;
  let html = "";
  // the handlers behind the mound's edges, the lantern's glow under everything
  const mouths = [];
  if (D.handlers) {
    const aF = wet ? HOLD : D.aF, bF = wet ? HOLD : D.bF;
    if (D.lamp && !wet) html += glowHtml(40, k.bx + 6, k.hy + 37);
    html += frameHtml(HD, aF, k.ax, k.hy, { attrs: 'data-k="a"', foot: true });
    if (snow) html += frameHtml(S.handlerSnow, aF, k.ax, k.hy, { attrs: 'data-look="snow"' });
    html += frameHtml(HD, bF, k.bx, k.hy, { attrs: 'data-k="b"', foot: true, flip: true });
    if (snow) html += frameHtml(S.handlerSnow, bF, k.bx, k.hy, { attrs: 'data-look="snow"', flip: true });
    if (wet) {
      const um = sharedArt().umbrella;
      html += imgHtml(um, k.ax + 22 - 18, k.hy + 22 - 36, { attrs: 'data-look="umbrella"' });
      // the other one held out from where he stands, tilted over the hole
      html += imgHtml(um, k.hand[0] - 18, k.hand[1] - 36, { attrs: 'data-look="umbrella" data-k="over"', style: "transform-origin:18px 36px;transform:rotate(-52deg)" });
    } else {
      if (D.lamp) html += imgHtml(S.lantern, k.bx + 1, k.hy + 30, { attrs: 'data-k="lantern"' });
      if (aF === READ && D.scroll >= 0) html += frameHtml(S.scroll, D.scroll, k.ax + 14, k.hy + 16, { attrs: 'data-k="scroll"' });
    }
    mouths.push([box.x + k.ax + 16, box.y + k.hy + 20], [box.x + k.bx + HD.w - 16, box.y + k.hy + 20]);
  }
  // the mound, its shadow lying on the card beside it, the groundhog in its clipped window at the hole's mouth
  html += frameHtml(S.mound, snow ? 1 : 0, k.mx, k.my, { attrs: 'data-k="mound"' });
  const [sx, sy] = k.shadowAt(D.side);
  html += frameHtml(S.shadow, 0, sx, sy, { attrs: 'data-k="shadow"', flip: D.side < 0, style: `opacity:${D.shadow}` });
  html += `<div data-k="hole" style="position:absolute;left:${k.clipX}px;top:${k.rimY - CLIP_H}px;width:${k.clipW}px;height:${CLIP_H}px;overflow:hidden">`
    + `<div data-k="hog" style="position:absolute;left:0;top:0;width:${k.clipW}px;height:${S.hogUp.h}px;transform:translateY(${D.hogY}px)">`
    + frameHtml(S.hogUp, D.hogF, 0, 0, { attrs: 'data-k="hogf"' })
    + (snow ? frameHtml(S.hogUpSnow, D.hogF, 0, 0, { attrs: 'data-k="hogs" data-look="snow"' }) : "") + "</div></div>";
  if (D.sprout) html += frameHtml(S.sprout, D.sprout - 1, k.mx + 6, k.my - S.sprout.h + 12, { attrs: 'data-k="sprout"', foot: true });
  if (D.stake) html += imgHtml(S.stake, Math.max(0, k.mx - S.stake.w + 6), box.h - S.stake.h, { attrs: 'data-k="stake"' });
  box.el.innerHTML = html;
  box.mouths = mouths;
  box.hole = [box.x + k.hx, box.y + k.rimY];
}
function burrowFor(run) {
  if (run.ghBurrow && !run.ghBurrow.dead) return run.ghBurrow;
  const c = pickCard(DECOR.forDecor(run.owner), 150, { room: BURROW_H });
  if (!c) return null;
  return (run.ghBurrow = run.decorate({
    id: "burrow", zone: "top", inset: 6, sink: 2, h: BURROW_H,
    data: { el: c.el, cx: c.left + c.width / 2, hogY: HIDE, hogF: SIT, shadow: 0, side: 1, handlers: false, aF: STAND, bF: STAND, scroll: -1, lamp: false, sprout: 0, stake: false },
    pick: (cards, d) => cards.filter((k) => k.el === d.data.el),
    draw: drawBurrow,
    grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700, easing: "ease-out" }),
  }));
}
const part = (d, key) => { const box = firstBox(d); return box ? box.el.querySelector(`[data-k="${key}"]`) : null; };
// Set the burrow's state; redraw it (changes that need no animation).
function setBurrow(d, o) {
  if (!d || d.dead) return;
  Object.assign(d.data, o);
  DECOR.redraw(d);
}
// The groundhog to y px down its hole (0 out, PEEK its eyes over the rim, HIDE gone) in ms.
function hogTo(run, d, y, ms, easing = "ease-out") {
  const from = d.data.hogY, el = part(d, "hog");
  d.data.hogY = y;
  if (!el) return run.sleep(ms);
  el.style.transform = `translateY(${y}px)`;
  run.fx(el, [{ transform: `translateY(${from}px)` }, { transform: `translateY(${y}px)` }], { duration: ms, easing });
  return run.sleep(ms);
}
function hogFrame(d, f) {
  d.data.hogF = f;
  const S = sprites();
  setFrame(part(d, "hogf"), S.hogUp, f);
  setFrame(part(d, "hogs"), S.hogUpSnow, f);
}
// Still out from the last sequence (a spring verdict): a short duck down first.
function duck(run, d) {
  if (d.data.hogY >= HIDE) return true;
  hogFrame(d, SIT);
  return hogTo(run, d, HIDE, 350, "ease-in");
}
function pose(d, who, f) {
  d.data[who === "a" ? "aF" : "bF"] = f;
  DECOR.redraw(d);
}
function shadowTo(run, d, to, ms) {
  const from = d.data.shadow, el = part(d, "shadow");
  d.data.shadow = to;
  if (!el) return;
  el.style.opacity = String(to);
  run.fx(el, [{ opacity: from }, { opacity: to }], { duration: ms, easing: "ease-in-out" });
}
// A little puff at the hole's mouth: earth when it dives in, drops when it shakes off rain.
function holePuff(run, d, colour, n = 6) {
  const box = firstBox(d);
  if (box && box.hole) puff(run, box.hole[0], box.hole[1] - 4, { parent: d.g, n, spread: 24, colour });
}
// "Z"s floating up from the hole for ms (asleep), one every 2–3 s.
async function snore(run, d, ms, cold) {
  const end = performance.now() + ms;
  while (performance.now() < end) {
    const box = firstBox(d);
    if (box) {
      const k = burrowAt(box);
      rise(run, box.el, sprites().zed, k.hx + 4, k.rimY - 4, { dx: 8 + Math.random() * 6, up: 24, ms: 2400 });
      if (cold && box.hole) breath(run, box.hole[0], box.hole[1] - 2, { parent: d.g });
    }
    if (!(await run.sleep(2000 + Math.random() * 1000))) return false;
  }
  return true;
}
// Out after a spring verdict, for ms: it sits by the sprout, looks at it,
// stretches now and then; it does not go back down.
async function stayOut(run, d, ms) {
  const end = performance.now() + ms;
  let i = 0;
  while (performance.now() < end) {
    const f = [DOWN, SIT, STRETCH, SIT][i++ % 4];
    hogFrame(d, f);
    if (!(await run.sleep(f === STRETCH ? 800 : 1100 + Math.random() * 600))) return false;
  }
  hogFrame(d, SIT);
  return true;
}

// ---- the crowd (other cards)
function drawCrowd(box) {
  const S = sprites(), D = box.data, ctx = box.ctx || {}, wet = wetOf(ctx), snow = snowOf(ctx), g = D.groups.find((x) => x.el === box.card.el);
  if (!g) return;
  const um = wet ? sharedArt().umbrella : null, faceRight = box.card.left + box.card.width / 2 < D.cx;
  let html = "";
  const mouths = [];
  g.people.forEach((m, j) => {
    const sp = S[`folk${m.kind}`], x = Math.round(m.frac * Math.max(0, box.w - sp.w)), y = box.h - sp.h, flip = !faceRight;
    const f = folkFrame(D, j, wet);
    const hx = (px) => (flip ? sp.w - px : px); // a point of the sprite as drawn
    if (f === F_LAMP) html += glowHtml(34, x + hx(21), y + 35); // a glow only with a lantern in hand
    html += frameHtml(sp, f, x, y, { attrs: `data-p="${j}"`, flip, foot: true });
    if (snow) html += frameHtml(S.folkSnow, f, x, y, { attrs: 'data-look="snow"', flip });
    if (um) html += imgHtml(um, x + hx(18) - 18, y + 22 - 36, { attrs: 'data-look="umbrella"' });
    mouths.push([box.x + x + hx(14), box.y + y + 22]);
  });
  box.el.innerHTML = html;
  box.mouths = mouths;
}
// A townsperson's frame: lanterns (or standing) while waiting; after the
// forecast, signs and groans for winter, signs and cheers for spring; under
// umbrellas in rain (they cheer with a hop instead).
function folkFrame(D, j, wet) {
  if (wet) return F_HOLD;
  if (D.react === "winter") return j % 2 ? F_GROANS : F_SNOWSIGN;
  if (D.react === "spring") return j % 2 ? F_CHEERS : F_SPROUTSIGN;
  return D.lamp ? F_LAMP : F_STAND;
}
function crowdFor(run, burrow) {
  const was = run.ghCrowd;
  if (was && !was.dead && !was.leaving) return was;
  const own = burrow && burrow.data.el, cx = burrow ? burrow.data.cx : innerWidth / 2;
  const cards = upperCards(DECOR.forDecor(run.owner), 100, 0.9).filter((c) => c.el !== own).slice(0, 3);
  if (!cards.length) return null;
  const groups = cards.map((c, i) => {
    const n = c.width >= 230 ? 3 : 2;
    return { el: c.el, people: Array.from({ length: n }, (_, j) => ({ kind: (i + j) % 3, frac: (j + 0.5) / n + (Math.random() - 0.5) * 0.12 })) };
  });
  return (run.ghCrowd = run.decorate({
    id: "crowd", zone: "top", inset: 8, sink: 2, h: CROWD_H,
    data: { groups, cx, lamp: false, react: null },
    keep: () => plan(run.ctx()).crowd,
    pick: (list, d) => list.filter((c) => d.data.groups.some((x) => x.el === c.el)),
    draw: drawCrowd,
    grow: (box) => box.el.querySelectorAll("[data-p]").forEach((el, j) => run.fx(el, [{ transform: "translateY(-10px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }],
      { duration: 520, delay: (box.i * 3 + j) * 140, easing: "ease-out", fill: "backwards" })),
  }));
}
// Hops in the crowd (a cheer, or stamping in the cold before dawn).
function hops(run, d, share = 1, h = 8) {
  for (const box of boxesOf(d)) box.el.querySelectorAll("[data-p]").forEach((el, j) => {
    if (Math.random() > share) return;
    run.fx(el, [{ transform: "translateY(0)" }, { transform: `translateY(-${h}px)`, offset: 0.4 }, { transform: "translateY(0)" }], { duration: 420, delay: j * 90 + Math.random() * 200, easing: "ease-out" });
  });
}
// Breath in the freezing band, sweat in the heat: from the people of the
// given decorations now and then, until st.on is false.
async function ambient(run, ctx, decos, st) {
  const look = LOOKS.of(ctx);
  if (!look.breath && !look.sweat) return;
  while (st.on && (await run.sleep(900 + Math.random() * 700))) {
    const list = decos.filter((d) => d && !d.dead).flatMap((d) => boxesOf(d).flatMap((b) => (b.mouths || []).map((m) => [d, m])));
    if (!list.length) continue;
    const [d, m] = list[Math.floor(Math.random() * list.length)];
    if (look.breath) breath(run, m[0], m[1], { parent: d.g });
    else sweat(run, m[0], m[1] - 6, { parent: d.g });
  }
}

// ---- walkers on the cards
// o.sleepy: slow, with a "Z" now and then over its head (the evening, when
// no card can hold the burrow).
function walk(run, ctx, who, o = {}) {
  const S = sprites(), look = LOOKS.of(ctx), { sleepy, ...rest } = o;
  run.ghSide = -(run.ghSide || -1);
  if (who === "hog") {
    return cardPass(run, {
      sprite: S.hog, name: "groundhog", side: run.ghSide, look, ...(sleepy ? { speed: 34, cycle: 720 } : {}), ...rest,
      dress: (el) => {
        LOOKS.dress(run, el, look, { strips: { snow: S.hogSnow }, mouth: [16, 10], brow: [12, 6] });
        if (sleepy) follow(run, el, (pos) => rise(run, run.stage, S.zed, pos.x + pos.d * 10, pos.top + 2, { dx: 6 * pos.d, up: 22, ms: 2200 }), 1700);
      },
    });
  }
  return cardPass(run, {
    sprite: S.walker, name: "townsperson", side: run.ghSide, look, ...rest,
    dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.walkerSnow }, umbrella: [0, -20], glow: 64, mouth: [9, 10] }),
  });
}

// ---- the scenes
// The forecast at the mouth of the burrow: it comes up, looks down, and
// either sees its shadow (a startle, back in, the shadow fading as it drops)
// or not (a stretch; it stays out).
async function lookForShadow(run, ctx, d, p, o = {}) {
  const wet = wetOf(ctx);
  if (!(await duck(run, d))) return false;
  setBurrow(d, { side: p.side, shadow: 0, hogF: SIT, hogY: HIDE });
  if (!(await hogTo(run, d, PEEK, 900)) || !(await run.sleep(1100))) return false;
  if (!(await hogTo(run, d, 0, 600))) return false;
  if (wet) holePuff(run, d, "#9ad0ff", 8);
  if (o.out) o.out();
  if (!(await run.sleep(1100))) return false;
  hogFrame(d, DOWN);
  if (p.verdict === "winter") {
    shadowTo(run, d, SHADOW_OP, 900);
    if (!(await run.sleep(1600))) return false;
    hogFrame(d, STARTLE);
    if (!(await run.sleep(450))) return false;
    holePuff(run, d, "#8b5a2e");
    shadowTo(run, d, 0, 300);
    if (!(await hogTo(run, d, HIDE, 300, "ease-in"))) return false;
    hogFrame(d, SIT);
  } else {
    if (!(await run.sleep(1300))) return false;
    for (let i = 0; i < 2; i++) {
      hogFrame(d, STRETCH);
      if (!(await run.sleep(800))) return false;
      hogFrame(d, SIT);
      if (!(await run.sleep(450))) return false;
    }
  }
  return true;
}
// The sprout grows on the mound (spring); the snowflake stake goes in beside it (winter).
async function verdictProp(run, d, verdict) {
  if (verdict === "winter") {
    setBurrow(d, { stake: true, sprout: 0 });
    const el = part(d, "stake");
    if (el) run.fx(el, [{ transform: "translateY(-10px)", opacity: 0 }, { transform: "translateY(0)", opacity: 1 }], { duration: 500, easing: "ease-in" });
  } else if (!d.data.sprout || d.data.stake) {
    setBurrow(d, { sprout: 1, stake: false });
    const el = part(d, "sprout");
    if (el) run.fx(el, [{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 500, easing: "ease-out" });
    if (!(await run.sleep(700))) return false;
    setBurrow(d, { sprout: 2 });
  }
  return true;
}

// Dawn and morning: the handlers wait by the mound, the crowd on its cards.
async function ceremony(run, ctx, p, d, crowd) {
  const wet = wetOf(ctx), st = { on: true };
  if (!(await duck(run, d))) return;
  setBurrow(d, { handlers: true, aF: STAND, bF: STAND, scroll: -1, lamp: p.lamps, sprout: 0, stake: false, shadow: 0, hogY: HIDE, hogF: SIT });
  if (crowd) setBurrow(crowd, { lamp: p.lamps, react: null });
  ambient(run, ctx, [d, crowd], st);
  try {
    if (!(await run.sleep(1400))) return;
    if (!wet) {
      pose(d, "a", TIP);
      if (!(await run.sleep(1000))) return;
      pose(d, "a", STAND);
      pose(d, "b", LISTEN); // he leans in to listen, a step away
    }
    if (!(await lookForShadow(run, ctx, d, p, { out: () => !wet && pose(d, "b", STAND) }))) return;
    if (!wet) setBurrow(d, { aF: READ, scroll: p.verdict === "winter" ? SCROLL_SNOW : SCROLL_SPROUT });
    if (crowd) {
      setBurrow(crowd, { react: p.verdict });
      if (p.verdict === "spring") hops(run, crowd, 1, 10);
    }
    const spring = p.verdict === "spring";
    if (spring && !(await verdictProp(run, d, "spring"))) return;
    // winter: back in, the shadow gone with it; spring: it stays out to the end
    if (!(await (spring ? stayOut(run, d, 4200) : run.sleep(4200)))) return;
    setBurrow(d, { aF: STAND, scroll: -1 });
    if (crowd) setBurrow(crowd, { react: null });
    await (spring ? stayOut(run, d, 1600) : run.sleep(1600));
  } finally {
    st.on = false;
  }
}
// The small hours: the groundhog still asleep, the crowd waiting with
// lanterns and stamping in the cold, a latecomer walks over the cards.
async function waiting(run, ctx, p, d, crowd) {
  const st = { on: true };
  if (!(await duck(run, d))) return;
  setBurrow(d, { handlers: false, sprout: 0, stake: false, shadow: 0, hogY: HIDE });
  if (crowd) setBurrow(crowd, { lamp: true, react: null });
  ambient(run, ctx, [crowd], st);
  const stamp = (async () => { while (st.on && (await run.sleep(2600 + Math.random() * 1600))) if (crowd) hops(run, crowd, 0.4, 4); })();
  try {
    const z = snore(run, d, 16000, ctx.band === "freezing");
    if (await run.settle(1500)) await walk(run, ctx, "townsperson", { speed: 55 });
    await z;
  } finally {
    st.on = false;
    stamp.catch(() => {});
  }
}
// The afternoon: it goes about its day over the cards, then comes back and
// looks again in today's sky (a snowflake stake when it dives back in; on a
// spring verdict it stays out by the sprout).
async function ownDay(run, ctx, p, d) {
  if (!(await duck(run, d))) return;
  setBurrow(d, { handlers: false, shadow: 0, hogY: HIDE, hogF: SIT, lamp: false });
  if (await run.settle(1500)) await walk(run, ctx, "hog");
  if (!(await run.sleep(800)) || !(await lookForShadow(run, ctx, d, p))) return;
  if (!(await verdictProp(run, d, p.verdict))) return;
  if (p.verdict === "winter") await run.sleep(2600);
  else await stayOut(run, d, 6000);
}
// Dusk: a slow last walk, then up at the hole for a look round, a yawn or
// two, and down to bed (no verdict at dusk).
async function bedtime(run, ctx, p, d) {
  if (!(await duck(run, d))) return;
  setBurrow(d, { handlers: false, shadow: 0, hogY: HIDE, hogF: SIT, lamp: false });
  if (await run.settle(1500)) await walk(run, ctx, "hog", { speed: 45, cycle: 620 });
  if (!(await run.sleep(800)) || !(await hogTo(run, d, PEEK, 900)) || !(await run.sleep(900))) return;
  if (!(await hogTo(run, d, 0, 700))) return;
  if (wetOf(ctx)) holePuff(run, d, "#9ad0ff", 8);
  for (const [f, ms] of [[SIT, 900], [YAWN, 1000], [SIT, 700], [YAWN, 1000], [SIT, 500]]) {
    hogFrame(d, f);
    if (!(await run.sleep(ms))) return;
  }
  if (!(await hogTo(run, d, HIDE, 1600, "ease-in-out"))) return;
  await snore(run, d, 4000, ctx.band === "freezing");
}
// The evening: the burrow alone, Zs from the hole.
async function asleep(run, ctx, p, d) {
  if (!(await duck(run, d))) return;
  setBurrow(d, { handlers: false, shadow: 0, hogY: HIDE, lamp: false });
  await snore(run, d, 14000, ctx.band === "freezing");
}

// ---- one sequence
async function groundhogDay(run, ctx) {
  const p = plan(ctx), d = burrowFor(run);
  // the crowd's cards come after the burrow's; retired by `keep` when its phase is over
  const crowd = p.crowd ? crowdFor(run, d) : null;
  if (!d || !firstBox(d)) {
    // no card for the burrow: a walker along the cards or the bottom edge
    // (in the evening a sleepy groundhog, "Z"s over its head)
    if (await run.settle(1500)) {
      if (p.scene === "sleep") await walk(run, ctx, "hog", { sleepy: true });
      else await walk(run, ctx, p.scene === "day" ? "hog" : "townsperson");
    }
    return;
  }
  if (p.scene === "ceremony") await ceremony(run, ctx, p, d, crowd);
  else if (p.scene === "wait") await waiting(run, ctx, p, d, crowd);
  else if (p.scene === "day") await (p.dusk ? bedtime : ownDay)(run, ctx, p, d);
  else await asleep(run, ctx, p, d);
}

defineSeason({
  id: "groundhog-day-us",
  name: "Groundhog Day",
  since: "0.2.6",
  about: "On 2 February a groundhog comes out of its burrow to judge the season. If it sees its shadow, there are six more weeks of winter; if not, spring comes early.",
  cultures: ["usa"],
  date: DATE.fixed(2, 2),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: groundhogDay,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "morning" },
    decor: { name: "the burrow", id: "burrow", min: 1 },
  },
  internals: {
    ART, HOG_UP, HOG_WALK, MOUND_FRAMES, SHADOW, HANDLER_FRAMES, SCROLL_FRAMES, FOLK_FRAMES, WALKER, SPROUT, STAKE, ZED,
    forecast, plan, folkFrame, burrowAt, sizeOf, SIT, DOWN, STARTLE, STRETCH, YAWN, SCROLL_SNOW, SCROLL_SPROUT,
    F_LAMP, F_CHEERS, F_GROANS, F_SNOWSIGN, F_SPROUTSIGN, F_HOLD, HIDE, PEEK,
  },
});
} // end of the show's own code
}

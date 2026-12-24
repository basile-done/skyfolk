// Skyfolk 0.3.2, show file "memorial-day-us": built from src/seasons/memorial-day-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.2";
export const id = "memorial-day-us";
export const helpers = ["diary"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, blank, blankCost, bob, boxesOf, breath, castPass, defineSeason, diaryMark, diaryOf, dots, fadeFrame, firstBox, fr, frameHtml, grid, lazyArt, line, mirror, out, ownCard, pickCard, px, shadesOn, shown, snowTop, spotNeed, windOf } = K;
{ // the show's own code
// memorial-day-us: Memorial Day (United States), the last Monday in May: a quiet scene on one card, a flagpole and plain headstones with small flags and flowers; a visitor runs the flag up at dawn and at once lowers it to half-staff, plants a small flag, lays flowers and pins a red poppy in the morning, raises the flag to the top at solar noon, stands quiet with another in the afternoon and takes the flag down at dusk; at night only the flowers
//
// A day of mourning: the visitor is the character, and nothing here is
// cheerful. No weapons, salutes, uniforms, coffin, words or signs on a stone,
// music or food. The only flag is the United States flag, the rows
// independence-day-us draws, small and upright, never on the ground.
//
// One day, no lead-up or afterglow:
//   small hours, night  no pole, no grave flags: the headstones and flowers
//              (before dawn the nearest stone has none yet).
//   dawn       once a date: the visitor carries the flag to the pole, runs it
//              to the top and at once lowers it to half-staff. Then quiet
//              visits.
//   morning    half-staff. The visitor plants a small flag by the nearest bare
//              headstone, lays flowers and pins a paper poppy to the coat; a
//              later window's visitor does the next bare stone, if there is
//              one. What was laid stays for the date. Then quiet visits.
//   noon       (ctx.noon, the hour after solar noon) once a date the flag
//              goes from half-staff to the top, where the date has seen it
//              at half; a page opened in this hour finds it at the top
//              already, from the first frame. Then quiet visits.
//   afternoon  top. Once a date two people stop what they are doing and stand
//              quiet. Then quiet visits.
//   dusk       once a date the visitor lowers the flag and takes it away.
// The card's diary keeps where the flag was last seen and what was laid on the
// graves (helpers/diary.js), so a repeated sequence never drops a flag that
// has been raised and never empties a grave; and the card the scene stands
// on, so the pole and the graves stay in their place from window to window.
// Weather: rain and storms bring an umbrella, held over the flowers at a
// stone; flags are still in rain and wave faster in wind and storms; snow on
// the stones and the visitor; breath in a frost, dark glasses in dry heat.
// No hurry and no slip.
// Without a card to stand on, the same scene stands at the bottom of the
// screen.

// ---- art
const MD_PAL = {
  ...PAL,
  R: "#b22234", B: "#3c3b6e", W: "#f2f2f2", // the flag, as independence-day-us
  q: "#39415a", m: "#6a5546", T: "#40454f", // two coats, trousers
  H: "#dcdfda", h: "#a9afb2", // stone
  P: "#e27aa8", p: "#b79be0", c: "#a8b0b8", x: "#7d828a", // pink and lilac flowers, the pole, its foot
  z: "#2b3354", Z: "#4a5680", // the umbrella
};

// The flag, 8 × 7 (independence-day-us's rows), and on its stick.
const FLAG = ["BnBnRRRR", "BBBBWWWW", "BnBnRRRR", "BBBBWWWW", "RRRRRRRR", "WWWWWWWW", "RRRRRRRR"];
const HAND_FLAG = [...FLAG.map((r) => "k" + r), ...Array(5).fill("k........")];
// Waving: the fly half one pixel lower (from column `from`).
const ripple = (rows, from) => {
  const w = rows[0].length, g = blank(w, rows.length + 1).map((r) => [...r]);
  rows.forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") g[y + (x >= from ? 1 : 0)][x] = ch; }));
  return g.map((r) => r.join(""));
};
const POLE_FLAG = [[...FLAG, "........"], ripple(FLAG, 4)];
const GRAVE_FLAG = [[...HAND_FLAG, "........."], ripple(HAND_FLAG, 5)];

// The visitor, 12 × 19, facing right. Frames: 0–3 walk, 4–5 walk with a hand
// held out, 6 stand, 7 hand held out, 8 stooping, 9 head bowed, 10 hand on
// the chest, 11 hand raised to the line. The head and body never bob, so
// what is pinned on stays in the hand.
const HEAD = ["....bbbb....", "...bbbbbb...", "...bsssks...", "...bssssss..", "....sssss...", ".....ss....."];
const ARMS = ["...qqqqqq...", "..qqqqqqqq..", "..qqqqqqqq..", "..qqqqqqqq..", "..qqqqqqqq..", "..sqqqqqqs.."];
const HIPS = ["...TTTTTT...", "...TTTTTT...", "...TTT.TTT.."];
const LEGS = {
  stride: ["...TT..TT...", "..TT....TT..", "..TT....TT..", ".kkk....kkk."],
  pass: ["....TTTT....", "....TTTT....", "....TTTT....", "....kkkkk..."],
  stand: ["...TT..TT...", "...TT..TT...", "...TT..TT...", "...kkk.kkk.."],
};
const body = (arms, legs) => [...HEAD, ...arms, ...HIPS, ...LEGS[legs]];
const OUT_ARMS = fr(ARMS, { 3: "..qqqqqqqqqs", 5: "..sqqqqqq..." });
const CHEST_ARMS = fr(ARMS, { 2: "..qqqqsqqq..", 5: "..sqqqqqq..." });
const REACH_ARMS = fr(ARMS, { 0: "...qqqqqq..s", 1: "..qqqqqqqqq.", 5: "..sqqqqqq..." });
const STOOP = [
  "............", "............", "............", "............",
  "......bbbb..", ".....bbbbbb.", ".....bsssss.", "...qqbssssss", "..qqqqqsss..", ".qqqqqqqq...", ".qqqqqqqqq..",
  ".qqqqTTqqqq.", ".sqTTTTTqqq.", "..TTTTTT.qq.", "..TTTTTTTqq.", "..TT..TTT.qq", "..TT...TT..s", "..TT...TT...", ".kkk...kkk..",
];
const BOW = [
  "............", "............", ".....bbbb...", "....bbbbbbb.", "....bbbssss.", "....bbsssss.",
  "...qqqsssss.", "..qqqqqsss..", "..qqqqqqqq..", "..qqqqqqqq..", "..qqqqqqqq..", "..qqqqqqss..",
  ...HIPS, ...LEGS.stand,
];
const VISITOR = [
  body(ARMS, "stride"), body(ARMS, "pass"), body(ARMS, "stride"), body(ARMS, "pass"),
  body(OUT_ARMS, "stride"), body(OUT_ARMS, "pass"),
  body(ARMS, "stand"), body(OUT_ARMS, "stand"), STOOP, BOW, body(CHEST_ARMS, "stand"), body(REACH_ARMS, "stand"),
];
const F = { CARRY: 4, STAND: 6, OUT: 7, STOOP: 8, BOW: 9, CHEST: 10, REACH: 11 };
const sub = (rows, map) => rows.map((r) => [...r].map((ch) => map[ch] || ch).join(""));
const OTHER = VISITOR.map((f) => sub(f, { q: "m", b: "c" })); // the second person of the pause: grey hair, a brown coat
// The paper poppy on the coat, on the outlined grid of each frame.
const POPPY_DOTS = (x, y) => [[x, y - 1, "r"], [x - 1, y, "r"], [x, y, "k"], [x + 1, y, "r"], [x, y + 1, "r"]];
const POPPY_COAT = VISITOR.map((_, i) => dots(blank(14, 21), POPPY_DOTS(...(i === F.STOOP ? [6, 11] : i === F.BOW ? [8, 10] : [8, 9]))));
const POPPY = [".r.", "rkr", ".r."];

// A plain rounded headstone with grass at its foot (no words, no signs), and
// cut flowers laid there (no kind is fixed).
const STONE = [
  "....HHHH....", "..HHHHHHHh..", ".HHHHHHHHHh.", ".HHHHHHHHHh.", ".HHHHHHHHHh.", ".HHHHHHHHHh.", ".HHHHHHHHHh.", ".HHHHHHHHHh.",
  ".HHHHHHHHHh.", ".HHHHHHHHHh.", ".HHHHHHHHHh.", ".HHHHHHHHHh.", ".HHHHHHHHHh.", ".HHHHHHHHHh.", "e.eeeeeeee.e",
];
const STONE_SNOW = ["....nnnn....", "..nnnnnnnn..", ".nnnnnnnnng.", ".ng.nng.nng."];
const FLOWERS = [".....nn...", ".PP.nyynpp", "PyyPennepy", "eePPeeeeee"];
const POLE = [".yy.", "yyyy", ".yy.", ...Array(34).fill("acc."), ".cc.", "xxxx", "xxxx"];
// The umbrella held upright, and held out tilted over the flowers (its
// handle's end at the bottom left, in the hand).
const CANOPY = ["......zzzz......", "...zzzZZZZzzz...", ".zzZZZZZZZZZZzz.", "zZZZZZZZZZZZZZZz", "zzzzzzzzzzzzzzzz", "z..z..z..z..z..z"];
const UMB_UP = [".....zzzz.....", "..zzzZZZZzzz..", ".zZZZZZZZZZZz.", "zZZZZZZZZZZZZz", "zzzzzzzzzzzzzz", "z..z..zz..z..z", ...Array(10).fill(".......k......")];
const UMB_OVER = [...CANOPY, ".......k........", "......k.........", "......k.........", ".....k..........", "....k...........", "...k............", "..k.............", ".k..............", "k..............."];

// Snow on the head, inside its outline (which stays: a white card is behind it).
const sceneSnow = (frames) => snowTop(frames, { maxRow: 2, rel: true });
const eyes = (frames) => shadesOn(frames, (f) => { const y = f.findIndex((r) => /s+ks/.test(r)); return y < 0 ? null : [y, f[y].indexOf("k") - 3, f[y].indexOf("k")]; });

const ART = {
  visitor: { frames: VISITOR, pal: MD_PAL }, visitorSnow: { frames: sceneSnow(VISITOR), ring: false, pal: MD_PAL }, visitorShades: { frames: eyes(VISITOR), ring: false, pal: MD_PAL },
  other: { frames: OTHER, pal: MD_PAL }, otherSnow: { frames: sceneSnow(OTHER), ring: false, pal: MD_PAL }, otherShades: { frames: eyes(OTHER), ring: false, pal: MD_PAL },
  poppyCoat: { frames: POPPY_COAT, ring: false }, poppy: { frames: [POPPY] },
  flag: { frames: POLE_FLAG, pal: MD_PAL }, flagHeld: { frames: [POLE_FLAG[0]], pal: MD_PAL }, flagHeldLeft: { frames: [mirror(POLE_FLAG[0])], pal: MD_PAL },
  graveFlag: { frames: GRAVE_FLAG, pal: MD_PAL }, graveFlagHeld: { frames: [GRAVE_FLAG[0]], pal: MD_PAL },
  stone: { frames: [STONE], pal: MD_PAL }, stoneSnow: { frames: [STONE_SNOW] },
  flowers: { frames: [FLOWERS], pal: MD_PAL },
  pole: { frames: [POLE], pal: MD_PAL },
  umbUp: { frames: [UMB_UP], pal: MD_PAL }, umbOver: { frames: [UMB_OVER], pal: MD_PAL },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
// The beats of a phase: `opener` is the one the date sees once (the morning's
// tending: once for each bare stone), `scene` what follows it. In the afternoon the
// opener is the raising, which plays only in the hour after solar noon. st:
// what the date has seen ({ at }, the diary's); in that hour the raising opens
// only where the date has seen the flag at half-staff, so a page opened then
// (nothing seen) plays visits alone, the flag already at the top.
function plan(ctx, st = {}) {
  const ph = ctx.phase, noon = ctx.noon === true;
  if (ph === "night") return { scene: "flowers" };
  if (noon) return st.at === "half" ? { opener: "raise", scene: "visit" } : { scene: "visit" };
  if (ph === "afternoon") return { opener: "raise", scene: "pause" };
  if (ph === "dawn") return { opener: "lowering", scene: "visit" };
  if (ph === "morning") return { opener: "tend", scene: "visit" };
  return { opener: "lower", scene: "visit" }; // dusk
}
// Where the pole's flag stands as a sequence starts: "none" (not on the
// pole), "half" or "top". at: where the date last saw it ("half", "top",
// "gone": taken down at dusk; undefined: nothing yet, a page just opened).
function flagAt(ctx, at) {
  const ph = ctx.phase;
  if (ph === "night") return "none";
  if (ph === "dusk" && at === "gone") return "none";
  if (ctx.noon === true) return at === "half" ? "half" : "top"; // then raised; a page opened now finds it raised
  if (ph === "morning") return "half";
  if (ph === "dawn") return at === "half" ? "half" : "none"; // then run up
  return "top"; // the afternoon, and dusk until it is taken down
}
// What this sequence plays. D: what the date has seen ({ at, paused });
// tended: no stone is to be dressed now (toTend).
function beatOf(ctx, D = {}, tended) {
  const ph = ctx.phase, noon = ctx.noon === true;
  if (ph === "night") return "flowers";
  if (noon && D.at === "half") return "raise";
  if (!noon && ph === "dawn" && D.at !== "half") return "lowering";
  if (!noon && ph === "morning" && !tended) return "tend";
  if (!noon && ph === "afternoon" && !D.paused) return "pause";
  if (!noon && ph === "dusk" && D.at !== "gone") return "lower";
  return "visit";
}

// The graves the morning finds bare, nearest first: `laid` counts what the
// date has seen put on them, two steps a grave (the flag, then the flowers).
// 0 bare | 1 flag | 2 flag and flowers, of grave i.
const graveState = (L, laid, i) => (i >= bareOf(L) ? 2 : Math.max(0, Math.min(2, laid - 2 * i)));
const bareOf = (L) => (L.gap ? 2 : 1); // one more where the visitor can stand between the stones
const ALL = 9; // everything laid
// The grave to dress now, or -1: one begun is finished, else one a window
// (tended: this window has had its own).
const toTend = (L, laid, tended) => (laid >= 2 * bareOf(L) || (laid % 2 === 0 && tended) ? -1 : Math.floor(laid / 2));

// ---- the scene: one box, BOX_H px high; GROUND is the ground inside it
const BOX_H = 84, GROUND = 82, POLE_X = 27, STEP = 38, FIRST = 72, GAP = 30, MIN_CARD = 160;
// The flag's height over the ground (its top edge), px: at the top, at half
// the pole, and at the height of the visitor's hands.
const AT = { top: 78, half: 48, down: 26 };
const flagTop = (pos) => GROUND - AT[pos] - 2;
// The layout on a card w px wide: how many stones, how much walking room, the
// gap between the first two (where there is room to stand there), and the
// box's width. null: the card is too narrow.
function layout(cardW) {
  if (cardW < MIN_CARD) return null;
  const stones = cardW >= 240 ? 3 : 2, gap = stones > 2 ? GAP : 0, base = FIRST + (stones - 1) * STEP + gap + 34;
  const extra = Math.min(40, Math.floor(cardW - 8 - base));
  return { stones, gap, extra, w: base + extra };
}
const stickX = (L, i) => FIRST + L.extra + i * STEP + (i ? L.gap : 0); // a grave flag's stick
const POLE_SPOT = POLE_X - 10; // where the visitor works the line (their middle)
const FLAG_R = POLE_X + 20; // the right edge of the pole's flag
// The visitor's places at grave i (their middle, px in the box): `at`, where
// the flag is planted and the flowers laid (the hand reaches); `rest`, a step
// back, to stand or bow clear of the grave flag; `from`, where they come in:
// an umbrella over the head (16 px each side) is clear of the pole's flag.
function graveSpots(L, i) {
  const at = stickX(L, i) - 11, rest = at - 6;
  return { at, rest, from: i ? rest : Math.max(FLAG_R + 16, rest - 48) };
}
// How fast a flag waves, ms a ripple, by windOf (0: still).
const WAVE = [0, 1100, 460, 260];

// d: { stones, gap, extra, pole, flag: "none"|"down"|"half"|"top", laid (what
// is on the graves: graveState), flowersOnly (the night), snow, wind }
function drawScene(el, d) {
  const S = sprites(), at = (sp, x, y, o) => frameHtml(sp, 0, x, y, o);
  let h = "";
  if (d.pole) {
    h += at(S.pole, POLE_X - 6, GROUND - 2 * 40 - 2, { attrs: "data-pole" });
    if (d.flag !== "none") h += at(S.flag, POLE_X, flagTop(d.flag), { attrs: `data-flag data-at="${d.flag}"` });
  }
  for (let i = 0; i < d.stones; i++) {
    const x = stickX(d, i), g = graveState(d, d.laid, i), flag = !d.flowersOnly && g >= 1, flowers = g >= 2;
    h += `<div data-grave="${i}" data-flag-set="${flag ? 1 : 0}" data-flowers="${flowers ? 1 : 0}">`
      + at(S.stone, x + 6, GROUND - 2 * 15 - 2) + (d.snow ? at(S.stoneSnow, x + 6, GROUND - 2 * 15 - 4) : "")
      + (flag ? at(S.graveFlag, x - 3, GROUND - 2 * 13 - 2 + 2, { attrs: "data-grave-flag" }) : "")
      + (flowers ? at(S.flowers, x - 3, GROUND - 10, { attrs: "data-flower" }) : "") + "</div>";
  }
  el.innerHTML = h;
  const ms = WAVE[d.wind];
  if (ms) for (const [sel, sp] of [["[data-flag] img", S.flag], ["[data-grave-flag] img", S.graveFlag]]) {
    for (const img of el.querySelectorAll(sel)) img.animate([{ transform: "translateX(0px)" }, { transform: `translateX(${-2 * sp.w}px)` }], { duration: ms, easing: "steps(2)", iterations: Infinity, delay: -Math.random() * ms });
  }
}

// The card the scene stands on and its layout there: { c, L } or null. kept:
// the card it stood on last (its element). A blank spot for the whole scene
// comes first, then one for two stones on a wider card, then any card; the
// kept card goes first in each, while it is still there and fits.
const ROOM = 92, TWO_STONES = 184;
function placeOn(cards, kept, o = {}) {
  const roomy = (k) => k.width >= MIN_CARD && (k.room == null || k.room >= ROOM);
  const one = (list) => pickCard(list, MIN_CARD, { ...o, room: ROOM, spot: null }), pick = (list) => one(list.filter((k) => k.el === kept)) || one(list);
  for (const lay of [(k) => layout(k.width), (k) => layout(Math.min(k.width, TWO_STONES))]) {
    const c = pick(cards.filter((k) => roomy(k) && !blankCost(k, spotNeed({ w: lay(k).w, up: BOX_H - 2 }))));
    if (c) return { c, L: lay(c) };
  }
  const c = pick(cards.filter(roomy)) || pick(cards);
  return c && { c, L: layout(c.width) };
}

// The scene on a card, or at the bottom of the screen without one. →
// { d (its data), box() → { el, x, y, left } or null, set(data): at once,
// fade(data): by a cross-fade (the time of day or the weather has changed) }
const FADE = 1500;
function makeScene(run, data, D) {
  const place = placeOn(DECOR.forPass(run.owner), D.card, { own: ownCard(run) });
  const differs = (more) => Object.keys(more).some((k) => data[k] !== more[k]);
  if (place) {
    const { c, L } = place;
    Object.assign(data, { stones: L.stones, gap: L.gap, extra: L.extra });
    const deco = run.decorate({
      id: "memorial", zone: "centre-top", at: 0.5, w: L.w, h: BOX_H, inset: 4, sink: 2,
      data,
      pick: (cs) => cs.filter((k) => k.el === c.el),
      draw: (box) => drawScene(box.el, box.data),
      grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" }),
    });
    if (!deco.dead && firstBox(deco)) {
      D.card = c.el;
      return {
        d: data, fixed: false, deco,
        box: () => { const b = firstBox(deco); return b ? { el: b.el, x: b.x, y: b.y, left: b.card.l != null ? b.card.l : b.card.left } : null; },
        els: () => boxesOf(deco).map((b) => b.el),
        set: (more) => { if (differs(more)) { Object.assign(data, more); DECOR.redraw(deco); } },
        fade: (more) => { if (!differs(more)) return true; Object.assign(data, more); return fadeFrame(run, deco, (data.n || 0) + 1, FADE, "n"); },
      };
    }
    DECOR.remove(deco, false);
  }
  const L = layout(Math.min(300, innerWidth));
  Object.assign(data, { stones: L.stones, gap: L.gap, extra: L.extra });
  const el = document.createElement("div"), vw = innerWidth, vh = innerHeight, x = Math.round((vw - L.w) / 2), y = vh - BOX_H - 2;
  el.dataset.sfFixed = "";
  el.dataset.memorial = "";
  el.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${L.w}px;height:${BOX_H}px`;
  drawScene(el, data);
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" });
  return {
    d: data, fixed: true, vw, vh,
    box: () => ({ el, x, y, left: 0 }),
    els: () => [el],
    set: (more) => { if (differs(more)) { Object.assign(data, more); drawScene(el, data); } },
    fade: async (more) => {
      if (!differs(more)) return true;
      const old = el.cloneNode(true), o = { duration: FADE, easing: "ease-in-out" };
      delete old.dataset.memorial;
      el.before(old);
      Object.assign(data, more);
      drawScene(el, data);
      run.fx(el, [{ opacity: 0 }, { opacity: 1 }], o);
      run.fx(old, [{ opacity: 1 }, { opacity: 0 }], { ...o, fill: "forwards" });
      await run.sleep(FADE);
      old.remove();
      return !run.dead;
    },
  };
}
// Move the pole's flag to pos over ms (through the heights in `via` first):
// its new place is kept at once, so a redraw shows it where it ends.
function hoist(run, sc, pos, ms, from, o = {}) {
  sc.set({ flag: from });
  sc.d.flag = pos;
  for (const el of sc.els()) {
    const flag = el.querySelector("[data-flag]");
    if (!flag) continue;
    flag.style.top = `${flagTop(pos)}px`;
    flag.dataset.at = pos;
    run.fx(flag, [{ transform: `translateY(${flagTop(from) - flagTop(pos)}px)` }, { transform: "translateY(0px)" }], { duration: ms, easing: o.easing || "ease-in-out", fill: "backwards" });
  }
}

// ---- the people
const VISITOR_NAME = { name: "visitor" }, OTHER_NAME = { name: "other" }; // data-sf-actor
const WALK = 24; // px/s: no one hurries
// A person on the scene: dressed for the weather (no umbrella from the shared
// look: it has its own here, held out over the flowers).
function person(run, C, kind, name, look, o = {}) {
  const S = sprites();
  const a = C.actor(S[kind], name, {
    cycle: 900,
    dress: (el) => LOOKS.dress(run, el, { ...look, glow: false }, { strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] }, mouth: [8, 10] }),
  });
  if (o.poppy) C.wear(a, S.poppyCoat, "poppy");
  a.el.style.opacity = "0";
  a.wet = look.acc === "umbrella";
  return a;
}
// A picture in the hand (or behind the body), at x, y in the person's box.
function carry(run, a, look, sp, x, y, behind = false) {
  unhold(a, look);
  const img = run.wear(a.el, sp, x, y, look);
  if (behind) a.el.fl.insertBefore(img, a.el.fl.firstChild);
  return img;
}
const unhold = (a, look) => { const img = a.el.querySelector(`img[data-look="${look}"]`); if (img) img.remove(); };
// The umbrella: "up" over the head, "over" the flowers in front; at the pole
// held back from the flag: "line" (facing it), "leave" (turning away).
const UMB_X = { up: -2, line: -8, leave: 4 };
function umbrella(run, a, how) {
  if (!a.wet) return true;
  if (a.umb === how) return true;
  a.umb = how;
  const S = sprites();
  if (how === "over") carry(run, a, "umbrella", S.umbOver, 22, -10);
  else carry(run, a, "umbrella", S.umbUp, UMB_X[how], -12, true);
  return true;
}
const pose = (C, a, f, d = a.d) => { C.pose(a, f, d); return true; };
// Fade in at x (facing d) and walk to `to`.
async function arrive(run, C, a, x, to, y, o = {}) {
  C.place(a, x, y, 1);
  pose(C, a, o.pose != null ? o.pose : a.carry ? F.OUT : F.STAND, 1);
  umbrella(run, a, o.umb || "up");
  run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
  a.el.style.opacity = "1";
  if (!(await C.wait(to === x && o.pose == null ? 800 : 500))) return false; // no room to walk: quite there first
  return to === x || walk(C, a, to);
}
async function walk(C, a, x, speed = WALK) {
  if (Math.abs(x - a.x) >= 2 && !(await C.walk(a, null, x, speed))) return false;
  return pose(C, a, a.carry ? F.OUT : F.STAND);
}
// A step back, still facing the grave.
async function stepBack(C, a, x) {
  const x0 = a.x;
  pose(C, a, F.STAND);
  a.x = x;
  return C.move(a.el, [C.at(a, x0, a.y), C.at(a, x, a.y)], 600, "ease-in-out");
}
// Turn, walk off and fade away.
async function walkOff(run, C, a, x) {
  const d = x > a.x ? 1 : -1;
  pose(C, a, a.carry ? F.OUT : F.STAND, d);
  if (!(await C.wait(400)) || !(await walk(C, a, x))) return false;
  const tr = a.el.style.transform;
  if (!(await C.move(a.el, [{ transform: tr, opacity: 1 }, { transform: tr, opacity: 0 }], 800))) return false;
  return true;
}
const still = async (C, a, f, ms) => pose(C, a, f) && C.wait(ms);

// Where people stand and come from (screen x), at grave i and at the pole.
const spots = (sc, b, i = 0) => {
  const G = graveSpots(sc.d, i);
  return { at: b.x + G.at, rest: b.x + G.rest, from: b.x + G.from, pole: b.x + POLE_SPOT, poleFrom: Math.max(b.left + 14, b.x + POLE_SPOT - 26), y: b.y + GROUND };
};

// Dawn: the flag is carried to the pole, run to the top and at once lowered
// to half-staff.
async function lowering(run, C, sc, b, look, D) {
  const S = sprites(), P = spots(sc, b), a = person(run, C, "visitor", VISITOR_NAME.name, look);
  a.carry = F.CARRY;
  carry(run, a, "flag", S.flagHeld, 24, 12);
  if (!(await arrive(run, C, a, P.poleFrom, P.pole, P.y, { umb: "line" }))) return false;
  if (!(await C.wait(700))) return false;
  // hooked on the line: from here it is on the pole
  unhold(a, "flag");
  a.carry = 0;
  diaryMark(D, "at", "half");
  sc.set({ flag: "down" });
  if (!(await still(C, a, F.OUT, 600))) return false;
  hoist(run, sc, "top", 1800, "down", { easing: "ease-out" });
  if (!(await C.hold([[a, [F.REACH, F.OUT]]], 2000, 300))) return false;
  if (!(await still(C, a, F.REACH, 600))) return false;
  hoist(run, sc, "half", 3200, "top");
  if (!(await C.hold([[a, [F.REACH, F.OUT]]], 3200, 800))) return false;
  if (!(await still(C, a, F.BOW, 3500))) return false;
  umbrella(run, a, "leave");
  return walkOff(run, C, a, P.poleFrom);
}
// Solar noon: from half-staff to the top, where it stays (only where the date
// has seen it at half: beatOf). now: the scene has only just been drawn again
// (its card gone, another screen size): the visitor is at the line already,
// so the flag hangs at half no longer than it must.
async function raise(run, C, sc, b, look, D, ctx, now) {
  const P = spots(sc, b), a = person(run, C, "visitor", VISITOR_NAME.name, look, { poppy: ctx.phase !== "dawn" });
  sc.set({ flag: "half" });
  if (now) { if (!(await arrive(run, C, a, P.pole, P.pole, P.y, { umb: "line", pose: F.OUT }))) return false; }
  else if (!(await arrive(run, C, a, P.poleFrom, P.pole, P.y, { umb: "line" })) || !(await still(C, a, F.OUT, 500))) return false;
  diaryMark(D, "at", "top");
  hoist(run, sc, "top", 3000, "half");
  if (!(await C.hold([[a, [F.REACH, F.OUT]]], 3000, 600))) return false;
  if (!(await still(C, a, F.STAND, 5000))) return false;
  umbrella(run, a, "leave");
  return walkOff(run, C, a, P.poleFrom);
}
// Dusk: down to the visitor's hands and taken away, never to the ground.
async function lower(run, C, sc, b, look, D) {
  const S = sprites(), P = spots(sc, b), a = person(run, C, "visitor", VISITOR_NAME.name, look, { poppy: true });
  sc.set({ flag: "top" });
  if (!(await arrive(run, C, a, P.poleFrom, P.pole, P.y, { umb: "line" }))) return false;
  if (!(await still(C, a, F.REACH, 800))) return false;
  diaryMark(D, "at", "gone");
  hoist(run, sc, "down", 4200, "top");
  if (!(await C.hold([[a, [F.REACH, F.OUT]]], 4200, 700))) return false;
  if (!(await still(C, a, F.OUT, 500))) return false;
  sc.set({ flag: "none" });
  a.carry = F.CARRY;
  carry(run, a, "flag", S.flagHeld, 24, 12);
  if (!(await C.wait(2500))) return false;
  carry(run, a, "flag", S.flagHeldLeft, 24, 12); // facing left it still reads the right way
  umbrella(run, a, "leave");
  return walkOff(run, C, a, P.poleFrom);
}
// Morning: a small flag upright by the stone, flowers laid, a poppy pinned.
// i: the grave. Where the flag stands already (a visit that was cut short)
// only the flowers are brought: nothing laid is ever taken up again.
async function tend(run, C, sc, b, look, D, st, i) {
  const S = sprites(), P = spots(sc, b, i), begun = graveState(sc.d, sc.d.laid, i) === 1, a = person(run, C, "visitor", VISITOR_NAME.name, look);
  const lay = (n) => { st.tended = true; diaryMark(D, "laid", 2 * i + n); sc.set({ laid: 2 * i + n }); };
  if (!begun) a.carry = F.CARRY;
  const FLAG_X = 22, HAND_Y = 0, DOWN_Y = 14; // the grave flag in the hand, standing and stooped
  if (!begun) carry(run, a, "flag", S.graveFlagHeld, FLAG_X, HAND_Y);
  carry(run, a, "flowers", S.flowers, -2, 20);
  if (!(await arrive(run, C, a, P.from, P.at, P.y))) return false;
  if (!(await C.wait(700))) return false;
  if (!begun) { // plant the flag
    pose(C, a, F.STOOP);
    carry(run, a, "flag", S.graveFlagHeld, FLAG_X, DOWN_Y);
    if (!(await C.wait(1400))) return false;
    unhold(a, "flag");
    a.carry = 0;
    lay(1);
    if (!(await still(C, a, F.STAND, 900))) return false;
  }
  // the flowers into the hand, and laid at the foot of the stone
  carry(run, a, "flowers", S.flowers, 22, 16);
  if (!(await still(C, a, F.OUT, 700))) return false;
  pose(C, a, F.STOOP);
  carry(run, a, "flowers", S.flowers, 22, 30);
  if (!(await C.wait(1400))) return false;
  unhold(a, "flowers");
  lay(2);
  umbrella(run, a, "over");
  if (!(await still(C, a, F.STAND, 900))) return false;
  // a step back from the grave
  if (!(await stepBack(C, a, P.rest))) return false;
  // the paper poppy, pinned to the coat
  carry(run, a, "pin", S.poppy, 20, 16);
  if (!(await still(C, a, F.OUT, 1200))) return false;
  carry(run, a, "pin", S.poppy, 12, 14);
  if (!(await still(C, a, F.CHEST, 1200))) return false;
  unhold(a, "pin");
  C.wear(a, S.poppyCoat, "poppy");
  if (!(await still(C, a, F.BOW, 3000))) return false;
  umbrella(run, a, "up");
  return walkOff(run, C, a, P.from);
}
// A quiet visit: stand with bowed head at the stones.
async function visit(run, C, sc, b, look, ctx) {
  const P = spots(sc, b), a = person(run, C, "visitor", VISITOR_NAME.name, look, { poppy: ctx.phase !== "dawn" });
  if (!(await arrive(run, C, a, P.from, P.rest, P.y))) return false;
  if (graveState(sc.d, sc.d.laid, 0) === 2) umbrella(run, a, "over"); // at dawn there are none yet
  if (!(await still(C, a, F.STAND, 1200))) return false;
  if (!(await still(C, a, F.BOW, 6000))) return false;
  if (!(await still(C, a, F.STAND, 1500))) return false;
  umbrella(run, a, "up");
  return walkOff(run, C, a, P.from);
}
// The afternoon's pause: one is tending the flowers, one is walking up; both
// stop and stand quiet, then go on.
async function pause(run, C, sc, b, look, D) {
  const P = spots(sc, b);
  const a = person(run, C, "visitor", VISITOR_NAME.name, look, { poppy: true });
  const o = person(run, C, "other", OTHER_NAME.name, look);
  if (!(await arrive(run, C, a, P.from, P.rest, P.y))) return false;
  diaryMark(D, "paused");
  umbrella(run, a, "over");
  pose(C, a, F.STOOP);
  const half = (P.poleFrom + P.pole) / 2;
  if (!(await arrive(run, C, o, P.poleFrom, half, P.y))) return false;
  if (!(await C.wait(1200))) return false;
  pose(C, a, F.STAND);
  if (!(await C.wait(500))) return false;
  pose(C, a, F.BOW);
  pose(C, o, F.BOW);
  if (!(await C.wait(8000))) return false;
  pose(C, a, F.STAND);
  pose(C, o, F.STAND);
  if (!(await C.wait(900))) return false;
  umbrella(run, a, "up");
  const [x, y] = await Promise.all([walkOff(run, C, a, P.from), walkOff(run, C, o, P.poleFrom)]);
  return x && y;
}

// ---- one sequence
async function play(run, ctx) {
  const look = LOOKS.of(ctx);
  const D = diaryOf(run, "memorialDay"), st = run.md || (run.md = {});
  const ph = ctx.phase, noon = ctx.noon === true, night = ph === "night";
  // the graves the morning's visitors dress are bare until they have been
  const bare = night ? ctx.rising === true : !noon && (ph === "dawn" || ph === "morning");
  const now = { pole: !night, flag: flagAt(ctx, D.st.at), laid: bare ? D.st.laid || 0 : ALL, flowersOnly: night, snow: ctx.family === "snow", wind: windOf(ctx) };
  if (!(await run.settle(1200))) return;
  // drawn anew when its card has gone or, without a card, the screen has another size
  const sc0 = st.sc, fresh = !sc0 || (sc0.fixed ? sc0.vw !== innerWidth || sc0.vh !== innerHeight : sc0.deco.dead || !sc0.box());
  if (fresh) {
    if (sc0 && sc0.fixed) sc0.els().forEach((el) => el.remove());
    else if (sc0) DECOR.remove(sc0.deco, false);
    st.sc = makeScene(run, { ...now }, D);
  }
  const sc = st.sc, i = toTend(sc.d, now.laid, st.tended);
  const beat = beatOf(ctx, D.st, i < 0);
  if (fresh ? !(await run.sleep(beat === "raise" ? 300 : 900)) : !(await sc.fade(now))) return;
  // what the date sees of the flag's place as it stands
  if (!night && ph === "morning" && !noon) diaryMark(D, "at", "half");
  else if (!night && (noon ? D.st.at !== "half" && D.st.at !== "gone" : ph === "afternoon")) diaryMark(D, "at", "top");
  if (night) diaryMark(D, "at", "none");
  if (beat === "flowers") return void (await run.sleep(12000));
  const beats = { lowering: (C, b) => lowering(run, C, sc, b, look, D), raise: (C, b) => raise(run, C, sc, b, look, D, ctx, fresh), lower: (C, b) => lower(run, C, sc, b, look, D),
    tend: (C, b) => tend(run, C, sc, b, look, D, st, i), pause: (C, b) => pause(run, C, sc, b, look, D), visit: (C, b) => visit(run, C, sc, b, look, ctx) };
  // a dialog or a scroll while the scene was drawn: no one walks in now
  if (!sc.fixed && !(await run.settle(1200))) return;
  // and the scene is drawn again where the card is now
  for (let n = 0; !sc.fixed && DECOR.state !== "shown"; n++) if (n > 30 || !(await run.sleep(50))) return;
  await castPass(run, {
    legs: sc.fixed ? null : [],
    // cut short: the flag's place is the date's, not where a hoist had got to
    // (the scene is out of sight and is drawn again from this)
    halt: () => { sc.d.flag = flagAt(run.ctx(), D.st.at); },
  }, (C) => { const b = sc.box(); return b ? beats[beat](C, b) : false; }); // the scene's place now, after that wait
  await run.sleep(1500);
}

defineSeason({
  id: "memorial-day-us",
  name: "Memorial Day",
  since: "0.3.4",
  aka: ["Decoration Day"], // the older name (the research's names.also)
  cultures: ["usa"],
  date: DATE.nthWeekday(5, 1, -1), // the last Monday in May
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "snowy", phase: "morning" },
    caps: true,
    actor: { name: "the visitor", select: '[data-sf-actor="visitor"]' },
    decor: { name: "the flagpole and the headstones", id: "memorial", min: 1 },
  },
  internals: {
    ART, MD_PAL, FLAG, HAND_FLAG, VISITOR, STONE, F, AT, POLE_X, FLAG_R,
    plan, flagAt, beatOf, graveState, bareOf, toTend, ALL, placeOn, TWO_STONES, layout, stickX, graveSpots,
  },
});
} // end of the show's own code
}

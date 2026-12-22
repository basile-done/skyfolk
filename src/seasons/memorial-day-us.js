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
//   morning    half-staff. Once a window the visitor plants a small flag by
//              the bare headstone, lays flowers and pins a paper poppy to the
//              coat. Then quiet visits.
//   noon       (ctx.noon, the hour after solar noon) once a date the flag
//              goes from half-staff to the top.
//   afternoon  top. Once a date two people stop what they are doing and stand
//              quiet. Then quiet visits.
//   dusk       once a date the visitor lowers the flag and takes it away.
// The card's diary keeps where the flag was last seen (helpers/diary.js), so
// a repeated sequence never drops a flag that has been raised.
// Weather: rain and storms bring an umbrella, held over the flowers at a
// stone; flags hang still in rain and wave faster in wind and storms; snow on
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
const HEAD = ["....bbbb....", "...bbbbbb...", "...bssssks..", "...bsssssss.", "....sssss...", ".....ss....."];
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
const UMB_UP = [...CANOPY, ...Array(10).fill("........k.......")];
const UMB_OVER = [...CANOPY, ".......k........", "......k.........", "......k.........", ".....k..........", "....k...........", "...k............", "..k.............", ".k..............", "k..............."];

const sceneSnow = (frames) => snowTop(frames, { maxRow: 3, thick: 2, rel: true });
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
// The beats of a phase: `opener` is the one the date sees once (or a window,
// for the morning's tending), `scene` what follows it. In the afternoon the
// opener is the raising, which plays only in the hour after solar noon.
function plan(ctx) {
  const ph = ctx.phase, noon = ctx.noon === true;
  if (ph === "night") return { scene: "flowers" };
  if (ph === "afternoon") return { opener: "raise", scene: "pause" };
  if (noon) return { opener: "raise", scene: "visit" };
  if (ph === "dawn") return { opener: "lowering", scene: "visit" };
  if (ph === "morning") return { opener: "tend", scene: "visit" };
  return { opener: "lower", scene: "visit" }; // dusk
}
// Where the pole's flag stands as a sequence starts: "none" (not on the
// pole), "half" or "top". at: where the date last saw it ("half", "top",
// "gone": taken down at dusk).
function flagAt(ctx, at) {
  const ph = ctx.phase;
  if (ph === "night") return "none";
  if (ph === "dusk" && at === "gone") return "none";
  if (ctx.noon === true) return at === "top" ? "top" : "half"; // then raised
  if (ph === "morning") return "half";
  if (ph === "dawn") return at === "half" ? "half" : "none"; // then run up
  return "top"; // the afternoon, and dusk until it is taken down
}
// What this sequence plays. D: what the date has seen ({ at, paused });
// tended: whether this window's flag and flowers are down already.
function beatOf(ctx, D = {}, tended) {
  const ph = ctx.phase, noon = ctx.noon === true;
  if (ph === "night") return "flowers";
  if (noon && D.at !== "top" && !(ph === "dusk" && D.at === "gone")) return "raise";
  if (!noon && ph === "dawn" && D.at !== "half") return "lowering";
  if (!noon && ph === "morning" && !tended) return "tend";
  if (!noon && ph === "afternoon" && !D.paused) return "pause";
  if (!noon && ph === "dusk" && D.at !== "gone") return "lower";
  return "visit";
}

// ---- the scene: one box, BOX_H px high; GROUND is the ground inside it
const BOX_H = 84, GROUND = 82, POLE_X = 30, STEP = 40, FIRST = 72;
// The flag's height over the ground (its top edge), px: at the top, at half
// the pole, and at the height of the visitor's hands.
const AT = { top: 78, half: 48, down: 26 };
const flagTop = (pos) => GROUND - AT[pos] - 2;
// The layout on a card w px wide: how many stones, how much walking room, and
// the box's width. null: the card is too narrow.
function layout(cardW) {
  const stones = cardW >= 240 ? 3 : 2, base = FIRST + (stones - 1) * STEP + 36, spare = cardW - 8 - base;
  return spare < 0 ? null : { stones, extra: Math.min(48, Math.floor(spare)), w: base + Math.min(48, Math.floor(spare)) };
}
const stickX = (L, i) => FIRST + L.extra + i * STEP; // a grave flag's stick
const POLE_SPOT = POLE_X - 10; // where the visitor works the line (their middle)
const graveSpot = (L) => stickX(L, 0) - 11; // and plants the flag
// How fast a flag waves, ms a ripple, by windOf (0: hangs still).
const WAVE = [0, 1100, 460, 260];

// d: { stones, extra, pole, flag: "none"|"down"|"half"|"top", g0: 0 bare | 1
// flag | 2 flag and flowers (the nearest stone), flowersOnly (the night),
// early (before dawn), snow, wind }
function drawScene(el, d) {
  const S = sprites(), at = (sp, x, y, o) => frameHtml(sp, 0, x, y, o);
  let h = "";
  if (d.pole) {
    h += at(S.pole, POLE_X - 6, GROUND - 2 * 40 - 2, { attrs: "data-pole" });
    if (d.flag !== "none") h += at(S.flag, POLE_X, flagTop(d.flag), { attrs: `data-flag data-at="${d.flag}"` });
  }
  for (let i = 0; i < d.stones; i++) {
    const x = stickX(d, i), flag = !d.flowersOnly && (i > 0 || d.g0 >= 1), flowers = i > 0 || (d.flowersOnly ? !d.early : d.g0 >= 2); // before dawn the nearest stone is still bare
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

// The scene on a card, or at the bottom of the screen without one. →
// { d (its data), box() → { el, x, y, left } or null, set(data) }
function makeScene(run, data) {
  const cards = DECOR.forPass(run.owner), own = ownCard(run), o = { own, room: 92 };
  const c = cards.length ? pickCard(cards, 156, o) : null;
  if (c) {
    const L = layout(c.width);
    Object.assign(data, { stones: L.stones, extra: L.extra });
    const deco = run.decorate({
      id: "memorial", zone: "centre-top", at: 0.5, w: L.w, h: BOX_H, inset: 4, sink: 2,
      data,
      pick: (cs) => cs.filter((k) => k.el === c.el),
      draw: (box) => drawScene(box.el, box.data),
      grow: (box) => run.fx(box.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" }),
    });
    if (!deco.dead && firstBox(deco)) {
      return {
        d: data, fixed: false, deco,
        box: () => { const b = firstBox(deco); return b ? { el: b.el, x: b.x, y: b.y, left: b.card.l != null ? b.card.l : b.card.left } : null; },
        els: () => boxesOf(deco).map((b) => b.el),
        set: (more) => { if (Object.keys(more).some((k) => data[k] !== more[k])) { Object.assign(data, more); DECOR.redraw(deco); } },
      };
    }
    DECOR.remove(deco, false);
  }
  const L = layout(Math.min(300, innerWidth));
  Object.assign(data, { stones: L.stones, extra: L.extra });
  const el = document.createElement("div"), x = Math.round((innerWidth - L.w) / 2), y = innerHeight - BOX_H - 2;
  el.dataset.sfFixed = "";
  el.dataset.memorial = "";
  el.style.cssText = `position:absolute;left:${x}px;top:${y}px;width:${L.w}px;height:${BOX_H}px`;
  drawScene(el, data);
  run.stage.appendChild(el);
  run.fx(el, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, easing: "ease-out" });
  return {
    d: data, fixed: true,
    box: () => ({ el, x, y, left: 0 }),
    els: () => [el],
    set: (more) => { if (Object.keys(more).some((k) => data[k] !== more[k])) { Object.assign(data, more); drawScene(el, data); } },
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
// The umbrella: "up" over the head, "over" the flowers in front.
function umbrella(run, a, how) {
  if (!a.wet) return true;
  if (a.umb === how) return true;
  a.umb = how;
  const S = sprites();
  if (how === "over") carry(run, a, "umbrella", S.umbOver, 22, -10);
  else carry(run, a, "umbrella", S.umbUp, -8, -12, true);
  return true;
}
const pose = (C, a, f, d = a.d) => { C.pose(a, f, d); return true; };
// Fade in at x (facing d) and walk to `to`.
async function arrive(run, C, a, x, to, y, d = 1) {
  C.place(a, x, y, d);
  pose(C, a, a.carry ? F.OUT : F.STAND, d);
  umbrella(run, a, "up");
  run.fx(a.el, [{ opacity: 0 }, { opacity: 1 }], { duration: 700 });
  a.el.style.opacity = "1";
  if (!(await C.wait(500))) return false;
  return walk(C, a, to);
}
async function walk(C, a, x, speed = WALK) {
  if (Math.abs(x - a.x) >= 2 && !(await C.walk(a, null, x, speed))) return false;
  return pose(C, a, a.carry ? F.OUT : F.STAND);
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

// Where the person at the stones comes from and goes back to (screen x).
const spots = (sc, b) => {
  const L = sc.d, at = b.x + graveSpot(L);
  // `at`: where the flag is planted and the flowers laid (the hand reaches);
  // `rest`: a step back, to stand or bow clear of the grave flag
  const rest = at - 6;
  return { at, rest, from: Math.max(b.x + 55, rest - 48), pole: b.x + POLE_SPOT, poleFrom: Math.max(b.left + 14, b.x + POLE_SPOT - 26), y: b.y + GROUND };
};

// Dawn: the flag is carried to the pole, run to the top and at once lowered
// to half-staff.
async function lowering(run, C, sc, b, look, D) {
  const S = sprites(), P = spots(sc, b), a = person(run, C, "visitor", VISITOR_NAME.name, look);
  a.carry = F.CARRY;
  carry(run, a, "flag", S.flagHeld, 24, 12);
  if (!(await arrive(run, C, a, P.poleFrom, P.pole, P.y))) return false;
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
  return walkOff(run, C, a, P.poleFrom);
}
// Solar noon: from half-staff to the top, where it stays.
async function raise(run, C, sc, b, look, D, ctx) {
  const P = spots(sc, b), a = person(run, C, "visitor", VISITOR_NAME.name, look, { poppy: ctx.phase !== "dawn" });
  sc.set({ flag: "half" });
  if (!(await arrive(run, C, a, P.poleFrom, P.pole, P.y))) return false;
  if (!(await still(C, a, F.OUT, 900))) return false;
  diaryMark(D, "at", "top");
  hoist(run, sc, "top", 3000, "half");
  if (!(await C.hold([[a, [F.REACH, F.OUT]]], 3000, 600))) return false;
  if (!(await still(C, a, F.STAND, 4000))) return false;
  return walkOff(run, C, a, P.poleFrom);
}
// Dusk: down to the visitor's hands and taken away, never to the ground.
async function lower(run, C, sc, b, look, D) {
  const S = sprites(), P = spots(sc, b), a = person(run, C, "visitor", VISITOR_NAME.name, look, { poppy: true });
  sc.set({ flag: "top" });
  if (!(await arrive(run, C, a, P.poleFrom, P.pole, P.y))) return false;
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
  return walkOff(run, C, a, P.poleFrom);
}
// Morning: a small flag upright by the stone, flowers laid, a poppy pinned.
async function tend(run, C, sc, b, look, st) {
  const S = sprites(), P = spots(sc, b), a = person(run, C, "visitor", VISITOR_NAME.name, look);
  sc.set({ g0: 0 });
  a.carry = F.CARRY;
  const FLAG_X = 22, HAND_Y = 0, DOWN_Y = 14; // the grave flag in the hand, standing and stooped
  carry(run, a, "flag", S.graveFlagHeld, FLAG_X, HAND_Y);
  carry(run, a, "flowers", S.flowers, -2, 20);
  if (!(await arrive(run, C, a, P.from, P.at, P.y))) return false;
  if (!(await C.wait(700))) return false;
  umbrella(run, a, "over");
  // plant the flag
  pose(C, a, F.STOOP);
  carry(run, a, "flag", S.graveFlagHeld, FLAG_X, DOWN_Y);
  if (!(await C.wait(1400))) return false;
  unhold(a, "flag");
  a.carry = 0;
  st.g0 = 1;
  sc.set({ g0: 1 });
  if (!(await still(C, a, F.STAND, 900))) return false;
  // the flowers into the hand, and laid at the foot of the stone
  carry(run, a, "flowers", S.flowers, 22, 16);
  if (!(await still(C, a, F.OUT, 700))) return false;
  pose(C, a, F.STOOP);
  carry(run, a, "flowers", S.flowers, 22, 30);
  if (!(await C.wait(1400))) return false;
  unhold(a, "flowers");
  st.g0 = 2;
  sc.set({ g0: 2 });
  if (!(await still(C, a, F.STAND, 900))) return false;
  // a step back from the grave
  if (!(await walk(C, a, P.rest, 12))) return false;
  pose(C, a, F.STAND, 1);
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
  umbrella(run, a, "over");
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
  const S = sprites(), look = LOOKS.of(ctx);
  const D = diaryOf(run, "memorialDay"), st = run.md || (run.md = {});
  const ph = ctx.phase, noon = ctx.noon === true, night = ph === "night";
  // the nearest stone is bare until the window's morning visitor has been
  const bare = !noon && (ph === "dawn" || ph === "morning");
  if (st.g0 === undefined) st.g0 = bare ? 0 : 2;
  if (!bare) st.g0 = 2;
  const now = { pole: !night, flag: flagAt(ctx, D.st.at), g0: st.g0, flowersOnly: night, early: night && ctx.rising === true, snow: ctx.family === "snow", wind: windOf(ctx) };
  if (!(await run.settle(1200))) return;
  const sc0 = st.sc;
  if (!sc0 || (!sc0.fixed && (sc0.deco.dead || !sc0.box()))) {
    if (sc0 && !sc0.fixed) DECOR.remove(sc0.deco, false);
    st.sc = makeScene(run, { ...now });
    if (!(await run.sleep(900))) return;
  } else sc0.set(now);
  const sc = st.sc, b = sc.box();
  const beat = beatOf(ctx, D.st, st.g0 === 2);
  // what the date sees of the flag's place as it stands
  if (!night && ph === "morning" && !noon) diaryMark(D, "at", "half");
  else if (!night && !noon && ph === "afternoon") diaryMark(D, "at", "top");
  if (night) diaryMark(D, "at", "none");
  if (!b || beat === "flowers") return void (await run.sleep(12000));
  const beats = { lowering: (C) => lowering(run, C, sc, b, look, D), raise: (C) => raise(run, C, sc, b, look, D, ctx), lower: (C) => lower(run, C, sc, b, look, D),
    tend: (C) => tend(run, C, sc, b, look, st), pause: (C) => pause(run, C, sc, b, look, D), visit: (C) => visit(run, C, sc, b, look, ctx) };
  // a dialog or a scroll while the scene was drawn: no one walks in now
  if (!sc.fixed && !(await run.settle(1200))) return;
  await castPass(run, { side: 1, legs: sc.fixed ? null : [], jumpMax: 900 }, (C) => beats[beat](C));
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
    ART, MD_PAL, FLAG, HAND_FLAG, POLE_FLAG, GRAVE_FLAG, VISITOR, OTHER, STONE, FLOWERS, POLE, POPPY, F, AT, POLE_X, BOX_H, GROUND,
    plan, flagAt, beatOf, layout, stickX, graveSpot, POLE_SPOT, flagTop, WAVE,
  },
});

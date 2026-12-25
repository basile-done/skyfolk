// Skyfolk 0.3.3, show file "guadalupe-us": built from src/seasons/guadalupe-us.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.3";
export const id = "guadalupe-us";
export const helpers = ["church","diary","doors","props","route"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, STOP, WILD, breath, cardLeg, cardPass, castPass, cell, defineSeason, diaryMark, diaryOf, edgeLeg, evening, fadeFrame, fadeIn, fadeOut, firstBox, follow, frameHtml, grid, groupPass, lampsLit, lazyArt, legDir, line, nod, onActor, onCardEl, onLeg, out, ownCard, pen, pickCard, plainCross, propLive, px, rise, roofSnow, route, routeStepIn, routeStepOut, routeToCard, routeVia, setDecor, shown, skyLook, snowTop, steadyGlowHtml, sweat, throughDoor, tint, trailSpot, walkRoute, windOf } = K;
{ // the show's own code
// guadalupe-us: Our Lady of Guadalupe (Mexican American communities, 12 Dec, with its eve): on the eve the people of the parish cross the cards with roses and a guitar for tomorrow, and from dusk a family of pilgrims walks the cards through the night; before dawn on the day a crowd in winter coats sings Las Mañanitas outside a parish church, musicians in front, as the walkers arrive; from the morning armfuls of red roses are carried to the church door and a few bunches laid on the ledge below her small framed image beside it
//
// The people carry the show. The church is one decoration at the far end
// of a card, its door facing the crowd; her image is a small framed picture
// in a niche beside the door, part of the church's own drawing and the same
// in every frame (IMAGE, below). Nobody stands in front of it or passes it:
// the church card is always the last leg of a walk, figures stop short of
// the niche and leave the way they came, and roses are laid on the ledge
// below it by someone standing beside it. People go in at the door with
// their roses and nobody is seen inside.
//
// The scene comes from the part and the time of day only (plan(ctx, seq,
// narrow), pure); within a window only the church and its bunches of roses
// are kept (run.xx).
//   the eve       small hours to afternoon  ready     one crossing a sequence: roses, a guitar, a family reading the sky
//                 dusk, evening             walk      a family of pilgrims walks the cards and pauses once
//   the day       small hours, dawn         serenade  the crowd sings at the lit church; in the small hours two walkers arrive
//                 morning                   roses-music  roses carried in, a guitar and a trumpet by the steps
//                 afternoon to evening      roses     roses carried in; in alternate sequences two come out as one goes in
// Weather: no weather cancels or shortens a scene. LOOKS on everyone
// (umbrellas but for the musicians, snow on caps, breath in a frost, sweat
// in the heat, a hurry in storms, a glow on the first and last walker at
// night and in fog); the walk's pause is shorter in wild weather; on ice
// the child slips at the pause and is given a hand; the notes drift with
// the wind; snow on the church roof.

// ---- palette
const GU_PAL = {
  ...PAL,
  P: "#6a4a7a", T: "#3d5a70", O: "#b98a2e", N: "#7a5236", // coats: plum, teal-slate, ochre, brown
  j: "#2d3a5c", m: "#8e3f63", i: "#7d7f8a", S: "#b5562e", J: "#46465a", // caps navy, berry, heather; rust scarf; trousers
  U: "#d9cdb8", c: "#b5a78e", V: "#8a4a3a", D: "#5a3a26", L: "#ffd98a", K: "#3a3340", t: "#a09684", C: "#c9a24a", // the church
  Y: "#e8c35a", M: "#2f7f86", G: "#d98a8f", // her image: gold rays, blue-green mantle, rose gown (a: its frame)
  q: "#f0d98a", // the notes
};
// Her image in its niche beside the door. false: a plain wall there and the
// roses laid on the top step instead.
const IMAGE = true;

// ---- the people: one person facing right on a grid; capitals are the
// clothes tinted per figure (Q coat, H knit cap, W scarf). Adult 14 × 19
// (instruments 16 × 19), child 11 × 15. o: kid, w, legs [a, b] | "tuck",
// arm (ARMS), dy (bent), scarf, mouth (open), bunch ("hug" | "low"), rose,
// inst ("guitar" | "trumpet" | "violin"), play (0 or 1: the playing frames).
const ARMS = {
  side: [[0, 1], [0, 2], [0, 3], [0, 4]], hug: [[1, 1], [1, 2]], low: [[1, 1], [2, 2], [3, 3], [3, 4]],
  mouth: [[1, 0], [1, -1]], reach: [[1, 1], [2, 1], [3, 2]], up: [[1, 0], [2, -1], [2, -2]], together: [[1, 1], [1, 2]],
  none: [],
};
function person(o = {}) {
  const kid = !!o.kid, W = o.w || (kid ? 11 : 14), g = grid(W, kid ? 15 : 19), [P, H] = pen(g), dy = o.dy || 0;
  const k = kid ? { x0: 2, x1: 8, coat: 6, bot: 9, foot: 14, la: 3, lb: 6 } : { x0: 4, x1: 10, coat: 6, bot: 12, foot: 18, la: 5, lb: 8 };
  // the knit cap (a bobble on the child's), the face
  if (kid) { P(5, 0 + dy, "H"); H(3, 7, 1 + dy, "H"); H(2, 8, 2 + dy, "H"); for (let y = 3; y <= 5; y++) H(3, 7, y + dy, "s"); P(3, 3 + dy, "a"); P(6, 4 + dy, "k"); if (o.mouth) P(7, 5 + dy, "k"); }
  else { H(5, 8, 0 + dy, "H"); H(4, 9, 1 + dy, "H"); for (let y = 2; y <= 5; y++) H(4, 9, y + dy, "s"); P(4, 2 + dy, "a"); P(4, 3 + dy, "a"); P(8, 3 + dy, "k"); if (o.mouth) P(9, 5 + dy, "k"); }
  // the coat, the scarf over it
  for (let y = k.coat + dy; y <= k.bot; y++) H(k.x0, k.x1, y, "Q");
  if (o.scarf) { H(k.x0, k.x1, k.coat + dy, "W"); P(k.x0, k.coat + 1 + dy, "W"); P(k.x0 - 1, k.coat + 2 + dy, "W"); }
  // the legs and boots
  const lg = o.legs || [0, 0], { la, lb, bot, foot } = k;
  if (lg === "tuck") { H(la, lb + 1, bot + 1, "J"); H(la, la + 1, bot + 2, "J"); H(lb, lb + 1, bot + 2, "J"); H(la - 1, la + 1, bot + 3, "k"); H(lb, lb + 2, bot + 3, "k"); }
  else {
    const [a, b] = lg, n = foot - bot - 1;
    for (let y = bot + 1; y < foot; y++) { const t = (y - bot - 1) / Math.max(1, n - 1), A = Math.round(a * t), B = Math.round(b * t); H(la + A, la + A + 1, y, "J"); H(lb + B, lb + B + 1, y, "J"); }
    H(la + a, la + a + 2, foot, "k"); H(lb + b, lb + b + 2, foot, "k");
  }
  // the front arm, gloved
  const sh = [k.x1 - 1, k.coat + 1 + dy], path = ARMS[o.arm || (o.inst ? "none" : "side")];
  path.forEach(([ax, ay], j) => P(sh[0] + ax, sh[1] + ay, j === path.length - 1 ? "k" : "Q"));
  const [hx, hy] = path.length ? [sh[0] + path[path.length - 1][0], sh[1] + path[path.length - 1][1]] : sh;
  if (o.arm === "together") P(hx - 1, hy, "k");
  // an armful of roses (three heads, two pixels of stem)
  if (o.bunch) {
    const R = [[0, -3, "r"], [2, -3, "r"], [-1, -2, "r"], [0, -2, "d"], [1, -2, "r"], [2, -2, "r"], [0, -1, "d"], [1, -1, "r"], [2, -1, "d"], [1, 0, "e"], [2, 1, "e"]];
    for (const [x, y, ch] of R) P(hx + x, hy + y, ch);
    P(hx, hy, "k");
  }
  if (o.rose) { P(hx, hy - 1, "e"); P(hx, hy - 2, "r"); P(hx + 1, hy - 2, "d"); P(hx, hy - 3, "r"); }
  if (o.inst) INST[o.inst](g, o.play, o.legs === "tuck");
  return out(g);
}
// The instruments, plain wood and brass: walking, held low in the front
// hand (play undefined); playing, two frames (play 0, 1).
const INST = {
  guitar(g, p) {
    const [P, H] = pen(g);
    if (p == null) { P(9, 8, "Q"); P(9, 9, "Q"); P(9, 10, "k"); P(10, 11, "b"); P(10, 12, "b"); H(9, 11, 13, "l"); H(9, 12, 14, "l"); P(10, 14, "a"); H(9, 12, 15, "l"); H(10, 11, 16, "l"); return; }
    H(6, 8, 9, "l"); H(5, 9, 10, "l"); P(7, 10, "a"); H(5, 9, 11, "l"); H(6, 8, 12, "l");
    line(g, 10, 10, 15, 7, "b");
    P(10, 7, "Q"); P(11, 7, "Q"); P(12, 7, "Q"); P(13, 8, "k"); // the front arm along the neck
    P(8, p ? 12 : 9, "k"); // the strumming hand, down and up
  },
  trumpet(g, p) {
    const [P, H, V] = pen(g);
    if (p == null) { P(9, 8, "Q"); P(9, 9, "Q"); P(9, 10, "Q"); P(9, 11, "k"); H(10, 12, 11, "y"); V(13, 10, 12, "y"); return; }
    P(10, 7, "Q"); P(11, 6, "k");
    if (p) { H(10, 13, 5, "y"); V(14, 4, 6, "y"); P(15, 3, "y"); P(15, 7, "y"); } // level
    else { line(g, 10, 5, 13, 3, "y"); V(14, 1, 3, "y"); P(15, 0, "y"); P(15, 4, "y"); P(13, 2, "y"); } // raised
  },
  violin(g, p) {
    const [P, H] = pen(g);
    if (p == null) { P(9, 8, "Q"); P(9, 9, "Q"); P(9, 10, "Q"); P(9, 11, "k"); H(10, 11, 11, "b"); H(10, 11, 12, "b"); P(10, 13, "b"); P(11, 13, "a"); return; }
    H(9, 11, 6, "b"); H(9, 11, 7, "b"); line(g, 12, 6, 14, 5, "a");
    if (p) { line(g, 11, 10, 15, 6, "k"); P(10, 9, "Q"); } else { line(g, 8, 10, 12, 6, "k"); P(9, 8, "Q"); } // the bow out and in
  },
};
const W4 = [[-1, 1], [0, 0], [1, -1], [0, 0]];
// a sheet: walk 0-3, jump 4, slip 5, stand 6, then its own frames 7 and 8
const sheet = (base, extra) => [...W4.map((legs) => ({ ...base, legs })), { ...base, legs: "tuck" }, { ...base, legs: [-2, 2] }, base, ...extra.map((e) => ({ ...base, ...e }))].map(person);
const F = { JUMP: 4, SLIP: 5, STAND: 6, A: 7, B: 8 };
const SHEETS = {
  walker: sheet({ scarf: 1 }, [{ arm: "mouth" }, { arm: "reach" }]), // 7 warm (hands at the mouth), 8 a hand given
  carrier: sheet({ scarf: 1, arm: "hug", bunch: "hug" }, [{ arm: "low", dy: 2 }]), // 7 the bunch lowered to the ledge
  child: sheet({ kid: 1, scarf: 1 }, [{ mouth: 1 }, { arm: "up", rose: 1 }]), // 7 singing, 8 a single rose held up
  singer: sheet({ scarf: 1 }, [{ mouth: 1 }, { arm: "together" }]), // 7 singing, 8 hands together after the song
  guitar: sheet({ w: 16, scarf: 1, inst: "guitar" }, [{ play: 0 }, { play: 1 }]),
  trumpet: sheet({ w: 16, scarf: 1, inst: "trumpet" }, [{ play: 0 }, { play: 1 }]),
  violin: sheet({ w: 16, scarf: 1, inst: "violin" }, [{ play: 0 }, { play: 1 }]),
};
// Who wears what: [sheet, coat, cap, scarf]. No figure wears red, white
// and green together (the roses are red and green: their carriers' scarves
// are rust), and the coats are never green or white.
const CAST = {
  walkerA: ["walker", "P", "m", "S"], walkerB: ["walker", "T", "i", "w"], walkerC: ["walker", "N", "j", "S"], walkerO: ["walker", "O", "j", "S"],
  carrierA: ["carrier", "O", "j", "S"], carrierB: ["carrier", "P", "i", "S"], child: ["child", "T", "m", "S"],
  singerA: ["singer", "N", "m", "w"], singerB: ["singer", "P", "j", "S"],
  guitar: ["guitar", "T", "i", "S"], trumpet: ["trumpet", "N", "m", "S"], violin: ["violin", "P", "j", "w"],
};
// a carrier who has laid her roses walks on as a walker in the same coat
const LAID = { carrierA: "walkerO", carrierB: "walkerA" };
const MUSICIANS = ["guitar", "trumpet", "violin"];
const shapeOf = (kind) => CAST[kind][0];

// ---- the church: a gabled parish front, 33 × 32 (frames 0 by day, 1 the
// lamps lit, 2 and 3 the same with snow on the roof). The door left of
// centre with two steps, a round window in the gable, the plain cross on
// top; right of the door a shallow niche under a one-pixel hood, her image
// framed in it (7 × 9: a gold rim of rays, the blue-green mantle, the rose
// gown; no face, nothing more), a ledge below it for the roses.
const CH = { w: 33, h: 32, cx: 16, door: 8.5, steps: 3, niche: [20, 28], ledge: 29, roses: [19, 22, 25], step: [9, 12, 15] };
const IMAGE_ROWS = ["ccYYYcc", "cYYMYYc", "YYMMMYY", "YYMGMYY", "YYMGMYY", "YYMGMYY", "cYMGMYc", "cYMMMYc", "ccYYYcc"];
function churchArt(lit) {
  const g = grid(CH.w, CH.h), [P, H] = pen(g), cx = CH.cx;
  plainCross(g, cx, 0, "C");
  for (let y = 3; y <= 10; y++) { const hw = (y - 3) * 2; H(cx - hw, cx + hw, y, "U"); for (const s of [-1, 1]) { P(cx + s * hw, y, "V"); P(cx + s * Math.max(0, hw - 1), y, "V"); } }
  H(0, CH.w - 1, 11, "V");
  for (let y = 12; y < CH.h; y++) { H(2, 30, y, "U"); P(30, y, "c"); }
  H(2, 30, 12, "c");
  // the round window
  const win = lit ? "L" : "K";
  H(cx - 1, cx + 1, 6, win); H(cx - 2, cx + 2, 7, win); H(cx - 2, cx + 2, 8, win); H(cx - 1, cx + 1, 9, win);
  // the door, its pane, the two steps
  H(7, 10, 18, "D"); for (let y = 19; y <= 29; y++) H(6, 11, y, "D");
  for (const y of [21, 22]) H(8, 9, y, lit ? "L" : "K");
  H(4, 13, 30, "t"); H(3, 14, 31, "t");
  if (IMAGE) {
    const [x0, x1] = CH.niche;
    H(x0 - 1, x1 + 1, 13, "V"); // the hood
    for (let y = 14; y <= 24; y++) H(x0, x1, y, "a"); // the frame
    IMAGE_ROWS.forEach((r, y) => [...r].forEach((ch, x) => P(x0 + 1 + x, 15 + y, ch)));
    H(x0 - 1, x1 + 1, CH.ledge, "t"); // the ledge
  }
  return out(g);
}
const CHURCH0 = churchArt(false), CHURCH_LIT = churchArt(true);
const CHURCH = [CHURCH0, CHURCH_LIT, roofSnow(CHURCH0, "V", 3), roofSnow(CHURCH_LIT, "V", 3)];
const churchFrame = (lit, snow) => (snow ? 2 : 0) + (lit ? 1 : 0);
// a bunch of roses lying (three heads, the stems), 6 × 4
const BUNCH = [["rr....", "rdr...", "drreee", ".rd..."]];
// a note rising from an instrument: one, or two joined
const NOTE = [["...q.", "...qq", "...q.", "...q.", ".qqq.", ".qq.."], [".qqqq", ".q..q", ".q..q", ".q..q", "qq.qq", "qq.qq"]];

// ---- the sprites
const ART = {
  ...Object.fromEntries(Object.entries(CAST).map(([k, [s, Q, Hc, Wc]]) => [k, { frames: tint(SHEETS[s], { Q, H: Hc, W: Wc }, true), pal: GU_PAL }])),
  ...Object.fromEntries(Object.entries(SHEETS).map(([s, fr0]) => [s + "Snow", { frames: snowTop(fr0, { rel: true }), pal: GU_PAL, ring: false }])),
  church: { frames: CHURCH, pal: GU_PAL },
  bunch: { frames: BUNCH, pal: GU_PAL },
  note: { frames: NOTE, pal: GU_PAL },
};
const sprites = lazyArt(ART);
// painted px of art pixel x (the outline adds one art pixel each side)
const pxOf = (x) => (x + 1) * 2;
// the people's fit: the umbrella's place, the mouth (breath), the note's start (instruments)
const FIT = {
  walker: { umbrella: [5, -16], mouth: [7, 12] }, carrier: { umbrella: [5, -16], mouth: [7, 12] }, singer: { umbrella: [5, -16], mouth: [7, 12] },
  child: { umbrella: [1, -15], mouth: [6, 12] },
  // the guitar's umbrella only while it is carried, held low (the players are bare-handed for the weather)
  guitar: { umbrella: [5, -16], mouth: [5, 12], note: [13, 8] }, trumpet: { mouth: [5, 12], note: [15, 3] }, violin: { mouth: [5, 12], note: [13, 5] },
};

// ---- the plan (pure; the unit tests pin it down)
// SCENES[part][cell]: the small hours, dawn, morning, afternoon, dusk, the evening.
const SCENES = Object.freeze({
  lead: ["ready", "ready", "ready", "ready", "walk", "walk"],
  day: ["serenade", "serenade", "roses", "roses", "roses", "roses"],
});
const COLD = ["freezing", "cold", "cool"];
const DRIFT = [0, 4, 12, 18]; // the notes' drift (px) by windOf
function plan(ctx, seq = 0, narrow = false) {
  const k = cell(ctx), part = ctx.part === "lead" ? "lead" : "day", base = SCENES[part][k];
  const look = LOOKS.of(ctx), wild = WILD(ctx.family), band = base === "roses" && k === 2;
  return {
    scene: band ? "roses-music" : base, base,
    lit: base === "serenade" || lampsLit(ctx), snow: ctx.family === "snow",
    band, arrive: base === "serenade" && k === 0, out: seq % 2 === 1, cross: seq % 3, side: seq % 2 ? -1 : 1,
    n: base === "walk" ? (narrow ? 4 : 5) : 0, narrow,
    lean: DRIFT[windOf(ctx)], wild, hurry: !!look.hurry, slip: !!look.slip,
    warm: COLD.includes(ctx.band), sky: skyLook(ctx, { warm: true }), pause: wild ? 1000 : 2500,
  };
}
// The serenade's crowd, in its order from the steps (musicians and singers
// alternating), cut to the places a card has (never below one musician and
// one singer); the arriving walkers.
const CROWD = ["guitar", "singerA", "trumpet", "singerB", "violin", "child"];
const CROWD_NARROW = ["guitar", "singerA", "trumpet", "child"];
const crowdOf = (narrow, places) => (narrow ? CROWD_NARROW : CROWD).slice(0, Math.max(2, places));
const arriversOf = (p) => (p.arrive ? (p.narrow ? ["walkerA"] : ["walkerA", "walkerB"]) : []);
// The walk's line: the leader, a carrier, the child, a walker, and on a wide screen one more.
const WALKERS = ["walkerA", "carrierA", "child", "walkerB", "walkerC"];
// The roses: who comes in (and who comes out) per sequence.
function rosesCast(p) {
  if (p.out) return { out: p.narrow ? ["walkerB"] : ["walkerB", "walkerC"], in: ["carrierA"] };
  return { lay: "carrierA", in: p.narrow ? ["child"] : ["child", "carrierB"] };
}
// The places a card has for the crowd: px from the steps to the leg's start.
const GAP = 27, OFF = 14 + 16;
const placesOf = (room) => Math.max(0, 1 + Math.floor((room - OFF - 16) / GAP));

// ---- the church on a card, kept for the window (run.xx)
const CH_ROOM = (CH.h + 2) * 2 + 2;
function churchOn(run, card, p) {
  const X = run.xx, f = churchFrame(p.lit, p.snow);
  if (propLive(X.church) && X.church.data.el === card.el) { if (X.church.data.f !== f) fadeFrame(run, X.church, f, 2000); return X.church; }
  if (X.church) X.church.data.gone = true;
  const sp = sprites().church, bs = sprites().bunch;
  const data = { el: card.el, f, roses: diaryOf(run, "guDate").st.roses || 0, flip: false };
  const d = run.decorate({
    id: "guadalupe-church", zone: "centre-top", at: 0.84, w: sp.w, h: sp.h, inset: 8, sink: 2, data,
    pick: (cards) => onCardEl(data.el)(cards),
    keep: () => !data.gone,
    grow: fadeIn, leave: fadeOut,
    draw(box) {
      const { f: fr0, flip, roses } = box.data, w = box.w, at = (x, wd) => (flip ? w - x - wd : x);
      let h = frameHtml(sp, fr0, 0, 0, { flip, attrs: `data-church="${fr0}"` });
      if (fr0 % 2) h += steadyGlowHtml(26, at(pxOf(CH.cx) + 1, 0), pxOf(7.5) + 1, { opacity: 0.3, attrs: "data-window" });
      const xs = IMAGE ? CH.roses : CH.step, y = IMAGE ? CH.ledge - 4 : 26;
      for (let i = 0; i < Math.min(3, roses); i++) h += frameHtml(bs, 0, at(pxOf(xs[i]) - 2, bs.w), pxOf(y) - 2, { attrs: "data-roses" });
      box.el.innerHTML = h;
    },
  });
  X.church = d;
  // the door faces the wider side of the card, where the crowd stands
  const b = firstBox(d);
  if (b) setDecor(d, "flip", card.r - (b.x + b.w) > b.x - card.l);
  return d;
}
// Where things are at the church now (viewport px): the door, the steps'
// outer edge, the place beside the niche where roses are laid (the bunch
// held 6 px short of it), and dIn, the way the crowd faces (1: the church
// is to its right).
function siteOf(d) {
  const b = propLive(d) && firstBox(d);
  if (!b) return null;
  const flip = !!b.data.flip, X = (x) => b.x + (flip ? b.w - x : x), dIn = flip ? -1 : 1;
  return { el: b.card.el, dIn, door: X(pxOf(CH.door) + 1), steps: X(pxOf(CH.steps)), lay: X(pxOf(CH.niche[0]) - 6 - 8 - 6), box: b };
}

// ---- the people on the stage
function actor(X, kind, o = {}) {
  const { C, run, look } = X, S = sprites(), shape = shapeOf(kind), fit = FIT[shape], k = look.hurry ? LOOKS.HURRY : 1;
  const bare = MUSICIANS.includes(kind) || o.bare;
  const a = C.actor(S[kind], o.name || shape, {
    speed: (o.speed || 54) * k, cycle: (o.cycle || 480) / k,
    dress: (el) => LOOKS.dress(run, el, look, { umbrella: bare ? undefined : fit.umbrella, strips: { snow: S[shape + "Snow"] }, glow: o.glow ? 90 : 0, mouth: fit.mouth }),
  });
  a.kind = kind;
  return a;
}
const NAME = (kind) => shapeOf(kind);
// a note from a musician now, drifting with the wind
function noteFrom(X, a, i) {
  const fit = FIT[shapeOf(a.kind)];
  if (!fit.note || !a.el.isConnected || !shown(a.el)) return;
  const pt = onActor(a, [pxOf(fit.note[0]), pxOf(fit.note[1])]);
  rise(X.run, X.run.stage, sprites().note, pt.x, pt.y, { clear: true, frame: i % 2, dx: X.P.lean + (Math.random() - 0.5) * 6, up: 28, ms: 1900 });
}
// the musicians play (frames 7, 8) and the singers sing (6, 7, out of step),
// notes rising about every 1.1 s, for ms
async function sing(X, players, singers, d, ms) {
  const { C } = X, t0 = performance.now();
  const hold = [C.hold(players.map((a) => [a, [F.A, F.B], d]), ms, 300), C.hold(singers.map((a) => [a, [F.A, F.STAND], d]), ms, 520)];
  let i = 0;
  while (players.length && performance.now() - t0 < ms - 600) {
    noteFrom(X, players[i % players.length], i);
    i++;
    if (!(await C.wait(1100))) return false;
  }
  return (await Promise.all(hold)).every(Boolean);
}

// ---- the eve by day: one crossing a sequence
async function ready(run, X) {
  const { P, look } = X, S = sprites();
  if (P.cross < 2) {
    const kind = P.cross ? "guitar" : "carrierA", shape = shapeOf(kind), fit = FIT[shape];
    // the guitar is only carried (held low): an umbrella in rain as for the roses; an armful of
    // roses or a guitar is never dropped, so no slip on ice
    const steady = { ...look, slip: false };
    return cardPass(run, {
      sprite: S[kind], name: shape, side: P.side, look: steady, speed: 56,
      dress: (el) => LOOKS.dress(run, el, steady, { umbrella: fit.umbrella, strips: { snow: S[shape + "Snow"] }, glow: 90, mouth: fit.mouth }),
    });
  }
  // a walker and the child; half-way the grown-up reads the sky for tonight
  return castPass(run, { side: P.side, stand: F.STAND }, async (C, legs) => {
    const Y = { ...X, C }, M = [{ a: actor(Y, "walkerB", { glow: 1 }) }, { a: actor(Y, "child", { glow: 1, speed: 54 }) }];
    const look1 = async (m) => {
      const a = m.a, d = a.d;
      if (P.sky === "palm") return C.hold([[a, F.B, d]], 1600);
      if (P.sky === "warm") return C.hold([[a, F.A, d]], 1600);
      nod(run, a);
      return C.wait(1400);
    };
    const stops = legs ? [{ leg: legs.length > 1 ? 1 : 0, x: (legs[legs.length > 1 ? 1 : 0].x0 + legs[legs.length > 1 ? 1 : 0].x1) / 2, action: look1 }] : [{ leg: 0, x: innerWidth / 2, action: look1 }];
    return groupPass(C, legs, M, { side: P.side, gap: 24, stops, stand: F.STAND, slip: P.slip && { leg: 0, frame: F.SLIP, who: (m) => m.a.kind === "walkerB" } });
  });
}

// ---- the eve from dusk: the pilgrims walk the cards
async function walk(run, X) {
  const { P } = X, side = P.side;
  const legs = routeVia(run, { side, max: P.narrow ? 3 : 4 });
  return castPass(run, { side, legs, stand: F.STAND }, async (C, L) => {
    const Y = { ...X, C }, kinds = WALKERS.slice(0, P.n);
    const M = kinds.map((kind, i) => ({ kind, a: actor(Y, kind, { glow: i === 0 || i === kinds.length - 1, speed: 50 }) }));
    const slipper = P.slip && L ? M.findIndex((m) => m.kind === "child") : -1, helper = slipper >= 0 ? M[slipper + 1] : null;
    const SLIDE = 16;
    // the pause: the leader turns back, the child catches up, everyone stands;
    // in the cold the walkers warm their hands at their mouths, else a nod
    const pause = async () => {
      const lead = M[0].a, d = lead.d;
      C.pose(lead, F.STAND, -d);
      if (slipper >= 0 && helper) {
        const s = M[slipper].a, x0 = s.x;
        C.pose(s, F.SLIP, d);
        run.fx(s.el.sq, [0, -8, 7, -5, 3, 0].map((r) => ({ transform: `rotate(${r * d}deg)` })), { duration: 820, easing: "ease-in-out" });
        s.x += d * SLIDE;
        C.pose(helper.a, F.B, d);
        if (!(await C.move(s.el, [C.at(s, x0, s.y), C.at(s, s.x, s.y)], 650, "cubic-bezier(.2,.7,.3,1)"))) return false;
        if (!(await C.wait(900))) return false;
        C.pose(s, F.STAND, d); C.pose(helper.a, F.STAND, d);
        if (!(await C.wait(400))) return false;
      }
      const hands = M.filter((m) => shapeOf(m.kind) === "walker" && m.a !== lead).map((m) => [m.a, F.A, d]);
      if (P.warm && P.pause > 1000) { await C.hold([[lead, F.A, -d], ...hands], P.pause, 400); }
      else { M.forEach((m, i) => C.wait(i * 160).then((ok) => ok && nod(run, m.a))); if (!(await C.wait(P.pause))) return false; }
      C.pose(lead, F.STAND, d);
      return C.wait(300);
    };
    // the pause in the middle of the second leg, or further on so the whole line stands on that card
    const g = L ? (L.length > 1 ? 1 : 0) : 0, G = L && L[g], len = G ? Math.abs(G.x1 - G.x0) : 0;
    const stops = [{ leg: g, x: G ? G.x0 + legDir(G) * Math.min(len - 10, Math.max(len / 2, (M.length - 1) * 24 + SLIDE + 16)) : innerWidth / 2, action: pause }];
    // on ice the child and the ones behind stand a little further back: it slides up
    const spot = (s, m, i) => trailSpot(L || [edgeLeg(side)], s.leg, s.x, i * 24 + (slipper >= 0 && i >= slipper ? SLIDE : 0));
    return groupPass(C, L, M, { side, gap: 24, stops, stand: F.STAND, beat: "all", spot: L ? spot : undefined });
  });
}

// ---- the day: the serenade and the roses at the church
// The card: one wide enough for the church and the crowd; the church kept
// on the window's card while that card is still there.
function siteCard(run, p) {
  const pass = DECOR.forPass(run.owner), X = run.xx;
  const kept = propLive(X.church) && pass.find((c) => c.el === X.church.data.el);
  if (kept) return kept;
  return pickCard(pass, p.narrow ? 190 : 260, { own: ownCard(run), room: CH_ROOM, spot: { w: (CH.w + 2) * 2, up: CH_ROOM } });
}
// No platform for the people: the church on a stand-in card, the people along the bottom edge.
function standIn(run, X) {
  const { P } = X, cards = DECOR.forDecor(run.owner), card = cards[0];
  if (card) churchOn(run, card, P);
  return castPass(run, { side: P.side, legs: null }, async (C) => {
    const Y = { ...X, C };
    if (P.base === "serenade") {
      // never below one musician and one singer: the song has somebody singing
      const kinds = P.narrow ? ["guitar", "singerA", "trumpet"] : ["guitar", "singerA", "trumpet", "violin", "child"];
      return Promise.all(kinds.map((kind, i) => C.wait(i * 1500).then((go) => {
        if (!go) return false;
        const a = actor(Y, kind, { name: kind === "child" ? "child" : shapeOf(kind) });
        if (!MUSICIANS.includes(kind)) return C.stroll(a, P.side, 12000);
        let n = 0;
        follow(run, a.el, (pos) => { if (pos && ++n % 11 === 0) { const fit = FIT[kind]; rise(run, run.stage, sprites().note, pos.x + pos.d * (pxOf(fit.note[0]) - pos.w / 2), pos.top + pxOf(fit.note[1]), { frame: n % 2, dx: P.lean, up: 26, clear: true }); } }, 100);
        return C.stroll(a, P.side, 12000);
      })));
    }
    const kinds = P.base === "roses" ? ["carrierA", "child"] : ["walkerA", "carrierA", "child"];
    return Promise.all(kinds.map((kind, i) => C.wait(i * 900).then((go) => go && C.stroll(actor(Y, kind, { glow: i === 0 }), P.side, 11000))));
  });
}
async function atChurch(run, X) {
  const { P } = X;
  const card = siteCard(run, P);
  if (!card) return standIn(run, X);
  const d = churchOn(run, card, P), site = siteOf(d);
  if (!site) return standIn(run, X);
  return P.base === "serenade" ? serenade(run, X, card, site) : roses(run, X, card, site);
}
// The serenade (a1): the crowd comes in from the open side and lines up
// facing the church, musicians and singers alternating, the first one 14 px
// short of the steps; they play and sing, notes rising; in the small hours
// two walkers arrive and stand at the back; the song ends, hands together,
// and everyone walks off the way they came.
async function serenade(run, X, card, site) {
  const { P } = X, dIn = site.dIn, L = cardLeg(card, dIn, 12);
  const room = Math.abs(site.steps - L.x0), kinds = crowdOf(P.narrow, placesOf(room));
  const spotX = (i) => site.steps - dIn * (OFF + i * GAP);
  const fits = (x) => (x - L.x0) * dIn >= 0;
  return castPass(run, { side: dIn, legs: [L], stand: F.STAND }, async (C) => {
    const Y = { ...X, C };
    // a lantern glow on the first and the last of the crowd
    const M = kinds.map((kind, i) => ({ kind, a: actor(Y, kind, { name: kind === "child" ? "child" : shapeOf(kind), glow: i === 0 || i === kinds.length - 1 }), x: onLeg(L, spotX(i)) }));
    // the furthest in walks first
    const comeIn = (m, i) => C.wait(i * 700).then((go) => go && C.drop(m.a, L, L.x0, dIn)).then((go) => go && C.walk(m.a, L, m.x)).then((go) => go && (C.pose(m.a, F.STAND, dIn), true));
    if (!(await Promise.all(M.map(comeIn))).every(Boolean)) return;
    const players = M.filter((m) => MUSICIANS.includes(m.kind)).map((m) => m.a), singers = M.filter((m) => !MUSICIANS.includes(m.kind)).map((m) => m.a);
    // the walkers of the night come along the card and stand at the back
    const back = M[M.length - 1].x, late = arriversOf(P).map((kind, j) => ({ kind, x: back - dIn * GAP * (j + 1) })).filter((w) => fits(w.x));
    const arrive = late.length ? C.wait(4000).then(async (go) => {
      if (!go) return false;
      const W = late.map((w, j) => ({ ...w, a: actor(Y, w.kind, { glow: j === 0 || j === late.length - 1, speed: 46 }) }));
      const ok = await Promise.all(W.map((w, j) => C.wait(j * 900).then((g2) => g2 && C.drop(w.a, L, L.x0, dIn)).then((g2) => g2 && C.walk(w.a, L, w.x)).then((g2) => g2 && (C.pose(w.a, P.warm ? F.A : F.STAND, dIn), true))));
      M.push(...W);
      return ok.every(Boolean);
    }) : Promise.resolve(true);
    if (!(await sing(Y, players, singers, dIn, 11000))) return;
    if (!(await arrive)) return;
    // the song ends: the instruments lowered, the singers' hands together
    for (const a of players) C.pose(a, F.STAND, dIn);
    if (!(await C.hold(singers.filter((a) => a.kind !== "child").map((a) => [a, F.B, dIn]), 1500))) return;
    for (const m of M) C.pose(m.a, F.STAND, dIn);
    if (!(await C.wait(800))) return;
    // they leave the way they came, the back of the crowd first
    const order = [...M].sort((p, q) => (p.a.x - q.a.x) * dIn);
    await Promise.all(order.map((m, i) => C.wait(i * 350).then((go) => go && C.walk(m.a, L, L.x0)).then((go) => go && C.exit(m.a, -dIn))));
  });
}
// The roses (a2, t3): carriers come to the church card by a route whose last
// leg is that card, coming from the door's side; one lays a bunch on the
// ledge below the niche and goes in after the others; in alternate
// sequences two people come out and walk off as one goes in. In the
// morning a guitar and a trumpet stand by the steps and play.
function rosesRoute(run, card, site) {
  const r = routeToCard(run, card.el, site.dIn, { room: 56 });
  const own = [cardLeg(card, site.dIn, 12)];
  if (!r || r.legs.length < 2) return own;
  const L = r.legs[r.k], prev = r.legs[r.k - 1], near = site.box.x + (site.dIn > 0 ? 0 : site.box.w);
  // the last leg walks towards the door, and nothing jumps over the church
  if (legDir(L) !== site.dIn || (prev && (prev.x1 - near) * site.dIn > -8) || (L.x0 - near) * site.dIn > -40) return own;
  return r.legs.slice(0, r.k + 1);
}
async function roses(run, X, card, site) {
  const { P } = X, dIn = site.dIn, legs = rosesRoute(run, card, site), k = legs.length - 1, L = legs[k];
  const who = rosesCast(P), door = site.door;
  return castPass(run, { side: dIn, legs, stand: F.STAND }, async (C) => {
    const Y = { ...X, C }, on = { go: true };
    const band = P.band ? playBand(run, Y, L, site, P.narrow ? ["guitar"] : ["guitar", "trumpet"], on) : null;
    const goIn = async (a, kind) => {
      if (!(await walkRoute(C, legs, { a, g: null }, k, onLeg(L, door - dIn * 2), { speed: a.speed, frame: F.JUMP }))) return false;
      if (kind === "child") { if (!(await C.hold([[a, F.B, dIn]], 900))) return false; }
      return throughDoor(C, a, door, false, { L, stand: F.STAND });
    };
    let ok;
    if (!P.out) {
      const lay = actor(Y, who.lay, { name: "carrier", glow: 1 }), m = { a: lay, g: null };
      const others = who.in.map((kind, i) => ({ kind, a: actor(Y, kind, { name: kind === "child" ? "child" : "carrier", glow: i === who.in.length - 1 }) }));
      const layer = (async () => {
        if (!(await walkRoute(C, legs, m, k, onLeg(L, site.lay), { speed: lay.speed, frame: F.JUMP }))) return false;
        C.pose(lay, F.STAND, dIn);
        const D = diaryOf(run, "guDate"), laid = D.st.roses || 0;
        if (laid < 3) {
          if (!(await C.wait(400))) return false;
          C.pose(lay, F.A, dIn);
          if (!(await C.wait(700))) return false;
          diaryMark(D, "roses", laid + 1);
          if (propLive(run.xx.church)) setDecor(run.xx.church, "roses", laid + 1);
          if (!(await C.wait(500))) return false;
          C.swap(lay, sprites()[LAID[who.lay]]);
          C.pose(lay, F.STAND, dIn);
        }
        if (!(await C.wait(1600))) return false;
        return throughDoor(C, lay, door, false, { L, stand: F.STAND });
      })();
      const rest = others.map((o, i) => C.wait(1800 + i * 1400).then((go) => go && goIn(o.a, o.kind)));
      ok = (await Promise.all([layer, ...rest])).every(Boolean);
    } else {
      // two come out at the door, stand a moment facing away from the wall, and walk off; one goes in past them
      const outs = who.out.map((kind, i) => actor(Y, kind, { name: "walker", glow: i === 0 }));
      const leave = outs.map((a, i) => C.wait(i * 900).then(async (go) => {
        if (!go) return false;
        C.place(a, door, L.y, -dIn); a.el.style.opacity = "0";
        if (!(await throughDoor(C, a, door, true, { d: -dIn, stand: F.STAND }))) return false;
        if (!(await C.walk(a, L, onLeg(L, door - dIn * (30 + i * 22))))) return false;
        C.pose(a, F.STAND, -dIn);
        if (!(await C.wait(1200))) return false;
        return (await C.walk(a, L, L.x0)) && C.exit(a, -dIn);
      }));
      const comer = C.wait(1500).then((go) => go && goIn(actor(Y, who.in[0], { name: "carrier", glow: 1 }), who.in[0]));
      ok = (await Promise.all([...leave, comer])).every(Boolean);
    }
    if (ok) await C.wait(1200);
    on.go = false;
    if (band) await band;
  });
}
// The morning's musicians by the steps: they fade in where they stand, play
// with notes rising while on.go, and step away.
async function playBand(run, Y, L, site, kinds, on) {
  const { C } = Y, dIn = site.dIn, R = { C, L };
  const M = kinds.map((kind, i) => ({ a: actor(Y, kind), x: onLeg(L, site.steps - dIn * (OFF + 6 + i * GAP)) }));
  try {
    await Promise.all(M.map((m) => routeStepIn(R, m.a, m.x, dIn)));
    let i = 0;
    while (on.go) {
      if (!(await C.hold(M.map((m) => [m.a, [F.A, F.B], dIn]), 1100, 300))) return false;
      noteFrom(Y, M[i % M.length].a, i);
      i++;
    }
    for (const m of M) C.pose(m.a, F.STAND, dIn);
    return (await Promise.all(M.map((m) => routeStepOut(R, m.a, -dIn)))).every(Boolean);
  } catch (e) { if (e !== STOP) throw e; return false; }
}

// ---- one sequence
async function show(run, ctx) {
  run.xx = run.xx || { seq: 0, church: null };
  const seq = run.xx.seq++, narrow = innerWidth < 600, P = plan(ctx, seq, narrow), look = LOOKS.of(ctx);
  if (!(await run.settle(1500))) return;
  const X = { run, ctx, P, look };
  if (P.base === "ready") await ready(run, X);
  else if (P.base === "walk") await walk(run, X);
  else await atChurch(run, X);
  await run.sleep(1200);
}

defineSeason({
  id: "guadalupe-us",
  name: "Our Lady of Guadalupe",
  aka: ["Día de la Virgen de Guadalupe", "Feast of Our Lady of Guadalupe", "Fiesta de Nuestra Señora de Guadalupe"],
  since: "0.3.2",
  cultures: ["usa"],
  date: DATE.fixed(12, 12),
  region: "Mexican American communities",
  parts: { lead: { days: 1 }, after: { days: 0 } },
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "clear-night", phase: "night" },
    actor: { name: "a rose carrier", select: '[data-sf-actor="carrier"]' },
    decor: { name: "the church", id: "guadalupe-church", min: 1 },
  },
  internals: {
    ART, sprites, SHEETS, CAST, LAID, F, CH, CHURCH, IMAGE, IMAGE_ROWS, BUNCH, NOTE, SCENES, DRIFT, CROWD, CROWD_NARROW, WALKERS, GAP, OFF,
    plan, crowdOf, arriversOf, rosesCast, placesOf, churchFrame,
  },
});
} // end of the show's own code
}

// toussaint-fr: La Toussaint (France, 1–2 November), a day of mourning, the quietest show: a low wall with an iron gate and a path on one card; in the morning a family of several ages walks along the wall with pots of chrysanthemums and goes in at the gate; in the afternoon a pot is set down and turned to face the path and they stand together a while; at dusk a small candle is lit in a glass and a hand shelters it; in the evening two people stand by steady candles and flowers; in the small hours only the flowers and the lights are there
//
// No grave is drawn, no cross, nothing from Halloween, no saints or clergy, no
// words. Nobody jumps, slips, waves or smiles; the figures are plain and calm,
// with no sunglasses and no glow of their own. The only light is the candle's,
// held still. Every time of day, the glass and the hand, the wall and the gate
// and all the weather behaviour are the show's own.

// ---- palette: PAL plus the show's own colours
const TS_PAL = {
  ...PAL,
  // coats (and their shades): navy, plum, moss, taupe
  "1": "#46598a", "2": "#33426a", "3": "#7a5274", "4": "#5a3c58", "5": "#5b7862", "6": "#425a49", "7": "#86746a", "8": "#63544b",
  G: "#c3c7cf", // grey hair
  // flower heads (light, shade): white, yellow, rust, mauve, crimson
  W: "#fbf6e6", w: "#cfc6ae", Y: "#f6cb45", y: "#c48a1f", O: "#e07c34", Q: "#a84c1f", M: "#c275bd", N: "#8a4a88", R: "#c23c4c", V: "#7f2233",
  L: "#4f8f4c", e: "#2f6236", T: "#b96a42", t: "#8a472c", // leaves; the clay pot
  H: "#b9d9ea", X: "#f4ecd2", F: "#ffaf35", f: "#fff0a0", // the glass, the wax, the flame
  C: "#d6cdba", S: "#aca292", m: "#80776a", I: "#79869b", P: "#cfc3a6", p: "#ab9d7e", // stone, mortar, iron, gravel
};

// ---- a pot of chrysanthemums, 13 × 13: a mound of round flower heads (a:
// petal, b: the petals' shade, e: dark green between the heads) in a clay
// pot. turned: seen from its side, its leaves towards the path, before it is
// turned to face it. look: 0 plain, 1 rimed by frost, 2 under snow.
// Frame: colour * 6 + turned * 3 + look.
const BLOOMS = [["W", "w"], ["Y", "y"], ["O", "Q"], ["M", "N"], ["R", "V"]];
const DOME = [
  ".....aaa.....",
  "....aabaa....",
  ".aaaebabeaaa.",
  "aabeeebeeebaa",
  "abeaaaeaaaeba",
  "aeaabeaabaaea",
  ".eabaeababae.",
  ".eaabeaabaae.",
  ".eeaaaeaaaee.",
];
// turned away: the heads lean to one side, the leaves show on the other
const SIDE = DOME.map((r, y) => [...r].map((c, x) => (c !== "." && x >= 7 - (y > 5 ? 1 : 0) && y > 1 ? ((x + 2 * y) % 5 < 2 ? "e" : "L") : c)).join(""));
const POT_BASE = [".TTTTTTTTTTt.", "..ttttttttt..", "..TTTTTTTTt..", "...TTTTTTt..."];
const PTW = 13;
function potRows(colour, turned, look) {
  const [a, b] = BLOOMS[colour];
  const top = (turned ? SIDE : DOME).map((r) => r.replace(/a/g, a).replace(/b/g, b));
  const rows = [...top, ...POT_BASE].map((r) => [...r]);
  if (look) for (let x = 0; x < PTW; x++) {
    const y = rows.findIndex((r) => r[x] !== ".");
    if (y < 0) continue;
    rows[y][x] = "n";
    if (look === 2 && y < 7) rows[y + 1][x] = "n";
    for (let k = y + 2; k < 8; k++) if ((x * 3 + k * 5) % 7 === 0) rows[k][x] = look === 2 ? "n" : "g";
  }
  return rows.map((r) => r.join(""));
}
const POT = [];
for (let c = 0; c < BLOOMS.length; c++) for (let turned = 0; turned < 2; turned++) for (let look = 0; look < 3; look++) POT.push(potRows(c, turned, look));
const potFrame = (colour, turned, look) => colour * 6 + (turned ? 3 : 0) + look;

// ---- the candle in its glass, 5 × 8: 0 unlit, 1 lit (a still flame)
const CANDLE_ROWS = [
  [".....", ".....", ".....", "H.k.H", "H.X.H", "HXXXH", "HXXXH", "HHHHH"],
  [".....", "..F..", ".FfF.", "HFfFH", "H.X.H", "HXXXH", "HXXXH", "HHHHH"],
];

// ---- the people, 18 × 23, facing right, on one sheet each. Frames: 0–3 walk,
// 4 and 5 stand (no jump or slip is ever played), 6 stand, 7 head bowed,
// 8 and 9 walk carrying, 10 stand carrying; the woman also kneels: 11 setting
// a pot down, 12 one hand round the unlit candle, 13 one hand round the lit
// candle, 14 both hands round it (in wind).
const PW = 18, PH = 23;
const PEOPLE = {
  woman: { hair: "a", coat: "3", shade: "4", h: 23, long: true, skirt: true },
  man: { hair: "k", coat: "1", shade: "2", h: 23 },
  elder: { hair: "G", coat: "7", shade: "8", h: 21, stoop: 1, skirt: true },
  child: { hair: "b", coat: "5", shade: "6", h: 17 },
};
const WALK = [[-1, 1], [0, 0], [1, -1], [0, 0]];
function personRows(k, o = {}) {
  const g = grid(PW, PH), [P, H, V] = pen(g);
  const kid = k.h < 20, top = PH - k.h, bow = o.bow ? 1 : 0, hx = 6 + (k.stoop || 0) + bow, hy = top + bow;
  // coat
  const c0 = top + (kid ? 5 : 6), c1 = PH - (kid ? 5 : 6);
  for (let y = c0; y <= c1; y++) {
    const flare = k.skirt && y > c1 - 4 ? 1 : 0;
    H(6 - flare, 11 + flare, y, k.coat);
    P(6 - flare, y, k.shade);
  }
  // legs and shoes
  const [a, b] = o.legs || [0, 0];
  for (let y = c1 + 1; y < PH - 1; y++) {
    const low = y >= PH - 3;
    H(7 + (low ? a : 0), 8 + (low ? a : 0), y, "k");
    H(9 + (low ? b : 0), 10 + (low ? b : 0), y, "a");
  }
  H(7 + a, 8 + a, PH - 1, "k");
  H(9 + b, 11 + b, PH - 1, "k");
  // head: hair over the crown and the back, a calm face in profile
  H(hx + 1, hx + 4, hy, k.hair);
  H(hx, hx + 5, hy + 1, k.hair);
  for (let y = hy + 2; y <= hy + 4; y++) { H(hx, hx + 1, y, k.hair); H(hx + 2, hx + 5, y, "s"); }
  if (bow) H(hx + 2, hx + 4, hy + 2, k.hair);
  P(hx + 4, hy + 3 + bow, "k");
  if (k.long) for (let y = hy + 5; y <= hy + 7; y++) H(hx, hx + 1, y, k.hair);
  H(hx + 2, hx + 4, hy + 5, "s");
  // the arm
  const arm = c0 + 1, len = kid ? 3 : 5;
  if (o.carry) {
    V(8, arm, arm + 3, k.shade); V(9, arm + 1, arm + 3, k.shade);
    H(9, 12, arm + 3, k.shade); H(13, 13, arm + 3, "s");
  } else {
    V(8, arm, arm + len - 1, k.shade); V(9, arm, arm + len - 1, k.shade);
    H(8, 9, arm + len, "s");
  }
  return out(g);
}
// The kneeler, the candle's left side at column CX (its foot on the ground).
const CX = 12;
function kneelRows(k, mode) {
  const g = grid(PW, PH), [P, H, V] = pen(g);
  // the folded legs and the skirt on the ground
  H(2, 9, 19, k.coat); H(2, 10, 20, k.coat); H(1, 10, 21, k.shade); H(1, 4, 22, "k"); H(8, 10, 22, k.coat);
  // the back, leaning forward
  for (let y = 12; y <= 18; y++) { const x = 3 + Math.floor((18 - y) / 3); H(x, x + 5, y, k.coat); P(x, y, k.shade); }
  // the head, bowed over the hands
  H(6, 9, 6, k.hair); H(5, 10, 7, k.hair);
  H(5, 6, 8, k.hair); H(7, 10, 8, "s");
  H(5, 6, 9, k.hair); H(7, 10, 9, "s"); P(9, 9, "k");
  H(5, 6, 10, k.hair); H(7, 10, 10, "s");
  H(5, 6, 11, k.hair); H(8, 9, 11, "s");
  V(5, 12, 13, k.hair); V(6, 12, 13, k.hair);
  if (mode === "set") {
    line(g, 7, 13, 11, 17, k.shade); line(g, 8, 13, 12, 17, k.shade);
    H(12, 13, 18, "s");
    return out(g);
  }
  // the candle, drawn under the hands
  CANDLE_ROWS[mode === "unlit" ? 0 : 1].forEach((r, y) => [...r].forEach((ch, x) => { if (ch !== ".") px(g, CX + x, PH - 8 + y, ch); }));
  // the near hand, cupped round the flame: palm behind it, fingers curled over
  line(g, 7, 13, 9, 17, k.shade); line(g, 8, 13, 10, 17, k.shade);
  V(10, 16, 19, "s"); V(11, 15, 19, "s"); P(12, 15, "s"); P(13, 14, "s"); P(12, 14, "s"); P(12, 19, "s");
  if (mode === "both") { V(17, 15, 19, "s"); P(16, 14, "s"); P(15, 14, "s"); P(16, 19, "s"); }
  return out(g);
}
const sheet = (k) => [
  ...WALK.map((legs) => personRows(k, { legs })), personRows(k), personRows(k), personRows(k), personRows(k, { bow: true }),
  personRows(k, { carry: true, legs: [-1, 1] }), personRows(k, { carry: true, legs: [1, -1] }), personRows(k, { carry: true }),
];
const F = { STAND: 6, BOW: 7, CARRY: 8, HOLD: 10, SET: 11, UNLIT: 12, LIT: 13, BOTH: 14 };
const SHEETS = {
  woman: [...sheet(PEOPLE.woman), ...["set", "unlit", "lit", "both"].map((m) => kneelRows(PEOPLE.woman, m))],
  man: sheet(PEOPLE.man), elder: sheet(PEOPLE.elder), child: sheet(PEOPLE.child),
};
const SNOWS = Object.fromEntries(Object.entries(SHEETS).map(([n, f]) => [n, snowTop(f, { rel: true })]));

// ---- the gate, 30 × 28 (painted without the outline ring, so the iron bars
// stay apart): two stone pillars with rounded caps and nothing on top, spear-
// tipped bars. 0 shut, 1 ajar, 2 open; 3–5 the same with snow on the caps.
function gateRows(open, snow) {
  const g = grid(30, 28), [P, H, V] = pen(g);
  // an iron arch from pillar to pillar, over the way in
  const over = (x) => 5 - Math.round(4 * Math.sin((Math.PI * (x - 5)) / 19));
  for (let x = 6; x <= 23; x++) { P(x, over(x), "I"); if (x === 8 || x === 21) V(x, over(x), over(x) + 2, "I"); }
  // the two leaves: shut, ajar, or swung in (narrower, their top falling away)
  const top = (x) => (open === 2 ? 10 + (x < 15 ? x - 6 : 23 - x) : 12 - Math.round(3 * Math.sin((Math.PI * (x - 6)) / 17)));
  const leaves = open === 0 ? [[6, 14], [15, 23]] : open === 1 ? [[6, 12], [17, 23]] : [[6, 10], [19, 23]];
  for (const [a, b] of leaves) {
    for (let x = a; x <= b; x++) {
      P(x, top(x), "I");
      if ((x - a) % 2 === 0) { V(x, top(x), 26, "I"); P(x, top(x) - 1, "I"); }
    }
    H(a, b, 18, "I"); H(a, b, 24, "I");
  }
  for (const x0 of [0, 24]) {
    H(x0 + 1, x0 + 4, 1, "o"); H(x0 + 1, x0 + 4, 2, snow ? "n" : "C");
    H(x0, x0 + 5, 3, snow ? "n" : "C"); H(x0, x0 + 5, 4, "C"); H(x0, x0 + 5, 5, "o");
    for (let y = 6; y <= 27; y++) {
      P(x0, y, "o"); H(x0 + 1, x0 + 4, y, "S"); P(x0 + 5, y, "o");
      if (y % 5 === 0) H(x0 + 1, x0 + 4, y, "m");
    }
    H(x0, x0 + 5, 27, "o");
  }
  return g.map((r) => r.join(""));
}
const GATE = [0, 1].flatMap((snow) => [0, 1, 2].map((o) => gateRows(o, snow)));
// ---- the wall, 16 × 13, a tile: a pale coping on dressed stones. 0 plain,
// 1 rimed, 2 snow.
function wallRows(look) {
  const g = grid(16, 13), [P, H, V] = pen(g);
  H(0, 15, 0, "o"); H(0, 15, 1, look === 2 ? "n" : "C"); H(0, 15, 2, look === 2 ? "n" : "C"); H(0, 15, 3, "o");
  for (let y = 4; y <= 11; y++) H(0, 15, y, "S");
  H(0, 15, 7, "m"); V(5, 4, 6, "m"); V(13, 4, 6, "m"); V(1, 8, 11, "m"); V(9, 8, 11, "m");
  H(0, 15, 12, "o");
  if (look === 1) for (let x = 0; x < 16; x += 3) { P(x, 1, "n"); P(x + 1, 4, "n"); }
  return g.map((r) => r.join(""));
}
const WALL = [0, 1, 2].map(wallRows);
const PATH = [["PPPpPPPPPPpPPPPP", "pPPPPPpPPpPPPPpP"], ["nnnnnnnnnnnnnnnn", "nPnnnnpnnnnnPnnn"]];

const art = (frames, o) => ({ frames, pal: TS_PAL, ...o });
const ART = {
  woman: art(SHEETS.woman), man: art(SHEETS.man), elder: art(SHEETS.elder), child: art(SHEETS.child),
  womanSnow: art(SNOWS.woman, { ring: false }), manSnow: art(SNOWS.man, { ring: false }), elderSnow: art(SNOWS.elder, { ring: false }), childSnow: art(SNOWS.child, { ring: false }),
  pot: art(POT), candle: art(CANDLE_ROWS), gate: art(GATE, { ring: false }), wall: art(WALL, { ring: false }), path: art(PATH, { ring: false }),
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
function sceneOf(ctx) {
  switch (ctx.phase) {
    case "dawn": return "early";
    case "morning": return "walk";
    case "afternoon": return "set";
    case "dusk": return "light";
    default: return smallHours(ctx) ? "small" : "evening";
  }
}
const CASTS = { early: ["elder", "man"], walk: ["woman", "child", "man", "elder"], set: ["woman", "man", "child"], light: ["woman", "man", "child"], evening: ["man", "elder"], small: [] };
const POTS = { early: 1, walk: 2, set: 3, light: 4, evening: 4, small: 4 };
const CANDLES = { evening: 3, small: 2 };
// plan(ctx, width): everything a sequence needs. Both days are alike.
function plan(ctx, width = 1280) {
  const scene = sceneOf(ctx), f = ctx.family, band = ctx.band;
  const wild = f === "storm" || f === "exceptional";
  let cast = CASTS[scene].slice();
  if (cast.length > 3 && (width < 600 || wild)) cast = ["woman", "child", "elder"];
  return {
    scene, cast,
    pots: POTS[scene], candles: CANDLES[scene] || 0,
    gate: scene === "small" ? 0 : 2,
    look: f === "snow" ? 2 : band === "freezing" ? 1 : 0, // of the pots, the wall and the path
    umbrella: f === "rain" || f === "storm",
    both: windOf(ctx) >= 2, // both hands round the flame
    glow: f === "fog" ? 52 : 36,
    room: f === "rain" || f === "storm" ? 76 : 64,
  };
}

// ---- where things are (px in the gate's box, the gate at the right end; a
// box with the gate on the left is the mirror of it)
const BH = 56, GW = 60, POTW = 30, CANDLEW = 14;
const boxW = (cardWidth) => Math.max(172, Math.min(240, Math.floor(cardWidth) - 10));
const potStep = (W) => Math.max(20, Math.min(28, Math.floor((W - 136) / 3)));
const potX = (W, i) => 4 + potStep(W) * i; // left edge of pot slot i (0–3)
const candleX = (W, i) => potX(W, [2, 0, 1][i]) + 22; // left edge of candle slot i (0–2)
const SPOT = { start: (W) => 14, near: (W) => W - 74, far: (W) => W - 98, gate: (W) => W - GW / 2 };
const mx = (flip, W, x, w = 0) => (flip ? W - x - w : x); // a left edge (w) or a centre (0)

// ---- the decoration: the wall, the path, the gate, the pots and candles
function drawGate(box) {
  const S = sprites(), d = box.data, W = d.W, flip = d.flip, wl = W - GW;
  const tiles = (sp, f, left, w, top) => {
    let h = `<div style="position:absolute;left:${left}px;top:${top}px;width:${w}px;height:${sp.h}px;overflow:hidden">`;
    for (let x = 0; x < w; x += sp.w) h += frameHtml(sp, f, x, 0);
    return h + "</div>";
  };
  let h = tiles(S.wall, d.look, mx(flip, W, 0, wl), wl, BH - S.path.h - S.wall.h + 2)
    + tiles(S.path, d.look === 2 ? 1 : 0, 0, W, BH - S.path.h)
    + frameHtml(S.gate, (d.look === 2 ? 3 : 0) + d.gate, mx(flip, W, wl, GW), BH - S.gate.h, { attrs: "data-gate" });
  d.pots.forEach((p, i) => {
    h += frameHtml(S.pot, potFrame(p.colour, p.turned, d.look), mx(flip, W, potX(W, i), POTW), BH - S.pot.h, { attrs: `data-pot="${i}" data-turned="${p.turned ? 1 : 0}"` });
  });
  for (let i = 0; i < d.candles; i++) {
    const x = mx(flip, W, candleX(W, i), CANDLEW), cy = BH - S.candle.h + 8;
    h += steadyGlowHtml(d.glow, x + CANDLEW / 2, cy, { attrs: "data-light" }) + frameHtml(S.candle, 1, x, BH - S.candle.h, { attrs: "data-candle" });
  }
  box.el.innerHTML = h;
}
const stateOf = (run) => run.tsn || (run.tsn = { d: null, flip: Math.random() < 0.5, set: false, lit: 0 });
const potList = (n) => Array.from({ length: n }, (_, i) => ({ colour: i, turned: false }));
function dataFor(st, P) {
  const extra = st.set && P.pots === 3 ? 1 : 0; // the pot set down stays
  return {
    look: P.look, gate: P.gate, glow: P.glow,
    pots: potList(Math.min(4, P.pots + extra)).map((p) => (p.colour === 3 && extra ? { colour: 4, turned: false } : p)),
    candles: P.scene === "small" ? P.candles : Math.min(3, Math.max(P.candles, st.lit)),
  };
}
// The set piece on one card, made once a window and set to this sequence's
// weather and time of day. → it, or null without a card to stand on.
function setPiece(run, st, P) {
  const S = sprites();
  if (st.d && !st.d.dead) {
    Object.assign(st.d.data, dataFor(st, P));
    DECOR.redraw(st.d);
    return st.d;
  }
  const own = ownCard(run), cards = DECOR.forDecor(run.owner);
  const o = { own, room: P.room, tall: BH };
  const c = pickCard(cards, 250, o) || pickCard(cards, 182, o);
  if (!c) return null;
  const W = boxW(c.width), el = c.el;
  st.d = run.decorate({
    id: "gate", zone: "centre-top", at: st.flip ? 0.3 : 0.7, w: W, h: BH, inset: 4, sink: 2,
    pick: (cs) => cs.filter((k) => k.el === el),
    data: { W, flip: st.flip, ...dataFor(st, P) },
    draw: drawGate,
    grow: (box) => fadeIn(box, 1200),
    leave: (g) => fadeOut(g, 1800),
  });
  return st.d.dead ? null : st.d;
}
const redraw = (d) => { if (d && !d.dead) DECOR.redraw(d); };

// ---- the cast
// data-sf-actor names, written out for the self-test's conformance check
const NAMES = { woman: { name: "woman" }, man: { name: "man" }, elder: { name: "elder" }, child: { name: "child" }, pot: { name: "pot" }, candle: { name: "candle" } };
const SPEED = 22, CYCLE = 900; // px/s, ms a step cycle: a slow walk
const GAP = 2300; // ms between one walker and the next
const UMB = { woman: [10, -18], man: [10, -18], elder: [12, -14], child: [10, -6] };
const POT_HELD = { woman: [24, 14], man: [24, 14], elder: [26, 18], child: [22, 22] };

function person(X, kind, colour) {
  const { run, S, C, look, P } = X;
  const a = C.actor(S[kind], NAMES[kind].name, { dress: (el) => {
    LOOKS.dress(run, el, look, { umbrella: UMB[kind], strips: { snow: S[`${kind}Snow`] }, sweat: false, mouth: [6, PH * 2 - PEOPLE[kind].h * 2 + 10] });
  } });
  a.kind = kind;
  a.el.style.opacity = "0";
  if (colour != null) {
    const [x, y] = POT_HELD[kind];
    wearFrame(a.el, S.pot, x, y, "pot", potFrame(colour, 0, P.look));
    a.carry = F.CARRY;
  }
  return a;
}
const rest = (a) => (a.carry ? F.HOLD : F.STAND);
const at = (X, x) => X.x0 + mx(X.flip, X.W, x);
// Fade in where it stands, facing d, in frame f (never a drop from above).
async function comeIn(X, a, x, d, f = rest(a), ms = 900) {
  const { C } = X;
  C.place(a, at(X, x), X.y, d);
  C.pose(a, f, d);
  return C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], ms);
}
async function walkTo(X, a, x, f) {
  const to = at(X, x);
  if (!(await X.C.walk(a, X.leg, to, a.speed))) return false;
  X.C.pose(a, f != null ? f : rest(a));
  return true;
}
// Gone by fading, where it is (in at the gate, or off the end of the path).
const vanish = (X, a, ms = 900) => X.C.move(a.el, [{ ...X.C.at(a, a.x, a.y), opacity: 1 }, { ...X.C.at(a, a.x, a.y), opacity: 0 }], ms);
// Walk to the gate from where it stands, and go in.
const after = async (X, ms, fn) => (await X.C.wait(ms)) && fn();
const gateIn = async (X, a) => (await walkTo(X, a, SPOT.gate(X.W))) && vanish(X, a);
// A pot or a candle standing on the ground, fixed to the screen (no cards).
async function still(X, sp, name, x, frame, glow) {
  const { C } = X, a = C.actor(sp, name.name);
  a.el.style.opacity = "0";
  if (glow) a.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(X.P.glow, a.w / 2, a.h - 14, { attrs: "data-light" }));
  C.place(a, at(X, x), X.y, 1);
  C.pose(a, frame);
  await C.move(a.el, [{ ...C.at(a, a.x, a.y), opacity: 0 }, { ...C.at(a, a.x, a.y), opacity: 1 }], 900);
  return a;
}

// ---- the scenes
// Dawn and morning: along the wall with their pots, in at the gate.
async function walkIn(X) {
  const d = X.dir, cast = X.P.cast.map((k, i) => person(X, k, [0, 1, 2, 3][i]));
  await Promise.all(cast.map((a, i) => after(X, i * GAP, async () => (await comeIn(X, a, SPOT.start(X.W), d)) && gateIn(X, a))));
}
// Afternoon: the woman kneels, sets her pot down and turns it to face the
// path; they stand together a while, then go in.
async function setDown(X) {
  const { P, C, st, S } = X, d = X.dir, W = X.W, slot = potList(P.pots).length; // the free place
  const carry = !st.set || !X.deco;
  const woman = person(X, "woman", carry ? 4 : null), others = P.cast.slice(1).map((k) => person(X, k));
  const spots = [SPOT.near(W), SPOT.far(W)];
  const kneelAt = potX(W, slot) - 2;
  await Promise.all([
    (async () => (await comeIn(X, woman, SPOT.start(W), d)) && walkTo(X, woman, kneelAt))(),
    ...others.map((a, i) => after(X, (i + 1) * GAP, async () => (await comeIn(X, a, SPOT.start(W), d)) && (await walkTo(X, a, spots[i])) && (C.pose(a, F.STAND, -d), true))),
  ]);
  if (C.halted) return;
  C.pose(woman, F.SET, d);
  if (carry) {
    if (!(await C.wait(700))) return;
    const held = woman.el.querySelector('[data-look="pot"]');
    if (held) held.remove();
    woman.carry = null;
    if (X.deco) {
      st.set = true;
      X.deco.data.pots = [...X.deco.data.pots, { colour: 4, turned: true }];
      redraw(X.deco);
      if (!(await C.wait(1600))) return;
      X.deco.data.pots = X.deco.data.pots.map((p, i) => (i === X.deco.data.pots.length - 1 ? { colour: p.colour, turned: false } : p));
      redraw(X.deco);
    } else {
      const pot = await still(X, S.pot, NAMES.pot, kneelAt + 30, potFrame(4, 1, P.look));
      if (!(await C.wait(1600))) return;
      C.pose(pot, potFrame(4, 0, P.look));
    }
  }
  if (!(await C.wait(900))) return;
  // together, heads bowed
  C.pose(woman, F.BOW, d);
  for (const a of others) C.pose(a, F.BOW, -d);
  if (!(await C.wait(5000))) return;
  await Promise.all([woman, ...others].map((a, i) => after(X, i * 900, () => gateIn(X, a))));
}
// Dusk: she kneels by the pots, lights the candle and shelters it.
async function lightOne(X) {
  const { P, C, st, S } = X, d = X.dir, W = X.W;
  const n = X.deco ? X.deco.data.candles : 0, slot = Math.min(2, n), x = candleX(W, slot) - 4;
  const woman = person(X, "woman"), others = P.cast.slice(1).map((k) => person(X, k));
  const spots = [SPOT.near(W), SPOT.far(W)];
  await Promise.all([
    (async () => (await comeIn(X, woman, SPOT.start(W), d)) && walkTo(X, woman, x))(),
    ...others.map((a, i) => after(X, (i + 1) * GAP, async () => (await comeIn(X, a, SPOT.start(W), d)) && (await walkTo(X, a, spots[i])) && (C.pose(a, F.BOW, -d), true))),
  ]);
  if (C.halted) return;
  if (n >= 3) {
    // every place has its light: they only stand together
    C.pose(woman, F.BOW, d);
    if (!(await C.wait(5000))) return;
  } else {
    C.pose(woman, F.UNLIT, d);
    if (!(await C.wait(1600))) return;
    C.pose(woman, P.both ? F.BOTH : F.LIT, d);
    const glow = document.createElement("div");
    glow.innerHTML = steadyGlowHtml(P.glow, (CX + 3.5) * 2, woman.h - 10, { attrs: "data-light" });
    woman.el.fl.insertBefore(glow.firstChild, woman.el.fl.firstChild);
    C.run.fx(woman.el.fl.firstChild, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, easing: "ease-in" });
    if (!(await C.wait(P.both ? 5000 : 3200))) return;
    // the candle stays where it was lit, and she stands
    if (X.deco) {
      st.lit = Math.min(3, n + 1);
      X.deco.data.candles = st.lit;
      redraw(X.deco);
    } else await still(X, S.candle, NAMES.candle, candleX(W, slot) + CANDLEW / 2, 1, true);
    const light = woman.el.fl.querySelector("[data-light]");
    if (light) light.remove();
    C.pose(woman, F.STAND, d);
    if (!(await C.wait(700))) return;
    C.pose(woman, F.BOW, d);
    if (!(await C.wait(3500))) return;
  }
  await Promise.all([woman, ...others].map((a, i) => after(X, i * 900, () => gateIn(X, a))));
}
// Evening: two stand together by the flowers and the lights, then walk
// slowly back along the path.
async function standBy(X) {
  const { P, C, S } = X, d = X.dir, W = X.W, spots = [SPOT.near(W), SPOT.far(W)];
  if (!X.deco) { await still(X, S.pot, NAMES.pot, potX(W, 1) + POTW / 2, potFrame(1, 0, P.look)); await still(X, S.candle, NAMES.candle, potX(W, 2) + POTW / 2, 1, true); }
  const cast = P.cast.map((k) => person(X, k));
  await Promise.all(cast.map((a, i) => comeIn(X, a, spots[i], -d, F.BOW, 1400)));
  if (!(await C.wait(8000))) return;
  await Promise.all(cast.map((a, i) => after(X, i * 800, async () => (await walkTo(X, a, SPOT.start(W))) && vanish(X, a, 1400))));
}
const SCENES = { early: walkIn, walk: walkIn, set: setDown, light: lightOne, evening: standBy };

// ---- one sequence
async function toussaint(run, ctx) {
  const P = plan(ctx, innerWidth), st = stateOf(run), S = sprites();
  if (!(await run.settle(1500))) return;
  const deco = setPiece(run, st, P);
  const b = deco && firstBox(deco);
  // the cards the people can walk on (never a stand-in)
  const card = b && DECOR.forPass(run.owner).find((c) => c.el === b.card.el);
  const W = deco ? deco.data.W : boxW(innerWidth);
  if (P.scene === "small") {
    // only the flowers and the lights; with no card, one pot and one candle
    if (deco) { await run.sleep(12000); return; }
    await castPass(run, { legs: null }, async (C) => {
      const X = { run, C, S, P, W, x0: Math.round(innerWidth / 2 - W / 2), y: innerHeight - 2, flip: false };
      await still(X, S.pot, NAMES.pot, potX(W, 2), potFrame(0, 0, P.look));
      await still(X, S.candle, NAMES.candle, candleX(W, 0) + CANDLEW / 2, 1, true);
      await C.wait(12000);
    });
    return;
  }
  const flip = card ? st.flip : false, x0 = card ? b.x : Math.round(innerWidth / 2 - W / 2);
  const leg = card ? { c: card, x0: x0, x1: x0 + W, y: card.top - (card.cap ? 2 : 0) } : { c: null, x0, x1: x0 + W, y: innerHeight - 2 };
  // no hurry, no slip, no shades, no glow of their own
  const look = { ...LOOKS.of(ctx), hurry: false, slip: false, glow: false, sweat: false };
  await castPass(run, { legs: card ? [leg] : null, speed: SPEED, cycle: CYCLE }, async (C) => {
    const X = { run, C, S, P, st, look, W, x0, y: leg.y, leg: card ? leg : null, flip, dir: flip ? -1 : 1, deco: card ? deco : null };
    await SCENES[P.scene](X);
  });
  await run.sleep(1500);
}

defineSeason({
  id: "toussaint-fr",
  name: "La Toussaint",
  since: "0.3.4",
  aka: ["Jour des Morts", "Fête des morts"],
  cultures: ["france"],
  date: DATE.fixed(11, 1, 11, 2),
  region: "nationwide",
  parts: { lead: { days: 0 }, after: { days: 0 } },
  play: toussaint,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "cloudy", phase: "morning" },
    actor: { name: "the woman with a pot", select: '[data-sf-actor="woman"]' },
    decor: { name: "the wall and gate", id: "gate", min: 1 },
  },
  internals: {
    plan, sceneOf, ART, F, SHEETS, SNOWS, PEOPLE, POT, CANDLE_ROWS, GATE, WALL, PATH, TS_PAL, BLOOMS, potFrame, potRows, kneelRows, boxW, potX, candleX, CX, SPOT, sprites,
  },
});

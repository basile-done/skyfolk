// Skyfolk 0.3.4, show file "may-day-gb": built from src/seasons/may-day-gb.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder when the show is due, with the helper files it names (docs/DECISIONS.md, "Show files").
export const version = "0.3.4";
export const id = "may-day-gb";
export const helpers = ["diary","wind"];
export default function (K) {
"use strict";
const { $, DATE, DECOR, LOOKS, PAL, PARTS, WIND_SWAY, cast, castPass, cell, defineSeason, diaryMark, diaryOf, evening, fadeIn, fadeOut, firstBox, frameEl, frameHtml, grid, lampsLit, lazyArt, out, ownCard, pen, pickCard, px, rise, safe, setDecor, setFrame, shadesOn, snowTop, steadyGlowHtml, sweat, windOf } = K;
{ // the show's own code
// may-day-gb: May Day (England, 1 May: early risers wait under a college tower, a choir sings from its top and the bells ring, a May Queen is crowned with flowers, children plait ribbons round the maypole beside a walking cone of leaves; at dusk and in the evening the plaited pole stands and people stop to look up)
//
// One day, one scene per time of day, one sequence each:
//   small hours  wait    grown-ups walk in and wait under the dark tower
//   dawn         choir   the crowd, singers on the tower, notes, then bells
//   morning      crown   the May Queen is crowned, then four children plait
//                        the ribbons; the Jack-in-the-Green walks by
//   afternoon    dance   the Queen watches the children plait; the Jack
//   dusk         dusk    the Queen stops to look up at the pole, with a
//                        friend where the card has room for two
//   evening      home    one or two grown-ups walk home and look up
// The date remembers the crown and how far the plait has come: a plait never
// gets shorter. The maypole and the tower are decorations; the people are a
// cast on those cards, or along the bottom of the screen when there are not
// two cards to stand on.

const PARTS = { lead: { days: 0 }, day: {}, after: { days: 0 } };

// ---- colours
const MD_PAL = {
  ...PAL, H: "#6b4423", h: "#2e241c", T: "#3f6fb0", J: "#4a4a5a", p: "#f2d9c0", F: "#c3c8d2", P: "#f27aa8",
  R: "#e0383a", B: "#2f7fd6", Y: "#f7c835", E: "#3faa4a", t: "#c99a64", q: "#8f6436", Q: "#9aa0ab",
  A: "#d9bd86", Z: "#a98c5c", K: "#3b3128", L: "#ffd477", m: "#c9a227",
  g: "#2f7a34", f: "#a8e070", e: "#4f9c3c", G: "#62b545", C: "#5b7f9e", c: "#8fb4d1",
};
const RIB = ["R", "B", "Y", "E"];
const RIB_CSS = ["#e0383a", "#2f7fd6", "#f7c835", "#3faa4a"];
const RIB_WET = ["#9c2a30", "#22599a", "#b59128", "#2b7436"];

// ---- people, facing right. Frames: 0-3 walk, 4 jump (arms up), 5 a hand
// up (a child with its ribbon, a grown-up looking up or holding out the
// flowers), 6 stand, 7 yawn.
function figure(o, f) {
  const small = o.small, W = small ? 11 : 13, H = small ? 16 : 21, g = grid(W, H);
  const [P, Hl, V] = pen(g);
  const cx = small ? 4 : 5, top = small ? 1 : 2, waist = top + (small ? 9 : 11), foot = H - 1;
  const up = f === 5 && !small ? 1 : 0;
  // head and hair
  Hl(cx - 1, cx + 2, top, o.hair);
  Hl(cx - 2, cx + 2, top + 1, o.hair);
  for (let y = top + 2; y <= top + 4; y++) { P(cx - 2, y, o.hair); P(cx - 1, y, o.hair); Hl(cx, cx + 2, y, "s"); }
  P(cx + 1, top + 3 - up, "k");
  if (o.long) V(cx - 2, top + 3, top + 7, o.hair);
  if (o.blossom) { P(cx - 1, top + 3, "P"); P(cx - 2, top + 3, "n"); }
  if (f === 7) P(cx + 2, top + 4, "k");
  // body
  for (let y = top + 5; y < waist; y++) Hl(cx - 1, cx + 2, y, o.top);
  // skirt or trousers, and the legs
  const apart = f === 0 || f === 4 || f === 2;
  if (o.dress) {
    for (let y = waist; y <= foot - 2; y++) {
      const w = Math.min(small ? 2 : 3, 1 + Math.floor((y - waist) / 2));
      Hl(cx - w, cx + 1 + w, y, o.top);
      if (o.fold) { P(cx - w + 1, y, o.fold); P(cx + w, y, o.fold); }
    }
    Hl(cx - 1, cx + 2, waist, o.trim || o.top);
  } else {
    for (let y = waist; y < waist + 2; y++) Hl(cx - 1, cx + 2, y, o.low);
  }
  const from = o.dress ? foot - 1 : waist + 2;
  for (let y = from; y <= foot; y++) {
    const s = apart ? Math.min(2, y - from + (o.dress ? 1 : 0)) : 0, shoe = y === foot ? "h" : o.dress ? "s" : o.low;
    P(cx - (s > 1 ? 1 : 0), y, shoe);
    P(cx + 1 + (s > 1 ? 1 : 0), y, shoe);
  }
  // the arm
  const sh = top + 5;
  if (f === 4) { P(cx - 2, sh, "s"); P(cx - 3, sh - 1, "s"); P(cx + 3, sh, "s"); P(cx + 4, sh - 1, "s"); }
  else if (f === 7) { P(cx + 3, sh + 1, o.top); P(cx + 3, sh, "s"); P(cx + 3, sh - 1, "s"); }
  else if (small || f === 5) { P(cx + 3, sh, o.top); P(cx + 4, sh - 1, "s"); if (!small) P(cx + 5, sh - 2, "s"); }
  else { const sw = f === 1 ? 1 : f === 3 ? -1 : 0; P(cx + 1, sh, o.arm || o.top); P(cx + 1 + sw, sh + 1, o.arm || o.top); P(cx + 1 + sw, sh + 2, o.arm || o.top); P(cx + 1 + sw, sh + 3, "s"); }
  return out(g);
}
// the ring of fresh flowers on the May Queen's head
const crownOn = (rows) => {
  const g = rows.map((r) => [...r]);
  for (const [y, x0, row] of [[1, 3, "PYPnPY"], [2, 2, "YePeYeP"]]) [...row].forEach((c, i) => { g[y][x0 + i] = c; });
  return out(g);
};
const PEOPLE = {
  kid0: { small: true, hair: "H", top: "R", low: "J" },
  kid1: { small: true, hair: "h", top: "B", low: "K", dress: false },
  kid2: { small: true, hair: "m", top: "Y", low: "C", long: true, dress: true },
  kid3: { small: true, hair: "H", top: "E", low: "J" },
  queen: { hair: "H", top: "n", fold: "F", long: true, dress: true },
  friend0: { hair: "h", top: "c", trim: "C", dress: true, long: true },
  friend1: { hair: "m", top: "P", trim: "p", dress: true },
  adult0: { hair: "h", top: "C", low: "J", blossom: true },
  adult1: { hair: "H", top: "d", trim: "p", dress: true, blossom: true },
  adult2: { hair: "Q", top: "q", low: "K", blossom: true },
};
const FRAMES = Object.fromEntries(Object.entries(PEOPLE).map(([k, o]) => [k, [0, 1, 2, 3, 4, 5, 6, 7].map((f) => figure(o, f))]));
FRAMES.queenCrowned = FRAMES.queen.map(crownOn);
const RING = [["..PnYP..", ".e....e.", "..YPnY.."]];

// snow and dark glasses on a figure, and a hood for the rain
const snowOn = (frames) => snowTop(frames, { rel: true, maxRow: 2 });
const glassesOn = (frames) => shadesOn(frames, (f) => { const y = f.findIndex((r) => r.includes("k")); return y < 0 ? null : [y, f[y].indexOf("k") - 1, f[y].indexOf("k") + 1]; });
const hoodOn = (frames) => frames.map((rows) => {
  const g = grid(rows[0].length + 2, rows.length + 2), [P, Hl] = pen(g), top = rows.findIndex((r) => /[^.]/.test(r)), cx = rows[top].search(/[^.]/) + 1;
  Hl(cx + 1, cx + 3, top, "C");
  Hl(cx, cx + 4, top + 1, "C");
  Hl(cx - 1, cx + 4, top + 2, "C");
  for (let y = top + 3; y <= top + 5; y++) { P(cx - 1, y, "C"); P(cx, y, "C"); }
  return out(g);
});

// ---- the Jack-in-the-Green: a walking cone of leaves from head to feet, two feet.
// Rounded clumps of broad spring leaves, a bumpy outline, a round top.
// Both frames share the leaves (only the feet step).
function jackRows(step) {
  const W = 22, H = 30, g = grid(W, H), [P, Hl] = pen(g), body = H - 2;
  for (let y = 0; y < body; y++) {
    // each side bulges in clumps of four rows, the two sides out of step
    const half = y < 3 ? [3, 5, 6][y] : Math.round(5.5 + (y * 5) / body);
    const bulge = (k) => [0, 1, 1, 0][(y + k) % 4];
    const x0 = Math.max(0, 11 - half - bulge(0)), x1 = Math.min(W - 1, 10 + half + bulge(2));
    Hl(x0, x1, y, "G");
    P(x0, y, "g"); P(x1, y, "g");
    // broad leaves: a light top, a dark lower edge, staggered row by row
    for (let x = x0 + 1; x < x1; x++) {
      const k = (x + 3 * (y >> 1) + (y >> 2)) % 5;
      if (y % 2 === 0 && (k === 0 || k === 1)) P(x, y, "f");
      else if (y % 2 === 1 && k === 1) P(x, y, "g");
    }
  }
  const a = step ? 1 : 0;
  Hl(6 + a, 8 + a, H - 2, "g"); Hl(13 - a, 15 - a, H - 2, "g");
  Hl(6 + a, 9 + a, H - 1, "h"); Hl(13 - a, 16 - a, H - 1, "h");
  return out(g);
}
const JACK = [jackRows(false), jackRows(true)];

// ---- the maypole, 32 columns wide. Frames: hang (0 none, 1 loose, 2 blown,
// 3 wet) x stage of the plait (0-4) x snow (0, 1).
const POLE_W = 32, TALL = 50, SHORT = 30;
const plaitTop = 7;
const plaitRow = (H, k) => plaitTop + Math.round(((H - 13) * k) / 4);
const poleIndex = (hang, stage, snow) => hang + 4 * stage + 20 * (snow ? 1 : 0);
function poleRows(H, hang, stage, snow) {
  const g = grid(POLE_W, H), [P, Hl, V] = pen(g);
  V(14, plaitTop, H - 1, "t"); V(15, plaitTop, H - 1, "t"); V(16, plaitTop, H - 1, "q"); V(17, plaitTop, H - 1, "q");
  Hl(12, 19, H - 1, "q");
  // the plait: a lattice of the four colours, from the top down
  const end = stage ? plaitRow(H, stage) : plaitTop;
  for (let y = plaitTop; y < end; y++) for (let x = 13; x <= 18; x++) {
    const a = (x + y) >> 1, b = (y - x + 64) >> 1;
    P(x, y, RIB[(a & 1 ? b : a) & 3]);
  }
  if (hang) {
    const y0 = end - 1, reach = Math.max(5, Math.round((H - y0) * (stage ? 0.45 : 0.75)));
    const ends = hang === 1 ? [3, 9, 21, 27] : hang === 2 ? [19, 23, 27, 30] : [10, 11, 19, 20];
    const drop = hang === 2 ? Math.round(reach * 0.6) : hang === 3 ? Math.min(H - 3 - y0, reach + 3) : reach;
    RIB.forEach((c, i) => {
      const x0 = 13 + i * 2 - (i > 1 ? 1 : 0);
      for (let t = 0; t <= drop; t++) {
        const u = t / drop, wave = hang === 2 ? Math.round(Math.sin(u * 7 + i)) : 0;
        const x = Math.round(x0 + (ends[i] - x0) * (hang === 3 ? Math.min(1, u * 3) : u));
        P(x, y0 + t + wave, c); P(x + 1, y0 + t + wave, c);
      }
    });
  }
  // the knot of flowers on top
  [[14, 17], [12, 19], [11, 20], [11, 20], [11, 20], [12, 19], [13, 18]].forEach(([a, b], y) => {
    for (let x = a; x <= b; x++) P(x, y, "PPYYnnee"[(((x >> 1) + 3 * (y >> 1)) % 8 + 8) % 8]);
  });
  if (snow) { Hl(14, 17, 0, "n"); Hl(12, 19, 1, "n"); Hl(12, 19, H - 2, "n"); }
  return out(g);
}
const poleFrames = (H) => {
  const list = [];
  for (let s = 0; s < 2; s++) for (let k = 0; k < 5; k++) for (let h = 0; h < 4; h++) list[poleIndex(h, k, s)] = poleRows(H, h, k, !!s);
  return list;
};

// ---- the college tower: honey stone, battlements, pinnacles, open arches.
// Frames: state (0 nobody up, 1 singers, 2 singing, 3-5 the bells swinging)
// + 6 lit + 12 snow.
function towerRows(H, state, lit, snow) {
  const W = 22, g = grid(W, H), [P, Hl, V] = pen(g), roof = 9;
  for (let y = roof; y < H; y++) { Hl(3, 18, y, "A"); P(17, y, "Z"); P(18, y, "Z"); }
  for (const x of [2, 7, 13, 18]) { V(x, roof - 5, roof + 1, "A"); V(x + 1, roof - 4, roof + 1, "Z"); P(x, roof - 6, "Z"); }
  Hl(2, 19, roof, "Z"); Hl(2, 19, roof + 2, "Z");
  for (let x = 4; x <= 16; x += 4) { P(x, roof - 1, "A"); P(x + 1, roof - 1, "A"); }
  if (state) {
    [5, 10, 15].forEach((x, i) => {
      Hl(x, x + 2, roof - 5, i === 1 ? "H" : "h"); Hl(x, x + 2, roof - 4, "s"); P(x + 1, roof - 4, "s");
      Hl(x, x + 2, roof - 3, "s"); if (state === 2) P(x + 1, roof - 3, "k");
      Hl(x - 1, x + 3, roof - 2, "K"); Hl(x - 1, x + 3, roof - 1, "K");
    });
  }
  const open = lit ? "L" : "K";
  const arch = (x, y, w, h) => { Hl(x + 1, x + w - 2, y, open); for (let r = y + 1; r < y + h; r++) Hl(x, x + w - 1, r, open); };
  const bellY = roof + 5, bh = H >= TALL ? 9 : 7;
  for (const x of [5, 12]) {
    arch(x, bellY, 5, bh);
    const s = state >= 3 ? [-1, 0, 1][state - 3] : 0;
    P(x + 2, bellY + 1, "Z");
    P(x + 2, bellY + 2, "m"); Hl(x + 1, x + 3, bellY + 3, "m"); Hl(x + 1 + s, x + 3 + s, bellY + 4, "m");
  }
  if (H >= TALL) { arch(9, bellY + bh + 6, 4, 6); Hl(3, 18, bellY + bh + 3, "Z"); }
  arch(8, H - 8, 6, 8);
  if (snow) { Hl(2, 19, roof + 1, "n"); Hl(8, 13, H - 9, "n"); for (const x of [2, 7, 13, 18]) P(x, roof - 6, "n"); }
  return out(g);
}
const towerFrames = (H) => Array.from({ length: 24 }, (_, i) => towerRows(H, i % 6, Math.floor(i / 6) % 2, i >= 12));

const NOTE = [["..kk", "..k.", "..k.", "kkk.", "kk.."]];

const ART = {
  ...Object.fromEntries(Object.entries(FRAMES).map(([k, f]) => [k, { frames: f, pal: MD_PAL }])),
  ...Object.fromEntries(Object.entries(FRAMES).flatMap(([k, f]) => [
    [`${k}Snow`, { frames: snowOn(f), pal: MD_PAL, ring: false }],
    [`${k}Shades`, { frames: glassesOn(f), pal: MD_PAL, ring: false }],
    [`${k}Hood`, { frames: hoodOn(f), pal: MD_PAL, ring: false }],
  ])),
  jack: { frames: JACK, pal: MD_PAL },
  jackSnow: { frames: snowTop(JACK, { rel: true, maxRow: 8 }), pal: MD_PAL, ring: false },
  pole: { frames: poleFrames(TALL), pal: MD_PAL },
  poleShort: { frames: poleFrames(SHORT), pal: MD_PAL },
  tower: { frames: towerFrames(TALL), pal: MD_PAL },
  towerShort: { frames: towerFrames(SHORT), pal: MD_PAL },
  ring: { frames: RING, pal: MD_PAL },
  note: { frames: NOTE, pal: MD_PAL, ring: false },
};
const sprites = lazyArt(ART);

// ---- the story's choices (pure; unit-tested)
const SCENE_OF = ["wait", "choir", "crown", "dance", "dusk", "home"]; // by cell(ctx)
const KIDS = ["kid0", "kid1", "kid2", "kid3"];
// How a held ribbon lies between the plait and the child's hand, px: `side`
// streams its middle downwind (to the right, as the hanging ribbons blow),
// `whip` shakes it to and fro, one way each `ms`, `sag` pulls its middle
// down (a negative sag lifts it: it flies in the sun). Pure.
function ribbonBow(wind, sun) {
  const w = WIND_SWAY[Math.max(0, Math.min(3, wind))];
  return {
    side: wind >= 2 ? Math.round(w.deg * 1.5) : 0,
    whip: wind >= 3 ? Math.round(w.deg * 0.6) : wind === 2 ? 3 : 0,
    ms: w.ms,
    sag: wind === 0 ? 10 : wind >= 2 ? 0 : sun ? -7 : 4,
  };
}
// the middle of a held ribbon from top to hand at t ms into the dance
function ribbonBelly(top, hand, bow, t) {
  const swing = bow.whip ? bow.whip * Math.sin((Math.PI * t) / bow.ms) : 0;
  return { x: top.x + (hand.x - top.x) * 0.55 + bow.side + swing, y: top.y + (hand.y - top.y) * 0.55 + bow.sag };
}
function plan(ctx, st = {}) {
  const f = ctx.family, scene = SCENE_OF[cell(ctx)], wind = windOf(ctx);
  const wet = f === "rain" || f === "storm", snow = f === "snow", sun = f === "clear" && wind === 1;
  const dancing = scene === "crown" || scene === "dance";
  const stage = scene === "wait" || scene === "choir" ? 0 : dancing ? st.plait || 0 : 4;
  return {
    scene, wet, snow, wind,
    tower: scene === "wait" || scene === "choir",
    children: dancing,
    jack: dancing,
    stage,
    crown: scene === "crown" && !st.crowned, // the ring is still to be set on
    crowned: scene === "dance" || scene === "dusk" || (scene === "crown" && !!st.crowned),
    hang: wet ? 3 : wind >= 2 ? 2 : 1,
    hoods: wet,
    lamp: lampsLit(ctx),
    // the tower is dark in the small hours; its arches glow at dawn in the fog
    towerLit: scene === "choir" && lampsLit(ctx),
    turn: (f === "storm" || f === "exceptional" ? 5500 : ctx.band === "hot" ? 9000 : 7000), // ms a round
    ring: sun ? 50 : 44, // px each side of the pole
    lift: sun ? 23 : 18, // px from the feet to the hand that holds the ribbon
    bow: ribbonBow(wind, sun),
  };
}

// ---- places (px)
const BOX_W = 120; // the maypole's clear spot, the dancers' ring with it
const GROUP = 92, QUEEN_NEED = 36, JACK_NEED = 60, GAP = 10;
// Beside the pole's box [x0, x1] on a card [l, r]: where the Queen's group
// (need px) and the Jack stand. → { queen: side or 0, jack: side or 0,
// jackAt }, a side -1 (left of the pole) or 1; 0: no room on this card.
function sides(l, r, x0, x1, need, jack) {
  const free = { [-1]: x0 - l, [1]: r - x1 };
  const big = free[1] >= free[-1] ? 1 : -1;
  const queen = free[big] >= need ? big : 0;
  let js = 0, at = 0;
  if (jack) {
    if (free[queen ? -queen : big] >= JACK_NEED) js = queen ? -queen : big;
    else if (queen && free[queen] >= need + JACK_NEED) { js = queen; at = need; }
  }
  return { queen, jack: js, jackAt: at, free };
}
const JACK_HALF = 24; // half the Jack's width, px
// Where the May Queen (with her friends: `need` px from the edge she stands
// out from) and the Jack stand at the maypole, and how wide the dancers'
// ring may be: beside the pole's box pb ({ x, w }) on its card where there is
// room (sides), else at the left end of one of the other cards with room
// for them, on that card's own leg; a figure with no room anywhere is left
// out (null). Cards: { l, r, top, cap }. Pure.
// → { ring, queen: { side, edge, leg } | null, jack: { a, b, leg } | null }
function standAt(card, pb, others, need, ring) {
  const leg = legOf(card), s = sides(card.l, card.r, pb.x, pb.x + pb.w, need, true);
  const edgeOf = (side) => (side > 0 ? pb.x + pb.w : pb.x), cx = pb.x + pb.w / 2;
  // the ring and the children (11 px each side of their place) stay on the card
  const out = { ring: Math.max(24, Math.min(ring, cx - card.l - 12, card.r - cx - 12)), queen: null, jack: null };
  if (s.queen) out.queen = { side: s.queen, edge: edgeOf(s.queen), leg };
  if (s.jack) {
    const e = edgeOf(s.jack) + s.jack * s.jackAt, room = s.free[s.jack] - s.jackAt - JACK_HALF - 2;
    out.jack = { a: e + s.jack * (JACK_HALF + GAP), b: e + s.jack * Math.max(JACK_HALF + GAP, Math.min(room, 120)), leg };
  }
  for (const o of new Set(others)) {
    if (out.queen && out.jack) break;
    if (!o || o === card) continue;
    let x = o.l + 6;
    if (!out.queen && o.r - x >= need) { out.queen = { side: 1, edge: x, leg: legOf(o) }; x += need + GAP; }
    if (!out.jack && x + 2 * JACK_HALF <= o.r - 2) {
      const a = x + JACK_HALF;
      out.jack = { a, b: Math.max(a, Math.min(o.r - 2 - JACK_HALF, a + 110)), leg: legOf(o) };
    }
  }
  return out;
}

// ---- decorations
// the tall pole or tower where the card has the room for it, else the short;
// a decoration keeps the size it was made with (st.poleSp)
const sizeFor = (c, tall, short) => (c.room >= 104 ? tall : short);
function poleDecor(run, S, card, sp) {
  return run.decorate({
    id: "maypole", zone: "centre-top", at: 0.45, w: BOX_W, h: sp.h, inset: 2, sink: 3,
    pick: (cards) => cards.filter((c) => c.el === card.el),
    data: { f: 0, lamp: 0 },
    draw: (box) => {
      const glow = box.data.lamp ? steadyGlowHtml(44, BOX_W / 2, sp.h - 14, { opacity: 0.8, attrs: 'data-md="glow"' }) : "";
      box.el.innerHTML = glow + frameHtml(sp, box.data.f, (BOX_W - sp.w) / 2, 0, { attrs: 'data-md="pole"' });
    },
    grow: fadeIn, leave: fadeOut,
  });
}
function towerDecor(run, S, card, at) {
  const sp = sizeFor(card, S.tower, S.towerShort);
  return run.decorate({
    id: "tower", zone: "centre-top", at, w: sp.w, h: sp.h, inset: 2, sink: 3,
    pick: (cards) => cards.filter((c) => c.el === card.el),
    data: { f: 0 },
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.f, 0, 0, { attrs: 'data-md="tower"' }); },
    grow: fadeIn, leave: fadeOut,
  });
}
const legOf = (c) => ({ c, x0: c.l + 16, x1: c.r - 16, y: c.top - (c.cap ? 2 : 0) });
const PERSON = 15, CROWD_STEP = 32, WALK_GAP = 24, WALK_STEP = 34; // px
// The crowd by the tower's box tb on card c ({ l, r }), clear of the pole's
// box pb when the two share the card: up to three places on the tower's
// roomier side, each a whole figure (PERSON px each side) on the card, and
// where they come in from. null: the tower is on the pole's box, or nobody
// fits. Pure.
function crowdAt(c, tb, pb) {
  if (pb && tb.x < pb.x + pb.w && pb.x < tb.x + tb.w) return null;
  const l = pb && pb.x < tb.x ? pb.x + pb.w : c.l, r = pb && pb.x > tb.x ? pb.x : c.r;
  const free = { [1]: r - (tb.x + tb.w), [-1]: tb.x - l };
  const side = free[1] >= free[-1] ? 1 : -1, edge = side > 0 ? tb.x + tb.w : tb.x;
  const room = free[side] - PERSON - 2, n = Math.min(3, Math.floor((room - 20) / CROWD_STEP) + 1);
  if (n < 1) return null;
  return { side, spots: Array.from({ length: n }, (_, i) => edge + side * (20 + CROWD_STEP * i)), from: edge + side * Math.min(room, 20 + CROWD_STEP * n) };
}
// The walkers (n) at dusk and in the evening on the pole's own card c: they
// come in from the card's roomier end and stop WALK_GAP px short of the
// pole's box pb, each behind the other WALK_STEP px further out, all on the
// card. null: no room for them there. Pure.
function strollBy(c, pb, n) {
  const s = pb.x - c.l >= c.r - (pb.x + pb.w) ? -1 : 1;
  const stop = s < 0 ? pb.x - WALK_GAP : pb.x + pb.w + WALK_GAP, last = stop + s * WALK_STEP * (n - 1);
  const from = s < 0 ? c.l + PERSON + 2 : c.r - PERSON - 2;
  if ((last - from) * s > 0) return null;
  return { dir: -s, from, stop, to: 0, on: s, n };
}

// ---- the cast
// true when every one of the moves finished (false once the scene is halted)
const allOf = async (list) => (await Promise.all(list)).every(Boolean);
function actorOf(X, kind, name, o = {}) {
  const { run, S, C, look, P } = X, kid = kind.startsWith("kid"), grown = !kid;
  // the May Queen and her friends are girls: no dark glasses, like the children
  const young = kid || kind.startsWith("queen") || kind.startsWith("friend");
  const a = C.actor(S[kind], name, {
    ...o,
    dress: (el) => {
      el.dataset.mdKind = kind;
      const hooded = P.hoods && (kid || kind.startsWith("friend"));
      if (hooded) run.wear(el, S[`${kind}Hood`], null, null, "hood");
      const worn = hooded || (young && look.acc === "shades") ? { ...look, acc: null } : look;
      const w = S[kind].w;
      LOOKS.dress(run, el, young ? { ...worn, sweat: false } : worn, {
        umbrella: grown && !hooded ? [w / 2 - 12, -10] : null,
        strips: { snow: S[`${kind}Snow`], shades: S[`${kind}Shades`] },
        glow: 70, mouth: [6, grown ? 14 : 10],
      });
    },
  });
  return a;
}
function jackOf(X) {
  const { run, S, C, look } = X;
  return C.actor(S.jack, "jack", {
    n: 2, cycle: 640,
    dress: (el) => LOOKS.dress(run, el, look, { strips: { snow: S.jackSnow }, glow: 90, sweat: false }),
  });
}
// a figure fades in where it stands, coming down the last few px, at the
// size k it then dances at
function comeIn(C, a, x, y, d, k = 1) {
  C.place(a, x, y, d);
  C.pose(a, a.n === 2 ? 0 : 6, d);
  const at = (v) => ({ transform: C.at(a, x, v).transform + (k === 1 ? "" : ` scale(${k})`) });
  return C.move(a.el, [{ ...at(y - 14), opacity: 0 }, { ...at(y), opacity: 1 }], 450, "ease-in");
}
// fades out where it stands, and is gone
const vanish = (C, a, delay = 0) => C.move(a.el, [{ opacity: 1 }, { opacity: 0 }], 500, "ease-in", delay).then((ok) => { if (ok) a.el.remove(); return ok; });

// ---- the dance: four children, two each way, each with its own ribbon from
// the pole to its hand, in two pieces that bow with the weather (ribbonBow).
// The back half of the round is a little higher, smaller and behind the
// trunk; the two going the other way dance a smaller ring a little further
// back, so two who pass read as two.
const START = [0, 180, 114, 294], WAY = [1, 1, -1, -1];
function ribbonAt(top, hx, hy) {
  const dx = hx - top.x, dy = hy - top.y;
  return `translate(${(top.x - 1.5).toFixed(1)}px,${top.y.toFixed(1)}px) rotate(${((Math.atan2(-dx, dy) * 180) / Math.PI).toFixed(2)}deg) scaleY(${(Math.hypot(dx, dy) / 100).toFixed(3)})`;
}
function dancerAt(X, i, deg) {
  const r = (deg * Math.PI) / 180, depth = Math.sin(r), back = depth < -0.01, inner = WAY[i] < 0;
  const x = X.cx + (X.ring - (inner ? 9 : 0)) * Math.cos(r);
  const y = X.y + Math.min(0, depth) * 6 - (inner ? 6 : 0);
  return { x, y, k: (back ? 0.85 : 1) * (inner ? 0.92 : 1) };
}
async function dance(X, ms, grow) {
  const { run, C, S, P, D } = X, step = 90, quarter = P.turn / 4;
  const sp = X.sp, H = sp === S.pole ? TALL : SHORT;
  const base = X.y + 3 - sp.h; // the pole picture's top
  const topAt = (k) => ({ x: X.cx, y: base + 2 * (k ? plaitRow(H, k) : plaitTop) });
  let stage = P.stage;
  const kids = KIDS.map((k, i) => actorOf(X, k, "dancer", { speed: 40 }));
  // the trunk again, over the dancers at the back
  const strip = frameEl(sp, poleIndex(0, stage, P.snow), X.cx - sp.w / 2, base, { attrs: 'data-md="trunk"' });
  strip.style.zIndex = "2";
  strip.style.clipPath = `inset(0 ${sp.w / 2 - 8}px 0 ${sp.w / 2 - 8}px)`;
  // each ribbon: the piece from the plait to its middle, and on to the hand
  const ribbons = KIDS.map((k, i) => [0, 1].map((half) => {
    const el = document.createElement("div");
    el.dataset.md = "ribbon";
    el.dataset.half = String(half);
    el.style.cssText = `position:absolute;left:0;top:0;width:3px;height:100px;transform-origin:50% 0;background:${(P.wet ? RIB_WET : RIB_CSS)[i]};box-shadow:0 0 0 .5px rgba(40,30,20,.6);opacity:0`;
    return el;
  }));
  const pieces = ribbons.flat();
  X.extra.push(strip, ...pieces);
  const hand = (i, p, d) => ({ x: p.x + d * 8 * p.k, y: p.y - P.lift * p.k });
  const t0 = performance.now();
  const lie = (h, t) => { const top = topAt(stage), b = ribbonBelly(top, h, P.bow, t); return [ribbonAt(top, b.x, b.y), ribbonAt(b, h.x, h.y)]; };
  const zOf = (i, deg) => (Math.sin((deg * Math.PI) / 180) < -0.01 ? (WAY[i] > 0 ? 1 : 0) : WAY[i] > 0 ? 4 : 3);
  const facing = (i, deg) => (-Math.sin((deg * Math.PI) / 180) * WAY[i] >= 0 ? 1 : -1);
  const place = (i, deg) => { const p = dancerAt(X, i, deg); return { p, t: `${C.at(kids[i], p.x, p.y).transform} scale(${p.k})` }; };
  run.stage.appendChild(strip);
  await $(allOf(kids.map(async (a, i) => {
    if (!(await C.wait(i * 220))) return false;
    const { p } = place(i, START[i]), d = facing(i, START[i] + WAY[i] * step / 2);
    a.el.style.transformOrigin = "50% 100%";
    a.el.style.zIndex = String(zOf(i, START[i]));
    if (!(await comeIn(C, a, p.x, p.y, d, p.k))) return false;
    C.pose(a, 5, d);
    const tr = lie(hand(i, p, d), performance.now() - t0);
    return allOf(ribbons[i].map((el, half) => {
      run.stage.appendChild(el);
      el.style.zIndex = a.el.style.zIndex;
      el.style.transform = tr[half];
      return C.move(el, [{ opacity: 0 }, { opacity: 1 }], 250);
    }));
  })));
  for (const el of pieces) el.style.opacity = "1";
  // the dancers hold the ribbons now: none hang from the pole
  const bare = () => {
    if (X.pole) setDecor(X.pole, "f", poleIndex(0, stage, P.snow));
    if (X.poleActor) C.pose(X.poleActor, poleIndex(0, stage, P.snow), 1);
  };
  bare();
  const n = Math.round(ms / quarter), every = Math.max(1, Math.floor(n / 4));
  const angle = START.slice(), RK = 12; // the ribbons' steps a quarter: enough for a whip
  for (let q = 0; q < n; q++) {
    const tq = performance.now() - t0;
    await $(allOf(kids.map((a, i) => {
      const from = angle[i], to = from + WAY[i] * 90, mid = from + WAY[i] * 45, d = facing(i, mid), kf = [], rk = [[], []];
      for (let s = 0; s <= 6; s++) {
        const { p, t } = place(i, from + ((to - from) * s) / 6);
        kf.push({ transform: t });
        if (s === 6) { a.x = p.x; a.y = p.y; }
      }
      for (let s = 0; s <= RK; s++) {
        const { p } = place(i, from + ((to - from) * s) / RK), tr = lie(hand(i, p, d), tq + (quarter * s) / RK);
        rk[0].push({ transform: tr[0] });
        rk[1].push({ transform: tr[1] });
      }
      angle[i] = to;
      a.el.style.zIndex = ribbons[i][0].style.zIndex = ribbons[i][1].style.zIndex = String(zOf(i, mid));
      C.pose(a, -1, d);
      return allOf([C.move(a.el, kf, quarter), C.move(ribbons[i][0], rk[0], quarter), C.move(ribbons[i][1], rk[1], quarter)]);
    })));
    // the plait comes a step further down, and stays
    if (grow && stage < 4 && (q + 1) % every === 0) {
      stage++;
      diaryMark(D, "plait", stage);
      bare();
      setFrame(strip, sp, poleIndex(0, stage, P.snow));
    }
  }
  for (const el of pieces) C.move(el, [{ opacity: 1 }, { opacity: 0 }], 400);
  // the children let go: the ribbons hang from the pole again
  if (X.pole) setDecor(X.pole, "f", poleIndex(P.hang, stage, P.snow));
  if (X.poleActor) C.pose(X.poleActor, poleIndex(P.hang, stage, P.snow), 1);
  C.move(strip, [{ opacity: 1 }, { opacity: 0 }], 400, "linear", 400);
  return $(allOf(kids.map((a, i) => vanish(C, a, i * 90))));
}

// ---- the May Queen with her friends on side s of the pole, or at the left
// end of another card (s 1), from the px `edge` outwards, on that card's leg
function queenGroup(X, { edge, side: s, leg }) {
  const { S, P } = X;
  const q = actorOf(X, P.crowned ? "queenCrowned" : "queen", "queen");
  // the two friends come for the crowning; later the Queen watches alone
  const two = P.scene === "crown";
  const f0 = two ? actorOf(X, "friend0", "friend") : null, f1 = two ? actorOf(X, "friend1", "friend") : null;
  // alone she stands close by the pole, with her friends between them
  return { q, f0, f1, s, y: leg.y, xs: [edge + s * 16, edge + s * (two ? 46 : 18), edge + s * 76], sheet: S.queenCrowned };
}
async function crowning(X, G) {
  const { C, S, D, P } = X, { q, f0, f1, s, xs, y } = G;
  // the friend nearer the pole faces out to the Queen; she and the other face in
  await $(comeIn(C, q, xs[1], y, -s));
  if (!f0) return true;
  await $(allOf([comeIn(C, f0, xs[0], y, s), comeIn(C, f1, xs[2], y, -s)]));
  if (!P.crown) return true;
  C.pose(f0, 5, s);
  await $(C.wait(1800));
  const head = { x: xs[1], y: y - q.h + 6 };
  await $(C.toss(S.ring, 0, { x: xs[0] + s * 12, y: y - 24 }, head, 10, 1300, { wait: 400, attrs: 'data-md="ring"' }));
  C.swap(q, G.sheet);
  diaryMark(D, "crowned");
  C.pose(f0, 6, s);
  C.pose(f1, 4, -s);
  await $(C.wait(1200));
  C.pose(f1, 6, -s);
  return true;
}
// the Jack paces between a and b on its leg, at the children's walking pace
async function pace(X, { a, b, leg }, ms) {
  const { C } = X, jack = jackOf(X), t0 = performance.now(), y = leg.y;
  await $(comeIn(C, jack, a, y, Math.sign(b - a) || 1));
  let to = b;
  while (Math.abs(b - a) > 6 && performance.now() - t0 < ms) {
    C.pose(jack, -1, Math.sign(to - jack.x) || 1);
    const x0 = jack.x, t = (Math.abs(to - x0) / 30) * 1000;
    jack.x = to;
    await $(C.move(jack.el, [C.at(jack, x0, y), C.at(jack, to, y)], t));
    C.pose(jack, 0, jack.d);
    await $(C.wait(600));
    to = to === b ? a : b;
  }
  await $(C.wait(Math.max(0, ms - (performance.now() - t0))));
  return $(vanish(C, jack));
}

// the morning and the afternoon: X.lay (standAt) says where the group and
// the Jack stand; one with no room on this dashboard is left out
async function maypole(X) {
  const { C, P } = X, L = X.lay;
  const G = L.queen ? queenGroup(X, L.queen) : null;
  const ms = P.scene === "crown" ? (P.crown ? 16000 : 20000) : 21000;
  // (safe: a halt while these run beside the dance ends them quietly)
  const jack = L.jack ? safe(pace(X, L.jack, ms + (P.crown ? 7000 : 1000))) : true;
  const group = G ? safe(crowning(X, G)) : true;
  if (P.crown) await $(group);
  await $(dance(X, ms, true));
  await $(allOf([group, jack]));
  return $(allOf(G ? [G.q, G.f0, G.f1].filter(Boolean).map((a) => vanish(C, a)) : []));
}

// a note rises from the singers and fades
function note(X, x, y, dx) {
  const { run, S, C } = X, sp = S.note, el = frameEl(sp, 0, 0, 0, { cls: "md-note" });
  const at = (ax, ay, opacity, offset) => ({ transform: `translate(${Math.round(ax - sp.w / 2)}px,${Math.round(ay - sp.h)}px)`, opacity, offset });
  X.extra.push(el);
  run.stage.appendChild(el);
  C.move(el, [at(x, y, 0, 0), at(x + dx * 0.4, y - 7, 1, 0.3), at(x + dx, y - 24, 0, 1)], 1700).then(() => el.remove());
}

// the crowd by the tower: each walks in from the far end; the first stands
// nearest the tower, so nobody passes anyone
async function crowd(X) {
  const { C, P, tower: T } = X, L = X.lay;
  const people = L.spots.map((x, i) => actorOf(X, `adult${i}`, "crowd", { speed: 46 }));
  const s = L.side, face = -s;
  await $(allOf(people.map(async (a, i) => {
    if (!(await C.wait(i * 1100))) return false;
    if (!(await comeIn(C, a, L.from, X.y, face))) return false;
    return C.walk(a, null, L.spots[i]);
  })));
  for (const a of people) C.pose(a, 6, face);
  const frame = (state) => { T.set(state + 6 * (P.towerLit ? 1 : 0) + 12 * (P.snow ? 1 : 0)); };
  if (P.scene === "wait") {
    await $(C.wait(1500));
    C.pose(people[0], 5, face);
    await $(C.wait(3000));
    C.pose(people[people.length - 1], 7, face);
    await $(C.wait(2200));
    C.pose(people[0], 6, face);
    C.pose(people[people.length - 1], 6, face);
    if (people[1]) C.pose(people[1], 5, face);
    await $(C.wait(5000));
  } else {
    // the choir sings, the notes rise
    for (const a of people) C.pose(a, 5, face);
    for (let i = 0; i < 16; i++) {
      frame(i % 2 ? 2 : 1);
      if (i % 2) note(X, T.x + ((i % 3) - 1) * 14, T.top + 6, ((i % 4) - 1.5) * 5);
      await $(C.wait(600));
    }
    // then the bells, swinging gently
    for (let i = 0; i < 10; i++) {
      frame([3, 4, 5, 4][i % 4]);
      await $(C.wait(600));
    }
    frame(1);
    await $(C.wait(1200));
  }
  return $(allOf(people.map((a, i) => vanish(C, a, i * 150))));
}

// dusk and the evening: walkers stop to look up at the plaited pole
const walkersOf = (X) => (X.P.scene === "dusk" ? ["queenCrowned", "friend1"] : X.turnNo % 2 ? ["adult0"] : ["adult2", "adult1"]);
async function stroll(X) {
  const { C, P } = X, L = X.lay;
  const kinds = walkersOf(X).slice(0, L.n || 2);
  const who = kinds.map((k) => actorOf(X, k, k === "queenCrowned" ? "queen" : P.scene === "dusk" ? "friend" : "walker", { speed: 38 }));
  const d = L.dir;
  // the leader goes farthest; the one behind stops short of it
  await $(allOf(who.map(async (a, i) => {
    if (!(await C.wait(i * 1000))) return false;
    if (!(await comeIn(C, a, L.from, X.y, d))) return false;
    return C.walk(a, null, L.stop - d * 34 * i);
  })));
  const look = Math.sign(X.cx - L.stop) || d;
  for (const a of who) C.pose(a, 5, look);
  await $(C.wait(4500));
  // on their way: onwards, or back the way they came when the pole is ahead
  const on = L.on;
  const order = on === d ? who.map((a, i) => [a, i]) : who.map((a, i) => [a, who.length - 1 - i]);
  return $(allOf(order.map(async ([a, i]) => {
    if (!(await C.wait(i * 900))) return false;
    if (!(await C.walk(a, null, on === d ? L.to - d * 34 * (who.indexOf(a)) : L.from))) return false;
    return vanish(C, a);
  })));
}

// ---- one sequence on the cards
async function onCards(run, X, pass) {
  const { S, P } = X, st = run.md, own = ownCard(run);
  const find = (el) => pass.find((c) => c.el === el);
  const pick = (w, avoid = []) => pickCard(pass, w, { own, avoid, room: 104 });
  const card = find(st.poleEl) || pick(330) || pick(250) || pick(124);
  if (!card) return false;
  st.poleEl = card.el;
  // made again on another card, or when this card no longer has the room for
  // the size it was made with (after a scroll: no box)
  if (st.pole && (st.pole.dead || st.poleOn !== card.el || !firstBox(st.pole))) { DECOR.retire(st.pole); st.pole = null; }
  if (!st.pole) { st.poleSp = sizeFor(card, S.pole, S.poleShort); st.pole = poleDecor(run, S, card, st.poleSp); st.poleOn = card.el; }
  X.pole = st.pole;
  X.sp = st.poleSp;
  // until the dancers take them, the ribbons hang from the pole
  setDecor(st.pole, "lamp", P.lamp ? 1 : 0);
  setDecor(st.pole, "f", poleIndex(P.hang, P.stage, P.snow));
  if (!P.tower && st.tower) { DECOR.retire(st.tower); st.tower = null; }
  const pb = firstBox(st.pole);
  if (!pb) return false;
  X.cx = pb.x + BOX_W / 2;
  const onCard = (c) => ({ leg: legOf(c), y: legOf(c).y });
  let stage = onCard(card);
  if (P.tower) {
    // the tower where the crowd has room beside it, never on the pole's box:
    // its own card, another wide card, the pole's card, a narrower card
    const at = (tc) => {
      if (st.tower && (st.tower.dead || st.towerOn !== tc.el || !firstBox(st.tower))) { DECOR.retire(st.tower); st.tower = null; }
      if (!st.tower) { st.tower = towerDecor(run, S, tc, tc === card ? 0.92 : 0.2); st.towerOn = tc.el; }
      const tb = firstBox(st.tower), lay = tb && crowdAt(tc, tb, tc === card ? pb : null);
      return lay && { tc, tb, lay };
    };
    let got = null;
    const tried = [];
    for (const tc of [find(st.towerOn), pick(200, [card.el]), pick(160, [card.el]), card, pick(90, [card.el])]) {
      if (!tc || tried.includes(tc)) continue;
      tried.push(tc);
      if ((got = at(tc))) break;
    }
    if (!got) {
      // no card holds the tower and its crowd: along the bottom
      if (st.tower) { DECOR.retire(st.tower); st.tower = null; }
      return false;
    }
    const { tc, tb } = got;
    stage = onCard(tc);
    X.lay = got.lay;
    X.tower = { x: tb.x + tb.w / 2, top: tb.y, set: (f) => setDecor(st.tower, "f", f) };
    X.tower.set((P.scene === "choir" ? 1 : 0) + 6 * (P.towerLit ? 1 : 0) + 12 * (P.snow ? 1 : 0));
  } else if (P.children) {
    // beside the pole, else on another card with room, else left out
    const need = P.scene === "crown" ? GROUP : QUEEN_NEED;
    const others = [pick(need + GAP + 2 * JACK_HALF + 8, [card.el]), pick(need + 8, [card.el]), pick(2 * JACK_HALF + 8, [card.el])];
    X.lay = standAt(card, pb, others, need, P.ring);
    X.ring = X.lay.ring;
  } else {
    // beside the pole on its own card; else across another card level with
    // it or lower, so that the pole is above them; else one walker beside
    // it; else along the bottom of the screen
    const n = walkersOf(X).length, d = X.turnNo % 2 ? 1 : -1;
    const level = pass.filter((c) => c.el !== card.el && c.top >= card.top - 4);
    const other = pickCard(level, 150, { own });
    X.lay = strollBy(card, pb, n);
    if (!X.lay && other) {
      stage = onCard(other);
      X.lay = { dir: d, from: d > 0 ? other.l + 18 : other.r - 18, stop: (other.l + other.r) / 2 + d * 16, to: d > 0 ? other.r - 18 : other.l + 18, on: d, n };
    }
    if (!X.lay && n > 1) X.lay = strollBy(card, pb, 1);
    if (!X.lay) {
      // the pole goes with them: one maypole, along the bottom
      DECOR.retire(st.pole);
      st.pole = null;
      return false;
    }
  }
  X.y = stage.y;
  const legs = [stage.leg];
  for (const f of [X.lay && X.lay.queen, X.lay && X.lay.jack]) if (f && !legs.some((g) => g.c === f.leg.c)) legs.push(f.leg);
  await castPass(run, { legs, stand: 6, speed: 46, halt: () => X.extra.forEach((el) => el.remove()) }, (C) => play1({ ...X, C }));
  return true;
}
// ---- along the bottom of the screen: no two cards to stand on. The pole and
// the tower stand there as figures of the cast.
async function alongBottom(run, X) {
  const { S, P } = X;
  await castPass(run, { legs: null, stand: 6, speed: 46, halt: () => X.extra.forEach((el) => el.remove()) }, async (C) => {
    const W = C.vw, y = C.vh - 2, Y = { ...X, C, y, pole: null };
    const still = (sp, name, x, f) => {
      const a = C.actor(sp, name);
      C.place(a, x, y + 1, 1);
      C.pose(a, f, 1);
      a.el.style.zIndex = "0";
      return a;
    };
    Y.sp = S.pole;
    if (P.tower) {
      const x = Math.round(W * 0.78);
      const t = still(S.tower, "tower", x, (P.scene === "choir" ? 1 : 0) + 6 * (P.towerLit ? 1 : 0) + 12 * (P.snow ? 1 : 0));
      Y.tower = { x, top: y - S.tower.h, set: (f) => C.pose(t, f, 1) };
      const edge = x - S.tower.w / 2;
      Y.lay = { side: -1, spots: [0, 1, 2].map((i) => edge - 20 - 34 * i), from: Math.max(14, edge - 130) };
    } else {
      const cx = Math.round(W / 2);
      Y.cx = cx;
      Y.poleActor = still(S.pole, "maypole", cx, poleIndex(P.hang, P.stage, P.snow));
      // the steady glow at its foot, as on the cards
      if (P.lamp) Y.poleActor.el.fl.insertAdjacentHTML("afterbegin", steadyGlowHtml(44, S.pole.w / 2, S.pole.h - 14, { opacity: 0.8, attrs: 'data-md="glow"' }));
      const leg = { y };
      Y.ring = P.ring;
      if (P.children) Y.lay = { queen: { side: -1, edge: cx - BOX_W / 2, leg }, jack: { a: cx + BOX_W / 2 + JACK_HALF + GAP, b: Math.min(W - JACK_HALF - 2, cx + BOX_W / 2 + 130), leg } };
      else {
        const d = X.turnNo % 2 ? 1 : -1;
        const stop = cx - d * 70;
        Y.lay = { dir: d, from: d > 0 ? 14 : W - 14, stop, to: 0, on: -d };
      }
    }
    await play1(Y);
  });
}
function play1(X) {
  const k = X.P.scene;
  if (k === "wait" || k === "choir") return crowd(X);
  if (k === "crown" || k === "dance") return maypole(X);
  return stroll(X);
}

// ---- one sequence: one scene
async function show(run, ctx) {
  const S = sprites(), D = diaryOf(run, "mdDate"), st = run.md || (run.md = { seq: 0 });
  const P = plan(ctx, D.st);
  const look = { ...LOOKS.of(ctx), slip: false };
  const X = { run, S, P, D, look, extra: [], turnNo: ++st.seq };
  if (!(await run.settle(1500))) return;
  const pass = DECOR.forPass(run.owner);
  try {
    if (pass.length < 2 || !(await onCards(run, X, pass))) await alongBottom(run, X);
  } finally {
    for (const el of X.extra) el.remove();
    // the ribbons the dancers held hang from the pole again
    if (st.pole && !st.pole.dead && P.children) setDecor(st.pole, "f", poleIndex(P.hang, (D.st.plait || P.stage), P.snow));
  }
  await run.sleep(1200);
}

defineSeason({
  id: "may-day-gb",
  name: "May Day",
  since: "0.3.4",
  cultures: ["uk"],
  date: DATE.fixed(5, 1),
  region: "England",
  parts: PARTS,
  play: show,
  art: ART,
  selftest: {
    part: "day",
    weather: { condition: "sunny", phase: "afternoon" },
    actor: { name: "jack", select: '[data-sf-actor="jack"]' },
    decor: { name: "the maypole", id: "maypole", min: 1 },
  },
  internals: { ART, sprites, crowdAt, strollBy, PERSON, WALK_GAP, WALK_STEP, PEOPLE, FRAMES, JACK, SCENE_OF, PARTS, plan, sides, standAt, ribbonBow, ribbonBelly, JACK_HALF, QUEEN_NEED, poleIndex, poleRows, towerRows, plaitRow, START, WAY, BOX_W, GROUP, JACK_NEED, TALL, SHORT },
});
} // end of the show's own code
}

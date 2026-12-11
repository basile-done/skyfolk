// Skyfolk 0.3.1, helper file "tree": built from src/helpers/tree.js by dev/build.mjs; do not edit.
// skyfolk.js loads it from its own folder, once, before the first show that names it (docs/DECISIONS.md, "Helper files").
export const version = "0.3.1";
export const family = "tree";
export default function (K) {
"use strict";
const { $, DECOR, PAL, SEASONS, blank, dots, firstBox, follow, frameHtml, glowHtml, lampsLit, line, out, paint, puff, px, stamp, upperCards } = K;
{ // the helpers' own code
// tree: a fir dressed by stages, what stands under it and the wrappings after (treeArt, treeOn, treeDress, giftArt, giftsUnder, wrapsOn)
// Loaded by the shows that use one of its names (docs/DECISIONS.md, "Helper files"); dev/SEASONS.md, "Trees and gifts".
//
// No country's tree: the show gives the topper (a star, none, or its own few
// pixels), the lights (coloured, or warm candles), the bauble colours and
// what stands under the tree (gifts, shoes, nothing), all in its own colours.
// A colour is a palette letter (PAL, the show's pal) or "#rrggbb". The lights
// glow at dusk, at night and in fog (lampsLit), the same in every show; the
// rest of the product rules come with the core's decorations (drawn only
// under the keep-clear line, faded while scrolling, gone with the window).
// The family paints its own pictures, when first asked for them inside a
// show's play (never at a show's top level), and keeps them in a small cache.

// ---- the fir, 15 × 21 art (34 × 46 px painted): rows 0–2 are the topper's
const TREE_PAL = { ...PAL, j: "#2b6b37", i: "#6cc063", c: "#e98a2b", h: "#f4ead2", f: "#ffcf5a" }; // j, i fir greens; c orange; h wax; f flame
const TREE_FIR = [
  "...............", "...............", "...............",
  ".......e.......", "......eee......", ".....eejee.....", "....eeejeee....", "......eee......", ".....eejee.....",
  "....eeejjee....", "...eeeejjeee...", "..eeeeejjjeee..", ".....eejee.....", "....eeejjee....", "...eeeejjjee...",
  "..eeeeejjjeee..", ".eeeeeejjjjeee.", "eeeeeeejjjjeeee", "......bbb......", "......aaa......", "....aaaaaaa....",
];
const TREE_STAR = [".......y.......", "......yyy......", ".......y......."];
const TREE_STAR_TWINKLE = [[7, 0, "n"], [6, 1, "n"], [8, 1, "n"], [7, 2, "n"]];
const TREE_LIGHT_AT = [[6, 5], [8, 6], [5, 9], [9, 8], [7, 10], [4, 11], [10, 11], [6, 13], [9, 14], [3, 15], [11, 15], [7, 16], [5, 17], [12, 17], [1, 17]];
const TREE_CANDLE_AT = [[7, 5], [5, 9], [9, 9], [3, 12], [11, 12], [6, 14], [2, 16], [10, 16], [13, 16]]; // the wax; the flame is the pixel above
const TREE_BAUBLE_AT = [[8, 9], [5, 12], [10, 14], [4, 16], [9, 16], [6, 7]];
const TREE_SNOW_AT = [[6, 4], [5, 5], [5, 7], [4, 8], [4, 12], [3, 13], [2, 11], [1, 16], [0, 17], [2, 15], [13, 17]];
const TREE_STAGES = 4; // 0 bare, 1 lights, 2 baubles, 3 the topper
const TREE_INSET = 10; // from the card's edge
const TREE_CARD_MIN = 100; // the narrowest card a show may stand the tree on
const TREE_CACHE_MAX = 24;
// The lights' glow: a disc as wide as the fir and 15 px more on each side,
// its middle low enough that the glow seen at its fullest never rises above
// the decoration's box: a box lowered to the keep-clear line keeps its glow
// under the line too. The core's lantern glow is a round element whose
// gradient (a bare `circle`: to the farthest corner) fades out at 0.495 of
// its size from the middle, so it can be seen to its edge, 0.5, and it
// pulses up to 1.06 times.
const TREE_GLOW_REACH = 0.53; // of the glow's size, from its middle: 0.5 × 1.06
const treeGlowHtml = (s) => { const size = s.w + 30; return glowHtml(size, s.w / 2, Math.max(s.h / 2, Math.ceil(size * TREE_GLOW_REACH))); };
// Coming in, the tree grows from its foot and the things on the cards fade
// in with a small settle at the foot: never above the box they rest in (a
// box lowered to the keep-clear line stays under it from the first frame).
const TREE_GROW = [{ transform: "scale(.9,0)", opacity: 0 }, { transform: "scale(1.06,.96)", opacity: 1, offset: 0.65 }, { transform: "scale(1,1)", opacity: 1 }];
const TREE_SETTLE = [{ transform: "scale(.6)", opacity: 0 }, { transform: "scale(1.08,.92)", opacity: 1, offset: 0.7 }, { transform: "scale(1,1)", opacity: 1 }];
const treeFoot = (box) => { box.el.style.transformOrigin = "50% 100%"; return box.el; };
const TREE_PAINTED = new Map(); // options → painted sprites (a few, kept for the page)

// The show's colours as palette letters, into pal (the family's digits):
// a "#rrggbb" gets a digit of its own (0–9, shared by equal colours); a
// letter stays, unless the show's own pal (own) gives it another colour than
// the family's palette, which then gets a digit too: a show's letters never
// recolour the fir. → letters
function treeInk(colours, pal, own = {}) {
  return colours.map((c) => treeLetter(String(c), pal, own));
}
function treeLetter(c, pal, own) {
  if (/^#[0-9a-f]{6}$/i.test(c)) return treeDigit(c, pal);
  const ch = c.charAt(0) || ".";
  if (ch === ".") return ch;
  if (ch in own) return own[ch] === TREE_PAL[ch] ? ch : treeDigit(own[ch], pal);
  return /[0-9]/.test(ch) ? "." : ch;
}
function treeDigit(c, pal) {
  const have = Object.keys(pal).find((k) => /^[0-9]$/.test(k) && pal[k].toLowerCase() === String(c).toLowerCase());
  if (have) return have;
  const free = "0123456789".split("").find((k) => !(k in pal));
  if (!free) throw new Error("tree: at most 10 colours of the show's own");
  pal[free] = c;
  return free;
}
// A show's topper, centred in the three topper rows: "star" (default), "none",
// or its own rows (up to 3 rows of up to 15 art px, in its pal's letters).
function treeTopper(topper, pal = {}, own = {}) {
  if (topper === "none") return null;
  if (!Array.isArray(topper)) return TREE_STAR;
  const rows = topper.slice(-3).map((r) => r.slice(0, 15).replace(/./g, (ch) => treeLetter(ch, pal, own))), w = Math.max(0, ...rows.map((r) => r.length)), x = Math.floor((15 - w) / 2);
  return stamp(blank(15, 3), rows, x, 3 - rows.length);
}
// Pure: the fir's frames for these options → { frames, snow, pal }: frame
// 2 × stage + twinkle (0 or 1), the same with snow on the branches. o: topper,
// lights ("coloured" or "candles"), lightColours (letters or colours, the
// coloured lights chase through them), baubles (their colours), pal (the
// show's letters for its topper and colours). A light may not be the fir's
// own green (e, j): it would vanish in turn as the lights chase.
function treeFrames(o = {}) {
  const own = o.pal || {}, pal = {}, candles = o.lights === "candles";
  const lights = treeInk(o.lightColours || ["y", "r", "v", "i"], pal, own), baubles = treeInk(o.baubles || ["d", "u", "c"], pal, own);
  const fir = [TREE_PAL.e, TREE_PAL.j].map((v) => v.toLowerCase());
  for (const l of candles ? [] : lights) {
    if (fir.includes(String(pal[l] || TREE_PAL[l] || "").toLowerCase())) throw new Error(`tree: a light in the fir's own green ("${l}") would vanish as the lights chase`);
  }
  const top = treeTopper(o.topper, pal, own);
  const one = (stage, blink, snow) => {
    let g = TREE_FIR.slice();
    if (top && stage >= 3) g = stamp(g, top);
    if (snow) g = dots(g, TREE_SNOW_AT.map(([x, y]) => [x, y, "n"]));
    if (stage >= 1) g = candles
      ? dots(g, TREE_CANDLE_AT.flatMap(([x, y], i) => [[x, y, "h"], [x, y - 1, (i + blink) % 3 ? "f" : "y"]]))
      : dots(g, TREE_LIGHT_AT.map(([x, y], i) => [x, y, lights[(i + blink) % lights.length]]));
    if (stage >= 2) g = dots(g, TREE_BAUBLE_AT.map(([x, y], i) => [x, y, baubles[i % baubles.length]]));
    if (stage >= 3 && blink && top === TREE_STAR) g = dots(g, TREE_STAR_TWINKLE);
    return g;
  };
  const all = (snow) => Array.from({ length: 2 * TREE_STAGES }, (_, i) => one(i >> 1, i & 1, snow));
  return { frames: all(false), snow: all(true), pal: { ...TREE_PAL, ...pal } };
}
// A decoration, or null once it is gone (or was never drawn: no show owner).
const treeLive = (d) => (d && !d.dead ? d : null);
// A painted picture for these frames (cached by what it is made of).
function treePaint(key, make) {
  if (TREE_PAINTED.has(key)) return TREE_PAINTED.get(key);
  if (TREE_PAINTED.size >= TREE_CACHE_MAX) TREE_PAINTED.clear();
  const v = make();
  TREE_PAINTED.set(key, v);
  return v;
}
// The fir painted → { tree, treeSnow } (34 × 46 px, 8 frames each). o: as treeFrames.
function treeArt(o = {}) {
  const k = { topper: o.topper, lights: o.lights, lightColours: o.lightColours, baubles: o.baubles, pal: o.pal };
  return treePaint(`tree:${JSON.stringify(k)}`, () => {
    const f = treeFrames(k);
    return { tree: paint(f.frames, 2, true, f.pal), treeSnow: paint(f.snow, 2, true, f.pal) };
  });
}

// ---- gifts, 7 × 7 art (18 × 18 px): x box, z ribbon
const TREE_GIFT = [".z...z.", "..zzz..", "xxxzxxx", "zzzzzzz", "xxxzxxx", "xxxzxxx", "xxxzxxx"];
// Pure: one gift's frames in the show's colours → { frames, pal }.
function treeGiftFrames(box, ribbon) {
  const pal = {}, [x, z] = treeInk([box, ribbon], pal);
  return { frames: [TREE_GIFT.map((row) => row.replace(/x/g, x).replace(/z/g, z))], pal: { ...TREE_PAL, ...pal } };
}
// A gift box painted in the show's colours (box, ribbon: letters or
// "#rrggbb"): the sprite a show stands under its tree (giftsUnder) or drops
// from a sleigh (the sleigh family's fly-past, its o.gifts).
function giftArt(box, ribbon) {
  return treePaint(`gift:${box}:${ribbon}`, () => { const f = treeGiftFrames(box, ribbon); return paint(f.frames, 2, true, f.pal); });
}

// ---- the wrappings after the presents were opened, 16 × 5 art: A, B, C the
// papers, a, b the ribbons (three colourways, one frame each)
const TREE_WRAPS = [
  "..b.........C...",
  ".b.b...AA..CCC..",
  "b...b.AAAA.C.C.b",
  "..BB.AAaAA..bbb.",
  ".BBBB.AAA..bb.bb",
];
const TREE_WRAP_COLOURS = [["r", "y", "u", "e", "n"], ["u", "n", "e", "r", "y"], ["e", "r", "y", "u", "n"]];
// Pure: the wrappings' frames → { frames, pal }. colours: up to three
// colourways, each [A, a, B, C, b] (letters or "#rrggbb").
function treeWrapFrames(colours = TREE_WRAP_COLOURS) {
  const pal = {};
  const frames = colours.slice(0, 3).map((c) => {
    const [A, a, B, C, b] = treeInk(c.concat(TREE_WRAP_COLOURS[0].slice(c.length)), pal), m = { A, a, B, C, b };
    return TREE_WRAPS.map((row) => row.replace(/[AaBCb]/g, (ch) => m[ch]));
  });
  return { frames, pal: { ...TREE_PAL, ...pal } };
}

// ---- the tree on a card
// The tree of this window (made once per window, per o.id), standing on one
// card's top corner. o: the art options of treeArt, stage (where it starts:
// 0 bare … 3 the topper on), id ("tree": its decoration's id), card (a card
// element to stand on, any measured card at least TREE_CARD_MIN px wide;
// default the second of the upper wide cards), zone ("top-right", default,
// or "top-left": the corner it stands in), keep (the decoration's keep: () →
// false when it should leave). Its lights twinkle, and glow at dusk, at
// night and in fog (lampsLit). → the decoration (data: { el, stage }), or
// null without two cards, or when o.card is not a card wide enough (asked
// again, it tries again).
function treeOn(run, o = {}) {
  const key = `sfTree:${o.id || "tree"}`;
  if (run[key]) return run[key].dead ? null : run[key];
  const S = treeArt(o), all = DECOR.forDecor(run.owner);
  if (all.length < 2) return null;
  const c = o.card ? all.find((k) => k.el === o.card && k.width >= TREE_CARD_MIN) : (() => { const up = upperCards(all, 150, 0.8); return up[Math.min(up.length - 1, 1)]; })();
  if (!c) return null;
  const sp = (box) => (box.ctx && box.ctx.family === "snow" ? S.treeSnow : S.tree), twinkle = new Map();
  const d = run.decorate({
    id: o.id || "tree", keep: o.keep, zone: o.zone === "top-left" ? "top-left" : "top-right", w: S.tree.w, h: S.tree.h, inset: TREE_INSET, sink: 3,
    data: { el: c.el, stage: Math.max(0, Math.min(TREE_STAGES - 1, o.stage != null ? o.stage : TREE_STAGES - 1)) },
    pick: (list, dd) => list.filter((k) => k.el === dd.data.el),
    draw(box) {
      const s = sp(box), st = box.data.stage, lit = st >= 1 && lampsLit(box.ctx), was = twinkle.get(box.card.el);
      if (was && was.cancel) was.cancel(); // the last drawing's, its picture gone
      twinkle.delete(box.card.el);
      box.el.innerHTML = (lit ? treeGlowHtml(s) : "")
        + frameHtml(s, 2 * st, 0, 0, { foot: true, attrs: "data-tree" });
      if (st >= 1) {
        const img = box.el.querySelector("img"), at = (k) => ({ transform: `translateX(${-(2 * st + k) * s.w}px)`, easing: "steps(1,end)" });
        twinkle.set(box.card.el, run.fx(img, [at(0), at(1), at(0)], { duration: lit ? 900 : 1400, iterations: Infinity }));
      }
    },
    grow: (box) => run.fx(treeFoot(box), TREE_GROW, { duration: 700, easing: "ease-out" }),
  });
  d.sfTreeArt = S;
  return treeLive(run[key] = d);
}
// Dress the tree one step further, up to stage (a little bounce and a
// sparkle round it; nothing when it is already there).
function treeDress(run, d, stage) {
  if (!d || d.dead || d.data.stage >= stage) return;
  d.data.stage = Math.min(TREE_STAGES - 1, stage);
  DECOR.redraw(d);
  const box = firstBox(d);
  if (!box) return;
  run.fx(treeFoot(box), [{ transform: "scale(1,1)" }, { transform: "scale(1.08,.94)", offset: 0.3 }, { transform: "scale(1,1)" }], { duration: 420, easing: "ease-out" });
  for (let i = 0; i < 3; i++) run.later(i * 180, () => puff(run, box.x + box.w / 2, box.y + 6 + i * 12, { parent: d.g, n: 6, spread: 30, colour: i === 0 && stage >= 3 ? "#ffe27a" : "#fff6c8" }));
}

// ---- what stands under the tree
// The show's pictures (list: painted sprites, or { sprite, frame }: gifts,
// shoes) side by side at the tree's foot, on its card, beside it; on a card
// of their own (top-left) where they fit when the tree's card has no room.
// Called again with another list, the same decoration shows the new one,
// its box sized to it; a list that no longer fits where it stands moves
// (the old box leaves, a new one comes where it fits); a shorter list comes
// with a soft dip, not a pop. o.room: the longest list the show will stand
// there in this window (pictures as list), so that the place is chosen for
// it now and nothing moves later (and the show knows the card to keep free).
// → the decoration (data: { el, items }), or null (no tree, no room).
function giftsUnder(run, d, list, o = {}) {
  const norm = (xs) => (xs || []).map((x) => (x && x.sprite ? x : { sprite: x, frame: 0 })).filter((x) => x.sprite);
  const items = norm(list), key = `sfUnder:${d && d.id}`, old = run[key] && !run[key].dead ? run[key] : null;
  if (!d || d.dead || !items.length) {
    if (old) { old.data.items = items; DECOR.redraw(old); }
    return old;
  }
  const width = (xs) => xs.reduce((s, x) => s + x.sprite.w, 0) + 2 * (xs.length - 1);
  const S = d.sfTreeArt, cards = upperCards(DECOR.forDecor(run.owner), 100, 0.8);
  const w = width(items), h = Math.max(...items.map((x) => x.sprite.h)), room = Math.max(w, width(norm(o.room)));
  const tz = d.zone === "top-left" ? "top-left" : "top-right", tc = cards.find((c) => c.el === d.data.el), inset = TREE_INSET + S.tree.w + 2, onTree = !!tc && tc.width >= room + 2 * inset;
  const c = onTree ? tc : cards.find((k) => k.el !== d.data.el && k.width >= room + 28), zone = onTree ? tz : "top-left";
  if (old) {
    const fewer = items.length < old.data.items.length;
    old.data.items = items;
    if (!c || (old.data.el === c.el && old.zone === zone)) {
      Object.assign(old, { w, h });
      DECOR.redraw(old);
      if (fewer && old.g && old.boxes.size) run.fx(old.g, [{ opacity: 0.2, offset: 0 }], { duration: 300, easing: "ease-out" });
      return old;
    }
    DECOR.retire(old);
  }
  if (!c) return null;
  return treeLive(run[key] = run.decorate({
    id: `${d.id}-under`, keep: d.keep, zone, w, h, inset: onTree ? inset : 14, sink: 2, follow: onTree ? d : null, // beside the tree wherever it stands
    data: { el: c.el, items },
    pick: (all, u) => all.filter((k) => k.el === u.data.el),
    draw(box) {
      let x = 0;
      box.el.innerHTML = box.data.items.map((it, i) => {
        const html = frameHtml(it.sprite, it.frame || 0, x, box.h - it.sprite.h, { foot: true, attrs: `data-under="${i}"` });
        x += it.sprite.w + 2;
        return html;
      }).join("");
    },
    grow: (box) => run.fx(treeFoot(box), TREE_SETTLE, { duration: 500, easing: "ease-out" }),
  }));
}
// The wrappings on the cards after the presents were opened (made once per
// window, per o.id). o: colours (up to three colourways, see treeWrapFrames),
// cards (on how many cards, 2), tree (the tree's decoration: its card first,
// the wrappings in the corner the tree leaves free, as if the presents were
// opened there), id ("gift-wraps"), keep. → the decoration, or null without cards.
function wrapsOn(run, o = {}) {
  const key = `sfWraps:${o.id || "gift-wraps"}`;
  if (run[key]) return run[key].dead ? null : run[key];
  const f = treeWrapFrames(o.colours), sp = treePaint(`wraps:${JSON.stringify(o.colours || null)}`, () => paint(f.frames, 2, true, f.pal));
  const t = o.tree && !o.tree.dead ? o.tree : null, cards = upperCards(DECOR.forDecor(run.owner), 100, 0.8);
  const order = t ? [...cards.filter((c) => c.el === t.data.el), ...cards.filter((c) => c.el !== t.data.el)] : cards;
  const els = order.slice(0, Math.max(1, o.cards || 2)).map((c) => c.el);
  if (!els.length) return null;
  return treeLive(run[key] = run.decorate({
    id: o.id || "gift-wraps", keep: o.keep, zone: t && t.zone === "top-left" ? "top-right" : "top-left", w: sp.w, h: sp.h, inset: 14, sink: 2,
    data: { els },
    pick: (all, w) => all.filter((k) => w.data.els.includes(k.el)),
    draw: (box) => { box.el.innerHTML = frameHtml(sp, box.data.els.indexOf(box.card.el) % sp.n, 0, 0, { foot: true, attrs: "data-wraps", flip: box.data.els.indexOf(box.card.el) % 2 === 1 }); },
    grow: (box) => run.fx(treeFoot(box), TREE_SETTLE, { duration: 500, delay: box.i * 160, easing: "ease-out", fill: "backwards" }),
  }));
}
return { TREE_BAUBLE_AT, TREE_CACHE_MAX, TREE_CANDLE_AT, TREE_CARD_MIN, TREE_FIR, TREE_GIFT, TREE_GLOW_REACH, TREE_GROW, TREE_INSET, TREE_LIGHT_AT, TREE_PAINTED, TREE_PAL, TREE_SETTLE, TREE_SNOW_AT, TREE_STAGES, TREE_STAR, TREE_STAR_TWINKLE, TREE_WRAPS, TREE_WRAP_COLOURS, giftArt, giftsUnder, treeArt, treeDigit, treeDress, treeFoot, treeFrames, treeGiftFrames, treeGlowHtml, treeInk, treeLetter, treeLive, treeOn, treePaint, treeTopper, treeWrapFrames, wrapsOn };
} // end of the helpers' own code
}

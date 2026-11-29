// ---------------------------------------------------------------- cards
// Every ancestor of the card, through shadow hosts, up to the document: the
// nodes a `scroll` event can be fired on (it does not bubble or cross shadow
// roots). A scroller elsewhere (a side panel) is not on this chain.
function ancestors(owner) {
  const out = [];
  for (let n = owner, i = 0; n && i < 400; i++, n = n.parentNode || n.host) if (n.nodeType === 1 || n.nodeType === 9) out.push(n);
  return out;
}

// ---------------------------------------------------------------- the keep-clear zone
// The weather strip (the card's own ha-card: condition, PREVIEW tag,
// temperature) and everything above it (Home Assistant's top bar) stay clear
// of the shows. One source of truth, measured from the real strip, so it
// follows its height on desktop and phone: keepClear(owner) →
//   { y, bottom, strip: { left, top, right, bottom } | null }
// bottom: the zone's lower edge (the strip's bottom, at least the top bar's
// height); y = bottom + KEEP_GAP, the line nothing card-tied may reach above.
// The zone is the full width of the screen above it. KEEP holds the last
// measurement (taken with every card measurement, at the start of a window
// and of every flyby), so moves can respect it without layout reads.
// The rules built on it (dev/SEASONS.md, "The keep-clear zone"):
//   - platforms(): only cards with PLATFORM_ROOM px under the line carry
//     characters and a season's decorations (the first row, right under the
//     strip, does not);
//   - DECOR: a decoration box that would reach above the line is not drawn;
//   - ShowRun.move / fx: a character's jump is flattened to stay under the
//     line, a drop-in from the top of the screen starts under it (fading
//     in), and anything else is held at the line (the safety net: keepBelow);
//   - flyby(): the path is lowered to pass under the strip (clearPath),
//     unless the season asks for a high pass.
const HEADER_H = 56; // Home Assistant's top bar
const KEEP_GAP = 2; // px between the zone and anything card-tied
const KEEP_TOL = 3; // px the checks forgive (anti-aliasing, a squash, rounding)
const KEEP = { y: HEADER_H + KEEP_GAP, bottom: HEADER_H, strip: null };
function keepClear(owner) {
  let strip = null;
  try {
    const hc = owner && owner.shadowRoot && owner.shadowRoot.querySelector("ha-card");
    const b = (hc || owner).getBoundingClientRect();
    if (b.width > 0 && b.height > 0 && b.bottom > 0) strip = { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
  } catch (e) { /* no owner */ }
  KEEP.strip = strip;
  KEEP.bottom = Math.max(HEADER_H, strip ? strip.bottom : 0);
  KEEP.y = Math.ceil(KEEP.bottom) + KEEP_GAP;
  return { y: KEEP.y, bottom: KEEP.bottom, strip };
}
// Pure geometry, the one check (unit tests, conformance, live self-test):
// items { l, t, r, b, kind, name } (kind: tied | actor | decor | fixed) →
// the offenders, each with why:
//   "strip": overlaps the strip's rectangle by more than tol px both ways;
//   "zone":  card-tied (not fixed) and reaching above the zone's bottom by
//            more than tol, while on screen horizontally;
//   "top":   on screen horizontally but above the top of the viewport.
// zone: keepClear()'s result (or { bottom, strip }).
function zoneHits(items, zone, vw = Infinity, tol = KEEP_TOL) {
  const out = [], s = zone && zone.strip, bottom = zone ? zone.bottom : HEADER_H;
  for (const q of items) {
    const { l, t, r, b } = q;
    if (!(r > l && b > t) || r <= 0 || l >= vw) continue;
    if (s && Math.min(r, s.right) - Math.max(l, s.left) > tol && Math.min(b, s.bottom) - Math.max(t, s.top) > tol) out.push({ ...q, why: "strip" });
    else if (q.kind !== "fixed" && bottom - t > tol) out.push({ ...q, why: "zone" });
    else if (t < -tol) out.push({ ...q, why: "top" });
  }
  return out;
}
// What a show has on screen now, for that check: every visible actor of the
// show overlay (its frame plus the pictures pinned to it; glows and
// particles do not count) and every visible decoration box (its pictures).
// rect: the measuring function (the tests pass one that is not counted).
function showRects(rect = (e) => e.getBoundingClientRect()) {
  const out = [];
  const shown = (e, stop) => { for (let n = e; n && n !== stop && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n); if (+cs.opacity < 0.05 || cs.visibility === "hidden" || cs.display === "none") return false; } return true; };
  const box = (els) => {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const e of els) { const q = rect(e); if (!q.width || !q.height) continue; l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom); }
    return r > l ? { l, t, r, b } : null;
  };
  const st = document.getElementById(SHOW_ID);
  if (st && shown(st)) for (const a of st.children) {
    if (!a.classList.contains("a") || !shown(a, st)) continue;
    const q = box([a, ...[...a.querySelectorAll("img:not(.st)")].filter((i) => shown(i, a))]);
    if (q) out.push({ kind: "sfFixed" in a.dataset ? "fixed" : "sfTied" in a.dataset ? "tied" : "actor", name: a.dataset.sfActor || "", ...q });
  }
  const dec = document.getElementById(DECOR_ID);
  if (dec && shown(dec)) for (const g of dec.querySelectorAll("[data-sf-decor]")) {
    if (!shown(g, dec)) continue;
    for (const d of g.querySelectorAll(".db")) {
      if (!shown(d, g)) continue;
      const media = [...d.querySelectorAll("img,svg,canvas")].filter((i) => shown(i, d));
      const q = box(media.length ? media : [d]);
      if (q) out.push({ kind: "decor", name: g.dataset.sfDecor || "", ...q });
    }
  }
  return out;
}
// The safety net for a card-tied actor's animation: keyframes that place it
// with translate(xpx, ypx) (y = the top of its frame) stay at or under lim.
// A jump (both ends under lim) keeps its shape, its rise flattened just
// enough; whatever is still above (an end above lim: a drop-in from the top
// of the screen) is held at lim, and a drop-in that started more than half
// the actor's height h above it fades in on the way down. Keyframes it cannot
// read (calc(), vw/vh, no transform) are left alone → the keyframes to use.
function keepBelow(kf, lim, h = 0) {
  if (!Array.isArray(kf) || !kf.length) return kf;
  const P = kf.map((k) => (k && typeof k.transform === "string" ? xyOf(k.transform) : null));
  if (P.some((p) => !p) || P.every((p) => p.y >= lim - 0.5)) return kf;
  const n = kf.length, off = offsetsOf(kf), y0 = P[0].y, y1 = P[n - 1].y;
  const base = off.map((o) => y0 + (y1 - y0) * o);
  let k = 1;
  for (let i = 0; i < n; i++) if (P[i].y < lim && P[i].y < base[i] && base[i] >= lim) k = Math.min(k, (base[i] - lim) / (base[i] - P[i].y));
  const ys = P.map((p, i) => Math.max(lim, p.y < base[i] ? base[i] - (base[i] - p.y) * k : p.y));
  const out = kf.map((f, i) => ({ ...f, transform: `translate(${P[i].x}px,${Math.round(ys[i])}px)${P[i].rest}` }));
  if (lim - y0 > h / 2 && !kf.some((f) => "opacity" in f)) out.forEach((f, i) => { f.opacity = i ? 1 : 0; });
  return out;
}
// translate(Xpx, Ypx) or a pure translation matrix, then any translateY(Npx)
// → { x, y, rest } (rest: the other functions, kept); null if not that.
function xyOf(tr) {
  let m = /^\s*translate\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px\s*\)/.exec(tr), x, y;
  if (m) { x = +m[1]; y = +m[2]; }
  else {
    m = /^\s*matrix\(\s*1\s*,\s*0\s*,\s*0\s*,\s*1\s*,\s*(-?[\d.e+-]+)\s*,\s*(-?[\d.e+-]+)\s*\)/.exec(tr);
    if (!m) return null;
    x = +m[1]; y = +m[2];
  }
  let rest = tr.slice(m[0].length), t;
  while ((t = /^\s*translateY\(\s*(-?[\d.]+)px\s*\)/.exec(rest))) { y += +t[1]; rest = rest.slice(t[0].length); }
  return Number.isFinite(x) && Number.isFinite(y) ? { x, y, rest: rest.trim() ? " " + rest.trim() : "" } : null;
}
// Keyframe offsets as WAAPI spaces them (missing ones evenly between known ones).
function offsetsOf(kf) {
  const n = kf.length, o = kf.map((k, i) => (k.offset != null ? +k.offset : i === 0 ? 0 : i === n - 1 ? 1 : null));
  for (let i = 1; i < n; i++) if (o[i] == null) {
    let j = i;
    while (o[j] == null) j++;
    for (let k = i; k < j; k++) o[k] = o[i - 1] + ((o[j] - o[i - 1]) * (k - i + 1)) / (j - i + 1);
  }
  return n === 1 ? [0] : o;
}
// How far what is pinned to an actor (an umbrella, a flag, a kite on its
// string) sticks out above its frame, px: from the inline tops of the
// elements in its .fl layer, nested ones added up (no layout read; the
// frame and glows do not count), or what the season declares for a rig that
// swings or turns (el.dataset.sfReach, px above the frame), whichever is more.
function headroom(el) {
  let top = 0;
  const walk = (n, y) => {
    for (const c of n.children || []) {
      if (c === el.fr || (c.classList && c.classList.contains("glow"))) continue;
      const t = parseFloat(c.style && c.style.top), cy = y + (Number.isFinite(t) ? t : 0);
      if (c.localName === "img" || c.localName === "svg" || c.localName === "canvas") top = Math.min(top, cy);
      else walk(c, cy);
    }
  };
  if (el.fl) walk(el.fl, 0);
  return Math.max(-top, +(el.dataset && el.dataset.sfReach) || 0);
}
// A card is a platform (characters stand, walk and jump on it; a season's
// decorations go on it) only with PLATFORM_ROOM px between its top edge and
// the line: a character is ~32–40 px tall, plus a hat, an umbrella, a flag
// or a hop. The first row of cards, ~16 px under the strip, is not one, so
// the shows play on the second row and below. Fewer than two platforms:
// none (a card pass then strolls along the bottom edge of the screen; a
// decoration goes only where it fits under the line).
const PLATFORM_ROOM = 64;
function platforms(cards) {
  const p = cards.filter((c) => c.room >= PLATFORM_ROOM);
  return Object.assign(p.length >= 2 ? p : [], { clear: cards.clear, root: cards.root });
}

// Card rectangles to stand on or decorate, measured once: {l, r (clamped to
// the screen), top, left, width, height (raw), room, el}; .root is the view,
// .clear the keep-clear zone measured with them (room = px between the card's
// top and the zone's line; negative for a card beside or above it). Climbs
// from the card to its dashboard view, then walks the view's tree through
// shadow roots (hui-view → … → hui-card → card → ha-card), with a node cap.
// The weather strip itself (the owner's own ha-card) is never a card here,
// wherever the dashboard puts it.
const PERCH_TOP = 96; // card tops above this sit under the app header (56 px) + Santa
// The dashboard view an element sits in: its hui-view, else the nearest
// *-view ancestor (through shadow roots), else the document body.
function viewRoot(owner) {
  let root = null;
  for (let n = owner, i = 0; n && i < 400; i++, n = n.parentNode || n.host) {
    const name = n.localName || "";
    if (name === "hui-view") { root = n; break; }
    if (!root && name.endsWith("-view")) root = n;
  }
  return root || document.body;
}
function perches(owner) {
  try {
    const root = viewRoot(owner);
    const clear = keepClear(owner);
    const found = [], stack = [root];
    for (let seen = 0; stack.length && seen < 6000; seen++) {
      const n = stack.pop();
      if (n === owner) continue; // the strip: never a platform or a path
      if (n.localName === "ha-card" || (n.hasAttribute && n.hasAttribute("data-sf-perch"))) found.push(n);
      if (n.shadowRoot) stack.push(n.shadowRoot);
      for (let c = n.lastElementChild; c; c = c.previousElementSibling) stack.push(c);
    }
    const vw = innerWidth, vh = innerHeight, keys = new Set();
    let r = found.map((el) => ({ el, b: el.getBoundingClientRect() })).filter(({ b }) => {
      const k = [b.left, b.top, b.width, b.height].map(Math.round).join();
      if (keys.has(k)) return false;
      keys.add(k);
      return b.width >= 80 && b.height >= 28 && b.top >= PERCH_TOP && b.top <= vh - 24 && b.left < vw - 60 && b.right > 60;
    });
    // Keep the innermost cards: drop stacks/grids that contain another card.
    r = r.filter(({ b: a }) => !r.some(({ b }) => b !== a && b.left >= a.left - 1 && b.right <= a.right + 1 && b.top >= a.top - 1 && b.bottom <= a.bottom + 1));
    const out = r.slice(0, 80).map(({ el, b }) => ({ l: Math.max(4, b.left), r: Math.min(vw - 4, b.right), top: b.top, left: b.left, width: b.width, height: b.height, room: Math.floor(b.top - clear.y), el }));
    out.root = root;
    out.clear = clear;
    return out;
  } catch (e) {
    return [];
  }
}
const cardsKey = (cards) => cards.map((c) => [c.left, c.top, c.width].map(Math.round).join()).join(";");

// 3–4 legs {x0 → x1 along the top at y}: start on a top card, then
// always the nearest card that still has room ahead in the walking direction;
// turning round costs extra, so the route mostly keeps one direction. On a
// snow cap Santa stands 2 px higher, in the snow. rnd: the random source
// (tests pass a seeded one). start(card): optional, the cards to start on
// when any of them is there (e.g. the cards with something to do on them).
function route(cards, pad, vw, vh, side = 1, rnd = Math.random, start = null) {
  if (cards.length < 2) return null;
  const maxWalk = Math.max(110, Math.min(160, vw * 0.16)); // keeps a pass to ~10 s
  const leg = (c, from, d) => {
    const x0 = Math.min(c.r - pad, Math.max(c.l + pad, from));
    let x1 = d > 0 ? c.r - pad : c.l + pad;
    if (Math.abs(x1 - x0) > maxWalk) x1 = x0 + d * maxWalk;
    return { c, x0, x1, y: c.top - (c.cap ? 2 : 0) };
  };
  // Enter from the given side, on one of the three top-most cards on that side.
  const all = cards.slice().sort((a, b) => Math.round((a.top - b.top) / 8) || side * (a.l - b.l));
  const wanted = start ? all.filter(start) : [], tops = wanted.length ? wanted : all;
  const first = tops[Math.floor(rnd() * Math.min(3, tops.length))];
  const legs = [leg(first, side > 0 ? first.l : first.r, side)], used = new Set([first]), want = 3 + Math.floor(rnd() * 2);
  let d = side;
  while (legs.length < want) {
    const { x1: ex, y: ey } = legs[legs.length - 1];
    let best = null, cost = Infinity;
    for (const dd of [d, -d]) for (const c of cards) {
      if (used.has(c)) continue;
      const l = leg(c, ex + dd * 24, dd), dx = l.x0 - ex, dy = l.y - ey;
      if ((l.x1 - l.x0) * dd < 40 || Math.abs(dx) > Math.max(300, vw * 0.5) || Math.abs(dy) > Math.max(200, vh * 0.45)) continue;
      const k = Math.hypot(dx, dy) + (dd !== d ? 300 : 0);
      if (k < cost) { cost = k; best = l; }
    }
    if (!best) break;
    d = Math.sign(best.x1 - best.x0) || d;
    used.add(best.c);
    legs.push(best);
  }
  return legs.length >= 2 ? legs : null;
}

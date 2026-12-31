// ---------------------------------------------------------------- cards
// The card's ancestors through shadow hosts: where `scroll` can fire (it
// neither bubbles nor crosses shadow roots).
function ancestors(owner) {
  const out = [];
  for (let n = owner, i = 0; n && i < 400; i++, n = n.parentNode || n.host) if (n.nodeType === 1 || n.nodeType === 9) out.push(n);
  return out;
}

// ---------------------------------------------------------------- the keep-clear zone
// The weather strip and the top bar stay clear of the shows (dev/SEASONS.md,
// "The keep-clear zone"). keepClear(owner) measures the real strip where it
// is on screen → { y, bottom, under, floor, strip | null }. Normally the zone
// is the strip and everything above it: y = bottom + KEEP_GAP is the line
// nothing card-tied may reach above. A strip lower on the screen than it has
// room under it (cards above it) splits the screen the other way: the shows
// play above it, so the zone is the top bar plus the strip and everything
// below it; under (the strip's top) is the edge, floor = under - KEEP_GAP
// the line nothing card-tied may reach below (Infinity when the strip is at
// the top). KEEP holds the last measurement, so moves respect it without
// layout reads.
const HEADER_H = 56; // Home Assistant's top bar
const KEEP_GAP = 2; // px between the zone and anything card-tied
const KEEP_TOL = 3; // px the checks forgive (anti-aliasing, a squash, rounding)
const KEEP = { y: HEADER_H + KEEP_GAP, bottom: HEADER_H, under: Infinity, floor: Infinity, strip: null };
function keepClear(owner) {
  let strip = null;
  const vh = innerHeight;
  try {
    const hc = owner && owner.shadowRoot && owner.shadowRoot.querySelector("ha-card");
    const b = (hc || owner).getBoundingClientRect();
    if (b.width > 0 && b.height > 0 && b.bottom > 0 && !(b.top >= vh)) strip = { left: b.left, top: b.top, right: b.right, bottom: b.bottom };
  } catch (e) { /* no owner */ }
  const low = !!strip && stripLow(strip, vh);
  KEEP.strip = strip;
  KEEP.bottom = low ? HEADER_H : Math.max(HEADER_H, strip ? strip.bottom : 0);
  KEEP.y = Math.ceil(KEEP.bottom) + KEEP_GAP;
  KEEP.under = low ? strip.top : Infinity;
  KEEP.floor = low ? Math.floor(strip.top) - KEEP_GAP : Infinity;
  return { y: KEEP.y, bottom: KEEP.bottom, under: KEEP.under, floor: KEEP.floor, strip };
}
// The shows play on the larger side of the strip: above it only when there
// is more screen between the top bar and the strip than under the strip.
function stripLow(s, vh) {
  return s.top - HEADER_H > vh - s.bottom;
}
// The one geometry check (unit tests, conformance, self-test): items
// { l, t, r, b, kind, name } → the offenders, why: "strip" (overlaps it),
// "zone" (card-tied, in the zone off the strip: above its bottom, or below
// its top when the shows play above it), "top" (above the viewport) or
// "reach" (an actor with a turning rig and no declared reach, item.noReach).
// Kinds "fixed" (to the screen) and "weather" (snow caps, puddles: on every card)
// are held only to the strip and the top of the screen.
function zoneHits(items, zone, vw = Infinity, tol = KEEP_TOL) {
  const out = [], s = zone && zone.strip, bottom = zone ? zone.bottom : HEADER_H, under = zone && zone.under != null ? zone.under : Infinity;
  for (const q of items) {
    const { l, t, r, b } = q;
    if (q.noReach) { out.push({ ...q, why: "reach" }); continue; }
    if (!(r > l && b > t) || r <= 0 || l >= vw) continue;
    if (s && Math.min(r, s.right) - Math.max(l, s.left) > tol && Math.min(b, s.bottom) - Math.max(t, s.top) > tol) out.push({ ...q, why: "strip" });
    else if (q.kind !== "fixed" && q.kind !== "weather" && (bottom - t > tol || b - under > tol)) out.push({ ...q, why: "zone" });
    else if (t < -tol) out.push({ ...q, why: "top" });
  }
  return out;
}
// A lantern glow's radial gradient fades out at GLOW_R of its box's size
// from the centre; its pulse scales the box by up to GLOW_PULSE. The
// gradients are radial-gradient(circle, …), whose size is the farthest
// corner (half the box's diagonal), and fade out at 70 % of it: 0.495 of
// the box (a few at 72 %, past the round box, which clips them at 0.5). So
// the visible part is the whole round box, measured as it is drawn.
const GLOW_R = 0.5, GLOW_PULSE = 1.06;
// How far a glow `size` px wide reaches over a line, px, pulse included,
// its centre `depth` px under that line (negative: it ends under the line).
// The one measure of a glow's room: a box that holds a glow is raised by it.
const glowOver = (size, depth) => size * GLOW_R * GLOW_PULSE - depth;
// What a show has on screen now, for that check: visible actors (frame plus
// pinned pictures), their glows, particles and other things of the show
// overlay, decoration boxes and the glows and particles in decorations. An
// actor with a turning rig (an animated rotate() under its frame) and no
// data-sf-reach is reported (noReach). Things whose own or an ancestor's
// data-sf-fixed marks them fixed to the screen are "fixed"; the snow caps
// and the puddles (weather on every card, data-sf-weather, exempt from the
// zone) are "weather".
function showRects(rect = (e) => e.getBoundingClientRect()) {
  const out = [];
  const shown = (e, stop) => { for (let n = e; n && n !== stop && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n); if (+cs.opacity < 0.05 || cs.visibility === "hidden" || cs.display === "none") return false; } return true; };
  // stop: measure each element as clipped by its ancestors up to stop that
  // clip (a frame window shows one frame of a whole sheet: the sheet's other
  // frames are not drawn, and a box that turns would lift them past the box)
  const box = (els, stop) => {
    let l = Infinity, t = Infinity, r = -Infinity, b = -Infinity;
    for (const e of els) {
      let q = rect(e);
      if (!q.width || !q.height) continue;
      if (stop) for (let n = e.parentElement; n && n !== stop; n = n.parentElement) {
        if (getComputedStyle(n).overflow === "visible") continue;
        const k = rect(n);
        q = { left: Math.max(q.left, k.left), top: Math.max(q.top, k.top), right: Math.min(q.right, k.right), bottom: Math.min(q.bottom, k.bottom) };
      }
      if (!(q.right > q.left && q.bottom > q.top)) continue;
      l = Math.min(l, q.left); t = Math.min(t, q.top); r = Math.max(r, q.right); b = Math.max(b, q.bottom);
    }
    return r > l ? { l, t, r, b } : null;
  };
  const kindOf = (e, top, own) => { for (let n = e; n && n !== top; n = n.parentElement) { if ("sfFixed" in n.dataset) return "fixed"; if ("sfTied" in n.dataset) return "tied"; } return own; };
  const glows = (e, stop) => [...e.querySelectorAll(".glow")].filter((g) => shown(g, stop));
  // what paints in a subtree: pictures, glows, anything with a background
  // (a particle, a shape drawn in CSS); not an empty container
  const painted = (root, stop) => {
    const out = [];
    const walk = (e) => {
      if (!shown(e, stop) || e.getAnimations().some((x) => x.pending)) return; // not placed yet (its first frame is still to come)
      const cs = getComputedStyle(e), bg = cs.backgroundImage !== "none" || !/^(transparent|rgba\(.*,\s*0\))$/.test(cs.backgroundColor);
      if (/^(img|svg|canvas)$/.test(e.localName) || e.classList.contains("glow") || bg) out.push(e);
      if (!/^(svg|img|canvas)$/.test(e.localName)) for (const c of e.children) walk(c);
    };
    walk(root);
    return out;
  };
  const st = document.getElementById(SHOW_ID);
  if (st && shown(st)) for (const a of st.children) {
    if (a.localName === "style" || !shown(a, st)) continue;
    if (!a.classList.contains("a")) { // a particle or another thing of the show
      const q = box(painted(a, st), st);
      if (q) out.push({ kind: kindOf(a, st, "tied"), name: a.dataset.sfActor || a.className || a.localName, ...q });
      continue;
    }
    const kind = "sfFixed" in a.dataset ? "fixed" : "sfTied" in a.dataset ? "tied" : "actor", name = a.dataset.sfActor || "";
    const q = box([a, ...[...a.querySelectorAll("img:not(.st)")].filter((i) => shown(i, a))]);
    if (q) out.push({ kind, name, ...q });
    const g = box(glows(a, a));
    if (g) out.push({ kind, name: `${name} glow`, ...g });
    if (kind !== "fixed" && !("sfReach" in a.dataset) && turningRig(a)) out.push({ kind, name, noReach: true, l: 0, t: 0, r: 0, b: 0 });
  }
  const dec = document.getElementById(DECOR_ID);
  if (dec && shown(dec)) for (const g of dec.querySelectorAll("[data-sf-decor]")) {
    if (!shown(g, dec)) continue;
    const name = g.dataset.sfDecor || "", weather = "sfWeather" in g.dataset;
    for (const d of g.querySelectorAll(".db")) {
      if (!shown(d, g)) continue;
      const media = [...d.querySelectorAll("img,svg,canvas,.pt")].filter((i) => shown(i, d));
      const q = media.length ? box(media, d) : box([d]);
      if (q) out.push({ kind: weather ? "weather" : "decor", name, ...q });
      const gl = box(glows(d, d));
      if (gl) out.push({ kind: "decor", name: `${name} glow`, ...gl });
    }
    // particles and glows a show put in the decoration's group itself (puff(…, { parent: d.g }))
    for (const e of g.children) {
      if (e.classList.contains("db") || e.classList.contains("dp") || !shown(e, g)) continue; // .dp: a cross-fade's pair of boxes (blendPair)
      const q = box(painted(e, g));
      if (q) out.push({ kind: "decor", name: `${name} ${e.className || e.localName}`, ...q });
    }
  }
  return out;
}
// Does an actor have a turning rig: an animation with rotate() on something
// under its frame (not the actor itself, which moves along its path)?
function turningRig(a) {
  try {
    return a.getAnimations({ subtree: true }).some((x) => x.effect && x.effect.target !== a && x.playState !== "finished" && x.effect.getKeyframes().some((k) => /rotate\(/.test(k.transform || "")));
  } catch (e) {
    return false;
  }
}
// A number in a keyframe as a script writes it: 12, -3.5, .5, or with an
// exponent (-3.67394e-15: a sine's zero worked out in floats; an arc's
// last keyframe), which an unread keyframe would let past the safety net.
const KF_NUMBER = "-?(?:\\d+\\.?\\d*|\\.\\d+)(?:e[-+]?\\d+)?";
const KF_TRANSLATE = new RegExp(`^\\s*translate\\(\\s*(${KF_NUMBER})px\\s*,\\s*(${KF_NUMBER})px\\s*\\)`), KF_TRANSLATE_Y = new RegExp(`^\\s*translateY\\(\\s*(${KF_NUMBER})px\\s*\\)`);
// Safety net: keeps translate(x, y) keyframes at or under lim. A jump's rise
// is flattened, anything else held at lim. A drop-in from above the line
// with no opacity of its own fades in, within DROP_IN px of where it
// lands: faded all the way down from the line, it would cross the cards
// above its row as a ghost. Only a fall is a drop-in: two keyframes, or
// more going down all the way; a longer path keeps its shape, only its
// first keyframe starts faded, DROP_IN px above the next. A fall that ends
// below the viewport (vh) is no drop-in (it would start out of sight).
// Unreadable keyframes (calc(), vw/vh) are left alone.
const DROP_IN = 24;
function keepBelow(kf, lim, h = 0, vh = typeof innerHeight === "number" ? innerHeight : Infinity) {
  if (!Array.isArray(kf) || !kf.length) return kf;
  const P = kf.map((k) => (k && typeof k.transform === "string" ? xyOf(k.transform) : null));
  if (P.some((p) => !p) || P.every((p) => p.y >= lim - 0.5)) return kf;
  const n = kf.length, off = offsetsOf(kf), y0 = P[0].y, y1 = P[n - 1].y;
  const base = off.map((o) => y0 + (y1 - y0) * o);
  let k = 1;
  for (let i = 0; i < n; i++) if (P[i].y < lim && P[i].y < base[i] && base[i] >= lim) k = Math.min(k, (base[i] - lim) / (base[i] - P[i].y));
  const ys = P.map((p, i) => Math.max(lim, p.y < base[i] ? base[i] - (base[i] - p.y) * k : p.y));
  const drop = n > 1 && lim - y0 > h / 2 && y1 < vh && !kf.some((f) => "opacity" in f);
  if (drop) {
    if (P.every((p, i) => !i || p.y > P[i - 1].y)) for (let i = 0; i < n; i++) ys[i] = Math.max(ys[i], ys[n - 1] - DROP_IN); // a fall
    else ys[0] = Math.max(ys[0], ys[1] - DROP_IN); // a path: its first leg
  }
  const out = kf.map((f, i) => ({ ...f, transform: `translate(${P[i].x}px,${Math.round(ys[i])}px)${P[i].rest}` }));
  if (drop) out.forEach((f, i) => { f.opacity = i ? 1 : 0; });
  return out;
}
// A particle's move written as two translations, translate(a, b)
// translate(c, d) (where it starts, then how far it goes: the fountains'
// sparks, a popper's paper), as the one it is, translate(a + c, b + d), so
// the safety net reads it (keepBelow, keepAbove); keyframes without such a
// pair are left as they are. → the keyframes (the same array if none changed)
const TWO_MOVES = new RegExp(`^\\s*translate\\(\\s*(${KF_NUMBER})(?:px)?\\s*,\\s*(${KF_NUMBER})(?:px)?\\s*\\)\\s*translate\\(\\s*(${KF_NUMBER})(?:px)?\\s*,\\s*(${KF_NUMBER})(?:px)?\\s*\\)`);
function foldTranslates(kf) {
  if (!Array.isArray(kf)) return kf;
  let any = false;
  const out = kf.map((k) => {
    const m = k && typeof k.transform === "string" && TWO_MOVES.exec(k.transform);
    if (!m) return k;
    any = true;
    return { ...k, transform: `translate(${+m[1] + +m[3]}px,${+m[2] + +m[4]}px)${k.transform.slice(m[0].length)}` };
  });
  return any ? out : kf;
}
// A move along one axis, translateY(n) or translateX(n) (px or unitless),
// or none, at the start of a keyframe's transform, as the translate(x, y)
// it is, so the safety net reads it (keepBelow, keepAbove): a hop, a tap or
// a leave in a decoration (a child's hop on a lowered box, a group rising
// as it fades out). Every keyframe must read so, or none is changed.
// → the keyframes (the same array if any is not such a move, or none changed)
const AXIS_MOVE = new RegExp(`^\\s*translate([XY])\\(\\s*(${KF_NUMBER})(?:px)?\\s*\\)`);
function axisMoves(kf) {
  if (!Array.isArray(kf) || !kf.length) return kf;
  let any = false;
  const out = kf.map((k) => {
    const t = k && typeof k.transform === "string" ? k.transform : null;
    if (t == null) return null;
    if (xyOf(t)) return k; // already read as it is
    if (/^\s*none\s*$/.test(t)) { any = true; return { ...k, transform: "translate(0px,0px)" }; }
    const m = AXIS_MOVE.exec(t);
    if (!m) return null;
    any = true;
    return { ...k, transform: `translate(${m[1] === "X" ? +m[2] : 0}px,${m[1] === "Y" ? +m[2] : 0}px)${t.slice(m[0].length)}` };
  });
  return any && out.every(Boolean) ? out : kf;
}
// translate(px, px) or a translation matrix (+ translateY) → { x, y, rest }.
function xyOf(tr) {
  let m = KF_TRANSLATE.exec(tr), x, y;
  if (m) { x = +m[1]; y = +m[2]; }
  else {
    m = /^\s*matrix\(\s*1\s*,\s*0\s*,\s*0\s*,\s*1\s*,\s*(-?[\d.e+-]+)\s*,\s*(-?[\d.e+-]+)\s*\)/.exec(tr);
    if (!m) return null;
    x = +m[1]; y = +m[2];
  }
  let rest = tr.slice(m[0].length), t;
  while ((t = KF_TRANSLATE_Y.exec(rest))) { y += +t[1]; rest = rest.slice(t[0].length); }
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
// Safety net, the other side: when the shows play above a lower strip,
// translate(x, y) keyframes are held at or above lim (the frame's top for
// the floor line). Unreadable keyframes are left alone.
function keepAbove(kf, lim) {
  if (!Array.isArray(kf) || !kf.length || !(lim < Infinity)) return kf;
  const P = kf.map((k) => (k && typeof k.transform === "string" ? xyOf(k.transform) : null));
  if (P.some((p) => !p) || P.every((p) => p.y <= lim + 0.5)) return kf;
  return kf.map((f, i) => ({ ...f, transform: `translate(${P[i].x}px,${Math.round(Math.min(lim, P[i].y))}px)${P[i].rest}` }));
}
// How far scale() keyframes grow a thing's box past where its translate puts
// it, px, above and below (a particle scales about its centre, the default
// transform origin; another origin counts as its far edge): for the largest
// vertical scale over 1. The safety net holds the box that far further in.
function scaleGrow(kf, h, origin) {
  let s = 1;
  for (const k of Array.isArray(kf) ? kf : []) {
    let f = 1;
    for (const m of String((k && k.transform) || "").matchAll(/scale(Y?)\(\s*(-?[\d.]+)\s*(?:,\s*(-?[\d.]+)\s*)?\)/g)) f *= Math.abs(+(m[1] ? m[2] : m[3] != null ? m[3] : m[2]));
    if (Number.isFinite(f)) s = Math.max(s, f);
  }
  return ((s - 1) * h) / (origin ? 1 : 2);
}
// How far an actor's pinned things stick out above its frame, px: inline tops
// of its .fl layer and the visible part of its glows (no layout read), the
// reach of a turning rig (rigReach) or dataset.sfReach, whichever is more.
function headroom(el) {
  let top = 0;
  const walk = (n, y) => {
    for (const c of n.children || []) {
      if (c === el.fr) continue;
      const t = parseFloat(c.style && c.style.top), cy = y + (Number.isFinite(t) ? t : 0);
      if (c.classList && c.classList.contains("glow")) top = Math.min(top, glowTop(c, cy));
      else if (c.localName === "img" || c.localName === "svg" || c.localName === "canvas") top = Math.min(top, cy);
      else walk(c, cy);
    }
  };
  if (el.fl) walk(el.fl, 0);
  for (const c of el.children || []) if (c.classList && c.classList.contains("glow")) top = Math.min(top, glowTop(c, parseFloat(c.style.top) || 0));
  return Math.max(-top, rigReach(el), +(el.dataset && el.dataset.sfReach) || 0);
}
// The top of a glow's visible part, pulse included, from its inline box (top at y).
function glowTop(g, y) {
  const size = parseFloat(g.style && g.style.height) || 0;
  return -glowOver(size, y + size / 2);
}
// How far a turning rig reaches above its actor's frame, px: every picture
// under the actor's .sq layer, turned through the angles of each element
// around it that turns (ShowRun records an element's rotate() keyframes as
// .sfTurn; an inline rotate() is one fixed angle), about its
// transform-origin, as inline styles place them (no layout read). 0 when
// nothing turns.
const TURN_STEP = 5; // degrees between sampled angles of a sweep
function rigReach(el) {
  const W = parseFloat(el.style && el.style.width) || 0, H = parseFloat(el.style && el.style.height) || 0;
  if (!el.sq) return 0;
  const len = (v, size) => {
    const t = String(v == null ? "" : v).trim();
    if (!t) return null;
    const n = parseFloat(t);
    return Number.isFinite(n) ? (t.endsWith("%") ? (n / 100) * size : n) : null;
  };
  const angles = (n) => {
    const a = n.sfTurn || (n.style && /rotate\(/.test(n.style.transform || "") ? turnsOf([{ transform: n.style.transform }]) : null);
    if (!a || !a.length) return null;
    const lo = Math.min(...a), hi = Math.max(...a), out = [lo, hi, ...a];
    for (let x = lo + TURN_STEP; x < hi; x += TURN_STEP) out.push(x);
    return n === el.sq ? [...out, ...out.map((x) => -x)] : out; // the body turns either way round (mirrored)
  };
  const sizeOf = (n) => {
    if (n === el.sq || n === el.fl || n === el.fr) return [W, H];
    const w = len(n.getAttribute && n.getAttribute("width"), W) ?? len(n.style && n.style.width, W) ?? 0;
    const h = len(n.getAttribute && n.getAttribute("height"), H) ?? len(n.style && n.style.height, H) ?? 0;
    return [w, h];
  };
  // anything turning at all?
  let any = false;
  const scan = (n) => { if (angles(n)) any = true; for (const c of n.children || []) if (!any) scan(c); };
  scan(el.sq);
  if (!any) return 0;
  // the pictures: images under .sq (not in a glow), the frame window for its strip
  const pics = [];
  const collect = (n) => {
    for (const c of n.children || []) {
      if (c.classList && c.classList.contains("glow")) continue;
      if (c === el.fr || c.localName === "img" || c.localName === "svg" || c.localName === "canvas") pics.push(c);
      else collect(c);
    }
  };
  collect(el.sq);
  let top = 0;
  for (const pic of pics) {
    const [pw, ph] = sizeOf(pic);
    let pts = [[0, 0], [pw, 0], [0, ph], [pw, ph]];
    for (let n = pic; n && n !== el; n = n.parentElement || n.parentNode) {
      const [w, h] = sizeOf(n), ox = len(n.style && n.style.left, 0) || 0, oy = len(n.style && n.style.top, 0) || 0;
      const a = angles(n);
      if (a) {
        const o = String((n.style && n.style.transformOrigin) || (n === el.sq || n === el.fl || n === el.fr ? "50% 100%" : "50% 50%")).trim().split(/\s+/);
        const cx = len(o[0], w) ?? w / 2, cy = len(o[1] == null ? "50%" : o[1], h) ?? h / 2, next = [];
        for (const deg of a) {
          const r = (deg * Math.PI) / 180, c = Math.cos(r), s = Math.sin(r);
          for (const [x, y] of pts) next.push([ox + cx + (x - cx) * c - (y - cy) * s, oy + cy + (x - cx) * s + (y - cy) * c]);
        }
        pts = next;
      } else if (n === el.fl && /scaleX\(\s*-1\s*\)/.test((n.style && n.style.transform) || "")) pts = pts.map(([x, y]) => [ox + w - x, oy + y]);
      else if (ox || oy) pts = pts.map(([x, y]) => [ox + x, oy + y]);
      if (pts.length > 4000) { // keep it cheap: the extremes in y matter, keep a spread of points
        pts.sort((p, q) => p[1] - q[1]);
        pts = pts.filter((p, i) => i % Math.ceil(pts.length / 2000) === 0 || i < 8);
      }
    }
    for (const [, y] of pts) top = Math.min(top, y);
  }
  return Math.max(0, Math.ceil(-top));
}
// The rotate() angles of keyframes, degrees (turn, rad, grad read too).
function turnsOf(kf) {
  const out = [];
  for (const k of kf || []) {
    const re = /rotate\(\s*(-?[\d.]+)(deg|turn|rad|grad)?\s*\)/g;
    let m, sum = 0, seen = false;
    while ((m = re.exec((k && k.transform) || ""))) { seen = true; sum += +m[1] * ({ turn: 360, rad: 180 / Math.PI, grad: 0.9 }[m[2]] || 1); }
    if (seen) out.push(sum);
    else if (k && typeof k.transform === "string") out.push(0);
  }
  return out;
}
// A platform (characters, decorations) needs PLATFORM_ROOM px under the line:
// a ~32–40 px character plus a hat or a hop, so the first row is not one; and,
// when the shows play above a lower strip, a top at or above the floor line.
// Fewer than two (one row of cards right under the strip): the cards wholly
// under the line stand in, if there are two (.standIn): a season's
// decorations go on them, lowered into the card where they would reach
// above the line (DECOR, DECOR.forDecor), while characters never get them
// (DECOR.forPass has none: cardPass strolls along the bottom edge, route()
// leaves them out too, gifts fall off the screen). Else none.
const PLATFORM_ROOM = 64;
function platforms(cards) {
  const clear = cards.clear, floor = clear && clear.floor != null ? clear.floor : Infinity;
  const ok = cards.filter((c) => c.top <= floor), p = ok.filter((c) => c.room >= PLATFORM_ROOM), low = ok.filter((c) => c.room >= 0);
  const standIn = p.length < 2 && low.length >= 2;
  return Object.assign(p.length >= 2 ? p : standIn ? low : [], { clear, root: cards.root, standIn });
}

// Card rectangles, measured once: {l, r (clamped), top, left, width, height,
// room (px under the line), el}, .root (the view), .clear (the zone). Walks
// the view's tree through shadow roots with a node cap (PERCH_NODES); never
// the strip. The cards are the ones in view, in page order; more than
// PERCH_MAX in view (a huge screen of small tiles) are thinned by place, an
// even spread over the rows and columns, never the first ones in page order
// (#57: at 6K about 1,000 cards are in view).
const PERCH_TOP = 96; // card tops above this sit under the app header (56 px) + Santa
const PERCH_NODES = 30000, PERCH_MAX = 1500;
// Every Skyfolk card of either build (a second weather strip is never a card).
const SKY_TAGS = new Set(Object.values(CHANNELS).flatMap((c) => [c.tag, c.alias]).filter(Boolean));
// The hui-view an element sits in, else the nearest *-view, else the body.
function viewRoot(owner) {
  let root = null;
  for (let n = owner, i = 0; n && i < 400; i++, n = n.parentNode || n.host) {
    const name = n.localName || "";
    if (name === "hui-view") { root = n; break; }
    if (!root && name.endsWith("-view")) root = n;
  }
  return root || document.body;
}
// A section heading (Home Assistant's heading card) draws its ha-card with no
// background, border or shadow: it is text on the sky, never a card, whatever
// its height (a theme may enlarge its title past the 28 px line, #117). Its
// text and icons still count as what is drawn above the card under it. Only
// the heading card is left out by name: a card a theme or a stack makes
// transparent is still a card.
function headingCard(n) {
  const root = n.getRootNode ? n.getRootNode() : null;
  return !!(root && root.host && root.host.localName === "hui-heading-card");
}
function perches(owner, ink = false) {
  try {
    const root = viewRoot(owner);
    const clear = keepClear(owner);
    const found = [], stack = [root], marks = ink ? [] : null, inCard = ink ? [false] : null, skip = ink ? new Set([LAYER_ID, SHOW_ID, DECOR_ID]) : null;
    for (let seen = 0; stack.length && seen < PERCH_NODES; seen++) {
      const n = stack.pop(), within = inCard ? inCard.pop() : false;
      if (n === owner || SKY_TAGS.has(n.localName)) continue; // a strip: never a platform or a path
      if (marks && n.nodeType === 11) inkText(n, marks); // text right in a shadow root
      const card = n.localName === "ha-card" || (n.hasAttribute && n.hasAttribute("data-sf-perch"));
      if (card && !headingCard(n)) found.push(n);
      if (marks && n.nodeType === 1 && (skip.has(n.id) || inkMark(n, within || card, marks))) continue; // ours, or drawn as a whole
      if (n.shadowRoot) { stack.push(n.shadowRoot); if (inCard) inCard.push(within || card); }
      for (let c = n.lastElementChild; c; c = c.previousElementSibling) { stack.push(c); if (inCard) inCard.push(within || card); }
    }
    const vw = innerWidth, vh = innerHeight, keys = new Set();
    // every card found that reaches below the line (for what stands above a
    // card: c.free, the card edges in c.ink), then the ones in view and
    // large enough to stand on
    const every = found.map((el) => ({ el, b: el.getBoundingClientRect() })).filter(({ b }) => {
      const k = [b.left, b.top, b.width, b.height].map(Math.round).join();
      if (keys.has(k)) return false;
      keys.add(k);
      return true;
    });
    let r = innermost(every.filter(({ b }) => b.width >= 80 && b.height >= 28 && b.top >= PERCH_TOP && b.top <= vh - 24 && b.left < vw - 60 && b.right > 60));
    const all = innermost(every.filter(({ b }) => b.width > 0 && b.height > 0 && b.bottom > clear.y));
    if (r.length > PERCH_MAX) r = byPlace(r, PERCH_MAX);
    const out = r.map(({ el, b }) => ({ l: Math.max(4, b.left), r: Math.min(vw - 4, b.right), top: b.top, left: b.left, width: b.width, height: b.height, room: Math.floor(b.top - clear.y), el }));
    freeAbove(out, all);
    if (marks) inkAbove(out, all, inkSeen(marks, vw, vh));
    out.root = root;
    out.clear = clear;
    return out;
  } catch (e) {
    return [];
  }
}
// Cards whose c.ink (what is drawn above them) is measured when first read:
// a second walk, done only when a decoration's slide or a card choice needs
// it (perches(owner, true)); never for a pass that does not ask, and never
// while the decorations are faded out for a scroll (unknown then: null).
function lazyInk(cards, owner) {
  let done = false;
  const measure = () => {
    if (done) return;
    done = true;
    const m = perches(owner, true), by = new Map(m.map((c) => [c.el, c]));
    for (const c of cards) Object.defineProperty(c, "ink", { value: by.has(c.el) ? by.get(c.el).ink : null, writable: true, configurable: true, enumerable: false });
  };
  for (const c of cards) Object.defineProperty(c, "ink", { get() { if (DECOR.on && DECOR.state !== "shown") return null; measure(); return this.ink; }, set(v) { Object.defineProperty(this, "ink", { value: v, writable: true, configurable: true }); }, configurable: true, enumerable: false });
  return cards;
}

// ---------------------------------------------------------------- what is drawn above a card (#81)
// A decoration standing on a card reaches up over the card above where the
// gap is smaller than it is tall. perches(owner, true) also notes, in the
// same walk that finds the cards, what is drawn in the view: text, icons and
// controls (INK_HEAVY) and, inside the cards, pictures, camera views and
// graphs (INK_LIGHT); section headings count as text, open sky and the blank
// part of a card as nothing. It only reads the page, and the decorations
// measure with it only when they are drawn and something needs it, never on
// a scroll frame. At most PERCH_NODES nodes are walked; past INK_MAX marks in
// view what is drawn is unknown (c.ink null). Each card gets c.ink, what is
// drawn in the band INK_BAND px above its top (and INK_SIDE px past its
// sides), with the top edges of the cards standing in that band (something
// rising past a card's top covers all of that card and the path along its
// top; every card found counts, in view and large enough or not), and
// c.free, the px up to the card right above it (else to the line: c.room).
// spotCost() and quietX() read them.
const INK_HEAVY = 1, INK_LIGHT = 0.3, INK_BAND = 128, INK_SIDE = 48, INK_MAX = 6000, INK_ICON = 48;
const INK_PIC = new Set(["img", "canvas", "video", "picture", "iframe", "hui-image", "ha-camera-stream", "ha-hls-player", "ha-web-rtc-player"]);
const INK_ICONS = new Set(["ha-icon", "ha-svg-icon", "ha-state-icon", "ha-domain-icon", "ha-entity-icon", "ha-icon-button"]);
const INK_CONTROL = /^(input|button|select|textarea|ha-switch|ha-slider|ha-button|ha-checkbox|ha-select|ha-textfield|mwc-.+|md-.+|ha-control-.+)$/;
// Layers that fill their parent and draw nothing at rest (a ripple, a focus
// ring, a shadow): never a mark, never walked into.
const INK_FILL = /-(ripple|focus-ring|elevation)$/;
const INK_SKIP = new Set(["style", "script", "template", "slot"]);
// Notes what element n draws as a whole (→ true: not walked into), or its own
// text; a painted leaf inside a card (a knob, a badge, a picture by CSS) is
// looked at when read. An element that is a control only by its role
// (role="button": a tile's whole background, a button card's ha-card) is
// walked into, and counts itself only if it is icon-sized.
function inkMark(n, inCard, marks) {
  const name = n.localName;
  if (INK_SKIP.has(name) || INK_FILL.test(name)) return true;
  if (INK_PIC.has(name)) { if (inCard) marks.push({ e: n, k: INK_LIGHT }); return true; } // a page's background is no ink
  if (name === "svg") { marks.push({ e: n, svg: true, out: !inCard }); return true; }
  if (INK_ICONS.has(name) || INK_CONTROL.test(name)) { marks.push({ e: n, k: INK_HEAVY }); return true; }
  const role = n.getAttribute ? n.getAttribute("role") : null;
  if (role && /^(button|slider|switch|checkbox)$/.test(role)) marks.push({ e: n, k: INK_HEAVY, small: true });
  const text = inkText(n, marks);
  if (inCard && !text && !n.firstElementChild && !n.shadowRoot && name !== "ha-card") marks.push({ e: n, paint: true });
  return false;
}
// Marks n's own non-empty text nodes (an element's, or a shadow root's) → any.
function inkText(n, marks) {
  let text = false;
  for (let t = n.firstChild; t; t = t.nextSibling) if (t.nodeType === 3 && /\S/.test(t.data)) { marks.push({ t, k: INK_HEAVY }); text = true; }
  return text;
}
// The marks' rects in view → [{ l, t, r, b, k }], or null past INK_MAX of them.
function inkSeen(marks, vw, vh) {
  const out = [], range = document.createRange ? document.createRange() : null;
  let seen = 0;
  for (const m of marks) {
    let q;
    if (m.t) { if (!range) continue; range.selectNodeContents(m.t); q = range.getBoundingClientRect(); } else q = m.e.getBoundingClientRect();
    if (!(q.width > 1 && q.height > 1 && q.bottom > 0 && q.top < vh && q.right > 0 && q.left < vw)) continue;
    if (++seen > INK_MAX) return null;
    let k = m.k;
    const icon = q.width <= INK_ICON && q.height <= INK_ICON;
    if (m.small && !icon) continue; // a control by its role alone, larger than an icon: what is in it counts
    if (m.svg) { if (!icon && m.out) continue; k = icon ? INK_HEAVY : INK_LIGHT; } // an icon, else a graph (in a card)
    else if (m.paint) {
      const cs = getComputedStyle(m.e);
      if (cs.backgroundImage && cs.backgroundImage !== "none") k = q.height <= INK_ICON ? INK_HEAVY : INK_LIGHT;
      else if (cs.backgroundColor && !/^(transparent|rgba\(.*,\s*0\))$/.test(cs.backgroundColor)) k = q.height <= INK_ICON ? INK_HEAVY : 0; // a control's part (a knob, a bar), else a panel
      else k = 0;
      if (!k) continue;
    }
    out.push({ l: q.left, t: q.top, r: q.right, b: q.bottom, k });
  }
  return out;
}
// Items in rows of 64 px by their span top(q)..bottom(q): Map(row → items).
function inkRows(items, top, bottom) {
  const m = new Map();
  for (const q of items) for (let k = Math.floor(top(q) / 64), e = Math.floor(bottom(q) / 64); k <= e; k++) { let a = m.get(k); if (!a) m.set(k, (a = [])); a.push(q); }
  return m;
}
// c.free: px from each card's top up to the bottom of the card right above
// it (overlapping it by 8 px or more), at most c.room (the line).
function freeAbove(cards, all) {
  const rows = inkRows(all, (x) => x.b.bottom, (x) => x.b.bottom);
  for (const c of cards) {
    let free = c.room;
    for (let k = Math.floor((c.top + 2) / 64); k >= Math.floor((c.top - Math.max(0, free)) / 64) - 1; k--) {
      for (const { el, b } of rows.get(k) || []) if (el !== c.el && b.bottom <= c.top + 2 && Math.min(b.right, c.left + c.width) - Math.max(b.left, c.left) >= 8) free = Math.min(free, Math.floor(c.top - b.bottom));
      if (free <= c.top - k * 64) break;
    }
    c.free = free;
  }
}
// c.ink: what is drawn in each card's band, clipped to it, with the tops of
// the cards standing in it; null when unknown (rects null).
function inkAbove(cards, all, rects) {
  if (!rects) { for (const c of cards) c.ink = null; return; }
  const edges = all.map(({ el, b }) => ({ l: b.left, t: b.top - 3, r: b.right, b: b.top + 3, k: INK_HEAVY, el, box: b }));
  const rows = inkRows([...rects, ...edges], (q) => q.t, (q) => q.b);
  for (const c of cards) {
    const y0 = c.top - INK_BAND, y1 = c.top, x0 = c.left - INK_SIDE, x1 = c.left + c.width + INK_SIDE, seen = new Set(), ink = [];
    for (let k = Math.floor(y0 / 64); k <= Math.floor(y1 / 64); k++) for (const q of rows.get(k) || []) {
      if (seen.has(q) || q.el === c.el || (q.box && q.box.left >= c.left - 1 && q.box.right <= c.left + c.width + 1 && q.box.top >= c.top - 1)) continue; // its own edge, or a card in it
      seen.add(q);
      if (q.b > y0 && q.t < y1 && q.r > x0 && q.l < x1) ink.push({ l: Math.max(q.l, x0), t: Math.max(q.t, y0), r: Math.min(q.r, x1), b: Math.min(q.b, y1), k: q.k });
    }
    c.ink = ink;
  }
}
// What a thing on card c covers, weighted px²: the box x..x+w from up px
// above the card's top down to it. With what is drawn unknown (c.ink null or
// not measured), only the card right above counts: the part of up past
// c.free, the whole width. extra: more rects to weigh the same way (what
// other decorations hold on the card, DECOR.held).
function inkCost(c, x, w, up, extra) {
  if (!(up > 0)) return 0;
  const y = c.top - up, over = (list) => {
    let s = 0;
    for (const q of list) {
      const ox = Math.min(x + w, q.r) - Math.max(x, q.l), oy = Math.min(c.top, q.b) - Math.max(y, q.t);
      if (ox > 0 && oy > 0) s += ox * oy * q.k;
    }
    return s;
  };
  const ink = c.ink, more = extra && extra.length ? over(extra) : 0;
  if (!Array.isArray(ink)) { const f = c.free != null ? c.free : c.room != null ? c.room : Infinity; return (up > f ? (up - f) * w : 0) + more; }
  return over(ink) + more;
}
// The place for a thing w wide reaching up px above card c, from x0 (the
// place asked for) between lo and hi: x0 when it covers nothing; else the
// nearest place that covers least (#81). The cost is piecewise linear in x,
// so its least is at x0, lo, hi or where an edge of the box meets an edge of
// something drawn (or held: extra). → { x, cost }.
function quietX(c, x0, w, up, lo = x0, hi = x0, extra) {
  return quietGroup(c, x0, [{ dx: 0, w, up }], lo, hi, extra);
}
// The same for things that move together along card c (a decoration and
// the ones that follow it): parts [{ dx, w, up }], each dx px right of the
// place x; the cost is what they cover together. → { x, cost }.
function quietGroup(c, x0, parts, lo = x0, hi = x0, extra) {
  const at = (x) => parts.reduce((s, p) => s + inkCost(c, x + p.dx, p.w, p.up, extra), 0), c0 = at(x0);
  if (!c0 || !(hi >= lo)) return { x: x0, cost: c0 };
  const xs = [lo, hi], ink = c.ink;
  for (const list of [Array.isArray(ink) ? ink : [], extra || []]) for (const q of list) for (const { dx, w } of parts) xs.push(q.l - w - dx, q.r - dx, q.l - dx, q.r - w - dx);
  let best = { x: x0, cost: c0 };
  for (const v of xs) {
    const x = Math.min(hi, Math.max(lo, v)), k = at(x);
    if (k < best.cost - 0.5 || (Math.abs(k - best.cost) <= 0.5 && Math.abs(x - x0) < Math.abs(best.x - x0))) best = { x, cost: k };
  }
  return best;
}
// The least a thing w wide reaching up px above card c covers anywhere along
// it (its box inset px in from the card's sides, what turns in it reaching
// l px further left and r px further right, as the slide has it; 0: a blank
// spot wide enough).
const spotCost = (c, w, up, inset = 4, l = 0, r = 0) => {
  const lo = c.left + inset, hi = c.left + c.width - inset - w;
  return quietX(c, lo - l, w + l + r, up, lo - l, hi - l).cost;
};
// The innermost cards of [{ el, b }]: a stack or grid that contains another
// card is dropped. Sorted by left edge, each card is held only against the
// cards starting inside its own width (a column), not every card on the page.
function innermost(r) {
  const byL = r.slice().sort((p, q) => p.b.left - q.b.left), L = byL.map((x) => x.b.left);
  return r.filter(({ b: a }) => {
    let lo = 0, hi = L.length;
    while (lo < hi) { const m = (lo + hi) >> 1; if (L[m] < a.left - 1) lo = m + 1; else hi = m; }
    for (let i = lo; i < byL.length && L[i] <= a.right + 1; i++) {
      const b = byL[i].b;
      if (b !== a && b.right <= a.right + 1 && b.top >= a.top - 1 && b.bottom <= a.bottom + 1) return false;
    }
    return true;
  });
}
// max of [{ el, b }] chosen by place: in rows (tops within 8 px: the same
// Math.round(top / 8), top down; left to right in a row), every row keeps
// the same share of its cards, at an even stride along it, from a start
// that shifts by the golden ratio from row to row (a Bresenham line with a
// moving phase): no column is dropped in every row, whatever the number of
// columns, and each column keeps about its share of the rows; then back in
// page order.
function byPlace(r, max) {
  const PHI = 0.6180339887498949, by = new Map();
  for (const [i, x] of r.entries()) { const k = Math.round(x.b.top / 8); let a = by.get(k); if (!a) by.set(k, (a = [])); a.push(i); }
  const rows = [...by.keys()].sort((p, q) => p - q).map((k) => by.get(k).sort((p, q) => r[p].b.left - r[q].b.left || p - q));
  const o = (j) => ((j + 1) * PHI) % 1, kept = (n, f, j) => Math.floor(n * f + o(j)) - Math.floor(o(j));
  let lo = 0, f = 1; // the least share that keeps max (or a few more)
  for (let k = 0; k < 40; k++) { const m = (lo + f) / 2; if (rows.reduce((s, row, j) => s + kept(row.length, m, j), 0) >= max) f = m; else lo = m; }
  const keep = rows.map((row, j) => row.filter((i, x) => Math.floor((x + 1) * f + o(j)) > Math.floor(x * f + o(j))));
  let extra = keep.reduce((s, k) => s + k.length, 0) - max;
  for (let j = keep.length - 1; extra > 0; j = (j || keep.length) - 1) if (keep[j].length) { keep[j].pop(); extra--; }
  const set = new Set(keep.flat());
  return r.filter((x, i) => set.has(i));
}
const cardsKey = (cards) => cards.map((c) => [c.left, c.top, c.width].map(Math.round).join()).join(";");

// 3–4 legs {x0 → x1 at y}: a top card, then the nearest card with room ahead;
// turning round costs extra. start(card): optional preferred first cards.
// Cards measured with less than PLATFORM_ROOM under the line (stand-ins for
// decorations) are left out.
function route(cards, pad, vw, vh, side = 1, rnd = Math.random, start = null) {
  cards = cards.filter((c) => !(c.room < PLATFORM_ROOM));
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

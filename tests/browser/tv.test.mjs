// The television profile (docs/DECISIONS.md, "Tests"): the dashboard as a
// television running Android shows it in its system web view, emulated in
// Chrome. A small CSS page at a high pixel ratio, a slow CPU, no pointer,
// keys only (Tab, Enter, Escape and Space; a remote's arrows cannot walk
// the editor here, see below):
//   - tv 1080p: 960 × 540 at ratio 2 (a 1080p panel); tv 4K: 960 × 540 at 4
//     (a 4K panel); tv kiosk: 1920 × 1080 at 1 (a kiosk app in desktop
//     mode; screens.test.mjs already runs that size at full speed, so only
//     the input and throttle checks run there);
//   - every page CPU-throttled TV_THROTTLE times (SF_TV_THROTTLE, default 6;
//     with SF_CPU_THROTTLE too, the larger rate applies);
//   - its own browser with spatial navigation on (arrows move the focus, as
//     a remote's D-pad does), and no mouse event at all: this file never
//     clicks, hovers or moves the mouse; keys only. An element's focus() is
//     called only to set where a walk of keys starts, and each place says so.
// What it checks:
//   1. the page at 960 × 540: the card, the sky over the viewport, caps on
//      every card, no sideways scroll, sprites at whole CSS pixels per art
//      pixel at ratio 2 and 4;
//   2. shows on a short page: Christmas's day and the snowman, and a show of
//      each helper family (tree, sleigh, midnight, fireworks, route, doors,
//      eggs) played to the end: card-tied things inside the viewport's
//      height (they come and go at the sides), the show's decorations inside
//      the viewport, nothing in the keep-clear zone (Christmas's day: Santa's
//      feet on real cards; the snowman on a card); and one row of cards in
//      view (Santa along the bottom edge; at night, Christmas's day against
//      the keep-clear line, sampled every frame; the same for Anul Nou, New
//      Year and Weihnachten: every show on one row is keep-clear-shows.test.mjs);
//   3. no pointer needed: the "what's on today" card opens with Enter and
//      its dialog closes with Escape; nothing Skyfolk draws takes the focus
//      or a pointer event; no stylesheet of Skyfolk changes more than colour
//      under :hover or in an @media (hover: hover) block;
//   4. the editor by remote (see "The editor by remote" below for what
//      spatial navigation can and cannot reach here);
//   5. reduced motion: nothing plays at any TV size, past the moment the
//      first automatic show would start;
//   6. a hidden page (the screensaver's stand-in): the show and the
//      decorations stop at once;
//   7–9. cost measures (# lines) at their peak over every frame, per show
//      and per weather (the sky and the weather's decorations), each held
//      to its ceiling (CEILINGS): the animated area in device pixels, the
//      running animations and the elements of each overlay; at ratio 4 the
//      area is also reported against its target (TARGETS); every running
//      animation changes only transform and opacity; the JS heap is
//      reported only;
//   10. timing, reported: the frame cadence under throttling (median and
//      95th percentile, a warning over WARN) and the time from navigation
//      to the first sky frame; only a stalled page (a median frame over
//      STALL) fails.
// Not here: the Android system web view itself, its GPU, its key path and
// its screensaver (docs/BACKLOG.md, the Android TV emulator and a real
// television).
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { harness, openMock, snap, CPU_THROTTLE } from "./lib/browser.mjs";
import { XMAS, until, placeToday, prepareShow } from "./lib/helpers.mjs";
import { openEditorPage, editorReady } from "./lib/editor.mjs";
import { columnsOf, dashboard, basics, christmas, watchShow, decorPlaced, assertScales, assertChristmas, reducedStill, spriteScales } from "./lib/screens.mjs";
import { seasonFiles, helperNames, familiesUsed } from "../../dev/build.mjs";
import fs from "node:fs";

const TV_THROTTLE = Math.max(1, +(process.env.SF_TV_THROTTLE || 6) || 6);
// the rate the pages really run at (openMock and openEditorPage take the larger)
const RATE = Math.max(TV_THROTTLE, CPU_THROTTLE);
const PROFILES = [
  { name: "tv 1080p", width: 960, height: 540, scale: 2 },
  { name: "tv 4K", width: 960, height: 540, scale: 4 },
  { name: "tv kiosk", width: 1920, height: 1080, scale: 1, kiosk: true },
];
const TV = PROFILES.filter((s) => !s.kiosk), INPUT = PROFILES.filter((s) => s.name !== "tv 4K"); // the same CSS page at 2 and 4: input once
// The page runs throttled throughout: a stalled page fails, the rest of the
// timing is reported; a few frames of the walk and of the sleigh are enough.
const STALL = 1000, FRAMES = { walk: 5, sleigh: 3 };
// Ceilings for the cost measures, per profile and by key (docs/DECISIONS.md,
// "Television ceilings"): area (animated device pixels), running (running
// animations), and the elements of each overlay (layer: the sky, decor: the
// decorations, show: the show). Checked for every show and weather, in
// costCheck() alone. The area is summed per animated element (its box and
// its descendants', clipped by the viewport and by ancestors that clip), so
// overlapping layers each count and it can pass the viewport's own area.
// Each number is a peak over the frames sampled and varies by a few percent
// from run to run.
//   - area at ratio 2: 16 M, a budget (30 frames a second on the commonest
//     Google TV GPU, with room for the page under the animated layers);
//   - area at ratio 4: 52 M, no regression only: the GPU pays for absolute
//     pixels, so the budget there is the same 16 M (TARGETS, reported as
//     "over target", not failed), which only a lighter sky at high ratios
//     can reach (docs/BACKLOG.md);
//   - running animations and each overlay's elements: the first runs' peak
//     plus 25 %, rounded up to the next ten (two runs on 7 December 2026:
//     running 42, Crăciun in snow, which varied from 32 to 42 between the
//     runs; sky 5; decorations 145, Christmas's day in snow; show 57, Reis);
//     running never above 150. Decorations raised on 20 December 2026 by
//     the same rule from the GitHub runs' peak (Crăciun on the 1080p page:
//     191 and 199): 250.
// Raise one only with a decision in DECISIONS.md, never to make a run pass.
const COUNTS = { running: 60, layer: 10, decor: 250, show: 80 };
const CEILINGS = {
  "tv 1080p": { area: 16e6, ...COUNTS },
  "tv 4K": { area: 52e6, ...COUNTS },
};
const TARGETS = { "tv 4K": { area: 16e6 } };
// What a running animation may change: transform and opacity (the
// individual transform properties too) run on the compositor alone; any
// other property is drawn on the main thread, the slow part of a TV (the
// page's __COMPOSITED, in tvInit). Named exceptions ("<element>: <property>",
// as the failure prints them) would go here; none today. Every finding is
// gathered over the cost tests (OFF_MAIN: where → what) and checked once,
// after them, so a finding does not hide the other checks of a show.
const OFF_MAIN_OK = [], OFF_MAIN = new Map();
let costsChecked = 0;
// The frame cadence under throttling: a warning (# line) over these, the
// lines where Google calls a session slow at 30 and 20 frames a second;
// a throttled desktop is several times kinder than a TV, so it never
// fails here (only a stall does). A real TV's target is 33 ms at the 95th
// percentile, and no frame over 700 ms.
const WARN = { median: 33, p95: 50 };
// Pointer: Chrome's DevTools protocol (Emulation.setEmulatedMedia with the
// features hover: none and pointer: none) was tried: matchMedia("(hover:
// none)") stays false in Chrome 158, so the media features are not
// emulated. What stands in: no mouse event is ever sent here, and the scan
// of Skyfolk's stylesheets (check 3) fails a :hover rule that changes more
// than colour.
const h = harness({ args: ["--enable-spatial-navigation", "--enable-precise-memory-info"] });

// Before the page's scripts: the time of the first frame with the sky
// painted (performance.now(), from navigation), and the cost measure.
const tvInit = () => {
  window.__COMPOSITED = /^(transform|translate|rotate|scale|opacity)$/; // COMPOSITED, in the page
  const first = () => {
    const L = document.getElementById("skyfolk-layer");
    if (L && L.querySelector(".l")) requestAnimationFrame(() => { window.__skyFrame = performance.now(); });
    else requestAnimationFrame(first);
  };
  requestAnimationFrame(first);
  // Now: the running animations (the document's and every shadow root's),
  // the elements they animate, the area they cover in CSS px and in device
  // px (times the ratio squared: what the GPU fills), the elements of the
  // three overlays, the JS heap (precise with --enable-precise-memory-info).
  // An animated element's area: the union of its own box and its
  // descendants' boxes (what moves with it), clipped by every ancestor with
  // overflow hidden or clip (by its own box if it clips too) and by the
  // viewport. Each element counts once, but the areas are summed per
  // element: an element over another, or one animated inside another,
  // counts twice (each layer is painted).
  const clipped = (el) => {
    const r = __rect(el), cs = getComputedStyle(el), clips = (c) => /hidden|clip/.test(c.overflowX + c.overflowY);
    let l = r.left, t = r.top, rt = r.right, b = r.bottom;
    if (!clips(cs)) for (const d of el.querySelectorAll("*")) {
      const q = __rect(d);
      if (!q.width || !q.height) continue;
      l = Math.min(l, q.left); t = Math.min(t, q.top); rt = Math.max(rt, q.right); b = Math.max(b, q.bottom);
    }
    for (let n = el.parentNode || el.host; n && n.nodeType !== 9; n = n.parentNode || n.host) {
      if (n.nodeType !== 1 || !clips(getComputedStyle(n))) continue;
      const q = __rect(n);
      l = Math.max(l, q.left); t = Math.max(t, q.top); rt = Math.min(rt, q.right); b = Math.min(b, q.bottom);
    }
    return Math.max(0, Math.min(rt, innerWidth) - Math.max(l, 0)) * Math.max(0, Math.min(b, innerHeight) - Math.max(t, 0));
  };
  window.__cost = () => {
    const anims = new Set(document.getAnimations()), st = [document.documentElement];
    while (st.length) {
      const n = st.pop();
      if (n.shadowRoot) for (const c of n.shadowRoot.children) { for (const a of c.getAnimations({ subtree: true })) anims.add(a); st.push(c); }
      st.push(...n.children);
    }
    const els = new Set();
    let running = 0, css = 0;
    const props = new Set();
    for (const a of anims) {
      if (a.playState !== "running") continue;
      running++;
      if (a.effect && a.effect.target) els.add(a.effect.target);
      // the properties its keyframes change, other than transform and opacity
      const e = a.effect, t = e && e.target;
      for (const k of (e && e.getKeyframes ? e.getKeyframes() : [])) for (const p of Object.keys(k)) {
        if (/^(offset|computedOffset|easing|composite)$/.test(p) || __COMPOSITED.test(p)) continue;
        const who = t ? `${t.localName}${t.id ? "#" + t.id : ""}${t.classList.length ? "." + [...t.classList].join(".") : ""}${a.animationName ? " @" + a.animationName : ""}` : "?";
        props.add(`${who}: ${p.replace(/[A-Z]/g, (m) => "-" + m.toLowerCase())}`);
      }
    }
    for (const el of els) css += clipped(el);
    const count = (id) => { const e = document.getElementById(id); return e ? e.querySelectorAll("*").length : 0; };
    const elements = { layer: count("skyfolk-layer"), decor: count("skyfolk-decor"), show: count("skyfolk-show") };
    return { area: Math.round(css * devicePixelRatio ** 2), css: Math.round(css), running, animated: els.size, elements: elements.layer + elements.decor + elements.show, parts: elements, ...elements, offMain: [...props].sort(), heap: performance.memory ? performance.memory.usedJSHeapSize : 0 };
  };
  // the peak of each measure over the samples taken
  // (each overlay's elements at its own peak; the parts at the total's;
  // every off-compositor property seen)
  window.__peak = (a, b) => (!a ? b : Object.fromEntries(Object.keys(b).map((k) => [k, k === "parts" ? (b.elements > a.elements ? b.parts : a.parts) : k === "offMain" ? [...new Set([...a[k], ...b[k]])].sort() : Math.max(a[k], b[k])])));
  // the cost sampled on every animation frame from now; the function
  // returned stops it → { peak, frames (samples taken) }
  window.__costWatch = () => {
    let peak = null, frames = 0, on = true;
    const f = () => { if (!on) return; peak = __peak(peak, __cost()); frames++; requestAnimationFrame(f); };
    f();
    return () => { on = false; return { peak, frames }; };
  };
};
// A TV page at profile s. o.shows: the show files loaded before the page is
// ready (the mock's shows=), only those the test plays: loading every show on
// a page this slow took longer with each show added, until it passed the
// page's load deadline. Any other show due is loaded by the card itself.
const open = (s, { shows = ["craciun-ro"], query = dashboard(s), ...o } = {}) => ({ mode: "window", viewport: { width: s.width, height: s.height }, scale: s.scale, query: { shows: shows.join(","), ...query }, throttle: TV_THROTTLE, init: tvInit, ...o });
const mb = (n) => (n / 1048576).toFixed(1);
const costLine = (c) => `${(c.area / 1e6).toFixed(2)} M device px animated (${(c.css / 1e3).toFixed(0)} k CSS px over ${c.animated} elements), ${c.running} running animations, ${c.elements} overlay elements (peaks: sky ${c.layer}, decorations ${c.decor}, show ${c.show}), heap ${mb(c.heap)} MB`;
const fmt = (k, n) => (k === "area" ? `${(n / 1e6).toFixed(2)} M device px` : `${n}`);
// The ceilings (CEILINGS), the targets (TARGETS, reported) and the
// compositor-only rule at profile s: one place for every cost check.
const costCheck = (c, what, s) => {
  for (const [k, max] of Object.entries(TARGETS[s.name] || {})) if (c[k] > max) console.log(`# over target: ${what}: ${k} ${fmt(k, c[k])}, over the target of ${fmt(k, max)} by ${fmt(k, c[k] - max)} (${Math.round((100 * c[k]) / max - 100)} %)`);
  for (const [k, max] of Object.entries(CEILINGS[s.name])) assert.ok(c[k] <= max, `${what}: ${k} ${fmt(k, c[k])} over its ceiling ${fmt(k, max)}`);
  costsChecked++;
  const off = c.offMain.filter((x) => !OFF_MAIN_OK.some((ok) => x.startsWith(ok)));
  if (off.length) OFF_MAIN.set(what, off);
};

// A show of each helper family (src/helpers/), named here and checked to
// use that family (so a show moving off a family is noticed). Christmas's
// day (on the tree and sleigh families too) and the snowman are measured
// on their own.
const FAMILY_SHOWS = [["tree", "christmas-us"], ["sleigh", "noel-fr"], ["midnight", "oud-en-nieuw-nl"], ["fireworks", "new-year-us"], ["route", "koningsdag-nl"], ["doors", "reis-pt"], ["eggs", "easter-us"]];
const SHOW_IDS = ["craciun-ro", "snowman", ...FAMILY_SHOWS.map((x) => x[1])];
// The weathers whose sky and weather decorations (caps, puddles), with no
// show, are measured (storm and snow are the heaviest).
const SKIES = {
  clear: { condition: "sunny", temperature: 18, phase: "afternoon" },
  rain: { condition: "pouring", temperature: 12, phase: "afternoon" },
  storm: { condition: "lightning-rainy", temperature: 14, phase: "afternoon" },
  snow: { condition: "snowy", temperature: -2, phase: "afternoon" },
  fog: { condition: "fog", temperature: 4, phase: "morning" },
};

// Play a show's part (its self-test weather, a phase the part allows:
// prepareShow) to the end, sampling every 250 ms: the keep-clear zone,
// card-tied things inside the viewport's height (and how often a card-tied
// character stands on a card top, reported), the show's decorations inside
// the viewport, the sprites' scale; and the cost at its peak, sampled on
// every animation frame. w: another weather instead.
const playShow = async (p, id, w = null, timeout = 180000) => {
  const part = await p.evaluate((id) => (sfTest.season(id).selftest || {}).part || "day", id);
  const weather = await prepareShow(p, id, part, { weather: w, timeout: 60000 });
  return { part, weather, ...(await p.evaluate(async ({ id, part, timeout, spriteScalesSrc }) => {
    const spriteScales = eval(spriteScalesSrc);
    const out = { hits: new Map(), outside: new Set(), decorBad: new Set(), scales: new Map(), tied: 0, onCard: 0, samples: 0, decor: 0 };
    let done = false;
    const stop = __costWatch();
    const pr = wb.playSeasonal(`${id}:${part}`).then((v) => { done = true; return v; });
    const t0 = performance.now();
    while (!done && performance.now() - t0 < timeout) {
      const vw = innerWidth, vh = innerHeight, cards = T.cards();
      for (const x of sfTest.zoneHits(sfTest.showRects(__rect), sfTest.keepClear(wb), vw)) out.hits.set(`${x.why}:${x.kind}:${x.name}`, `${x.why}:${x.kind}:${x.name} at ${Math.round(x.l)},${Math.round(x.t)}`);
      for (const a of document.querySelectorAll("#skyfolk-show [data-sf-tied]")) {
        if (+getComputedStyle(a).opacity < 0.5) continue;
        const r = __rect(a), x = r.left + r.width / 2;
        // shown and cut off by the bottom edge (walking in and out at the
        // sides is how characters come and go, and one parked off the page is
        // not shown: only the height is checked, which the short page makes tight)
        if (r.top < vh && r.right > 0 && r.left < vw && r.bottom > vh + 1) out.outside.add(`${a.dataset.sfActor || a.className}@${Math.round(x)},${Math.round(r.bottom)}`);
        if (a.dataset.sfActor) { out.tied++; if (cards.some((c) => r.bottom >= c.t - 2 && r.bottom <= c.t + 4 && x >= c.l - 1 && x <= c.r + 1)) out.onCard++; }
      }
      const boxes = [...document.querySelectorAll("#skyfolk-decor [data-sf-decor]:not([data-sf-weather]) .db")].map((b) => [b.closest("[data-sf-decor]").dataset.sfDecor, __rect(b)]).filter(([, r]) => r.width);
      out.decor = Math.max(out.decor, boxes.length);
      for (const [name, r] of boxes) if (!(r.left >= -0.5 && r.right <= vw + 0.5 && r.bottom <= vh + 0.5)) out.decorBad.add(`${name}@${[r.left, r.top, r.right, r.bottom].map(Math.round)}`);
      for (const k of spriteScales()) out.scales.set(`${k.src} ${k.kx}x${k.ky}`, k);
      out.samples++;
      await T.sleep(250);
    }
    const c = stop();
    return { v: done ? await pr : "timeout", ms: Math.round(performance.now() - t0), samples: out.samples, frames: c.frames, hits: [...out.hits.values()], outside: [...out.outside].slice(0, 5), decorBad: [...out.decorBad].slice(0, 5), decor: out.decor, scales: [...out.scales.values()], tied: out.tied, onCard: out.onCard, cost: c.peak };
  }, { id, part, timeout, spriteScalesSrc: `(${spriteScales})` })) };
};

// In the page: the sky and the weather's decorations (no show) in weather
// w for ms, the cost at its peak, sampled on every animation frame.
const skyCost = (p, w, ms = 4000) => p.evaluate(async ({ w, ms }) => {
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  wb.setPreview(w);
  await T.until(T.decorSettled, 60000, 50);
  const stop = __costWatch(), t0 = performance.now();
  await T.until(() => performance.now() - t0 >= ms, ms + 60000, 50);
  const c = stop();
  return { ...c.peak, frames: c.frames };
}, { w, ms });

// The element that has the focus, through the shadow roots (in the page).
const FOCUS = () => {
  window.$focus = () => { let a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; return a; };
  // a short name for an element, for the messages
  window.$name = (e) => {
    if (!e) return "none";
    const label = e.getAttribute("aria-label") || (e.labels && e.labels[0] && e.labels[0].textContent.trim()) || (e.textContent && e.textContent.trim() && e.children.length < 3 ? e.textContent.trim() : "") || e.dataset.name || "";
    return `${e.localName}${e.id ? "#" + e.id : ""}${label ? ` "${label.slice(0, 28)}"` : ""}`;
  };
  // is e inside root, through the shadow roots?
  window.$inside = (e, root) => { for (let n = e; n; n = n.parentNode || n.host) if (n === root) return true; return false; };
  window.$layers = () => ["skyfolk-layer", "skyfolk-decor", "skyfolk-show"].map((id) => document.getElementById(id)).filter(Boolean);
  // the focusable elements under root (shadow roots included): what Tab can reach
  window.$focusables = (root) => {
    const out = [], st = [root];
    while (st.length) {
      const n = st.pop();
      if (n.shadowRoot) st.push(...[...n.shadowRoot.children].reverse());
      // (checkVisibility: rendered, not under display: none, visibility: hidden or a closed <details>)
      if (n.nodeType === 1 && n.tabIndex >= 0 && !n.disabled && n.matches("a[href],button,input,select,textarea,summary,[tabindex],[contenteditable]") && n.checkVisibility({ visibilityProperty: true }) && !n.closest("[inert]")) out.push(n);
      st.push(...[...(n.children || [])].reverse());
    }
    return out;
  };
  // the element drawn at (x, y), through the shadow roots
  window.$at = (x, y) => { let e = document.elementFromPoint(x, y); while (e && e.shadowRoot) { const f = e.shadowRoot.elementFromPoint(x, y); if (!f || f === e) break; e = f; } return e; };
};
// Press Tab until the focus comes back to where it started or leaves the
// page (at most max presses) → the names of the elements it stopped on, and
// whether any is part of Skyfolk's overlays.
const tabStops = async (p, max = 60) => {
  const stops = [];
  let inLayer = false;
  for (let i = 0; i < max; i++) {
    await p.keyboard.press("Tab");
    const r = await p.evaluate(() => { const f = $focus(); return { name: f && f !== document.body ? $name(f) + "|" + (f.dataset.sfKey || [...(f.getRootNode().host ? [f.getRootNode().host.localName] : [])].join("")) : null, layer: !!f && $layers().some((L) => $inside(f, L)) }; });
    inLayer = inLayer || r.layer;
    if (!r.name || stops.includes(r.name)) break;
    stops.push(r.name);
  }
  return { stops, inLayer };
};

// In the page: every rule under :hover, or inside an @media block for a
// hovering pointer, in a stylesheet Skyfolk put on the page (in the
// document or a shadow root of one of its elements, adopted stylesheets
// included) that changes more than colour → bad ("selector: props"), and
// the :hover selectors seen (hover).
const hoverScan = () => {
  const N = sfTest.names, tags = new Set([N.tag, N.alias, N.editorTag, N.editorForm, N.editorList, N.todayTag, N.todayEditorTag].filter(Boolean)), ids = [N.layer, N.show, N.decor];
  const ours = (n) => { for (; n; n = n.parentNode || n.host) if (n.nodeType === 1 && (tags.has(n.localName) || ids.some((id) => n.id && n.id.startsWith(id)))) return true; return false; };
  const sheets = [];
  const add = (list, owner) => { for (const s of list || []) sheets.push([s, owner || s.ownerNode]); };
  add(document.styleSheets);
  add(document.adoptedStyleSheets, document.documentElement);
  const st = [document.documentElement];
  while (st.length) {
    const n = st.pop();
    if (n.shadowRoot) { add(n.shadowRoot.styleSheets); add(n.shadowRoot.adoptedStyleSheets, n); st.push(...n.shadowRoot.children); }
    st.push(...n.children);
  }
  const OK = /^(color|background(-.*)?|border(-(top|right|bottom|left|block|inline)(-(start|end))?)?-color|outline(-.*)?|opacity|text-decoration(-.*)?|box-shadow|cursor|fill|stroke)$/;
  const bad = [], seen = [];
  // media: inside an @media block that asks for a hovering pointer
  // ((hover: hover), (any-hover: hover)), where every rule is held to the
  // same: a device without hover never gets it
  const walk = (rules, sel, media) => {
    for (const r of rules || []) {
      const s = r.selectorText ? (sel ? `${sel} ${r.selectorText}` : r.selectorText) : sel;
      const m = media || (r.conditionText != null && /\(\s*(any-)?hover\s*:\s*hover\s*\)/.test(r.conditionText) ? r.conditionText : null);
      const hover = s && /:hover\b/.test(s);
      if (r.style && s && (hover || m)) {
        const props = [...r.style];
        if (hover) seen.push(s);
        const off = props.filter((k) => !OK.test(k));
        if (off.length) bad.push(`${m ? `@media ${m} ` : ""}${s}: ${off.join(", ")}`);
      }
      if (r.cssRules) walk(r.cssRules, s, m);
    }
  };
  let n = 0;
  for (const [s, owner] of sheets) if (ours(owner)) { n++; walk(s.cssRules, "", null); }
  return { sheets: n, hover: seen, bad };
};

describe("the television profile", () => {
  // 1, 2 and 10: the page, Christmas's day and the snowman, the cadence
  for (const s of PROFILES) {
    h.test(`${s.name} ${s.width}×${s.height} @${s.scale}x, CPU ${RATE}× slower: ${s.kiosk ? "the frame cadence while Christmas's day plays" : "card, sky, caps, Christmas's pass and flyby, the snowman, the frame cadence"}`, async (p) => {
      const b = await p.evaluate(basics);
      assert.deepEqual([b.vw, b.vh, b.dpr], [s.width, s.height, s.scale], "the viewport");
      if (!s.kiosk) {
        assert.ok(b.card.w > Math.min(300, s.width - 40) && b.card.h >= 28 && b.card.l >= 0 && b.card.r <= s.width, `the weather card renders (${JSON.stringify(b.card)})`);
        assert.ok(b.card.text.length > 0, "with its text");
        assert.deepEqual(b.layer, [0, 0, s.width, s.height], "the sky layer is the viewport");
        assert.ok(b.covered, "a sky plane covers the whole viewport");
        assert.equal(b.hscroll, false, "no horizontal scroll");
        assert.ok(b.columns >= columnsOf(s), `cards in every column (${b.columns} columns, ${b.cards} cards)`);
      }
      await until(p, () => T.match().ok && T.capOpacity() > 0.99, null, 60000);
      const sky = await p.evaluate(() => window.__skyFrame);
      // this page leaves the show files to the card (lazy=1), as a real
      // install does: the two played here by hand are loaded first
      assert.deepEqual(await p.evaluate(() => Promise.all(["craciun-ro", "snowman"].map((id) => sfTest.loadShow(id)))), [true, true], "the show files");
      const r = await christmas(p);
      const cadence = `median frame ${r.frameMedian.toFixed(1)} ms (p95 ${r.frameP95.toFixed(1)} ms, ${r.frameCount} frames)`;
      console.log(`# ${s.name} @${s.scale}x, CPU ${RATE}×: ${b.columns} columns, ${b.cards} cards; the first sky frame ${Math.round(sky)} ms after navigation (the mock dashboard's own setup included); while Christmas's day plays: ${cadence}`);
      if (r.frameMedian > WARN.median || r.frameP95 > WARN.p95) console.log(`# warning: ${s.name} @${s.scale}x, CPU ${RATE}×: ${cadence}, over the warning lines (median ${WARN.median} ms, p95 ${WARN.p95} ms)`);
      assert.ok(r.frameMedian <= STALL, `no stall: ${cadence}`);
      if (s.kiosk) return;
      assertChristmas(r, s, FRAMES);
      // the snowman: a decoration on a card
      const sn = await watchShow(p, "snowman:day", decorPlaced("snowman"), 60000);
      assert.ok(sn.ok, "the snowman is built");
      assert.deepEqual(sn.ok.bad, [], "on a card, inside the viewport");
      assert.deepEqual(sn.hits, [], "the snowman: nothing in the zone");
      assertScales(sn.scales, "the snowman");
    }, open(s, { cfg: XMAS, query: { ...dashboard(s), lazy: "1" }, timeout: 300000 }));
  }

  // The shows on the short page, two at a time: a page held back six
  // times spends most of its time waiting, so two at once take about half
  // the time, and the file stays well inside its shard's limit (55
  // minutes) on a machine running many shards at once. What they measure
  // (cost, elements, the keep-clear zone) is per page; the frame cadence
  // is measured above, one page at a time, and the keys below.
  describe("shows on the short page", { concurrency: 2 }, () => {
    // 2: one row of cards in view (the cards stand in; characters along the bottom edge)
    const ROW = open(PROFILES[0], { cfg: XMAS, query: { sections: "2", tiles: "2", stack: "0" }, timeout: 120000 });
    h.test("tv 1080p, one row of cards in view: Santa strolls along the bottom edge", async (p) => {
      // Santa shown and on the bottom edge (he drops in from above first)
      await until(p, () => { const s = T.santa(); return !!s && +getComputedStyle(s).opacity > 0.5 && Math.round(T.rect(s).b) === innerHeight; }, null, 60000);
      const r = await p.evaluate(() => {
        const cards = T.cards(), s = T.santa();
        return { rows: new Set(cards.map((c) => Math.round(c.t))).size, n: cards.length, fixed: "sfFixed" in s.dataset, standIn: sfTest.DECOR.cards.standIn };
      });
      assert.equal(r.rows, 1, `one row of ${r.n} cards`);
      assert.equal(r.standIn, true, "the cards stand in for platforms");
      assert.equal(r.fixed, true, "Santa fixed to the screen");
    }, ROW);
    // With one row of cards under the strip, Christmas's day keeps clear of
    // the line on every frame (#108): what stands under the tree settles in
    // place (no drop-in from above), and the tree's glow, lit at dusk and at
    // night, stays inside the tree's lowered box. Sampled every frame from
    // before the presents appear, as the drop-in was a transient hit.
    // The page is set to night so the glow is lit; the two are reported apart.
    h.test("tv 1080p, one row of cards in view, at night: nothing of Christmas's day in the keep-clear zone", async (p) => {
      const r = await p.evaluate(async () => {
        const out = { gifts: new Map(), glow: new Map(), other: new Map() }, over = { gifts: 0, glow: 0, other: 0 }, seen = { gifts: 0, glow: 0 }, shown = { gifts: 0, glow: 0 }, hit = { gifts: 0, glow: 0, other: 0 };
        const giftsBefore = !!T.decor("xmas-tree-under").length, t0 = performance.now();
        let frames = 0;
        // every frame until the gifts and the tree's glow have both been seen
        // for 1.5 s (past the drop-in), or a minute and a half
        await new Promise((done) => (function f() {
          const now = performance.now(), zone = sfTest.keepClear(wb), rects = sfTest.showRects(__rect);
          frames++;
          if (rects.some((x) => x.name === "xmas-tree-under")) { seen.gifts = seen.gifts || now; shown.gifts++; }
          if (rects.some((x) => x.name === "xmas-tree glow")) { seen.glow = seen.glow || now; shown.glow++; }
          const kinds = new Set();
          for (const x of sfTest.zoneHits(rects, zone, innerWidth)) {
            const k = x.name === "xmas-tree-under" ? "gifts" : /glow$/.test(x.name) ? "glow" : "other";
            kinds.add(k);
            over[k] = Math.max(over[k], Math.round(zone.bottom - x.t));
            out[k].set(`${x.why}:${x.kind}:${x.name}`, `${x.why}:${x.kind}:${x.name} at ${Math.round(x.l)},${Math.round(x.t)}–${Math.round(x.r)},${Math.round(x.b)}`);
          }
          for (const k of kinds) hit[k]++;
          if ((seen.gifts && seen.glow && now - Math.max(seen.gifts, seen.glow) > 1500) || now - t0 > 90000) return done();
          requestAnimationFrame(f);
        })());
        return { giftsBefore, frames, seen: { gifts: !!seen.gifts, glow: !!seen.glow }, shown, hit, over, gifts: [...out.gifts.values()], glow: [...out.glow.values()], other: [...out.other.values()] };
      });
      console.log(`# one row of cards at night: ${r.frames} frames sampled; over the keep-clear line: the gifts in ${r.hit.gifts} of the ${r.shown.gifts} frames they were shown (at most ${r.over.gifts} px), the tree's glow in ${r.hit.glow} of ${r.shown.glow} (at most ${r.over.glow} px), anything else in ${r.hit.other} (at most ${r.over.other} px)`);
      assert.equal(r.giftsBefore, false, "sampled from before the gifts appear");
      assert.deepEqual(r.seen, { gifts: true, glow: true }, "the gifts and the tree's glow were seen");
      assert.deepEqual({ gifts: r.gifts, glow: r.glow, other: r.other }, { gifts: [], glow: [], other: [] }, "nothing in the zone: the gifts (while they drop in), the tree's glow, anything else");
    }, { ...ROW, cfg: { ...XMAS, preview: { phase: "night" } } });
    // The same for the shows whose things on the cards came in from above:
    // the New Year clock (the midnight family's), Weihnachten's corner things,
    // and the corner things and the ball's pole of the other New Year shows
    // settle in place from their foot (settleIn, #124). Anul Nou's fountains'
    // sparks and the clock's strike, particles in the decorations' own group,
    // are held under the line like the show's own (#123). Each show's
    // self-test part and weather, one row of cards under the strip, every
    // frame sampled from before its decorations appear until the show ends
    // (or 180 s), and it must have ended by then. Every show is checked so on
    // one row of cards in keep-clear-shows.test.mjs (split over the shards by
    // show, at full speed); here each page runs six times slower and the file
    // runs whole in one shard, so only these: Anul Nou (the midnight family's
    // clock and the fountains, found here), Weihnachten's corner things and
    // New Year's ball and pole (the fireworks family). Jour de l'An, Oud en
    // Nieuw, Passagem de Ano and Silvester (the same corner things) are left
    // to keep-clear-shows.test.mjs.
    for (const id of ["anul-nou-ro", "weihnachten-de", "new-year-us"]) h.test(`tv 1080p, one row of cards in view: nothing of ${id}'s decorations in the keep-clear zone, on any frame`, async (p) => {
      const part = await p.evaluate((id) => (sfTest.season(id).selftest || {}).part || "day", id);
      await prepareShow(p, id, part, { timeout: 60000 });
      const r = await p.evaluate(async ({ id, part }) => {
        sfTest.SHOW.stop();
        const hits = new Map(), seen = new Set();
        let frames = 0, done = false, over = 0;
        const pr = wb.playSeasonal(`${id}:${part}`).then((v) => { done = true; return v; });
        const t0 = performance.now();
        await new Promise((end) => (function f() {
          const rects = sfTest.showRects(__rect), zone = sfTest.keepClear(wb);
          frames++;
          for (const x of rects) seen.add(x.name);
          for (const x of sfTest.zoneHits(rects, zone, innerWidth)) {
            over = Math.max(over, Math.round(zone.bottom - x.t));
            hits.set(`${x.why}:${x.kind}:${x.name}`, `${x.why}:${x.kind}:${x.name} at ${Math.round(x.l)},${Math.round(x.t)}–${Math.round(x.r)},${Math.round(x.b)}`);
          }
          if (done || performance.now() - t0 > 180000) return end();
          requestAnimationFrame(f);
        })());
        // ended within the 180 s sampled, or not: never waited for past them
        const v = done ? await pr : "timeout";
        return { v, ms: Math.round(performance.now() - t0), frames, rows: new Set(T.cards().map((c) => Math.round(c.t))).size, seen: [...seen].sort(), hits: [...hits.values()], over };
      }, { id, part });
      console.log(`# ${id} (${part}), one row of cards: ${r.frames} frames over ${(r.ms / 1000).toFixed(0)} s; seen: ${r.seen.join(", ") || "nothing"}; over the line: ${r.over} px at most`);
      assert.equal(r.rows, 1, "one row of cards");
      assert.equal(r.v, true, `played to the end (${r.ms} ms)`);
      assert.ok(r.seen.length, "something of the show was drawn");
      assert.deepEqual(r.hits, [], "nothing in the zone, on any frame");
    }, { ...ROW, query: { ...ROW.query, shows: id }, timeout: 300000 });

    test("the ceilings keep to their rules", () => {
      assert.ok(COUNTS.running <= 150, `running animations: ceiling ${COUNTS.running}, never above 150`);
      assert.ok(CEILINGS["tv 1080p"].area <= 16e6, "the area at ratio 2: 16 M device px at most");
      for (const c of Object.values(CEILINGS)) for (const k of ["area", "running", "layer", "decor", "show"]) assert.ok(c[k] > 0, `a ceiling for ${k}`);
    });

    // 2, 7, 8, 9: each show at both TV ratios at once (the same CSS page)
    test("every show measured here uses what it stands for", () => {
      const H = helperNames(), file = (id) => seasonFiles().find((s) => s.id === id);
      for (const [family, id] of FAMILY_SHOWS) assert.ok(file(id) && familiesUsed(fs.readFileSync(file(id).file, "utf8"), H).includes(family), `${id} uses the ${family} family`);
    });
    for (const id of SHOW_IDS) {
      const family = (FAMILY_SHOWS.find((x) => x[1] === id) || [])[0];
      h.test(`${id}${family ? ` (the ${family} family)` : ""} at 960 × 540, ratio 2 and 4: played to the end on the short page; animated area, animations, elements, heap`, async (p, env) => {
        const p4 = await openMock(env, open(TV[1], { shows: [id] }));
        try {
          const [a, b] = await Promise.all([playShow(p, id), playShow(p4, id)]);
          for (const [s, r] of [[TV[0], a], [TV[1], b]]) {
            const what = `${id} at ${s.name}`;
            console.log(`# cost ${what} (${r.part}, ${r.weather.condition}, ${r.weather.phase || "the page's phase"}): ${costLine(r.cost)}; ${r.frames} frames measured, ${r.samples} samples checked over ${(r.ms / 1000).toFixed(0)} s; card-tied characters on a card top in ${r.tied ? Math.round((100 * r.onCard) / r.tied) : "-"} % of their samples`);
            assert.equal(r.v, true, `${what}: played to the end (${r.ms} ms)`);
            assert.ok(r.samples >= 5, `${what}: ${r.samples} samples checked (5 at least)`);
            assert.deepEqual(r.hits, [], `${what}: nothing in the keep-clear zone`);
            assert.deepEqual(r.outside, [], `${what}: card-tied things inside the viewport's height`);
            assert.deepEqual(r.decorBad, [], `${what}: its decorations inside the viewport`);
            assertScales(r.scales, what);
            costCheck(r.cost, what, s);
          }
          if (p4.errs.length) throw new Error(`page errors at ratio 4:\n  ${p4.errs.join("\n  ")}`);
        } finally {
          await p4.context().close();
        }
      }, open(TV[0], { shows: [id], timeout: 420000 }));
    }

    // 7, 8, 9: the sky and the weather's decorations in each weather, and Christmas's day in the heaviest skies
    h.test("the sky and the weather's decorations in each weather, and Christmas's day in a storm and in snow, at ratio 2 and 4: animated area, animations, elements, heap", async (p, env) => {
      const p4 = await openMock(env, open(TV[1], { cfg: XMAS }));
      try {
        for (const [name, w] of Object.entries(SKIES)) {
          const [a, b] = await Promise.all([skyCost(p, w), skyCost(p4, w)]);
          for (const [s, c] of [[TV[0], a], [TV[1], b]]) {
            console.log(`# cost the ${name} sky and the weather's decorations at ${s.name}: ${costLine(c)}; ${c.frames} frames measured`);
            costCheck(c, `the ${name} sky and the weather's decorations at ${s.name}`, s);
          }
        }
        for (const name of ["storm", "snow"]) {
          const [a, b] = await Promise.all([playShow(p, "craciun-ro", SKIES[name]), playShow(p4, "craciun-ro", SKIES[name])]);
          for (const [s, r] of [[TV[0], a], [TV[1], b]]) {
            console.log(`# cost christmas in the ${name} at ${s.name}: ${costLine(r.cost)}; ${r.frames} frames measured; played: ${r.v}`);
            assert.equal(r.v, true, `Christmas's day in the ${name} at ${s.name}: played to the end`);
            assert.deepEqual(r.hits, [], `Christmas's day in the ${name} at ${s.name}: nothing in the zone`);
            costCheck(r.cost, `Christmas's day in the ${name} at ${s.name}`, s);
          }
        }
        if (p4.errs.length) throw new Error(`page errors at ratio 4:\n  ${p4.errs.join("\n  ")}`);
      } finally {
        await p4.context().close();
      }
    }, open(TV[0], { cfg: XMAS, timeout: 420000 }));
  });

  test("every running animation measured above changes only transform and opacity", (t) => {
    if (!costsChecked) return t.skip("no cost test ran");
    for (const [what, off] of OFF_MAIN) console.log(`# off the compositor: ${what}: ${off.join("; ")}`);
    assert.deepEqual(Object.fromEntries(OFF_MAIN), {}, "running animations that change other properties (where: element: property)");
  });

  // 5: reduced motion
  h.test("reduced motion at every TV size: no show, no decorations, nothing animated", async (_p, env) => {
    const bad = [];
    await Promise.all(PROFILES.map(async (s) => {
      const p = await openMock(env, open(s, { cfg: XMAS, reduced: true }));
      try {
        await until(p, () => !!T.layer(), null, 60000);
        // past the moment the first automatic show would start (SHOW.FIRST
        // after the card appears; the layer comes with the card) and half
        // a second more, on the page's own clock
        const t = await p.evaluate(() => performance.now());
        await until(p, (t) => performance.now() > t + sfTest.SHOW.FIRST + 500, t, 60000);
        const r = await reducedStill(p);
        if (r) bad.push(`${s.name}: ${r}`);
        if (p.errs.length) bad.push(`${s.name}: ${p.errs.join("; ")}`);
      } finally {
        await p.context().close();
      }
    }));
    assert.deepEqual(bad, []);
  }, { viewport: { width: 390, height: 300 }, timeout: 180000 });

  // 6: a hidden page, the stand-in for the screensaver
  for (const s of TV) h.test(`${s.name}: the page hidden (a screensaver) while a show plays: the show and the decorations stop at once`, async (p) => {
    await until(p, () => T.santa() && T.capOpacity() > 0.99, null, 60000);
    const r = await p.evaluate(async () => {
      const before = __cost();
      T.hide(true);
      await T.sleep(50);
      const sky = T.layer(), outside = document.getAnimations().filter((a) => a.playState === "running" && !(a.effect && a.effect.target && sky && sky.contains(a.effect.target))).length;
      const out = { stage: !!T.stage(), decor: !!T.capsEl(), run: __count_by("run"), decorL: __count_by("caps"), outside, sky: document.getAnimations().length - outside, before: before.running };
      T.hide(false);
      return out;
    });
    console.log(`# ${s.name} hidden: ${r.before} running animations before, none of the show's after; the sky's own CSS animations (${r.sky}) stay, as everywhere: a really hidden page is not painted`);
    assert.deepEqual({ stage: r.stage, decor: r.decor, run: r.run, decorL: r.decorL, outside: r.outside }, { stage: false, decor: false, run: 0, decorL: 0, outside: 0 });
  }, open(s, { cfg: XMAS, timeout: 120000 }));

  // 3: no pointer needed
  for (const s of INPUT) {
    h.test(`${s.name}: no pointer needed: the today card opens with Enter and closes with Escape; nothing Skyfolk draws takes the focus or a pointer event`, async (p) => {
      await p.evaluate(FOCUS);
      await placeToday(p, null, 60000);
      await until(p, () => !!T.stage() && $layers().length === 3, null, 60000);
      // Tab from the top of the page (no starting point set by hand) while the show plays
      const withShow = await tabStops(p);
      const own = await p.evaluate(() => ({ focusable: $layers().flatMap((L) => $focusables(L).map($name)), pointer: $layers().flatMap((L) => [L, ...L.querySelectorAll("*")]).filter((e) => getComputedStyle(e).pointerEvents !== "none").map($name).slice(0, 5),
        // what a press at the middle of each card would reach
        under: T.cards().map((c) => $at(c.l + c.w / 2, c.t + 20)).filter((e) => !e || $layers().some((L) => $inside(e, L))).map($name) }));
      assert.deepEqual(own.focusable, [], "nothing in the overlays can take the focus");
      assert.equal(withShow.inLayer, false, "Tab never stops in an overlay");
      assert.deepEqual(own.pointer, [], "the overlays take no pointer events");
      assert.deepEqual(own.under, [], "the cards are what a press reaches, not the overlays");
      // the overlays gone (a hidden page removes them): the same tab stops
      await p.evaluate(() => { document.activeElement && document.activeElement.blur(); T.hide(true); });
      await until(p, () => !T.stage() && !T.capsEl(), null, 30000);
      const without = await tabStops(p);
      await p.evaluate(() => T.hide(false));
      console.log(`# ${s.name}: ${withShow.stops.length} tab stops on the dashboard (${withShow.stops.map((x) => x.split("|")[0]).join(", ")})`);
      assert.deepEqual(withShow.stops, without.stops, "the same tab stops with and without the show's overlays");
      // the today card: reached by Tab, opened with Enter, closed with Escape, the focus back on it
      await p.evaluate(() => document.activeElement && document.activeElement.blur());
      let reached = false;
      for (let i = 0; i < 30 && !reached; i++) {
        await p.keyboard.press("Tab");
        reached = await p.evaluate(() => $focus() === window.today.shadowRoot.querySelector("ha-card"));
      }
      assert.ok(reached, "Tab reaches the today card");
      await p.keyboard.press("Enter");
      await until(p, () => window.today.shadowRoot.querySelector("dialog").open && sfTest.DIALOG.open, null, 60000);
      const inside = await p.evaluate(() => $inside($focus(), window.today.shadowRoot.querySelector("dialog")));
      assert.ok(inside, "the focus moves into the dialog");
      await p.keyboard.press("Escape");
      await until(p, () => !window.today.shadowRoot.querySelector("dialog").open && !sfTest.DIALOG.open, null, 60000);
      assert.ok(await p.evaluate(() => $focus() === window.today.shadowRoot.querySelector("ha-card")), "the focus back on the today card");
    }, open(s, { cfg: XMAS, clock: "2026-12-06T14:00:00", timeout: 180000 }));
  }

  h.test("no :hover rule of Skyfolk's (the card, the overlays, the today card and its dialog, the editor), nor any rule in an @media (hover: hover) block, changes more than colour", async (p, env) => {
    await placeToday(p, null, 60000);
    await until(p, () => !!T.stage() && !!T.capsEl(), null, 60000);
    await p.evaluate(() => { window.today.shadowRoot.querySelector("dialog").showModal(); });
    const a = await p.evaluate(hoverScan);
    const e = await openEditorPage(env, { haform: true, query: { dialog: "1", preview: "1" }, viewport: { width: 960, height: 540 }, scale: 2, throttle: TV_THROTTLE });
    try {
      await editorReady(e, 60000);
      await until(e, () => !!window.preview.shadowRoot.querySelector(".sf-with"), null, 60000);
      const b = await e.evaluate(hoverScan);
      console.log(`# :hover rules in Skyfolk's ${a.sheets} stylesheets on the dashboard and ${b.sheets} in the editor: ${[...new Set([...a.hover, ...b.hover])].join("; ") || "none"}`);
      assert.ok(a.sheets >= 3 && b.sheets >= 3, "the stylesheets were found");
      // the today card's button:hover (src/today/10-today.js) at least: the scan sees rules
      assert.ok(a.hover.some((x) => /\bbutton:hover\b/.test(x)), `the scan finds the today card's button:hover (found: ${a.hover.join("; ") || "none"})`);
      assert.deepEqual([...a.bad, ...b.bad], [], "only colour changes under :hover");
    } finally {
      await e.context().close();
    }
  }, open(PROFILES[0], { cfg: XMAS, clock: "2026-12-06T14:00:00", timeout: 180000 }));
});

// 4: the editor by remote, in Home Assistant's edit dialog (the mock's
// dialog=1&preview=1: one column under 1000 px, two above).
//
// Spatial navigation: Chrome 158 (headless, --enable-spatial-navigation)
// moves the focus with the arrows between focusable elements of the
// document, but never into a shadow root, and not between the elements of
// one: from a control inside a shadow root an arrow goes to the next light
// DOM element or nowhere. Home Assistant's whole frontend, and so the
// editor, lives in shadow roots. So arrows cannot walk the editor here; the
// first test below says whether they do (a todo while they do not, so a
// browser that learns it shows up), and the walk itself uses Tab, which a
// remote's keyboard or an Android TV's D-pad mapping also sends, with
// Enter and Escape. What stays uncovered: the editor reached by arrows
// alone, which only a real web view on a television can show
// (docs/BACKLOG.md).
const ED = { haform: true, query: { dialog: "1", preview: "1" } };
// In the page: the editor's controls, read from its DOM (shadow roots
// included), with their place relative to the editor's top (scrolled to the
// top first).
const CONTROLS = () => {
  const ed = window.ed;
  for (let n = ed; n; n = n.parentNode || n.host) if (n.nodeType === 1 && n.scrollTop) n.scrollTop = 0;
  scrollTo(0, 0);
  const top = __rect(ed).top;
  // the editor redraws some controls (new elements in the same places), so a
  // control is known by its index in this list, read again each time ($c)
  window.$c = (i) => $focusables(window.ed.shadowRoot)[i];
  return $focusables(ed.shadowRoot).map((e) => { const r = __rect(e); return { name: $name(e), y: Math.round(r.top - top), x: Math.round(r.left), button: e.localName === "button" || e.localName === "summary" || e.getAttribute("role") === "button" }; });
};
// Tab from the editor's first control (focused by hand: the starting point)
// through all of them → { ctl, order (indexes reached, in order), missed,
// back (steps against the drawn order: top to bottom, left to right on one
// line), hidden (focused but out of view or under something), lost (the
// focus dropped to the page after that control; the walk then goes on from
// the next one, focused by hand) }.
// Every fold-away section of the editor opened with Enter on its summary
// (each summary focused by hand: the starting point of its press).
const openSections = async (p) => {
  for (;;) {
    const left = await p.evaluate(() => { const m = window.ed.shadowRoot.querySelector("details:not([open]) > summary"); if (m) m.focus(); return m ? m.textContent : null; });
    if (left === null) break;
    await p.keyboard.press("Enter");
    assert.ok(await p.evaluate(() => $focus().parentElement.open), `Enter opens "${left}"`);
  }
};
// The first holiday row that opens (its ▶ has aria-expanded) opened with
// Enter on its ▶ (focused by hand), so its parts and "Copy preview link"
// are there.
const openRow = async (p) => {
  const ok = await p.evaluate(() => {
    const pv = $focusables(window.ed.shadowRoot).find((e) => /^button "Preview /.test($name(e)) && e.hasAttribute("aria-expanded"));
    if (!pv) return false;
    window.$pv = pv;
    if (pv.getAttribute("aria-expanded") === "true") return true;
    pv.focus();
    return "press";
  });
  assert.ok(ok, "a holiday row with a ▶ that opens it");
  if (ok === "press") await p.keyboard.press("Enter");
  await until(p, () => !$pv.closest("li").querySelector(".op").hidden, null, 60000);
};
const tabWalk = async (p) => {
  // first every fold-away section opened, so the walk reaches the controls inside
  await openSections(p);
  const ctl = await p.evaluate(CONTROLS);
  await p.evaluate(() => $c(0).focus());
  const order = [0], hidden = [], lost = [];
  for (let i = 0; i < ctl.length * 2 && order.length < ctl.length; i++) {
    await p.keyboard.press("Tab");
    const r = await p.evaluate(() => {
      const f = $focus(), k = $focusables(window.ed.shadowRoot).indexOf(f);
      if (k < 0) return { k, page: !f || f === document.body, out: !$inside(f, window.ed), name: $name(f) };
      const q = __rect(f), x = Math.min(Math.max(q.left + q.width / 2, 1), innerWidth - 1), y = Math.min(Math.max(q.top + Math.min(q.height / 2, 8), 1), innerHeight - 1), top = $at(x, y);
      return { k, name: $name(f), view: inView(f), covered: !!top && top !== f && !$inside(top, f) ? $name(top) : null };
    });
    if (r.k < 0) {
      if (r.page) {
        // the focus dropped to the page (the test below fails then): noted, and the walk
        // goes on from the next control, focused by hand, so the rest of the
        // editor is still walked
        const next = order.at(-1) + 1;
        lost.push(`after ${ctl[order.at(-1)].name}`);
        if (next >= ctl.length || order.includes(next)) break;
        await p.evaluate((i) => $c(i).focus(), next);
        order.push(next);
        continue;
      }
      if (r.out) break; // out of the editor: the walk is over
      continue;
    }
    if (order.includes(r.k)) break; // back to a control already reached: a trap
    order.push(r.k);
    if (!r.view || r.covered) hidden.push(`${r.name}${r.covered ? ` under ${r.covered}` : " out of view"}`);
  }
  const back = [];
  for (let i = 1; i < order.length; i++) {
    const a = ctl[order[i - 1]], b = ctl[order[i]];
    if (b.y < a.y - 4 || (Math.abs(b.y - a.y) <= 4 && b.x < a.x - 1)) back.push(`${a.name} (${a.x},${a.y}) → ${b.name} (${b.x},${b.y})`);
  }
  return { ctl, order, missed: ctl.filter((_, i) => !order.includes(i)).map((c) => c.name), back, hidden, lost };
};
// A test on a fresh editor page at screen s. o: { timeout, todo, ready (→ a
// result made earlier: fn(null, it) runs with no page) }.
const edTest = (name, fn, s, o = {}) => test(name, { timeout: o.timeout || 300000, todo: o.todo }, async () => {
  const had = o.ready && o.ready();
  if (had) return fn(null, had);
  const p = await openEditorPage(h.env, { ...ED, viewport: { width: s.width, height: s.height }, scale: s.scale, throttle: TV_THROTTLE });
  try {
    await editorReady(p, 60000);
    await p.evaluate(FOCUS);
    await fn(p);
    if (p.errs.length) throw new Error(`page errors:\n  ${p.errs.join("\n  ")}`);
  } catch (e) {
    await snap(p, `tv editor ${name}`);
    throw e;
  } finally {
    await p.context().close();
  }
});

describe("the editor by remote", () => {
  // the Tab walk of each profile, made once: the Tab test's, which the
  // focus-drop test reads (it walks again only if that test did not get as far)
  const walks = new Map();
  for (const s of INPUT) {
    edTest(`${s.name}: spatial navigation is on (arrows move the focus between elements of the page)`, async (p) => {
      // two buttons in the page itself (no shadow root), one above the other;
      // the first focused by hand: the starting point
      await p.evaluate(() => {
        for (const [id, top] of [["tv-a", 0], ["tv-b", 60]]) { const b = document.createElement("button"); b.id = id; b.textContent = id; b.style.cssText = `position:fixed;left:0;top:${top}px;z-index:9`; document.body.append(b); }
        document.getElementById("tv-a").focus();
      });
      await p.keyboard.press("ArrowDown");
      assert.equal(await p.evaluate(() => document.activeElement.id), "tv-b", "ArrowDown moved the focus");
    }, s);

    edTest(`${s.name}: arrows walk the editor's controls`, async (p) => {
      const ctl = await p.evaluate(CONTROLS);
      // the starting point, set by hand: the editor's first control
      await p.evaluate(() => $c(0).focus());
      const seen = new Set([ctl[0].name]);
      for (const k of ["ArrowDown", "ArrowRight", "ArrowDown", "ArrowDown"]) {
        await p.keyboard.press(k);
        seen.add(await p.evaluate(() => ($inside($focus(), window.ed) ? $name($focus()) : null)));
      }
      seen.delete(null);
      assert.ok(seen.size > 1, `the arrows moved the focus to another control of the editor (reached: ${[...seen].join(", ")})`);
    }, s, { todo: "Chrome's spatial navigation does not enter shadow roots, where the editor lives" });

    edTest(`${s.name}: Tab reaches every control of the editor in the order it is drawn, each in view and not under the sticky search bar; Escape closes an opened row and gives the focus back to ▶`, async (p) => {
      const w = await tabWalk(p);
      walks.set(s.name, w);
      console.log(`# ${s.name}: the editor's ${w.ctl.length} controls; Tab reached ${w.order.length}; out of drawn order: ${w.back.length}; out of view or covered when focused: ${w.hidden.length}; the focus dropped to the page ${w.lost.length} times (${w.lost.join("; ") || "never"})`);
      assert.deepEqual(w.missed, [], "every control reached by Tab, none skipped and no trap");
      assert.deepEqual(w.back, [], "in the order drawn, top to bottom");
      assert.deepEqual(w.hidden, [], "each focused control in view, not under the sticky search bar");
      // an opened row: Enter on ▶, Tab into its parts, Escape closes it and gives the focus back to ▶
      const pv = w.ctl.findIndex((c) => /^button "Preview /.test(c.name));
      assert.ok(pv >= 0, "a row's ▶");
      await p.evaluate((i) => { window.$pv = $c(i); $pv.focus(); }, pv); // the starting point, set by hand
      await p.keyboard.press("Enter");
      await until(p, () => !$pv.closest("li").querySelector(".op").hidden, null, 60000);
      await p.keyboard.press("Tab");
      assert.ok(await p.evaluate(() => $inside($focus(), $pv.closest("li").querySelector(".op"))), "Tab goes into the opened row");
      await p.keyboard.press("Escape");
      await until(p, () => $pv.closest("li").querySelector(".op").hidden, null, 60000);
      assert.deepEqual(await p.evaluate(() => [$focus() === $pv, $pv.getAttribute("aria-expanded")]), [true, "false"], "closed, the focus back on ▶");
    }, s);

    // A finding of this suite, fixed in 0.3.0 (#107): Tab from the "Shows on"
    // switch dropped the focus to the page, because leaving a form slot
    // re-rendered the editor and replaced the country buttons while the
    // browser was moving the focus to the first one.
    edTest(`${s.name}: Tab through the editor never drops the focus to the page`, async (p, had) => {
      const w = had || (await tabWalk(p));
      assert.deepEqual(w.lost, [], "the focus stays in the editor");
    }, s, { ready: () => walks.get(s.name) });

    // Every button and fold-away header (summary) of the editor, with every
    // section open, one row open (its parts, "Copy preview link") and one
    // change made by keyboard (Space on a holiday's switch, so "Clear my
    // changes" is there). Each is focused by hand (the starting point of its
    // press) and gets Enter. A button that appears after a press and takes
    // the focus or comes in its place (the "No" of Reset all's and of Clear
    // my changes' confirms, "Cancel preview" after a pick) gets Enter too.
    // Not pressed: the confirms' other answer (Reset all settings, Clear),
    // which would throw the settings away; editor.test.mjs presses them.
    edTest(`${s.name}: Enter activates every button and fold-away header of the editor`, async (p) => {
      // the change, by keyboard: Space on the first holiday's switch (focused by hand)
      await openSections(p);
      const n0 = await p.evaluate(() => window.changes.length);
      const sw = await p.evaluate(() => {
        const e = $focusables(window.ed.shadowRoot).find((e) => e.localName === "input" && e.type === "checkbox" && e.closest("li"));
        if (e) e.focus();
        return e ? $name(e) : null;
      });
      assert.ok(sw, "a holiday's switch");
      await p.keyboard.press("Space");
      await until(p, (n0) => window.changes.length > n0, n0, 60000);
      const cfg = await p.evaluate(() => JSON.stringify(window.changes.at(-1).config));
      // the state every press starts from: these settings, every section open, one row open
      const ready = async () => {
        await p.evaluate((cfg) => window.ed.setConfig(JSON.parse(cfg)), cfg);
        await openSections(p);
        await openRow(p);
      };
      await ready();
      // the buttons there now, each known by its name and its place among those of that name
      const BUTTONS = () => {
        const seen = new Map();
        return $focusables(window.ed.shadowRoot).filter((e) => e.localName === "button" || e.localName === "summary" || e.getAttribute("role") === "button").map((e) => {
          const name = $name(e), nth = seen.get(name) || 0;
          seen.set(name, nth + 1);
          return { name, nth, yes: e.classList.contains("yes") };
        });
      };
      const list = await p.evaluate(BUTTONS);
      assert.ok(list.some((b) => /Clear my/.test(b.name)), `"Clear my changes" there after the change (${list.map((b) => b.name).join(", ")})`);
      assert.ok(list.some((b) => /Copy preview link/.test(b.name)), `"Copy preview link" there in the opened row`);
      // focus b (by hand), Enter, and whether its click came
      const press = async (b) => {
        const ok = await p.evaluate(({ name, nth }) => {
          const e = $focusables(window.ed.shadowRoot).filter((e) => $name(e) === name)[nth];
          if (!e) return "gone";
          window.$hit = false;
          e.addEventListener("click", () => { window.$hit = true; }, { once: true });
          e.focus();
          return $focus() === e ? "ok" : "no focus";
        }, b);
        if (ok !== "ok") return ok;
        await p.keyboard.press("Enter");
        return (await p.evaluate(() => window.$hit)) ? "ok" : "no click";
      };
      const key = (b) => `${b.name}#${b.nth}`, pressed = new Set(), dead = [], yes = new Set(), brought = new Set();
      for (const b of list) {
        if (b.yes || pressed.has(key(b))) continue;
        let r = await press(b);
        if (r === "gone") { await ready(); r = await press(b); } // an earlier press took it away (its section, its row): the state again
        if (r !== "ok") { dead.push(`${b.name}: ${r}`); continue; }
        pressed.add(key(b));
        // what the press brought: each new button (not a confirm's "yes"), once
        const before = new Set(list.map(key)), now = await p.evaluate(BUTTONS);
        for (const c of now) {
          if (c.yes) yes.add(c.name);
          if (c.yes || before.has(key(c)) || pressed.has(key(c))) continue;
          const q = await press(c);
          if (q === "ok") { pressed.add(key(c)); brought.add(c.name.replace(/"(Preview|Cancel preview)\b.*/, '"$1 …"')); }
          else if (q !== "gone") dead.push(`${c.name} (after ${b.name}): ${q}`);
        }
        await ready();
      }
      console.log(`# ${s.name}: Enter on ${pressed.size} buttons and headers of the editor (${list.length} there with every section and one row open and one change made, the rest brought by a press: ${[...brought].join(", ") || "none"}; not pressed: ${[...yes].join(", ") || "none"})`);
      assert.deepEqual(dead, [], "Enter activates each button");
      assert.ok(pressed.size >= list.length, `every button pressed (${pressed.size}, ${list.length} there at the start)`);
    }, s);
  }
});

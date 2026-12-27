// The in-page helpers and checks shared by the suites that run the card at
// several screen sizes (screens.test.mjs; demo-screens.test.mjs, the demo look; tv.test.mjs, the television
// profile): the dashboard of one section per grid column, the card and the
// sky, the sprites' scale, Christmas's day watched frame by frame, a show
// played until its moment, decorations on cards, reduced motion.
// (Not a test file: the shard plan takes only *.test.mjs.)
import assert from "node:assert/strict";

// The viewports (CSS px) and device pixel ratios, by kind of screen (also
// demo-screens.test.mjs, the demo look at every size).
export const SCREENS = [
  { name: "phone", width: 390, height: 844, scale: 3 },
  { name: "tablet portrait", width: 768, height: 1024, scale: 2 },
  { name: "tablet landscape", width: 1024, height: 768, scale: 2 },
  { name: "table-top 720 portrait", width: 720, height: 1280, scale: 1 },
  { name: "table-top 720 landscape", width: 1280, height: 720, scale: 1 },
  { name: "table-top 1080 portrait", width: 1080, height: 1920, scale: 1 },
  { name: "desktop 1440", width: 1440, height: 900, scale: 1 },
  { name: "desktop 1080p", width: 1920, height: 1080, scale: 1 },
  { name: "4K scaled 150%", width: 2560, height: 1440, scale: 1.5 },
  { name: "4K", width: 3840, height: 2160, scale: 1 },
  { name: "6K", width: 6016, height: 3384, scale: 1 },
];

// Bounds. A walk: px per second (the toolkit's 70, a hurry faster). A flyby:
// seconds to cross the screen.
export const WALK = [20, 300], CROSS = [1.5, 20];

// The plain mock (sections of 300 px or more, 16 px gaps) with one section per
// grid column. Tiles: enough to reach the bottom of the screen, but at most
// CARDS on the page (the most cards the core measured before #57; a page
// full of cards is checked on its own, dashboard(s, true)).
export const CARDS = 80;
export const columnsOf = (s) => Math.max(1, Math.floor((s.width - 16) / 316));
export const dashboard = (s, full = false) => {
  const n = columnsOf(s), fill = 2 * Math.ceil(s.height / 97);
  return { sections: String(n), tiles: String(full ? fill : Math.max(2, Math.min(fill, Math.floor((CARDS - 4) / n)))), stack: "0" };
};

// In the page: the card, the sky layer, the caps.
export const basics = () => {
  const c = __rect(wb.shadowRoot.querySelector("ha-card")), L = T.layer(), lr = L && __rect(L);
  const covers = (r) => r.left <= 0.5 && r.top <= 0.5 && r.right >= innerWidth - 0.5 && r.bottom >= innerHeight - 0.5;
  return {
    vw: innerWidth, vh: innerHeight, dpr: devicePixelRatio,
    card: { w: Math.round(c.width), h: Math.round(c.height), l: c.left, r: c.right, text: wb.shadowRoot.querySelector(".t").textContent.trim() },
    layer: lr ? [lr.left, lr.top, lr.right, lr.bottom].map(Math.round) : null,
    covered: !!L && [...L.querySelectorAll(".l")].some((e) => covers(__rect(e))),
    hscroll: document.documentElement.scrollWidth > innerWidth + 1,
    cards: T.cards().length, columns: new Set(T.cards().map((x) => Math.round(x.l))).size,
  };
};

// In the page: every sprite picture shown by the shows and decorations, its
// CSS pixels per art pixel (layout size over the image's own size).
export const spriteScales = () => {
  const out = [];
  for (const img of document.querySelectorAll("#skyfolk-show img, #skyfolk-decor img")) {
    if (!img.naturalWidth || !img.offsetWidth) continue;
    out.push({ src: img.closest("[data-sf-actor]")?.dataset.sfActor || img.closest("[data-sf-decor]")?.dataset.sfDecor || "?", kx: img.offsetWidth / img.naturalWidth, ky: img.offsetHeight / img.naturalHeight });
  }
  return out;
};

// In the page: play the night of Christmas Eve (the mock's own hour) and watch every frame until Santa has
// walked and the sleigh has crossed (the window goes on; it is stopped here).
export const christmas = (p) => p.evaluate(async ({ spriteScalesSrc }) => {
  const spriteScales = eval(spriteScalesSrc);
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  await T.until(T.decorSettled, 30000, 50);
  const cards = T.cards(), vw = innerWidth, vh = innerHeight;
  const q = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
  const out = { walk: [], offCard: [], outside: [], sleigh: [], hits: new Map(), scales: new Map(), frames: [], visited: new Set() };
  wb.playSeasonal("craciun-ro:day:0");
  const t0 = performance.now();
  let last = t0, n = 0, sleighSeen = false, flight = 0;
  const legs = new Map();
  await new Promise((done) => (function f() {
    const now = performance.now();
    out.frames.push(now - last);
    last = now;
    n++;
    const s = q("santa");
    if (s && +getComputedStyle(s).opacity > 0.5 && s.querySelector("img.st").getAnimations().length) {
      const r = T.rect(s), c = cards.findIndex((c) => r.b >= c.t - 1 && r.b <= c.t + 3 && r.x >= c.l - 1 && r.x <= c.r + 1);
      out.walk.push({ t: now, x: r.x, b: r.b });
      // the walk as programmed: each level leg is one linear move of the actor
      // from translate(x0,y) to translate(x1,y) over its duration (linear: a slip eases)
      for (const a of s.getAnimations()) {
        if (legs.has(a)) continue;
        const kf = a.effect.getKeyframes(), xy = (k) => /translate\(\s*(-?[\d.]+)px\s*,\s*(-?[\d.]+)px\s*\)/.exec(k.transform || "");
        const p = kf.length === 2 && xy(kf[0]), q = kf.length === 2 && xy(kf[1]), ms = a.effect.getTiming().easing === "linear" ? a.effect.getTiming().duration : 0;
        if (p && q && +p[2] === +q[2] && Math.abs(q[1] - p[1]) >= 20 && ms > 0) legs.set(a, { d: Math.abs(q[1] - p[1]), ms });
      }
      if (r.x < 0 || r.x > vw) out.outside.push(`santa walking@${Math.round(r.x)},${Math.round(r.b)}`);
      if (c < 0) out.offCard.push(`${Math.round(r.x)},${Math.round(r.b)}`); else out.visited.add(c);
    }
    // card-tied actors inside the viewport (Santa's own drop-in and jump-off
    // leave it by design: he is checked while walking)
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-tied]")) {
      if (+getComputedStyle(a).opacity < 0.5 || a.dataset.sfActor === "santa") continue;
      const r = __rect(a), x = r.left + r.width / 2;
      if (x < 0 || x > vw || r.bottom > vh + 1) out.outside.push(`${a.dataset.sfActor || a.className}@${Math.round(x)},${Math.round(r.bottom)}`);
    }
    const sl = q("sleigh");
    if (sl) {
      sleighSeen = true;
      // the flyby as programmed: one move over the whole path (off one edge to off the other)
      for (const a of sl.getAnimations()) if (a.effect.getKeyframes().length > 2) flight = Math.max(flight, a.effect.getTiming().duration);
      const r = __rect(sl);
      out.sleigh.push({ t: now, x: r.left + r.width / 2, l: r.left, r: r.right, top: r.top, b: r.bottom, w: sl.offsetWidth });
    }
    if (n % 6 === 0) {
      for (const x of sfTest.zoneHits(sfTest.showRects(), sfTest.keepClear(wb), vw)) out.hits.set(`${x.why}:${x.kind}:${x.name}`, `${x.why}:${x.kind}:${x.name} at ${Math.round(x.l)},${Math.round(x.t)}`);
      for (const k of spriteScales()) out.scales.set(`${k.src} ${k.kx}x${k.ky}`, k);
    }
    if ((sleighSeen && !sl) || now - t0 > 60000) return done();
    requestAnimationFrame(f);
  })());
  sfTest.SHOW.stop();
  // the walk's speed: as programmed (the legs' distance over their durations),
  // and as sampled frame to frame on the same card top (reported only: a slow
  // machine's sparse or late frames make it low)
  const legList = [...legs.values()], programmed = legList.reduce((t, l) => t + l.d, 0) / (legList.reduce((t, l) => t + l.ms, 0) / 1000 || 1);
  let dist = 0, time = 0;
  for (let i = 1; i < out.walk.length; i++) {
    const a = out.walk[i - 1], b = out.walk[i];
    if (b.t - a.t < 500 && Math.abs(b.b - a.b) < 0.5) { dist += Math.abs(b.x - a.x); time += b.t - a.t; }
  }
  // the sleigh's speed: while wholly on screen
  const on = out.sleigh.filter((s) => s.l >= 0 && s.r <= vw);
  const step = Math.max(0, ...out.sleigh.slice(1).map((s, i) => Math.abs(s.x - out.sleigh[i].x)));
  const sp = on.length > 1 ? Math.abs(on.at(-1).x - on[0].x) / ((on.at(-1).t - on[0].t) / 1000) : 0;
  const fr = out.frames.slice(1).sort((a, b) => a - b);
  return {
    cards: cards.length, walkFrames: out.walk.length, walk: legList.length ? programmed : 0, legs: legList.length, sampled: time ? dist / (time / 1000) : 0, offCard: out.offCard.slice(0, 5), offCount: out.offCard.length,
    visited: out.visited.size, walkSpan: out.walk.length ? Math.max(...out.walk.map((w) => w.x)) - Math.min(...out.walk.map((w) => w.x)) : 0,
    outside: [...new Set(out.outside)].slice(0, 5),
    sleighFrames: out.sleigh.length, sleighOn: on.length, sleighStep: step, sleighW: out.sleigh[0]?.w || 0, fly: flight ? (vw + (out.sleigh[0]?.w || 0)) / (flight / 1000) : 0, cross: flight / 1000, sampledCross: sp ? (vw + (out.sleigh[0]?.w || 0)) / sp : 0,
    sleighSpan: out.sleigh.length ? [Math.min(...out.sleigh.map((s) => s.l)), Math.max(...out.sleigh.map((s) => s.r))] : null,
    sleighY: out.sleigh.length ? [Math.min(...out.sleigh.map((s) => s.top)), Math.max(...out.sleigh.map((s) => s.b))] : null,
    hits: [...out.hits.values()], scales: [...out.scales.values()],
    frameMedian: fr[fr.length >> 1], frameP95: fr[Math.floor(fr.length * 0.95)], frameCount: fr.length,
  };
}, { spriteScalesSrc: `(${spriteScales})` });

// In the page: play a show (id:part) until check() says its moment is there,
// watching the zone and the sprites meanwhile; → { ok, hits, scales }.
export const watchShow = (p, id, ready, timeout = 40000) => p.evaluate(async ({ id, readySrc, spriteScalesSrc, timeout }) => {
  const ready = eval(readySrc), spriteScales = eval(spriteScalesSrc);
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  const hits = new Map(), scales = new Map();
  wb.playSeasonal(id);
  const t0 = performance.now();
  let ok = null;
  while (!(ok = ready()) && performance.now() - t0 < timeout) {
    for (const x of sfTest.zoneHits(sfTest.showRects(), sfTest.keepClear(wb), innerWidth)) hits.set(`${x.why}:${x.kind}:${x.name}`, `${x.why}:${x.kind}:${x.name} at ${Math.round(x.l)},${Math.round(x.t)}`);
    for (const k of spriteScales()) scales.set(`${k.src} ${k.kx}x${k.ky}`, k);
    await T.sleep(100);
  }
  for (const k of spriteScales()) scales.set(`${k.src} ${k.kx}x${k.ky}`, k);
  sfTest.SHOW.stop();
  return { ok, ms: Math.round(performance.now() - t0), hits: [...hits.values()], scales: [...scales.values()] };
}, { id, readySrc: `(${ready})`, spriteScalesSrc: `(${spriteScales})`, timeout });

// Decoration boxes on cards and inside the viewport (in the page).
export const decorPlaced = (id) => `() => {
  const cards = T.cards(), boxes = [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="${id}"] .db')].map((b) => __rect(b)).filter((r) => r.width);
  if (!boxes.length) return null;
  return { n: boxes.length, bad: boxes.filter((r) => !(r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5 && cards.some((c) => r.left >= c.l - 1 && r.right <= c.r + 1 && r.top <= c.t + 4 && r.bottom >= c.t - 4))).map((r) => [r.left, r.top, r.right, r.bottom].map(Math.round)) };
}`;

export const assertScales = (scales, what) => {
  assert.ok(scales.length > 0, `${what}: sprites seen`);
  const bad = scales.filter((k) => !Number.isInteger(k.kx) || !Number.isInteger(k.ky) || k.kx !== k.ky || k.kx < 1);
  assert.deepEqual(bad, [], `${what}: whole CSS pixels per art pixel`);
};

// The checks on Christmas's day (r from christmas()) at screen s (its width
// and height): Santa on the cards, the sleigh across the whole width inside
// the viewport, the speeds as programmed, nothing in the keep-clear zone,
// whole CSS pixels per art pixel. frames: the fewest walking and sleigh
// frames to see ({ walk, sleigh }).
export const assertChristmas = (r, s, FRAMES) => {
  // Santa on the cards
  assert.ok(r.walkFrames >= FRAMES.walk, `${r.walkFrames} walking frames`);
  assert.equal(r.offCount, 0, `Santa's feet off the cards while walking: ${r.offCard}`);
  assert.ok(r.visited >= 2, `he walks over several cards (${r.visited})`);
  assert.deepEqual(r.outside, [], "card-tied actors inside the viewport");
  // the sleigh across the whole width, inside the viewport
  assert.ok(r.sleighFrames >= FRAMES.sleigh, `${r.sleighFrames} sleigh frames`);
  // (within a sprite's width of each edge, or within two frames' travel when frames are sparse)
  const edge = Math.max(r.sleighW, 2 * r.sleighStep);
  assert.ok(r.sleighSpan[0] < edge && r.sleighSpan[1] > s.width - edge, `the sleigh crosses the whole width (${r.sleighSpan.map(Math.round)})`);
  assert.ok(r.sleighY[0] >= 0 && r.sleighY[1] <= s.height, `the sleigh inside the viewport (${r.sleighY.map(Math.round)})`);
  // speeds
  assert.ok(r.legs >= 1 && r.walk >= WALK[0] && r.walk <= WALK[1], `walk ${r.walk.toFixed(0)} px/s over ${r.legs} legs`);
  assert.ok(r.cross >= CROSS[0] && r.cross <= CROSS[1], `the flyby crosses in ${r.cross.toFixed(2)} s (${r.fly.toFixed(0)} px/s)`);
  // the zone, the sprites
  assert.deepEqual(r.hits, [], "nothing in the keep-clear zone");
  assertScales(r.scales, "Christmas");
};

// Reduced motion (in the page, a page opened with it): playSeasonal() says
// no, no show stage, no decorations, the sky layer there, nothing running.
// → null, or what differs (JSON).
export const reducedStill = async (p) => {
  const r = await p.evaluate(async () => {
    const v = await wb.playSeasonal("craciun-ro:day:1");
    await T.sleep(500);
    return { v, stage: !!T.stage(), decor: !!T.capsEl(), layer: !!T.layer(), running: document.getAnimations().filter((a) => a.playState === "running").length };
  });
  const want = { v: false, stage: false, decor: false, layer: true, running: 0 };
  return JSON.stringify(r) !== JSON.stringify(want) ? JSON.stringify(r) : null;
};

// Screen sizes beyond the 1280 and 390 px of the other suites (docs/DECISIONS.md,
// "Tests"): phones, tablets, small table-top screens, desktops, 4K and 6K, at
// their usual pixel ratios. At each size, on a plain mock dashboard whose
// sections fill the width (so a big screen has many card columns):
//   - the weather card renders and the sky layer covers the whole viewport;
//     every card gets its snow cap;
//   - Christmas's day (Santa's pass on the cards, then the sleigh's flyby and
//     its gifts): Santa's feet stay on real cards while he walks, card-tied
//     actors stay inside the viewport, the sleigh crosses the whole width
//     inside the viewport; nothing enters the keep-clear zone;
//   - speeds: a walk keeps its px per second at every size; a flyby crosses
//     the screen in a set time (so its px per second grows with the width),
//     neither a blink nor a crawl;
//   - sprites are drawn at whole CSS pixels per art pixel (a 1 or 2 × sprite);
//   - the frame cadence while the show and the sky run stays bounded;
//   - the snowman (a decoration) is built on a card, inside the viewport,
//     clear of the zone; 1 Decembrie's lead-up (a child strings bunting from
//     card to card) on the extreme sizes;
//   - reduced motion: nothing plays and nothing moves at every size.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { harness, openMock, CPU_THROTTLE } from "./lib/browser.mjs";
import { XMAS, until } from "./lib/helpers.mjs";

// The viewports (CSS px) and device pixel ratios, by kind of screen.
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
// Where 1 Decembrie's lead-up also plays: the narrowest and the two widest.
const BUNTING = new Set(["phone", "4K", "6K"]);
// Bounds. A walk: px per second (the toolkit's 70, a hurry faster). A flyby:
// seconds to cross the screen. Frame cadence: the median interval between
// animation frames (headless Chrome paints at about 60 Hz; the bound only
// catches a sky or show that stalls the page at a big size).
const WALK = [20, 300], CROSS = [1.5, 20], FRAME_MEDIAN = 50;
// What depends on the machine's speed (the frame cadence, how many frames of
// the walk and of the sleigh are seen) is held to the bounds above only on a
// developer machine at full speed. On CI (no GPU, a slower CPU) or under
// SF_CPU_THROTTLE it is reported, and only a stalled page (STALL) or too few
// frames to measure anything fail. The functional checks (cards, the zone,
// sprites, reduced motion, speeds) hold everywhere.
const TIMING = !process.env.CI && CPU_THROTTLE === 1;
const STALL = 1000, FRAMES = TIMING ? { walk: 30, sleigh: 20 } : { walk: 5, sleigh: 3 };

// The plain mock (sections of 300 px or more, 16 px gaps) with one section per
// grid column. Tiles: enough to reach the bottom of the screen, but at most
// CARDS on the page, the most cards the core measures (core/40-cards.js,
// perches); a screen full of more cards is the known gap checked below.
const CARDS = 80;
const columnsOf = (s) => Math.max(1, Math.floor((s.width - 16) / 316));
const dashboard = (s, full = false) => {
  const n = columnsOf(s), fill = 2 * Math.ceil(s.height / 97);
  return { sections: String(n), tiles: String(full ? fill : Math.max(2, Math.min(fill, Math.floor((CARDS - 4) / n)))), stack: "0" };
};
const open = (s, o = {}) => ({ mode: "window", viewport: { width: s.width, height: s.height }, scale: s.scale, query: dashboard(s), ...o });

const h = harness();
const seen = []; // { name, walk, cross } for the comparison across sizes (cross: 0 when not measured)

// In the page: the card, the sky layer, the caps.
const basics = () => {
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
const spriteScales = () => {
  const out = [];
  for (const img of document.querySelectorAll("#skyfolk-show img, #skyfolk-decor img")) {
    if (!img.naturalWidth || !img.offsetWidth) continue;
    out.push({ src: img.closest("[data-sf-actor]")?.dataset.sfActor || img.closest("[data-sf-decor]")?.dataset.sfDecor || "?", kx: img.offsetWidth / img.naturalWidth, ky: img.offsetHeight / img.naturalHeight });
  }
  return out;
};

// In the page: play Christmas's day and watch every frame until Santa has
// walked and the sleigh has crossed (the window goes on; it is stopped here).
const christmas = (p) => p.evaluate(async ({ spriteScalesSrc }) => {
  const spriteScales = eval(spriteScalesSrc);
  sfTest.SHOW.stop();
  sfTest.SHOW.FIRST = 1e9;
  await T.until(T.decorSettled, 30000, 50);
  const cards = T.cards(), vw = innerWidth, vh = innerHeight;
  const q = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
  const out = { walk: [], offCard: [], outside: [], sleigh: [], hits: new Map(), scales: new Map(), frames: [], visited: new Set() };
  wb.playSeasonal("craciun-ro:day");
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
const watchShow = (p, id, ready, timeout = 40000) => p.evaluate(async ({ id, readySrc, spriteScalesSrc, timeout }) => {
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
const decorPlaced = (id) => `() => {
  const cards = T.cards(), boxes = [...document.querySelectorAll('#skyfolk-decor [data-sf-decor="${id}"] .db')].map((b) => __rect(b)).filter((r) => r.width);
  if (!boxes.length) return null;
  return { n: boxes.length, bad: boxes.filter((r) => !(r.left >= -0.5 && r.right <= innerWidth + 0.5 && r.bottom <= innerHeight + 0.5 && cards.some((c) => r.left >= c.l - 1 && r.right <= c.r + 1 && r.top <= c.t + 4 && r.bottom >= c.t - 4))).map((r) => [r.left, r.top, r.right, r.bottom].map(Math.round)) };
}`;

const assertScales = (scales, what) => {
  assert.ok(scales.length > 0, `${what}: sprites seen`);
  const bad = scales.filter((k) => !Number.isInteger(k.kx) || !Number.isInteger(k.ky) || k.kx !== k.ky || k.kx < 1);
  assert.deepEqual(bad, [], `${what}: whole CSS pixels per art pixel`);
};

describe("screen sizes", () => {
  for (const s of SCREENS) {
    h.test(`${s.name} ${s.width}×${s.height} @${s.scale}x: card, sky, caps, Christmas's pass and flyby, the snowman`, async (p) => {
      const b = await p.evaluate(basics);
      assert.deepEqual([b.vw, b.vh, b.dpr], [s.width, s.height, s.scale], "the viewport");
      assert.ok(b.card.w > Math.min(300, s.width - 40) && b.card.h >= 28 && b.card.l >= 0 && b.card.r <= s.width, `the weather card renders (${JSON.stringify(b.card)})`);
      assert.ok(b.card.text.length > 0, "with its text");
      assert.deepEqual(b.layer, [0, 0, s.width, s.height], "the sky layer is the viewport");
      assert.ok(b.covered, "a sky plane covers the whole viewport");
      assert.equal(b.hscroll, false, "no horizontal scroll");
      assert.ok(b.columns >= columnsOf(s), `cards in every column (${b.columns} columns, ${b.cards} cards)`);
      await until(p, () => T.match().ok && T.capOpacity() > 0.99, null, 30000);

      const r = await christmas(p);
      console.log(`# ${s.name}: ${b.columns} columns, ${b.cards} cards; walk ${r.walk.toFixed(0)} px/s (${r.legs} legs; sampled ${r.sampled.toFixed(0)}) over ${r.visited} cards (${Math.round(r.walkSpan)} px); flyby ${r.fly.toFixed(0)} px/s, ${r.cross.toFixed(2)} s across (sampled ${r.sampledCross ? r.sampledCross.toFixed(2) : "?"}); ${r.sleighFrames} sleigh frames; frames median ${r.frameMedian.toFixed(1)} ms, p95 ${r.frameP95.toFixed(1)} ms`);
      // the speeds first (as programmed, so the machine's speed does not matter), so the comparison across sizes has every size
      seen.push({ name: s.name, walk: r.walk, cross: r.cross });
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
      // frame cadence: held to FRAME_MEDIAN at full speed on a developer machine, else only no stall
      const cadence = `median frame ${r.frameMedian.toFixed(1)} ms (p95 ${r.frameP95.toFixed(1)} ms, ${r.frameCount} frames)`;
      assert.ok(r.frameMedian <= (TIMING ? FRAME_MEDIAN : STALL), cadence);

      // the snowman: a decoration on a card
      const sn = await watchShow(p, "snowman:day", decorPlaced("snowman"), 30000);
      assert.ok(sn.ok, "the snowman is built");
      assert.deepEqual(sn.ok.bad, [], "on a card, inside the viewport");
      assert.deepEqual(sn.hits, [], "the snowman: nothing in the zone");
      assertScales(sn.scales, "the snowman");

      if (BUNTING.has(s.name)) {
        // 1 Decembrie's lead-up: bunting strung from card to card
        const zn = await watchShow(p, "ziua-nationala-ro:lead", `() => { const d = (${decorPlaced("bunting")})(); return d && d.n >= 2 ? d : null; }`, 60000);
        assert.ok(zn.ok, "bunting on two cards or more");
        assert.deepEqual(zn.ok.bad, [], "the bunting on cards, inside the viewport");
        assert.deepEqual(zn.hits, [], "1 Decembrie: nothing in the zone");
        assertScales(zn.scales, "1 Decembrie");
      }
    }, open(s, { cfg: XMAS, timeout: 150000 }));
  }

  // A known gap (docs/BACKLOG.md, "Technical debt"): the core measures at most 80 cards,
  // the first in page order (core/40-cards.js, perches), so on a screen with
  // more cards in view the last columns get no snow caps and are never
  // platforms. Kept as an expectation that fails today (todo), not skipped.
  for (const s of SCREENS.filter((x) => ["4K", "6K"].includes(x.name))) {
    h.test(`${s.name} full of cards (more than ${CARDS} in view): every card gets its cap`, async (p) => {
      await until(p, () => T.capOpacity() > 0.99, null, 15000);
      const r = await p.evaluate(async () => { await T.until(() => T.match().ok, 4000); return T.match(); });
      assert.ok(r.cards > CARDS, `${r.cards} cards in view`);
      assert.deepEqual({ caps: r.caps, miss: r.miss }, { caps: r.cards, miss: 0 }, `every card capped (${r.cards} cards)`);
    }, { ...open(s, { cfg: XMAS, timeout: 60000 }), query: dashboard(s, true), todo: `the core measures at most ${CARDS} cards` });
  }

  test("a walk keeps its speed at every size; a flyby its crossing time", () => {
    // a filtered run (--test-name-pattern) may run fewer sizes; a full run must have measured all of them
    // Every size's walk and flyby, as programmed: the walk at one speed in px/s, the flyby in about the same time.
    if (!process.execArgv.some((a) => a.startsWith("--test-name-pattern") || a.startsWith("--test-only"))) assert.equal(seen.length, SCREENS.length, `sizes measured: ${seen.map((x) => x.name).join(", ")}`);
    if (seen.length < 2) return;
    const mid = (a) => [...a].sort((x, y) => x - y)[a.length >> 1];
    const walks = seen.map((x) => x.walk), crosses = seen.map((x) => x.cross);
    for (const x of seen) assert.ok(Math.abs(x.walk / mid(walks) - 1) < 0.03, `${x.name}: walk ${x.walk.toFixed(1)} px/s, typical ${mid(walks).toFixed(1)}`);
    for (const x of seen) assert.ok(Math.abs(x.cross / mid(crosses) - 1) < 0.5, `${x.name}: flyby ${x.cross.toFixed(2)} s across, typical ${mid(crosses).toFixed(2)}`);
  });

  // Reduced motion: at every size, nothing plays, nothing is added, nothing runs.
  h.test("reduced motion at every size: no show, no decorations, nothing animated", async (_p, env) => {
    const bad = [];
    for (let i = 0; i < SCREENS.length; i += 2) {
      await Promise.all(SCREENS.slice(i, i + 2).map(async (s) => {
        const p = await openMock(env, open(s, { cfg: XMAS, reduced: true }));
        try {
          await p.waitForTimeout(1500);
          const r = await p.evaluate(async () => {
            const v = await wb.playSeasonal("craciun-ro:day");
            await T.sleep(500);
            return { v, stage: !!T.stage(), decor: !!T.capsEl(), layer: !!T.layer(), running: document.getAnimations().filter((a) => a.playState === "running").length };
          });
          const want = { v: false, stage: false, decor: false, layer: true, running: 0 };
          if (JSON.stringify(r) !== JSON.stringify(want)) bad.push(`${s.name}: ${JSON.stringify(r)}`);
          if (p.errs.length) bad.push(`${s.name}: ${p.errs.join("; ")}`);
        } finally {
          await p.context().close();
        }
      }));
    }
    assert.deepEqual(bad, []);
  }, { viewport: { width: 390, height: 300 }, timeout: 120000 });
});

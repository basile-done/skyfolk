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
import { CARDS, columnsOf, dashboard, basics, christmas, watchShow, decorPlaced, assertScales, assertChristmas, reducedStill } from "./lib/screens.mjs";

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
// Bounds. Frame cadence: the median interval between animation frames
// (headless Chrome paints at about 60 Hz; the bound only catches a sky or
// show that stalls the page at a big size). The walk's and the flyby's
// bounds are in lib/screens.mjs (WALK, CROSS).
const FRAME_MEDIAN = 50;
// What depends on the machine's speed (the frame cadence, how many frames of
// the walk and of the sleigh are seen) is held to the bounds above only on a
// developer machine at full speed. On CI (no GPU, a slower CPU) or under
// SF_CPU_THROTTLE it is reported, and only a stalled page (STALL) or too few
// frames to measure anything fail. The functional checks (cards, the zone,
// sprites, reduced motion, speeds) hold everywhere.
const TIMING = !process.env.CI && CPU_THROTTLE === 1;
const STALL = 1000, FRAMES = TIMING ? { walk: 30, sleigh: 20 } : { walk: 5, sleigh: 3 };

// The dashboard: one section per grid column (dashboard() in lib/screens.mjs);
// a screen full of more than CARDS cards is the known gap checked below.
const open = (s, o = {}) => ({ mode: "window", viewport: { width: s.width, height: s.height }, scale: s.scale, query: dashboard(s), ...o });

const h = harness();
const seen = []; // { name, walk, cross } for the comparison across sizes (cross: 0 when not measured)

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
      // Santa on the cards, the sleigh across the width, the speeds, the zone, the sprites
      assertChristmas(r, s, FRAMES);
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
        const zn = await watchShow(p, "ziua-nationala:lead", `() => { const d = (${decorPlaced("bunting")})(); return d && d.n >= 2 ? d : null; }`, 60000);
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
          const r = await reducedStill(p);
          if (r) bad.push(`${s.name}: ${r}`);
          if (p.errs.length) bad.push(`${s.name}: ${p.errs.join("; ")}`);
        } finally {
          await p.context().close();
        }
      }));
    }
    assert.deepEqual(bad, []);
  }, { viewport: { width: 390, height: 300 }, timeout: 120000 });
});

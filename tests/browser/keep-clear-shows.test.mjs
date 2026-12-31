// The keep-clear zone (core/40-cards.js; docs/DECISIONS.md, "Rules for every
// show") for every show: its main part with a weather card lower on the
// dashboard plays to the end, nothing card-tied below the strip or in the
// top bar, nothing over the strip (scenery fixed to the bottom of the
// screen is fixed: data-sf-fixed). The cases not about one show:
// keep-clear.test.mjs.
// And one row of cards right under the strip (docs/DECISIONS.md, "One row
// of cards right under the strip"): the cards stand in for decorations,
// lowered onto them with their tops on the line; every show's self-test
// part plays to the end with nothing over the line on any frame: what
// grows in a box settles in place, what rises out of one (rise, particles
// in a decoration) stays under the line (#123, #124). Every show is here
// rather than in tv.test.mjs (which checks a few of them on the
// television profile): that file runs six times slower and whole, this
// one is split over the shards by show.
// The CI shards split this file by show, as the conformance files
// (lib/split.mjs): SF_SEASON=<shows> plays only those shows (every show
// with SF_SEASON empty).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { prepareShow as prepare } from "./lib/helpers.mjs";
import { seasonFiles } from "../../dev/build.mjs";
import { splitByShow } from "./lib/split.mjs";

const h = harness();
const { shows: SHOWS } = splitByShow("keep-clear-shows", seasonFiles().map((s) => s.id));

describe("the keep-clear zone, every show", () => {
  for (const id of SHOWS) h.test(`a weather card lower on the dashboard: ${id}'s main part plays to the end, nothing in the zone`, async (p) => {
    await prepare(p, id, "day");
    const r = await p.evaluate(async (id) => {
      const small = sfTest.LOADER.helpers.get("skit"); // a small act: here as it usually ends, in the next test with its rare ending
      if (small) small.SKIT.rare = false;
      const out = { hits: new Map(), samples: 0, low: sfTest.keepClear(wb).floor < Infinity };
      let done = false;
      const pr = wb.playSeasonal(`${id}:day`).then((v) => { done = true; return v; });
      const t0 = performance.now();
      while (!done && performance.now() - t0 < 100000) {
        const s = __rect(wb.shadowRoot.querySelector("ha-card")), zone = { bottom: 56, under: s.top, strip: { left: s.left, top: s.top, right: s.right, bottom: s.bottom } };
        for (const x of sfTest.zoneHits(sfTest.showRects(__rect), zone, innerWidth)) {
          const k = `${x.why}:${x.kind}:${x.name}`;
          if (!out.hits.has(k)) out.hits.set(k, `${k} at ${Math.round(x.l)},${Math.round(x.t)}–${Math.round(x.r)},${Math.round(x.b)} (${Math.round(performance.now() - t0)} ms)`);
        }
        out.samples++;
        await T.sleep(100);
      }
      out.v = done ? await pr : "timeout";
      out.hits = [...out.hits.values()];
      return out;
    }, id);
    assert.ok(r.low, "the shows play above the strip");
    assert.equal(r.v, true, "played to the end");
    assert.ok(r.samples >= 5, `${r.samples} samples`);
    assert.deepEqual(r.hits, [], "nothing in the zone");
  }, { mode: "window", query: { above: "16" }, timeout: 150000 });

  for (const id of SHOWS) h.test(`one row of cards under the strip: nothing of ${id}'s in the keep-clear zone, on any frame`, async (p) => {
    const part = await p.evaluate((id) => (sfTest.season(id).selftest || {}).part || "day", id);
    await prepare(p, id, part);
    const r = await p.evaluate(async ({ id, part }) => {
      sfTest.SHOW.stop();
      const small = sfTest.LOADER.helpers.get("skit");
      if (small) small.SKIT.rare = true;
      const hits = new Map(), seen = new Set();
      let frames = 0, done = false, over = 0, decorated = 0, platformsSeen = 0;
      // the layout's answer, from the core (platforms() on a fresh
      // measurement): the cards stand in whether or not the show decorates
      const standIn = !!sfTest.platforms(sfTest.perches(wb)).standIn;
      const pr = wb.playSeasonal(`${id}:${part}`).then((v) => { done = true; return v; });
      const t0 = performance.now();
      await new Promise((end) => (function f() {
        const rects = sfTest.showRects(__rect), zone = sfTest.keepClear(wb);
        frames++;
        // a show that placed decorations has them on the stand-ins, never on platforms
        if (sfTest.DECOR.list.some((d) => !d.all && !d.weather && d.boxes && d.boxes.size)) {
          decorated++;
          if (!sfTest.DECOR.cards.standIn) platformsSeen++;
        }
        for (const x of rects) seen.add(x.name);
        for (const x of sfTest.zoneHits(rects, zone, innerWidth)) {
          over = Math.max(over, Math.round(zone.bottom - x.t));
          const k = `${x.why}:${x.kind}:${x.name}`;
          if (!hits.has(k)) hits.set(k, `${k} at ${Math.round(x.l)},${Math.round(x.t)}–${Math.round(x.r)},${Math.round(x.b)} (${Math.round(performance.now() - t0)} ms)`);
        }
        if (done || performance.now() - t0 > 100000) return end();
        requestAnimationFrame(f);
      })());
      const v = done ? await pr : "timeout";
      return { v, frames, standIn, decorated, platformsSeen, rows: new Set(T.cards().map((c) => Math.round(c.t))).size, seen: seen.size, hits: [...hits.values()], over };
    }, { id, part });
    console.log(`# ${id} (${r.v === true ? "played" : r.v}), one row of cards: ${r.frames} frames, ${r.seen} things seen, ${r.decorated} frames with decorations; over the line: ${r.over} px at most`);
    assert.equal(r.rows, 1, "one row of cards");
    assert.equal(r.standIn, true, "the cards stand in (no platforms in this layout)");
    assert.equal(r.platformsSeen, 0, `decorations on stand-ins on every frame they show (${r.decorated} frames)`);
    assert.equal(r.v, true, "played to the end");
    assert.deepEqual(r.hits, [], "nothing in the zone, on any frame");
  }, { mode: "window", query: { sections: "4", tiles: "2", stack: "0" }, timeout: 150000 });
});

// The keep-clear zone (core/40-cards.js; docs/DECISIONS.md, "Rules for every
// show") for every show: its main part with a weather card lower on the
// dashboard plays to the end, nothing card-tied below the strip or in the
// top bar, nothing over the strip (scenery fixed to the bottom of the
// screen is fixed: data-sf-fixed). The cases not about one show:
// keep-clear.test.mjs.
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
});

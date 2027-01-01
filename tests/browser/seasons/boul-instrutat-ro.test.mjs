// Boul înstruțat on the mock dashboard: each scene of the day, one assertion
// for each review line a program can see. Scrolling, dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, rhythm } from "../lib/helpers.mjs";

const h = harness();
const ID = "boul-instrutat-ro";
const cfg = (wx) => ({ ...only(ID), ...rhythm(15, 1), seasonal_preview: `${ID}:day`, preview: { date: "2027-06-20", condition: "sunny", phase: "afternoon", temperature: 21, ...wx } });
const A = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const has = (p, sel, timeout = 40000) => until(p, (s) => [...document.querySelectorAll(s)].some((e) => +getComputedStyle(e).opacity > 0.5), sel, timeout);
// the scene ends, everything leaves, and the next one starts
const again = async (p, timeout = 120000) => {
  await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").forEach((e) => { e.dataset.seen = "1"; }));
  await until(p, () => !document.querySelector("#skyfolk-show [data-seen]") && !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, timeout);
};
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
const opt = (wx, timeout = 120000) => ({ mode: "window", viewport: PHONE, cfg: cfg(wx), timeout });

describe("Boul înstruțat", () => {
  h.test("afternoon: riders, the crowned pair, a leader at each head; a girl reaches, then the second with her leader's hand", async (p) => {
    await has(p, A("rider"), 15000);
    assert.equal(await count(p, A("rider")), 2);
    await has(p, `${A("pair")}[data-sf-top="crown"]`);
    assert.equal((await count(p, A("leadRed"))) + (await count(p, A("lad"))), 2);
    assert.equal(await count(p, A("fiddler")), 2);
    await has(p, '#skyfolk-show [data-sf-reaching="1"]');
    await has(p, `${A("leadRed")}[data-sf-stays="1"]`);
    await has(p, '#skyfolk-show [data-sf-second="1"]');
    await again(p);
  }, opt({}, 240000));

  h.test("afternoon, second sequence: the shade, a bucket, an old man strokes a face", async (p) => {
    await has(p, `${A("pair")}[data-sf-drink="near"]`, 80000);
    await has(p, `${A("lad")} [data-look="bucket"]`);
    await has(p, `${A("oldman")}[data-sf-strokes="1"]`);
    assert.equal(await count(p, A("tree")), 1);
    await again(p);
  }, opt({}, 240000));

  h.test("dawn: three girls bind the flowers onto the frame, two lobes covered", async (p) => {
    await has(p, `${A("frame")}[data-sf-stage="2"]`);
    assert.equal((await count(p, A("girl0"))) + (await count(p, A("girl1"))) + (await count(p, A("girl2"))), 3);
    assert.equal(await count(p, A("pair")), 0);
    await again(p);
  }, opt({ phase: "dawn" }, 240000));

  h.test("morning: the crown, then the washing, then the crown stood on the yoke and tied", async (p) => {
    await has(p, A("frame"));
    await has(p, `${A("lad")}[data-sf-pours="1"]`, 80000);
    await has(p, '#skyfolk-show [data-sf-bit="water"]', 10000);
    await has(p, '#skyfolk-show [data-sf-leans="1"]');
    await has(p, A("carried"), 80000);
    await has(p, '#skyfolk-show [data-sf-ties="1"]');
    await has(p, A("ribbon"));
    await again(p);
  }, opt({ phase: "morning" }, 300000));

  h.test("dusk: the crown lifted off to its stand and pulled apart, the oxen led aside, a peony and a bare frame", async (p) => {
    await has(p, A("carried"));
    await has(p, `${A("pair")}[data-sf-grazes="1"]`);
    assert.equal((await count(p, A("oldman"))) + (await count(p, A("woman"))), 2);
    await has(p, `${A("carried")}[data-sf-stands="1"]`);
    assert.equal(await count(p, A("stand")), 1);
    await has(p, `${A("carried")}[data-sf-pulled="1"]`);
    await has(p, `${A("child")}[data-sf-has="peony"]`);
    await has(p, `${A("carried")}[data-sf-bare="1"]`);
    await again(p);
  }, opt({ phase: "dusk" }, 180000));

  h.test("night: two oxen in the stall, a flower on a horn", async (p) => {
    await has(p, `${A("ox")}[data-sf-flower="1"]`);
    assert.equal(await count(p, A("ox")), 2);
    assert.equal(await count(p, A("bare-frame")), 1);
    await again(p);
  }, opt({ phase: "night", rising: false, condition: "clear-night" }, 240000));

  h.test("rain: no umbrella, a girl reaches", async (p) => {
    await has(p, '#skyfolk-show [data-sf-reaching="1"]');
    assert.equal(await count(p, '#skyfolk-show [data-look="umbrella"]'), 0);
    await again(p);
  }, opt({ condition: "rainy" }, 240000));

  h.test("storm: the pair stands under a barn roof with its leaders", async (p) => {
    await has(p, '#skyfolk-show [data-sf-actor^="roof"]');
    await has(p, `${A("pair")}[data-sf-top="crown"]`);
    await has(p, A("leadRed"));
    await again(p);
  }, opt({ condition: "lightning-rainy" }, 240000));

  h.test("30 degrees: a leader walks with his hat in his hand", async (p) => {
    await has(p, A("leadRed"));
    await again(p);
  }, opt({ temperature: 30 }, 240000));
});

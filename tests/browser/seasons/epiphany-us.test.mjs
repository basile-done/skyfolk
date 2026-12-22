// Epiphany in Tarpon Springs on the mock dashboard: the dive (boys in small
// boats, the cross falling, the finder holding it high), the dove, the docks,
// and the sponge boats in the morning. Scrolling, dialogs and teardown: the
// conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "epiphany-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const count = (p, name) => p.locator(actor(name)).count();
const on = (extra) => ({ ...only(ID), preview: { date: "2027-01-06", condition: "sunny", ...extra } });

describe(ID, () => {
  h.test("the afternoon: boys in three boats, the cross falls, they dive, one holds it high", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 6, actor("diver"), 20000);
    assert.equal(await count(p, "row"), 3);
    assert.equal(await count(p, "cross"), 0, "no cross before it is in the air");
    assert.equal(await count(p, "finder"), 0);
    await until(p, (s) => document.querySelector(s), actor("cross"), 15000);
    const high = await p.evaluate((s) => innerHeight - __rect(document.querySelector(s)).bottom, actor("cross"));
    assert.ok(high > 40, `the cross is in the air, ${high} px up`);
    await until(p, (s) => document.querySelector(s), actor("finder"), 20000);
    assert.equal(await count(p, "cross"), 0, "the cross is only in his hand now");
    const water = await p.evaluate(() => { const r = [...document.querySelectorAll("#skyfolk-show .ep-water")].map((e) => __rect(e)); return [r.length, Math.max(...r.map((q) => q.bottom)), r[0].width, innerWidth, innerHeight]; });
    assert.deepEqual(water, [2, water[4], water[3], water[3], water[4]], "water across the bottom of the screen");
  }, { mode: "window", cfg: on({ phase: "afternoon" }), timeout: 90000 });

  h.test("from solar noon: the white dove rises from the young woman's hands", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("dove"), 20000);
    const y = () => p.evaluate((s) => { const e = document.querySelector(s); return e ? __rect(e).top : null; }, actor("dove"));
    const y0 = await y();
    await until(p, ([s, t]) => { const e = document.querySelector(s); return e && __rect(e).top < t - 40; }, [actor("dove"), y0], 10000);
    assert.equal(await count(p, "bearer"), 1);
    assert.equal(await count(p, "cross"), 0);
  }, { mode: "window", cfg: on({ phase: "afternoon", noon: true }), timeout: 90000 });

  h.test("the morning: two sponge boats at the dock, no cross and no divers", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 2, actor("sponge"), 20000);
    assert.equal(await count(p, "folk"), 1);
    assert.equal(await count(p, "diver") + await count(p, "cross") + await count(p, "finder"), 0);
  }, { mode: "window", cfg: on({ phase: "morning" }) });

  h.test("later in the afternoon: food and music on the docks, umbrellas in rain", async (p) => {
    await until(p, (s) => document.querySelector(s), actor("table"), 60000);
    assert.equal(await count(p, "folk"), 4);
    assert.equal(await p.locator('#skyfolk-show [data-look="umbrella"]').count(), 4);
  }, { mode: "window", cfg: on({ phase: "afternoon", condition: "rainy" }), timeout: 120000 });

  h.test("phone width: the three boats fit the screen", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("row"), 20000);
    const r = await p.evaluate((s) => [...document.querySelectorAll(s)].map((e) => { const q = __rect(e); return q.left >= 0 && q.right <= innerWidth; }), actor("row"));
    assert.deepEqual(r, [true, true, true]);
  }, { mode: "window", viewport: PHONE, cfg: on({ phase: "afternoon" }) });
});

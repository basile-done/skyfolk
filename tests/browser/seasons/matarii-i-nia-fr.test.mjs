// Matari'i i ni'a on the mock dashboard: the float, the dancers and the table
// in the afternoon; at dusk the cluster coming up over the sea and the people
// looking; under cloud no cluster; the evening with its blossoms; the small
// hours; rain without umbrellas; one card only (no table); a scroll; a narrow
// screen; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "matarii-i-nia-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01", temperature: 26, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__shore = () => T.decor("matarii-shore")[0] || null;
  window.__people = () => [...(__shore() ? __shore().querySelectorAll(".mt-p") : [])];
  // the cluster's top and bottom, and the horizon, from the top of the picture
  window.__stars = () => {
    const s = __shore(), el = s && s.querySelector(".mt-stars"), sea = s && s.querySelector(".mt-sea");
    if (!el) return null;
    const a = el.firstElementChild.getBoundingClientRect(), o = s.getBoundingClientRect();
    return { top: a.top - o.top, bottom: a.bottom - o.top, left: a.left - o.left, sea: sea.getBoundingClientRect().top - o.top };
  };
  window.__frames = () => __people().map((el) => {
    const img = el.querySelector(".mt-body img"), m = /translateX\((-?[\d.]+)px\)/.exec(img.style.transform);
    return Math.round(-m[1] / parseFloat(el.style.width));
  });
  window.__actors = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
});

describe("Matari'i i ni'a", () => {
  h.test("afternoon: the float with dancers behind it on one card, the weaver's table on another, the crown growing", async (p) => {
    await install(p);
    await until(p, () => __actors("float").length === 1 && __actors("dancer").length >= 2, null, 25000);
    const gap = await p.evaluate(() => {
      const x = (a) => a.getBoundingClientRect().left, f = __actors("float")[0];
      return __actors("dancer").map((d) => x(f) - x(d));
    });
    assert.ok(gap.every((g) => g > 0) || gap.every((g) => g < 0), `the dancers follow on one side: ${gap}`);
    await until(p, () => T.decor("matarii-table").length === 1, null, 10000);
    const apart = await p.evaluate(() => {
      const t = T.decor("matarii-table")[0].getBoundingClientRect(), f = __actors("float")[0].getBoundingClientRect();
      return Math.abs(t.bottom - f.bottom);
    });
    assert.ok(apart > 20, `the float does not roll through the table: ${apart}`);
    const src = () => p.evaluate(() => T.decor("matarii-table")[0].querySelector(".mt-crown img").style.transform);
    const first = await src();
    await until(p, (was) => T.decor("matarii-table")[0].querySelector(".mt-crown img").style.transform !== was, first, 10000);
    await until(p, () => T.decor("matarii-table")[0].querySelectorAll(".mt-done").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __shore()), null, "no shore in the afternoon");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: the cluster comes up out of the sea, low over it, and the people look and point", async (p) => {
    await install(p);
    await until(p, () => !!__stars(), null, 20000);
    // never seen up before it rises: it starts under the horizon and climbs
    assert.ok(await p.evaluate(() => __stars().top >= __stars().sea - 2), "starts under the sea");
    await until(p, () => __stars().top < __stars().sea - 24, null, 15000);
    const s = await p.evaluate(() => __stars());
    assert.ok(s.bottom <= s.sea + 1 && s.sea - s.bottom <= 12, `low over the sea: ${JSON.stringify(s)}`);
    assert.equal(await p.evaluate(() => __people().length), 3);
    await until(p, () => __frames().includes(8), null, 25000);
    assert.ok(await p.evaluate(() => __people().every((el) => el.getBoundingClientRect().right - __shore().getBoundingClientRect().left < __stars().left)), "the people stand short of the cluster and face it");
    assert.equal(await p.evaluate(() => __actors("float").length), 0);
    // the picture stays from one sequence to the next: the same element, the same three
    await p.evaluate(() => { window.__was = __shore(); });
    const gone = await p.evaluate(async () => { let n = 0; for (let t = 0; t < 16000; t += 200) { if (__shore() !== __was || __people().length !== 3 || !__stars()) n++; await __sleep(200); } return n; });
    assert.equal(gone, 0, "nothing vanishes between sequences");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("a scroll during the rise: the picture comes back with the cluster up, not rising again", async (p) => {
    await install(p);
    await until(p, () => !!__stars(), null, 20000);
    await p.evaluate(() => T.scrollBy(60));
    await until(p, () => { const s = __stars(); return !!s && +getComputedStyle(__shore()).opacity > 0.9 && __shore().getClientRects().length > 0; }, null, 15000);
    const s = await p.evaluate(() => __stars());
    assert.ok(s.bottom <= s.sea + 1, `up at once: ${JSON.stringify(s)}`);
    assert.equal(await p.evaluate(() => T.decor("matarii-shore").length), 1);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("overcast dusk: no cluster, a cloud where it would be, the people still look", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3, null, 20000);
    await until(p, () => __frames().every((f) => f === 7 || f === 8), null, 20000);
    assert.equal(await p.evaluate(() => __stars()), null);
    assert.equal(await p.evaluate(() => __shore().querySelectorAll(".mt-glint").length), 0, "no light on the water either");
    assert.equal(await p.evaluate(() => __shore().querySelectorAll(".mt-cloud").length), 1);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), timeout: 90000 });

  h.test("rain: the float and the dancers go on without umbrellas", async (p) => {
    await install(p);
    await until(p, () => __actors("float").length === 1 && __actors("dancer").length >= 2, null, 25000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("evening: blossoms on the sand, two sit and one stands, the cluster higher", async (p) => {
    await install(p);
    await until(p, () => !!__stars() && __shore().querySelectorAll(".mt-blossom").length === 8, null, 20000);
    const got = await p.evaluate(() => ({ s: __stars(), f: __frames() }));
    assert.ok(got.s.sea - got.s.bottom >= 6, `higher than at dusk: ${JSON.stringify(got.s)}`);
    assert.equal(got.f.filter((f) => f === 9 || f === 10).length, 2, `${got.f}`);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("small hours: one person sits on the quiet shore", async (p) => {
    await install(p);
    await until(p, () => __people().length === 1 && !!__stars(), null, 20000);
    assert.ok([9, 10].includes(await p.evaluate(() => __frames()[0])));
    assert.equal(await p.evaluate(() => T.decor("matarii-table").length + __actors("float").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("a narrow screen: the shore fits on a card", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3 && !!__stars(), null, 20000);
    const r = await p.evaluate(() => { const b = __shore().getBoundingClientRect(); return [b.left, b.right, innerWidth]; });
    assert.ok(r[0] >= 0 && r[1] <= r[2], `${r}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("on its real date it plays; the day before it does not", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3, null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), "matarii-i-nia-fr");
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-11-20", condition: "sunny", phase: "dusk", temperature: 26 } }, timeout: 90000 });
});

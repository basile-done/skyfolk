// mummers-us on the mock dashboard: the band and the watchers in the morning;
// the comic behind the band in the afternoon; nobody on the watchers' place
// or over the huge costume; the bottom of the screen without cards;
// the small hours without a child or the tall feather pieces; under the
// awning in the rain; wind, snow, the phone. Scrolling, dialogs, keep-clear
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mummers-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5), sel, timeout);
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
const stand = (p) => until(p, () => T.decor("mm-stand").length === 1, null, 15000);
const PLAYERS = ["banjo", "sax", "accordion"];

describe("mummers-us", () => {
  h.test("morning: two watchers, the three players with their tall feather pieces, nobody across the watchers' place", async (p) => {
    await stand(p);
    assert.equal(await p.evaluate(() => T.decor("mm-stand")[0].querySelectorAll("[data-figure]").length), 2);
    for (const k of PLAYERS) {
      await seen(p, actor(k));
      assert.equal(await count(p, `${actor(k)} [data-look="fan"]`), 1, k);
    }
    assert.equal(await count(p, actor("comic")), 0);
    const over = await p.evaluate(async () => {
      let n = 0;
      for (let t = 0; t < 14000; t += 150) {
        const boxes = [...T.decor("mm-stand")[0].querySelectorAll("[data-figure]")].map((e) => e.getBoundingClientRect());
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
          if (+getComputedStyle(a).opacity < 0.5) continue;
          const r = a.getBoundingClientRect();
          if (boxes.some((b) => r.left < b.right - 4 && r.right > b.left + 4 && r.top < b.bottom - 4 && r.bottom > b.top + 4)) n++;
        }
        await new Promise((res) => setTimeout(res, 150));
      }
      return n;
    });
    assert.equal(over, 0);
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 90000 });

  h.test("afternoon: the comic follows the band; the huge costume stands far off and nobody walks, drops or leaps over it", async (p) => {
    for (const k of [...PLAYERS, "comic"]) await seen(p, actor(k), 30000);
    await until(p, () => T.decor("mm-far").length === 1, null, 15000);
    // 40 s: the rest of this sequence and the next ones, from the other side
    const r = await p.evaluate(async () => {
      let n = 0, samples = 0;
      for (let t = 0; t < 40000; t += 100) {
        const far = T.decor("mm-far")[0];
        if (far) {
          const b = far.getBoundingClientRect();
          samples++;
          for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
            if (+getComputedStyle(a).opacity < 0.5) continue;
            const q = a.getBoundingClientRect();
            if (q.left < b.right - 2 && q.right > b.left + 2 && q.top < b.bottom - 2 && q.bottom > b.top + 2) n++;
          }
        }
        await new Promise((res) => setTimeout(res, 100));
      }
      return { n, samples };
    });
    assert.ok(r.samples > 300, `the huge costume stood throughout: ${JSON.stringify(r)}`);
    assert.equal(r.n, 0, `nobody over the huge costume: ${JSON.stringify(r)}`);
  }, { mode: "window", cfg: cfg("partlycloudy", "afternoon"), timeout: 120000 });

  h.test("no cards: the band walks along the bottom of the screen, one after another", async (p) => {
    for (const k of PLAYERS) await seen(p, actor(k), 30000);
    const r = await p.evaluate(async (names) => {
      const out = { low: true, apart: true };
      for (let t = 0; t < 6000; t += 200) {
        const xs = [];
        for (const k of names) {
          const a = document.querySelector(`#skyfolk-show [data-sf-actor="${k}"]`);
          if (!a || +getComputedStyle(a).opacity < 0.5) continue;
          const q = a.getBoundingClientRect();
          if (q.right < 0 || q.left > innerWidth) continue;
          if (Math.abs(q.bottom - innerHeight) > 6) out.low = false;
          xs.push(q.left);
        }
        xs.sort((a, b) => a - b);
        if (xs.some((x, i) => i && x - xs[i - 1] < 20)) out.apart = false;
        await new Promise((res) => setTimeout(res, 200));
      }
      return out;
    }, PLAYERS);
    assert.deepEqual(r, { low: true, apart: true });
    assert.equal(await p.evaluate(() => T.decor("mm-stand").length), 0, "no card for the watchers");
  }, { mode: "window", cfg: cfg("sunny", "morning"), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("small hours: a rack with two feather pieces, one watcher and no child; the players without them", async (p) => {
    await stand(p);
    await seen(p, actor("banjo"));
    const s = await p.evaluate(() => { const e = T.decor("mm-stand")[0]; return [e.querySelector("[data-rack]").dataset.rack, [...e.querySelectorAll("[data-figure]")].map((f) => f.dataset.figure)]; });
    assert.deepEqual(s, ["2", ["watcher"]]);
    assert.equal(await count(p, `${actor("banjo")} [data-look="fan"]`), 0);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 60000 });

  h.test("rain: the awning with the three players and the comic under it, nobody walking, no watchers", async (p) => {
    await until(p, () => T.decor("mm-cover").length === 1, null, 15000);
    const under = await p.evaluate(() => { const e = T.decor("mm-cover")[0]; return [!!e.querySelector("[data-awning]"), [...e.querySelectorAll("[data-under]")].map((f) => f.dataset.under)]; });
    assert.deepEqual(under, [true, ["banjo", "sax", "accordion", "comic"]]);
    assert.equal(await p.evaluate(() => T.decor("mm-stand").length), 0);
    assert.equal(await count(p, "#skyfolk-show [data-sf-actor]"), 0);
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 60000 });

  h.test("wind: no tall feather pieces, no huge costume; the comic still walks", async (p) => {
    await seen(p, actor("comic"), 30000);
    assert.equal(await count(p, `#skyfolk-show [data-look="fan"]`), 0);
    assert.equal(await p.evaluate(() => T.decor("mm-far").length), 0);
  }, { mode: "window", cfg: cfg("windy", "afternoon"), timeout: 90000 });

  h.test("snow: snow on the caps and the feather pieces", async (p) => {
    await seen(p, actor("banjo"));
    assert.equal(await count(p, `${actor("banjo")} [data-look="snow"]`), 1);
    assert.equal(await count(p, `${actor("banjo")} [data-look="fan-snow"]`), 1);
  }, { mode: "window", cfg: cfg("snowy", "morning", { temperature: -3 }), timeout: 60000 });

  h.test("on a phone: the three players, one watcher", async (p) => {
    await stand(p);
    for (const k of PLAYERS) await seen(p, actor(k), 30000);
    assert.equal(await p.evaluate(() => T.decor("mm-stand")[0].querySelectorAll("[data-figure]").length), 1);
  }, { mode: "window", cfg: cfg("sunny", "morning"), viewport: { width: 390, height: 800 }, timeout: 90000 });

  h.test("on its real date: 1 January 2027", async (p) => {
    await until(p, () => !!(sfTest.SHOW.run && sfTest.SHOW.run.ctx), null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true, "new-year-us": false } }, preview: { date: "2027-01-01", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

// Fronleichnam on the mock dashboard: the sorting table in the lead-up
// (adults in the small hours, the child from the morning), the board
// picture outdoors in the evening, at dawn one carpet on one card growing
// petal by petal under a kneeling hand (tarpaulin in rain), in the morning
// the canopy group crossing the finished carpet, a phone width, the bottom
// edge with no cards, and the real dates.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fronleichnam-de";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 3 && r.bottom <= c.t + 4 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
  window.__step = (pic) => { const w = T.decor("fl-carpet")[0] && T.decor("fl-carpet")[0].querySelector(`[data-pic="${pic}"]`); return w ? +w.dataset.step : null; };
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
});
const seenOnCard = (p, name) => until(p, (n) => __seen(n).some(__onCard), name, 30000);

describe("Fronleichnam", () => {
  h.test("lead, small hours: the sorting table, two adults, nobody small", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-table").length >= 1, null, 20000);
    await seenOnCard(p, "makerW");
    await until(p, () => __seen("makerM").some(__onCard), null, 20000);
    assert.equal(await p.evaluate(() => __seen("child").length), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "night", rising: true }), timeout: 90000 });

  h.test("lead, morning: the child sits plucking at the table", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-table").length >= 1, null, 20000);
    await seenOnCard(p, "child");
    await until(p, () => __seen("makerW").some(__onCard), null, 20000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("lead, evening: the finished picture on boards outdoors", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-boards").length >= 1, null, 20000);
    const f = await p.evaluate(() => __frameOf(T.decor("fl-boards")[0].querySelector("img")));
    assert.equal(f, 2, "the finished board picture");
    await seenOnCard(p, "makerM");
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("day, dawn: one carpet on one card, the first picture grows petal by petal under the hand", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-carpet").length === 1, null, 20000);
    await seenOnCard(p, "makerW");
    const steps = await p.evaluate(async () => {
      const seen = [];
      for (let t = 0; t < 60000; t += 300) {
        const s = __step(0);
        if (s != null && seen[seen.length - 1] !== s) seen.push(s);
        if (s === 4) break;
        await __sleep(300);
      }
      return seen;
    });
    assert.deepEqual(steps, [...new Set(steps)].sort((a, b) => a - b), `steps only rise: ${steps}`);
    assert.equal(steps[steps.length - 1], 4, "one whole picture finished in the first scene");
    assert.ok(steps.length >= 3, `grew in steps: ${steps}`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn" }), timeout: 120000 });

  h.test("day, dawn in rain: the tarpaulin stands over the working end and the picture still grows", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-carpet").length === 1 && !!T.decor("fl-carpet")[0].querySelector("[data-tarp]"), null, 20000);
    await until(p, () => (__step(0) || 0) >= 2, null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dawn" }), timeout: 120000 });

  h.test("day, morning: the canopy group crosses the finished carpet on its card", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-carpet").length === 1, null, 20000);
    await until(p, () => [0, 1, 2, 3].every((i) => __step(i) === 4), null, 20000);
    await seenOnCard(p, "canopy");
    await until(p, () => __seen("serverA").some(__onCard), null, 30000);
    const boxes = await p.evaluate(async () => {
      const r = (n) => { const a = __seen(n)[0]; if (!a) return null; const q = __rect(a); return [Math.round(q.left), Math.round(q.right)]; };
      const t0 = performance.now();
      while (performance.now() - t0 < 30000) {
        const canopy = r("canopy"), server = r("serverA");
        if (canopy && server) return { canopy, server, fol: r("folW") };
        await new Promise((res) => setTimeout(res, 150));
      }
      return null;
    });
    assert.ok(boxes && boxes.canopy && boxes.server, JSON.stringify(boxes));
    const overlap = Math.min(boxes.canopy[1], boxes.server[1]) - Math.max(boxes.canopy[0], boxes.server[0]);
    assert.ok(overlap <= 2, `server clear of the canopy group: ${JSON.stringify(boxes)}`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("day, morning in rain: the crossing goes on, umbrellas behind the canopy", async (p) => {
    await install(p);
    await until(p, () => __seen("canopy").some(__onCard), null, 40000);
    await until(p, () => __seen("folW").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "morning" }), timeout: 120000 });

  h.test("a phone width: the canopy group and one server on the card", async (p) => {
    await install(p);
    await until(p, () => __seen("canopy").some(__onCard), null, 40000);
    await until(p, () => __seen("serverA").some(__onCard), null, 40000);
    assert.equal(await p.evaluate(() => __seen("folW").length + __seen("folM").length + __seen("watchW").length + __seen("watchM").length), 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "sunny", phase: "morning" }), query: { stack: "0" }, timeout: 120000 });

  h.test("no cards: the procession walks the bottom edge, figures apart", async (p) => {
    await install(p);
    await until(p, () => __seen("canopy").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6), null, 40000);
    const apart = await p.evaluate(() => {
      const c = __seen("canopy")[0], s = __seen("serverA")[0];
      if (!c || !s) return false;
      const a = __rect(c), b = __rect(s);
      return Math.min(a.right, b.right) - Math.max(a.left, b.left) <= 2;
    });
    assert.equal(apart, true, "canopy and server apart at the bottom edge");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("on its real dates: 27 May 2027 at dawn lays the carpet, in the morning the procession crosses", async (p) => {
    await until(p, () => { const c = sfTest.SHOW.run && sfTest.SHOW.run.ctx(); return c && c.part === "day"; }, null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", "dawn"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-27", condition: "sunny", phase: "dawn" } }, timeout: 60000 });

  const everPlays = (p, ms) => p.evaluate(async (ms) => {
    const t0 = performance.now();
    while (performance.now() - t0 < ms) {
      if (document.querySelector("#skyfolk-show [data-sf-actor], #skyfolk-show [data-sf-decor]")) return true;
      await new Promise((r) => setTimeout(r, 200));
    }
    return false;
  }, ms);
  for (const [date, phase] of [["2027-05-27", "afternoon"], ["2027-05-27", "night"], ["2027-05-28", "dawn"]]) {
    h.test(`${date} at ${phase}: nothing plays`, async (p) => {
      assert.equal(await everPlays(p, 8000), false);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "sunny", phase } }, timeout: 60000 });
  }
  h.test("26 May 2027 in the morning: the lead day plays", async (p) => {
    assert.equal(await everPlays(p, 20000), true);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-26", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

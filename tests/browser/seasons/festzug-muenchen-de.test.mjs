// festzug-muenchen-de on the mock dashboard: Saturday's parade with the Kindl
// ahead and the wagon behind the teams; the garland hung at dawn; the horse
// led off at dusk; Sunday's column and the flag tossed; the standing groups
// and the wheel; one column on a phone; the walk along the bottom without
// cards; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "festzug-muenchen-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (day, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day${day ? ":2" : ""}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5 && getComputedStyle(a).visibility !== "hidden"), sel, timeout);
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
const standing = (p) => until(p, () => T.decor("fm-group").length === 1 && T.decor("fm-wheel").length === 1, null, 20000);
const morning = cfg(0, "sunny", "morning", { temperature: 17 });

describe("festzug-muenchen-de", () => {
  h.test("Saturday morning: the Kindl ahead, two teams and the garlanded wagon, the wheel turning", async (p) => {
    await standing(p);
    await seen(p, actor("kindl"));
    await seen(p, actor("wagon"));
    assert.equal(await count(p, actor("team")), 2);
    assert.ok(await p.evaluate(() => T.decor("fm-wheel")[0].querySelector("[data-wheel] img").getAnimations().length > 0));
  }, { mode: "window", cfg: morning, timeout: 90000 });

  h.test("the walkers never stand on one another while they are on one card", async (p) => {
    await seen(p, actor("wagon"));
    const worst = await p.evaluate(async () => {
      let worst = 0;
      for (const t0 = performance.now(); performance.now() - t0 < 9000;) {
        const r = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => { const s = getComputedStyle(a); const q = a.getBoundingClientRect(); return +s.opacity > 0.9 && s.visibility !== "hidden" && q.left >= 0 && q.right <= innerWidth; }).map((a) => a.getBoundingClientRect());
        r.forEach((a, i) => r.slice(i + 1).forEach((b) => {
          if (Math.abs(a.bottom - b.bottom) < 2) worst = Math.max(worst, Math.min(a.right, b.right) - Math.max(a.left, b.left));
        }));
        await new Promise((res) => setTimeout(res, 100));
      }
      return worst;
    });
    assert.ok(worst <= 12, `overlap ${worst} px`);
  }, { mode: "window", cfg: morning, timeout: 90000 });

  h.test("Saturday dawn: the wagon stands bare, then a garland is carried over and hung", async (p) => {
    await standing(p);
    const bare = () => { const w = T.decor("fm-group")[0].querySelector('[data-k="wagon"] img'); return w && w.style.transform; };
    await until(p, () => /-1\d\dpx/.test(T.decor("fm-group")[0].querySelector('[data-k="wagon"] img').style.transform), null, 10000);
    const before = await p.evaluate(bare);
    await seen(p, `${actor("man")} [data-look="garland"]`);
    await until(p, (b) => T.decor("fm-group")[0].querySelector('[data-k="wagon"] img').style.transform !== b, before, 30000);
  }, { mode: "window", cfg: cfg(0, "sunny", "dawn", { rising: true, temperature: 13 }), timeout: 90000 });

  h.test("Saturday dusk: the driver leads the horse away and the wagon stays", async (p) => {
    await standing(p);
    await seen(p, actor("horse"));
    await until(p, () => { const g = T.decor("fm-group")[0]; return !g.querySelector('[data-k="horse"]') && !!g.querySelector('[data-k="wagon"]'); }, null, 15000);
  }, { mode: "window", cfg: cfg(0, "partlycloudy", "dusk", { temperature: 15 }), timeout: 90000 });

  h.test("Saturday dusk: the horse led off stays away until it walks back in", async (p) => {
    await standing(p);
    const r = await p.evaluate(async () => {
      const inGroup = () => !!T.decor("fm-group")[0].querySelector('[data-k="horse"]');
      const walking = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="horse"]')].some((a) => { const q = a.getBoundingClientRect(); return getComputedStyle(a).visibility !== "hidden" && q.right > 0 && q.left < innerWidth && q.bottom > 0; });
      let step = 0;
      for (const t0 = performance.now(); performance.now() - t0 < 80000;) {
        const g = inGroup(), w = walking();
        if (step === 0 && w) step = 1; // led off
        else if (step === 1 && !w && !g) step = 2; // gone
        else if (step === 2 && g) return "back in its place without walking in";
        else if (step === 2 && w) step = 3; // walking back
        else if (step === 3 && g) return "ok";
        await new Promise((res) => setTimeout(res, 50));
      }
      return `stuck at step ${step}`;
    });
    assert.equal(r, "ok");
  }, { mode: "window", cfg: cfg(0, "partlycloudy", "dusk", { temperature: 15 }), timeout: 120000 });

  h.test("Saturday morning: the standing team fades out before the parade sets off", async (p) => {
    await standing(p);
    const r = await p.evaluate(async () => {
      const shown = (el) => { let o = 1; for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
      let last = 1;
      for (const t0 = performance.now(); performance.now() - t0 < 40000;) {
        const g = T.decor("fm-group")[0];
        if (!g.querySelector('[data-k="wagon"]')) return last;
        last = shown(g);
        await new Promise((res) => setTimeout(res, 30));
      }
      return -1;
    });
    assert.ok(r >= 0 && r < 0.35, `the group at ${r} just before it went`);
  }, { mode: "window", cfg: morning, timeout: 90000 });

  h.test("Sunday morning: the column, and the flag tossed above its thrower", async (p) => {
    await seen(p, actor("thrower"), 40000);
    assert.ok(await count(p, actor("woman")) >= 1);
    await until(p, () => !!document.querySelector("#skyfolk-show [data-flag]"), null, 40000);
  }, { mode: "window", cfg: cfg(1, "sunny", "morning", { temperature: 17 }), timeout: 120000 });

  h.test("rain on Sunday: the dancers walk under umbrellas, the flag thrower without one", async (p) => {
    await seen(p, `${actor("woman")} [data-look="umbrella"]`, 40000);
    await seen(p, actor("thrower"), 40000);
    assert.equal(await count(p, `${actor("thrower")} [data-look="umbrella"]`), 0);
  }, { mode: "window", cfg: cfg(1, "rainy", "morning", { temperature: 12 }), timeout: 120000 });

  h.test("the small hours: the horse by the stable door and the stableman", async (p) => {
    await standing(p);
    assert.ok(await p.evaluate(() => !!T.decor("fm-group")[0].querySelector('[data-k="horse"]')));
    await seen(p, actor("driver"), 20000);
  }, { mode: "window", cfg: cfg(0, "clear-night", "night", { rising: true, temperature: 12 }), timeout: 90000 });

  h.test("a phone: one team, and the Kindl still ahead", async (p) => {
    await seen(p, actor("kindl"), 40000);
    assert.equal(await count(p, actor("team")), 1);
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: morning, timeout: 120000 });

  h.test("no cards: the parade along the bottom of the screen; no wheel", async (p) => {
    await seen(p, actor("kindl"));
    await seen(p, actor("wagon"));
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].filter((a) => getComputedStyle(a).visibility !== "hidden").every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 10), actor("wagon")));
    assert.equal(await p.evaluate(() => T.decor("fm-wheel").length + T.decor("fm-group").length), 0);
  }, { mode: "window", cfg: morning, query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real date: 16 September 2028", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["germany/regional"], holidays: { [ID]: true } }, preview: { date: "2028-09-16", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

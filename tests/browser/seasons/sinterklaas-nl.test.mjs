// sinterklaas-nl on the mock dashboard: in the small hours the saint rides
// the card tops and the shoes he passes hold the treat; in the morning the
// child takes the treat from a shoe; on the evening of the 5th the sack is
// on the step before the door opens, with nobody near it, and is carried
// in, the rider having crossed another row; in a storm and in the heat
// the saint rides as he is; on the 6th the folded sack, the wrappings and
// the child with the cardboard cat; at 390 px the house and its shoe stand
// on one card.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sinterklaas-nl";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 20000) => until(p, (s) => { const e = document.querySelector(s); return e && +getComputedStyle(e).opacity > 0.5; }, sel, timeout);
const shoeFrames = (p) => p.evaluate(() => [...document.querySelectorAll('[data-sf-decor="schoen"] [data-frame]')].map((e) => +e.dataset.frame));

describe("sinterklaas-nl", () => {
  h.test("the small hours of the lead-up: the saint rides the cards; the shoes he passed hold the treat", async (p) => {
    await until(p, () => T.decor("huis").length === 1 && document.querySelectorAll('[data-sf-decor="schoen"] [data-frame="1"]').length >= 1, null, 20000);
    await seen(p, actor("rider"), 30000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(`${s} [data-look="umbrella"], ${s} [data-look="shades"]`).length, actor("rider")), 0, "nothing of the weather's but his glow");
    await until(p, () => document.querySelectorAll('[data-sf-decor="schoen"] [data-frame="2"]').length >= 1, null, 90000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase, c.rising]; }), ["lead", "night", true]);
  }, { mode: "window", cfg: cfg("lead:3", "clear-night", "night", { rising: true }), timeout: 120000 });

  for (const [what, wx, key, want] of [["a storm", { condition: "lightning-rainy" }, "family", "storm"], ["the heat", { condition: "clear-night", band: "hot", temperature: 31 }, "band", "hot"]]) {
    h.test(`the small hours in ${what}: the saint rides as he is, with his staff and his glow`, async (p) => {
      await until(p, () => !!(sfTest.SHOW.run && sfTest.SHOW.run.ctx), null, 20000);
      assert.equal(await p.evaluate((k) => sfTest.SHOW.run.ctx()[k], key), want);
      await seen(p, actor("rider"), 30000);
      for (let i = 0; i < 4; i++) {
        assert.equal(await p.evaluate((s) => document.querySelectorAll(`${s} [data-look="umbrella"], ${s} [data-look="shades"]`).length, actor("rider")), 0, "the rider as he is");
        await p.waitForTimeout(1500);
      }
    }, { mode: "window", cfg: cfg("lead:3", wx.condition, "night", { rising: true, ...wx }), timeout: 90000 });
  }

  h.test("a lead-up morning: the far rider once, then the child takes the treat from a shoe; the parent in the door", async (p) => {
    await seen(p, actor("rider-far"), 20000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("rider-far")), true, "fixed to the screen");
    await seen(p, actor("kid"), 40000);
    await until(p, () => !!document.querySelector('[data-huis="2"]'), null, 20000);
    await until(p, () => document.querySelectorAll('[data-sf-decor="schoen"] [data-frame="3"]').length >= 1, null, 90000);
    assert.ok((await shoeFrames(p)).every((f) => f === 2 || f === 3), "treat waiting or taken");
  }, { mode: "window", cfg: cfg("lead:4", "sunny", "morning"), timeout: 150000 });

  h.test("the evening of the 5th: the rider crosses another row than the house's; the sack is on the step before the door opens, nobody near it; it is carried in", async (p) => {
    await p.evaluate(() => {
      const log = (window.skRide = { seen: 0, onHouse: 0 });
      const tick = () => {
        const a = document.querySelector('#skyfolk-show [data-sf-actor="rider"]'), home = sfTest.SHOW.run && sfTest.SHOW.run.skHome;
        if (a && home && +getComputedStyle(a).opacity > 0.5) {
          const r = a.getBoundingClientRect(), c = home.getBoundingClientRect(), cx = r.left + r.width / 2;
          log.seen++;
          if (Math.abs(r.bottom - c.top) < 10 && cx > c.left && cx < c.right) log.onHouse++;
        }
        if (!document.querySelector('[data-zak="0"]')) requestAnimationFrame(tick);
      };
      tick();
    });
    const at = await until(p, () => {
      const z = document.querySelector('[data-zak="0"]');
      if (!z) return false;
      const r = z.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      const near = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => {
        const b = a.getBoundingClientRect();
        return +getComputedStyle(a).opacity > 0.5 && b.right > 0 && b.left < innerWidth && Math.hypot(b.left + b.width / 2 - cx, b.top + b.height / 2 - cy) < 60;
      }).length;
      return { door: +document.querySelector("[data-huis]").dataset.huis, near };
    }, null, 90000).then((h) => h.jsonValue());
    assert.equal(at.door, 0, "the door still shut");
    assert.equal(at.near, 0, "nobody by the sack");
    assert.equal(await p.evaluate(() => window.skRide.onHouse), 0, "the rider never on the house's card");
    await until(p, () => !!document.querySelector('[data-huis="4"]'), null, 20000);
    await until(p, (s) => !!document.querySelector(`${s} img[data-look="zak"]`), actor("parent"), 30000);
    await until(p, () => !document.querySelector("[data-zak]"), null, 30000);
  }, { mode: "window", cfg: cfg("day", "partlycloudy", "dusk"), timeout: 150000 });

  h.test("the 6th: the sack folded by the door, wrappings on the cards, the child with the cardboard cat", async (p) => {
    await until(p, () => !!document.querySelector('[data-zak="2"]') && T.decor("gift-wraps").length >= 1, null, 20000);
    await seen(p, actor("kid"), 30000);
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} img[data-look="kat"]`), actor("kid")));
    assert.ok((await shoeFrames(p)).every((f) => f === 0), "the mats bare");
  }, { mode: "window", cfg: cfg("after", "sunny", "morning"), timeout: 90000 });

  h.test("390 px: the house and its shoe stand on one card", async (p) => {
    await until(p, () => T.decor("huis").length === 1 && document.querySelector('[data-sf-decor="schoen"] [data-frame]'), null, 30000);
    const r = await p.evaluate(() => {
      const hb = T.decor("huis")[0].getBoundingClientRect(), shoes = [...document.querySelectorAll('[data-sf-decor="schoen"] [data-frame]')].map((e) => e.getBoundingClientRect());
      return { same: shoes.some((s) => Math.abs(s.bottom - hb.bottom) < 6 && Math.abs(s.left + s.right - hb.left - hb.right) / 2 < 80), n: shoes.length };
    });
    assert.ok(r.same, JSON.stringify(r));
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "cloudy", "dusk"), timeout: 90000 });
});

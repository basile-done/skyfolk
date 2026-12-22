// leonhardifahrt-de on the mock dashboard: the chapel on its hill; in the
// morning the four horses in two pairs and the wagon with its turning wheels
// and the hand; the farmer at the horse in the small hours; the bells ringing
// at the collar at dawn; the whip men cracking in the afternoon, the crack at
// the lash's tip; the blankets in the snow; the climb up the hill's card,
// the hand never in sight without his wagon nor the wagon without its
// horses; the ride along the bottom without cards; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "leonhardifahrt-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5), sel, timeout);
// window.lfMarks(name): the rising marks of a sprite (a bell's ring, a
// whip's crack) on the stage now, their boxes on the screen.
const marks = (p) => p.evaluate((id) => {
  window.lfMarks = (name) => {
    const u = sfTest.season(id).internals.sprites()[name].url;
    return [...document.querySelectorAll("#skyfolk-show > div:not(.a)")].filter((d) => { const i = d.querySelector("img"); return i && i.src === u && +getComputedStyle(d).opacity > 0.2; }).map((d) => d.getBoundingClientRect());
  };
}, ID);

describe("leonhardifahrt-de", () => {
  h.test("morning: the chapel on its hill; two pairs of horses and the wagon seen; its wheels turn", async (p) => {
    await until(p, () => T.decor("lf-hill").length >= 1, null, 15000);
    await seen(p, actor("horses"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("horses")), 2);
    await seen(p, actor("wagon"));
    // the wheel turns: its running keyframes go through more than one angle
    await until(p, (s) => {
      const w = document.querySelector(`${s} [data-look="wheel-rear"]`);
      return !!w && w.getAnimations().some((a) => new Set(a.effect.getKeyframes().map((k) => k.transform)).size > 2);
    }, actor("wagon"), 20000);
    await until(p, (s) => !!document.querySelector(s), actor("hand"), 5000);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 7 }), timeout: 120000 });

  h.test("morning: the wagon climbs the hill solid; the hand only with his wagon, the wagon only with its horses", async (p) => {
    await until(p, () => T.decor("lf-hill").length >= 1, null, 15000);
    const r = await p.evaluate(async () => {
      const op = (el) => (el ? +getComputedStyle(el).opacity : 0), q = (n) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`)];
      let up = 0, handAlone = 0, alone = 0, most = 0, seen = false, last = performance.now();
      for (const t0 = performance.now(); performance.now() - t0 < 45000;) {
        const hill = T.decor("lf-hill")[0], hr = hill && hill.getBoundingClientRect(), w = q("wagon")[0], ow = op(w), oh = op(q("hand")[0]), horses = Math.max(0, ...q("horses").map(op));
        // the wagon's foot over the hill's card top (the box's foot), solid, under the hill
        if (ow > 0.9 && hr) { const b = w.getBoundingClientRect(), cx = (b.left + b.right) / 2; if (cx > hr.left && cx < hr.right) up = Math.max(up, hr.bottom - b.bottom); }
        if (oh > ow + 0.05) handAlone++;
        const now = performance.now();
        alone = ow > 0.5 && horses < 0.05 ? alone + now - last : 0;
        most = Math.max(most, alone);
        last = now;
        if (ow > 0.5) seen = true;
        if (seen && !w) break;
        await new Promise((res) => setTimeout(res, 40));
      }
      return { up, handAlone, most, seen };
    });
    assert.ok(r.seen, "the wagon seen");
    assert.ok(r.up >= 12, `the wagon solid up the hill: ${r.up} px over the card`);
    assert.equal(r.handAlone, 0, "the hand never more in sight than his wagon");
    assert.ok(r.most < 800, `the wagon without its horses for ${Math.round(r.most)} ms`);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 7 }), timeout: 120000 });

  h.test("no cards: the four horses, the wagon and the hand along the bottom of the screen; no hill", async (p) => {
    await seen(p, actor("horses"));
    await seen(p, actor("wagon"));
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), actor("wagon")), "on the bottom edge");
    assert.equal(await p.evaluate(() => T.decor("lf-hill").length), 0);
    await until(p, (s) => !!document.querySelector(s), actor("hand"), 5000);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 7 }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("the small hours: the horse at its place and the farmer with his lantern", async (p) => {
    await until(p, () => T.decor("lf-horse").length === 1, null, 15000);
    await seen(p, actor("farmer"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="lantern"]`), actor("farmer")));
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true, temperature: 2 }), timeout: 90000 });

  h.test("dawn: the bells ring at the horse's collar, not on the card below", async (p) => {
    await until(p, () => T.decor("lf-horse").length === 1, null, 15000);
    // a bell's ring seen within 26 px of the horse's collar (its upper half)
    await marks(p);
    await until(p, () => {
      const b = T.decor("lf-horse")[0], r = b && b.querySelector("[data-horse]").getBoundingClientRect();
      return !!r && window.lfMarks("bell").some((m) => m.left < r.right + 10 && m.right > r.left - 10 && m.bottom > r.top - 26 && m.bottom < r.top + r.height / 2 + 4);
    }, null, 30000);
  }, { mode: "window", cfg: cfg("sunny", "dawn", { rising: true, temperature: 5 }), timeout: 90000 });

  h.test("freezing at night: the horse at its place breathes", async (p) => {
    await until(p, () => T.decor("lf-horse").length === 1, null, 15000);
    // a breath at the horse's head while nobody else is on the cards
    await until(p, (s) => {
      if ([...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.1)) return false;
      const r = T.decor("lf-horse")[0].querySelector("[data-horse]").getBoundingClientRect();
      return [...document.querySelectorAll("#skyfolk-show > .pt")].some((d) => { const q = d.getBoundingClientRect(); return q.left > r.left - 12 && q.right < r.right + 12 && q.top > r.top - 24 && q.bottom < r.top + r.height / 2; });
    }, "#skyfolk-show [data-sf-actor]", 45000);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: false, temperature: -6 }), timeout: 120000 });

  h.test("the afternoon: the whip men crack together, the crack at the lash's tip", async (p) => {
    await seen(p, actor("whip"));
    // frame 9, the lash cracked out, on at least two men at once
    await until(p, (s) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.5 && a.querySelector("img.st").style.transform === `translateX(${-9 * parseFloat(a.style.width)}px)`).length >= 2, actor("whip"), 30000);
    // a crack mark within 16 px of a lash tip (art column 31, row 8: 31 px
    // from the man's centre the way he faces, 19 px under his top)
    await marks(p);
    await until(p, (s) => {
      const tips = [...document.querySelectorAll(s)].map((a) => { const r = a.getBoundingClientRect(), d = /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1; return { x: r.left + r.width / 2 + d * 31, y: r.top + 19 }; });
      return window.lfMarks("crack").some((m) => tips.some((t) => Math.abs((m.left + m.right) / 2 - t.x) < 16 && Math.abs((m.top + m.bottom) / 2 - t.y) < 16));
    }, actor("whip"), 30000);
  }, { mode: "window", cfg: cfg("cloudy", "afternoon", { temperature: 8 }), timeout: 90000 });

  h.test("snow in the morning: the horses under blankets with snow on them, the hill white", async (p) => {
    await seen(p, actor("horses"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="snow"]`), actor("horses")));
    assert.ok(await p.evaluate(([s, id]) => {
      const S = sfTest.season(id).internals.sprites(), blankets = [S.pair_c1.url, S.pair_h1.url];
      return [...document.querySelectorAll(s)].every((a) => blankets.includes(a.querySelector("img.st").src));
    }, [actor("horses"), ID]), "both pairs wear their blankets");
    await until(p, () => T.decor("lf-hill").some((b) => /translateX\(-\d/.test(b.querySelector("img").style.transform)), null, 5000);
  }, { mode: "window", cfg: cfg("snowy", "morning", { temperature: -3 }), timeout: 120000 });

  h.test("on its real date: 6 November 2028", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["germany/regional"], holidays: { [ID]: true } }, preview: { date: "2028-11-06", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

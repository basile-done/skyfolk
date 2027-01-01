// medeltidsveckan-se on the mock dashboard: the wall and the stall; the joust,
// the market, the archery, the raising of the stall, the wall by night; the
// storm's pause, heat; narrow cards and no wide card.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "medeltidsveckan-se";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const run = (condition, phase, o, extra = {}) => ({ mode: "window", cfg: cfg(condition, phase, o), timeout: 260000, ...extra });
const seen = (p, sel, n = 1, timeout = 45000) => until(p, ([s, k]) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.5).length >= k, [sel, n], timeout);
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
// a phone: one column, a card wide enough for the joust (the mock's desktop cards are not)
const phone = { viewport: { width: 390, height: 844 }, query: { demo: "home" } };
// the scene plays to its end and the next one starts
const next = async (p) => {
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 120000);
  await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 60000);
};
// one long window, so that a third sequence comes too
const long = (p) => p.evaluate(() => { window.sfTest.SHOW.MINUTE = 900000; });
// no umbrella, and nothing that is a light carried
const plain = async (p) => assert.equal(await count(p, '#skyfolk-show [data-look="umbrella"], #skyfolk-show .glow'), 0);

describe("medeltidsveckan-se", () => {
  h.test("afternoon: the joust: two riders, a rail between them, the brown horse turns, level lances, an apple", async (p) => {
    await seen(p, actor("blue"));
    await seen(p, actor("green"));
    assert.ok(await count(p, '#skyfolk-show [data-sf-actor="rail"]'));
    assert.equal(await count(p, "[data-wall]"), 1);
    // the brown horse faces the stall (mirrored) for a while
    await until(p, (s) => /-1/.test(document.querySelector(s).querySelector(".fl").style.transform), actor("blue"));
    const frame = (s, f) => until(p, ([s, f]) => { const a = document.querySelector(s), i = a.querySelector("img.st"); return i.style.transform === `translateX(${-f * parseFloat(a.style.width)}px)`; }, [s, f], 45000);
    await frame(actor("blue"), 12); // the lance level
    await frame(actor("blue"), 14); // swung up
    assert.equal(await count(p, `${actor("blue")}, ${actor("green")}`), 2, "both still in the saddle");
    await plain(p);
    await seen(p, `${actor("boy")} [data-look="apple"]`);
    await next(p);
  }, run("sunny", "afternoon", { temperature: 20 }, phone));

  h.test("morning: the market: the hood down to the boy's chin; then archery: an arrow in the centre, nobody between", async (p) => {
    await long(p);
    await until(p, ([s, id]) => { const i = document.querySelector(`${s} img.st`); return !!i && i.src === sfTest.season(id).internals.sprites().boyLow.url; }, [actor("boy"), ID], 45000);
    await seen(p, '#skyfolk-show [data-arrow="3"]', 1, 120000);
    const r = await p.evaluate(([her, target]) => {
      const mid = (e) => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2; };
      const a = mid(document.querySelector(her)), t = mid(document.querySelector(target));
      const between = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((e) => !e.matches(her) && !e.matches(target) && +getComputedStyle(e).opacity > 0.5 && mid(e) > a && mid(e) < t).length;
      const tb = document.querySelector(target).getBoundingClientRect(), ab = document.querySelector('#skyfolk-show [data-arrow="3"]').getBoundingClientRect();
      return { between, tip: ab.right - (tb.left + tb.width / 2) };
    }, [actor("archer"), actor("target")]);
    assert.equal(r.between, 0);
    assert.ok(Math.abs(r.tip) < 8, `the tip is at the centre (${r.tip})`);
    await next(p);
  }, run("sunny", "morning", { temperature: 18 }, { timeout: 330000 }));

  h.test("dawn: a cloth with a man under it, then the stall's roof on its poles", async (p) => {
    await seen(p, `${actor("host")} [data-look="drape"]`);
    await until(p, () => !!T.decor("mv-stall")[0]?.querySelector("[data-roof]"), null, 45000);
    await next(p);
  }, run("sunny", "dawn", { temperature: 14 }));

  h.test("night: an old man by the wall, his hand raised to the stones, no light", async (p) => {
    await seen(p, actor("elder"));
    await until(p, (s) => { const a = document.querySelector(s); return !!a && a.querySelector("img.st").style.transform === `translateX(${-10 * parseFloat(a.style.width)}px)`; }, actor("elder"));
    await plain(p);
    await next(p);
  }, run("clear-night", "night", { temperature: 14 }));

  h.test("rain: oiled cloth on the horses, the knights riding, no umbrella", async (p) => {
    await seen(p, `${actor("blue")} [data-look="rain"]`);
    await seen(p, actor("green"));
    await plain(p);
    await next(p);
  }, run("rainy", "afternoon", { temperature: 14 }, phone));

  h.test("storm: the knights on foot beside their horses, the lances on the ground", async (p) => {
    await seen(p, actor("blue-foot"));
    await seen(p, actor("green-foot"));
    await seen(p, actor("lance"), 2);
    assert.equal(await count(p, `${actor("blue")}, ${actor("green")}`), 0);
    await plain(p);
    await next(p);
  }, run("lightning-rainy", "afternoon", { temperature: 14 }, phone));

  h.test("fog: the lances come before the riders", async (p) => {
    await seen(p, actor("lance-alone"), 2);
    assert.ok(await p.evaluate((s) => +getComputedStyle(document.querySelector(s)).opacity < 0.5, actor("blue")), "the rider still unseen");
    await seen(p, actor("blue"));
    await next(p);
  }, run("fog", "afternoon", { temperature: 12 }, phone));

  h.test("heat: a clay cup at the second sequence, the old man in his flat cap", async (p) => {
    await long(p);
    await seen(p, `${actor("elder")} [data-look="cup"]`, 1, 110000);
    assert.ok(await p.evaluate(([s, id]) => document.querySelector(`${s} img.st`).src === sfTest.season(id).internals.sprites().elder.url, [actor("elder"), ID]));
    await next(p);
  }, run("sunny", "afternoon", { temperature: 28 }, { timeout: 330000 }));

  h.test("cards of 270 px: the archer in the joust's turn, no riders", async (p) => {
    await seen(p, actor("archer"));
    assert.equal(await count(p, `${actor("blue")}, ${actor("green")}`), 0);
    await next(p);
  }, run("sunny", "afternoon", { temperature: 20 }, { viewport: { width: 580, height: 800 }, query: { cols: "2", stack: "0" } }));

  h.test("no wide card: one knight along the bottom, a boy behind", async (p) => {
    await seen(p, actor("boy"));
    assert.equal(await count(p, actor("blue")), 1);
    assert.equal(await count(p, actor("green")), 0);
    const r = await p.evaluate(([a, b]) => [a, b].map((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: (r.left + r.right) / 2, floor: Math.abs(r.bottom - innerHeight) }; }), [actor("blue"), actor("boy")]);
    assert.ok(r[1].x < r[0].x && r.every((k) => k.floor < 8));
    await plain(p);
    await next(p);
  }, run("sunny", "afternoon", { temperature: 20 }, { query: { cols: "4", stack: "0" } }));
});

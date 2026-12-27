// Paște's story on the mock dashboard: Holy Thursday (the pot and the eggs
// turning red, no character), Good Friday (the cozonac rises, no character
// at all), Holy Saturday (the painting, the baked cozonac, the hen), Easter
// night (the light carried home: the church far off, the candles, one lit
// from another, the windows warming; in rain and in wind), Sunday to Tuesday
// (the table, the knocking pair, the lamb or the hen; the hare's presents on
// Sunday morning; umbrellas in the rain, burdock leaves in the heat; no egg
// tucked away on any of them), the afterglow (the nap, then the lamb and the
// hare walk off together), and its real dates.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "paste-ro";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, temperature = 14, rising) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature, ...(rising != null ? { rising } : {}) } });
// In the page: the frame shown by a sprite window (outer div with the frame width, img strip inside).
const FRAME = `(el) => { const img = el.querySelector("img"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(img.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(el.style.width)) : 0; }`;
// The frame each candle shows now (computed, so a running flicker counts): [who, frame].
const candles = (p) => p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-look="candle"]')].map((b) => {
  const img = b.querySelector("img"), m = new DOMMatrix(getComputedStyle(img).transform);
  return [b.closest("[data-sf-actor]").dataset.sfActor, Math.round(-m.m41 / parseFloat(b.style.width))];
}));
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.family, c.phase]; });
const decoData = (p, id) => p.evaluate((id) => { const d = sfTest.DECOR.list.find((x) => x.id === id); return d ? JSON.parse(JSON.stringify(d.data, (k, v) => (v instanceof Element || k === "node" || k === "glint" ? undefined : v))) : null; }, id);
// Two knock: one egg cracks (1), the winner cheers (1), the other looks at the cracked egg (2).
const knocked = (p) => p.waitForFunction((f) => { const b = T.decor("knock")[0]; if (!b) return false; const ev = (0, eval)(f), eggs = [...b.querySelectorAll(".hegg")].map(ev), kids = [...b.querySelectorAll(".kid")].map(ev); return eggs.sort().join() === "0,1" && kids.sort().join() === "1,2"; }, FRAME, { timeout: 25000, polling: 50 });
const pairNow = (p) => p.evaluate(() => sfTest.DECOR.list.find((x) => x.id === "knock").data.pair);
const noHunt = async (p) => assert.equal(await p.evaluate(() => T.decor("hidden-eggs").length + T.decor("hidden-eggs-below").length + document.querySelectorAll("[data-egg-glint]").length), 0, "no egg tucked away");

describe("paste-ro", () => {
  h.test("Holy Thursday: the pot of red dye, eggs appear white and turn red on the cards; no character at all", async (p) => {
    await until(p, () => T.decor("dye-pot").length === 1, null, 15000);
    assert.deepEqual((await ctxNow(p)).slice(0, 2), ["lead", 0]);
    // watch the whole time: nothing walks, flies or plays
    await p.evaluate(() => { T.seenActors = 0; T.watchActors = setInterval(() => { T.seenActors += document.querySelectorAll("#skyfolk-show [data-sf-actor]").length; }, 50); });
    await until(p, () => T.decor("eggs").length >= 2, null, 15000);
    const red0 = await p.evaluate((f) => T.decor("eggs").flatMap((b) => [...b.querySelectorAll(".egg")]).filter((e) => (0, eval)(f)(e) === 2).length, FRAME);
    await p.waitForFunction(([f, n]) => T.decor("eggs").flatMap((b) => [...b.querySelectorAll(".egg")]).filter((e) => (0, eval)(f)(e) === 2).length > n, [FRAME, red0], { timeout: 30000, polling: 100 });
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => { clearInterval(T.watchActors); return T.seenActors; }), 0, "a quiet day: no characters");
  }, { mode: "window", cfg: cfg("lead", "partlycloudy", "afternoon"), timeout: 90000 });

  h.test("Good Friday: the red eggs lie on the cards and the cozonac rises; no pot, no character at all", async (p) => {
    await until(p, () => T.decor("cozonac").length === 1 && T.decor("eggs").length >= 2, null, 15000);
    assert.deepEqual((await ctxNow(p)).slice(0, 2), ["lead", 1]);
    await p.evaluate(() => { T.seenActors = 0; T.watchActors = setInterval(() => { T.seenActors += document.querySelectorAll("#skyfolk-show [data-sf-actor]").length; }, 50); });
    const stage = (await decoData(p, "cozonac")).stage;
    await p.waitForFunction((n) => sfTest.DECOR.list.find((x) => x.id === "cozonac")?.data.stage > n, stage, { timeout: 20000, polling: 100 });
    assert.ok(await p.evaluate((f) => T.decor("eggs").flatMap((b) => [...b.querySelectorAll(".egg")]).every((e) => (0, eval)(f)(e) === 2), FRAME), "all red");
    await p.waitForTimeout(4000);
    assert.equal(await p.evaluate(() => { clearInterval(T.watchActors); return T.seenActors + T.decor("dye-pot").length; }), 0, "a quiet day");
  }, { mode: "window", cfg: cfg("lead:1", "partlycloudy", "afternoon"), timeout: 90000 });

  h.test("Holy Saturday: the grandmother paints an egg at a little table, the child watches; the cozonac is baked; painted eggs on the cards; the hen wanders", async (p) => {
    await until(p, () => T.decor("painting").length === 1 && T.decor("cozonac").length === 1 && T.decor("eggs").length >= 2, null, 15000);
    assert.ok(await p.evaluate(() => { const b = T.decor("painting")[0]; return !!(b.querySelector(".gran") && b.querySelector(".kid") && b.querySelector(".tegg")); }));
    const painted = () => p.evaluate((f) => T.decor("eggs").flatMap((b) => [...b.querySelectorAll(".egg")]).filter((e) => [3, 4, 5].includes((0, eval)(f)(e))).length, FRAME);
    const n0 = await painted();
    await p.waitForFunction((f) => [3, 4, 5].includes((0, eval)(f)(T.decor("painting")[0].querySelector(".tegg"))), FRAME, { timeout: 20000, polling: 50 }); // the pattern on the table egg
    await p.waitForFunction(([f, n]) => T.decor("eggs").flatMap((b) => [...b.querySelectorAll(".egg")]).filter((e) => [3, 4, 5].includes((0, eval)(f)(e))).length > n, [FRAME, n0], { timeout: 20000, polling: 100 });
    assert.ok((await painted()) > n0, "one more painted egg on the cards");
    await until(p, (s) => document.querySelector(s), actor("hen"), 30000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-tied"), actor("hen")), true);
  }, { mode: "window", cfg: cfg("lead:2", "sunny", "morning"), timeout: 90000 });

  h.test("Easter night (Sunday's small hours, after the midnight service): the church far off with a lit window, the houses; three walk home with candles, one is lit from another; a window warms", async (p) => {
    await until(p, () => T.decor("church").length === 1 && T.decor("houses").length >= 1 && T.decor("table").length === 1, null, 15000);
    const lit0 = await p.evaluate(() => sfTest.DECOR.list.find((x) => x.id === "houses").data.spots.filter((s) => s.lit).length);
    assert.ok(lit0 <= 1, `one house at most lit at first: ${lit0}`);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-look="candle"]').length === 3, null, 20000);
    assert.deepEqual((await candles(p)).map(([w]) => w).sort(), ["child", "villager", "villager"]);
    assert.ok((await candles(p)).some(([, f]) => f === 2), "one candle not lit yet");
    await p.waitForFunction(() => [...document.querySelectorAll('#skyfolk-show [data-look="candle"]')].length === 3 && [...document.querySelectorAll('#skyfolk-show [data-look="candle"] img')].every((img) => Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / parseFloat(img.parentNode.parentNode.style.width)) < 2), null, { timeout: 30000, polling: 50 });
    const glows = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-look="candle-light"]')].map((g) => [getComputedStyle(g).animationName, parseFloat(g.style.width)]));
    assert.equal(glows.length, 3);
    for (const [anim, w] of glows) assert.ok(anim === "none" && w <= 30, `a small steady glow: ${anim} ${w}`);
    await p.waitForFunction((n) => sfTest.DECOR.list.find((x) => x.id === "houses")?.data.spots.filter((s) => s.lit).length > n, lit0, { timeout: 40000, polling: 100 });
    assert.ok(await p.evaluate(() => T.decor("houses").some((b) => [...b.querySelectorAll(".warm")].some((w) => w.getAnimations().length || w.style.opacity === "1"))));
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", 6, true), timeout: 90000 });

  h.test("Easter night in the rain: umbrellas, the flames shielded by a cupped hand, the child's in a jam jar", async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-look="candle"]').length === 3, null, 20000);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor] img[data-look="umbrella"]').length === 3, null, 5000);
    const c = await candles(p);
    assert.ok(c.filter(([w]) => w === "child").every(([, f]) => f === 5 || f === 6), `the jar: ${JSON.stringify(c)}`);
    assert.ok(c.filter(([w]) => w === "villager").every(([, f]) => f === 2 || f === 3 || f === 4), `cupped (or not lit yet): ${JSON.stringify(c)}`);
  }, { mode: "window", cfg: cfg("day", "rainy", "night", 8, true), timeout: 60000 });

  h.test("Easter night in the wind: once all are lit, the child's flame goes out on the way and the man lights it again", async (p) => {
    const lit = () => p.waitForFunction(() => { const b = [...document.querySelectorAll('#skyfolk-show [data-look="candle"] img')]; return b.length === 3 && b.every((img) => Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / parseFloat(img.parentNode.parentNode.style.width)) < 2); }, null, { timeout: 30000, polling: 50 });
    await lit();
    await p.waitForFunction(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="child"] [data-look="candle"] img')].some((img) => Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / parseFloat(img.parentNode.parentNode.style.width)) === 2), null, { timeout: 20000, polling: 50 });
    await lit();
  }, { mode: "window", cfg: cfg("day", "windy", "night", 6, true), timeout: 90000 });

  h.test("Holy Saturday's evening, before the light is given: no candles, no church, a quiet night", async (p) => {
    await until(p, () => T.decor("cozonac").length === 1, null, 15000);
    await p.waitForTimeout(6000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="candle"]').length + T.decor("church").length + T.decor("houses").length), 0, "nothing carries a light before midnight");
  }, { mode: "window", cfg: cfg("lead:2", "clear-night", "night", 6, false), timeout: 60000 });

  h.test("Easter Sunday's small hours: the light carried home, the table laid; Sunday evening: no candles, the lamb asleep", async (p) => {
    await until(p, () => T.decor("church").length === 1 && T.decor("table").length === 1, null, 15000);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-look="candle"]').length === 3, null, 20000);
    await p.evaluate(() => { wb.setPreview({ condition: "clear-night", phase: "night", temperature: 6, rising: false }); wb.playSeasonal("paste-ro:day"); });
    await until(p, () => T.decor("lamb-sleep").length === 1, null, 15000);
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="candle"]').length + T.decor("church").length), 0, "nothing carries a light on Sunday evening");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", 6, true), timeout: 90000 });

  h.test("Easter Sunday: the table (cozonac, bowl of red eggs); two children knock eggs, one cracks, the winner cheers; the lamb skips the cards", async (p) => {
    await until(p, () => T.decor("table").length === 1 && T.decor("knock").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => !!(T.decor("table")[0].querySelector(".coz") && T.decor("table")[0].querySelector(".bowl"))));
    assert.equal(await p.evaluate(() => T.decor("knock")[0].querySelectorAll(".kid").length), 2);
    await knocked(p);
    assert.equal(await p.evaluate(() => T.decor("presents").length), 0, "the presents are the morning's");
    await until(p, (s) => document.querySelector(s), actor("lamb"), 30000);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 90000 });

  h.test("Easter Sunday at dawn: the hare hops in with his basket, sets down small presents and is gone; then the eggs are knocked", async (p) => {
    const there = () => p.evaluate(() => sfTest.DECOR.list.find((x) => x.id === "presents")?.data.spots.filter((s) => s.frame >= 0).length);
    await until(p, (s) => document.querySelector(s), actor("hare"), 25000);
    assert.equal(await there(), 0, "nothing there before him");
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' [data-look="pannier"]'), actor("hare")), "the basket on his back");
    await p.waitForFunction(() => sfTest.DECOR.list.find((x) => x.id === "presents")?.data.spots.every((s) => s.frame >= 0), null, { timeout: 40000, polling: 100 });
    await p.waitForFunction((s) => !document.querySelector(s), actor("hare"), { timeout: 20000, polling: 100 });
    await knocked(p);
    await noHunt(p);
  }, { mode: "window", cfg: cfg("day", "sunny", "dawn", 12), timeout: 120000 });

  h.test("Easter Sunday, morning: the presents lie on the cards, no hare; children knock eggs", async (p) => {
    await until(p, () => T.decor("presents").some((b) => b.querySelector(".egg")), null, 15000);
    await knocked(p);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("hare")), false);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", 12), timeout: 90000 });

  h.test("Easter Monday: the grandmother and a child knock eggs by the table, the hen passes; no egg hunt, no hare; at night the table and the lamb asleep", async (p) => {
    await until(p, () => T.decor("table").length === 1 && T.decor("knock").length === 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", 1, "clear", "morning"]);
    assert.equal((await pairNow(p))[0], "elder");
    await knocked(p);
    await until(p, (s) => document.querySelector(s), actor("hen"), 30000);
    await noHunt(p);
    await p.evaluate(() => { wb.setPreview({ condition: "clear-night", phase: "night", temperature: 6 }); wb.playSeasonal("paste-ro:day:1"); });
    await until(p, () => T.decor("lamb-sleep").length === 1 && T.decor("table").length === 1, null, 15000);
    await p.waitForTimeout(3000);
    await noHunt(p);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("hare")), false);
  }, { mode: "window", cfg: cfg("day:1", "sunny", "morning"), timeout: 90000 });

  h.test("Easter Tuesday: eggs are knocked under umbrellas in the rain, under burdock leaves in the heat; no egg hunt", async (p) => {
    await until(p, () => T.decor("knock").length === 1 && T.decor("knock")[0].querySelectorAll('[data-look="umbrella"]').length === 2, null, 20000);
    await knocked(p);
    await noHunt(p);
    await p.evaluate(() => { wb.setPreview({ condition: "sunny", phase: "afternoon", temperature: 34 }); wb.playSeasonal("paste-ro:day:2"); });
    await until(p, () => T.decor("knock").length === 1 && T.decor("knock")[0].querySelectorAll('[data-look="leaf"]').length === 2, null, 20000);
    await noHunt(p);
  }, { mode: "window", cfg: cfg("day:2", "rainy", "afternoon", 11), timeout: 90000 });

  h.test("afterglow, the last day: the empty basket and shells; the hare wakes, and the lamb and the hare walk off together", async (p) => {
    await until(p, () => T.decor("nap").length === 1 && T.decor("eggs").length >= 2, null, 15000);
    assert.ok(await p.evaluate((f) => (0, eval)(f)(T.decor("nap")[0].querySelector(".basket")) === 0, FRAME), "empty");
    await p.waitForFunction(() => !T.decor("nap")[0]?.querySelector(".hare"), null, { timeout: 20000, polling: 100 });
    await until(p, (s) => document.querySelector(s), actor("friends"), 20000);
  }, { mode: "window", cfg: cfg("after:1", "sunny", "morning"), timeout: 90000 });

  h.test("on its real dates (Easter Monday 2027: the second day of the day part)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.partDays]; }), [ID, "day", 1, 3]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-03" } } });
});

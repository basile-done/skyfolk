// Paște's story on the mock dashboard: Good Friday (the pot and the eggs
// turning red, and no character at all), Holy Saturday (the painting, the
// cozonac, the hen), Easter night (the light carried home: the church far
// off, the candles, one lit from another, the windows warming; in rain and
// in wind), Sunday (the table, the knocking pair, the lamb), the
// hunt on Monday and Tuesday by daylight (the eggs family's hidden eggs
// and hunt: by sight; glints at dusk; asleep with glinting eggs at night)
// and weather (rain: eggs under the card bottoms and an umbrella; fog: he
// comes upon them), the afterglow (the nap,
// then the lamb and the hare walk off together), and its real dates.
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
const found = (id) => `sfTest.DECOR.list.find((x) => x.id === "${id}")?.data.spots.filter((s) => s.found).length`;

describe("paste-ro", () => {
  h.test("Good Friday: the pot of red dye, eggs appear white and turn red on the cards; no character at all", async (p) => {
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

  h.test("Holy Saturday: the grandmother paints an egg at a little table, the child watches; the cozonac rises; painted eggs on the cards; the hen wanders", async (p) => {
    await until(p, () => T.decor("painting").length === 1 && T.decor("cozonac").length === 1 && T.decor("eggs").length >= 2, null, 15000);
    assert.ok(await p.evaluate(() => { const b = T.decor("painting")[0]; return !!(b.querySelector(".gran") && b.querySelector(".kid") && b.querySelector(".tegg")); }));
    const painted = () => p.evaluate((f) => T.decor("eggs").flatMap((b) => [...b.querySelectorAll(".egg")]).filter((e) => [3, 4, 5].includes((0, eval)(f)(e))).length, FRAME);
    const n0 = await painted();
    await p.waitForFunction((f) => [3, 4, 5].includes((0, eval)(f)(T.decor("painting")[0].querySelector(".tegg"))), FRAME, { timeout: 20000, polling: 50 }); // the pattern on the table egg
    await p.waitForFunction(([f, n]) => T.decor("eggs").flatMap((b) => [...b.querySelectorAll(".egg")]).filter((e) => [3, 4, 5].includes((0, eval)(f)(e))).length > n, [FRAME, n0], { timeout: 20000, polling: 100 });
    assert.ok((await painted()) > n0, "one more painted egg on the cards");
    await until(p, (s) => document.querySelector(s), actor("hen"), 30000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-tied"), actor("hen")), true);
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "morning"), timeout: 90000 });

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
  }, { mode: "window", cfg: cfg("lead:1", "clear-night", "night", 6, false), timeout: 60000 });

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
    await p.waitForFunction((f) => { const b = T.decor("knock")[0]; if (!b) return false; const ev = (0, eval)(f), eggs = [...b.querySelectorAll(".hegg")].map(ev), kids = [...b.querySelectorAll(".kid")].map(ev); return eggs.sort().join() === "0,1" && kids.sort().join() === "1,2"; }, FRAME, { timeout: 20000, polling: 50 });
    await until(p, (s) => document.querySelector(s), actor("lamb"), 30000);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 90000 });

  h.test("Easter Monday, morning: eggs tucked behind card tops (only a sliver shows); the hare hunts by sight and his basket fills", async (p) => {
    await until(p, () => T.decor("hidden-eggs").length >= 2, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", 1, "clear", "morning"]);
    const sliver = await p.evaluate(() => { const w = T.decor("hidden-eggs")[0].querySelector(".egg"), img = w.querySelector("img"); return [parseFloat(w.style.height), +img.getAttribute("height"), getComputedStyle(w).overflow]; });
    assert.ok(sliver[0] < sliver[1] / 2 && sliver[2] === "hidden", `a sliver: ${sliver}`);
    assert.deepEqual(Object.entries(await decoData(p, "hidden-eggs")).filter(([k]) => k === "hidden" || k === "below"), [["hidden", true], ["below", false]]);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="hidden-eggs"] [data-egg-glint]').length), 0, "by sight: no glint");
    await until(p, (s) => document.querySelector(s + ' [data-look="basket"]'), actor("hare"), 20000);
    await until(p, (s) => document.querySelector(s), actor("egg"), 20000); // an egg pops out
    await p.waitForFunction(`${found("hidden-eggs")} >= 2`, null, { timeout: 30000, polling: 100 });
  }, { mode: "window", cfg: cfg("day:1", "sunny", "morning"), timeout: 90000 });

  h.test("the hunt at dusk: the eggs glint; at night the hare sleeps by his basket and the eggs glint", async (p) => {
    await until(p, () => T.decor("hidden-eggs").length >= 2, null, 15000);
    await until(p, () => T.decor("hidden-eggs").some((b) => b.querySelector("[data-egg-glint]")), null, 10000); // the family's glint
    await p.evaluate(() => { wb.setPreview({ condition: "clear-night", phase: "night", temperature: 6 }); wb.playSeasonal("paste-ro:day:2"); });
    await until(p, () => T.decor("nap").length === 1 && T.decor("hidden-eggs").length >= 2 && !!document.querySelector('[data-sf-decor="hidden-eggs"] [data-egg-glint]'), null, 15000);
    assert.equal(await p.evaluate((f) => (0, eval)(f)(T.decor("nap")[0].querySelector(".hare")), FRAME), 8, "asleep");
    await p.waitForTimeout(4000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("hare")), false, "no hunting at night");
  }, { mode: "window", cfg: cfg("day:2", "partlycloudy", "dusk", 12), timeout: 90000 });

  h.test("the hunt in rain: eggs tucked under the card bottoms; the hare under an umbrella; in fog he comes upon them", async (p) => {
    await until(p, () => T.decor("hidden-eggs-below").length >= 2, null, 15000);
    const under = await p.evaluate(() => { const bottoms = T.deepAll((n) => n.localName === "ha-card").map((e) => __rect(e).bottom); return T.decor("hidden-eggs-below").every((b) => bottoms.some((y) => Math.abs(__rect(b).top - y) < 2)); });
    assert.ok(under, "every box hangs from a card's bottom edge");
    assert.equal((await decoData(p, "hidden-eggs-below")).below, true);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("hare"), 20000);
    await p.evaluate(() => { wb.setPreview({ condition: "fog", phase: "afternoon", temperature: 9 }); wb.playSeasonal("paste-ro:day:1"); });
    await until(p, () => T.decor("hidden-eggs").length >= 2, null, 15000);
    await until(p, (s) => document.querySelector(s), actor("hare"), 20000);
    await p.waitForFunction(`${found("hidden-eggs")} >= 1`, null, { timeout: 40000, polling: 100 });
  }, { mode: "window", cfg: cfg("day:1", "rainy", "afternoon", 11), timeout: 90000 });

  h.test("afterglow, the last day: the full basket and shells; the hare wakes, and the lamb and the hare walk off together", async (p) => {
    await until(p, () => T.decor("nap").length === 1 && T.decor("eggs").length >= 2, null, 15000);
    assert.equal(await p.evaluate((f) => (0, eval)(f)(T.decor("nap")[0].querySelector(".basket")), FRAME), 5, "heaped");
    await p.waitForFunction(() => !T.decor("nap")[0]?.querySelector(".hare"), null, { timeout: 20000, polling: 100 });
    await until(p, (s) => document.querySelector(s), actor("friends"), 20000);
  }, { mode: "window", cfg: cfg("after:1", "sunny", "morning"), timeout: 90000 });

  h.test("on its real dates (Easter Monday 2027: the second day of the day part)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.partDays]; }), [ID, "day", 1, 3]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-03" } } });
});

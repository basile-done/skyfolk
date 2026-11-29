// Paște's story on the mock dashboard: Good Friday (the pot and the eggs
// turning red, and no character at all), Holy Saturday (the painting, the
// cozonac, the hen), Sunday (the table, the knocking pair, the lamb), the
// hunt on Monday and Tuesday by daylight (by sight; glints at dusk; asleep
// with glowing eggs at night) and weather (rain: eggs under the card
// bottoms and an umbrella; fog: bumping into eggs), the afterglow (the nap,
// then the lamb and the hare walk off together), and its real dates.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "paste";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, temperature = 14) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature } });
// In the page: the frame shown by a sprite window (outer div with the frame width, img strip inside).
const FRAME = `(el) => { const img = el.querySelector("img"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(img.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(el.style.width)) : 0; }`;
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.family, c.phase]; });
const decoData = (p, id) => p.evaluate((id) => { const d = sfTest.DECOR.list.find((x) => x.id === id); return d ? JSON.parse(JSON.stringify(d.data, (k, v) => (v instanceof Element || k === "c" || k === "wrap" || k === "node" ? undefined : v))) : null; }, id);

describe("paste", () => {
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
    const sliver = await p.evaluate(() => { const w = T.decor("hidden-eggs")[0].querySelector(".hid"), img = w.querySelector("img"); return [parseFloat(w.style.height), +img.getAttribute("height"), getComputedStyle(w).overflow]; });
    assert.ok(sliver[0] < sliver[1] / 2 && sliver[2] === "hidden", `a sliver: ${sliver}`);
    assert.equal((await decoData(p, "hidden-eggs")).mode.sense, "sight");
    await until(p, (s) => document.querySelector(s + ' [data-look="basket"]'), actor("hare"), 20000);
    await until(p, (s) => document.querySelector(s), actor("egg"), 20000); // an egg pops out
    await p.waitForFunction(() => sfTest.DECOR.list.find((x) => x.id === "hidden-eggs")?.data.found >= 2, null, { timeout: 30000, polling: 100 });
    assert.ok(await p.evaluate(() => sfTest.DECOR.list.find((x) => x.id === "hidden-eggs").data.eggs.filter((e) => e.found).length >= 2));
  }, { mode: "window", cfg: cfg("day:1", "sunny", "morning"), timeout: 90000 });

  h.test("the hunt at dusk: the eggs glint; at night the hare sleeps by his basket and the eggs glow", async (p) => {
    await until(p, () => T.decor("hidden-eggs").length >= 2, null, 15000);
    assert.equal((await decoData(p, "hidden-eggs")).mode.sense, "glint");
    assert.ok(await p.evaluate(() => T.decor("hidden-eggs").some((b) => b.querySelectorAll(":scope > div:not(.hid):not(.glow)").length > 0)), "sparkles");
    await p.evaluate(() => { wb.setPreview({ condition: "clear-night", phase: "night", temperature: 6 }); wb.playSeasonal("paste:day:2"); });
    await until(p, () => T.decor("nap").length === 1 && T.decor("hidden-eggs").length >= 2 && !!document.querySelector('[data-sf-decor="hidden-eggs"] .glow'), null, 15000);
    assert.equal(await p.evaluate((f) => (0, eval)(f)(T.decor("nap")[0].querySelector(".hare")), FRAME), 8, "asleep");
    await p.waitForTimeout(4000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("hare")), false, "no hunting at night");
  }, { mode: "window", cfg: cfg("day:2", "partlycloudy", "dusk", 12), timeout: 90000 });

  h.test("the hunt in rain: eggs tucked under the card bottoms; the hare under an umbrella; in fog he bumps into them", async (p) => {
    await until(p, () => T.decor("hidden-eggs").length >= 2, null, 15000);
    const under = await p.evaluate(() => { const bottoms = T.deepAll((n) => n.localName === "ha-card").map((e) => __rect(e).bottom); return T.decor("hidden-eggs").every((b) => bottoms.some((y) => Math.abs(__rect(b).top - y) < 2)); });
    assert.ok(under, "every box hangs from a card's bottom edge");
    assert.equal((await decoData(p, "hidden-eggs")).under, true);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("hare"), 20000);
    await p.evaluate(() => { wb.setPreview({ condition: "fog", phase: "afternoon", temperature: 9 }); wb.playSeasonal("paste:day:1"); });
    await until(p, () => sfTest.DECOR.list.find((x) => x.id === "hidden-eggs")?.data.mode.sense === "bump", null, 15000);
    await until(p, (s) => document.querySelector(s), actor("hare"), 20000);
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

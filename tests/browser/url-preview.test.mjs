// Preview from the page address (?sf_preview=… / #sf_preview=…) on the mock
// dashboard: season + weather, hash, weather-only, the tag text, precedence
// over the YAML and setPreview(), "force" under reduced motion, remembered
// across a SPA navigation that drops the query, "off", and the self-test
// still owning a sf_selftest page.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "./lib/browser.mjs";
import { SOON, LATER, until } from "./lib/helpers.mjs";

const h = harness();
const OCT = "2026-10-10T12:00:00"; // no holiday near; the mock snows at night, -2 °C
const key = (p) => p.evaluate(() => T.layer().dataset.key);
const tag = (p) => p.evaluate(() => { const t = wb.shadowRoot.querySelector(".p"); return { hidden: t.hidden, text: t.textContent, title: t.title }; });
const pick = (p) => p.evaluate(() => sfTest.SHOW.run && [sfTest.SHOW.run.pick.id, sfTest.SHOW.run.pick.part, sfTest.SHOW.run.pick.dayIndex]);

describe("preview from the page address", () => {
  h.test("query: season + weather + phase + temperature; the window starts ~1.8 s after the card appears", async (p) => {
    assert.match(await key(p), /^rainy\|dusk\|false\|freezing$/);
    assert.deepEqual(await tag(p), { hidden: false, text: "PREVIEW paste:day:0 · rainy · dusk · -5°", title: "PREVIEW paste:day:0 · rainy · dusk · -5°" });
    await p.clock.runFor(1500);
    assert.equal(await p.evaluate(() => !!T.stage()), false, "nothing before 1.8 s");
    await p.clock.runFor(1000);
    await until(p, () => !!T.stage(), null, LATER);
    assert.deepEqual((await pick(p)).slice(0, 2), ["paste", "day"]);
  }, { clock: OCT, mode: "window", query: { sf_preview: "-5,dusk,paste:day:0,rainy" } });

  h.test("hash: #sf_preview=christmas:day,sunny,afternoon", async (p) => {
    assert.match(await key(p), /^sunny\|afternoon\|/);
    assert.equal((await tag(p)).text, "PREVIEW christmas:day · sunny · afternoon");
    await until(p, () => !!sfTest.SHOW.run, null, LATER);
    assert.deepEqual((await pick(p)).slice(0, 2), ["christmas", "day"]);
  }, { mode: "window", hash: "sf_preview=christmas:day,sunny,afternoon" });

  h.test("weather only: the sky is forced, the season comes from the real date", async (p) => {
    assert.match(await key(p), /^fog\|morning\|/);
    assert.equal((await tag(p)).text, "PREVIEW fog · morning");
    assert.equal(await p.evaluate(() => sfTest.urlPreview().season), null);
    // 10 Oct, fog: no holiday and no weather moment (the snowman needs snow).
    await p.clock.runFor(4000);
    assert.equal(await p.evaluate(() => !!T.stage()), false);
  }, { clock: OCT, mode: "window", query: { sf_preview: "fog,morning" } });

  h.test("separate parameters, and a long spec is cut on a phone-wide card (full text on hover)", async (p) => {
    const full = "PREVIEW ziua-nationala:after:1 · lightning-rainy · afternoon · freezing · 2026-12-02";
    assert.deepEqual(await tag(p), { hidden: false, text: full, title: full });
    const r = await p.evaluate(() => {
      const t = wb.shadowRoot.querySelector(".p"), c = wb.shadowRoot.querySelector("ha-card"), a = t.getBoundingClientRect(), b = c.getBoundingClientRect();
      return { cut: t.scrollWidth > t.clientWidth, inside: a.right <= b.right + 0.5, ellipsis: getComputedStyle(t).textOverflow };
    });
    assert.deepEqual(r, { cut: true, inside: true, ellipsis: "ellipsis" });
  }, { viewport: PHONE, mode: "window", query: { sf_season: "ziua-nationala:after:1", sf_weather: "lightning-rainy", sf_phase: "afternoon", sf_band: "freezing", sf_date: "2026-12-02" } });

  h.test("precedence: the URL wins over the YAML preview / seasonal_preview and over setPreview(), key by key", async (p) => {
    assert.match(await key(p), /^fog\|dawn\|/, "URL condition, YAML phase");
    await until(p, () => !!sfTest.SHOW.run, null, LATER);
    assert.equal((await pick(p))[0], "paste", "URL season over seasonal_preview");
    await p.evaluate(() => wb.setPreview({ condition: "hail", phase: "dusk" }));
    assert.match(await key(p), /^fog\|dusk\|/, "URL condition, setPreview phase");
    await p.evaluate(() => wb.clearPreview());
    assert.match(await key(p), /^fog\|dawn\|/);
    assert.equal((await tag(p)).text, "PREVIEW paste:day · fog");
  }, { mode: "window", cfg: { seasonal_preview: "christmas:day", preview: { condition: "rainy", phase: "dawn" } }, query: { sf_preview: "fog,paste:day" } });

  h.test("reduced motion: nothing plays without force", async (p) => {
    await p.clock.runFor(5000);
    assert.equal(await p.evaluate(() => [!!T.stage(), !!sfTest.SHOW.run].join()), "false,false");
  }, { clock: OCT, mode: "window", reduced: true, query: { sf_preview: "christmas:day" } });

  h.test("reduced motion: force plays anyway (this page only)", async (p) => {
    assert.equal(await p.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), true);
    await until(p, () => !!T.stage(), null, LATER);
    assert.equal((await pick(p))[0], "christmas");
    assert.equal((await tag(p)).text, "PREVIEW christmas:day · force");
  }, { mode: "window", reduced: true, query: { sf_preview: "christmas:day,force" } });

  h.test("remembered after a SPA navigation that drops the query; off clears it without a reload", async (p) => {
    await until(p, () => !!sfTest.SHOW.run, null, LATER);
    await p.evaluate(() => {
      history.pushState(null, "", location.pathname + "?mode=window");
      window.dispatchEvent(new Event("location-changed"));
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    assert.equal(await p.evaluate(() => location.search.includes("sf_preview")), false);
    const second = await p.evaluate(() => {
      const c = mock.addCard();
      return new Promise((r) => setTimeout(() => r({ key: T.layer().dataset.key, tag: c.shadowRoot.querySelector(".p").textContent, label: sfTest.urlPreview().label }), 100));
    });
    assert.match(second.key, /^sunny\|afternoon\|/);
    assert.equal(second.tag, "PREVIEW christmas:day · sunny · afternoon");
    assert.equal(second.label, "christmas:day · sunny · afternoon");
    assert.equal((await pick(p))[0], "christmas");
    await p.evaluate(() => { location.hash = "sf_preview=off"; });
    await until(p, () => wb.shadowRoot.querySelector(".p").hidden && /^snowy\|night\|/.test(T.layer().dataset.key), null, SOON);
    assert.equal(await p.evaluate(() => sfTest.urlPreview()), null);
    assert.equal(await p.evaluate(() => mock.cards()[1].shadowRoot.querySelector(".p").hidden), true, "every card");
  }, { mode: "window", query: { sf_preview: "christmas:day,sunny,afternoon" } });

  h.test("sf_selftest owns the page: sf_season picks its season, sf_preview is ignored", async (p) => {
    assert.equal(await p.evaluate(() => sfTest.urlPreview()), null);
    await until(p, () => !!window.skyfolkSelfTest, null, 10000);
    const rep = await p.evaluate(() => window.skyfolkSelfTest);
    assert.equal(rep.season, "christmas");
    assert.deepEqual(rep.checks.filter((c) => c.status === "FAIL").map((c) => `${c.id}: ${c.detail}`), []);
    assert.equal(await p.evaluate(() => sfTest.urlPreview()), null);
  }, { mode: "inner", query: { sf_selftest: "1", sf_season: "christmas", sf_preview: "rainy,dusk" }, timeout: 180000 });
});

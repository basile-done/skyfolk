// Preview from the page address (?sf_preview=… / #sf_preview=…) on the mock
// dashboard: season + weather, hash (with an old id), an entry's id (the
// fixtures build), weather-only, the tag text, precedence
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
    assert.deepEqual(await tag(p), { hidden: false, text: "PREVIEW paste-ro:day:0 · rainy · dusk · -5°", title: "PREVIEW paste-ro:day:0 · rainy · dusk · -5°" });
    await p.clock.runFor(1500);
    assert.equal(await p.evaluate(() => !!T.stage()), false, "nothing before 1.8 s");
    await p.clock.runFor(1000);
    await until(p, () => !!T.stage(), null, LATER);
    assert.deepEqual((await pick(p)).slice(0, 2), ["paste-ro", "day"]);
  }, { clock: OCT, mode: "window", query: { sf_preview: "-5,dusk,paste-ro:day:0,rainy" } });

  h.test("hash, with Crăciun's id from before 0.3.0: #sf_preview=christmas:day:1,sunny,afternoon plays craciun-ro from its own file", async (p) => {
    await until(p, () => !!sfTest.season("craciun-ro"), null, LATER); // the old id is read once Romania's calendar file is in
    assert.match(await key(p), /^sunny\|afternoon\|/);
    assert.equal((await tag(p)).text, "PREVIEW craciun-ro:day:1 · sunny · afternoon");
    await until(p, () => !!sfTest.SHOW.run, null, LATER);
    assert.deepEqual((await pick(p)).slice(0, 2), ["craciun-ro", "day"]);
    assert.equal(await p.evaluate(() => sfTest.season("christmas") === sfTest.season("craciun-ro") && sfTest.season("craciun-ro").loaded), true);
  }, { mode: "window", query: { lazy: "1" }, hash: "sf_preview=christmas:day:1,sunny,afternoon" }); // lazy: no show file loaded before the page asks

  h.test("an entry: #sf_preview=test-sundays-rs:day plays its show's code (test-hello's) from the show's file, with the entry's ctx", async (p) => {
    // (the entry's facts are in Serbia's calendar file, which the card loads
    // for the name the address gives: the address is read again once it is in)
    await until(p, () => sfTest.CALENDARS.complete(), null, LATER);
    assert.equal((await tag(p)).text, "PREVIEW test-sundays-rs:day · sunny · afternoon");
    await until(p, () => !!sfTest.SHOW.run, null, LATER);
    const got = await p.evaluate(() => {
      const r = sfTest.SHOW.run, c = r.ctx(), e = sfTest.season("test-sundays-rs"), s = sfTest.season("test-hello");
      return [r.pick.id, r.pick.part, c.season, c.show, c.entry, c.variant, s.loaded && e.loaded, e.play === s.play];
    });
    assert.deepEqual(got, ["test-sundays-rs", "day", "test-sundays-rs", "test-hello", "test-sundays-rs", "sundays", true, true]);
    await until(p, () => !!document.querySelector('[data-sf-actor="blob"]'), null, LATER); // test-hello's day: the blob walks the cards
    const files = p.asked.filter((u) => /skyfolk-show-/.test(u)).map((u) => /skyfolk-show-[a-z0-9-]+\.js/.exec(u)[0]);
    assert.equal(files.filter((f) => f === "skyfolk-show-test-hello.js").length, 1, "the show's file, once");
    assert.ok(!files.includes("skyfolk-show-test-sundays-rs.js"), "the entry has none");
  }, { mode: "window", query: { lazy: "1", src: "/tests/.build/fixtures/skyfolk.js?v=test" }, hash: "sf_preview=test-sundays-rs:day,sunny,afternoon", onPage: (p) => { p.asked = []; p.on("request", (r) => p.asked.push(r.url())); } });

  h.test("weather only: the sky is forced, the season comes from the real date", async (p) => {
    assert.match(await key(p), /^fog\|morning\|/);
    assert.equal((await tag(p)).text, "PREVIEW fog · morning");
    assert.equal(await p.evaluate(() => sfTest.urlPreview().season), null);
    // 10 Oct, fog: no holiday and no weather moment (the snowman needs snow).
    await p.clock.runFor(4000);
    assert.equal(await p.evaluate(() => !!T.stage()), false);
  }, { clock: OCT, mode: "window", query: { sf_preview: "fog,morning" } });

  h.test("separate parameters, and a long spec is cut on a phone-wide card (full text on hover)", async (p) => {
    const full = "PREVIEW ziua-nationala-ro:after:1 · lightning-rainy · afternoon · freezing · 2026-12-02";
    assert.deepEqual(await tag(p), { hidden: false, text: full, title: full });
    const r = await p.evaluate(() => {
      const t = wb.shadowRoot.querySelector(".p"), c = wb.shadowRoot.querySelector("ha-card"), a = t.getBoundingClientRect(), b = c.getBoundingClientRect();
      return { cut: t.scrollWidth > t.clientWidth, inside: a.right <= b.right + 0.5, ellipsis: getComputedStyle(t).textOverflow };
    });
    assert.deepEqual(r, { cut: true, inside: true, ellipsis: "ellipsis" });
  }, { viewport: PHONE, mode: "window", query: { sf_season: "ziua-nationala-ro:after:1", sf_weather: "lightning-rainy", sf_phase: "afternoon", sf_band: "freezing", sf_date: "2026-12-02" } });

  h.test("precedence: the URL wins over the YAML preview / seasonal_preview and over setPreview(), key by key", async (p) => {
    assert.match(await key(p), /^fog\|dawn\|/, "URL condition, YAML phase");
    await until(p, () => !!sfTest.SHOW.run, null, LATER);
    assert.equal((await pick(p))[0], "paste-ro", "URL season over seasonal_preview");
    await p.evaluate(() => wb.setPreview({ condition: "hail", phase: "dusk" }));
    assert.match(await key(p), /^fog\|dusk\|/, "URL condition, setPreview phase");
    await p.evaluate(() => wb.clearPreview());
    assert.match(await key(p), /^fog\|dawn\|/);
    assert.equal((await tag(p)).text, "PREVIEW paste-ro:day · fog");
  }, { mode: "window", cfg: { seasonal_preview: "craciun-ro:day:1", preview: { condition: "rainy", phase: "dawn" } }, query: { sf_preview: "fog,paste-ro:day" } });

  h.test("reduced motion: nothing plays without force", async (p) => {
    await p.clock.runFor(5000);
    assert.equal(await p.evaluate(() => [!!T.stage(), !!sfTest.SHOW.run].join()), "false,false");
  }, { clock: OCT, mode: "window", reduced: true, query: { sf_preview: "craciun-ro:day:1" } });

  h.test("reduced motion: force plays anyway (this page only)", async (p) => {
    assert.equal(await p.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), true);
    await until(p, () => !!T.stage(), null, LATER);
    assert.equal((await pick(p))[0], "craciun-ro");
    assert.equal((await tag(p)).text, "PREVIEW craciun-ro:day:1 · force");
  }, { mode: "window", reduced: true, query: { sf_preview: "craciun-ro:day:1,force" } });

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
    assert.equal(second.tag, "PREVIEW craciun-ro:day:1 · sunny · afternoon");
    assert.equal(second.label, "craciun-ro:day:1 · sunny · afternoon");
    assert.equal((await pick(p))[0], "craciun-ro");
    await p.evaluate(() => { location.hash = "sf_preview=off"; });
    await until(p, () => wb.shadowRoot.querySelector(".p").hidden && /^snowy\|night\|/.test(T.layer().dataset.key), null, SOON);
    assert.equal(await p.evaluate(() => sfTest.urlPreview()), null);
    assert.equal(await p.evaluate(() => mock.cards()[1].shadowRoot.querySelector(".p").hidden), true, "every card");
  }, { mode: "window", query: { sf_preview: "craciun-ro:day:1,sunny,afternoon" } });

  h.test("sf_selftest owns the page: sf_season picks its season, sf_preview is ignored", async (p) => {
    assert.equal(await p.evaluate(() => sfTest.urlPreview()), null);
    await until(p, () => !!window.skyfolkSelfTest, null, 10000);
    const rep = await p.evaluate(() => window.skyfolkSelfTest);
    assert.equal(rep.season, "craciun-ro");
    assert.deepEqual(rep.checks.filter((c) => c.status === "FAIL").map((c) => `${c.id}: ${c.detail}`), []);
    assert.equal(await p.evaluate(() => sfTest.urlPreview()), null);
  }, { mode: "inner", query: { sf_selftest: "1", sf_season: "craciun-ro", sf_preview: "rainy,dusk" }, timeout: 180000 });
});

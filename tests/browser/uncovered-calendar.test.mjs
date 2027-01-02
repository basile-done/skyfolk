// A home in a country that has no Skyfolk calendar yet (docs/DECISIONS.md,
// "Choosing shows"): Home Assistant's home country DR Congo (CD) or
// Congo-Brazzaville (CG). A card without shows.cultures follows the home's
// calendar, so there none: the sky plays, the everyday shows play, no
// holiday; a new card from the picker writes nothing about the shows; the
// today card says there is no calendar for the country yet (named) and that
// the everyday shows still come, with no instruction; the editor says the
// same and that other calendars can be followed, offers every calendar
// under "Add a calendar" (in the order people are offered them), and the
// holidays of any of them can be followed; Reset all comes back to no
// calendar, not to another country's. Nothing is empty without a line
// saying why, and no page error. A covered home's bare card follows its own
// calendar (Romania's, Germany's). A home with no country set (or one that
// is not a country code) follows no calendar ("this home").
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import { harness, assertNoErrors, snap } from "./lib/browser.mjs";
import { until, LATER, placeToday } from "./lib/helpers.mjs";
import { openEditorPage, editorReady } from "./lib/editor.mjs";

const h = harness();
// 6 December 2026 in the afternoon: Moș Nicolae's day in Romania, a plain
// day for a home that follows no calendar.
const DAY6 = { clock: "2026-12-06T14:00:00" };
// [code, name in these notes, its name as the browser gives it in English]
const COUNTRIES = [["CD", "DR Congo", "Congo - Kinshasa"], ["CG", "Congo-Brazzaville", "Congo - Brazzaville"]];
const ORDER = ["Netherlands", "Germany", "United States", "Romania", "France", "Portugal", "Serbia", "United Kingdom", "Sweden", "Mexico"];

// The editor's mock page (lib/editor.mjs), with a page error failing the test.
const edTest = (name, fn, o = {}) => test(name, { timeout: 120000 }, async () => {
  const p = await openEditorPage(h.env, o);
  try {
    await fn(p);
    assertNoErrors(p);
  } catch (e) {
    await snap(p, `uncovered ${name}`);
    throw e;
  } finally {
    await p.context().close();
  }
});

describe("a covered home: a card without shows.cultures follows the home's own calendar", () => {
  for (const [country, want] of [["RO", ["romania"]], ["DE", ["germany"]], ["US", ["usa"]]]) {
    h.test(`${country}: ${want[0]}, and the picker's stub writes nothing about the shows`, async (p) => {
      const got = await p.evaluate(() => ({ cultures: window.sfTest.culturesOf(window.mock.wb._config), stub: window.sfTest.SkyfolkCard.getStubConfig(window.mock.hass) }));
      assert.deepEqual(got, { cultures: want, stub: { entity: "weather.home" } });
    }, { ...DAY6, query: { country } });
  }
});

for (const [code, name, named] of COUNTRIES) {
  describe(`a home in ${name} (${code}), a country without a Skyfolk calendar`, () => {
    h.test("a card without shows (as the picker's stub leaves it): no calendar, not another country's; the sky and the everyday shows play, no holiday", async (p) => {
      const got = await p.evaluate(() => {
        const stub = window.sfTest.SkyfolkCard.getStubConfig(window.mock.hass);
        const cfg = window.mock.wb._config, on = window.sfTest.SEASONS.filter((s) => window.sfTest.seasonOn(s, cfg));
        const layer = document.getElementById(window.sfTest.ids.LAYER_ID);
        return {
          country: window.mock.hass.config.country, stub, cultures: window.sfTest.culturesOf(cfg),
          holidays: on.filter((s) => !window.sfTest.isEveryday(s)).map((s) => s.id),
          everyday: on.filter((s) => window.sfTest.isEveryday(s)).length, all: window.sfTest.SEASONS.filter((s) => window.sfTest.isEveryday(s)).length,
          sky: !!layer && getComputedStyle(layer).display !== "none" && layer.getBoundingClientRect().width > 0,
          strip: window.mock.wb.shadowRoot.querySelector("ha-card").textContent.trim().length > 0,
        };
      });
      assert.equal(got.country, code);
      assert.deepEqual(got.stub, { entity: "weather.home" }, "nothing about the shows: the card follows its home");
      assert.deepEqual(got.cultures, []);
      assert.deepEqual(got.holidays, [], "no holiday");
      assert.ok(got.everyday > 0 && got.everyday === got.all, "every everyday show is on");
      assert.equal(got.sky, true, "the sky is drawn");
      assert.equal(got.strip, true, "the weather strip shows");
    }, { ...DAY6, query: { country: code } });

    h.test("the today card: its line says there is no calendar for the country yet; its dialog says the everyday shows still come, and what each is; no instruction", async (p) => {
      await placeToday(p);
      assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".s").textContent), `No calendar for ${named} yet`);
      await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
      await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
      const got = await p.evaluate(() => {
        const r = window.today.shadowRoot;
        return { first: r.querySelector(".body p").textContent, text: r.querySelector(".body").textContent, everyday: [...r.querySelectorAll(".show")].map((s) => s.textContent), on: window.sfTest.SEASONS.filter((s) => window.sfTest.isEveryday(s)).length };
      });
      assert.equal(got.first, `Skyfolk has no calendar for ${named} yet, so no holiday plays; the everyday shows still come with their weather.`);
      assert.ok(got.everyday.length > 0 || got.on > 3, "the everyday shows: each when they are few, else those that fit the weather now");
      for (const n of got.everyday) assert.ok(n.length > 120, `${n}: what it is and when it comes`);
      assert.match(got.text, /No holiday today\./);
      assert.doesNotMatch(got.text, /countr|undefined|null|NaN/i);
      assert.doesNotMatch(got.text, /\bedit|editor|select |add a calendar/i, "a status only: no instruction");
      await p.keyboard.press("Escape");
      await until(p, () => !window.today.shadowRoot.querySelector("dialog").open);
    }, { ...DAY6, query: { country: code } });

    h.test("a card written down with no calendar (as 0.3.0's picker left it) says the same", async (p) => {
      await placeToday(p);
      assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".s").textContent), `No calendar for ${named} yet`);
    }, { ...DAY6, query: { country: code }, cfg: { shows: { cultures: [] } } });

    edTest("the editor on a new card: no calendar for the country yet, with a line saying other calendars can be followed, every calendar offered in order, the everyday shows listed and on", async (p) => {
      await p.evaluate(() => window.openEditor({ type: "custom:skyfolk-card", ...window.sfTest.SkyfolkCard.getStubConfig(window.hass) }));
      await editorReady(p);
      const got = await p.evaluate(() => {
        const r = window.ed.shadowRoot, lists = [...r.querySelectorAll(".lists > *")].filter((e) => e.localName.endsWith("show-list")).map((e) => e.shadowRoot);
        const vis = (el) => !!el && !el.hidden && el.getBoundingClientRect().height > 0;
        return {
          label: r.querySelector(".lbl").textContent, hint: vis(r.querySelector(".hint")) ? r.querySelector(".hint").textContent : null,
          heading: r.querySelector(".tc").textContent, cals: r.querySelectorAll(".cals > *").length,
          add: [...r.querySelector(".addsel").options].map((o) => o.textContent), addOn: vis(r.querySelector(".add")) && !r.querySelector(".addsel").disabled,
          holidays: lists[0].querySelectorAll("li:not([hidden])").length, empty: [...lists[0].querySelectorAll("p")].filter(vis).map((x) => x.textContent),
          everyday: [...lists[1].querySelectorAll("li:not([hidden])")].map((li) => li.querySelector("input[type=checkbox]") && li.querySelector("input[type=checkbox]").checked),
          changes: window.changes.length,
        };
      });
      assert.equal(got.label, `No calendar for ${named} yet · 0 holidays on`);
      assert.equal(got.hint, `Skyfolk has no calendar for ${named} yet. You can follow other calendars: add one below to play its holidays; the everyday shows play meanwhile.`);
      assert.deepEqual([got.heading, got.cals], ["Calendars", 0]);
      assert.deepEqual(got.add, ["Add a calendar", ...ORDER]);
      assert.equal(got.addOn, true);
      assert.equal(got.holidays, 0);
      assert.ok(got.empty.includes("No holiday followed yet. Add a calendar above, or choose All calendars."), JSON.stringify(got.empty));
      assert.ok(got.everyday.length > 0 && got.everyday.every(Boolean), "the everyday shows, all on");
      assert.equal(got.changes, 0, "opening writes nothing");
    }, { haform: true, query: { country: code, later: "1" } });

    edTest("the editor: any calendar's holidays can be followed (France, then the United States' national ones), and All calendars lists every holiday; Reset all comes back to no calendar", async (p) => {
      await p.evaluate(() => window.openEditor({ type: "custom:skyfolk-card", ...window.sfTest.SkyfolkCard.getStubConfig(window.hass) }));
      await editorReady(p);
      await p.getByLabel("Add a calendar").selectOption("france");
      assert.deepEqual(await p.evaluate(() => window.changes[window.changes.length - 1].config.shows), { cultures: ["france"] });
      assert.match(await p.evaluate(() => window.ed.shadowRoot.querySelector(".lbl").textContent), /^France · \d+ holidays on$/);
      await p.getByLabel("Add a calendar").selectOption("usa");
      await p.getByRole("button", { name: /^Regional \d+, United States$/ }).click();
      assert.deepEqual(await p.evaluate(() => window.changes[window.changes.length - 1].config.shows), { cultures: ["france", "usa/national"] });
      const listed = await p.evaluate(() => {
        const r = [...window.ed.shadowRoot.querySelectorAll(".lists > *")].find((e) => e.localName.endsWith("show-list")).shadowRoot;
        return { rows: r.querySelectorAll("li:not([hidden])").length };
      });
      assert.ok(listed.rows > 0, "the followed calendars' holidays are listed");
      await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("");
      const all = await p.evaluate(() => {
        const r = [...window.ed.shadowRoot.querySelectorAll(".lists > *")].find((e) => e.localName.endsWith("show-list")).shadowRoot, m = r.querySelector(".more");
        if (m && !m.hidden && m.getAttribute("aria-expanded") !== "true") m.click();
        return { rows: r.querySelectorAll("li:not([hidden])").length, want: window.sfTest.SEASONS.filter((s) => !window.sfTest.isEveryday(s)).length };
      });
      assert.equal(all.rows, all.want, "All calendars: every holiday");
      // Reset all: the home's calendar again, that is none
      await p.evaluate(() => { const d = window.ed.shadowRoot.querySelector(".adv"); d.open = true; });
      await p.getByRole("button", { name: "Reset all", exact: true }).click();
      await p.getByRole("button", { name: "Reset all settings" }).click();
      assert.equal(await p.evaluate(() => window.changes[window.changes.length - 1].config.shows), undefined, "nothing about the shows: the home's calendar, that is none, not another country's");
      assert.equal(await p.evaluate(() => window.ed.shadowRoot.querySelector(".lbl").textContent), `No calendar for ${named} yet · 0 holidays on`);
    }, { haform: true, query: { country: code, later: "1" } });
  });
}

describe("a home with no country set: no calendar", () => {
  const T0 = "No calendar for this home yet";
  for (const [country, what, has] of [["none", "no country set", undefined], ["XYZ", "a country that is not a code", "XYZ"]]) {
    const q = { country };
    h.test(`${what}: a bare card follows no calendar; the today card says so`, async (p) => {
      const got = await p.evaluate(() => ({ country: window.mock.hass.config.country, cultures: window.sfTest.culturesOf(window.mock.wb._config), stub: window.sfTest.SkyfolkCard.getStubConfig(window.mock.hass) }));
      assert.deepEqual(got, { country: has, cultures: [], stub: { entity: "weather.home" } });
      await placeToday(p);
      assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".s").textContent), T0);
      await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
      await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
      assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".body p").textContent), "Skyfolk has no calendar for this home yet, so no holiday plays; the everyday shows still come with their weather.");
    }, { ...DAY6, query: q });

    edTest(`${what}: the editor on a new card says the same`, async (p) => {
      await p.evaluate(() => window.openEditor({ type: "custom:skyfolk-card", ...window.sfTest.SkyfolkCard.getStubConfig(window.hass) }));
      await editorReady(p);
      const got = await p.evaluate(() => ({ label: window.ed.shadowRoot.querySelector(".lbl").textContent, changes: window.changes.length }));
      assert.equal(got.label, `${T0} · 0 holidays on`);
      assert.equal(await p.evaluate(() => window.ed.shadowRoot.querySelector(".hint").textContent), "Skyfolk has no calendar for this home yet. You can follow other calendars: add one below to play its holidays; the everyday shows play meanwhile.");
      assert.equal(got.changes, 0, "opening writes nothing");
    }, { haform: true, query: { ...q, later: "1" } });
  }
});

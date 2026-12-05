// The visual editor in a browser (dev/EDITOR.md, "Tests"): on a mock of Home
// Assistant's card editor (mock/editor.html), the element made the way Home
// Assistant makes it. Two runs: with a stand-in ha-form (the schemas, the
// effective data, one config-changed per change) and without one (the
// editor's own form draws the same schema and works). In both: the search,
// the region chips, check all, the calendars, the label, keyboard use, the
// requests (the editor file once, only after the shell is shown, from the
// card's folder; nothing else), no storage, reduced motion, and nothing left
// behind. Then a preview picked in the editor, on the mock dashboard: one
// window after the dialog has closed, never while it is open. And the dev
// build's editor with its own names.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { harness, assertNoErrors, snap } from "./lib/browser.mjs";
import { until, SOON, LATER, only } from "./lib/helpers.mjs";

const h = harness();
const INSTRUMENT = path.join(path.dirname(fileURLToPath(import.meta.url)), "lib", "instrument.js");

// A page of the mock editor. o: { haform, cfg, query, reduced, src, tag,
// route(context) (to answer the editor file's requests), missing (a 404 in
// the console is expected) }.
async function openEditor(o = {}) {
  const ctx = await h.env.browser.newContext({ viewport: { width: 700, height: 900 }, reducedMotion: o.reduced ? "reduce" : "no-preference" });
  if (o.route) await o.route(ctx);
  const p = await ctx.newPage();
  p.errs = [];
  p.reqs = [];
  p.on("pageerror", (e) => p.errs.push(`pageerror: ${e.message}`));
  p.on("console", (m) => { if (m.type() === "error" && !(o.missing && /Failed to load resource|Failed to fetch dynamically imported module/.test(m.text()))) p.errs.push(`console: ${m.text()}`); });
  p.on("request", (r) => p.reqs.push({ url: r.url(), at: Date.now() }));
  await p.addInitScript({ path: INSTRUMENT });
  const q = new URLSearchParams({ ...(o.haform ? { haform: "1" } : {}), ...(o.cfg ? { cfg: JSON.stringify(o.cfg) } : {}), ...(o.src ? { src: o.src, tag: o.tag } : {}), ...(o.query || {}) });
  await p.goto(`${h.env.url}/tests/browser/mock/editor.html?${q}`);
  await p.waitForFunction(() => window.mockReady === true, null, { timeout: SOON });
  return p;
}
// A test on a fresh editor page; fails on any page error.
const edTest = (name, fn, o = {}) => test(name, { timeout: 120000 }, async () => {
  const p = await openEditor(o);
  try {
    await fn(p);
    assertNoErrors(p);
  } catch (e) {
    await snap(p, `editor ${name}`);
    throw e;
  } finally {
    await p.context().close();
  }
});
// The editor has drawn its forms (ha-form at once; its own after the 2 s wait).
const ready = (p) => until(p, () => {
  const r = window.ed && window.ed.shadowRoot;
  return !!(r && r.querySelector(".ed") && r.querySelector('[data-slot="sky"]').firstElementChild);
}, null, LATER);
// In-page helpers (run inside p.evaluate).
const LIST = () => {
  window.$ed = (s) => window.ed.shadowRoot.querySelector(s);
  window.$list = (i = 0) => window.ed.shadowRoot.querySelectorAll(".lists > *:not([data-slot]):not(h4):not(p)")[i].shadowRoot;
  window.$rows = (i = 0) => [...$list(i).querySelectorAll("li:not([hidden])")].map((li) => li.dataset.id);
  window.$last = () => window.changes[window.changes.length - 1];
  // The build's counts, for any number of calendars: every holiday, those of
  // the default calendar (Romania), the nationwide ones, the everyday shows.
  const H = sfTest.SEASONS.filter((s) => !sfTest.isEveryday(s));
  window.$n = { all: H.length, romania: H.filter((s) => s.cultures.includes("romania")).length, nationwide: H.filter((s) => (s.region || []).includes("nationwide")).length, everyday: sfTest.SEASONS.length - H.length };
};
const counts = (p) => p.evaluate(() => window.$n);
const helpers = (p) => p.evaluate(LIST);

for (const haform of [true, false]) {
  const kind = haform ? "with a stand-in ha-form" : "without ha-form (the editor's own form)";
  describe(`the editor, ${kind}`, () => {
    edTest("opens, draws the sections and writes nothing until something changes", async (p) => {
      await ready(p);
      await helpers(p);
      const got = await p.evaluate(() => ({
        sections: [...$ed(".ed").children].map((c) => c.className),
        label: $ed(".lbl").textContent,
        changes: window.changes.length,
        form: $ed('[data-slot="weather"]').firstElementChild.localName,
        rows: $rows(0).length, everyday: $rows(1),
        also: $ed(".also").hidden, note: $ed(".note").hidden, bad: $ed(".bad").hidden, chips: $list(0).querySelector(".chips").hidden,
      }));
      assert.equal(got.chips, false, "every holiday has a region fact: the chips show");
      assert.deepEqual(got.sections, ["weather", "shows", "sky", "adv", "note"]);
      const n = await counts(p);
      assert.equal(got.label, `Romania · ${n.romania} of ${n.all} holidays · 2 everyday shows`, "only the default calendar's holidays are on");
      assert.equal(got.changes, 0, "opening writes nothing");
      assert.equal(got.form, haform ? "ha-form" : "sf-form");
      assert.equal(got.rows, n.all, "every holiday of every calendar is listed");
      assert.deepEqual([...got.everyday].sort(), ["fireflies", "snowman"]);
      assert.equal(got.also, true);
      assert.equal(got.note, true, "no reduced-motion note on this device");
      assert.equal(got.bad, true);
    }, { haform });

    if (haform) {
      edTest("the schemas and the effective data; a change is one config-changed that bubbles across shadow roots with the whole canonical config", async (p) => {
        await ready(p);
        const got = await p.evaluate(() => Object.fromEntries(["weather", "seasonal", "cultures", "rhythm", "sky", "advanced"].map((s) => [s, { schema: haForm(s).schema, data: haForm(s).data }])));
        assert.deepEqual(got.weather.schema, [{ name: "entity", selector: { entity: { domain: "weather" } } }, { name: "feels_like", selector: { boolean: {} } }]);
        assert.deepEqual(got.weather.data, { entity: "", feels_like: true });
        assert.deepEqual(got.seasonal.schema, [{ name: "seasonal", selector: { boolean: {} } }]);
        const cultures = await p.evaluate(() => Object.entries(sfTest.CULTURES).map(([value, label]) => ({ value, label })));
        assert.deepEqual(cultures[0], { value: "romania", label: "Romania" }, "Romania first");
        // A list while there are few calendars, a dropdown from seven (dev/EDITOR.md).
        assert.deepEqual(got.cultures.schema, [{ name: "cultures", selector: { select: { multiple: true, mode: cultures.length >= 7 ? "dropdown" : "list", options: cultures } } }]);
        assert.deepEqual(got.cultures.data, { cultures: ["romania"] });
        assert.deepEqual(got.rhythm.schema[0].schema.map((f) => [f.name, f.selector.number.min, f.selector.number.max, f.selector.number.mode]), [["seasonal_run", 0.25, 10, "box"], ["seasonal_pause", 0.5, 240, "box"]]);
        assert.deepEqual(got.rhythm.data, { seasonal_run: 0.8, seasonal_pause: 3 });
        assert.deepEqual(got.sky.schema.map((f) => [f.name, f.selector.number.min, f.selector.number.max, f.selector.number.step, f.selector.number.mode]), [["intensity", 0.3, 1.5, 0.05, "slider"], ["band_strength", 0.5, 1.6, 0.05, "slider"], ["phase_strength", 0.3, 1.5, 0.05, "slider"]]);
        assert.deepEqual(got.sky.data, { intensity: 0.8, band_strength: 1, phase_strength: 1 });
        assert.deepEqual(got.advanced.schema, [{ name: "sun", selector: { entity: { domain: "sun" } } }]);
        assert.deepEqual(got.advanced.data, { sun: "sun.sun" });
        // labels and helpers come from the editor's text
        const words = await p.evaluate(() => [haForm("weather").computeLabel({ name: "entity" }, {}), haForm("weather").computeHelper({ name: "entity" }), haForm("sky").computeHelper({ name: "intensity" })]);
        assert.deepEqual(words, ["Weather entity", "Empty: follows the first weather entity (now weather.backyard)", "Speed and strength of the sky's animation, 0.3 to 1.5"]);
        // one change
        await p.evaluate(() => haForm("sky").fire({ intensity: 0.5, band_strength: 1, phase_strength: 1 }));
        const c = await p.evaluate(() => ({ changes: window.changes, leaks: window.leaks }));
        assert.equal(c.changes.length, 1);
        assert.deepEqual(c.changes[0], { config: { type: "custom:skyfolk-card", intensity: 0.5, seasonal_run: 0.8 }, bubbles: true, composed: true });
        assert.deepEqual(c.leaks, [], "the form's own value-changed stays inside the editor");
        // the editor takes the config Home Assistant hands back, and the forms follow
        await p.evaluate(() => window.ed.setConfig(window.changes[0].config));
        assert.deepEqual(await p.evaluate(() => haForm("sky").data), { intensity: 0.5, band_strength: 1, phase_strength: 1 });
        // the entity cleared, the default written back: keys removed
        await p.evaluate(() => haForm("weather").fire({ entity: "weather.home", feels_like: true }));
        await p.evaluate(() => haForm("weather").fire({ entity: undefined, feels_like: true }));
        await p.evaluate(() => haForm("rhythm").fire({ seasonal_run: 1, seasonal_pause: 3 }));
        const last = await p.evaluate(() => window.changes.map((x) => x.config));
        assert.deepEqual(last[1], { type: "custom:skyfolk-card", entity: "weather.home", intensity: 0.5, seasonal_run: 0.8 });
        assert.deepEqual(last[2], { type: "custom:skyfolk-card", intensity: 0.5, seasonal_run: 0.8 });
        assert.deepEqual(last[3], { type: "custom:skyfolk-card", intensity: 0.5 });
        // calendars: none
        await p.evaluate(() => haForm("cultures").fire({ cultures: [] }));
        await helpers(p);
        assert.deepEqual(await p.evaluate(() => [$last().config.shows, $ed(".lbl").textContent]), [{ cultures: [] }, `custom · 0 of ${(await counts(p)).all} holidays · 2 everyday shows`]);
      }, { haform, cfg: { type: "custom:skyfolk-card", seasonal_run: 0.8, intensity: 0.8 } });
    } else {
      edTest("the editor's own form: entity list, switch, slider and calendars work and write the canonical config", async (p) => {
        await ready(p);
        const read = await p.evaluate(() => {
          const r = (slot) => window.ed.shadowRoot.querySelector(`[data-slot="${slot}"] > sf-form`).shadowRoot;
          return {
            entities: [...r("weather").querySelectorAll("select option")].map((o) => o.value),
            suns: [...r("advanced").querySelectorAll("select option")].map((o) => o.value),
            labels: [...r("weather").querySelectorAll("label")].map((l) => l.textContent),
            helper: r("weather").querySelector(".h").textContent,
            range: [...r("sky").querySelectorAll("input[type=range]")].map((i) => [i.dataset.name, i.min, i.max, i.step, i.value]),
            boxes: [...r("rhythm").querySelectorAll("input[type=number]")].map((i) => [i.dataset.name, i.value]),
            cultures: [...r("cultures").querySelectorAll("input[type=checkbox]")].map((i) => [i.value, i.checked]),
          };
        });
        assert.deepEqual(read.entities, ["", "weather.backyard", "weather.home"], "only weather entities, and empty");
        assert.deepEqual(read.suns, ["", "sun.sun"]);
        assert.deepEqual(read.labels, ["Weather entity", "Colour the sky by the \"feels like\" temperature"]);
        assert.equal(read.helper, "Empty: follows the first weather entity (now weather.backyard)");
        assert.deepEqual(read.range, [["intensity", "0.3", "1.5", "0.05", "1"], ["band_strength", "0.5", "1.6", "0.05", "1"], ["phase_strength", "0.3", "1.5", "0.05", "1"]]);
        assert.deepEqual(read.boxes, [["seasonal_run", "1"], ["seasonal_pause", "3"]]);
        assert.deepEqual(read.cultures, await p.evaluate(() => Object.keys(sfTest.CULTURES).map((c) => [c, c === "romania"])), "every calendar, Romania alone ticked");
        const weather = p.locator("sf-form").first();
        await weather.locator("select").selectOption("weather.home");
        await p.getByRole("checkbox", { name: "Colour the sky by the \"feels like\" temperature" }).uncheck();
        await p.getByText("Sky", { exact: true }).click(); // open the collapsed part
        await p.locator('[data-slot="sky"] sf-form input[data-name="intensity"]').fill("0.7");
        await p.locator('[data-slot="sky"] sf-form input[data-name="intensity"]').dispatchEvent("change");
        await p.getByRole("checkbox", { name: "Romania" }).uncheck();
        const changes = await p.evaluate(() => window.changes.map((c) => c.config));
        assert.deepEqual(changes, [
          { type: "custom:skyfolk-card", entity: "weather.home" },
          { type: "custom:skyfolk-card", entity: "weather.home", feels_like: false },
          { type: "custom:skyfolk-card", entity: "weather.home", intensity: 0.7, feels_like: false },
          { type: "custom:skyfolk-card", entity: "weather.home", intensity: 0.7, feels_like: false, shows: { cultures: [] } },
        ]);
        assert.deepEqual(await p.evaluate(() => window.leaks), []);
        await helpers(p);
        assert.equal(await p.evaluate(() => window.ed.shadowRoot.querySelector(".lbl").textContent), `custom · 0 of ${(await counts(p)).all} holidays · 2 everyday shows`);
      }, { haform });
    }

    edTest("the holiday list: search with accents, sort, check all on what is visible, Back to Romania, the label", async (p) => {
      await ready(p);
      await helpers(p);
      const n = await counts(p);
      const search = p.getByRole("searchbox", { name: "Search holidays" });
      await search.fill("SANZ");
      assert.deepEqual(await p.evaluate(() => [$rows(0), $list(0).querySelector(".count").textContent, $list(0).querySelector(".count").getAttribute("aria-live")]), [["sanziene"], `1 of ${n.all} shown`, "polite"]);
      await search.fill("mos nic");
      assert.deepEqual(await p.evaluate(() => $rows(0)), ["mos-nicolae"]);
      await search.fill("sf");
      assert.deepEqual((await p.evaluate(() => $rows(0))).sort(), ["sf-andrei", "sf-ilie", "sf-maria"]);
      await p.getByRole("button", { name: "Uncheck all 3" }).click();
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", shows: { holidays: { "sf-andrei": false, "sf-ilie": false, "sf-maria": false } } });
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.equal(await p.evaluate(() => $ed(".lbl").textContent), `Romania (custom) · ${n.romania - 3} of ${n.all} holidays · 2 everyday shows`);
      assert.equal(await p.evaluate(() => $list(0).querySelectorAll("li:not([hidden]) .chg:not([hidden])").length), 3, "changed rows say so");
      await p.getByRole("button", { name: "Back to Romania" }).click();
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card" });
      await search.fill("");
      // sort by name, then by next date
      await p.getByLabel("Sort").first().selectOption("name");
      const byName = await p.evaluate(() => $rows(0));
      assert.equal(byName[0], "ziua-nationala", "1 Decembrie first by name");
      await p.getByLabel("Sort").first().selectOption("date");
      const byDate = await p.evaluate(() => $rows(0));
      assert.equal(byDate.length, n.all);
      assert.notDeepEqual(byDate, byName);
      // ON NOW and the second line come from the core's calendar
      const row = await p.evaluate(() => { const li = $list(0).querySelector('li[data-id="mos-nicolae"]'); return { line: li.querySelector(".line").textContent, tags: [...li.querySelectorAll(".tag")].map((t) => t.textContent) }; });
      assert.match(row.line, /\d{4} · 2 days before, 2 after$/);
      assert.deepEqual(row.tags, ["Romania"]);
    }, { haform });

    edTest("region chips filter by the region fact (Nationwide first); keyboard and names", async (p) => {
      await ready(p);
      await helpers(p);
      assert.equal(await p.evaluate(() => $list(0).querySelector(".chips").hidden), false);
      const chips = await p.evaluate(() => [...$list(0).querySelectorAll(".chips button")].map((b) => b.textContent));
      assert.deepEqual(chips.slice(0, 2), ["All", "Nationwide"]);
      for (const r of ["Dobrogea", "Maramureș", "Muntenia", "Oltenia", "Transilvania", "Țara Oașului"]) assert.ok(chips.includes(r), r);
      await p.getByRole("button", { name: "Muntenia" }).click();
      assert.deepEqual((await p.evaluate(() => $rows(0))).sort(), ["caloianul", "cucii", "paparuda"], "a holiday kept in several regions is under each");
      assert.equal(await p.evaluate(() => $list(0).querySelector('.chips button[aria-pressed="true"]').textContent), "Muntenia");
      assert.equal(await p.getByRole("button", { name: "Check all 3", exact: true }).count(), 1);
      await p.getByRole("button", { name: "Maramureș" }).click();
      assert.deepEqual((await p.evaluate(() => $rows(0))).sort(), ["sambra-oilor", "tanjaua"]);
      await p.getByRole("button", { name: "Nationwide" }).click();
      const n = await counts(p);
      assert.equal((await p.evaluate(() => $rows(0))).length, n.nationwide);
      await p.getByRole("button", { name: "All", exact: true }).click();
      assert.equal((await p.evaluate(() => $rows(0))).length, n.all);
      // every checkbox has the show's name and a description, and works from the keyboard
      const box = p.getByRole("checkbox", { name: "Moș Nicolae" });
      assert.equal(await box.count(), 1);
      assert.match(await box.evaluate((b) => b.getRootNode().getElementById(b.getAttribute("aria-describedby")).textContent), /2 days before/);
      await box.focus();
      await p.keyboard.press("Space");
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { holidays: { "mos-nicolae": false } });
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.equal(await box.evaluate((b) => b.getRootNode().activeElement === b), true, "the focus stays on the checkbox");
      await p.keyboard.press("Space");
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card" });
      for (const name of ["Snowman", "Sânziene", "1 Decembrie"]) assert.equal(await p.getByRole("checkbox", { name }).count(), 1, name);
    }, { haform });

    edTest("the editor file is requested once, only after the shell is shown, from the card's folder; nothing else; no storage; nothing left behind", async (p) => {
      // The requests are timed by this process (p.reqs), so the start is too:
      // the page's Date.now() runs on the browser's own clock, a few ms apart.
      const t0 = Date.now();
      const before = p.reqs.filter((r) => /editor\.js/.test(r.url)).length;
      assert.equal(before, 0, "not requested while the shell is not on the page");
      assert.equal(await p.evaluate(() => !!customElements.get("skyfolk-card").getConfigElement()), true);
      assert.equal(p.reqs.filter((r) => /editor\.js/.test(r.url)).length, 0, "getConfigElement() alone requests nothing");
      const base = await p.evaluate(() => [document.querySelectorAll("*").length, document.head.children.length, [...__L].filter((e) => e.t === window || e.t === document || e.t === document.documentElement || e.t === document.body).length]);
      await p.evaluate(() => window.openEditor());
      await ready(p);
      await p.evaluate(() => { window.ed.remove(); window.openEditor(); });
      await ready(p);
      const eds = p.reqs.filter((r) => /editor\.js/.test(r.url));
      assert.deepEqual(eds.map((r) => new URL(r.url).pathname + new URL(r.url).search), ["/tests/.build/skyfolk-editor.js?v=test"], "once per page, next to the card, with its query string");
      assert.ok(eds[0].at >= t0);
      const other = p.reqs.filter((r) => !/\/tests\/browser\/mock\/editor\.html|\/tests\/\.build\/skyfolk(-editor)?\.js\?v=test$|^data:/.test(r.url));
      assert.deepEqual(other.map((r) => r.url), [], "no other request");
      assert.deepEqual(await p.evaluate(() => window.__S), [], "no storage");
      // removing the editor leaves no element, style or page listener
      await p.evaluate(() => window.ed.remove());
      const after = await p.evaluate(() => [document.querySelectorAll("*").length, document.head.children.length, [...__L].filter((e) => e.t === window || e.t === document || e.t === document.documentElement || e.t === document.body).length]);
      assert.deepEqual(after, base);
    }, { haform, query: { later: "1" } });

    if (haform) edTest("number boxes take what is typed, key by key, and are not rewritten while typing (Home Assistant's field fires on every key)", async (p) => {
      await ready(p);
      await helpers(p);
      await p.getByText("Rhythm", { exact: true }).click();
      const run = p.locator('[data-slot="rhythm"] ha-form input[data-name="seasonal_run"]');
      const pause = p.locator('[data-slot="rhythm"] ha-form input[data-name="seasonal_pause"]');
      assert.equal(await run.inputValue(), "1");
      await run.click();
      await run.press("Control+a");
      await run.pressSequentially("0.5");
      assert.equal(await run.inputValue(), "0.5", "the field reads what was typed");
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", seasonal_run: 0.5 });
      // emptied to type a new number: it stays empty while the user types
      await pause.click();
      await pause.press("End");
      await pause.press("Backspace");
      assert.equal(await pause.inputValue(), "", "not refilled with the default");
      await pause.pressSequentially("10");
      assert.equal(await pause.inputValue(), "10");
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", seasonal_run: 0.5, seasonal_pause: 10 });
      // something out of range changes nothing; on leaving the field it shows the configuration again
      await run.click();
      await run.press("Control+a");
      await run.pressSequentially("0");
      assert.equal(await run.inputValue(), "0");
      await p.keyboard.press("Tab");
      await p.getByRole("searchbox", { name: "Search holidays" }).click();
      await until(p, () => window.ed.shadowRoot.querySelector('[data-slot="rhythm"] ha-form').shadowRoot.querySelector('[data-name="seasonal_run"]').value === "0.5");
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", seasonal_run: 0.5, seasonal_pause: 10 });
    }, { haform });

    edTest("reduced motion: the note says so and the preview buttons stay on (the preview forces motion)", async (p) => {
      await ready(p);
      await helpers(p);
      const got = await p.evaluate(() => ({ note: !$ed(".note").hidden, text: $ed(".note").textContent, pv: [...$list(0).querySelectorAll(".pv"), ...$list(1).querySelectorAll(".pv")].map((b) => b.disabled) }));
      assert.equal(got.note, true);
      assert.match(got.text, /Animations are turned off on this device \(reduced motion\).*preview still plays, with motion forced/);
      const n = await counts(p);
      assert.ok(got.pv.length === n.all + n.everyday && got.pv.every((d) => !d));
    }, { haform, reduced: true });
  });
}

describe("the editor, other cases", () => {
  edTest("a shows part written by hand in a form the editor does not know: one line, the lists hidden, other options still work", async (p) => {
    await ready(p);
    await helpers(p);
    assert.deepEqual(await p.evaluate(() => [$ed(".bad").hidden, $ed(".bad").textContent, $ed(".lists").hidden, $ed(".lbl").textContent]), [false, "This part was written by hand in a form the editor does not know; edit it in YAML.", true, ""]);
    await p.evaluate(() => haForm("sky").fire({ intensity: 0.5, band_strength: 1, phase_strength: 1 }));
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", intensity: 0.5, shows: { holidays: { christmas: "no" } }, bands: { cold: 5 } });
    assert.equal(await p.evaluate(() => $ed(".also").textContent), "Also set in YAML: bands");
  }, { haform: true, cfg: { type: "custom:skyfolk-card", shows: { holidays: { christmas: "no" } }, bands: { cold: 5 } } });

  edTest("the region chips list the regions of the calendars ticked; a chip that leaves goes back to All", async (p) => {
    await ready(p);
    await helpers(p);
    const chips = () => p.evaluate(() => [...$list(0).querySelectorAll(".chips button")].map((b) => b.textContent));
    assert.ok((await chips()).includes("Maramureș"), "Romania (no shows.cultures): its regions");
    await p.getByRole("button", { name: "Maramureș" }).click();
    await p.evaluate(() => window.ed.setConfig({ type: "custom:skyfolk-card", shows: { cultures: ["france"] } }));
    assert.deepEqual(await chips(), ["All", "Nationwide"], "France: its holidays name no region yet");
    const n = await counts(p);
    assert.equal((await p.evaluate(() => $rows(0))).length, n.all, "the chosen region left with Romania: the list shows All again");
    assert.equal(await p.evaluate(() => $list(0).querySelector('.chips button[aria-pressed="true"]').textContent), "All");
  }, { haform: true });

  edTest("a weather entity that is set but missing, and an unavailable sun entity: each says what is wrong", async (p) => {
    const warn = () => p.evaluate(() => [...window.ed.shadowRoot.querySelectorAll(".weather .warn")].map((w) => (w.hidden ? null : w.textContent)));
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "sun.sun": { entity_id: "sun.sun", state: "unavailable", attributes: {} } } }; window.openEditor(); });
    await ready(p);
    const [nw, ns] = await warn();
    assert.match(nw, /^The weather entity weather\.gone was not found.*"Weather unavailable"/);
    assert.match(ns, /^The sun entity \(sun\.sun\) is unavailable right now.*home's location/);
    assert.doesNotMatch(ns, /integration is missing/);
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "weather.gone": { entity_id: "weather.gone", state: "sunny", attributes: {} }, "sun.sun": { entity_id: "sun.sun", state: "above_horizon", attributes: { elevation: 20, rising: true } } } }; window.ed.hass = window.hass; });
    assert.deepEqual(await warn(), [null, null]);
  }, { haform: true, cfg: { type: "custom:skyfolk-card", entity: "weather.gone" } });

  edTest("no sun.sun and no weather entity: a warning for each, saying how to add it; gone once they are there", async (p) => {
    const warn = () => p.evaluate(() => [...window.ed.shadowRoot.querySelectorAll(".weather .warn")].map((w) => (w.hidden ? null : w.textContent)));
    await p.evaluate(() => { window.hass = { ...window.hass, states: { "sensor.temperature": window.hass.states["sensor.temperature"] } }; window.openEditor(); });
    await ready(p);
    const [nw, ns] = await warn();
    assert.match(nw, /^No weather entity found\..*clear sky.*Settings, Devices & services, Add integration/);
    assert.match(ns, /^No sun entity \(sun\.sun\) found.*Settings, Devices & services, Add integration, Sun\.$/);
    const box = await p.evaluate(() => { const b = window.ed.shadowRoot.querySelector(".weather .warn").getBoundingClientRect(); return b.width > 0 && b.height > 0; });
    assert.equal(box, true, "seen in the Weather section");
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "weather.home": { entity_id: "weather.home", state: "sunny", attributes: { temperature: 12 } } } }; window.ed.hass = window.hass; });
    assert.deepEqual((await warn()).map((w) => w && w.slice(0, 12)), [null, "No sun entit"], "the weather entity came: its warning goes");
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "sun.sun": { entity_id: "sun.sun", state: "above_horizon", attributes: { elevation: 20, rising: true } } } }; window.ed.hass = window.hass; });
    assert.deepEqual(await warn(), [null, null]);
    assert.deepEqual(await p.evaluate(() => window.changes.length), 0, "a warning writes nothing");
  }, { haform: true, query: { later: "1" } });

  edTest("Shows off: the lists greyed and the previews off, with the reason", async (p) => {
    await ready(p);
    await helpers(p);
    const got = await p.evaluate(() => {
      const li = $list(0).querySelector("li"), pv = li.querySelector(".pv"), why = li.querySelector(".why");
      return { off: $ed(".shows").classList.contains("off"), disabled: [...$list(0).querySelectorAll("input[type=checkbox]")].every((b) => b.disabled), pv: pv.disabled, why: [why.hidden, why.textContent, why.getBoundingClientRect().width > 0, pv.getAttribute("aria-describedby") === why.id], cultures: haForm("cultures").disabled, box: haForm("cultures").shadowRoot.querySelector("input").disabled, now: $list(0).querySelectorAll(".now:not([hidden])").length, up: [$ed(".agenda").childElementCount, $ed(".upn").textContent] };
    });
    assert.deepEqual(got, { off: true, disabled: true, pv: true, why: [false, "Shows are switched off.", true, true], cultures: true, box: true, now: 0, up: [0, "Shows are switched off."] }, "a disabled ▶ says why in visible words beside it");
  }, { haform: true, cfg: { type: "custom:skyfolk-card", seasonal: false } });

  edTest("shows that share a day: ON NOW on each, the \"they take turns\" note, and Coming up from the core's agenda", async (p) => {
    await ready(p);
    await helpers(p);
    const look = () => p.evaluate(() => {
      const row = (id) => $list(0).querySelector(`li[data-id="${id}"]`);
      return {
        now: [...$list(0).querySelectorAll("li")].filter((li) => !li.querySelector(".now").hidden).map((li) => li.dataset.id).sort(),
        note: row("opt-martie").querySelector(".line").textContent.split(" · ").pop(),
        why: row("opt-martie").querySelector(".why").hidden,
        summary: $ed(".up summary").textContent,
        up: [...$ed(".agenda").children].map((li) => li.lastChild.textContent),
      };
    });
    const a = await look();
    assert.deepEqual(a.now, ["martisor", "opt-martie"], "ON NOW marks every show that takes turns today");
    assert.equal(a.note, "shares its day with Mărțișor: they take turns");
    assert.equal(a.why, true, "an enabled ▶ has no reason beside it");
    assert.equal(a.summary, "Coming up (the next 30 days)");
    assert.equal(a.up[0], "Mărțișor and 8 Martie take turns · behind it: Maslenița (lead-up)");
    assert.ok(a.up.length > 2);
    // Mărțișor unticked: 8 Martie plays alone, the note and Coming up follow at once
    await p.evaluate(() => { const b = $list(0).querySelector('li[data-id="martisor"] input'); b.click(); window.ed.setConfig($last().config); });
    const b = await look();
    assert.deepEqual(b.now, ["opt-martie"]);
    assert.notEqual(b.note, a.note);
    assert.match(b.up[0], /^8 Martie · behind it: Maslenița \(lead-up\)$/);
    assert.ok(b.up.every((t) => !/Mărțișor/.test(t)), "only the ticked shows");
  }, { haform: true, route: (ctx) => ctx.clock.setFixedTime(new Date(2027, 2, 8, 12)) });

  edTest("the dev build's editor uses its own names and file", async (p) => {
    await ready(p);
    const got = await p.evaluate(() => ({ shell: window.ed.localName, list: [...window.ed.shadowRoot.querySelectorAll("*")].find((e) => e.localName.endsWith("show-list")).localName, form: window.ed.shadowRoot.querySelector('[data-slot="sky"]').firstElementChild.localName }));
    assert.deepEqual(got, { shell: "skyfolk-card-dev-editor", list: "sf-dev-show-list", form: "sf-dev-form" });
    assert.deepEqual(p.reqs.filter((r) => /editor\.js/.test(r.url)).map((r) => new URL(r.url).pathname), ["/tests/.build/dev/skyfolk-dev-editor.js"]);
  }, { src: "/tests/.build/dev/skyfolk-dev.js?v=test", tag: "skyfolk-card-dev" });
});

describe("the editor file missing or of another version (served by the test server)", () => {
  const EDITOR_FILE = "**/tests/.build/skyfolk-editor.js*";
  // a card on the editor page: it still draws
  const addCard = (p) => p.evaluate(() => { const c = document.createElement("skyfolk-card"); c.setConfig({}); c.hass = window.hass; document.body.append(c); return !!c.shadowRoot.querySelector(".t").textContent && !!document.getElementById("skyfolk-layer"); });
  const message = (p) => until(p, () => /could not be loaded|another version/.test((window.ed.shadowRoot && window.ed.shadowRoot.textContent) || ""), null, LATER).then(() => p.evaluate(() => window.ed.shadowRoot.textContent));
  let n = 0;
  edTest("missing: the message, the card unaffected; the next opening asks again at another address and works", async (p) => {
    assert.match(await message(p), /The editor could not be loaded \(skyfolk-editor\.js should sit next to the card\)\. The card itself is not affected; use the code editor\./);
    assert.equal(await addCard(p), true);
    await p.evaluate(() => { window.ed.remove(); window.openEditor(); });
    await ready(p);
    const urls = p.reqs.filter((r) => /editor\.js/.test(r.url)).map((r) => new URL(r.url).search);
    assert.deepEqual(urls, ["?v=test", "?v=test&sf_retry=1"]);
  }, { haform: true, missing: true, route: (ctx) => { n = 0; return ctx.route(EDITOR_FILE, (r) => (n++ === 0 ? r.fulfill({ status: 404, body: "" }) : r.continue())); } });
  edTest("another version: asked once more at another address, then a plain message", async (p) => {
    assert.match(await message(p), /The editor is from another version: reload the page \(a manual install: bump \?v= in the resource first\)\./);
    assert.deepEqual(p.reqs.filter((r) => /editor\.js/.test(r.url)).map((r) => new URL(r.url).search), ["?v=test", "?v=test&sf_retry=1"]);
    assert.equal(await addCard(p), true);
  }, { haform: true, route: (ctx) => ctx.route(EDITOR_FILE, (r) => r.fulfill({ status: 200, contentType: "text/javascript", body: 'export const version = "0.0.0";\nexport default () => ({});\n' })) });
  edTest("a stale file of another version once, the right one at the retry address: the editor opens", async (p) => {
    await ready(p);
    assert.deepEqual(p.reqs.filter((r) => /editor\.js/.test(r.url)).map((r) => new URL(r.url).search), ["?v=test", "?v=test&sf_retry=1"]);
  }, { haform: true, route: (ctx) => { n = 0; return ctx.route(EDITOR_FILE, (r) => (n++ === 0 ? r.fulfill({ status: 200, contentType: "text/javascript", body: 'export const version = "0.0.0";\n' }) : r.continue())); } });
});

describe("a preview picked in the editor", () => {
  h.test("plays one window on the dashboard after the dialog has closed, never while it is open", async (p) => {
    // the editor in a dialog, as Home Assistant opens it
    await p.evaluate(() => {
      window.dispatchEvent(new CustomEvent("show-dialog"));
      const el = customElements.get("skyfolk-card").getConfigElement();
      el.hass = mock.hass;
      el.setConfig({ type: "custom:skyfolk-card", ...JSON.parse(new URLSearchParams(location.search).get("cfg")) });
      mock.dialog().appendChild(el);
      window.ed = el;
    });
    await until(p, () => !!(window.ed.shadowRoot && window.ed.shadowRoot.querySelector(".lists")), null, LATER);
    await p.evaluate(LIST);
    await until(p, () => $rows(0).length === $n.all);
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae"] .pv').click());
    assert.deepEqual(await p.evaluate(() => [...$list(0).querySelectorAll('li[data-id="mos-nicolae"] .menu button')].map((b) => b.textContent)), ["Lead-up", "The day", "Afterglow", "Copy preview link"]);
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae"] .menu button[data-part="day"]').click());
    assert.equal(await p.evaluate(() => $ed(".pend span").textContent), "Moș Nicolae, the day, plays on the dashboard when you close this dialog.");
    // nothing plays while the dialog is open (the pick is looked at every 0.4 s)
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run), null);
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), "mos-nicolae:day");
    // closed: the editor goes, then one window of the pick
    await p.evaluate(() => mock.closeDialog());
    await until(p, () => !!sfTest.SHOW.run && sfTest.SHOW.run.pick.id === "mos-nicolae", null, LATER);
    assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.run.pick.part, sfTest.SHOW.run.forced, sfTest.EDITOR_PICK.next === Infinity]), ["day", true, true], "one try at a time; the pick goes once the window has played");
  }, { cfg: { ...only(), seasonal_run: 0.25 } });

  h.test("with reduced motion the preview still plays, forced, and the card plays nothing by itself afterwards", async (p) => {
    await p.evaluate(() => {
      window.dispatchEvent(new CustomEvent("show-dialog"));
      const el = customElements.get("skyfolk-card").getConfigElement();
      el.hass = mock.hass;
      el.setConfig({ type: "custom:skyfolk-card", ...JSON.parse(new URLSearchParams(location.search).get("cfg")) });
      mock.dialog().appendChild(el);
      window.ed = el;
    });
    await until(p, () => !!(window.ed.shadowRoot && window.ed.shadowRoot.querySelector(".lists")), null, LATER);
    await p.evaluate(LIST);
    await until(p, () => $rows(0).length === $n.all);
    assert.equal(await p.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), true);
    assert.equal(await p.evaluate(() => $ed(".note").hidden), false);
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae"] .pv').click());
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae"] .menu button[data-part="day"]').click());
    await p.evaluate(() => mock.closeDialog());
    await until(p, () => !!sfTest.SHOW.run && sfTest.SHOW.run.pick.id === "mos-nicolae", null, LATER);
    assert.equal(await p.evaluate(() => sfTest.SHOW.reduced()), false, "forced while the preview runs");
    await until(p, () => !sfTest.SHOW.run && sfTest.EDITOR_PICK.pick === null, null, LATER);
    assert.equal(await p.evaluate(() => sfTest.SHOW.reduced()), true, "reduced motion rules again once it has played");
  }, { cfg: { ...only(), seasonal_run: 0.25 }, reduced: true });

  h.test("Cancel forgets the pick", async (p) => {
    await p.evaluate(() => {
      window.dispatchEvent(new CustomEvent("show-dialog"));
      const el = customElements.get("skyfolk-card").getConfigElement();
      el.hass = mock.hass;
      el.setConfig({ type: "custom:skyfolk-card", ...JSON.parse(new URLSearchParams(location.search).get("cfg")) });
      mock.dialog().appendChild(el);
      window.ed = el;
    });
    await until(p, () => !!(window.ed.shadowRoot && window.ed.shadowRoot.querySelector(".lists")), null, LATER);
    await p.evaluate(LIST);
    await until(p, () => $rows(1).length === 2);
    await p.evaluate(() => $list(1).querySelector('li[data-id="snowman"] .pv').click()); // an everyday show: no menu
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), "snowman");
    await p.evaluate(() => $ed(".pend button").click());
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), null);
    await p.evaluate(() => mock.closeDialog());
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run), null);
  }, { cfg: { ...only() } });
});

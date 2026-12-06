// The visual editor in a browser (dev/EDITOR.md, "Tests"): on a mock of Home
// Assistant's card editor (mock/editor.html), the element made the way Home
// Assistant makes it. Two runs: with a stand-in ha-form (the schemas, the
// effective data, one config-changed per change) and without one (the
// editor's own form draws the same schema and works). In both: the search
// and the dropdowns, the four checkbox states, the countries, the summary,
// keyboard use, the whole-number fields, the requests (the editor file once,
// only after the shell is shown, from the card's folder; nothing else), no
// storage, reduced motion, and nothing left behind. The today card's editor
// on a mock dashboard: Save moves the settings into the Skyfolk card, and
// every case where it cannot. Then a preview picked in the editor, on the
// mock dashboard: one window after the dialog has closed, never while it is
// open. And the dev build's editor with its own names.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { harness, assertNoErrors, snap } from "./lib/browser.mjs";
import { until, SOON, LATER, only, rhythm } from "./lib/helpers.mjs";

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
  window.$list = (i = 0) => [...window.ed.shadowRoot.querySelectorAll(".lists > *")].filter((e) => e.localName.endsWith("show-list"))[i].shadowRoot;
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
        sections: [...$ed(".ed").children].filter((c) => !c.hidden).map((c) => c.className),
        label: $ed(".lbl").textContent,
        changes: window.changes.length,
        form: $ed('[data-slot="weather"]').firstElementChild.localName,
        rows: $rows(0).length, everyday: $rows(1),
        cals: [...$ed(".cals").children].map((c) => [c.dataset.calendar, ...[...c.querySelectorAll("input")].map((i) => i.checked)]),
        add: [...$ed(".addsel").options].map((o) => o.value),
        also: $ed(".also").hidden, note: $ed(".note").hidden, bad: $ed(".bad").hidden, chips: !!$list(0).querySelector(".chips"),
        mins: $ed(".mins").hidden, unk: $ed(".unk").hidden, reset: $ed(".rs").hidden,
        bulk: [...$list(0).querySelectorAll("button")].map((b) => b.textContent).filter((x) => /check all/i.test(x)),
      }));
      assert.deepEqual(got.sections, ["weather", "shows", "sky", "adv", "rst"]);
      const n = await counts(p);
      assert.equal(got.label, `Romania · ${n.romania} holidays on`, "only the default calendar's holidays are on");
      assert.equal(got.changes, 0, "opening writes nothing");
      assert.equal(got.form, haform ? "ha-form" : "sf-form");
      assert.equal(got.rows, n.all, "every holiday of every calendar is listed");
      assert.deepEqual([...got.everyday].sort(), ["fireflies", "snowman"]);
      assert.deepEqual(got.cals, [["romania", true, true]], "one block per country followed, both switches on");
      assert.deepEqual(got.add, ["", ...(await p.evaluate(() => Object.keys(sfTest.CULTURES).filter((c) => c !== "romania")))]);
      assert.equal(got.chips, false, "no region chips");
      assert.deepEqual(got.bulk, [], "no Check all or Uncheck all");
      assert.deepEqual([got.also, got.note, got.bad, got.mins, got.unk, got.reset], [true, true, true, true, true, true], "the rhythm's minutes only while breaks are on");
    }, { haform });

    if (haform) {
      edTest("the schemas and the effective data; a change is one config-changed that bubbles across shadow roots with the whole canonical config", async (p) => {
        await ready(p);
        const got = await p.evaluate(() => Object.fromEntries(["weather", "seasonal", "sky", "advanced"].map((s) => [s, { schema: haForm(s).schema, data: haForm(s).data }])));
        assert.deepEqual(got.weather.schema, [{ name: "entity", selector: { entity: { domain: "weather" } } }, { name: "feels_like", selector: { boolean: {} } }]);
        assert.deepEqual(got.weather.data, { entity: "", feels_like: true });
        assert.deepEqual(got.seasonal.schema, [{ name: "seasonal", selector: { boolean: {} } }]);
        assert.deepEqual(got.sky.schema.map((f) => [f.name, f.selector.number.min, f.selector.number.max, f.selector.number.step, f.selector.number.mode, f.selector.number.unit_of_measurement]), [["intensity", 30, 150, 1, "slider", "%"], ["band_strength", 50, 160, 1, "slider", "%"], ["phase_strength", 30, 150, 1, "slider", "%"]], "whole percents");
        assert.deepEqual(got.sky.data, { intensity: 80, band_strength: 100, phase_strength: 100 });
        assert.deepEqual(got.advanced.schema, [{ name: "sun", selector: { entity: { domain: "sun" } } }]);
        assert.deepEqual(got.advanced.data, { sun: "sun.sun" });
        const words = await p.evaluate(() => [haForm("weather").computeLabel({ name: "entity" }, {}), haForm("weather").computeHelper({ name: "entity" }), haForm("sky").computeHelper({ name: "intensity" })]);
        assert.deepEqual(words, ["Weather entity", "Empty: follows the first weather entity (now weather.backyard)", "Speed and strength of the sky's animation, in percent: 30 to 150"]);
        // the slider's number box with a decimal: not taken
        await p.evaluate(() => haForm("sky").fire({ intensity: 62.5, band_strength: 100, phase_strength: 100 }));
        assert.equal(await p.evaluate(() => window.changes.length), 0, "a decimal is not a whole percent: nothing changes");
        await p.evaluate(() => haForm("sky").fire({ intensity: 50, band_strength: 100, phase_strength: 100 }));
        const c = await p.evaluate(() => ({ changes: window.changes, leaks: window.leaks }));
        assert.equal(c.changes.length, 1);
        assert.deepEqual(c.changes[0], { config: { type: "custom:skyfolk-card", intensity: 50, play_minutes: 2, versions: { intensity: 2 } }, bubbles: true, composed: true });
        assert.deepEqual(c.leaks, [], "the form's own value-changed stays inside the editor");
        await p.evaluate(() => window.ed.setConfig(window.changes[0].config));
        assert.deepEqual(await p.evaluate(() => haForm("sky").data), { intensity: 50, band_strength: 100, phase_strength: 100 });
        await p.evaluate(() => haForm("weather").fire({ entity: "weather.home", feels_like: true }));
        await p.evaluate(() => haForm("weather").fire({ entity: undefined, feels_like: true }));
        const last = await p.evaluate(() => window.changes.map((x) => x.config));
        assert.deepEqual(last[1], { type: "custom:skyfolk-card", entity: "weather.home", intensity: 50, play_minutes: 2, versions: { intensity: 2 } });
        assert.deepEqual(last[2], { type: "custom:skyfolk-card", intensity: 50, play_minutes: 2, versions: { intensity: 2 } });
      }, { haform, cfg: { type: "custom:skyfolk-card", play_minutes: 2, intensity: 80, versions: { intensity: 2 } } });
    } else {
      edTest("the editor's own form: entity list, switch and slider work and write the canonical config", async (p) => {
        await ready(p);
        const read = await p.evaluate(() => {
          const r = (slot) => window.ed.shadowRoot.querySelector(`[data-slot="${slot}"] > sf-form`).shadowRoot;
          return {
            entities: [...r("weather").querySelectorAll("select option")].map((o) => o.value),
            suns: [...r("advanced").querySelectorAll("select option")].map((o) => o.value),
            labels: [...r("weather").querySelectorAll("label")].map((l) => l.textContent),
            helper: r("weather").querySelector(".h").textContent,
            range: [...r("sky").querySelectorAll("input[type=range]")].map((i) => [i.dataset.name, i.min, i.max, i.step, i.value]),
          };
        });
        assert.deepEqual(read.entities, ["", "weather.backyard", "weather.home"], "only weather entities, and empty");
        assert.deepEqual(read.suns, ["", "sun.sun"]);
        assert.deepEqual(read.labels, ["Weather entity", "Colour the sky by the \"feels like\" temperature"]);
        assert.equal(read.helper, "Empty: follows the first weather entity (now weather.backyard)");
        assert.deepEqual(read.range, [["intensity", "30", "150", "1", "100"], ["band_strength", "50", "160", "1", "100"], ["phase_strength", "30", "150", "1", "100"]], "whole percents");
        const weather = p.locator("sf-form").first();
        await weather.locator("select").selectOption("weather.home");
        await p.getByRole("checkbox", { name: "Colour the sky by the \"feels like\" temperature" }).uncheck();
        await p.getByText("Sky", { exact: true }).click();
        await p.locator('[data-slot="sky"] sf-form input[data-name="intensity"]').fill("70");
        await p.locator('[data-slot="sky"] sf-form input[data-name="intensity"]').dispatchEvent("change");
        const changes = await p.evaluate(() => window.changes.map((c) => c.config));
        assert.deepEqual(changes, [
          { type: "custom:skyfolk-card", entity: "weather.home" },
          { type: "custom:skyfolk-card", entity: "weather.home", feels_like: false },
          { type: "custom:skyfolk-card", entity: "weather.home", intensity: 70, feels_like: false, versions: { intensity: 2 } },
        ]);
        assert.deepEqual(await p.evaluate(() => window.leaks), []);
      }, { haform });
    }

    edTest("the holiday list: search (accents, countries, regions), the Country, Kind and State dropdowns, the four checkbox states, the group line, Clear my changes", async (p) => {
      await ready(p);
      await helpers(p);
      const n = await counts(p);
      const search = p.getByRole("searchbox", { name: "Search holidays" });
      await search.fill("SANZ");
      assert.deepEqual(await p.evaluate(() => [$rows(0), $list(0).querySelector(".count").textContent, $list(0).querySelector(".count").getAttribute("aria-live")]), [["sanziene"], `1 of ${n.all} shown`, "polite"]);
      await search.fill("maramures");
      assert.deepEqual((await p.evaluate(() => $rows(0))).sort(), ["sambra-oilor", "tanjaua"], "a region's name finds its holidays");
      assert.equal(await search.evaluate((s) => s.maxLength), 64);
      await search.fill("");
      // the dropdowns; one group named: its switch over the list
      await p.getByRole("combobox", { name: "Country", exact: true }).selectOption("serbia");
      await p.getByRole("combobox", { name: "Kind", exact: true }).selectOption("national");
      const sr = await p.evaluate(() => sfTest.SEASONS.filter((s) => (s.cultures || []).includes("serbia") && sfTest.holidayKind(s) === "national").map((s) => s.id).sort());
      assert.deepEqual((await p.evaluate(() => $rows(0))).sort(), sr);
      const grp = await p.evaluate(() => { const g = $list(0).querySelector(".grp"); return [g.hidden, g.textContent, g.querySelector("input").checked]; });
      assert.deepEqual(grp, [false, `Follow every national holiday of Serbia (${sr.length}), also those added later`, false]);
      await p.evaluate(() => $list(0).querySelector(".grp input").click());
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "serbia/national"] });
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.equal(await p.evaluate(() => $list(0).querySelector(".grp input").checked), true);
      await p.getByRole("combobox", { name: "Country", exact: true }).selectOption("");
      assert.equal(await p.evaluate(() => $list(0).querySelector(".grp").hidden), true, "a kind alone names no group");
      await p.getByRole("combobox", { name: "Kind", exact: true }).selectOption("");
      await p.getByRole("combobox", { name: "State", exact: true }).selectOption("on");
      assert.equal((await p.evaluate(() => $rows(0))).length, n.romania + sr.length);
      await p.getByRole("combobox", { name: "State", exact: true }).selectOption("");
      // the four states: a grey tick unticked → "switched off by you" → back; an empty box → coloured tick → off
      const look = (id) => p.evaluate((x) => { const li = $list(0).querySelector(`li[data-id="${x}"]`), b = li.querySelector("input"); return [li.dataset.state, b.checked, b.classList.contains("inh"), li.querySelector(".by").hidden ? "" : li.querySelector(".by").textContent]; }, id);
      assert.deepEqual(await look("paste"), ["inherited", true, true, ""]);
      assert.deepEqual(await look("paques-fr"), ["off", false, false, ""]);
      await p.getByRole("checkbox", { name: "Paște", exact: true }).click();
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.deepEqual(await look("paste"), ["excluded", false, false, "switched off by you"]);
      await p.getByRole("checkbox", { name: "Pâques", exact: true }).click();
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.deepEqual(await look("paques-fr"), ["added", true, false, ""]);
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "serbia/national"], holidays: { "paques-fr": true, paste: false } });
      assert.equal(await p.evaluate(() => $ed(".lbl").textContent), `Romania · Serbia national · 1 added · 1 off · ${n.romania + sr.length} holidays on`);
      // Clear my changes, with an inline confirm
      await p.getByRole("button", { name: "Clear my changes" }).click();
      assert.equal(await p.evaluate(() => $list(0).querySelector(".ask span").textContent), "Clear 2 changes made by hand?");
      await p.getByRole("button", { name: "Keep", exact: true }).first().click();
      assert.deepEqual(await p.evaluate(() => $last().config.shows.holidays), { "paques-fr": true, paste: false }, "Keep: nothing changes");
      await p.getByRole("button", { name: "Clear my changes" }).click();
      await p.getByRole("button", { name: "Clear", exact: true }).click();
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "serbia/national"] });
      // the row's text: country, kind as plain text, the date
      const row = await p.evaluate(() => { const li = $list(0).querySelector('li[data-id="caloianul"]'); return { line: li.querySelector(".line").textContent, tags: [...li.querySelectorAll(".tag")].map((t) => t.textContent), kind: li.querySelector(".kd").textContent }; });
      assert.deepEqual([row.tags, row.kind], [["Romania"], "Regional · Muntenia, Dobrogea"]);
      assert.match(row.line, /\d{4}/);
    }, { haform });

    edTest("countries: Add a country, the two switches, Show in list, both off removes it; keyboard and names", async (p) => {
      await ready(p);
      await helpers(p);
      await p.getByLabel("Add a country").selectOption("france");
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "france"] });
      await p.evaluate(() => window.ed.setConfig($last().config));
      const fr = await p.evaluate(() => [...$ed('.cal[data-calendar="france"]').querySelectorAll("input")].map((i) => [i.checked, i.getAttribute("aria-label")]));
      assert.equal(fr.length, 2);
      assert.ok(fr.every((x) => x[0]), "both on when added");
      assert.match(fr[0][1], /^France: National holidays \(\d+\)$/);
      await p.getByRole("switch", { name: /^France: Regional holidays/ }).click();
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "france/national"] });
      await p.evaluate(() => window.ed.setConfig($last().config));
      await p.getByRole("button", { name: "Show in list: France" }).click();
      assert.equal(await p.evaluate(() => $list(0).querySelector('[data-f="country"]').value), "france");
      assert.ok((await p.evaluate(() => $rows(0))).includes("chandeleur-fr"));
      await p.getByRole("switch", { name: /^France: National holidays/ }).click();
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card" }, "both off: the country is gone");
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.equal(await p.evaluate(() => $list(0).querySelector('[data-f="country"]').value), "france", "the filter stays: France is still in the dropdown");
      // keyboard on a holiday's checkbox
      const box = p.getByRole("checkbox", { name: "Moș Nicolae" });
      await p.getByRole("combobox", { name: "Country", exact: true }).selectOption("");
      assert.match(await box.evaluate((b) => b.getRootNode().getElementById(b.getAttribute("aria-describedby")).textContent), /2 days before/);
      await box.focus();
      await p.keyboard.press("Space");
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { holidays: { "mos-nicolae": false } });
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.equal(await box.evaluate((b) => b.getRootNode().activeElement === b), true, "the focus stays on the checkbox");
      // everyday shows: a short list of switches
      await p.getByRole("switch", { name: "Snowman" }).click();
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { holidays: { "mos-nicolae": false }, everyday: { snowman: false } });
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

    edTest("whole-number fields: two digits, anything else dropped as it arrives (typed or pasted), empty writes nothing and the field comes back on leaving; the minutes only while breaks are on; bands in Advanced", async (p) => {
      await ready(p);
      await helpers(p);
      await p.getByText("Rhythm", { exact: true }).click();
      await p.getByRole("switch", { name: "Take breaks" }).click();
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", breaks: true });
      await p.evaluate(() => window.ed.setConfig($last().config));
      const play = p.getByLabel("Play for (minutes)"), rest = p.getByLabel("Rest for (minutes)");
      assert.equal(await play.isVisible(), true);
      assert.equal(await play.inputValue(), "1");
      await play.fill("");
      await play.pressSequentially("5");
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", breaks: true, play_minutes: 5 });
      await play.pressSequentially("a");
      assert.equal(await play.inputValue(), "5", "a letter is dropped as it arrives");
      await play.fill("");
      await play.evaluate((i) => { i.value = "1x2y3"; i.dispatchEvent(new InputEvent("input", { bubbles: true })); });
      assert.equal(await play.inputValue(), "12", "a paste keeps its digits, two at most");
      assert.equal(await p.evaluate(() => typeof $last().config.play_minutes), "number");
      assert.equal(await p.evaluate(() => $last().config.play_minutes), 12);
      const n = await p.evaluate(() => window.changes.length);
      await rest.fill("");
      await rest.press("Backspace");
      assert.equal(await p.evaluate(() => window.changes.length), n, "empty writes nothing");
      await rest.pressSequentially("0");
      assert.equal(await p.evaluate(() => window.changes.length), n, "0 is out of range: nothing");
      await play.focus();
      await until(p, () => window.ed.shadowRoot.querySelector('input[data-k="break_minutes"]').value === "3");
      // the switch off hides the minutes
      await p.getByRole("switch", { name: "Take breaks" }).click();
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.equal(await play.isVisible(), false);
      // the bands: whole degrees, a minus sign allowed
      await p.getByText("Advanced", { exact: true }).click();
      const cold = p.getByLabel("Cold up to");
      await cold.fill("");
      await cold.pressSequentially("-4");
      assert.deepEqual(await p.evaluate(() => $last().config.bands), { cold: -4 });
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
    await p.evaluate(() => haForm("sky").fire({ intensity: 50, band_strength: 100, phase_strength: 100 }));
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", intensity: 50, shows: { holidays: { christmas: "no" } }, preview: { phase: "night" }, versions: { intensity: 2 } });
    assert.equal(await p.evaluate(() => $ed(".also").textContent), "Also set in YAML: preview");
  }, { haform: true, cfg: { type: "custom:skyfolk-card", shows: { holidays: { christmas: "no" } }, preview: { phase: "night" } } });

  edTest("not in this version: listed with a remove button; reset by an update: named, and dropped with the first change so that Save drops it (opening hands the dialog nothing); Reset all with an inline confirm", async (p) => {
    await ready(p);
    await helpers(p);
    const got = await p.evaluate(() => ({ unk: [...window.ed.shadowRoot.querySelectorAll(".unk li")].map((li) => li.firstChild.textContent), reset: $ed(".rs").textContent, first: window.changes[0] && window.changes[0].config }));
    assert.deepEqual(got.unk, ["country atlantis", "holiday zz-future"]);
    assert.match(got.reset, /^Reset by an update: Take breaks and Animation strength\. The value stored before has no effect now; it is dropped when you change any setting and save\.$/, "a decimal of before the percents (intensity 0.5) too");
    assert.equal(got.first, undefined, "opening hands the dialog nothing, so Cancel asks nothing");
    await p.getByRole("button", { name: "Remove country atlantis" }).click();
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", grid_options: { columns: 12 }, feels_like: false, shows: { holidays: { "zz-future": true } } }, "the first change: the old values go from the text too");
    assert.match(await p.evaluate(() => $ed(".rs").textContent), /^Reset by an update: .*Take breaks/, "the note stays");
    await p.evaluate(() => window.ed.setConfig($last().config));
    await p.getByRole("button", { name: "Reset all", exact: true }).click();
    assert.match(await p.evaluate(() => $ed(".rst .ask").textContent), /Every setting of the card goes back to its default\. Nothing is stored until you press Save\./);
    await p.getByRole("button", { name: "Keep", exact: true }).click();
    assert.equal(await p.evaluate(() => $last().config.feels_like), false);
    await p.getByRole("button", { name: "Reset all", exact: true }).click();
    await p.getByRole("button", { name: "Reset all settings" }).click();
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", grid_options: { columns: 12 } }, "type alone, and Home Assistant's own keys");
  }, { haform: true, cfg: { type: "custom:skyfolk-card", grid_options: { columns: 12 }, intensity: 0.5, feels_like: false, breaks: true, versions: { breaks: 9 }, shows: { cultures: ["romania", "atlantis"], holidays: { "zz-future": true } } } });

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
      return { off: $ed(".shows").classList.contains("off"), disabled: [...$list(0).querySelectorAll("li input[type=checkbox]")].every((b) => b.disabled), pv: pv.disabled, why: [why.hidden, why.textContent, why.getBoundingClientRect().width > 0, pv.getAttribute("aria-describedby") === why.id], cals: [...$ed(".cals").querySelectorAll("input")].every((i) => i.disabled), add: $ed(".addsel").disabled, now: $list(0).querySelectorAll(".now:not([hidden])").length, up: [$ed(".agenda").childElementCount, $ed(".upn").textContent], on: $ed(".lbl").textContent };
    });
    assert.deepEqual(got, { off: true, disabled: true, pv: true, why: [false, "Shows are switched off.", true, true], cals: true, add: true, now: 0, up: [0, "Shows are switched off."], on: "Romania · 0 holidays on" }, "a disabled ▶ says why in visible words beside it");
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
describe("the today card's editor: the Skyfolk card's settings, saved into that card", () => {
  const T = "custom:skyfolk-today-card", S = "custom:skyfolk-card";
  const tgt = (p) => p.evaluate(() => { const r = window.ed.shadowRoot; return { text: r.querySelector(".tg").textContent, hidden: r.querySelector(".target").hidden, shows: r.querySelector(".shows").hidden, yaml: r.querySelector(".yaml").hidden ? null : r.querySelector(".yaml").textContent }; });
  const pw = (p) => p.evaluate(() => { const c = window.todayCard(), l = c && c.shadowRoot && c.shadowRoot.querySelector(".pw"); return l && !l.hidden ? l.textContent : ""; });
  const opened = async (p) => { await ready(p); await helpers(p); };

  edTest("Save: the dialog writes the today card with a transient key, then the key moves into the Skyfolk card in one more save; the today card stores nothing", async (p) => {
    await opened(p);
    const t = await tgt(p);
    assert.equal(t.hidden, false);
    assert.match(t.text, /^These are the settings of the Skyfolk card on this view\./);
    assert.equal(await p.evaluate(() => window.changes.length), 0, "opening writes nothing");
    await p.getByLabel("Add a country").selectOption("france");
    const ch = await p.evaluate(() => $last().config);
    assert.equal(ch.type, T);
    assert.deepEqual(ch.save_to_skyfolk_card.path, ["views", 0, "cards", 1]);
    assert.deepEqual(ch.save_to_skyfolk_card.config, { type: S, intensity: 80, shows: { cultures: ["romania", "france"] }, versions: { intensity: 2 } });
    await p.evaluate(() => window.save());
    await until(p, () => window.saves.length === 2);
    const [first, second] = await p.evaluate(() => window.saves);
    assert.ok(first.views[0].cards[0].save_to_skyfolk_card, "the dialog's own save holds the key");
    assert.deepEqual(second.views[0].cards, [{ type: T }, { type: S, intensity: 80, shows: { cultures: ["romania", "france"] }, versions: { intensity: 2 } }], "moved: the Skyfolk card has the settings, the today card is back to its type");
    await new Promise((r) => setTimeout(r, 2000));
    assert.equal(await p.evaluate(() => window.saves.length), 2, "no third save");
    assert.equal(await pw(p), "");
    // opened again: the settings are read from the Skyfolk card
    await p.evaluate(() => { window.changes.length = 0; window.openEditor(); });
    await opened(p);
    assert.match(await p.evaluate(() => $ed(".lbl").textContent), /^Romania · France/);
  }, { haform: true, query: { today: "1" } });

  edTest("saved from the code editor while the dialog's own save is still under way: the second save waits for the dialog to close", async (p) => {
    await opened(p);
    await p.getByLabel("Add a country").selectOption("france");
    await p.evaluate(() => window.codeEditor()); // the GUI editor goes; the dialog stays open
    assert.equal(await p.evaluate(() => window.sfTest.DIALOG.edit), true);
    const saving = p.evaluate(() => window.save()); // the first save sets the config at once, and answers after 3 s
    await until(p, () => window.saves.length === 1);
    await new Promise((r) => setTimeout(r, 2500));
    assert.equal(await p.evaluate(() => window.saves.length), 1, "no second save while the first is in flight");
    await saving;
    await until(p, () => window.saves.length === 2);
    assert.equal(await p.evaluate(() => window.sfTest.DIALOG.edit), false);
    assert.deepEqual(await p.evaluate(() => window.saves[1].views[0].cards), [{ type: T }, { type: S, intensity: 80, shows: { cultures: ["romania", "france"] }, versions: { intensity: 2 } }]);
  }, { haform: true, query: { today: "1", slow: "1" } });

  edTest("Cancel: nothing is saved and nothing moves", async (p) => {
    await opened(p);
    await p.getByLabel("Add a country").selectOption("france");
    await p.evaluate(() => window.cancel());
    await new Promise((r) => setTimeout(r, 2500));
    assert.deepEqual(await p.evaluate(() => [window.saves.length, window.lovelace.config.views[0].cards]), [0, [{ type: T }, { type: S, intensity: 80, versions: { intensity: 2 } }]]);
  }, { haform: true, query: { today: "1" } });

  edTest("several Skyfolk cards: the first that draws is edited, and the editor says so", async (p) => {
    await opened(p);
    assert.match((await tgt(p)).text, /^This view has 2 Skyfolk cards: you are editing the first one/);
    await p.getByLabel("Add a country").selectOption("france");
    await p.evaluate(() => window.save());
    await until(p, () => window.saves.length === 2);
    const cards = await p.evaluate(() => window.saves[1].views[0].cards);
    assert.deepEqual(cards.slice(1), [{ type: S, intensity: 80, shows: { cultures: ["romania", "france"] }, versions: { intensity: 2 } }, { type: S, intensity: 40, versions: { intensity: 2 } }]);
  }, { haform: true, query: { today: "1", dash: JSON.stringify({ views: [{ cards: [{ type: T }, { type: S, intensity: 80, versions: { intensity: 2 } }, { type: S, intensity: 40, versions: { intensity: 2 } }] }] }) } });

  edTest("the Skyfolk card on another view (inside a section): named, and saved there", async (p) => {
    await opened(p);
    assert.match((await tgt(p)).text, /^This view has no Skyfolk card; you are editing the one on the view "Garden"\./);
    await p.getByLabel("Add a country").selectOption("france");
    await p.evaluate(() => window.save());
    await until(p, () => window.saves.length === 2);
    const v = await p.evaluate(() => window.saves[1].views);
    assert.deepEqual(v[0].cards, [{ type: T }]);
    assert.deepEqual(v[1].sections[0].cards[0], { type: S, shows: { cultures: ["romania", "france"] } });
  }, { haform: true, query: { today: "1", dash: JSON.stringify({ views: [{ title: "Home", cards: [{ type: T }] }, { title: "Garden", type: "sections", sections: [{ type: "grid", cards: [{ type: S }] }] }] }) } });

  edTest("a YAML dashboard: the controls work, nothing is handed to the dialog, the YAML to copy follows them", async (p) => {
    await opened(p);
    const t = await tgt(p);
    assert.match(t.text, /^This dashboard is kept in YAML, so the editor cannot save it\./);
    assert.equal(t.shows, false);
    assert.equal(t.yaml, "type: custom:skyfolk-card\nintensity: 80\nversions:\n  intensity: 2");
    await p.getByLabel("Add a country").selectOption("france");
    assert.equal(await p.evaluate(() => window.changes.length), 0, "nothing for the dialog to save");
    assert.match((await tgt(p)).yaml, /\nshows:\n {2}cultures: \[romania, france\]\nversions:\n {2}intensity: 2$/);
  }, { haform: true, query: { today: "1", mode: "yaml" } });

  for (const [what, query, re] of [
    ["no Skyfolk card on the dashboard: how to add one, no settings, nothing made silently", { dash: JSON.stringify({ views: [{ cards: [{ type: T }] }] }) }, /^There is no Skyfolk card on this dashboard yet.*Add card, search for "Skyfolk"/],
    ["a strategy's dashboard: why it cannot be changed here, no settings", { strategy: "1" }, /^This dashboard is made by a strategy/],
    ["a generated dashboard: take control first, no settings", { mode: "generated" }, /^This dashboard is made by Home Assistant until you take control of it/],
  ]) {
    edTest(what, async (p) => {
      await opened(p);
      const t = await tgt(p);
      assert.match(t.text, re);
      assert.equal(t.shows, true, "the settings are hidden");
      await new Promise((r) => setTimeout(r, 500));
      assert.deepEqual(await p.evaluate(() => [window.changes.length, window.saves.length]), [0, 0]);
    }, { haform: true, query: { today: "1", ...query } });
  }

  edTest("the second save fails: the today card says so, nothing is lost, the next Save moves it", async (p) => {
    await opened(p);
    await p.getByLabel("Add a country").selectOption("france");
    await p.evaluate(() => window.save());
    await until(p, () => window.saves.length === 2);
    await until(p, () => { const l = window.todayCard().shadowRoot.querySelector(".pw"); return l && !l.hidden && /could not be written/.test(l.textContent); });
    assert.match(await pw(p), /^The settings could not be written into the Skyfolk card \(Unable to save: unauthorized\)\. Nothing is lost/);
    const kept = await p.evaluate(() => window.lovelace.config.views[0].cards[0].save_to_skyfolk_card.config);
    assert.deepEqual(kept.shows, { cultures: ["romania", "france"] }, "kept in the today card");
    // opened again: the waiting settings are shown, and handed to the dialog with the first change
    await p.evaluate(() => { window.changes.length = 0; window.openEditor(); });
    await opened(p);
    assert.equal(await p.evaluate(() => !$ed(".tp").hidden), true);
    assert.match(await p.evaluate(() => $ed(".tp").textContent), /Change any setting \(changing it back is fine\) and press Save/);
    await new Promise((r) => setTimeout(r, 300));
    assert.equal(await p.evaluate(() => window.changes.length), 0, "opening hands the dialog nothing: Cancel asks nothing");
    await p.getByLabel("Add a country").selectOption("germany");
    await p.getByRole("switch", { name: /^Germany: National/ }).click();
    await p.getByRole("switch", { name: /^Germany: Regional/ }).click();
    assert.deepEqual(await p.evaluate(() => $last().config.save_to_skyfolk_card.config.shows), { cultures: ["romania", "france"] }, "changed and changed back: the waiting settings, with this editor's key");
    await p.evaluate(() => window.save());
    await until(p, () => window.saves.length === 4);
    assert.deepEqual(await p.evaluate(() => window.saves[3].views[0].cards), [{ type: T }, { type: S, intensity: 80, shows: { cultures: ["romania", "france"] }, versions: { intensity: 2 } }]);
  }, { haform: true, query: { today: "1", fail: "1" } });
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
  }, { cfg: { ...only(), ...rhythm(0.25) } });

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
  }, { cfg: { ...only(), ...rhythm(0.25) }, reduced: true });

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

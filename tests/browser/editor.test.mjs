// The visual editor in a browser (dev/EDITOR.md, "Tests"): on a mock of Home
// Assistant's card editor (mock/editor.html), the element made the way Home
// Assistant makes it. Two runs: with a stand-in ha-form (the schemas, the
// effective data, one config-changed per change) and without one (the
// editor's own form draws the same schema and works). In both: the search
// and the dropdowns, the four checkbox states, the countries, the summary,
// keyboard use, the whole-number fields, the requests (the editor file once,
// only after the shell is shown, from the card's folder; nothing else), no
// storage, reduced motion, and nothing left behind. The today card's editor
// on a mock dashboard: a pointer to the Skyfolk card's, in every case, that
// hands the dialog nothing. Then a preview picked in the editor, on the
// mock dashboard: one window after the dialog has closed, never while it is
// open. And the dev build's editor with its own names.
import { describe, test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { harness, assertNoErrors, snap } from "./lib/browser.mjs";
import { until, LATER, only, rhythm } from "./lib/helpers.mjs";
import { openEditorPage, editorReady as ready } from "./lib/editor.mjs";
import { seasonFacts, seasonFiles } from "../../dev/build.mjs";

const h = harness();
// A show's summary, as its about file has it (src/about/<id>.json).
const summaryOf = (id) => JSON.parse(fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "..", "src", "about", `${id}.json`), "utf8")).summary;
// The about files a page asked for (path and query).
const aboutReqs = (p) => p.reqs.filter((r) => /skyfolk-about-/.test(r.url)).map((r) => new URL(r.url).pathname + new URL(r.url).search);

// What the search must find, from the shows' own files, for any number of
// shows: the holidays of a calendar (null: of all) with these words in their
// name, id, other names or regions, whatever the case and accents.
const FACTS = seasonFacts(seasonFiles());
const plain = (t) => t.normalize("NFD").replace(/\p{M}/gu, "").replace(/-/g, " ").toLowerCase();
const named = (words, calendar) => FACTS.filter((s) => s.date && (!calendar || s.cultures.includes(calendar)) && plain([s.name, s.id, ...(FACTS.aka[s.id] || []), ...[].concat(s.region || [])].join("\n")).includes(plain(words))).map((s) => s.id).sort();

// A page of the mock editor (openEditorPage in lib/editor.mjs).
const openEditor = (o = {}) => openEditorPage(h.env, o);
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
// In-page helpers (run inside p.evaluate).
const LIST = () => {
  window.$ed = (s) => window.ed.shadowRoot.querySelector(s);
  window.$list = (i = 0) => [...window.ed.shadowRoot.querySelectorAll(".lists > *")].filter((e) => e.localName.endsWith("show-list"))[i].shadowRoot;
  window.$rows = (i = 0) => [...$list(i).querySelectorAll("li:not([hidden])")].map((li) => li.dataset.id);
  window.$last = () => window.changes[window.changes.length - 1];
  window.$li = (id) => [$list(0), $list(1)].map((r) => r.querySelector(`li[data-id="${id}"]`)).find(Boolean);
  // the holiday list in full ("Show all n"), when it is short
  window.$all = () => { const m = $list(0).querySelector(".more"); if (!m.hidden && m.getAttribute("aria-expanded") !== "true") m.click(); };
  // a holiday's row reached as a person does: "Show all", and "All
  // calendars" first when it is not among those followed (a long list draws
  // only the rows it shows, so a row may not be in the page before). Asked
  // until it answers true (reach, below): its calendar file may still load
  window.$reach = (id) => {
    if (!sfTest.season(id)) return false;
    const there = () => !!$li(id) && !$li(id).hidden;
    if (!there()) $all();
    if (!there()) { const c = $list(0).querySelector('[data-f="country"]'); c.value = ""; c.dispatchEvent(new Event("change", { bubbles: true })); $all(); }
    return there();
  };
  // a fold-away section opened
  window.$open = (sel) => { $ed(sel).open = true; };
  // the element that has the focus, through the shadow roots
  window.$focus = () => { let a = document.activeElement; while (a && a.shadowRoot && a.shadowRoot.activeElement) a = a.shadowRoot.activeElement; return a; };
  // the preview link of a pick on this page, as the editor makes it
  window.$link = (pick) => { const u = new URL(location.href); u.searchParams.delete("edit"); u.hash = `sf_preview=${pick}`; return u.href; };
  // The build's counts, for any number of calendars: every holiday, those of
  // the default calendar (Romania), the nationwide ones, the everyday shows.
  const H = sfTest.SEASONS.filter((s) => !sfTest.isEveryday(s));
  window.$n = { all: H.length, romania: H.filter((s) => s.cultures.includes("romania")).length, nationwide: H.filter((s) => (s.region || []).includes("nationwide")).length, everyday: sfTest.SEASONS.length - H.length };
};
const counts = (p) => p.evaluate(() => window.$n);
const helpers = (p) => p.evaluate(LIST);
const reach = (p, id) => until(p, (i) => window.$reach(i), id);
// The clipboard of a page: "none" (plain http: no navigator.clipboard) or
// "reject" (writeText refuses); document.execCommand("copy") records the
// text selected in the focused field (window.__copies) and answers
// window.__copyOk (true unless a test sets it).
const clipboard = (kind) => (ctx) => ctx.addInitScript((k) => {
  Object.defineProperty(Navigator.prototype, "clipboard", { configurable: true, get: () => (k === "reject" ? { writeText: () => Promise.reject(new Error("refused")) } : undefined) });
  window.__copies = [];
  window.__copyOk = true;
  const ex = Document.prototype.execCommand;
  Document.prototype.execCommand = function (cmd, ...a) {
    if (cmd !== "copy") return ex.call(this, cmd, ...a);
    let el = document.activeElement;
    while (el && el.shadowRoot && el.shadowRoot.activeElement) el = el.shadowRoot.activeElement;
    window.__copies.push(el && typeof el.value === "string" ? el.value.slice(el.selectionStart, el.selectionEnd) : String(getSelection()));
    return window.__copyOk;
  };
}, kind);

for (const haform of [true, false]) {
  const kind = haform ? "with a stand-in ha-form" : "without ha-form (the editor's own form)";
  describe(`the editor, ${kind}`, () => {
    edTest("Tab from \"Shows on\" goes to the first country's button: leaving the form does not redraw the controls the focus moves to (#107)", async (p) => {
      await ready(p);
      await helpers(p);
      await p.getByLabel("Shows on", { exact: true }).first().focus();
      await p.keyboard.press("Tab");
      const f = await p.evaluate(() => { const e = $focus(); return e === document.body ? "page" : e.dataset.half ? `${e.closest("[data-calendar]").dataset.calendar}:${e.dataset.half}` : e.localName; });
      assert.equal(f, "romania:national", "the focus is on the first country's first button, not on the page");
      // shows off (the country buttons disabled) and an entry this version
      // does not know: Tab goes to its Remove button
      await p.evaluate(() => window.ed.setConfig({ type: "custom:skyfolk-card", seasonal: false, shows: { holidays: { "zz-unknown": true } } }));
      await until(p, () => !$ed(".unk").hidden);
      await p.getByLabel("Shows on", { exact: true }).first().focus();
      await p.keyboard.press("Tab");
      assert.equal(await p.evaluate(() => { const e = $focus(); return e === document.body ? "page" : e.closest(".unk") ? e.textContent : e.localName; }), "Remove", "the focus is on Remove, not on the page");
    });

    edTest("opens, draws the sections and writes nothing until something changes", async (p) => {
      await ready(p);
      await helpers(p);
      const got = await p.evaluate(() => ({
        sections: [...$ed(".ed").children].filter((c) => !c.hidden).map((c) => c.className.split(" ")[0]),
        label: $ed(".lbl").textContent,
        changes: window.changes.length,
        form: $ed('[data-slot="weather"]').firstElementChild.localName,
        rows: $rows(0).length, count: $list(0).querySelector(".count").textContent, everyday: $rows(1), country: $list(0).querySelector('[data-f="country"]').value, choices: [...$list(0).querySelector('[data-f="country"]').options].slice(0, 2).map((o) => o.textContent),
        filters: [...$list(0).querySelectorAll(".bar select")].map((x) => [x.getAttribute("aria-label"), x.options[x.selectedIndex].textContent, !!x.closest("label")]),
        cals: [...$ed(".cals").children].map((c) => [c.dataset.calendar, ...[...c.querySelectorAll(".tg")].map((i) => i.getAttribute("aria-pressed") === "true")]),
        add: [...$ed(".addsel").options].map((o) => o.value),
        also: $ed(".also").hidden, note: $ed(".note").hidden, bad: $ed(".bad").hidden, chips: !!$list(0).querySelector(".chips"),
        mins: $ed(".mins").hidden, unk: $ed(".unk").hidden, reset: $ed(".rs").hidden,
        bulk: [...$list(0).querySelectorAll("button")].map((b) => b.textContent).filter((x) => /check all/i.test(x)),
      }));
      assert.deepEqual(got.sections, ["shows", "rh", "weather", "sky", "adv"], "most used first, then the fold-away sections");
      const n = await counts(p);
      assert.equal(got.label, `Romania · ${n.romania} holidays on`, "only the default calendar's holidays are on");
      assert.equal(got.changes, 0, "opening writes nothing");
      assert.equal(got.form, haform ? "ha-form" : "sf-form");
      assert.equal(got.rows, 8, "the list opens short, on the holidays followed");
      assert.equal(got.count, `The next 8 of ${n.romania} holidays`);
      assert.deepEqual([got.country, got.choices], ["followed", ["Followed calendars", "All calendars"]]);
      assert.deepEqual(got.filters, [["Calendar", "Followed calendars", false], ["Kind", "Any kind", false], ["State", "On and off", false]], "the dropdowns name themselves, no side labels");
      assert.deepEqual([...got.everyday].sort(), await p.evaluate(() => sfTest.SEASONS.filter((s) => sfTest.isEveryday(s)).map((s) => s.id).sort()));
      assert.deepEqual(got.cals, [["romania", true, true]], "one row per country followed, both halves pressed");
      assert.deepEqual(got.add, ["", ...(await p.evaluate(() => sfTest.CALENDAR_ORDER.filter((c) => c !== "romania")))]);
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
        assert.deepEqual(c.changes[0], { config: { type: "custom:skyfolk-card", intensity: 50, play_minutes: 2, shows: { cultures: ["romania"] }, versions: { intensity: 2 } }, bubbles: true, composed: true });
        assert.deepEqual(c.leaks, [], "the form's own value-changed stays inside the editor");
        await p.evaluate(() => window.ed.setConfig(window.changes[0].config));
        assert.deepEqual(await p.evaluate(() => haForm("sky").data), { intensity: 50, band_strength: 100, phase_strength: 100 });
        await p.evaluate(() => haForm("weather").fire({ entity: "weather.home", feels_like: true }));
        await p.evaluate(() => haForm("weather").fire({ entity: undefined, feels_like: true }));
        const last = await p.evaluate(() => window.changes.map((x) => x.config));
        assert.deepEqual(last[1], { type: "custom:skyfolk-card", entity: "weather.home", intensity: 50, play_minutes: 2, shows: { cultures: ["romania"] }, versions: { intensity: 2 } });
        assert.deepEqual(last[2], { type: "custom:skyfolk-card", intensity: 50, play_minutes: 2, shows: { cultures: ["romania"] }, versions: { intensity: 2 } });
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
        await p.evaluate(() => { window.ed.shadowRoot.querySelector(".weather").open = true; });
        const weather = p.locator('[data-slot="weather"] sf-form');
        await weather.locator("select").selectOption("weather.home");
        await p.getByRole("checkbox", { name: "Colour the sky by the \"feels like\" temperature" }).uncheck();
        await p.getByText("Sky", { exact: true }).click();
        await p.locator('[data-slot="sky"] sf-form input[data-name="intensity"]').fill("70");
        await p.locator('[data-slot="sky"] sf-form input[data-name="intensity"]').dispatchEvent("change");
        const changes = await p.evaluate(() => window.changes.map((c) => c.config));
        assert.deepEqual(changes, [
          { type: "custom:skyfolk-card", entity: "weather.home", shows: { cultures: ["romania"] } },
          { type: "custom:skyfolk-card", entity: "weather.home", feels_like: false, shows: { cultures: ["romania"] } },
          { type: "custom:skyfolk-card", entity: "weather.home", intensity: 70, feels_like: false, shows: { cultures: ["romania"] }, versions: { intensity: 2 } },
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
      assert.deepEqual(await p.evaluate(() => [$rows(0), $list(0).querySelector(".count").textContent, $list(0).querySelector(".count").getAttribute("aria-live")]), [["sanziene-ro"], "1 holiday", "polite"]);
      await search.fill("maramures");
      assert.deepEqual((await p.evaluate(() => $rows(0))).sort(), named("maramures", "romania"), "a region's name finds its holidays");
      assert.ok((await p.evaluate(() => ["sambra-oilor-ro", "tanjaua-ro"].every((id) => $rows(0).includes(id)))), "Sâmbra oilor and Tânjaua among them");
      assert.equal(await search.evaluate((s) => s.maxLength), 64);
      await search.fill("");
      // the dropdowns; one group named: its switch over the list
      await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("serbia");
      await p.getByRole("combobox", { name: "Kind", exact: true }).selectOption("national");
      const sr = await p.evaluate(() => sfTest.SEASONS.filter((s) => (s.cultures || []).includes("serbia") && sfTest.holidayKind(s) === "national").map((s) => s.id).sort());
      // the list may hold more than the short list shows: every row with "Show all", then "Show fewer" again
      assert.deepEqual((await p.evaluate(() => { $all(); const r = $rows(0), m = $list(0).querySelector(".more"); if (m.getAttribute("aria-expanded") === "true") m.click(); return r; })).sort(), sr);
      const grp = await p.evaluate(() => { const g = $list(0).querySelector(".grp"); return [g.hidden, g.textContent, g.querySelector("input").checked]; });
      assert.deepEqual(grp, [false, `Follow every national holiday of Serbia (${sr.length}), also those added later`, false]);
      await p.evaluate(() => $list(0).querySelector(".grp input").click());
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "serbia/national"] });
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.equal(await p.evaluate(() => $list(0).querySelector(".grp input").checked), true);
      await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("");
      assert.equal(await p.evaluate(() => $list(0).querySelector(".grp").hidden), true, "a kind alone names no group");
      await p.getByRole("combobox", { name: "Kind", exact: true }).selectOption("");
      await p.getByRole("combobox", { name: "State", exact: true }).selectOption("on");
      assert.equal(await p.evaluate(() => $list(0).querySelector(".count").textContent), `The next 8 of ${n.romania + sr.length} holidays`);
      await p.getByRole("combobox", { name: "State", exact: true }).selectOption("");
      await p.evaluate(() => $all());
      // the four states: a grey tick unticked → "switched off by you" → back; an empty box → coloured tick → off
      const look = (id) => p.evaluate((x) => { const li = $list(0).querySelector(`li[data-id="${x}"]`), b = li.querySelector("input"); return [li.dataset.state, b.checked, b.classList.contains("inh"), li.querySelector(".sub").textContent.split(" · ").slice(2).join(" · ")]; }, id);
      assert.deepEqual(await look("paste-ro"), ["inherited", true, true, ""]);
      assert.deepEqual(await look("paques-fr"), ["off", false, false, ""]);
      await p.getByRole("checkbox", { name: "Paște", exact: true }).click();
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.deepEqual(await look("paste-ro"), ["excluded", false, false, "switched off by you"]);
      await p.getByRole("checkbox", { name: "Pâques", exact: true }).click();
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.deepEqual(await look("paques-fr"), ["added", true, false, "added by you"]);
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "serbia/national"], holidays: { "paques-fr": true, "paste-ro": false } });
      assert.equal(await p.evaluate(() => $ed(".lbl").textContent), `Romania · Serbia national · 1 added · 1 off · ${n.romania + sr.length} holidays on`);
      // Clear my changes, with an inline confirm
      await p.getByRole("button", { name: "Clear my 2 changes" }).click();
      assert.equal(await p.evaluate(() => $list(0).querySelector(".ask span").textContent), "Clear 2 changes made by hand?");
      await p.getByRole("button", { name: "Keep", exact: true }).first().click();
      assert.deepEqual(await p.evaluate(() => $last().config.shows.holidays), { "paques-fr": true, "paste-ro": false }, "Keep: nothing changes");
      await p.getByRole("button", { name: "Clear my 2 changes" }).click();
      await p.getByRole("button", { name: "Clear", exact: true }).click();
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "serbia/national"] });
      // the row's text: country, kind as plain text, the next date, short
      const row = await p.evaluate(() => { const li = $list(0).querySelector('li[data-id="caloianul-ro"]'); return { sub: li.querySelector(".sub").textContent, short: li.querySelector(".nx").textContent }; });
      assert.equal(row.sub, "Romania · Regional · Muntenia, Dobrogea");
      assert.match(row.short, /^\d{1,2} \w{3}/);
    }, { haform });

    edTest("countries: Add a country, the National and Regional toggle buttons, the remove button, both off removes it; keyboard, names and focus", async (p) => {
      await ready(p);
      await helpers(p);
      assert.equal(await p.evaluate(() => $ed(".tc").textContent), "Calendars");
      await p.getByLabel("Add a calendar").selectOption("france");
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "france"] });
      await p.evaluate(() => window.ed.setConfig($last().config));
      const fr = await p.evaluate(() => [...$ed('.cal[data-calendar="france"]').querySelectorAll("button")].map((i) => [i.textContent, i.getAttribute("aria-pressed"), i.getAttribute("aria-label")]));
      assert.equal(fr.length, 3);
      assert.match(fr[0][0], /^National \d+$/);
      assert.deepEqual(fr.map((x) => x[1]), ["true", "true", null], "both pressed when added");
      assert.equal(fr[0][2], `${fr[0][0]}, France`, "the name says the country, and holds the visible text");
      assert.equal(fr[2][2], "Remove France");
      assert.equal(await p.evaluate(() => [...$ed(".cal").querySelectorAll("button")].some((b) => /Show in list/.test(b.textContent))), false, "no Show in list");
      await p.getByRole("button", { name: /^Regional \d+, France$/ }).click();
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania", "france/national"] });
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.deepEqual(await p.evaluate(() => [$focus().dataset.half, $focus().closest(".cal").dataset.calendar, $focus().getAttribute("aria-pressed")]), ["regional", "france", "false"], "the focus stays on the button");
      // keyboard: Enter on National: both off removes the country, the focus goes to Add a country
      await p.getByRole("button", { name: /^National \d+, France$/ }).focus();
      await p.keyboard.press("Enter");
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", shows: { cultures: ["romania"] } }, "both off: the country is gone (the calendars stay written down)");
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.equal(await p.evaluate(() => $focus() === $ed(".addsel")), true);
      // the remove button
      await p.getByLabel("Add a calendar").selectOption("serbia");
      await p.evaluate(() => window.ed.setConfig($last().config));
      await p.getByRole("button", { name: "Remove Serbia" }).click();
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", shows: { cultures: ["romania"] } });
      await p.evaluate(() => window.ed.setConfig($last().config));
      // keyboard on a holiday's checkbox
      const box = p.getByRole("checkbox", { name: "Moș Nicolae" });
      await p.getByRole("searchbox", { name: "Search holidays" }).fill("nicolae");
      assert.equal(await box.evaluate((b) => b.getRootNode().getElementById(b.getAttribute("aria-describedby")).textContent), "Romania · National");
      await box.focus();
      await p.keyboard.press("Space");
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania"], holidays: { "mos-nicolae-ro": false } });
      await p.evaluate(() => window.ed.setConfig($last().config));
      assert.equal(await box.evaluate((b) => b.getRootNode().activeElement === b), true, "the focus stays on the checkbox");
      // everyday shows: a short list of switches
      await p.getByRole("switch", { name: "Snowman" }).click();
      assert.deepEqual(await p.evaluate(() => $last().config.shows), { cultures: ["romania"], holidays: { "mos-nicolae-ro": false }, everyday: { snowman: false } });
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
      // with it, every calendar file once (the editor lists every holiday; docs/DECISIONS.md, "Show files")
      const cals = p.reqs.filter((r) => /skyfolk-calendar-/.test(r.url));
      assert.deepEqual(cals.map((r) => new URL(r.url).pathname + new URL(r.url).search).sort(), Object.keys(await p.evaluate(() => sfTest.CULTURES)).sort().map((c) => `/tests/.build/skyfolk-calendar-${c}.js?v=test`), "every calendar file once, next to the card, with its query string");
      assert.ok(cals.every((r) => r.at >= t0), "only once the shell is shown");
      const other = p.reqs.filter((r) => !/\/tests\/browser\/mock\/editor\.html|\/tests\/\.build\/skyfolk(-editor|-calendar-[a-z]+)?\.js\?v=test$|^data:/.test(r.url));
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
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", breaks: true, shows: { cultures: ["romania"] } });
      await p.evaluate(() => window.ed.setConfig($last().config));
      const play = p.getByLabel("Play for (minutes)"), rest = p.getByLabel("Rest for (minutes)");
      assert.equal(await play.isVisible(), true);
      assert.equal(await play.inputValue(), "1");
      await play.fill("");
      await play.pressSequentially("5");
      assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", breaks: true, play_minutes: 5, shows: { cultures: ["romania"] } });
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
      await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("");
      await p.evaluate(() => $all()); // every row of both lists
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
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", intensity: 50, shows: { holidays: { "craciun-ro": "no" } }, preview: { phase: "night" }, versions: { intensity: 2 } });
    assert.equal(await p.evaluate(() => $ed(".also").textContent), "Also set in YAML: preview");
  }, { haform: true, cfg: { type: "custom:skyfolk-card", shows: { holidays: { "craciun-ro": "no" } }, preview: { phase: "night" } } });

  edTest("not in this version: listed with a remove button; reset by an update: named, and dropped with the first change so that Save drops it (opening hands the dialog nothing); Reset all with an inline confirm", async (p) => {
    await ready(p);
    await helpers(p);
    const got = await p.evaluate(() => ({ unk: [...window.ed.shadowRoot.querySelectorAll(".unk li")].map((li) => li.firstChild.textContent), reset: $ed(".rs").textContent, first: window.changes[0] && window.changes[0].config }));
    assert.deepEqual(got.unk, ["calendar atlantis", "holiday zz-future"]);
    assert.match(got.reset, /^Reset by an update: Take breaks and Animation strength\. The value stored before has no effect now; it is dropped when you change any setting and save\.$/, "a decimal of before the percents (intensity 0.5) too");
    assert.equal(got.first, undefined, "opening hands the dialog nothing, so Cancel asks nothing");
    await p.getByRole("button", { name: "Remove calendar atlantis" }).click();
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", grid_options: { columns: 12 }, feels_like: false, shows: { cultures: ["romania"], holidays: { "zz-future": true } } }, "the first change: the old values go from the text too");
    assert.match(await p.evaluate(() => $ed(".rs").textContent), /^Reset by an update: .*Take breaks/, "the note stays");
    await p.evaluate(() => window.ed.setConfig($last().config));
    assert.equal(await p.evaluate(() => !!$ed(".adv .rst")), true, "Reset all is at the end of Advanced");
    await p.evaluate(() => $open(".adv"));
    await p.getByRole("button", { name: "Reset all", exact: true }).click();
    assert.match(await p.evaluate(() => $ed(".rst .ask").textContent), /Every setting of the card goes back to its default\. Nothing is stored until you press Save\./);
    await p.getByRole("button", { name: "Keep", exact: true }).click();
    assert.equal(await p.evaluate(() => $last().config.feels_like), false);
    await p.getByRole("button", { name: "Reset all", exact: true }).click();
    await p.getByRole("button", { name: "Reset all settings" }).click();
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", grid_options: { columns: 12 }, entity: "weather.backyard" }, "type, Home Assistant's own keys, the first weather entity; nothing about the shows (the card follows its home's calendar)");
    assert.equal(await p.evaluate(() => $focus() === $ed(".ra")), true, "the focus back on Reset all");
  }, { haform: true, cfg: { type: "custom:skyfolk-card", grid_options: { columns: 12 }, intensity: 0.5, feels_like: false, breaks: true, versions: { breaks: 9 }, shows: { cultures: ["romania", "atlantis"], holidays: { "zz-future": true } } } });

  edTest("Reset all lands on the home's calendar (Portugal here), as a new card from the picker would: nothing written about the shows", async (p) => {
    await p.evaluate(() => { window.hass = { ...window.hass, config: { country: "PT" } }; window.openEditor(); });
    await ready(p);
    await helpers(p);
    await p.evaluate(() => $open(".adv"));
    await p.getByRole("button", { name: "Reset all", exact: true }).click();
    await p.getByRole("button", { name: "Reset all settings" }).click();
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", entity: "weather.backyard" });
    await p.evaluate(() => window.ed.setConfig($last().config));
    assert.match(await p.evaluate(() => $ed(".lbl").textContent), /^Portugal · \d+ holidays on$/, "a Portuguese home's bare card follows Portugal");
    assert.deepEqual(await p.evaluate(() => [...$ed(".cals").children].map((c) => c.dataset.calendar)), ["portugal"]);
    assert.deepEqual(await p.evaluate(() => $last().config), await p.evaluate(() => ({ type: "custom:skyfolk-card", ...customElements.get("skyfolk-card").getStubConfig(window.hass) })), "the picker's stub");
  }, { haform: true, query: { later: "1" }, cfg: { type: "custom:skyfolk-card", intensity: 80, versions: { intensity: 2 }, shows: { cultures: ["france"], holidays: { "paste-ro": true } } } });

  edTest("a weather entity that is set but missing, and an unavailable sun entity: each says what is wrong, in its section, which opens by itself and says so in its header", async (p) => {
    const warn = () => p.evaluate(() => [".weather .nw", ".adv .ns"].map((s) => { const w = window.ed.shadowRoot.querySelector(s); return w.hidden ? null : w.textContent; }));
    const head = () => p.evaluate(() => [".weather", ".adv"].map((s) => { const d = window.ed.shadowRoot.querySelector(s); return [d.open, d.querySelector("summary .sv").textContent]; }));
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "sun.sun": { entity_id: "sun.sun", state: "unavailable", attributes: {} } } }; window.openEditor(); });
    await ready(p);
    const [nw, ns] = await warn();
    assert.match(nw, /^The weather entity weather\.gone was not found.*"Weather unavailable"/);
    assert.match(ns, /^The sun entity \(sun\.sun\) is unavailable right now.*home's location/);
    assert.doesNotMatch(ns, /integration is missing/);
    assert.deepEqual(await head(), [[true, "⚠ weather.gone not found"], [true, "⚠ sun.sun unavailable"]]);
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "weather.gone": { entity_id: "weather.gone", state: "sunny", attributes: { temperature: 3, humidity: 80, wind_speed: 12 } }, "sun.sun": { entity_id: "sun.sun", state: "above_horizon", attributes: { elevation: 20, rising: true } } } }; window.ed.hass = window.hass; });
    assert.deepEqual(await warn(), [null, null]);
    assert.deepEqual((await head()).map((x) => x[1]), ["weather.gone · feels-like colours on", "sun.sun · default temperature bands"], "all well: the header says what is set");
  }, { haform: true, cfg: { type: "custom:skyfolk-card", entity: "weather.gone" } });

  edTest("no sun.sun and no weather entity: a warning for each, saying how to add it; gone once they are there", async (p) => {
    const warn = () => p.evaluate(() => [".weather .nw", ".adv .ns"].map((s) => { const w = window.ed.shadowRoot.querySelector(s); return w.hidden ? null : w.textContent; }));
    await p.evaluate(() => { window.hass = { ...window.hass, states: { "sensor.temperature": window.hass.states["sensor.temperature"] } }; window.openEditor(); });
    await ready(p);
    const [nw, ns] = await warn();
    assert.match(nw, /^No weather entity found\..*clear sky.*Settings, Devices & services, Add integration/);
    assert.match(ns, /^No sun entity \(sun\.sun\) found.*Settings, Devices & services, Add integration, Sun\.$/);
    const box = await p.evaluate(() => [".weather .nw", ".adv .ns"].map((s) => { const b = window.ed.shadowRoot.querySelector(s).getBoundingClientRect(); return b.width > 0 && b.height > 0; }));
    assert.deepEqual(box, [true, true], "seen: Weather and Advanced opened by themselves");
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "weather.home": { entity_id: "weather.home", state: "sunny", attributes: { temperature: 12, humidity: 60, wind_speed: 5 } } } }; window.ed.hass = window.hass; });
    assert.deepEqual((await warn()).map((w) => w && w.slice(0, 12)), [null, "No sun entit"], "the weather entity came: its warning goes");
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "sun.sun": { entity_id: "sun.sun", state: "above_horizon", attributes: { elevation: 20, rising: true } } } }; window.ed.hass = window.hass; });
    assert.deepEqual(await warn(), [null, null]);
    assert.deepEqual(await p.evaluate(() => window.changes.length), 0, "a warning writes nothing");
  }, { haform: true, query: { later: "1" } });

  edTest("no sun entity and no location in Home Assistant: the warning says the sky follows a fixed day of 07:00 to 19:00 and where the location is set; a location brings the usual words back; with the sun entity there and the location 0, 0 it says the fixed day too", async (p) => {
    const ns = () => p.evaluate(() => { const w = window.ed.shadowRoot.querySelector(".adv .ns"); return w.hidden ? null : w.textContent; });
    await p.evaluate(() => { const { "sun.sun": _, ...states } = window.hass.states; window.hass = { ...window.hass, states }; window.openEditor(); });
    await ready(p);
    assert.match(await ns(), /^No sun entity \(sun\.sun\) found: the Sun integration is missing, and no location is set in Home Assistant, so the sky follows a fixed day: sunrise at 07:00, sunset at 19:00\. To set the location: Settings, System, General\./);
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "sun.sun": { entity_id: "sun.sun", state: "unavailable", attributes: {} } } }; window.ed.hass = window.hass; });
    assert.match(await ns(), /^The sun entity \(sun\.sun\) is unavailable right now, and no location is set in Home Assistant.*fixed day: sunrise at 07:00, sunset at 19:00/);
    await p.evaluate(() => { window.hass = { ...window.hass, config: { ...window.hass.config, latitude: 52, longitude: 5 } }; window.ed.hass = window.hass; });
    assert.match(await ns(), /^The sun entity \(sun\.sun\) is unavailable right now\. Until it is back, the card works out the time of day from the home's location/);
    // the sun entity there, the location 0, 0 (never set): the card follows the fixed day all the same, and the warning says so
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "sun.sun": { entity_id: "sun.sun", state: "above_horizon", attributes: { elevation: 20, rising: true } } }, config: { ...window.hass.config, latitude: 0, longitude: 0 } }; window.ed.hass = window.hass; });
    assert.equal(await ns(), "No location is set in Home Assistant, so the sky follows a fixed day: sunrise at 07:00, sunset at 19:00. To set the location: Settings, System, General.");
    assert.equal(await p.evaluate(() => window.ed.shadowRoot.querySelector(".adv .sv").textContent), "⚠ No location set", "the closed header says so");
    await p.evaluate(() => { window.hass = { ...window.hass, config: { ...window.hass.config, latitude: 52, longitude: 5 } }; window.ed.hass = window.hass; });
    assert.equal(await ns(), null, "a real location and the sun entity: no warning");
    assert.deepEqual(await p.evaluate(() => window.changes.length), 0, "a warning writes nothing");
  }, { haform: true, query: { later: "1", loc: "none" } });


  // Shows without the sky (docs/DECISIONS.md, "Shows without the sky").
  edTest("\"Sky and weather\" leads the Sky section: off hides the sliders (their values kept) and writes only sky: false; the texts follow; on again leaves it out", async (p) => {
    await ready(p);
    await helpers(p);
    const look = () => p.evaluate(() => ({
      first: $ed(".sky summary").nextElementSibling.dataset.slot,
      sliders: $ed('[data-slot="sky"]').hidden, both: $ed(".sb").hidden ? null : $ed(".sb").textContent, line: $ed(".wl").hidden ? null : $ed(".wl").textContent,
      head: $ed(".sky .sv").textContent,
      words: [haForm("weather").computeLabel({ name: "feels_like" }), haForm("seasonal").computeHelper({ name: "seasonal" })],
      data: [haForm("skyon").data, haForm("sky").data],
    }));
    const switchForm = await p.evaluate(() => [haForm("skyon").schema, haForm("skyon").computeLabel({ name: "sky" }), haForm("skyon").computeHelper({ name: "sky" })]);
    assert.deepEqual(switchForm, [[{ name: "sky", selector: { boolean: {} } }], "Sky and weather", "Off: no sky behind the dashboard and no puddles. The dashboard keeps its own background. The weather strip stays, and the shows still play and still follow the real weather."]);
    assert.deepEqual(await look(), {
      first: "skyon", sliders: false, both: null, line: null, head: "Animation 80%",
      words: ["Colour the sky by the \"feels like\" temperature", "Off: no shows; the sky stays"], data: [{ sky: true }, { intensity: 80, band_strength: 100, phase_strength: 100 }],
    });
    await p.evaluate(() => haForm("skyon").fire({ sky: false }));
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", sky: false, intensity: 80, shows: { cultures: ["romania"] }, versions: { intensity: 2 } });
    assert.deepEqual(await look(), {
      first: "skyon", sliders: true, both: null, line: "The strip and the shows follow this weather.", head: "Off: the dashboard keeps its own background",
      words: ["Use the \"feels like\" temperature", "Off: no shows; the weather strip stays"], data: [{ sky: false }, { intensity: 80, band_strength: 100, phase_strength: 100 }],
    });
    await p.evaluate(() => haForm("seasonal").fire({ seasonal: false }));
    assert.equal((await look()).both, "The sky and the shows are both off: only the weather strip shows.");
    await p.evaluate(() => haForm("skyon").fire({ sky: true }));
    assert.deepEqual(await p.evaluate(() => $last().config), { type: "custom:skyfolk-card", intensity: 80, seasonal: false, shows: { cultures: ["romania"] }, versions: { intensity: 2 } }, "on is the default: left out");
    const back = await look();
    assert.deepEqual([back.sliders, back.both, back.line, back.head], [false, null, null, "Animation 80%"]);
    // Reset all leaves it unset
    await p.evaluate(() => haForm("skyon").fire({ sky: false }));
    await p.evaluate(() => { $open(".adv"); $ed(".ra").click(); $ed(".rst .yes").click(); });
    assert.equal("sky" in (await p.evaluate(() => $last().config)), false);
  }, { haform: true, cfg: { type: "custom:skyfolk-card", intensity: 80, versions: { intensity: 2 } } });

  edTest("the sky off in the editor's own form: the switch, the sliders gone, the labels drawn again without the sky", async (p) => {
    await ready(p);
    const labels = () => p.evaluate(() => [...window.ed.shadowRoot.querySelector('[data-slot="weather"] > sf-form').shadowRoot.querySelectorAll("label")].map((l) => l.textContent));
    assert.deepEqual(await labels(), ["Weather entity", "Colour the sky by the \"feels like\" temperature"]);
    await p.getByText("Sky", { exact: true }).click();
    await p.getByRole("checkbox", { name: "Sky and weather" }).uncheck();
    assert.deepEqual(await p.evaluate(() => window.changes.map((c) => c.config)), [{ type: "custom:skyfolk-card", sky: false, shows: { cultures: ["romania"] } }]);
    assert.equal(await p.locator('[data-slot="sky"] sf-form input[data-name="intensity"]').isVisible(), false, "the sliders are not shown");
    assert.deepEqual(await labels(), ["Weather entity", "Use the \"feels like\" temperature"]);
    await p.getByRole("checkbox", { name: "Sky and weather" }).check();
    assert.deepEqual(await p.evaluate(() => window.changes[1].config), { type: "custom:skyfolk-card", shows: { cultures: ["romania"] } });
    assert.equal(await p.locator('[data-slot="sky"] sf-form input[data-name="intensity"]').isVisible(), true);
    assert.deepEqual(await labels(), ["Weather entity", "Colour the sky by the \"feels like\" temperature"]);
  }, { cfg: { type: "custom:skyfolk-card" } });

  // A view's own background wins over the sky (docs/DECISIONS.md, "The sky"):
  // the editor says so under the switch, read from the view's configuration
  // or from the page, and writes nothing; its tooltip offers the two ways out.
  const VIEW_LINE = "This view has its own background image, which covers the sky.";
  const viewLook = (p) => p.evaluate(() => ({ line: $ed(".vb").hidden ? null : $ed(".vt").textContent, after: $ed(".vb").previousElementSibling.dataset.slot, head: $ed(".sky .sv").textContent, open: $ed(".sky").open }));
  edTest("a view with its own background (its configuration): one line under the switch in the info look, the Sky section's header says it (no warning look) and opens once; none with the sky off", async (p) => {
    await ready(p);
    await helpers(p);
    assert.deepEqual(await viewLook(p), { line: VIEW_LINE, after: "skyon", head: "Covered by the view's background image", open: true });
    assert.equal(await p.evaluate(() => { const b = $ed(".vb").getBoundingClientRect(); return b.width > 0 && b.height > 0; }), true, "seen");
    assert.deepEqual(await p.evaluate(() => [$ed(".vb").className, $ed(".sky").classList.contains("warned")]), ["warn info vb", false], "a state the user chose, not a warning");
    assert.equal(await p.evaluate(() => window.changes.length), 0, "it writes nothing");
    await p.evaluate(() => haForm("skyon").fire({ sky: false }));
    assert.deepEqual(await viewLook(p), { line: null, after: "skyon", head: "Off: the dashboard keeps its own background", open: true }, "with the sky off the switch's own text says it");
    await p.evaluate(() => { $ed(".sky").open = false; haForm("skyon").fire({ sky: true }); });
    assert.deepEqual(await viewLook(p), { line: VIEW_LINE, after: "skyon", head: "Covered by the view's background image", open: false }, "opened once");
    assert.equal(await p.evaluate(() => document.documentElement.style.cssText), "", "nothing on <html>");
  }, { haform: true, query: { dash: JSON.stringify({ views: [{ title: "Home", background: "center / cover no-repeat url('/local/bg.png') fixed", cards: [{ type: "custom:skyfolk-card" }] }] }) } });
  edTest("a view with its own background (on the page: hui-view-background's --view-background): the same line; gone with it", async (p) => {
    await ready(p);
    await helpers(p);
    assert.deepEqual(await viewLook(p), { line: VIEW_LINE, after: "skyon", head: "Covered by the view's background image", open: true });
    assert.equal(await p.evaluate(() => window.viewBg.style.getPropertyValue("--view-background")), "center / cover url(\"/local/bg.png\")", "the page's value is left as it is");
    await p.evaluate(() => { window.viewBg.style.removeProperty("--view-background"); window.ed.setConfig({ type: "custom:skyfolk-card" }); });
    assert.deepEqual(await viewLook(p), { line: null, after: "skyon", head: "Default strengths", open: true });
    assert.equal(await p.evaluate(() => window.changes.length), 0);
    assert.equal(await p.evaluate(() => document.documentElement.style.cssText), "");
  }, { query: { viewbg: "center / cover url(\"/local/bg.png\")" } });
  edTest("a view without a background of its own: no line", async (p) => {
    await ready(p);
    await helpers(p);
    assert.deepEqual(await viewLook(p), { line: null, after: "skyon", head: "Default strengths", open: false });
  }, { query: { viewbg: "", dash: JSON.stringify({ views: [{ title: "Home", background: { opacity: 40 }, cards: [] }, { background: "url(x)", cards: [] }] }) } });
  // The card's rule (core/78-view-background.js): the page wins whenever it
  // has a hui-view-background; the configuration only without one.
  edTest("the page's view background decides when there is one: an image in the configuration but none painted, no line; one that does not fill the view (Fit view, no repeat), no line; the configuration only without one on the page", async (p) => {
    await ready(p);
    await helpers(p);
    assert.equal((await viewLook(p)).line, null, "the page paints nothing: the configuration's image is not counted");
    await p.evaluate(() => { window.viewBg.style.setProperty("--view-background", "center / contain no-repeat url('/local/bg.png')"); window.ed.setConfig({ type: "custom:skyfolk-card" }); });
    assert.equal((await viewLook(p)).line, null, "Fit view, not repeated: the sky shows around it");
    await p.evaluate(() => { window.viewBg.style.setProperty("--view-background", "center / contain repeat url('/local/bg.png')"); window.ed.setConfig({ type: "custom:skyfolk-card" }); });
    assert.equal((await viewLook(p)).line, VIEW_LINE, "repeated, it fills the view");
    await p.evaluate(() => { window.viewBg.style.setProperty("--view-background-opacity", "50%"); window.ed.setConfig({ type: "custom:skyfolk-card" }); });
    assert.equal((await viewLook(p)).line, null, "at 50% the sky shows through");
    await p.evaluate(() => { window.viewBg.remove(); window.ed.setConfig({ type: "custom:skyfolk-card" }); });
    assert.equal((await viewLook(p)).line, VIEW_LINE, "no view background on the page: the configuration's image counts");
    assert.equal(await p.evaluate(() => window.changes.length), 0);
  }, { query: { viewbg: "", dash: JSON.stringify({ views: [{ title: "Home", background: { image: "/local/bg.png" }, cards: [{ type: "custom:skyfolk-card" }] }] }) } });

  // The tooltip, a disclosure: opened by hover, a tap, Enter or Space (not
  // by the focus alone); the two ways out; "Turn off the sky" writes sky: false only when clicked.
  const BG_DASH = { query: { dash: JSON.stringify({ views: [{ title: "Home", background: { image: { media_content_id: "media-source://media_source/local/bg.png" } }, cards: [{ type: "custom:skyfolk-card" }] }] }) } };
  const tipLook = (p) => p.evaluate(() => {
    const q = $ed(".vq"), t = $ed(".tip");
    return { open: !t.hidden, expanded: q.getAttribute("aria-expanded"), seen: t.getBoundingClientRect().height > 0 };
  });
  const TIP_TEXT = [
    "Keep the image and turn the sky off. The shows and the weather strip stay.",
    "Turn off the sky",
    "Or remove the view's background image to see the sky:",
    "Close this dialog (Save keeps your changes here). If the dashboard is no longer in edit mode, select Edit dashboard at the top right.",
    "Next to the view's name, select Edit view (the pencil).",
    "Open the Background tab.",
    "Under Background image, select Clear picture, or lower Background opacity to let the sky show through (not to 0: Home Assistant then shows the picture in full).",
    "Select Save, then Done.",
  ];
  edTest("the view background's tooltip: closed at first, a disclosure (aria-expanded, aria-controls; no tooltip role, nothing describedby); hover opens it and leaving closes it; a click pins it; nothing written", async (p) => {
    await ready(p);
    await helpers(p);
    const a = await p.evaluate(() => {
      const q = $ed(".vq"), t = $ed(".tip");
      return { button: q.textContent, controls: q.getAttribute("aria-controls"), described: q.getAttribute("aria-describedby"), id: t.id, role: t.getAttribute("role"), text: [...t.querySelectorAll("p,button,li")].map((x) => x.textContent) };
    });
    assert.deepEqual(a, { button: "What can I do?", controls: "sf-vbtip", described: null, id: "sf-vbtip", role: null, text: TIP_TEXT });
    assert.deepEqual(await tipLook(p), { open: false, expanded: "false", seen: false });
    await p.locator(".vq").hover();
    assert.deepEqual(await tipLook(p), { open: true, expanded: "true", seen: true }, "hover opens it");
    await p.locator(".tip li").first().hover();
    assert.equal((await tipLook(p)).open, true, "the pointer inside it keeps it open");
    await p.mouse.move(5, 5);
    assert.equal((await tipLook(p)).open, false, "leaving closes it");
    await p.locator(".vq").click();
    await p.mouse.move(5, 5);
    assert.equal((await tipLook(p)).open, true, "a click pins it");
    await p.locator(".vq").click();
    assert.equal((await tipLook(p)).open, false, "a second click closes it");
    assert.equal(await p.evaluate(() => window.changes.length), 0, "it writes nothing");
  }, { haform: true, ...BG_DASH });
  edTest("the view background's tooltip by keyboard: focus alone opens nothing, Enter and Space open it at the first press and close it at the next, Tab reaches Turn off the sky, Escape closes it (default prevented, not reaching the dialog) with the focus back on its button; Turn off the sky writes sky: false once", async (p) => {
    await ready(p);
    await helpers(p);
    await p.evaluate(() => {
      window.escaped = 0;
      window.host.addEventListener("keydown", (e) => { if (e.key === "Escape") window.escaped++; });
      window.addEventListener("keydown", (e) => { if (e.key === "Escape") window.esc = e; }, true);
    });
    await p.locator(".vq").focus();
    assert.deepEqual(await tipLook(p), { open: false, expanded: "false", seen: false }, "the focus alone opens nothing");
    await p.keyboard.press("Enter");
    assert.deepEqual(await tipLook(p), { open: true, expanded: "true", seen: true }, "Enter opens it at the first press");
    await p.keyboard.press("Enter");
    assert.equal((await tipLook(p)).open, false, "the next Enter closes it");
    await p.keyboard.press("Space");
    assert.equal((await tipLook(p)).open, true, "Space opens it at the first press");
    await p.keyboard.press("Space");
    assert.equal((await tipLook(p)).open, false, "the next Space closes it");
    await p.keyboard.press("Enter");
    await p.keyboard.press("Tab");
    assert.equal(await p.evaluate(() => $focus().className), "skyoff");
    await p.keyboard.press("Escape");
    assert.equal((await tipLook(p)).open, false);
    assert.equal(await p.evaluate(() => [window.escaped, window.esc.defaultPrevented, $focus().className]).then((x) => x.join()), "0,true,vq", "the Escape stays with the tooltip, its default prevented (a native dialog would close); the focus back on its button");
    await p.keyboard.press("Enter");
    assert.equal((await tipLook(p)).open, true, "Enter opens it again");
    await p.keyboard.press("Tab");
    assert.equal(await p.evaluate(() => $focus().className), "skyoff");
    assert.equal((await tipLook(p)).open, true, "the focus inside it keeps it open");
    assert.equal(await p.evaluate(() => window.changes.length), 0);
    await p.keyboard.press("Enter");
    assert.deepEqual(await p.evaluate(() => window.changes.map((c) => c.config)), [{ type: "custom:skyfolk-card", sky: false, shows: { cultures: ["romania"] } }], "one config-changed, the card's own, sky: false");
    assert.deepEqual(await viewLook(p), { line: null, after: "skyon", head: "Off: the dashboard keeps its own background", open: true }, "the line goes with the sky");
    assert.equal(await p.evaluate(() => haForm("skyon").shadowRoot.querySelector('input[data-name="sky"]').checked), false, "the switch follows (not greyed out)");
    assert.equal(await p.evaluate(() => haForm("skyon").shadowRoot.querySelector('input[data-name="sky"]').disabled), false);
    assert.equal(await p.evaluate(() => $ed(".say").textContent), "The sky is off. Press Save to keep it.");
    // the sky on again: the line and its closed tooltip are back
    await p.evaluate(() => haForm("skyon").fire({ sky: true }));
    assert.equal((await viewLook(p)).line, VIEW_LINE);
    assert.deepEqual(await tipLook(p), { open: false, expanded: "false", seen: false });
  }, { haform: true, ...BG_DASH });
  edTest("the view background's tooltip by touch: a tap opens it, a tap on its button again closes it", async (p) => {
    await ready(p);
    await helpers(p);
    await p.locator(".vq").tap();
    assert.deepEqual(await tipLook(p), { open: true, expanded: "true", seen: true });
    await p.locator(".vq").tap();
    assert.equal((await tipLook(p)).open, false);
    await p.locator(".vq").tap();
    await p.locator(".skyoff").tap();
    assert.deepEqual(await p.evaluate(() => window.changes.map((c) => c.config)), [{ type: "custom:skyfolk-card", sky: false, shows: { cultures: ["romania"] } }]);
  }, { haform: true, touch: true, ...BG_DASH });

  edTest("Shows off: the lists greyed and the previews off, with the reason", async (p) => {
    await ready(p);
    await helpers(p);
    const got = await p.evaluate(() => {
      const li = $list(0).querySelector("li"), pv = li.querySelector(".pv"), why = li.querySelector(".why");
      return { off: $ed(".shows").classList.contains("off"), disabled: [...$list(0).querySelectorAll("li input[type=checkbox]")].every((b) => b.disabled), pv: pv.disabled, why: [why.hidden, why.textContent, why.getBoundingClientRect().width > 0, pv.getAttribute("aria-describedby") === why.id], cals: [...$ed(".cals").querySelectorAll("button")].every((i) => i.disabled), add: $ed(".addsel").disabled, now: $list(0).querySelectorAll(".now:not([hidden])").length, on: $ed(".lbl").textContent };
    });
    assert.deepEqual(got, { off: true, disabled: true, pv: true, why: [false, "Shows are switched off.", true, true], cals: true, add: true, now: 0, on: "Romania · 0 holidays on" }, "a disabled ▶ says why in visible words under it");
  }, { haform: true, cfg: { type: "custom:skyfolk-card", seasonal: false } });

  edTest("shows that share a day: ON NOW on each, and the \"they take turns\" note in the opened row", async (p) => {
    await ready(p);
    await helpers(p);
    const look = () => p.evaluate(() => {
      const row = (id) => $list(0).querySelector(`li[data-id="${id}"]`);
      if (row("opt-martie-ro").querySelector(".pv").getAttribute("aria-expanded") !== "true") row("opt-martie-ro").querySelector(".pv").click();
      return {
        now: [...$list(0).querySelectorAll("li")].filter((li) => !li.querySelector(".now").hidden).map((li) => li.dataset.id).sort(),
        note: row("opt-martie-ro").querySelector(".op .tn").textContent,
        why: row("opt-martie-ro").querySelector(".why").hidden,
      };
    });
    const a = await look();
    assert.deepEqual(a.now, ["martisor-ro", "opt-martie-ro"], "ON NOW marks every show that takes turns today");
    assert.equal(a.note, "shares its day with Mărțișor: they take turns");
    assert.equal(a.why, true, "an enabled ▶ has no reason under it");
    // Mărțișor unticked: 8 Martie plays alone, the note follows at once
    await p.evaluate(() => { const b = $list(0).querySelector('li[data-id="martisor-ro"] input'); b.click(); window.ed.setConfig($last().config); });
    const b = await look();
    assert.deepEqual(b.now, ["opt-martie-ro"]);
    assert.equal(b.note, "");
  }, { haform: true, route: (ctx) => ctx.clock.setFixedTime(new Date(2027, 2, 8, 12)) });

  edTest("the dev build's editor uses its own names and file", async (p) => {
    await ready(p);
    const got = await p.evaluate(() => ({ shell: window.ed.localName, list: [...window.ed.shadowRoot.querySelectorAll("*")].find((e) => e.localName.endsWith("show-list")).localName, form: window.ed.shadowRoot.querySelector('[data-slot="sky"]').firstElementChild.localName }));
    assert.deepEqual(got, { shell: "skyfolk-card-dev-editor", list: "sf-dev-show-list", form: "sf-dev-form" });
    assert.deepEqual(p.reqs.filter((r) => /editor\.js/.test(r.url)).map((r) => new URL(r.url).pathname), ["/tests/.build/dev/skyfolk-dev-editor.js"]);
  }, { src: "/tests/.build/dev/skyfolk-dev.js?v=test", tag: "skyfolk-card-dev" });
});
describe("the today card's editor on a mock dashboard: a pointer to the Skyfolk card's editor, in every case", () => {
  const T = "custom:skyfolk-today-card", S = "custom:skyfolk-card";
  // the pointer's paragraphs once drawn, and what it holds
  const pointer = async (p) => {
    await until(p, () => !!(window.ed && window.ed.shadowRoot && window.ed.shadowRoot.querySelector("p")), null, LATER);
    await new Promise((r) => setTimeout(r, 300));
    return p.evaluate(() => {
      const r = window.ed.shadowRoot;
      return { tag: window.ed.localName, text: [...r.querySelectorAll("p")].map((x) => x.textContent), controls: r.querySelectorAll("input,button,select,textarea,ha-form,ha-selector,pre").length };
    });
  };
  const OWN = "This card has no settings of its own.";
  for (const [what, query, want] of [
    ["the Skyfolk card on this view", {}, [`${OWN} Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card on this view: the card with the weather strip. Close this dialog, then select Edit on that card.`]],
    ["two Skyfolk cards on this view: each has its own settings", { dash: JSON.stringify({ views: [{ cards: [{ type: T }, { type: S, intensity: 80, versions: { intensity: 2 } }, { type: S, intensity: 40, versions: { intensity: 2 } }] }] }) }, [`${OWN} Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card on this view: the card with the weather strip. Close this dialog, then select Edit on that card.`, "This view has 2 Skyfolk cards; each has its own settings."]],
    ["the Skyfolk card on another view (inside a section): that view named", { dash: JSON.stringify({ views: [{ title: "Home", cards: [{ type: T }] }, { title: "Garden", type: "sections", sections: [{ type: "grid", cards: [{ type: S }] }] }] }) }, [`${OWN} Skyfolk's settings (weather, calendars, holidays, the sky) are in the Skyfolk card on the view "Garden": the card with the weather strip. Close this dialog, go to that view, then select Edit on that card. Skyfolk plays only on views that have one.`]],
    ["no Skyfolk card on the dashboard: how to add one", { dash: JSON.stringify({ views: [{ cards: [{ type: T }] }] }) }, [`${OWN} There is no Skyfolk card on this dashboard yet. Add one: Add card, search for Skyfolk. It draws the sky behind the whole view. Its editor holds every setting.`]],
    ["a strategy's dashboard: take control first", { strategy: "1" }, [`${OWN} Skyfolk's settings are in the Skyfolk card. Take control of this dashboard first (Edit dashboard, then Take control), then edit the Skyfolk card.`]],
    ["a generated dashboard: take control first", { mode: "generated" }, [`${OWN} Skyfolk's settings are in the Skyfolk card. Take control of this dashboard first (Edit dashboard, then Take control), then edit the Skyfolk card.`]],
    ["a YAML dashboard: the Skyfolk card's entry", { mode: "yaml" }, [`${OWN} This dashboard is kept in YAML: Skyfolk's settings go in the Skyfolk card's entry (type: custom:skyfolk-card). The README lists every option.`]],
  ]) {
    edTest(`${what}; no controls, nothing handed to the dialog, nothing saved, the editor file never fetched`, async (p) => {
      const got = await pointer(p);
      assert.equal(got.tag, "skyfolk-today-card-editor");
      assert.deepEqual(got.text, want);
      assert.equal(got.controls, 0);
      assert.deepEqual(await p.evaluate(() => [window.changes.length, window.saves.length]), [0, 0]);
      assert.deepEqual(p.reqs.filter((r) => /skyfolk-editor\.js/.test(r.url)), [], "the editor file is not fetched");
      // the dialog hands it its config again (Home Assistant does after a code edit): still nothing
      await p.evaluate(() => window.ed.setConfig({ type: "custom:skyfolk-today-card", entity: "weather.home" }));
      await new Promise((r) => setTimeout(r, 300));
      assert.deepEqual(await p.evaluate(() => window.changes.length), 0);
      await p.evaluate(() => window.cancel());
      assert.deepEqual(await p.evaluate(() => window.saves.length), 0, "Cancel saves nothing");
    }, { haform: true, query: { today: "1", ...query } });
  }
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

describe("the preview, the copy and the list inside a dialog-sized box (dialog=1)", () => {
  const DLG = { haform: true, query: { dialog: "1" } };
  // what a row shows of a pick and of a copy, and where
  // the copy's status: "Preview link copied." on the opened row's copy
  // button, or the line with the link to copy by hand
  const row = (p, id) => p.evaluate((x) => {
    const li = $li(x), pk = li.querySelector(".pk"), cp = li.querySelector(".cp"), lk = li.querySelector(".lk"), cl = li.querySelector(".cl"), done = !li.querySelector(".op").hidden && cl.textContent !== "Copy preview link";
    return {
      pick: pk.hidden ? null : pk.querySelector("span").textContent, pickSeen: !pk.hidden && inView(pk), cancel: !pk.hidden && !pk.querySelector("button").hidden,
      copy: !cp.hidden ? cp.querySelector("span").textContent : done ? cl.textContent : null, copySeen: !cp.hidden ? inView(cp) : done && inView(cl),
      field: lk.hidden ? null : { value: lk.value, all: lk.selectionStart === 0 && lk.selectionEnd === lk.value.length, focused: $focus() === lk, seen: inView(lk), readOnly: lk.readOnly },
      filled: li.querySelector(".pv").classList.contains("on"), focusPv: $focus() === li.querySelector(".pv"), focusCopy: $focus() === cl, open: !li.querySelector(".op").hidden,
      say: $ed(".say").textContent, sayRole: $ed(".say").getAttribute("role"),
    };
  }, id);
  // ▶ opens the row (the whole list first, if the row is beyond the first 8), then a part
  const pick = async (p, id, part) => {
    await reach(p, id);
    await p.evaluate((i) => $li(i).querySelector(".pv").click(), id);
    if (part) await p.evaluate(([i, pt]) => $li(i).querySelector(`.op button[data-part="${pt}"]`).click(), [id, part]);
  };
  const copyLink = async (p, id) => {
    await reach(p, id);
    if (!(await p.evaluate((x) => !$li(x).querySelector(".op").hidden, id))) await p.locator(`li[data-id="${id}"] .pv`).click();
    await p.locator(`li[data-id="${id}"] .op .cl`).click();
  };

  edTest("a preview picked: the row closes and says so on a line of its own, inside the dialog's visible area, ▶ filled; one polite announcement; an everyday show too", async (p) => {
    await ready(p);
    await helpers(p);
    await pick(p, "mos-nicolae-ro", "day");
    const a = await row(p, "mos-nicolae-ro");
    const said = "Moș Nicolae, the day, plays on the dashboard when you close this dialog.";
    assert.deepEqual([a.pick, a.pickSeen, a.cancel, a.filled, a.focusPv, a.open], ["Plays the day on the dashboard when you close this dialog.", true, true, true, true, false], "seen where the user clicked, the row closed, the focus back on ▶");
    assert.deepEqual([a.say, a.sayRole], [said, "status"]);
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), "mos-nicolae-ro:day");
    assert.equal(await p.evaluate(() => $ed(".pend")), null, "no line far from the row");
    // an everyday show (no menu): the same in its row; the holiday's line goes
    await pick(p, "snowman");
    const b = await row(p, "snowman"), c = await row(p, "mos-nicolae-ro");
    assert.equal(b.pick, "Plays on the dashboard when you close this dialog.");
    assert.equal(b.say, "Snowman plays on the dashboard when you close this dialog.");
    assert.deepEqual([b.pickSeen, b.filled], [true, true]);
    assert.deepEqual([c.pick, c.filled], [null, false], "one pick at a time");
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), "snowman");
  }, DLG);

  edTest("copy link without a clipboard (plain http): copied inside the click by the fallback, said in the row; if that fails too, a selected field with the link", async (p) => {
    await ready(p);
    await helpers(p);
    assert.equal(await p.evaluate(() => navigator.clipboard), undefined);
    await copyLink(p, "mos-nicolae-ro");
    const link = await p.evaluate(() => $link("mos-nicolae-ro:day"));
    assert.deepEqual(await p.evaluate(() => window.__copies), [link], "the link, selected in a field, copied");
    const a = await row(p, "mos-nicolae-ro");
    assert.deepEqual([a.copy, a.copySeen, a.field, a.focusCopy, a.say], ["Preview link copied.", true, null, true, "Preview link copied."], "on the copy button, which keeps the focus");
    assert.equal(await p.evaluate(() => [...window.ed.shadowRoot.querySelectorAll("textarea")].length), 0, "the field used for the copy is gone");
    await until(p, () => $li("mos-nicolae-ro").querySelector(".cl").textContent === "Copy preview link", null, LATER); // for a few seconds only
    // both ways fail: the link in a field of the row, selected
    await p.evaluate(() => { window.__copyOk = false; });
    await copyLink(p, "mos-nicolae-ro");
    const b = await row(p, "mos-nicolae-ro");
    assert.equal(b.copy, "Copying did not work here. Copy the link from this field:");
    assert.deepEqual(b.field, { value: link, all: true, focused: true, seen: true, readOnly: true });
    assert.deepEqual(await p.evaluate(() => window.changes.length), 0, "nothing written");
  }, { ...DLG, route: clipboard("none") });

  edTest("copy link with a clipboard: the link without edit mode, said in the row", async (p) => {
    await ready(p);
    await helpers(p);
    await copyLink(p, "ignat-ro");
    const want = await p.evaluate(() => $link("ignat-ro:day"));
    assert.doesNotMatch(want, /edit=1/);
    assert.match(want, /#sf_preview=ignat-ro:day$/);
    await until(p, () => $li("ignat-ro").querySelector(".cl").textContent === "Preview link copied.");
    assert.equal(await p.evaluate(() => navigator.clipboard.readText()), want);
    const a = await row(p, "ignat-ro");
    assert.deepEqual([a.copy, a.copySeen], ["Preview link copied.", true]);
  }, { ...DLG, query: { dialog: "1", edit: "1" }, route: (ctx) => ctx.grantPermissions(["clipboard-read", "clipboard-write"]) });

  edTest("copy link when the clipboard refuses: the fallback copies it", async (p) => {
    await ready(p);
    await helpers(p);
    await copyLink(p, "ignat-ro");
    await until(p, () => window.__copies.length === 1);
    assert.deepEqual(await p.evaluate(() => window.__copies), [await p.evaluate(() => $link("ignat-ro:day"))]);
    await until(p, () => $li("ignat-ro").querySelector(".cl").textContent === "Preview link copied.");
    assert.equal((await row(p, "ignat-ro")).copy, "Preview link copied.");
  }, { ...DLG, route: clipboard("reject") });

  edTest("copy link when the browser's own clipboard refuses: the browser's copy command, read back from the clipboard", async (p) => {
    await ready(p);
    await helpers(p);
    const link = await p.evaluate(() => $link("ignat-ro:day"));
    await copyLink(p, "ignat-ro");
    await until(p, () => /copied|did not work/.test($li("ignat-ro").querySelector(".cl").textContent + $li("ignat-ro").querySelector(".cp").textContent));
    const a = await row(p, "ignat-ro");
    if (a.copy === "Preview link copied.") assert.equal(await p.evaluate(() => navigator.clipboard.readText()), link, "the real clipboard holds the link");
    else {
      // this browser refused the copy command after the clipboard's refusal (the gesture over): the field shows
      console.log("# note: the copy command was refused after the clipboard's refusal; checked the field instead");
      assert.deepEqual(a.field, { value: link, all: true, focused: true, seen: true, readOnly: true });
    }
  }, { ...DLG, route: async (ctx) => {
    await ctx.grantPermissions(["clipboard-read", "clipboard-write"]);
    await ctx.addInitScript(() => { Clipboard.prototype.writeText = () => Promise.reject(new DOMException("refused", "NotAllowedError")); });
  } });

  edTest("pick, then copy: the pick's line and its Cancel stay; Cancel forgets the pick", async (p) => {
    await ready(p);
    await helpers(p);
    await pick(p, "mos-nicolae-ro", "lead");
    await copyLink(p, "mos-nicolae-ro");
    const a = await row(p, "mos-nicolae-ro");
    assert.deepEqual([a.pick, a.cancel, a.copy, a.filled], ["Plays the lead-up on the dashboard when you close this dialog.", true, "Preview link copied.", true]);
    assert.deepEqual(await p.evaluate(() => window.__copies), [await p.evaluate(() => $link("mos-nicolae-ro:day"))]);
    await p.locator('li[data-id="mos-nicolae-ro"] .pk button').click();
    const b = await row(p, "mos-nicolae-ro");
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), null);
    assert.deepEqual([b.pick, b.filled, b.focusPv, b.say], [null, false, true, "Preview cancelled."], "the focus goes back to ▶");
  }, { ...DLG, route: clipboard("none") });

  edTest("the pick does not expire while the editor is open; once closed it expires, and an editor opened afterwards promises nothing; one opened before shows the pick still waiting", async (p) => {
    await ready(p);
    await helpers(p);
    await pick(p, "mos-nicolae-ro", "day");
    await p.evaluate(() => { sfTest.EDITOR_PICK.WAIT = 1000; });
    await p.waitForTimeout(2500);
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), "mos-nicolae-ro:day", "kept while the editor is open");
    assert.equal((await row(p, "mos-nicolae-ro")).pick !== null, true);
    // closed: no card here to play on, so after its time it is forgotten
    await p.evaluate(() => { window.old = window.ed; window.ed.remove(); });
    await until(p, () => sfTest.EDITOR_PICK.pick === null, null, LATER);
    assert.equal(await p.evaluate(() => [...window.old.shadowRoot.querySelectorAll("*")].filter((e) => e.localName.endsWith("show-list")).every((l) => [...l.shadowRoot.querySelectorAll(".pk")].every((x) => x.hidden))), true, "the closed editor heard of it and cleared its line");
    await p.evaluate(() => window.openEditor());
    await ready(p);
    await helpers(p);
    await reach(p, "mos-nicolae-ro");
    const gone = await p.evaluate(() => [$ed(".say").textContent, [$list(0), $list(1)].every((l) => [...l.querySelectorAll(".pk")].every((x) => x.hidden)), [...$list(0).querySelectorAll(".pv.on")].length]);
    assert.deepEqual(gone, ["", true, 0], "no stale promise");
    // a pick still waiting when the editor opens again: shown in its row,
    // a row far beyond the first 8 (Sânziene, in June), the list short
    await p.evaluate(() => { sfTest.EDITOR_PICK.WAIT = 120000; });
    await pick(p, "sanziene-ro", "after");
    await p.evaluate(() => { window.ed.remove(); window.openEditor(); });
    await ready(p);
    await helpers(p);
    await until(p, () => !!$li("sanziene-ro") && !$li("sanziene-ro").querySelector(".pk").hidden);
    const shown = () => p.evaluate(() => ({ hidden: $li("sanziene-ro").hidden, short: $list(0).querySelector(".more").getAttribute("aria-expanded") === "false", first8: $rows(0).slice(0, 8).includes("sanziene-ro"), pick: $li("sanziene-ro").querySelector(".pk").hidden ? null : $li("sanziene-ro").querySelector(".pk span").textContent }));
    const want = { hidden: false, short: true, first8: false, pick: "Plays the afterglow on the dashboard when you close this dialog." };
    assert.deepEqual(await shown(), want, "the picked row is shown after the first 8, without Show all");
    // outside the filters (a search that does not find it): still shown, with its line
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("nicolae");
    assert.deepEqual(await p.evaluate(() => [$rows(0).includes("sanziene-ro"), $rows(0).includes("mos-nicolae-ro"), $li("sanziene-ro").querySelector(".pk").hidden]), [true, true, false], "outside the search too");
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("");
    // Show all, then Show fewer: still there
    await p.evaluate(() => $all());
    await p.evaluate(() => $list(0).querySelector(".more").click());
    assert.deepEqual(await shown(), want, "after Show fewer");
    assert.equal((await row(p, "sanziene-ro")).pick, want.pick);
    await p.locator('li[data-id="sanziene-ro"] .pk button').click();
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), null, "and can be cancelled there");
    assert.deepEqual(await p.evaluate(() => [$rows(0).length, $rows(0).includes("sanziene-ro")]), [8, false], "once cancelled, the short list as before");
  }, DLG);

  edTest("a pick still waiting under an id from before 0.3.0 (christmas:lead) when the editor opens: shown in Crăciun's row", async (p) => {
    await ready(p);
    await helpers(p);
    await p.evaluate(() => { window.ed.remove(); sfTest.EDITOR_PICK.WAIT = 120000; sfTest.editorPreview("christmas:lead"); window.openEditor(); });
    await ready(p);
    await helpers(p);
    await until(p, () => !!$li("craciun-ro") && !$li("craciun-ro").querySelector(".pk").hidden);
    assert.match((await row(p, "craciun-ro")).pick, /lead-up/);
    await p.evaluate(() => sfTest.editorPreview(null));
  }, DLG);

  edTest("the Country filter opens on Followed: the followed countries' holidays and the hand ticks; All lists every holiday; a row changed by hand stays in view until the filters change; nothing followed: a line says how", async (p) => {
    await ready(p);
    await helpers(p);
    const n = await counts(p);
    const pt = await p.evaluate(() => sfTest.SEASONS.filter((s) => !sfTest.isEveryday(s) && s.cultures.includes("portugal")).map((s) => s.id).sort());
    const ro = await p.evaluate(() => sfTest.SEASONS.filter((s) => s.cultures && s.cultures.includes("romania") && !s.cultures.includes("portugal")).map((s) => s.id));
    assert.equal(await p.evaluate(() => $list(0).querySelector('[data-f="country"]').value), "followed");
    assert.equal(await p.evaluate(() => $list(0).querySelector(".count").textContent), `The next 8 of ${pt.length} holidays`);
    await p.evaluate(() => $all());
    const rows = (await p.evaluate(() => $rows(0))).sort();
    assert.deepEqual(rows, pt, "Portugal's holidays");
    assert.ok(!rows.some((id) => ro.includes(id)), "no Romanian row");
    assert.equal(await p.evaluate(() => $list(0).querySelector(".count").textContent), `${pt.length} holidays`);
    const country = p.getByRole("combobox", { name: "Calendar", exact: true });
    await country.selectOption("");
    assert.equal((await p.evaluate(() => $rows(0))).length, n.all, "All calendars: every holiday (the whole list stays open)");
    await p.getByRole("checkbox", { name: "Paște", exact: true }).click();
    await p.evaluate(() => window.ed.setConfig($last().config));
    await country.selectOption("followed");
    assert.ok((await p.evaluate(() => $rows(0))).includes("paste-ro"), "a hand tick is followed too");
    // unticked again under Followed: it stays until the filters change (a mis-click can be undone)
    await p.getByRole("checkbox", { name: "Paște", exact: true }).click();
    await p.evaluate(() => window.ed.setConfig($last().config));
    assert.deepEqual(await p.evaluate(() => [$rows(0).includes("paste-ro"), $li("paste-ro").dataset.state]), [true, "off"]);
    await country.selectOption("");
    await country.selectOption("followed");
    assert.equal(await p.evaluate(() => $rows(0).includes("paste-ro")), false, "gone once the filters changed");
    // nothing followed, nothing ticked
    await p.evaluate(() => window.ed.setConfig({ type: "custom:skyfolk-card", shows: { cultures: [] } }));
    const none = await p.evaluate(() => { const e = $list(0).querySelector(".empty"); return [$rows(0).length, e.hidden, e.textContent, inView(e) || e.getBoundingClientRect().height > 0, $list(0).querySelector("ul").hidden]; });
    assert.deepEqual(none, [0, false, "No holiday followed yet. Add a calendar above, or choose All calendars.", true, true]);
  }, { ...DLG, cfg: { type: "custom:skyfolk-card", shows: { cultures: ["portugal"] } } });

  edTest("a row kept in view after an untick goes with any other change: Portugal removed, the line for nothing followed, not one row", async (p) => {
    await ready(p);
    await helpers(p);
    const id = await p.evaluate(() => $rows(0)[0]);
    const name = await p.evaluate((x) => $li(x).querySelector(".nm").textContent, id);
    await p.getByRole("checkbox", { name, exact: true }).click();
    await p.evaluate(() => window.ed.setConfig($last().config));
    assert.deepEqual(await p.evaluate((x) => [$rows(0).includes(x), $li(x).dataset.state], id), [true, "excluded"], "unticked under Followed: kept in view");
    await p.getByRole("button", { name: "Remove Portugal" }).click();
    await p.evaluate(() => window.ed.setConfig($last().config));
    const look = await p.evaluate(() => { const e = $list(0).querySelector(".empty"); return [$rows(0), e.hidden, e.textContent, $list(0).querySelector("ul").hidden]; });
    assert.deepEqual(look, [[], false, "No holiday followed yet. Add a calendar above, or choose All calendars.", true]);
    // a tick kept in view stays through Home Assistant handing the config back (setConfig), not through a change of country
    await p.getByLabel("Add a calendar").selectOption("portugal");
    await p.evaluate(() => window.ed.setConfig($last().config));
    await p.getByRole("checkbox", { name, exact: true }).click();
    await p.evaluate(() => window.ed.setConfig($last().config));
    assert.equal(await p.evaluate((x) => $rows(0).includes(x), id), true);
    await p.getByRole("button", { name: /^National \d+, Portugal$/ }).click();
    await p.evaluate(() => window.ed.setConfig($last().config));
    const reg = await p.evaluate(() => sfTest.SEASONS.filter((s) => !sfTest.isEveryday(s) && s.cultures.includes("portugal") && sfTest.holidayKind(s) === "regional").map((s) => s.id));
    if (!reg.includes(id)) assert.equal(await p.evaluate((x) => $rows(0).includes(x), id), false, "a half switched off: the row kept in view goes");
  }, { ...DLG, cfg: { type: "custom:skyfolk-card", shows: { cultures: ["portugal"] } } });

  edTest("a search that finds nothing: one line, not an empty box", async (p) => {
    await ready(p);
    await helpers(p);
    const n = await counts(p);
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("zzzz");
    const look = () => p.evaluate(() => { const e = $list(0).querySelector(".empty"); return [e.hidden, e.textContent, $list(0).querySelector("ul").hidden, $list(0).querySelector(".count").textContent]; });
    assert.ok(n.all > 0);
    assert.deepEqual(await look(), [false, "No holiday you follow matches. Choose All calendars to look in every calendar.", true, "No holiday"]);
    await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("");
    assert.deepEqual(await look(), [false, "No holiday matches.", true, "No holiday"]);
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("sanz");
    assert.deepEqual((await look()).slice(0, 3), [true, "", false]);
  }, DLG);

  edTest("a search that leaves only the picked row: the count line says so, the line for no match is a note under it (#78)", async (p) => {
    await ready(p);
    await helpers(p);
    await pick(p, "mos-nicolae-ro", "day");
    await p.evaluate(() => $all());
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("zzzz");
    const look = () => p.evaluate(() => { const e = $list(0).querySelector(".empty"); return { rows: $rows(0), count: $list(0).querySelector(".count").textContent, empty: e.hidden ? null : e.textContent, note: e.classList.contains("note"), below: !!($list(0).querySelector("ul").compareDocumentPosition(e) & Node.DOCUMENT_POSITION_FOLLOWING), ul: !$list(0).querySelector("ul").hidden }; });
    assert.deepEqual(await look(), { rows: ["mos-nicolae-ro"], count: "Only the preview you picked", empty: "No other holiday you follow matches. Choose All calendars to look in every calendar.", note: true, below: true, ul: true });
    await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("");
    assert.deepEqual(await look(), { rows: ["mos-nicolae-ro"], count: "Only the preview you picked", empty: "No other holiday matches.", note: true, below: true, ul: true });
    // a search that finds others, not the pick: they are counted, and the pick is named
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("sanz");
    const some = await look();
    assert.ok(some.rows.includes("mos-nicolae-ro") && some.rows.length > 1, "the pick and the matches");
    assert.match(some.count, /^\d+ holidays?, and the preview you picked$/);
    assert.equal(some.empty, null);
    // one that finds the pick itself: counted as before
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("nicolae");
    assert.equal((await look()).count, "1 holiday");
    // no search, the list short: the pick after the first 8 is one row more, and named
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("");
    await p.evaluate(() => { const m = $list(0).querySelector(".more"); if (m.getAttribute("aria-expanded") === "true") m.click(); });
    const short = await look();
    assert.deepEqual([short.rows.length, short.rows.indexOf("mos-nicolae-ro")], [9, 8], "the first 8, then the pick");
    assert.match(short.count, /^The next 8 of \d+ holidays, and the preview you picked$/);
    // nothing followed: that line, as a note under the pick
    await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("followed");
    await p.evaluate(() => window.ed.setConfig({ type: "custom:skyfolk-card", shows: { cultures: [] } }));
    assert.deepEqual(await look(), { rows: ["mos-nicolae-ro"], count: "Only the preview you picked", empty: "No holiday followed yet. Add a calendar above, or choose All calendars.", note: true, below: true, ul: true });
    await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("");
    // cancelled: the plain line again
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("zzzz");
    await p.locator('li[data-id="mos-nicolae-ro"] .pk button').click();
    assert.deepEqual(await look(), { rows: [], count: "No holiday", empty: "No holiday matches.", note: false, below: true, ul: false });
  }, DLG);

  edTest("no box scrolls inside the dialog: the list is short, \"Show all\" and \"Show fewer\"; the search and filters stick to the top; a row opened at the dialog's bottom edge is brought into sight", async (p) => {
    await ready(p);
    await helpers(p);
    const n = await counts(p);
    const look = () => p.evaluate(() => { const m = $list(0).querySelector(".more"); return { rows: $rows(0).length, count: $list(0).querySelector(".count").textContent, more: m.hidden ? null : m.textContent, expanded: m.getAttribute("aria-expanded") }; });
    assert.deepEqual(await look(), { rows: 8, count: `The next 8 of ${n.romania} holidays`, more: `Show all ${n.romania}`, expanded: "false" });
    const scrolls = await p.evaluate(() => [$list(0).querySelector("ul"), ...[...$list(0).querySelectorAll("*")]].filter((e) => /auto|scroll/.test(getComputedStyle(e).overflowY)).length);
    assert.equal(scrolls, 0, "no scroll box of its own");
    // the 8th row, at the dialog's bottom edge: opened, it is brought into sight
    const last = await p.evaluate(() => $rows(0)[7]);
    await p.evaluate((x) => { $li(x).scrollIntoView({ block: "end" }); $li(x).querySelector(".pv").click(); }, last);
    assert.deepEqual(await p.evaluate((x) => { const o = $li(x).querySelector(".op"); return [o.hidden, inView(o)]; }, last), [false, true], `the opened row ${last} is wholly in sight`);
    // its about file arrives a moment later and makes it taller: still in sight
    // (a race on GitHub Actions before 0.3.0: the summary landed after the check)
    await until(p, (x) => !!$li(x).querySelector(".ab").textContent, last);
    assert.equal(await p.evaluate((x) => inView($li(x).querySelector(".op")), last), true, `the opened row ${last} is still wholly in sight with its summary`);
    await p.getByRole("button", { name: `Show all ${n.romania}` }).click();
    assert.deepEqual(await look(), { rows: n.romania, count: `${n.romania} holidays`, more: "Show fewer", expanded: "true" });
    assert.equal(await p.evaluate(() => $focus() === $list(0).querySelector(".more")), true, "the focus stays on the button");
    // scrolled down the open list: the search and the filters stay at the top of the dialog
    // (the everyday shows' list comes after it: measured at rows of this one)
    for (const at of [0.25, 0.5, 0.9]) {
      const stuck = await p.evaluate((x) => {
        const rows = $rows(0), li = $li(rows[Math.floor(rows.length * x)]), b = window.box.getBoundingClientRect();
        window.box.scrollTop += li.getBoundingClientRect().top - b.top - b.height / 2;
        return $list(0).querySelector(".flt").getBoundingClientRect().top - b.top;
      }, at);
      assert.ok(stuck >= 0 && stuck < 20, `the filter block sticks to the top, ${at * 100}% down the list (${stuck} px)`);
    }
    await p.getByRole("button", { name: "Show fewer" }).click();
    assert.equal((await look()).rows, 8);
    // a list of 10 or fewer is never cut
    await p.getByRole("combobox", { name: "Kind", exact: true }).selectOption("regional");
    const reg = await p.evaluate(() => sfTest.SEASONS.filter((s) => (s.cultures || []).includes("romania") && sfTest.holidayKind(s) === "regional").length);
    assert.equal((await look()).rows, reg <= 10 ? reg : 8);
    assert.equal((await look()).more === null, reg <= 10);
  }, DLG);

  edTest("Shift+Tab up the whole list: the checkbox or button with the focus is never under the search and the filters", async (p) => {
    await ready(p);
    await helpers(p);
    await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("");
    await p.evaluate(() => $all());
    const from = await p.evaluate(() => { const r = $rows(0); return r[Math.floor(r.length / 2)]; });
    await p.locator(`li[data-id="${from}"] .pv`).focus();
    const under = [], ids = new Set();
    for (let i = 0; i < 40; i++) {
      await p.keyboard.press("Shift+Tab");
      const at = await p.evaluate(() => { const f = $focus(), li = f.closest("li"); return { id: li && li.dataset.id, what: f.localName, gap: Math.round(f.getBoundingClientRect().top - $list(0).querySelector(".flt").getBoundingClientRect().bottom), seen: inView(f) }; });
      ids.add(at.id);
      if (at.gap < 0 || !at.seen) under.push(at);
    }
    assert.ok(!ids.has(null) && ids.size >= 20, `a row's checkbox or button every time (${ids.size} rows)`);
    assert.deepEqual(under, [], "always in sight, below the search and the filters");
  }, DLG);

  edTest("a row opened by ▶: what the holiday is (its about file, fetched then), its full dates, the parts to preview and the link; one open at a time", async (p) => {
    await ready(p);
    await helpers(p);
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("nicolae");
    assert.deepEqual(aboutReqs(p), [], "no about file while no row is open");
    await p.locator('li[data-id="mos-nicolae-ro"] .pv').click();
    // what it is: the summary of its about file, shown once it is here
    await until(p, () => !!$li("mos-nicolae-ro").querySelector(".ab").textContent);
    const got = await p.evaluate(() => {
      const li = $li("mos-nicolae-ro"), o = li.querySelector(".op"), pv = li.querySelector(".pv");
      return { open: !o.hidden, expanded: pv.getAttribute("aria-expanded"), controls: pv.getAttribute("aria-controls") === o.id, label: o.getAttribute("aria-label"), about: o.querySelector(".ab").textContent, shown: !o.querySelector(".ab").hidden, dates: [...o.querySelectorAll(".ds p")].map((x) => x.textContent.split(":")[0]), buttons: [...o.querySelectorAll("button")].map((b) => b.textContent) };
    });
    assert.deepEqual([got.open, got.expanded, got.controls, got.label], [true, "true", true, "More about Moș Nicolae"]);
    assert.equal(got.about, summaryOf("mos-nicolae-ro"), "its about file's summary");
    assert.equal(got.shown, true);
    assert.deepEqual(aboutReqs(p), ["/tests/.build/skyfolk-about-mos-nicolae-ro.js?v=test"], "that holiday's file only, next to the card, with its query string");
    assert.deepEqual(got.dates, ["Lead-up", "The day", "Afterglow"]);
    assert.deepEqual(got.buttons, ["Lead-up", "The day", "Afterglow", "Copy preview link"]);
    // another row opened: the first closes
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("");
    await p.evaluate(() => $all());
    await p.locator('li[data-id="ignat-ro"] .pv').click();
    assert.deepEqual(await p.evaluate(() => [$li("mos-nicolae-ro").querySelector(".op").hidden, $li("ignat-ro").querySelector(".op").hidden]), [true, false], "one open at a time");
    await until(p, () => !!$li("ignat-ro").querySelector(".ab").textContent);
    assert.equal(await p.evaluate(() => $li("ignat-ro").querySelector(".ab").textContent), summaryOf("ignat-ro"));
    await p.locator('li[data-id="ignat-ro"] .pv').click();
    assert.equal(await p.evaluate(() => $li("ignat-ro").querySelector(".op").hidden), true, "▶ again closes it");
    // opened again: the text at once, nothing fetched again (once per page)
    await p.locator('li[data-id="mos-nicolae-ro"] .pv').click();
    assert.equal(await p.evaluate(() => $li("mos-nicolae-ro").querySelector(".ab").textContent), summaryOf("mos-nicolae-ro"));
    assert.deepEqual(aboutReqs(p), ["/tests/.build/skyfolk-about-mos-nicolae-ro.js?v=test", "/tests/.build/skyfolk-about-ignat-ro.js?v=test"]);
  }, DLG);

  edTest("a row whose about file cannot be loaded opens all the same, without the text; one console line; the next opening tries again", async (p) => {
    const warns = [];
    p.on("console", (m) => { if (m.type() === "warning") warns.push(m.text()); });
    await ready(p);
    await helpers(p);
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("nicolae");
    await p.locator('li[data-id="mos-nicolae-ro"] .pv').click();
    await until(p, () => !$li("mos-nicolae-ro").querySelector(".op").hidden);
    for (let i = 0; i < 100 && !warns.length; i++) await p.waitForTimeout(50); // the failure, said in the console
    const got = await p.evaluate(() => { const o = $li("mos-nicolae-ro").querySelector(".op"); return { ab: o.querySelector(".ab").textContent, hidden: o.querySelector(".ab").hidden, dates: o.querySelectorAll(".ds p").length }; });
    assert.deepEqual(got, { ab: "", hidden: true, dates: 3 }, "no text, no empty gap; the rest of the row is there");
    assert.equal(warns.filter((w) => /could not load skyfolk-about-mos-nicolae-ro\.js/.test(w)).length, 1, "one console line");
    await p.locator('li[data-id="mos-nicolae-ro"] .pv').click();
    await p.locator('li[data-id="mos-nicolae-ro"] .pv').click();
    await until(p, () => !!$li("mos-nicolae-ro").querySelector(".ab").textContent);
    assert.equal(await p.evaluate(() => $li("mos-nicolae-ro").querySelector(".ab").textContent), summaryOf("mos-nicolae-ro"));
    assert.equal(aboutReqs(p).length, 2, "tried again (at another address) at the next opening");
    assert.match(aboutReqs(p)[1], /sf_retry=1/);
  }, { ...DLG, missing: true, route: (ctx) => { let n = 0; return ctx.route("**/tests/.build/skyfolk-about-mos-nicolae-ro.js*", (r) => (n++ === 0 ? r.fulfill({ status: 404, body: "" }) : r.continue())); } });

  edTest("▶ stays on the name's line, in the dialog's editor column (415 px) and on a 390 px phone", async (p) => {
    await ready(p);
    await helpers(p);
    await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("");
    await p.evaluate(() => $all());
    const wrapped = () => p.evaluate(() => [$list(0), $list(1)].flatMap((l) => [...l.querySelectorAll("li:not([hidden])")]).filter((li) => {
      const pv = li.querySelector(".pv").getBoundingClientRect(), box = li.querySelector("input[type=checkbox]").getBoundingClientRect(), nm = li.querySelector(".nm").getBoundingClientRect(), r = li.getBoundingClientRect();
      return !(pv.top < box.bottom && pv.top < nm.bottom && pv.right <= r.right + 0.5 && pv.left >= nm.left);
    }).map((li) => li.dataset.id));
    await p.evaluate(() => { window.host.style.width = "415px"; });
    assert.deepEqual(await wrapped(), [], "415 px column");
    await p.setViewportSize({ width: 390, height: 844 });
    await p.evaluate(() => { Object.assign(window.box.style, { width: "390px", margin: "0", padding: "0 16px" }); window.host.style.width = ""; });
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= 390), true, "no sideways scroll");
    assert.deepEqual(await wrapped(), [], "390 px phone");
  }, DLG);

  edTest("Escape closes an opened row, gives the focus back to ▶ and does not reach the dialog", async (p) => {
    await ready(p);
    await helpers(p);
    await p.getByRole("searchbox", { name: "Search holidays" }).fill("nicolae");
    const pv = p.locator('li[data-id="mos-nicolae-ro"] .pv');
    await pv.focus();
    await p.keyboard.press("Enter");
    assert.equal(await p.evaluate(() => $li("mos-nicolae-ro").querySelector(".op").hidden), false);
    await p.keyboard.press("Tab");
    assert.equal(await p.evaluate(() => $focus().dataset.part), "lead");
    await p.keyboard.press("Escape");
    const got = await p.evaluate(() => [$li("mos-nicolae-ro").querySelector(".op").hidden, $focus() === $li("mos-nicolae-ro").querySelector(".pv"), $li("mos-nicolae-ro").querySelector(".pv").getAttribute("aria-expanded"), window.escapes.length]);
    assert.deepEqual(got, [true, true, "false", 0]);
    await p.keyboard.press("Escape");
    assert.equal(await p.evaluate(() => window.escapes.length), 1, "with no menu open, Escape is the dialog's");
  }, DLG);
});

describe("\"With these settings\": the panel under the card in the dialog's preview (dialog=1, preview=1)", () => {
  const PV = { haform: true, query: { dialog: "1", preview: "1" } };
  // the panel under a card, or null
  const panelOf = (p, which = "preview") => p.evaluate((w) => {
    const c = w === "preview" ? window.preview : w === "today" ? window.todayCard() : document.querySelector(w), slot = c && c.shadowRoot && [...c.shadowRoot.children].find((e) => e.classList.contains("sf-with"));
    if (!slot) return null;
    const r = slot.shadowRoot;
    return {
      title: r.querySelector("h3").textContent, mark: r.querySelector(".mk").textContent, head: r.querySelector("h4").textContent,
      rows: [...r.querySelectorAll(".st li")].map((li) => li.dataset.id), cells: Object.fromEntries([...r.querySelectorAll(".st li")].map((li) => [li.dataset.id, [...li.querySelectorAll(".cells .c")].map((c) => c.className.replace(/^c ?/, "") || "-").join(" ")])),
      said: Object.fromEntries([...r.querySelectorAll(".st li")].map((li) => [li.dataset.id, li.querySelector(".say").textContent])),
      pick: r.querySelector(".pk").hidden ? null : r.querySelector(".pk span").textContent, ev: r.querySelector(".ev").textContent,
      below: slot.getBoundingClientRect().top >= (c.shadowRoot.querySelector("ha-card") || slot).getBoundingClientRect().bottom - 0.5,
    };
  }, which);

  edTest("drawn under the Skyfolk card in the dialog's preview: the next 30 days from the core's agenda, the everyday line; it follows an unsaved change and the pick, with Cancel", async (p) => {
    await ready(p);
    await helpers(p);
    await until(p, () => !!window.preview.shadowRoot.querySelector(".sf-with"));
    const a = await panelOf(p);
    assert.deepEqual([a.title, a.mark, a.head, a.below], ["With these settings", "shown only while you edit", "Coming up, the next 30 days", true]);
    assert.deepEqual(a.rows.slice(0, 3), ["ziua-nationala-ro", "sf-andrei-ro", "mos-nicolae-ro"]);
    assert.equal(a.cells["mos-nicolae-ro"].split(" ").slice(0, 8).join(" "), "- - near near day near near -", "solid the day, pale its lead-up and afterglow");
    assert.match(a.cells["sf-andrei-ro"], /^behind/, "outlined: behind 1 Decembrie");
    assert.match(a.said["mos-nicolae-ro"].replace(/\s+/g, " "), /^Moș Nicolae: .*4 Dec.*5 Dec lead-up · .*6 Dec the day · .*afterglow$/);
    assert.match(a.ev, /^Everyday shows \(.*\) can play on the \d+ days left free, when their weather comes\.$/);
    assert.equal(await p.evaluate(() => window.changes.length), 0, "drawing it writes nothing");
    // an unsaved change: Moș Nicolae unticked; the strip follows at once
    await p.getByRole("checkbox", { name: "Moș Nicolae" }).click();
    await until(p, () => { const r = window.preview.shadowRoot.querySelector(".sf-with").shadowRoot; return !r.querySelector('.st li[data-id="mos-nicolae-ro"]'); });
    // the pick, with Cancel
    await p.getByRole("checkbox", { name: "Moș Nicolae" }).click();
    await p.locator('li[data-id="ignat-ro"] .pv').click();
    await p.locator('li[data-id="ignat-ro"] .op button[data-part="lead"]').click();
    assert.equal((await panelOf(p)).pick, "Ignat, the lead-up, plays on the dashboard when you close this dialog.");
    await p.evaluate(() => window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".pk button").click());
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), null, "Cancel there cancels the pick");
    assert.equal((await panelOf(p)).pick, null);
    assert.equal(await p.evaluate(() => $li("ignat-ro").querySelector(".pk").hidden), true, "and its row says so");
    // Shows off
    await p.evaluate(() => window.ed.setConfig({ type: "custom:skyfolk-card", seasonal: false }));
    const off = await panelOf(p);
    assert.deepEqual([off.rows, off.ev], [[], "Shows are switched off. The sky stays."]);
    assert.deepEqual(await p.evaluate(() => [window.__S, window.changes.length]), [[], 2], "nothing stored; written: the two ticks only, nothing by the panel");
    // the editor closed: the panel goes
    await p.evaluate(() => window.ed.remove());
    await until(p, () => !window.preview.shadowRoot.querySelector(".sf-with"));
  }, { ...PV, route: (ctx) => ctx.clock.setFixedTime(new Date(2026, 11, 2, 12)) });

  edTest("not drawn while no editor is open (the card picker, a card on its own), and not by a card on a dashboard", async (p) => {
    // no editor yet: the card alone, as in the card picker
    await p.evaluate(() => { window.preview.hass = window.hass; });
    await p.waitForTimeout(300);
    assert.equal(await panelOf(p), null, "no editor open: no panel");
    await p.evaluate(() => window.openEditor());
    await ready(p);
    await until(p, () => !!window.preview.shadowRoot.querySelector(".sf-with"));
    // a card with a dashboard above it (its Lovelace object), while the editor is open
    const onDash = await p.evaluate(async () => {
      const panel = document.createElement("ha-panel-lovelace"), view = document.createElement("hui-view"), c = document.createElement("skyfolk-card");
      panel.lovelace = { config: { views: [{ cards: [] }] }, mode: "storage", saveConfig: async () => {} };
      view.index = 0;
      panel.append(view);
      document.body.append(panel);
      c.setConfig({});
      view.append(c);
      c.hass = window.hass;
      await new Promise((r) => setTimeout(r, 200));
      c.hass = window.hass;
      return !![...c.shadowRoot.children].find((e) => e.classList.contains("sf-with"));
    });
    assert.equal(onDash, false, "a card on a dashboard draws none");
    assert.ok(await panelOf(p), "the card in the dialog's preview still does");
  }, { ...PV, query: { ...PV.query, later: "1" } });

  edTest("fails closed: a card with preview on a dashboard in edit mode, and a card in the card picker's dialog, draw none; the editor back from the Visibility tab brings it back", async (p) => {
    // the card picker's dialog (a stand-in hui-dialog-create-card), no editor open yet
    const make = () => p.evaluate(async () => {
      const dlg = document.createElement("hui-dialog-create-card"), c = document.createElement("skyfolk-card");
      dlg.attachShadow({ mode: "open" });
      document.body.append(dlg);
      c.setConfig({});
      c.preview = true;
      dlg.shadowRoot.append(c);
      c.hass = window.hass;
      window.picked = c;
      await new Promise((r) => setTimeout(r, 100));
      c.hass = window.hass;
    });
    const has = (c) => p.evaluate((w) => !![...window[w].shadowRoot.children].find((e) => e.classList.contains("sf-with")), c);
    await make();
    assert.equal(await has("picked"), false, "the card picker's preview, no editor open: none");
    await p.evaluate(() => window.openEditor());
    await ready(p);
    await until(p, () => !!window.preview.shadowRoot.querySelector(".sf-with"));
    await p.evaluate(() => { window.picked.hass = window.hass; });
    assert.equal(await has("picked"), false, "the card picker's preview with an editor open elsewhere: none (not inside the edit dialog)");
    // a card with preview on a dashboard in edit mode
    await p.evaluate(async () => {
      const panel = document.createElement("ha-panel-lovelace"), view = document.createElement("hui-view"), c = document.createElement("skyfolk-card");
      panel.lovelace = { config: { views: [{ cards: [] }] }, mode: "storage", editMode: true, saveConfig: async () => {} };
      view.index = 0;
      panel.append(view);
      document.body.append(panel);
      c.setConfig({});
      c.preview = true;
      view.append(c);
      c.hass = window.hass;
      window.onDash = c;
      await new Promise((r) => setTimeout(r, 100));
      c.hass = window.hass;
    });
    assert.equal(await has("onDash"), false, "a card on a dashboard in edit mode, preview set: none");
    // the dialog's Visibility tab and back: the editor detached, then attached again
    await p.evaluate(() => { window.shellHome = window.ed.parentNode; window.ed.remove(); });
    await until(p, () => !window.preview.shadowRoot.querySelector(".sf-with"));
    await p.evaluate(() => window.shellHome.appendChild(window.ed));
    await until(p, () => !!window.preview.shadowRoot.querySelector(".sf-with"));
    assert.equal((await panelOf(p)).title, "With these settings", "back with the editor, without a new hass");
    assert.deepEqual([await has("picked"), await has("onDash")], [false, false]);
  }, { ...PV, query: { ...PV.query, later: "1" } });

  edTest("never under the today card: neither in its editor's preview (its editor is a pointer) nor on the dashboard", async (p) => {
    await until(p, () => !!(window.ed && window.ed.shadowRoot && window.ed.shadowRoot.querySelector("p")), null, LATER);
    await until(p, () => !!(window.preview.shadowRoot && window.preview.shadowRoot.querySelector("ha-card")), null, LATER);
    await new Promise((r) => setTimeout(r, 1000));
    assert.equal(await panelOf(p), null, "the today card in the dialog's preview: none");
    assert.equal(await panelOf(p, "today"), null, "the today card on the dashboard: none");
  }, { ...PV, query: { ...PV.query, today: "1" }, route: (ctx) => ctx.clock.setFixedTime(new Date(2026, 11, 2, 12)) });

  edTest("the fold-away sections: Rhythm, Weather, Sky, Advanced after the everyday shows, each saying what is set; a warning opens its section", async (p) => {
    await ready(p);
    await helpers(p);
    const heads = () => p.evaluate(() => [...window.ed.shadowRoot.querySelectorAll("details")].map((d) => [d.className.replace(/ ?warned/, ""), d.querySelector(".st").textContent, d.querySelector(".sv").textContent, d.open]));
    assert.deepEqual(await heads(), [
      ["rh", "Rhythm", "Plays without a pause", false],
      ["weather", "Weather", "⚠ \"Feels like\" estimated", true],
      ["sky", "Sky", "Animation 80%", false],
      ["adv", "Advanced", "sun.sun · default temperature bands", false],
    ], "weather.backyard gives no humidity and no wind speed: its section opens by itself");
    assert.equal(await p.evaluate(() => $ed(".weather .cap").textContent), "weather.backyard gives no humidity and no wind speed, so \"feels like\" uses an estimate for it: 50% humidity and a calm wind.");
    // each header shows a marker, a chevron that turns when the section opens
    const marker = (sel) => p.evaluate((x) => {
      const s = $ed(`${x} > summary`), b = getComputedStyle(s, "::before"), r = s.getBoundingClientRect();
      return { content: b.content, w: parseFloat(b.width), h: parseFloat(b.height), border: parseFloat(b.borderRightWidth) + parseFloat(b.borderBottomWidth), visible: b.display !== "none" && b.visibility !== "hidden" && parseFloat(b.opacity) > 0, colour: b.borderRightColor, transform: b.transform, inside: r.width > 0 && r.height > 0 };
    }, sel);
    const closed = await marker(".sky"), opened = await marker(".weather");
    for (const m of [closed, opened]) {
      assert.deepEqual([m.content, m.visible, m.inside, m.w > 0 && m.h > 0, m.border > 0], ['""', true, true, true, true], "drawn, with a size and a border");
      assert.notEqual(m.colour, "rgba(0, 0, 0, 0)", "a visible colour");
    }
    assert.notEqual(closed.transform, opened.transform, "it turns when the section opens");
    // closed by the user: it stays closed while the warning stays
    await p.evaluate(() => { $ed(".weather").open = false; window.ed.hass = { ...window.hass }; });
    assert.equal(await p.evaluate(() => $ed(".weather").open), false);
    // a temperature missing: the other note, and the section opens again (a new warning)
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "weather.backyard": { entity_id: "weather.backyard", state: "rainy", attributes: {} } } }; window.ed.hass = window.hass; });
    assert.equal(await p.evaluate(() => $ed(".weather .cap").textContent), "weather.backyard gives no temperature, so the sky's colours stay on the \"cool\" band and the weather strip shows no temperature.");
    assert.deepEqual((await heads())[1].slice(2), ["⚠ No temperature from weather.backyard", true]);
    // all given: the header says what is set
    await p.evaluate(() => { window.hass = { ...window.hass, states: { ...window.hass.states, "weather.backyard": { entity_id: "weather.backyard", state: "rainy", attributes: { temperature: 9, humidity: 90, wind_speed: 20, friendly_name: "Backyard" } } } }; window.ed.hass = window.hass; });
    assert.deepEqual((await heads())[1].slice(2, 3), ["First weather entity, now Backyard (weather.backyard) · feels-like colours on"]);
    assert.equal(await p.evaluate(() => $ed(".weather .caps").childElementCount), 0);
    // the rhythm's header follows a change
    await p.evaluate(() => window.ed.setConfig({ type: "custom:skyfolk-card", breaks: true, play_minutes: 2 }));
    assert.equal((await heads())[0][2], "Plays 2 min, rests 3 min");
  }, { ...PV, cfg: { type: "custom:skyfolk-card", intensity: 80, versions: { intensity: 2 } } });

  edTest("the search finds local names and old ids: \"revelion\" finds Anul Nou, \"pasti\" Paște, \"christmas\" Crăciun", async (p) => {
    await ready(p);
    await helpers(p);
    const search = p.getByRole("searchbox", { name: "Search holidays" });
    // the rows found: this holiday, and every other one with the words in its names, no more
    const finds = async (words, id, calendar) => {
      const got = await p.evaluate(() => { $all(); return $rows(0); });
      assert.ok(got.includes(id), `"${words}" finds ${id}: ${got.join()}`);
      assert.deepEqual([...got].sort(), named(words, calendar), `"${words}": every holiday named so, nothing else`);
    };
    await search.fill("craciun");
    await finds("craciun", "craciun-ro", "romania");
    await search.fill("Revelion");
    await finds("revelion", "anul-nou-ro", "romania");
    await search.fill("christmas");
    assert.deepEqual(await p.evaluate(() => $rows(0)), ["craciun-ro"], "its id from before 0.3.0; the Followed calendars only");
    await search.fill("PAȘTI");
    await finds("pasti", "paste-ro", "romania");
    await p.getByRole("combobox", { name: "Calendar", exact: true }).selectOption("");
    await search.fill("weihnachten");
    await finds("weihnachten", "weihnachten-de", null);
  }, PV);
});

describe("the preview frame: ▶ plays in the dialog's preview half where it has two columns (dialog=1, preview=1)", () => {
  const WIDE = { haform: true, viewport: { width: 1280, height: 800 }, query: { dialog: "1", preview: "1" }, cfg: { ...only("mos-nicolae-ro", "snowman"), ...rhythm(0.25) } };
  // the frame, its card and what is drawn in it (null: no frame)
  const frameOf = (p) => p.evaluate(() => {
    const slot = window.preview.shadowRoot.querySelector(".sf-with"), f = slot && slot.shadowRoot.querySelector(".fr iframe");
    if (!f) return null;
    const d = f.contentDocument, b = f.getBoundingClientRect(), card = d && d.querySelector(".s > *");
    return {
      w: Math.round(b.width), h: Math.round(b.height), hidden: f.getAttribute("aria-hidden"), tab: f.tabIndex, inert: f.hasAttribute("inert"), taps: getComputedStyle(f).pointerEvents,
      mark: d.documentElement.hasAttribute(sfTest.names.frame), card: card && card.localName, strip: card && card.shadowRoot && card.shadowRoot.querySelector(".t").textContent,
      cards: d.querySelectorAll("[data-sf-perch]").length, layer: !!d.getElementById(sfTest.ids.LAYER_ID), stage: !!d.getElementById(sfTest.ids.SHOW_ID),
      inner: [f.contentWindow.innerWidth, f.contentWindow.innerHeight],
    };
  });
  const panelPick = (p) => p.evaluate(() => { const r = window.preview.shadowRoot.querySelector(".sf-with").shadowRoot, pk = r.querySelector(".pk"); return pk.hidden ? null : [pk.querySelector("span").textContent, pk.querySelector("button").textContent]; });
  const rowPick = (p, id) => p.evaluate((i) => { const pk = $li(i).querySelector(".pk"); return pk.hidden ? null : [pk.querySelector("span").textContent, pk.querySelector(".cx").textContent]; }, id);
  const play = async (p, id = "mos-nicolae-ro", part = "day") => {
    await reach(p, id);
    await p.evaluate((i) => $li(i).querySelector(".pv").click(), id);
    if (part) await p.evaluate(([i, pt]) => $li(i).querySelector(`.op button[data-part="${pt}"]`).click(), [id, part]);
  };
  // the frame's own core (its test hook), from inside the frame
  const inFrame = (p, fn, arg) => p.evaluate(async ([src, a]) => {
    const f = window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe");
    const T = (await f.contentWindow.eval(`import(${JSON.stringify(sfTest.url)})`)).__test;
    return new Function("T", "a", `return (${src})(T, a);`)(T, a);
  }, [fn.toString(), arg]);
  const start = async (p) => {
    await ready(p);
    await helpers(p);
    await until(p, () => !!window.preview.shadowRoot.querySelector(".sf-with"));
  };

  edTest("plays the day on a model dashboard in the panel: the row and the panel say so with Stop; nothing waits for the dashboard; only the card's own files are fetched", async (p) => {
    await start(p);
    const before = p.reqs.length;
    await play(p);
    assert.deepEqual(await rowPick(p, "mos-nicolae-ro"), ["Playing in the preview.", "Stop"]);
    assert.deepEqual(await panelPick(p), ["Moș Nicolae, the day, is playing in the preview.", "Stop"]);
    assert.equal(await p.evaluate(() => $ed(".say").textContent), "Moș Nicolae, the day, is playing in the preview.");
    await until(p, () => { const f = window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe"); return !!(f && f.contentDocument && f.contentDocument.getElementById(sfTest.ids.SHOW_ID)); }, null, LATER);
    const f = await frameOf(p);
    assert.deepEqual([f.hidden, f.tab, f.inert, f.taps, f.mark, f.card, f.cards, f.layer, f.stage], ["true", -1, true, "none", true, "skyfolk-card", 5, true, true]);
    assert.ok(f.w <= 500 && f.w >= 280 && f.h >= 400 && f.h <= 560, `${f.w} x ${f.h}`);
    assert.deepEqual(f.inner, [f.w, f.h], "the frame is the screen");
    assert.equal(f.strip, await p.evaluate(() => window.preview.shadowRoot.querySelector(".t").textContent), "the strip as the dialog's card has it");
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), null, "nothing waits for the dashboard");
    assert.deepEqual(await inFrame(p, (T) => [T.SHOW.run && T.SHOW.run.pick.id, T.SHOW.run && T.SHOW.run.forced, T.SHOW.timer]), ["mos-nicolae-ro", true, 0]);
    const got = p.reqs.slice(before).map((r) => new URL(r.url)).map((u) => u.pathname.split("/").pop());
    assert.ok(got.includes("skyfolk.js") && got.includes("skyfolk-show-mos-nicolae-ro.js"), got.join());
    // (the frame's own core knows only the everyday shows: the pick's calendar file, Romania's, comes with it)
    assert.deepEqual(got.filter((n) => !/^skyfolk(-show-mos-nicolae-ro|-helpers-[a-z]+|-calendar-romania)?\.js$/.test(n) && !/^skyfolk-about-mos-nicolae-ro\.js$/.test(n)), [], "the core, its calendar file, the show's file and its helpers (and the row's about file), nothing else");
    // its window ends: the frame goes, and so do the lines
    await inFrame(p, (T) => T.SHOW.stop());
    await until(p, () => !window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe"));
    assert.equal(await rowPick(p, "mos-nicolae-ro"), null);
    assert.equal(await panelPick(p), null);
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), null, "spent: it does not play on the dashboard afterwards");
  }, WIDE);

  edTest("Stop (in the row or the panel), the tab hidden, or the editor gone: the frame goes at once", async (p) => {
    await start(p);
    const up = () => until(p, () => !!window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe"));
    const gone = () => until(p, () => !window.preview.shadowRoot.querySelector(".sf-with") || !window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe"));
    await play(p, "snowman", null); // an everyday show: ▶ alone
    await up();
    assert.deepEqual(await rowPick(p, "snowman"), ["Playing in the preview.", "Stop"]);
    assert.deepEqual(await panelPick(p), ["Snowman is playing in the preview.", "Stop"]);
    await p.evaluate(() => $li("snowman").querySelector(".cx").click());
    await gone();
    assert.equal(await p.evaluate(() => $ed(".say").textContent), "Preview stopped.");
    assert.equal(await rowPick(p, "snowman"), null);
    await play(p);
    await up();
    await p.evaluate(() => window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".pk button").click());
    await gone();
    await play(p);
    await up();
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await gone();
    await p.evaluate(() => { delete document.hidden; document.dispatchEvent(new Event("visibilitychange")); });
    await play(p);
    await up();
    await p.evaluate(() => window.ed.remove());
    await gone();
  }, WIDE);

  edTest("with reduced motion it plays, forced for its window; a weather change and dark mode reach its card", async (p) => {
    await start(p);
    await play(p);
    await until(p, () => { const f = window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe"); return !!(f && f.contentDocument && f.contentDocument.getElementById(sfTest.ids.SHOW_ID)); }, null, LATER);
    assert.deepEqual(await inFrame(p, (T) => [matchMedia("(prefers-reduced-motion: reduce)").matches, T.SHOW.reduced(), T.SHOW.deviceReduced()]), [true, false, true]);
    const wx = await p.evaluate(() => window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe").contentDocument.querySelector(".s > *")._entity);
    await p.evaluate((id) => {
      window.ed.hass = { ...window.hass, states: { ...window.hass.states, [id]: { ...window.hass.states[id], state: "snowy", attributes: { temperature: -3 } } }, themes: { darkMode: true } };
    }, wx);
    await until(p, () => { const d = window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe").contentDocument; return d.querySelector(".s > *").shadowRoot.querySelector(".t").textContent === "Snowy"; });
    assert.equal(await inFrame(p, (T) => T.SkyfolkCard._live.values().next().value._sc.dark), true);
    assert.equal(await p.evaluate(() => Object.keys(window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe").contentDocument.querySelector(".s > *")._hass.states).sort().join()), `sun.sun,${wx}`, "only the weather's and the sun's states");
  }, { ...WIDE, reduced: true });

  edTest("falls back to playing on the dashboard after the dialog closes: the frame cannot load the core", async (p) => {
    await start(p);
    await p.route(/\/skyfolk\.js(\?|$)/, (r) => r.abort());
    await play(p);
    await until(p, () => sfTest.EDITOR_PICK.pick === "mos-nicolae-ro:day", null, LATER);
    assert.deepEqual(await rowPick(p, "mos-nicolae-ro"), ["Plays the day on the dashboard when you close this dialog.", "Cancel preview"]);
    assert.equal(await frameOf(p), null, "nothing left behind");
  }, { ...WIDE, missing: true });

  edTest("falls back when the frame has not come up within 4 seconds", async (p) => {
    await start(p);
    await p.route(/\/skyfolk\.js(\?|$)/, () => {}); // never answered
    await play(p);
    await p.waitForTimeout(2500);
    assert.deepEqual(await rowPick(p, "mos-nicolae-ro"), ["Playing in the preview.", "Stop"]);
    await until(p, () => sfTest.EDITOR_PICK.pick === "mos-nicolae-ro:day", null, LATER);
    assert.deepEqual(await rowPick(p, "mos-nicolae-ro"), ["Plays the day on the dashboard when you close this dialog.", "Cancel preview"]);
    assert.equal(await frameOf(p), null);
  }, WIDE);

  edTest("falls back when the show's file cannot be loaded into the frame (its window cannot play)", async (p) => {
    await start(p);
    await p.route(/skyfolk-show-mos-nicolae-ro\.js/, (r) => r.abort());
    await play(p);
    await until(p, () => sfTest.EDITOR_PICK.pick === "mos-nicolae-ro:day", null, LATER);
    assert.deepEqual(await rowPick(p, "mos-nicolae-ro"), ["Plays the day on the dashboard when you close this dialog.", "Cancel preview"]);
    assert.equal(await frameOf(p), null, "nothing left behind");
  }, { ...WIDE, missing: true });

  edTest("a second ▶ while the first frame is still coming up: one frame, the second pick; ▶ while a pick waits for the dialog: that pick goes", async (p) => {
    await start(p);
    // a pick waiting for the dialog (as from one column), then ▶ in the frame
    await p.evaluate(() => sfTest.editorPreview("snowman"));
    let held = null;
    await p.route(/\/skyfolk\.js(\?|$)/, (r) => { if (!held) held = r; else r.continue(); });
    await play(p);
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), null, "the waiting pick went");
    await play(p, "snowman", null);
    await until(p, () => { const f = window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelector(".fr iframe"); return !!(f && f.contentDocument && f.contentDocument.getElementById(sfTest.ids.SHOW_ID)); }, null, LATER);
    if (held) await held.continue().catch(() => {});
    await p.waitForTimeout(800);
    assert.equal(await p.evaluate(() => window.preview.shadowRoot.querySelector(".sf-with").shadowRoot.querySelectorAll(".fr iframe").length), 1);
    assert.deepEqual(await rowPick(p, "snowman"), ["Playing in the preview.", "Stop"]);
    assert.equal(await rowPick(p, "mos-nicolae-ro"), null);
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), null);
  }, WIDE);

  edTest("one column (under 1000 px): today's behaviour, no frame", async (p) => {
    await start(p);
    await play(p);
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), "mos-nicolae-ro:day");
    assert.deepEqual(await rowPick(p, "mos-nicolae-ro"), ["Plays the day on the dashboard when you close this dialog.", "Cancel preview"]);
    assert.equal(await frameOf(p), null);
  }, { ...WIDE, viewport: { width: 900, height: 800 } });
});

describe("the editor's settings saved and read back (mock dashboard)", () => {
  const S = "custom:skyfolk-card";
  edTest("Romania removed and Portugal added: saved, and read back as one block, Romania offered again; then no country at all", async (p) => {
    await ready(p);
    await helpers(p);
    await p.getByRole("button", { name: /^National \d+, Romania$/ }).click();
    await p.getByRole("button", { name: /^Regional \d+, Romania$/ }).click();
    await p.getByLabel("Add a calendar").selectOption("portugal");
    await p.evaluate(() => window.save());
    await until(p, () => window.saves.length === 1);
    assert.deepEqual(await p.evaluate(() => window.saves[0].views[0].cards), [{ type: "custom:skyfolk-today-card" }, { type: S, intensity: 80, shows: { cultures: ["portugal"] }, versions: { intensity: 2 } }], "one save: the Skyfolk card's own entry, nothing else");
    const back = async () => {
      await p.evaluate(() => { window.changes.length = 0; window.openEditor(); });
      await ready(p);
      await helpers(p);
      return p.evaluate(() => ({ cals: [...$ed(".cals").children].map((c) => c.dataset.calendar), add: [...$ed(".addsel").options].map((o) => o.value), label: $ed(".lbl").textContent, rows: $rows(0) }));
    };
    const a = await back();
    assert.deepEqual(a.cals, ["portugal"], "one block");
    assert.ok(a.add.includes("romania"), "Romania offered under Add a country");
    assert.match(a.label, /^Portugal · \d+ holidays on$/);
    assert.ok(a.rows.length > 0 && !a.rows.includes("paste-ro"));
    // no country at all
    await p.getByRole("button", { name: /^National \d+, Portugal$/ }).click();
    await p.getByRole("button", { name: /^Regional \d+, Portugal$/ }).click();
    await p.evaluate(() => window.save());
    await until(p, () => window.saves.length === 2);
    assert.deepEqual(await p.evaluate(() => window.saves[1].views[0].cards[1].shows), { cultures: [] });
    const b = await back();
    assert.deepEqual([b.cals, b.add.includes("romania"), b.add.includes("portugal"), b.rows], [[], true, true, []]);
    assert.match(b.label, /^No calendar chosen/);
  }, { haform: true, query: { today: "1", edit: "skyfolk" } });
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
    await reach(p, "mos-nicolae-ro");
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae-ro"] .pv').click());
    assert.deepEqual(await p.evaluate(() => [...$list(0).querySelectorAll('li[data-id="mos-nicolae-ro"] .op button')].map((b) => b.textContent)), ["Lead-up", "The day", "Afterglow", "Copy preview link"]);
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae-ro"] .op button[data-part="day"]').click());
    assert.equal(await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae-ro"] .pk span').textContent), "Plays the day on the dashboard when you close this dialog.");
    // nothing plays while the dialog is open (the pick is looked at every 0.4 s)
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run), null);
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), "mos-nicolae-ro:day");
    // closed: the editor goes, then one window of the pick
    await p.evaluate(() => mock.closeDialog());
    await until(p, () => !!sfTest.SHOW.run && sfTest.SHOW.run.pick.id === "mos-nicolae-ro", null, LATER);
    assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.run.pick.part, sfTest.SHOW.run.forced, sfTest.EDITOR_PICK.next === Infinity]), ["day", true, true], "one try at a time; the pick goes once the window has played");
  }, { cfg: { ...only(), ...rhythm(0.25) } });

  h.test("the pick does not expire while the dialog is open: its two minutes start when the dialog closes", async (p) => {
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
    await reach(p, "mos-nicolae-ro");
    await p.evaluate(() => { sfTest.EDITOR_PICK.WAIT = 1000; });
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae-ro"] .pv').click());
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae-ro"] .op button[data-part="day"]').click());
    await p.waitForTimeout(2500);
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), "mos-nicolae-ro:day", "kept while the dialog is open");
    await p.evaluate(() => mock.closeDialog());
    await until(p, () => !!sfTest.SHOW.run && sfTest.SHOW.run.pick.id === "mos-nicolae-ro", null, LATER);
  }, { cfg: { ...only(), ...rhythm(0.25) } });

  h.test("after a dialog opened on top has closed and the code editor has replaced ours, the pick still waits for Home Assistant's card dialog to close (#58), also through a Back", async (p) => {
    await p.evaluate(() => {
      window.dispatchEvent(new CustomEvent("show-dialog", { detail: { dialogTag: "hui-dialog-edit-card" } }));
      const el = customElements.get("skyfolk-card").getConfigElement();
      el.hass = mock.hass;
      el.setConfig({ type: "custom:skyfolk-card", ...JSON.parse(new URLSearchParams(location.search).get("cfg")) });
      mock.dialog().appendChild(el);
      window.ed = el;
    });
    await until(p, () => !!(window.ed.shadowRoot && window.ed.shadowRoot.querySelector(".lists")), null, LATER);
    await p.evaluate(LIST);
    await reach(p, "mos-nicolae-ro");
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae-ro"] .pv').click());
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae-ro"] .op button[data-part="day"]').click());
    // a dialog Home Assistant opened on top closes (its dialog-closed names
    // itself), then "Show code editor" takes our editor out of the page
    await p.evaluate(() => {
      window.dispatchEvent(new CustomEvent("dialog-closed", { detail: { dialog: "dialog-box" } }));
      window.ed.remove();
    });
    assert.deepEqual(await p.evaluate(() => [sfTest.DIALOG.open, sfTest.DIALOG.edit]), [true, true], "the card dialog is still open");
    await p.waitForTimeout(1500); // the pick is looked at every 0.4 s
    assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.run, sfTest.EDITOR_PICK.pick, Number.isFinite(sfTest.EDITOR_PICK.until), sfTest.EDITOR_PICK.timer !== 0]), [null, "mos-nicolae-ro:day", true, true], "nothing plays under the open card dialog, and no try has started");
    // the card dialog closes (Save from the code editor, or Cancel): one window
    await p.evaluate(() => window.dispatchEvent(new CustomEvent("dialog-closed", { detail: { dialog: "hui-dialog-edit-card" } })));
    await until(p, () => !!sfTest.SHOW.run && sfTest.SHOW.run.pick.id === "mos-nicolae-ro", null, LATER);
    await until(p, () => !sfTest.SHOW.run && sfTest.EDITOR_PICK.pick === null, null, LATER);
    // again, and this time Back closes the card dialog and its dialog-closed is never heard:
    // still open (its element there, open) holds the pick; once it is gone the pick plays
    await p.evaluate(() => {
      window.dispatchEvent(new CustomEvent("show-dialog", { detail: { dialogTag: "hui-dialog-edit-card" } }));
      window.fakeEdit = Object.assign(document.createElement("hui-dialog-edit-card"), { _open: true });
      document.body.appendChild(window.fakeEdit);
      sfTest.editorPreview("mos-nicolae-ro:day");
      window.dispatchEvent(new PopStateEvent("popstate"));
    });
    await p.waitForTimeout(1500);
    assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.run, sfTest.DIALOG.edit, Number.isFinite(sfTest.EDITOR_PICK.until)]), [null, true, true], "a Back that left it open (unsaved changes) holds the pick");
    await p.evaluate(() => { window.fakeEdit._open = false; window.dispatchEvent(new PopStateEvent("popstate")); });
    await until(p, () => !sfTest.DIALOG.edit && !!sfTest.SHOW.run && sfTest.SHOW.run.pick.id === "mos-nicolae-ro", null, LATER);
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
    await reach(p, "mos-nicolae-ro");
    assert.equal(await p.evaluate(() => matchMedia("(prefers-reduced-motion: reduce)").matches), true);
    assert.equal(await p.evaluate(() => $ed(".note").hidden), false);
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae-ro"] .pv').click());
    await p.evaluate(() => $list(0).querySelector('li[data-id="mos-nicolae-ro"] .op button[data-part="day"]').click());
    await p.evaluate(() => mock.closeDialog());
    await until(p, () => !!sfTest.SHOW.run && sfTest.SHOW.run.pick.id === "mos-nicolae-ro", null, LATER);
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
    await reach(p, "snowman");
    await p.evaluate(() => $list(1).querySelector('li[data-id="snowman"] .pv').click()); // an everyday show: no menu
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), "snowman");
    await p.evaluate(() => $list(1).querySelector('li[data-id="snowman"] .pk button').click());
    assert.equal(await p.evaluate(() => sfTest.EDITOR_PICK.pick), null);
    await p.evaluate(() => mock.closeDialog());
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run), null);
  }, { cfg: { ...only() } });
});

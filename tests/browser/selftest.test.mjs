// The live self-test (dist/skyfolk-selftest.js) run against the
// mock dashboard: all PASS on a healthy page in both scroll modes, for
// Christmas and for the snowman (the season checks come from each season's
// selftest descriptor), a useful FAIL when an opaque backdrop hides the sky,
// SKIP/force with reduced motion, and the page left as it was found. The
// conditions seen on real HA 2026.11 are in selftest-real-ha.test.mjs.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { until, only } from "./lib/helpers.mjs";

const h = harness();
const BASICS = ["module", "card", "layer", "sky", "vars", "motion", "season", "preview"];
const ALL = [...BASICS, "caps", "scroll", "actor", "hop", "flyby", "return", "clear", "dialog", "cleanup", "errors"]; // craciun-ro
const SNOWMAN = [...BASICS, "caps", "scroll", "decor", "clear", "dialog", "cleanup", "errors"];
const statuses = (rep) => Object.fromEntries(rep.checks.map((c) => [c.id, c.status]));
const failures = (rep) => rep.checks.filter((c) => c.status !== "PASS").map((c) => `${c.id}: ${c.status} ${c.detail}`);
// Watch the page for anything the self-test must not do: clicks, HA calls.
const guard = (p) => p.evaluate(() => {
  T.clicks = 0;
  document.addEventListener("click", () => T.clicks++, { capture: true });
  T.scroll0 = scroller().scrollTop;
});
const state = (p) => p.evaluate(() => ({
  preview: wb._preview || null, overrides: wb._overrides(), tag: !wb.shadowRoot.querySelector(".p").hidden,
  run: !!sfTest.SHOW.run, stage: !!T.stage(), timer: !!sfTest.SHOW.timer, dialog: !!mock.dialog(), dialogOpen: sfTest.DIALOG.open,
  scroll: scroller().scrollTop, scroll0: T.scroll0,
  panel: !!document.getElementById("sf-selftest-panel"), pill: !!document.getElementById("sf-selftest-pill"), clicks: T.clicks, key: T.layer().dataset.key,
  moreInfoInUrl: new URLSearchParams(location.search).has("more-info-entity-id"),
}));

describe("live self-test on the mock dashboard", () => {
  h.test("inner scroller, ?sf_selftest=1&sf_season=craciun-ro: every check PASSES, a panel shows the results, the page is restored", async (p) => {
    await guard(p);
    await until(p, () => !!window.skyfolkSelfTest, null, 10000);
    const rep = await p.evaluate(() => window.skyfolkSelfTest);
    assert.deepEqual(failures(rep), []);
    assert.deepEqual(rep.checks.map((c) => c.id), ALL);
    assert.equal(rep.ok, true);
    assert.deepEqual(rep.summary, { pass: ALL.length, fail: 0, skip: 0 });
    const s = await state(p);
    assert.deepEqual({ preview: s.preview, overrides: s.overrides, tag: s.tag }, { preview: null, overrides: null, tag: false }, "preview cleared");
    assert.deepEqual({ run: s.run, stage: s.stage, timer: s.timer }, { run: false, stage: false, timer: true }, "show stopped, the usual pause armed");
    assert.deepEqual({ dialog: s.dialog, open: s.dialogOpen, url: s.moreInfoInUrl }, { dialog: false, open: false, url: false }, "dialog closed (history.back(): the URL is back too)");
    assert.match(rep.checks.find((c) => c.id === "dialog").detail, /URL has more-info-entity-id\), closed by history\.back\(\)/);
    assert.equal(rep.season, "craciun-ro");
    assert.equal(s.scroll, 0, "scroll position restored");
    assert.equal(s.clicks, 0, "it never clicks");
    assert.equal(s.pill, false);
    // the panel: summary line, one row per check, copy + close
    const ui = await p.evaluate(() => { const el = document.getElementById("sf-selftest-panel"); return { rows: el.querySelectorAll("li").length, summary: el.querySelector('[data-r="summary"]').textContent, json: JSON.parse(el.querySelector("textarea").value).ok }; });
    assert.equal(ui.rows, ALL.length);
    assert.match(ui.summary, new RegExp(`^${ALL.length} passed · 0 failed · 0 skipped`));
    assert.equal(ui.json, true, "the panel's JSON is the report");
    await p.getByRole("button", { name: "Copy report" }).click();
    await p.getByRole("button", { name: "Close" }).click();
    assert.equal(await p.evaluate(() => !!document.getElementById("sf-selftest-panel")), false);
  }, { mode: "inner", query: { sf_selftest: "1", sf_season: "craciun-ro" }, timeout: 180000 });

  h.test("window scroller, runSelfTest({panel:false}) with a YAML preview: all PASS, YAML preview back in effect", async (p) => {
    const requests = [];
    p.on("request", (r) => requests.push(new URL(r.url()).pathname + new URL(r.url()).search));
    await p.evaluate(() => { scroller().scrollTop = 40; });
    await guard(p);
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    assert.deepEqual(failures(rep), []);
    assert.deepEqual(rep.checks.map((c) => c.id), ALL);
    assert.ok(requests.includes("/tests/.build/skyfolk-selftest.js?v=test"), "loaded next to the card with the same ?v=");
    const s = await state(p);
    assert.equal(s.preview, null);
    assert.deepEqual(s.overrides, { condition: "rainy" }, "the YAML preview applies again");
    assert.equal(s.key.split("|")[0], "rainy");
    assert.equal(s.tag, true);
    assert.equal(s.panel, false);
    assert.equal(s.clicks, 0);
    assert.equal(s.scroll0, 40);
    assert.equal(s.scroll, 40, "scroll position restored");
    assert.equal(s.dialog, false);
  }, { mode: "window", cfg: { preview: { condition: "rainy" } }, timeout: 180000 });

  // Shows without the sky (docs/DECISIONS.md, "Shows without the sky").
  h.test("the sky off: no layer and the view variables untouched PASS, the sky check SKIPS, every show check PASSES", async (p) => {
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    assert.deepEqual(rep.checks.map((c) => c.id), ALL);
    assert.deepEqual(failures(rep), ["sky: SKIP the sky is off: nothing to see"]);
    const by = Object.fromEntries(rep.checks.map((c) => [c.id, c]));
    assert.equal(by.layer.name, "No sky layer (the sky is off)");
    assert.match(by.layer.detail, /no layer/);
    assert.equal(by.vars.name, "View variables untouched (the sky is off)");
    assert.equal(rep.ok, true);
    assert.equal(await p.evaluate(() => !!T.layer()), false, "still no layer after the run");
  }, { mode: "window", cfg: { sky: false }, timeout: 180000 });

  h.test("the sky off on this card, on on another: the layer is the other card's (SKIP); a layer with no card wanting it FAILS", async (p) => {
    await p.evaluate(() => wb2.setConfig({ ...wb2._raw, sky: true }));
    await until(p, () => !!T.layer() && T.layer().dataset.key === wb2._key);
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    const st = statuses(rep);
    assert.deepEqual([st.layer, st.sky, st.vars], ["SKIP", "SKIP", "SKIP"]);
    assert.match(rep.checks.find((c) => c.id === "layer").detail, /another Skyfolk card on the page draws it/);
    // a stray layer (another card that is gone): the check names it
    const bad = await p.evaluate(() => { wb2.setConfig({ ...wb2._raw, sky: false }); const l = document.createElement("div"); l.id = "skyfolk-layer"; document.body.appendChild(l); return wb.runSelfTest({ panel: false, season: "craciun-ro" }); });
    const layer = bad.checks.find((c) => c.id === "layer");
    assert.equal(layer.status, "FAIL");
    assert.match(layer.detail, /#skyfolk-layer is on the page with the sky off/);
  }, { mode: "window", reduced: true, cfg: { sky: false }, query: { tag2: "skyfolk-card" }, timeout: 120000 });

  h.test("the sky off: a theme's own transparent background is a note, not a FAIL; a sky's own top bar colour FAILS", async (p) => {
    const vars = (k, v) => p.evaluate(async ([k, v]) => {
      document.documentElement.style.setProperty(k, v);
      return (await wb.runSelfTest({ panel: false, season: "craciun-ro" })).checks.find((c) => c.id === "vars");
    }, [k, v]);
    const note = await vars("--lovelace-background", "transparent");
    assert.equal(note.status, "PASS");
    assert.match(note.detail, /note: --lovelace-background transparent equals the sky's value/);
    const bad = await vars("--ha-heading-card-subtitle-color", "#e3e8ee");
    assert.equal(bad.status, "FAIL");
    assert.match(bad.detail, /^equals the sky's value with the sky off: --ha-heading-card-subtitle-color #e3e8ee$/);
  }, { mode: "window", reduced: true, cfg: { sky: false }, timeout: 120000 });

  h.test("an opaque backdrop over the sky: the sky check FAILS naming the element and the variable; other checks carry on", async (p) => {
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    const st = statuses(rep), sky = rep.checks.find((c) => c.id === "sky");
    assert.equal(st.sky, "FAIL");
    assert.match(sky.detail, /partial-panel-resolver::before covers the sky/);
    assert.match(sky.detail, /var\(--ha-panel-backdrop-2027\)/);
    assert.match(sky.detail, /rgb\(250, 250, 250\)/);
    assert.equal(rep.ok, false);
    for (const id of ["module", "card", "layer", "vars", "motion", "season", "preview", "dialog", "errors"]) assert.equal(st[id], "PASS", id);
    for (const id of ["caps", "scroll", "actor", "hop", "flyby", "return", "cleanup"]) assert.equal(st[id], "SKIP", `${id} (reduced motion)`);
  }, { mode: "inner", reduced: true, query: { backdrop: "opaque" }, timeout: 120000 });

  h.test("a view with its own background over the sky: the layer PASSES paused, the sky check SKIPS (it wins by decision); the view variables still PASS", async (p) => {
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    const st = statuses(rep), sky = rep.checks.find((c) => c.id === "sky");
    assert.equal(st.sky, "SKIP");
    assert.equal(sky.detail, "the view has its own background image, which covers the sky: the sky is paused (remove the image in the view's settings to see the sky)");
    assert.match(rep.checks.find((c) => c.id === "layer").detail, /, paused: the view's own background image covers the sky$/);
    assert.equal(rep.checks.find((c) => c.id === "vars").name, "View background variables applied");
    for (const id of ["module", "card", "layer", "vars", "motion", "season", "preview", "dialog", "errors"]) assert.equal(st[id], "PASS", id);
    assert.equal(rep.ok, true);
    assert.equal(await p.evaluate(() => mock.root.shadowRoot.querySelector("hui-view-background").style.getPropertyValue("--view-background")), "rgb(20, 40, 60)", "left as it was");
  }, { mode: "inner", reduced: true, query: { viewbg: "rgb(20, 40, 60)" }, timeout: 120000 });

  h.test("reduced motion: show checks SKIP with a note; ?sf_selftest=force runs them and restores the setting", async (p) => {
    await until(p, () => !!window.skyfolkSelfTest, null, 10000);
    const full = await p.evaluate(() => window.skyfolkSelfTest); // the URL run: force
    assert.deepEqual(failures(full), []);
    assert.match(full.checks.find((c) => c.id === "motion").detail, /overridden for this run/);
    const quick = await p.evaluate(() => wb.runSelfTest({ panel: false, force: false, season: "craciun-ro" }));
    assert.match(quick.checks.find((c) => c.id === "motion").detail, /reduce: the show checks are skipped/);
    assert.equal(statuses(quick).actor, "SKIP");
    assert.equal(quick.ok, true, "SKIP is not a failure");
    const after = await p.evaluate(async () => ({ reduced: sfTest.SHOW.reduced(), play: await wb.playSeasonal("craciun-ro:day:1") }));
    assert.deepEqual(after, { reduced: true, play: false }, "reduced motion respected again afterwards");
  }, { mode: "window", reduced: true, query: { sf_selftest: "force", sf_season: "craciun-ro" }, timeout: 180000 });

  h.test("no sf_season: the season active now is tested (the snowman in snow on a plain date): its descriptor's checks all PASS", async (p) => {
    await guard(p);
    await until(p, () => !!window.skyfolkSelfTest, null, 10000);
    const rep = await p.evaluate(() => window.skyfolkSelfTest);
    assert.deepEqual(failures(rep), []);
    assert.equal(rep.season, "snowman");
    assert.match(rep.checks.find((c) => c.id === "season").detail, /^snowman \(active now\), playing snowman:day/);
    assert.deepEqual(rep.checks.map((c) => c.id), SNOWMAN);
    const s = await state(p);
    assert.deepEqual({ run: s.run, stage: s.stage, dialog: s.dialog, url: s.moreInfoInUrl, clicks: s.clicks, scroll: s.scroll }, { run: false, stage: false, dialog: false, url: false, clicks: 0, scroll: 0 });
    assert.deepEqual(s.overrides, { date: "2026-07-01" }, "the YAML preview applies again");
    assert.equal(await p.evaluate(() => T.decor("snowman").length), 0, "no snowman left behind");
  }, { mode: "inner", cfg: { ...only("snowman"), preview: { date: "2026-07-01" } }, query: { sf_selftest: "1" }, timeout: 180000 });

  h.test("something of the show over the weather strip: the keep-clear check FAILS naming it", async (p) => {
    // an intruder on the show overlay, over the strip's text, while the self-test watches
    await p.evaluate(() => {
      T.intr = setInterval(() => {
        const st = T.stage();
        if (!st || st.querySelector('[data-sf-actor="intruder"]')) return;
        const el = document.createElement("div");
        el.className = "a";
        el.dataset.sfActor = "intruder";
        el.dataset.sfTied = "";
        el.style.cssText = "width:32px;height:38px;transform:translate(300px,80px)";
        st.appendChild(el);
      }, 50);
    });
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    await p.evaluate(() => clearInterval(T.intr));
    const clear = rep.checks.find((c) => c.id === "clear");
    assert.equal(clear.status, "FAIL");
    assert.match(clear.detail, /intruder \(tied, strip\) at 300,80/);
  }, { mode: "window", timeout: 180000, allowErrors: true });

  h.test("an unknown sf_season: the season check FAILS naming the seasons in the file; the basics still run", async (p) => {
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "no-such-season" }));
    const st = statuses(rep);
    assert.equal(st.season, "FAIL");
    assert.match(rep.checks.find((c) => c.id === "season").detail, /no season "no-such-season" in this file \((?=[^)]*\bcraciun-ro\b)(?=[^)]*\bsnowman\b)[^)]*\)/);
    for (const id of ["module", "card", "layer", "sky", "vars", "motion", "errors"]) assert.equal(st[id], "PASS", id);
    assert.equal(st.preview, "SKIP");
  }, { mode: "window", reduced: true, timeout: 60000 });

  h.test("an old id (before 0.3.0): &sf_season=christmas:lead and runSelfTest({ season: \"christmas\" }) test craciun-ro, the part kept", async (p) => {
    const fromUrl = await p.evaluate(() => wb.runSelfTest({ panel: false }));
    assert.equal(fromUrl.season, "craciun-ro");
    assert.match(fromUrl.checks.find((c) => c.id === "season").detail, /^craciun-ro \(requested\), playing craciun-ro:lead\b/);
    const fromOptions = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "christmas" }));
    assert.equal(fromOptions.season, "craciun-ro");
    assert.equal(statuses(fromOptions).season, "PASS");
  }, { mode: "window", reduced: true, query: { sf_season: "christmas:lead" }, timeout: 60000 });
});

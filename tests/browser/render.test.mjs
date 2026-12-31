// Rendering: the regression baseline (no season, no preview) and the
// preview/override matrix through the real card in a browser.
import { describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { harness } from "./lib/browser.mjs";
import { ROOT } from "./lib/server.mjs";
import { scenes, collect, unpack } from "./lib/matrix.mjs";

const h = harness();
const BASELINE = path.join(ROOT, "tests", "fixtures", "render-baseline.json");
const CONDITIONS = ["sunny", "clear-night", "partlycloudy", "cloudy", "fog", "rainy", "pouring", "snowy", "snowy-rainy", "hail", "lightning", "lightning-rainy", "windy", "windy-variant", "exceptional"];

describe("rendering", () => {
  h.test("regression: every scene equals the stored baseline (no season, no preview)", async (p) => {
    const base = unpack(JSON.parse(fs.readFileSync(BASELINE, "utf8")));
    const list = scenes();
    assert.deepEqual(list.map((s) => s.name), base.map((s) => s.name), "scene list changed: regenerate the baseline on purpose (npm run baseline)");
    const got = await collect(p, list);
    const diffs = [];
    got.forEach((g, i) => {
      for (const k of Object.keys(base[i])) if (g[k] !== base[i][k]) diffs.push(`${g.name}: ${k}\n    want ${JSON.stringify(base[i][k]).slice(0, 300)}\n    got  ${JSON.stringify(g[k]).slice(0, 300)}`);
    });
    assert.equal(diffs.length, 0, `${diffs.length} differences:\n  ${diffs.slice(0, 10).join("\n  ")}`);
    assert.ok(got.every((g) => !g.tag), "no preview tag without a preview");
  }, { mode: "window", query: { tiles: "0" }, cfg: { seasonal: false } });

  h.test("override matrix: 15 conditions × 3 phases × 3 bands via setPreview", async (p) => {
    const fails = await p.evaluate((conds) => {
      const fam = customElements.get("skyfolk-card").SF.FAMILY, out = [];
      const expect = (f, phase, band) => {
        // the clouds, the sun by day, frost and haze are in the painted picture ("still"); a clear night has none
        const e = [], night = phase === "night", fair = f === "clear" || f === "partly";
        if (!(night && f === "clear")) e.push("still");
        if (night && fair) e.push("stars", "moon");
        if (f === "clear" && phase === "afternoon") e.push("sun");
        if (["partly", "cloudy", "rain", "storm", "snow", "fog"].includes(f)) e.push("cloud");
        if (f === "rain" || f === "storm") e.push("rain");
        if (f === "storm") e.push("flash");
        if (f === "snow") e.push("snow");
        if (night && f === "clear" && band === "freezing") e.push("frost", "aurora");
        if (night && f === "clear" && band === "hot") e.push("haze");
        if (band === "hot" && !night && f !== "rain" && f !== "storm") e.push("shimmer");
        return e;
      };
      for (const c of conds) for (const phase of ["night", "dawn", "afternoon"]) for (const band of ["freezing", "cool", "hot"]) {
        wb.setPreview({ condition: c, phase, band });
        const s = T.layerSnap(), have = [...T.layer().querySelectorAll(".l")].map((x) => x.className.split(" ")[1]);
        const miss = expect(fam[c], phase, band).filter((k) => !have.includes(k));
        const cls = `${phase === "night" ? "night" : "day"} ${phase}${band === "freezing" ? " frozen" : ""}`;
        if (s.key !== `${c}|${phase}|false|${band}` || s.cls !== cls || miss.length || !s.tag) out.push({ c, phase, band, key: s.key, cls: s.cls, miss, tag: s.tag });
      }
      return out;
    }, CONDITIONS);
    assert.deepEqual(fails, []);
  }, { mode: "window", query: { tiles: "0" }, cfg: { seasonal: false } });

  h.test("override values render exactly like the same live values", async (p) => {
    const r = await p.evaluate(() => {
      const live = (c, t, hu, w, el, ri) => ({ states: { "weather.home": { state: c, attributes: { temperature: t, temperature_unit: "°C", humidity: hu, wind_speed: w, wind_speed_unit: "km/h" } }, "sun.sun": { state: el < 0 ? "below_horizon" : "above_horizon", attributes: { elevation: el, rising: ri } } }, themes: { darkMode: false } });
      const base = live("sunny", 20, 50, 5, 35, false), out = [];
      for (const [c, t, hu, w, el, ri] of [["snowy", -6, 85, 25, -20, false], ["rainy", 31, 70, 4, 3, false], ["sunny", 12, 60, 5, 3, true], ["fog", 3, 98, 2, 20, true], ["lightning-rainy", 34, 70, 10, 2, false], ["cloudy", 9, 50, 40, 40, false]]) {
        wb.clearPreview(); wb.setConfig({ entity: "weather.home", seasonal: false }); wb.hass = live(c, t, hu, w, el, ri); const a = T.layerSnap();
        wb.setConfig({ entity: "weather.home", seasonal: false }); wb.hass = base; wb.setPreview({ condition: c, temperature: t, humidity: hu, wind_speed: w, elevation: el, rising: ri }); const b = T.layerSnap();
        out.push({ c, same: ["key", "cls", "bg", "html", "t", "s", "icon"].filter((k) => a[k] !== b[k]), tagA: a.tag, tagB: b.tag });
      }
      return out;
    });
    for (const x of r) {
      assert.deepEqual(x.same, [], `${x.c}: fields that differ`);
      assert.equal(x.tagA, false);
      assert.equal(x.tagB, true, "preview tag while overriding");
    }
  }, { mode: "window", query: { tiles: "0" }, cfg: { seasonal: false } });

  // The headings are light or dark with the sky (SF.shown, #118):
  // set by day too, dark over a sunny afternoon.
  h.test("night skies switch the header to light text; day removes it; the headings follow the sky", async (p) => {
    const r = await p.evaluate(() => {
      const v = (k) => document.documentElement.style.getPropertyValue(k);
      wb.setPreview({ condition: "clear-night", phase: "night" });
      const night = [v("--app-header-text-color"), v("--app-header-background-color")], nightHead = [v("--ha-heading-card-title-color"), v("--ha-heading-card-subtitle-color")];
      wb.setPreview({ condition: "sunny", phase: "afternoon" });
      return { night, nightHead, day: [v("--app-header-text-color"), v("--app-header-background-color")], dayHead: [v("--ha-heading-card-title-color"), v("--ha-heading-card-subtitle-color")], lovelace: v("--lovelace-background"), panel: v("--ha-panel-background") };
    });
    assert.deepEqual(r.night, ["#f2f5f8", "rgba(10,16,26,.35)"]);
    assert.deepEqual(r.nightHead, ["#ffffff", "#ffffff"]);
    assert.deepEqual(r.day, ["", ""]);
    assert.deepEqual(r.dayHead, ["#000000", "#000000"]);
    assert.equal(r.lovelace, "transparent");
    assert.equal(r.panel, "transparent");
  }, { mode: "window", query: { tiles: "0" }, cfg: { seasonal: false } });

  h.test("the sky is visible through the view and panel backdrops", async (p) => {
    const r = await p.evaluate(() => {
      const root = mock.root.shadowRoot, main = document.querySelector("home-assistant").shadowRoot.querySelector("home-assistant-main");
      const ppr = main.shadowRoot.querySelector("partial-panel-resolver");
      return { view: getComputedStyle(root.querySelector("hui-view-background")).backgroundColor, panel: getComputedStyle(ppr, "::before").backgroundColor, layer: getComputedStyle(T.layer()).zIndex };
    });
    assert.equal(r.view, "rgba(0, 0, 0, 0)");
    assert.equal(r.panel, "rgba(0, 0, 0, 0)");
    assert.equal(r.layer, "-1");
  }, { mode: "window", cfg: { seasonal: false } });
});

describe("overrides and preview", () => {
  h.test("YAML preview, setPreview wins and replaces it, clearing returns to YAML then live; the PREVIEW tag shows", async (p) => {
    const r = await p.evaluate(() => {
      const tag = () => getComputedStyle(wb.shadowRoot.querySelector(".p")).display !== "none";
      const live = T.layerSnap();
      wb.setConfig({ entity: "weather.home", seasonal: false, preview: { condition: "fog", phase: "dusk", band: "cold" } });
      const yaml = [T.layer().dataset.key, tag()];
      wb.setPreview({ condition: "hail" });
      const method = T.layer().dataset.key;
      wb.clearPreview();
      const back = T.layer().dataset.key;
      wb.setConfig({ entity: "weather.home", seasonal: false });
      const cleared = T.layerSnap();
      const clears = [];
      for (const off of [{}, null, undefined]) { wb.setPreview({ condition: "snowy", phase: "night" }); off === undefined ? wb.clearPreview() : wb.setPreview(off); clears.push(JSON.stringify(T.layerSnap()) === JSON.stringify(live)); }
      return { live: live.key, yaml, method, back, cleared: JSON.stringify(cleared) === JSON.stringify(live), tagLive: live.tag, clears };
    });
    assert.deepEqual(r.yaml, ["fog|dusk|false|cold", true]);
    assert.equal(r.method, `hail|night|false|${r.live.split("|")[3]}`, "method replaces YAML: phase and band follow live");
    assert.equal(r.back, "fog|dusk|false|cold");
    assert.equal(r.cleared, true);
    assert.equal(r.tagLive, false);
    assert.deepEqual(r.clears, [true, true, true], "{} / null / clearPreview() restore the exact live output");
  }, { mode: "window", query: { tiles: "0" }, cfg: { seasonal: false } });

  h.test("strip text follows the preview (temperature, feels-like) and returns to live", async (p) => {
    const r = await p.evaluate(() => {
      const txt = () => wb.shadowRoot.querySelector(".t").textContent + " | " + wb.shadowRoot.querySelector(".s").textContent;
      const live = txt();
      wb.setPreview({ condition: "sunny", phase: "afternoon", temperature: 33 });
      const pv = txt();
      wb.clearPreview();
      return { live, pv, back: txt() };
    });
    assert.equal(r.live, "Snowy | -2 °C · feels -6°");
    assert.equal(r.pv, "Sunny | 33 °C · feels 41°", "the live 85 % humidity still applies");
    assert.equal(r.back, r.live);
  }, { mode: "window", query: { tiles: "0" }, cfg: { seasonal: false } });
});

describe("card names and the default weather entity", () => {
  const snap = () => ({ tag: wb.localName, key: T.layer() && T.layer().dataset.key, html: T.layer() && T.layer().innerHTML, strip: wb.shadowRoot.querySelector("ha-card").innerText.replace(/\s+/g, " ").trim(), alias: customElements.get("weather-background") && wb instanceof customElements.get("skyfolk-card") });
  h.test("custom:skyfolk-card paints the sky", async (p) => {
    const r = await p.evaluate(`(${snap})()`);
    assert.equal(r.tag, "skyfolk-card");
    assert.equal(r.key, "snowy|night|false|freezing");
    assert.match(r.strip, /^Snowy -2 °C/);
  }, { mode: "window", query: { tiles: "0" }, cfg: { seasonal: false } });

  h.test("the old name custom:weather-background still works (alias) and renders the same", async (p) => {
    const r = await p.evaluate(`(${snap})()`);
    assert.equal(r.tag, "weather-background");
    assert.equal(r.alias, true, "the alias is the card's subclass");
    assert.equal(r.key, "snowy|night|false|freezing");
    assert.match(r.strip, /^Snowy -2 °C/);
    const html = await (async () => { const q = await h.open({ mode: "window", query: { tiles: "0" }, cfg: { seasonal: false } }); try { return await q.evaluate(() => T.layer().innerHTML); } finally { await q.context().close(); } })();
    assert.equal(r.html, html, "same sky as custom:skyfolk-card");
  }, { mode: "window", query: { tiles: "0", tag: "weather-background" }, cfg: { seasonal: false } });

  h.test("entity left out: the card follows the first weather entity", async (p) => {
    const r = await p.evaluate(() => {
      const first = { entity: wb._entity, key: T.layer().dataset.key };
      // an alphabetically earlier weather entity appears
      mock.hass.states = { ...mock.hass.states, "weather.attic": { entity_id: "weather.attic", state: "fog", attributes: { temperature: 4, temperature_unit: "°C" } } };
      wb.hass = mock.hass;
      return { first, entity: wb._entity, key: T.layer().dataset.key, text: wb.shadowRoot.querySelector(".t").textContent };
    });
    assert.deepEqual(r.first, { entity: "weather.home", key: "snowy|night|false|freezing" });
    assert.equal(r.entity, "weather.attic");
    assert.equal(r.text, "Fog");
    assert.match(r.key, /^fog\|night\|false\|/);
  }, { mode: "window", query: { tiles: "0", entity: "auto" }, cfg: { seasonal: false } });

  h.test("no weather entity at all: a note on the strip, a clear sky, no error", async (p) => {
    const r = await p.evaluate(() => ({ entity: wb._entity, key: T.layer().dataset.key, text: wb.shadowRoot.querySelector(".t").textContent, s: wb.shadowRoot.querySelector(".s").textContent, icon: wb.shadowRoot.querySelector("ha-icon").getAttribute("icon") }));
    assert.deepEqual(r, { entity: null, key: "clear-night|night|false|cool", text: "No weather entity", s: "", icon: "mdi:weather-cloudy-alert" });
    // tapping the strip opens nothing (there is no entity to show)
    const opened = await p.evaluate(() => { let n = 0; const f = () => n++; window.addEventListener("hass-more-info", f); wb.shadowRoot.querySelector("ha-card").click(); window.removeEventListener("hass-more-info", f); return n; });
    assert.equal(opened, 0);
  }, { mode: "window", query: { tiles: "0", entity: "auto", weather: "none" }, cfg: { seasonal: false } });
});

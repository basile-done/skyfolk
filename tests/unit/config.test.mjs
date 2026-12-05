// Card config: defaults, clamps, the scene built from the states (units,
// feels-like), preview merge semantics and the strip text.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, hass, paint } from "./env.mjs";

const { SF, SHOW } = T;

describe("setConfig", () => {
  test("entity is optional; a non-string entity is refused", () => {
    const el = new T.SkyfolkCard();
    el.setConfig({});
    assert.equal(el._config.entity, undefined);
    assert.equal(el._config.sun, "sun.sun", "the sun entity keeps its default");
    assert.throws(() => new T.SkyfolkCard().setConfig({ entity: 5 }), /'entity'/);
  });
  test("defaults, and given keys win", () => {
    const el = card();
    assert.deepEqual(el._config, { sun: "sun.sun", intensity: 1, feels_like: true, band_strength: 1, phase_strength: 1, seasonal: true, seasonal_run: 1, seasonal_pause: 3, entity: "weather.test" });
    assert.equal(card({ sun: "sun.other", seasonal: false })._config.sun, "sun.other");
    assert.equal(card({ seasonal: false })._config.seasonal, false);
  });
  test("card size and grid options", () => {
    const el = card();
    assert.equal(el.getCardSize(), 1);
    assert.deepEqual(el.getGridOptions(), { columns: "full", rows: 1, min_rows: 1, max_rows: 2 });
    assert.deepEqual(T.SkyfolkCard.getStubConfig(), {}, "the card picker's stub needs no entity");
    assert.doesNotThrow(() => new T.SkyfolkCard().setConfig(T.SkyfolkCard.getStubConfig()));
  });
});

describe("default weather entity", () => {
  const W = (state, temperature) => ({ state, attributes: { temperature, temperature_unit: "°C" } });
  const auto = (states) => { const el = new T.SkyfolkCard(); el.setConfig({}); el.hass = { states, themes: { darkMode: false } }; return el; };
  const text = (el) => el.shadowRoot.querySelector(".t").textContent;
  test("weatherEntity(): the configured id, else the first weather.* id alphabetically, else null", () => {
    const states = { "weather.zeta": W("rainy", 5), "sensor.weather_x": W("1", 1), "weather.alpha": W("sunny", 20), "sun.sun": W("above_horizon") };
    assert.equal(T.weatherEntity("weather.zeta", states), "weather.zeta");
    assert.equal(T.weatherEntity("weather.gone", states), "weather.gone", "a configured id is kept even when missing");
    assert.equal(T.weatherEntity(undefined, states), "weather.alpha");
    assert.equal(T.weatherEntity("", states), "weather.alpha");
    assert.equal(T.weatherEntity(undefined, { "sun.sun": W("x"), "sensor.weather": W("1") }), null);
    assert.equal(T.weatherEntity(undefined, {}), null);
    assert.equal(T.weatherEntity(undefined, undefined), null);
    // stable whatever the insertion order
    assert.equal(T.weatherEntity(undefined, { "weather.b": {}, "weather.a2": {}, "weather.a10": {} }), "weather.a10");
    assert.equal(T.weatherEntity(undefined, { "weather.a10": {}, "weather.b": {}, "weather.a2": {} }), "weather.a10");
  });
  test("without entity the card follows the first weather entity", () => {
    const el = auto({ "weather.zeta": W("rainy", 5), "weather.alpha": W("snowy", -3) });
    assert.equal(el._entity, "weather.alpha");
    assert.equal(el._sc.condition, "snowy");
    assert.equal(text(el), "Snowy");
    assert.equal(el._sc.tempC, -3);
  });
  test("a configured entity wins over the first one", () => {
    const el = new T.SkyfolkCard();
    el.setConfig({ entity: "weather.zeta" });
    el.hass = { states: { "weather.zeta": W("rainy", 5), "weather.alpha": W("snowy", -3) } };
    assert.equal(el._entity, "weather.zeta");
    assert.equal(el._sc.condition, "rainy");
  });
  test("no weather entity at all: a note on the strip, a neutral sky, no error", () => {
    let el;
    assert.doesNotThrow(() => { el = auto({ "sun.sun": { state: "above_horizon", attributes: { elevation: 30, rising: true } } }); });
    assert.equal(el._entity, null);
    assert.equal(text(el), "No weather entity");
    assert.equal(el.shadowRoot.querySelector(".s").textContent, "");
    assert.equal(el._sc.condition, "sunny", "a clear sky plays");
    assert.equal(el._sc.noWeather, true);
    assert.equal(el.shadowRoot.querySelector("ha-icon").getAttribute("icon"), "mdi:weather-cloudy-alert", "the strip's icon says something is missing");
    assert.equal(el._sc.band, "cool");
    assert.equal(el._sc.phase, "morning", "the time of day still follows the sun");
    assert.equal(auto({ "sun.sun": { state: "below_horizon", attributes: { elevation: -30, rising: false } } })._sc.condition, "clear-night", "a clear night");
    assert.equal(T.seasonCtx(el).family, "clear", "the shows get the clear sky too");
    assert.doesNotThrow(() => { el.hass = { states: {} }; });
    assert.equal(text(el), "No weather entity");
  });
  test("an entity that appears later is picked up", () => {
    const el = auto({});
    assert.equal(text(el), "No weather entity");
    el.hass = { states: { "weather.home": W("fog", 4) } };
    assert.equal(el._entity, "weather.home");
    assert.equal(text(el), "Fog");
  });
});

describe("clamps", () => {
  const KEY = "rainy|afternoon|false|cool", SUNNY = "sunny|dusk|false|hot";
  test("intensity 0.3–1.5; junk and 0 mean the default 1", () => {
    assert.deepEqual(paint({ intensity: 9 }, KEY), paint({ intensity: 1.5 }, KEY));
    assert.deepEqual(paint({ intensity: 0.1 }, KEY), paint({ intensity: 0.3 }, KEY));
    assert.deepEqual(paint({ intensity: "x" }, KEY), paint({ intensity: 1 }, KEY));
    assert.deepEqual(paint({ intensity: 0 }, KEY), paint({ intensity: 1 }, KEY), "0 is falsy: treated as unset");
    assert.deepEqual(paint({ intensity: "1.5" }, KEY), paint({ intensity: 1.5 }, KEY));
    assert.notDeepEqual(paint({ intensity: 1.2 }, KEY), paint({ intensity: 1 }, KEY));
  });
  test("band_strength 0.5–1.6", () => {
    assert.deepEqual(paint({ band_strength: 5 }, SUNNY), paint({ band_strength: 1.6 }, SUNNY));
    assert.deepEqual(paint({ band_strength: 0.1 }, SUNNY), paint({ band_strength: 0.5 }, SUNNY));
    assert.deepEqual(paint({ band_strength: null }, SUNNY), paint({ band_strength: 1 }, SUNNY));
    assert.notDeepEqual(paint({ band_strength: 1.3 }, SUNNY).bg, paint({ band_strength: 1 }, SUNNY).bg);
  });
  test("phase_strength 0.3–1.5", () => {
    assert.deepEqual(paint({ phase_strength: 5 }, SUNNY), paint({ phase_strength: 1.5 }, SUNNY));
    assert.deepEqual(paint({ phase_strength: 0.1 }, SUNNY), paint({ phase_strength: 0.3 }, SUNNY));
    assert.notDeepEqual(paint({ phase_strength: 1.2 }, SUNNY).bg, paint({ phase_strength: 1 }, SUNNY).bg);
  });
  test("paint sets the layer key, class and the view background variables", () => {
    const r = paint({}, "snowy|night|false|freezing");
    assert.equal(r.key, "snowy|night|false|freezing");
    assert.equal(r.cls, "night night frozen");
    const s = document.documentElement.style;
    assert.equal(s.getPropertyValue("--lovelace-background"), "transparent");
    assert.equal(s.getPropertyValue("--ha-panel-background"), "transparent");
    assert.equal(s.getPropertyValue("--app-header-text-color"), "#f2f5f8", "light text at night");
    paint({}, "sunny|afternoon|false|cool");
    assert.equal(s.getPropertyValue("--app-header-text-color"), "", "removed by day");
  });
  test("seasonal_run 0.25–10 min, seasonal_pause 0.5–240 min", () => {
    const run = (v) => SHOW.runMs({ seasonal_run: v }), pause = (v) => SHOW.pauseMs({ seasonal_pause: v });
    assert.equal(run(undefined), 60000);
    assert.equal(run(1), 60000);
    assert.equal(run(0.1), 15000);
    assert.equal(run(0.25), 15000);
    assert.equal(run(100), 600000);
    assert.equal(run("2"), 120000);
    assert.equal(run("x"), 60000);
    assert.equal(run(0), 60000, "0 is falsy: the default");
    assert.equal(pause(undefined), 180000);
    assert.equal(pause(0.1), 30000);
    assert.equal(pause(1000), 240 * 60000);
    assert.equal(pause(-5), 30000);
  });
  test("scheduler constants: first window 1.8 s after appearing, 60 s cool-down", () => {
    assert.equal(SHOW.FIRST, 1800);
    assert.equal(SHOW.COOL, 60000);
  });
});

describe("scene from the states", () => {
  test("°F and mph are converted before feels-like and bands", () => {
    const el = card({}, hass("sunny", { temperature: 95, temperature_unit: "°F", humidity: 40, wind_speed: 10, wind_speed_unit: "mph" }));
    const tc = (95 - 32) * 5 / 9;
    assert.ok(Math.abs(el._sc.tempC - tc) < 1e-9);
    assert.equal(el._sc.feelsC, SF.feelsLike(tc, 40, 10 * 0.44704));
    assert.equal(el._sc.band, "hot");
    assert.equal(el._sc.unitF, true);
  });
  test("missing humidity and wind: 50 % and calm", () => {
    const el = card({}, hass("cloudy", { temperature: 10 }));
    assert.equal(el._sc.feelsC, SF.feelsLike(10, 50, 0));
  });
  test("feels_like: false colours by the raw temperature", () => {
    const h = hass("sunny", { temperature: 9, humidity: 40, wind_speed: 15 }); // feels 3.6 °C
    assert.equal(card({}, h)._sc.band, "cold", "feels colder with wind");
    assert.equal(card({ feels_like: false }, h)._sc.band, "cool");
  });
  test("no temperature: cool band; entity missing: unavailable", () => {
    assert.equal(card({}, hass("fog", {}))._sc.band, "cool");
    const el = card({}, { states: {} });
    assert.equal(el._sc.condition, "unavailable");
    assert.equal(el._sc.band, "cool");
  });
  test("custom bands through the card", () => {
    assert.equal(card({ feels_like: false, bands: { mild: 18, warm: 20 } }, hass("sunny", { temperature: 22 }))._sc.band, "hot");
    assert.equal(card({ feels_like: false, bands: { cold: 2 } }, hass("sunny", { temperature: 5 }))._sc.band, "cool");
  });
  test("dark mode comes from hass.themes", () => {
    const h = hass("sunny", { temperature: 10 });
    h.themes.darkMode = true;
    assert.equal(card({}, h)._sc.dark, true);
  });
});

describe("strip text", () => {
  const strip = (el) => ({ t: el.shadowRoot.querySelector(".t").textContent, s: el.shadowRoot.querySelector(".s").textContent, icon: el.shadowRoot.querySelector("ha-icon").getAttribute("icon"), tag: !el.shadowRoot.querySelector(".p").hidden });
  test("feels-like shown only when it differs by 2° or more", () => {
    assert.equal(strip(card({}, hass("sunny", { temperature: 20, humidity: 50, wind_speed: 0 }))).s, "20 °C");
    assert.equal(strip(card({}, hass("rainy", { temperature: 10, humidity: 80, wind_speed: 12 }))).s, "10 °C · feels 7°");
    assert.equal(strip(card({ feels_like: false }, hass("rainy", { temperature: 10, humidity: 80, wind_speed: 12 }))).s, "10 °C");
  });
  test("°F shown in °F", () => {
    assert.equal(strip(card({}, hass("sunny", { temperature: 95, temperature_unit: "°F", humidity: 40, wind_speed: 5, wind_speed_unit: "mph" }))).s, "95 °F · feels 98°");
  });
  test("labels and icons; unknown and unavailable", () => {
    assert.deepEqual(strip(card({}, hass("lightning-rainy", { temperature: 20.25 }))), { t: "Thunderstorm", s: "20.3 °C", icon: "mdi:weather-lightning-rainy", tag: false });
    assert.equal(strip(card({}, hass("weird-state", { temperature: 1 }))).t, "weird-state");
    assert.deepEqual(strip(card({}, { states: {} })), { t: "Weather unavailable", s: "", icon: "mdi:weather-cloudy-alert", tag: false });
  });
});

describe("preview overrides", () => {
  const live = () => hass("sunny", { temperature: 20, humidity: 50, wind_speed: 5 }, { state: "above_horizon", attributes: { elevation: 35, rising: false } });
  test("unspecified keys follow the live entities", () => {
    const el = card({}, live());
    el.setPreview({ temperature: 34 });
    assert.equal(el._sc.condition, "sunny");
    assert.equal(el._sc.phase, "afternoon");
    assert.equal(el._sc.tempC, 34);
    assert.equal(el._sc.feelsC, SF.feelsLike(34, 50, 5 / 3.6), "live humidity and wind still apply");
    assert.equal(el._sc.preview, true);
  });
  test("condition, humidity, wind, elevation and rising each override alone", () => {
    const el = card({}, live());
    el.setPreview({ condition: "snowy" });
    assert.deepEqual([el._sc.condition, el._sc.tempC], ["snowy", 20]);
    el.setPreview({ elevation: 3 });
    assert.equal(el._sc.phase, "dusk", "live rising: false");
    el.setPreview({ elevation: 3, rising: true });
    assert.equal(el._sc.phase, "dawn");
    el.setPreview({ rising: true });
    assert.equal(el._sc.phase, "morning", "live elevation 35");
    el.setPreview({ elevation: -10 });
    assert.equal(el._sc.phase, "night");
    el.setPreview({ humidity: 100, wind_speed: 0 });
    assert.equal(el._sc.feelsC, SF.feelsLike(20, 100, 0));
    el.setPreview({ temperature: "" });
    assert.equal(el._sc.tempC, 20, "empty string is ignored");
  });
  test("phase and band win over elevation and temperature; invalid ones are ignored", () => {
    const el = card({}, live());
    el.setPreview({ phase: "night", elevation: 40, rising: true });
    assert.equal(el._sc.phase, "night");
    el.setPreview({ band: "freezing", temperature: 35 });
    assert.equal(el._sc.band, "freezing");
    el.setPreview({ band: "lukewarm", phase: "noon", temperature: 35 });
    assert.equal(el._sc.band, "hot");
    assert.equal(el._sc.phase, "afternoon");
  });
  test("preview without a weather entity still works", () => {
    const el = card({}, { states: {} });
    el.setPreview({ condition: "fog", temperature: 3 });
    assert.deepEqual([el._sc.condition, el._sc.tempC], ["fog", 3]);
  });
  test("the method wins over YAML and replaces it (no merge); null and {} clear back to YAML", () => {
    const el = card({ preview: { condition: "fog", phase: "dusk" } }, live());
    assert.deepEqual([el._sc.condition, el._sc.phase, el._sc.preview], ["fog", "dusk", true]);
    el.setPreview({ condition: "hail" });
    assert.deepEqual([el._sc.condition, el._sc.phase], ["hail", "afternoon"], "the YAML phase does not apply");
    el.setPreview(null);
    assert.deepEqual([el._sc.condition, el._sc.phase], ["fog", "dusk"]);
    el.setPreview({ condition: "hail" });
    el.setPreview({});
    assert.equal(el._sc.condition, "fog");
    el.setPreview({ condition: "hail" });
    el.clearPreview();
    assert.equal(el._sc.condition, "fog");
  });
  test("YAML preview: {} or no block means live; the tag follows", () => {
    const tag = (el) => !el.shadowRoot.querySelector(".p").hidden;
    const a = card({ preview: {} }, live());
    assert.equal(a._overrides(), null);
    assert.equal(tag(a), false);
    const b = card({ preview: { band: "hot" } }, live());
    assert.equal(tag(b), true);
    b.setConfig({ entity: "weather.test" });
    assert.equal(b._overrides(), null);
    assert.equal(tag(b), false, "re-rendered at once on setConfig");
  });
  test("setPreview copies its argument", () => {
    const el = card({}, live()), o = { condition: "snowy" };
    el.setPreview(o);
    o.condition = "sunny";
    assert.equal(el._overrides().condition, "snowy");
  });
  test("override values equal the same values from the entities", () => {
    for (const [c, t, h, w, e, r] of [["snowy", -6, 85, 25, -20, false], ["rainy", 31, 70, 4, 3, false], ["fog", 3, 98, 2, 20, true], ["cloudy", 9, 50, 40, 40, false]]) {
      const sun = { state: e < 0 ? "below_horizon" : "above_horizon", attributes: { elevation: e, rising: r } };
      const a = card({}, hass(c, { temperature: t, humidity: h, wind_speed: w }, sun))._sc;
      const el = card({}, live());
      el.setPreview({ condition: c, temperature: t, humidity: h, wind_speed: w, elevation: e, rising: r });
      const b = el._sc;
      for (const k of ["condition", "tempC", "feelsC", "band", "phase"]) assert.equal(b[k], a[k], `${c} ${k}`);
    }
  });
});

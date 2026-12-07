// Card config: defaults, clamps, the scene built from the states (units,
// feels-like), preview merge semantics and the strip text.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, card, hass, paint, fake } from "./env.mjs";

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
    assert.deepEqual(el._config, { sun: "sun.sun", sky: true, intensity: 100, feels_like: true, band_strength: 100, phase_strength: 100, seasonal: true, breaks: false, play_minutes: 1, break_minutes: 3, entity: "weather.test" });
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
  // The sky's three strengths: whole percents (version 2 of each, decided
  // 5 December 2026), turned into the card's factors (percent / 100).
  const V2 = { versions: { intensity: 2, band_strength: 2, phase_strength: 2 } };
  const read = (cfg) => { const c = card(cfg)._config; return [c.intensity, c.band_strength, c.phase_strength]; };
  test("the sky's strengths are whole percents of version 2: a decimal stored before is not read", () => {
    assert.deepEqual(T.SKY_PERCENT, { intensity: [30, 150], band_strength: [50, 160], phase_strength: [30, 150] });
    assert.deepEqual([T.SETTINGS.intensity, T.SETTINGS.band_strength, T.SETTINGS.phase_strength], [2, 2, 2]);
    assert.deepEqual(read({}), [100, 100, 100], "the defaults");
    assert.deepEqual(read({ intensity: 0.8, band_strength: 1.2, phase_strength: 0.5 }), [100, 100, 100], "decimals of version 1 (no versions): the defaults");
    assert.deepEqual(read({ intensity: 80, band_strength: 120 }), [100, 100, 100], "a percent without its version entry is not read either");
    assert.deepEqual(read({ intensity: 80, band_strength: 120, phase_strength: 50, ...V2 }), [80, 120, 50]);
    assert.deepEqual(read({ intensity: 80, versions: { intensity: 2 } }), [80, 100, 100], "each setting by its own entry");
    assert.deepEqual(read({ intensity: 80, versions: { intensity: 1 } }), [100, 100, 100]);
    assert.deepEqual(T.settingsGate({ intensity: 0.8, phase_strength: 0.4, play_minutes: 4 }).reset, ["intensity", "phase_strength"], "the editor's note names them");
  });
  test("limited to their ranges, rounded; junk means the default", () => {
    assert.deepEqual(read({ intensity: 9, band_strength: 500, phase_strength: 0.1, ...V2 }), [30, 160, 30], "out of range: limited");
    assert.deepEqual(read({ intensity: 900, band_strength: 0, phase_strength: -5, ...V2 }), [150, 50, 30], "0 is a number: limited, not the default");
    assert.deepEqual(read({ intensity: 79.6, band_strength: "120", phase_strength: " 64.4 ", ...V2 }), [80, 120, 64], "rounded; a numeric text read as its number");
    assert.deepEqual(read({ intensity: "x", band_strength: null, phase_strength: true, ...V2 }), [100, 100, 100], "not a number: the default");
  });
  test("the card's factors: the percent over 100", () => {
    const sky = (b, ph) => T.SF.sky("clear", "hot", "dusk", { bandStrength: b, phaseStrength: ph }).css;
    assert.equal(paint({ band_strength: 80 }, SUNNY).bg, sky(0.8, 1));
    assert.equal(paint({ phase_strength: 130 }, SUNNY).bg, sky(1, 1.3));
    assert.equal(paint({}, SUNNY).bg, sky(1, 1));
    const fam = T.SF.FAMILY.rainy, wet = T.SF.sky(fam, "cool", "afternoon", { bandStrength: 1, phaseStrength: 1 });
    assert.ok(paint({ intensity: 80 }, KEY).html.startsWith(T.layersFor("rainy", fam, wet, "cool", 0.8)), "intensity 80: the layers at 0.8");
    assert.ok(paint({}, KEY).html.startsWith(T.layersFor("rainy", fam, wet, "cool", 1)));
    assert.notDeepEqual(paint({ intensity: 120 }, KEY), paint({}, KEY));
    // _paint limits again what it is given (cardSettings did already)
    assert.deepEqual(paint({ intensity: 900 }, KEY), paint({ intensity: 150 }, KEY));
    assert.deepEqual(paint({ band_strength: 5 }, SUNNY), paint({ band_strength: 50 }, SUNNY));
    assert.deepEqual(paint({ phase_strength: "x" }, SUNNY), paint({ phase_strength: 100 }, SUNNY));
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
  test("breaks: off by default (continuous play, a window of one minute, the next at the start delay)", () => {
    const el = card();
    assert.equal(el._config.breaks, false);
    assert.equal(SHOW.runMs(el._config), 60000);
    assert.equal(SHOW.pauseMs(el._config), SHOW.FIRST, "no rest: the next window at the usual start delay");
    assert.equal(SHOW.idleMs(el._config), 180000, "nothing due: the next look after 3 minutes (a change nudges it)");
    assert.equal(SHOW.coolMs(el._config), 0, "no cool-down without breaks");
    assert.equal(SHOW.runMs(card({ play_minutes: 5 })._config), 60000, "play_minutes applies only with breaks");
    assert.equal(SHOW.runMs(card({ breaks: "yes" })._config), 60000, "only true switches breaks on");
  });
  test("with breaks: play_minutes and break_minutes, whole minutes 1–99", () => {
    const run = (v) => SHOW.runMs(card({ breaks: true, play_minutes: v })._config), pause = (v) => SHOW.pauseMs(card({ breaks: true, break_minutes: v })._config);
    assert.equal(run(undefined), 60000);
    assert.equal(run(2), 120000);
    assert.equal(run(2.4), 120000, "rounded");
    assert.equal(run(2.5), 180000, "rounded");
    assert.equal(run(0), 60000, "limited to 1");
    assert.equal(run(0.25), 60000, "limited to 1");
    assert.equal(run(-5), 60000);
    assert.equal(run(1000), 99 * 60000, "limited to 99");
    assert.equal(run("7"), 7 * 60000, "a number as text");
    for (const v of ["x", "", null, NaN, Infinity, true, [], {}]) assert.equal(run(v), 60000, `${String(v)}: the default`);
    assert.equal(pause(undefined), 180000);
    assert.equal(pause(10), 600000);
    assert.equal(pause(0), 60000);
    assert.equal(pause(240), 99 * 60000);
    assert.equal(pause("abc"), 180000);
    const c = card({ breaks: true, play_minutes: 2 })._config;
    assert.equal(SHOW.idleMs(c), 180000, "nothing due: the next look after the rest");
    assert.equal(SHOW.coolMs(c), SHOW.COOL);
    assert.deepEqual([c.play_minutes, card({ play_minutes: 3.7 })._config.play_minutes, card({ break_minutes: "x" })._config.break_minutes], [2, 4, 3], "the card keeps the checked numbers");
  });
  test("seasonal_run and seasonal_pause are no longer read", () => {
    const c = card({ seasonal_run: 10, seasonal_pause: 30 })._config;
    assert.equal(SHOW.runMs(c), 60000);
    assert.equal(SHOW.pauseMs(c), SHOW.FIRST);
  });
  test("bands: whole degrees, limited to -60…60; junk keys and values are left out", () => {
    const b = (v) => card({ bands: v })._config.bands;
    assert.deepEqual(b({ cold: 7.6, mild: "20" }), { cold: 8, mild: 20 });
    assert.deepEqual(b({ freezing: -100, warm: 200 }), { freezing: -60, warm: 60 });
    assert.deepEqual(b({ freezing: -3 }), { freezing: -3 }, "a bound below 0 is kept");
    assert.deepEqual(b({ hot: 40, cold: "x", cool: null }), {}, "not a band, not a number: left out (the default applies)");
    assert.equal(b("warm"), undefined, "not a map: no bands (the defaults)");
    assert.equal(b(undefined), undefined);
    assert.equal(card({ feels_like: false, bands: { cold: 2.4 } }, hass("sunny", { temperature: 2.2 }))._sc.band, "cool", "2.4 reads as 2, so 2.2 is above it");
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
  test("a configured weather entity that does not exist keeps the neutral sky (decided 5 December 2026), unlike no weather entity at all", () => {
    const el = card({ entity: "weather.gone" }, { states: { "weather.other": { state: "sunny", attributes: { temperature: 20 } } }, themes: { darkMode: false } });
    assert.deepEqual([el._sc.condition, el._sc.band, el._sc.noWeather, T.SF.FAMILY[el._sc.condition] || "cloudy"], ["unavailable", "cool", false, "cloudy"], "not the first weather entity, not a clear sky");
    assert.equal(el.shadowRoot.querySelector(".t").textContent, "Weather unavailable");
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

// The dashboard's configuration (core/77-dashboard.js): where the "what's
// on today" card's editor finds the Skyfolk card, in every layout, and how a
// transient key is moved into it.
describe("the Skyfolk card in the dashboard's configuration", () => {
  const SKY = { type: "custom:skyfolk-card", intensity: 0.5 }, TODAY = { type: "custom:skyfolk-today-card" };
  test("found in a masonry view, in sections, in stacks and grids, in a conditional card; the view shown now first", () => {
    const at = (dash, view) => T.dashTarget(dash, view);
    assert.deepEqual(at({ views: [{ cards: [TODAY, SKY] }] }, 0).path, ["views", 0, "cards", 1]);
    assert.deepEqual(at({ views: [{ type: "sections", sections: [{ cards: [TODAY] }, { cards: [{ type: "tile" }, SKY] }] }] }, 0).path, ["views", 0, "sections", 1, "cards", 1]);
    assert.deepEqual(at({ views: [{ cards: [{ type: "vertical-stack", cards: [{ type: "grid", cards: [TODAY, SKY] }] }] }] }, 0).path, ["views", 0, "cards", 0, "cards", 0, "cards", 1]);
    assert.deepEqual(at({ views: [{ cards: [{ type: "conditional", conditions: [], card: SKY }] }] }, 0).path, ["views", 0, "cards", 0, "card"]);
    const two = { views: [{ title: "Home", cards: [SKY] }, { path: "garden", cards: [TODAY, { ...SKY, intensity: 0.7 }] }] };
    const t = at(two, 1);
    assert.deepEqual([t.state, t.path, t.here, t.view, t.count], ["ok", ["views", 1, "cards", 1], true, { index: 1, title: "garden" }, 1]);
    const other = at({ views: [{ title: "Home", cards: [SKY] }, { title: "Garden", cards: [TODAY] }] }, 1);
    assert.deepEqual([other.state, other.here, other.view.title, other.path], ["ok", false, "Home", ["views", 0, "cards", 0]], "none in this view: the first view that has one, said so");
    assert.equal(at({ views: [{ cards: [{ type: "custom:weather-background" }] }] }, 0).path.join("/"), "views/0/cards/0", "the old alias counts");
    assert.equal(at({ views: [{ cards: [{ type: "custom:skyfolk-card-dev" }] }] }, 0).state, "none", "another build's card is not this build's");
  });
  test("two or more in the view: the one drawing on the page (its entry equals the drawing card's config), else the first; the count is told", () => {
    const a = { ...SKY, intensity: 0.6 }, b = { ...SKY, intensity: 0.9 }, dash = { views: [{ cards: [a, TODAY, b] }] };
    const first = T.dashTarget(dash, 0);
    assert.deepEqual([first.count, first.path, first.index], [2, ["views", 0, "cards", 0], 0]);
    assert.deepEqual(T.dashTarget(dash, 0, b).path, ["views", 0, "cards", 2]);
    assert.deepEqual(T.dashTarget(dash, 0, { type: "x" }).path, ["views", 0, "cards", 0]);
  });
  test("none, a strategy dashboard, a view made by a strategy; the view from the address", () => {
    assert.deepEqual(T.dashTarget({ views: [{ cards: [TODAY] }] }, 0), { state: "none" });
    assert.deepEqual(T.dashTarget({ strategy: { type: "original-states" } }, 0), { state: "strategy" });
    assert.deepEqual(T.dashTarget({ views: [{ strategy: { type: "x" }, cards: [SKY] }] }, 0), { state: "none" });
    assert.deepEqual(T.dashTarget(null, 0), { state: "none" });
    const dash = { views: [{ path: "home" }, { path: "garden" }, {}] };
    assert.equal(T.viewFromUrl(dash, "/lovelace/garden"), 1);
    assert.equal(T.viewFromUrl(dash, "/dashboard-x/2"), 2);
    assert.equal(T.viewFromUrl(dash, "/lovelace"), 0);
    assert.equal(T.viewFromUrl(dash, "/lovelace/9"), 0);
  });
  test("setAtPath copies only the way down; the transient key is moved into the Skyfolk card and taken away, in one config", () => {
    const dash = { title: "D", views: [{ cards: [{ type: "custom:weather-background", grid_options: { columns: 12 } }, { ...TODAY, [T.PENDING_KEY]: { id: "k1", path: ["views", 0, "cards", 0], config: { type: "custom:skyfolk-card", intensity: 0.4, grid_options: { columns: 12 } } } }] }, { cards: [{ type: "tile" }] }] };
    const frozen = JSON.stringify(dash);
    const m = T.pendingMove(dash, "k1");
    assert.equal(JSON.stringify(dash), frozen, "the given config is not changed");
    assert.deepEqual(m.config.views[0].cards, [{ type: "custom:weather-background", intensity: 0.4, grid_options: { columns: 12 } }, TODAY], "the alias stays the alias");
    assert.equal(m.config.views[1], dash.views[1], "the rest is shared, not copied");
    assert.equal(m.config.title, "D");
    assert.deepEqual(T.pendingMove(dash, "other"), { error: "missing" }, "not saved yet (or another page's key)");
    // the Skyfolk card moved since: the first of the today card's view
    const moved = { views: [{ cards: [{ type: "tile" }, { ...TODAY, [T.PENDING_KEY]: { id: "k2", path: ["views", 0, "cards", 0], config: { intensity: 0.4 } } }, SKY] }] };
    assert.deepEqual(T.pendingMove(moved, "k2").config.views[0].cards, [{ type: "tile" }, TODAY, { intensity: 0.4, type: "custom:skyfolk-card" }]);
    const gone = { views: [{ cards: [{ ...TODAY, [T.PENDING_KEY]: { id: "k3", path: ["views", 0, "cards", 5], config: {} } }] }] };
    assert.deepEqual(T.pendingMove(gone, "k3"), { error: "none" });
    assert.equal(T.pendingOf({ [T.PENDING_KEY]: { id: "", path: [], config: {} } }), null, "a key without an id is no key");
    assert.deepEqual(T.setAtPath({ a: { b: 1, c: 2 } }, ["a", "b"], undefined), { a: { c: 2 } });
  });
  test("read-only dashboards: YAML mode, generated, a strategy", () => {
    assert.equal(T.dashReadOnly({ mode: "storage", config: { views: [] } }), null);
    assert.equal(T.dashReadOnly({ mode: "yaml", config: { views: [] } }), "yaml");
    assert.equal(T.dashReadOnly({ mode: "generated", config: { views: [] } }), "generated");
    assert.equal(T.dashReadOnly({ mode: "storage", config: { views: [] }, rawConfig: { strategy: { type: "x" } } }), "strategy");
    assert.equal(T.dashReadOnly(null), null);
  });
});

// Shows without the sky (docs/DECISIONS.md, "Shows without the sky"): the
// option, its preview, and what the card paints and takes away.
describe("the sky off (sky: false)", () => {
  const root = () => document.documentElement.style;
  const VARS = ["--lovelace-background", "--ha-panel-background", "--app-header-text-color", "--app-header-background-color", "--ha-heading-card-title-color", "--ha-heading-card-subtitle-color"];
  const vars = () => Object.fromEntries(VARS.map((k) => [k, root().getPropertyValue(k)]).filter(([, v]) => v));
  const NIGHT = "snowy|night|false|freezing";
  // a live card as the layer's rules see it (connected, drawing)
  const liveCard = (cfg) => ({ _connected: true, _off: false, _config: T.cardSettings(cfg), _overrides: () => null });
  const clean = () => { T.SkyfolkCard._live.clear(); T.SkyfolkCard._unsky(); for (const k of VARS) root().removeProperty(k); };
  test("a setting of version 1, on by default; only false turns it off", () => {
    assert.equal(T.SETTINGS.sky, 1);
    assert.equal(T.CONFIG_DEFAULTS.sky, true);
    assert.equal(T.cardSettings({}).sky, true);
    assert.equal(T.cardSettings({ sky: false }).sky, false);
    for (const v of [true, 0, "false", "no", null, "off"]) assert.equal(T.cardSettings({ sky: v }).sky, true, JSON.stringify(v));
    assert.equal(card({ sky: false })._config.sky, false);
    assert.equal(T.versionsFor({ sky: false }), null, "version 1: no versions entry");
  });
  test("skyOn: the option, and a preview's sky winning over it (YAML preview, setPreview)", () => {
    const on = card({}, hass("sunny", { temperature: 10 })), off = card({ sky: false }, hass("sunny", { temperature: 10 }));
    assert.equal(T.skyOn(on), true);
    assert.equal(T.skyOn(off), false);
    off.setPreview({ sky: 1 });
    assert.equal(T.skyOn(off), true, "setPreview's sky: 1 turns it on");
    on.setPreview({ sky: false });
    assert.equal(T.skyOn(on), false);
    on.setPreview({ sky: "0" });
    assert.equal(T.skyOn(on), false);
    on.setPreview({ sky: "maybe" });
    assert.equal(T.skyOn(on), true, "anything else leaves the option");
    assert.equal(T.skyOn(card({ sky: false, preview: { sky: true } })), true, "YAML preview");
    assert.equal(T.skyOn(card({ preview: { sky: 0 } })), false);
    assert.equal(T.skyOn(null), true);
  });
  test("paint: nothing with the sky off; no layer, no variables", () => {
    clean();
    try {
      T.SkyfolkCard.prototype._paint.call({ _connected: true, _config: T.cardSettings({ sky: false }) }, NIGHT);
      assert.equal(fake.layer(), null);
      assert.deepEqual(vars(), {});
      paint({}, NIGHT);
      assert.ok(fake.layer(), "the sky on paints");
      assert.equal(vars()["--lovelace-background"], "transparent");
    } finally { clean(); }
  });
  test("the layer lives while a live card has the sky on; turned off it goes with its variables at once", () => {
    clean();
    try {
      const a = liveCard({}), b = liveCard({ sky: false });
      T.SkyfolkCard._live.add(a).add(b);
      paint({}, NIGHT);
      T.SkyfolkCard._skyCheck();
      assert.ok(fake.layer(), "a card with the sky off never takes away another card's");
      assert.equal(vars()["--app-header-text-color"], "#f2f5f8");
      a._config = T.cardSettings({ sky: false });
      T.SkyfolkCard._skyCheck();
      assert.equal(fake.layer(), null, "no live card wants it: gone");
      assert.deepEqual(vars(), {}, "the backdrops and the text colours restored");
    } finally { clean(); }
  });
  test("a page whose cards all have the sky off never touches the theme's own values", () => {
    clean();
    try {
      root().setProperty("--lovelace-background", "url(/local/garden.jpg)");
      root().setProperty("--app-header-text-color", "#123456");
      T.SkyfolkCard._live.add(liveCard({ sky: false }));
      T.SkyfolkCard._skyCheck();
      T.SkyfolkCard._remove();
      assert.deepEqual(vars(), { "--lovelace-background": "url(/local/garden.jpg)", "--app-header-text-color": "#123456" });
    } finally { clean(); }
  });
  test("the strip with the sky off: the same text and icon, the card's key kept", () => {
    const h = hass("rainy", { temperature: 11, humidity: 90, wind_speed: 30 }), on = card({}, h), off = card({ sky: false }, h);
    for (const sel of [".t", ".s"]) assert.equal(off.shadowRoot.querySelector(sel).textContent, on.shadowRoot.querySelector(sel).textContent, sel);
    assert.equal(off.shadowRoot.querySelector("ha-icon").getAttribute("icon"), "mdi:weather-rainy");
    assert.equal(off._key, on._key);
    const ctx = (c) => ({ ...T.seasonCtx(c), date: null });
    assert.deepEqual(ctx(off), ctx(on), "the shows see the same weather");
  });
});

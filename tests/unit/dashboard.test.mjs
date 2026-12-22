// The Skyfolk dashboard (src/card/50-dashboard.js) and the card's suggestion
// for a weather entity (docs/DECISIONS.md, "The Skyfolk dashboard").
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { T, fake } from "./env.mjs";

const on = (name, more = {}) => ({ state: "on", attributes: { friendly_name: name, ...more } });
const home = () => ({
  locale: { language: "en" },
  localize: (k) => (k === "ui.panel.lovelace.strategy.entities.other" ? "Others" : ""),
  areas: {
    zone1: { area_id: "zone1", name: "Zone One", temperature_entity_id: "sensor.zone1_t", humidity_entity_id: "sensor.gone" },
    zone2: { area_id: "zone2", name: "Zone Two" },
    zone3: { area_id: "zone3", name: "Zone Three" },
  },
  devices: { d1: { area_id: "zone1" } },
  entities: {
    "light.b": { device_id: "d1" },
    "light.a": { area_id: "zone1" },
    "switch.moved": { device_id: "d1", area_id: "zone3" },
    "light.hidden": { area_id: "zone2", hidden: true },
    "switch.led": { area_id: "zone2", entity_category: "config" },
    "light.stateless": { area_id: "zone2" },
    "sensor.x": { area_id: "zone2" },
    "light.lost": { area_id: "deleted_area" },
  },
  states: {
    "weather.home": { state: "sunny", attributes: { temperature: 20 } },
    "light.b": on("Beta"), "light.a": on("Alpha"), "switch.moved": on("Moved"), "light.hidden": on("H"), "switch.led": on("LED"),
    "sensor.x": on("X"), "sensor.zone1_t": on("T"), "light.lost": on("Lost"), "fan.yaml": on("Fan"),
  },
});

describe("the Skyfolk dashboard", () => {
  test("registered once as a dashboard strategy, with an entry under Add dashboard", () => {
    assert.equal(fake.registry.get("ll-strategy-dashboard-skyfolk"), T.SkyfolkDashboard);
    const all = window.customStrategies.filter((s) => s.type === "skyfolk");
    assert.equal(all.length, 1);
    assert.equal(all[0].strategyType, "dashboard");
    assert.equal(all[0].name, "Skyfolk");
    assert.ok(all[0].description.length > 20 && !/\n|countr/i.test(all[0].description));
    assert.equal(T.SkyfolkDashboard.getCreateSuggestions().title, "Skyfolk");
  });

  test("both cards on top at the full width, then a section per area", async () => {
    const c = await T.SkyfolkDashboard.generate({ type: "custom:skyfolk" }, home());
    assert.equal(c.views.length, 1);
    const v = c.views[0], [top, ...rooms] = v.sections;
    assert.equal(v.type, "sections");
    assert.equal(top.column_span, v.max_columns);
    assert.deepEqual(top.cards, [{ type: "custom:skyfolk-card" }, { type: "custom:skyfolk-today-card" }], "no entity chosen: none written, the card follows the first by id");
    assert.deepEqual(rooms.map((r) => r.cards[0].heading), ["Zone One", "Zone Three", "Others"], "an area with nothing to show is left out; what is in no area comes last");
    assert.deepEqual(rooms[0].cards[0].badges, [{ type: "entity", entity: "sensor.zone1_t" }], "a sensor without a state gives no badge");
    assert.deepEqual(rooms.map((r) => r.cards.slice(1).map((x) => x.entity)), [["light.a", "light.b"], ["switch.moved"], ["fan.yaml", "light.lost"]], "the entity's own area wins over its device's; sorted by name");
  });

  test("the settings go to the Skyfolk card, without the strategy's type", async () => {
    const own = { type: "custom:skyfolk", entity: "weather.other", shows: { cultures: ["romania"] }, puddles: false };
    const before = JSON.stringify(own), c = await T.SkyfolkDashboard.generate(own, home());
    assert.deepEqual(c.views[0].sections[0].cards[0], { type: "custom:skyfolk-card", entity: "weather.other", shows: { cultures: ["romania"] }, puddles: false });
    assert.equal(JSON.stringify(own), before, "the stored settings are not changed");
  });

  test("a home with nothing, or no hass at all, still gets both cards", async () => {
    for (const hass of [undefined, {}, { states: {}, areas: {}, devices: {}, entities: {} }]) {
      const c = await T.SkyfolkDashboard.generate({ type: "custom:skyfolk" }, hass);
      assert.deepEqual(c.views[0].sections, [{ type: "grid", column_span: 4, cards: [{ type: "custom:skyfolk-card" }, { type: "custom:skyfolk-today-card" }] }]);
    }
  });

  test("worked out again when a device, an entity or an area changes", () => {
    assert.deepEqual([...T.SkyfolkDashboard.registryDependencies], ["entities", "devices", "areas"]);
  });
});

describe("the card suggested for a weather entity", () => {
  const suggest = (id) => window.customCards.find((c) => c.type === "skyfolk-card").getEntitySuggestion({}, id);
  test("a weather entity only", () => {
    assert.deepEqual(suggest("weather.home"), { config: { type: "custom:skyfolk-card", entity: "weather.home" } });
    for (const id of ["light.a", "sensor.weather", "weatherx.a", ""]) assert.equal(suggest(id), null, id);
  });

  test("its live preview in the picker draws the strip alone: no sky, not a live card", () => {
    const card = new T.SkyfolkCard(), wrap = { nodeType: 1, localName: "hui-suggestion-card" };
    card.nodeType = 1;
    card.localName = "skyfolk-card";
    card.parentNode = wrap;
    card.setConfig({ entity: "weather.home" });
    card.hass = { states: { "weather.home": { state: "rainy", attributes: { temperature: 7 } } } };
    card.connectedCallback();
    card.hass = card._hass;
    assert.equal(T.SkyfolkCard._live.has(card), false);
    assert.equal(document.getElementById(T.ids.LAYER_ID), null);
    assert.equal(card.shadowRoot.querySelector(".t").textContent, "Rainy");
    card.disconnectedCallback();
  });
});

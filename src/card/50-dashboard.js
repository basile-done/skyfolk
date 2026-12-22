// ---------------------------------------------------------------- the Skyfolk dashboard
// A ready-made dashboard (docs/DECISIONS.md, "The Skyfolk dashboard"), listed
// by Home Assistant under Add dashboard, "Community dashboards". Home
// Assistant stores only its type and the settings; the views are worked out
// here each time it opens (a dashboard strategy): the Skyfolk card and the
// "what's on today" card on top, then a section of tiles per area. Nothing
// is requested and nothing is saved: Home Assistant does both.

// What gets a tile: the things of a home that somebody controls.
const ROOM_DOMAINS = Object.freeze(["light", "switch", "climate", "cover", "fan", "media_player", "lock", "humidifier", "water_heater", "vacuum", "lawn_mower", "valve", "alarm_control_panel"]);

// The rooms of the home → [{ name, badges, tiles }] in Home Assistant's own
// order of areas; an area with nothing to show is left out. The entities in
// no area come last, under `other`. Hidden, configuration and diagnostic
// entities, and those without a state, get no tile.
function dashboardRooms(hass, other = "Other") {
  const h = hass || {}, states = h.states || {}, reg = h.entities || {}, devices = h.devices || {}, areas = h.areas || {};
  const nameOf = (id) => String((states[id].attributes && states[id].attributes.friendly_name) || id);
  const lang = (h.locale && h.locale.language) || undefined;
  const by = new Map();
  for (const id of Object.keys(states)) {
    if (!ROOM_DOMAINS.includes(id.split(".")[0])) continue;
    const e = reg[id] || {};
    if (e.hidden || e.entity_category) continue;
    const a = e.area_id || (devices[e.device_id] || {}).area_id, key = areas[a] ? a : null;
    by.set(key, [...(by.get(key) || []), id]);
  }
  const tiles = (key) => (by.get(key) || []).sort((a, b) => nameOf(a).localeCompare(nameOf(b), lang) || (a < b ? -1 : 1));
  const out = [];
  for (const [id, a] of Object.entries(areas)) {
    const badges = [a.temperature_entity_id, a.humidity_entity_id].filter((x) => x && states[x]);
    if (by.has(id) || badges.length) out.push({ name: a.name, badges, tiles: tiles(id) });
  }
  if (by.has(null)) out.push({ name: other, badges: [], tiles: tiles(null) });
  return out;
}

// The dashboard's configuration for these settings (the Skyfolk card's own
// options, next to the strategy's `type`). Without an `entity` none is
// written: the card follows the first weather entity by id (weatherEntity),
// as the editor says, and the same one each time this is worked out. No view title: Home Assistant shows the dashboard's name.
function dashboardConfig(settings, hass) {
  const { type, ...own } = isPlainMap(settings) ? settings : {};
  const top = { type: "grid", column_span: 4, cards: [{ type: BACKGROUND_TYPES[0], ...own }, { type: TODAY_TYPE }] };
  const other = hass && typeof hass.localize === "function" ? hass.localize("ui.panel.lovelace.strategy.entities.other") : "";
  const rooms = dashboardRooms(hass, other || undefined).map((r) => ({
    type: "grid",
    cards: [
      { type: "heading", heading: r.name, ...(r.badges.length ? { badges: r.badges.map((entity) => ({ type: "entity", entity })) } : {}) },
      ...r.tiles.map((entity) => ({ type: "tile", entity })),
    ],
  }));
  return { views: [{ path: "home", type: "sections", max_columns: 4, sections: [top, ...rooms] }] };
}

class SkyfolkDashboard extends HTMLElement {
  static async generate(config, hass) {
    return dashboardConfig(config, hass);
  }

  // Edit dashboard: the Skyfolk card's own editor. Its settings are kept
  // next to the strategy's type, saved by Home Assistant's dialog.
  static getConfigElement() {
    return SkyfolkCard.getConfigElement();
  }

  static getCreateSuggestions() {
    return { title: NAMES.title, icon: "mdi:weather-partly-cloudy" };
  }
}
// Worked out again when one of these changes (a new device, a renamed area).
SkyfolkDashboard.registryDependencies = Object.freeze(["entities", "devices", "areas"]);

if (!customElements.get(NAMES.dashboardTag)) customElements.define(NAMES.dashboardTag, SkyfolkDashboard);
window.customStrategies = window.customStrategies || [];
if (!framedPage() && !window.customStrategies.some((s) => s && s.type === NAMES.dashboard)) {
  window.customStrategies.push({
    type: NAMES.dashboard,
    strategyType: "dashboard",
    name: NAMES.title,
    description: NAMES.dashboardDescription,
    documentationURL: "https://github.com/basile-done/skyfolk#a-ready-made-dashboard",
  });
}

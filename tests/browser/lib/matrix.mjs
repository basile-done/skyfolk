// The rendering matrix: scenes driven through LIVE entity states (no preview,
// no season options), and the in-page collector that snapshots what the card
// rendered for each: the sky layer (key, class, gradient, layer HTML), the
// strip (label, temperature text, icon, preview tag) and the CSS variables on
// <html>. Used by render.test.mjs and by tests/tools/make-baseline.mjs.

const SUN = { night: [-20, false], dawn: [3, true], morning: [35, true], afternoon: [35, false], dusk: [3, false] };
const CONDITIONS = ["sunny", "clear-night", "partlycloudy", "cloudy", "fog", "rainy", "pouring", "snowy", "snowy-rainy", "hail",
  "lightning", "lightning-rainy", "windy", "windy-variant", "exceptional"];
// The presets of dev/preview.html (kept in step by hand).
const PRESETS = [
  ["Rain 1 °C", { condition: "rainy", temp: 1, hum: 90, wind: 20, phase: "afternoon" }],
  ["Rain 10 °C", { condition: "rainy", temp: 10, hum: 80, wind: 12, phase: "afternoon" }],
  ["Rain 30 °C", { condition: "rainy", temp: 30, hum: 75, wind: 5, phase: "afternoon" }],
  ["Storm 20 °C", { condition: "lightning-rainy", temp: 20, hum: 85, wind: 15, phase: "afternoon" }],
  ["Storm 33 °C dusk", { condition: "lightning-rainy", temp: 33, hum: 70, wind: 10, phase: "dusk" }],
  ["Clear −8 °C morning", { condition: "sunny", temp: -8, hum: 70, wind: 10, phase: "morning" }],
  ["Clear 12 °C dawn", { condition: "sunny", temp: 12, hum: 60, wind: 5, phase: "dawn" }],
  ["Clear 24 °C afternoon", { condition: "sunny", temp: 24, hum: 45, wind: 8, phase: "afternoon" }],
  ["Clear 35 °C afternoon", { condition: "sunny", temp: 35, hum: 30, wind: 6, phase: "afternoon" }],
  ["Clear 18 °C night", { condition: "sunny", temp: 18, hum: 60, wind: 4, phase: "night" }],
  ["Snow −5 °C night", { condition: "snowy", temp: -5, hum: 85, wind: 20, phase: "night" }],
  ["Cloudy 6 °C dusk", { condition: "cloudy", temp: 6, hum: 75, wind: 15, phase: "dusk" }],
  ["Fog 3 °C morning", { condition: "fog", temp: 3, hum: 98, wind: 2, phase: "morning" }],
  ["Partly 27 °C dusk", { condition: "partlycloudy", temp: 27, hum: 50, wind: 10, phase: "dusk" }],
];

const weather = (state, attributes) => ({ state, attributes: { temperature_unit: "°C", wind_speed_unit: "km/h", ...attributes } });
const sun = (phase) => ({ state: SUN[phase][0] < 0 ? "below_horizon" : "above_horizon", attributes: { elevation: SUN[phase][0], rising: SUN[phase][1] } });

export function scenes() {
  const out = [];
  const add = (name, cfg, w, s, dark = false) => out.push({ name, cfg, states: { "weather.home": w, ...(s ? { "sun.sun": s } : {}) }, dark });
  // 1. Preview presets × dark × feels-like (the old regress.py matrix).
  for (const dark of [false, true]) for (const feels of [true, false]) for (const [label, p] of PRESETS) {
    add(`preset ${label}${dark ? " dark" : ""}${feels ? "" : " raw"}`, { feels_like: feels },
      weather(p.condition, { temperature: p.temp, humidity: p.hum, wind_speed: p.wind }), sun(p.phase), dark);
  }
  // 2. Every condition × phase × band (raw temperature picks the band).
  const BAND_T = { freezing: -5, cold: 5, cool: 12, mild: 20, warm: 27, hot: 35 };
  for (const c of CONDITIONS) for (const phase of Object.keys(SUN)) for (const [band, t] of Object.entries(BAND_T)) {
    add(`grid ${c} ${phase} ${band}`, { feels_like: false }, weather(c, { temperature: t, humidity: 50, wind_speed: 5 }), sun(phase));
  }
  // 3. Options, clamps, units and missing data.
  const base = () => weather("rainy", { temperature: 10, humidity: 80, wind_speed: 12 });
  // the sky's strengths: whole percents, version 2 of each (a decimal of before is not read)
  const v2 = (k, v) => ({ [k]: v, versions: { [k]: 2 } });
  for (const intensity of [30, 150, 10, 900, "x", 0]) add(`intensity ${intensity}`, v2("intensity", intensity), base(), sun("afternoon"));
  add("intensity 0.3 (before version 2)", { intensity: 0.3 }, base(), sun("afternoon"));
  for (const band_strength of [50, 160, 10, 500]) add(`band_strength ${band_strength}`, v2("band_strength", band_strength), weather("sunny", { temperature: 35, humidity: 30, wind_speed: 5 }), sun("afternoon"));
  for (const phase_strength of [30, 150, 10, 500]) add(`phase_strength ${phase_strength}`, v2("phase_strength", phase_strength), weather("sunny", { temperature: 12 }), sun("dusk"));
  add("custom bands", { bands: { freezing: -10, cold: 0, cool: 5, mild: 10, warm: 15 }, feels_like: false }, weather("sunny", { temperature: 12 }), sun("afternoon"));
  add("custom bands partial", { bands: { warm: 20 }, feels_like: false }, weather("sunny", { temperature: 22 }), sun("afternoon"));
  add("fahrenheit mph", {}, { state: "sunny", attributes: { temperature: 95, temperature_unit: "°F", humidity: 40, wind_speed: 5, wind_speed_unit: "mph" } }, sun("afternoon"));
  add("fahrenheit cold", {}, { state: "snowy", attributes: { temperature: 20, temperature_unit: "°F", humidity: 80, wind_speed: 15, wind_speed_unit: "mph" } }, sun("night"));
  add("m/s wind", {}, { state: "cloudy", attributes: { temperature: 8, humidity: 70, wind_speed: 12, wind_speed_unit: "m/s" } }, sun("morning"));
  add("no humidity, no wind", {}, { state: "cloudy", attributes: { temperature: 8 } }, sun("morning"));
  add("no temperature", {}, { state: "fog", attributes: {} }, sun("morning"));
  add("unknown condition", {}, weather("weird-state", { temperature: 10 }), sun("afternoon"));
  add("entity missing", {}, null, sun("afternoon"));
  add("no sun entity, day", {}, weather("sunny", { temperature: 15 }), null);
  add("no sun entity, clear-night", {}, weather("clear-night", { temperature: 15 }), null);
  add("sun without elevation", {}, weather("sunny", { temperature: 15 }), { state: "below_horizon", attributes: {} });
  add("dark mode snow", {}, weather("snowy", { temperature: -3, humidity: 85, wind_speed: 10 }), sun("dusk"), true);
  return out;
}

// Runs in the page: snapshot every scene. setConfig before each scene resets
// the band hysteresis, so each snapshot is independent of the order.
export async function collect(page, list) {
  return page.evaluate((list) => {
    const out = [];
    wb._date = () => new Date(Date.UTC(2026, 11, 31, 12)); // the moon's phase follows the date: always the same one
    for (const sc of list) {
      wb.setConfig({ entity: "weather.home", ...sc.cfg });
      const states = {};
      for (const [k, v] of Object.entries(sc.states)) if (v) states[k] = v;
      wb.hass = { states, themes: { darkMode: sc.dark } };
      out.push({ name: sc.name, ...T.layerSnap() });
    }
    return out;
  }, list);
}

// Baseline file format: { html: [distinct layer HTML], scenes: { name: {…, html: index} } }.
export function pack(snaps) {
  const html = [], idx = new Map(), out = {};
  for (const s of snaps) {
    if (!idx.has(s.html)) { idx.set(s.html, html.length); html.push(s.html); }
    const { name, ...rest } = s;
    out[name] = { ...rest, html: idx.get(s.html) };
  }
  return { html, scenes: out };
}
export function unpack(b) {
  return Object.entries(b.scenes).map(([name, s]) => ({ name, ...s, html: b.html[s.html] }));
}

// ---- every part of every show in every weather (conformance-parts.test.mjs,
// tests/unit/conformance.test.mjs)
// The weather inputs a show must handle: every condition family, every
// temperature band (the feels-like band; the temperature is a typical one
// for it), every phase of the day.
export const FAMILIES = ["clear", "partly", "cloudy", "rain", "storm", "snow", "fog", "exceptional"];
export const BANDS = ["freezing", "cold", "cool", "mild", "warm", "hot"];
export const PHASES = ["dawn", "morning", "afternoon", "dusk", "night"];
export const BAND_TEMP = { freezing: -6, cold: 4, cool: 12, mild: 20, warm: 27, hot: 35 };
// The conditions of each family (core/10-sky.js, SF.FAMILY); a run takes one.
export const CONDITIONS_OF = {
  clear: ["sunny"], partly: ["partlycloudy", "windy", "windy-variant"], cloudy: ["cloudy"],
  rain: ["rainy", "pouring", "hail", "snowy-rainy"], storm: ["lightning-rainy", "lightning"],
  snow: ["snowy"], fog: ["fog"], exceptional: ["exceptional"],
};
// A small stable number from a string (FNV-1a), so each show and part gets
// its own deterministic rotation of the matrix.
export function seedOf(s) {
  let h = 2166136261;
  for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619) >>> 0;
  return h;
}
// The families in which a character is dry: no umbrella, no snow on the head
// (core/70-toolkit.js, LOOKS.of).
export const DRY = ["clear", "partly", "cloudy", "fog", "exceptional"];
// The weathers that define a look (LOOKS.of): each part meets every one its
// families, bands and phases allow. families: tiers tried in order (any
// family of the first tier that has a run, then the next); band: the band
// it needs; phase: alternatives tried in order ("day" is any phase but
// night, "night" is night, null is any). The umbrella (rain, storm) and the
// hurry (storm, exceptional) come with the families, which every part meets
// anyway; snow on the head and the trail in snow too; breath with the
// freezing band.
export const MEETINGS = [
  { look: "sunglasses and sweat (hot and dry, by day)", families: [["clear"], DRY], band: "hot", phase: ["day", null] },
  { look: "a slip on ice (freezing and dry)", families: [DRY], band: "freezing", phase: [null] },
  { look: "snow at night", families: [["snow"]], band: null, phase: ["night"] },
  { look: "a lantern glow in fog (fog by day)", families: [["fog"]], band: null, phase: ["day"] },
  { look: "a dry night (a lantern glow, nothing else)", families: [DRY], band: null, phase: ["night"] },
];
const phaseFits = (want, p) => (want === "night" ? p === "night" : want === "day" ? p !== "night" : true);

// The weather runs of one part of one show: a covering design, deterministic.
// One run per family the part can meet (more runs only when there are more
// bands than families, as for a weather moment of one family), and on those:
//   - every look-defining weather (MEETINGS) the part's families, bands and
//     phases allow, each put on a run whose family fits (the runs are taken
//     in an order rotated by the show's and part's own offset, so different
//     shows and parts meet them in different families);
//   - then every band at least once, then every phase the part may play in
//     at least once (with 8 runs: all five), the rest rotated by the offset;
//   - a meeting that fits no run adds one (none does today: a unit test
//     keeps the count at max(families, bands)).
// facts: the show's calendar facts (a weather moment meets only the families,
// bands and phases its condition allows; one that names weather states,
// `condition`, only the families of those states, each run in one of them).
// → [{ condition, family, band, temperature, phase }], each a preview for the
// card (family is for reading).
// The family of a weather state (clear-night is clear), or null.
export const familyOf = (c) => (c === "clear-night" ? "clear" : Object.keys(CONDITIONS_OF).find((f) => CONDITIONS_OF[f].includes(c)) || null);
// The families a weather moment's condition allows (its family and its named states).
export function familiesOf(when) {
  const only = (all, v) => (v ? all.filter((x) => v.includes(x)) : all);
  return only(only(FAMILIES, when.family), when.condition && when.condition.map(familyOf));
}
export function weatherRuns(facts, part) {
  const when = facts.weather || {}, only = (all, v) => (v ? all.filter((x) => v.includes(x)) : all);
  const allowed = facts.parts && facts.parts[part] && facts.parts[part].phases;
  const fams = familiesOf(when), bands = only(BANDS, when.band);
  let phases = only(only(PHASES, when.phase), allowed);
  if (!phases.length) phases = allowed ? [...allowed] : PHASES; // nothing to choose: as asked
  const seed = seedOf(`${facts.id}:${part}`), n = Math.max(fams.length, bands.length);
  const at = (list, i, k) => list[(i + (seed >>> k)) % list.length];
  const runs = Array.from({ length: n }, (_, i) => ({ family: at(fams, i, 0), band: null, phase: null }));
  const order = Array.from({ length: n }, (_, i) => runs[(i + (seed >>> 20)) % n]);
  // a phase for a run that needs `want`: one no run has yet, if any
  const freePhase = (want) => {
    const ok = phases.filter((p) => phaseFits(want, p)), turn = ok.map((_, i) => at(ok, i, 25));
    return turn.find((p) => !runs.some((r) => r.phase === p)) || turn[0];
  };
  for (const m of MEETINGS) {
    if (m.band && !bands.includes(m.band)) continue;
    const wants = m.phase.filter((w) => phases.some((p) => phaseFits(w, p)));
    const tiers = m.families.map((t) => t.filter((f) => fams.includes(f))).filter((t) => t.length);
    if (!wants.length || !tiers.length) continue;
    let r = null, want = null;
    for (const t of tiers) {
      for (const w of wants) {
        r = order.find((x) => t.includes(x.family) && (!m.band || x.band === null || x.band === m.band) && (x.phase === null || phaseFits(w, x.phase)));
        if (r) { want = w; break; }
      }
      if (r) break;
    }
    if (!r) { r = { family: tiers[0][0], band: null, phase: null }; runs.push(r); order.push(r); want = wants[0]; }
    if (m.band) r.band = m.band;
    if (r.phase === null && want) r.phase = freePhase(want); // any phase: left for the rounds below
  }
  for (const b of bands) if (!runs.some((r) => r.band === b)) { const r = order.find((x) => x.band === null); if (r) r.band = b; }
  for (const p of phases) if (!runs.some((r) => r.phase === p)) { const r = order.find((x) => x.phase === null); if (r) r.phase = p; }
  return runs.map((r, i) => {
    const family = r.family, band = r.band || at(bands, i, 5), phase = r.phase || at(phases, i, 10);
    const named = when.condition, all = (CONDITIONS_OF[family] || [family]).concat(family === "clear" ? ["clear-night"] : []);
    const conds = named ? all.filter((c) => named.includes(c)) : CONDITIONS_OF[family] || [family];
    let condition = at(conds.length ? conds : all, i, 15);
    if (family === "clear" && phase === "night" && (!named || named.includes("clear-night"))) condition = "clear-night";
    return { condition, family, band, temperature: BAND_TEMP[band], phase };
  });
}

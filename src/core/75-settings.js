// ---------------------------------------------------------------- settings
// The card's options as settings (docs/DECISIONS.md, "Options and developer
// switches"): each has a version in this table. A release that
// changes what a setting means bumps its version here and gives it a
// default; a value stored under another version then has no effect (the
// default applies) until somebody saves in the editor, which drops it.
// Nothing is converted and an old meaning is never read; other settings are
// untouched. The three parts of `shows` are three settings.
// Version 2 of the sky's three strengths (0.2.8, decided 5 December 2026):
// whole percents (SKY_PERCENT); a decimal of version 1 is not read.
// The stored side: `versions: { <setting>: n }` in the card's YAML, only for
// a setting whose version is above 1 (no entry means 1).
const SETTINGS = Object.freeze({
  entity: 1, sun: 1, sky: 1, intensity: 2, feels_like: 1, band_strength: 2, phase_strength: 2, bands: 1,
  seasonal: 1, "shows.cultures": 1, "shows.holidays": 1, "shows.everyday": 1,
  breaks: 1, play_minutes: 1, break_minutes: 1, puddles: 1, seasonal_preview: 1, preview: 1,
});
// The options' defaults (setConfig fills them in; the editor leaves them out).
const CONFIG_DEFAULTS = Object.freeze({ sun: "sun.sun", sky: true, intensity: 100, feels_like: true, band_strength: 100, phase_strength: 100, seasonal: true, breaks: false, play_minutes: 1, break_minutes: 3 });
// The sky's three strengths: whole percents from lowest to highest (100 is
// the sky as drawn). The card turns them into its factors (percent / 100).
const SKY_PERCENT = Object.freeze({ intensity: Object.freeze([30, 150]), band_strength: Object.freeze([50, 160]), phase_strength: Object.freeze([30, 150]) });
// The three parts of `shows`, each a setting of its own ("shows.<part>").
const SHOWS_PARTS = Object.freeze(["cultures", "holidays", "everyday"]);
// The version a stored setting was chosen under: its `versions` entry, else
// 1; NaN for an entry that is not a whole number of 1 or more (it matches
// no version, so the value has no effect).
function storedVersion(cfg, name) {
  const v = hasOwn(cfg && cfg.versions, name) ? cfg.versions[name] : 1;
  return Number.isInteger(v) && v >= 1 ? v : NaN;
}
// The setting an id of the old `seasons:` belongs to: shows.everyday for an
// everyday show, else shows.holidays (also for an id this build does not
// know; an old id is its new show's). `seasons:` was written only under
// version 1 of both.
const seasonsSetting = (id) => {
  const s = showById(id);
  return s && isEveryday(s) ? "shows.everyday" : "shows.holidays";
};
// The stored configuration with every value whose recorded version is not
// the installed one taken out → { config (a copy; `versions` is kept as
// it is), reset: the names of the settings taken out, sorted }. table: the
// installed versions (the tests pass a bumped one). Never throws; anything
// that is not a map reads as {}.
function settingsGate(raw, table = SETTINGS) {
  const cfg = isPlainMap(raw) ? raw : {}, out = { ...cfg }, reset = new Set();
  const stale = (name) => hasOwn(table, name) && storedVersion(cfg, name) !== table[name];
  for (const k of Object.keys(cfg)) if (k !== "shows" && k !== "seasons" && stale(k)) { delete out[k]; reset.add(k); }
  if (isPlainMap(cfg.shows)) {
    const sh = { ...cfg.shows };
    for (const p of SHOWS_PARTS) if (hasOwn(sh, p) && stale(`shows.${p}`)) { delete sh[p]; reset.add(`shows.${p}`); }
    out.shows = sh;
  }
  if (isPlainMap(cfg.seasons)) {
    const keep = {};
    for (const [id, v] of Object.entries(cfg.seasons)) {
      const name = seasonsSetting(id);
      if (hasOwn(table, name) && table[name] !== 1) reset.add(name);
      else keep[id] = v;
    }
    out.seasons = keep;
  }
  return { config: out, reset: [...reset].sort() };
}
// The `versions` map to store with a configuration: an entry for each
// setting it holds whose installed version is above 1, sorted; null when
// there is none (the key is left out).
function versionsFor(cfg, table = SETTINGS) {
  const c = isPlainMap(cfg) ? cfg : {}, names = [];
  for (const k of Object.keys(c)) if (k !== "shows" && k !== "versions" && hasOwn(table, k)) names.push(k);
  if (isPlainMap(c.shows)) for (const p of SHOWS_PARTS) if (hasOwn(c.shows, p)) names.push(`shows.${p}`);
  const m = {};
  for (const n of names.sort()) if (table[n] > 1) m[n] = table[n];
  return Object.keys(m).length ? m : null;
}
// A whole number from lo to hi: a number (or a numeric text) rounded, then
// limited; anything else is def. Never throws (docs/DECISIONS.md, "Options
// and developer switches", "Numbers are whole": every number field holds a
// whole number from 1 to 99).
function wholeIn(v, def, lo = 1, hi = 99) {
  const n = typeof v === "number" ? v : typeof v === "string" && v.trim() !== "" ? Number(v) : NaN;
  return Number.isFinite(n) ? Math.min(hi, Math.max(lo, Math.round(n))) : def;
}
// The temperature bands' upper bounds in °C: whole numbers, limited to
// BAND_RANGE (a bound may be 0 or below, so not 1 to 99); a key that is not
// a band, or a value that is not a number, is left out (its default applies).
const BAND_KEYS = Object.freeze(["freezing", "cold", "cool", "mild", "warm"]);
const BAND_RANGE = Object.freeze([-60, 60]);
function bandsOf(v) {
  if (!isPlainMap(v)) return undefined;
  const out = {};
  for (const k of BAND_KEYS) if (hasOwn(v, k)) { const n = wholeIn(v[k], null, ...BAND_RANGE); if (n !== null) out[k] = n; }
  return out;
}
// The options a card plays by: the stored configuration gated by version
// (settingsGate), the defaults filled in, and the numbers checked again
// (whole minutes 1 to 99, whole-degree bands, the sky's three strengths
// whole percents in SKY_PERCENT). `breaks` is on only when it is true;
// `sky` is off only when it is false (docs/DECISIONS.md, "Shows without the
// sky"). Never throws on a value; the shape of `shows` is checked by setConfig.
function cardSettings(raw, table = SETTINGS) {
  const c = { ...CONFIG_DEFAULTS, ...settingsGate(raw, table).config };
  c.breaks = c.breaks === true;
  c.sky = c.sky !== false;
  c.play_minutes = wholeIn(c.play_minutes, CONFIG_DEFAULTS.play_minutes);
  c.break_minutes = wholeIn(c.break_minutes, CONFIG_DEFAULTS.break_minutes);
  for (const k of Object.keys(SKY_PERCENT)) c[k] = wholeIn(c[k], CONFIG_DEFAULTS[k], ...SKY_PERCENT[k]);
  if (c.bands !== undefined) { const b = bandsOf(c.bands); if (b) c.bands = b; else delete c.bands; }
  return c;
}
// ---------------------------------------------------------------- the sky on or off
// Is the sky on for card o (docs/DECISIONS.md, "Shows without the sky")?
// A preview's `sky` (the address token sky:0 or sky:1, sf_sky, setPreview(),
// YAML `preview:`) wins over the option, as `puddles` does: false, 0, "0"
// or "false" turn it off, true, 1, "1" or "true" on; anything else leaves
// the option. The option `sky` is off only when it is false. Never throws.
function skyOn(o) {
  try {
    const v = (o && typeof o._overrides === "function" && o._overrides()) || {};
    if (v.sky === false || v.sky === 0 || v.sky === "0" || v.sky === "false") return false;
    if (v.sky === true || v.sky === 1 || v.sky === "1" || v.sky === "true") return true;
    return !(o && o._config && o._config.sky === false);
  } catch (e) {
    return true;
  }
}

// A tiny stand-in for the browser globals that dist/skyfolk.js
// touches when it loads (window/document listeners, HTMLElement,
// customElements) and when a card element renders (shadow root, the shared
// sky layer, <html> style). Enough to import the real module in plain Node
// and drive its pure logic and the card's render path; no layout, no timers
// beyond what the tests start. The production file is not changed for this.
// Run it before importing the module (it installs the globals).
import path from "node:path";
import { pathToFileURL } from "node:url";
import { testBuilds } from "../../dev/build.mjs";

class FakeStyle {
  constructor() { this._p = new Map(); }
  setProperty(k, v) { this._p.set(k, String(v)); }
  removeProperty(k) { this._p.delete(k); }
  getPropertyValue(k) { return this._p.get(k) || ""; }
}
class FakeEl {
  constructor(tag = "div") {
    this.localName = tag;
    this.nodeType = 1;
    this.style = new FakeStyle();
    this.dataset = {};
    this.attrs = {};
    this.children = [];
    this.textContent = "";
    this.innerHTML = "";
    this.className = "";
    this.hidden = false;
    this.id = "";
    const cls = new Set();
    this.classList = { toggle: (c, on) => (on ? cls.add(c) : cls.delete(c)), contains: (c) => cls.has(c) };
  }
  setAttribute(k, v) { this.attrs[k] = String(v); }
  getAttribute(k) { return k in this.attrs ? this.attrs[k] : null; }
  hasAttribute(k) { return k in this.attrs; }
  addEventListener() {}
  removeEventListener() {}
  appendChild(c) { this.children.push(c); c.parentNode = this; if (c.id) byId.set(c.id, c); return c; }
  remove() { if (this.id && byId.get(this.id) === this) byId.delete(this.id); }
}
const byId = new Map();
class FakeShadow {
  constructor(host) { this.host = host; this.nodeType = 11; this._q = new Map(); this.innerHTML = ""; }
  querySelector(sel) { if (!this._q.has(sel)) this._q.set(sel, new FakeEl(sel)); return this._q.get(sel); }
}

export const events = [];
const target = () => ({ addEventListener: (type) => events.push(type), removeEventListener() {}, dispatchEvent() { return true; } });
const doc = Object.assign(target(), {
  nodeType: 9,
  hidden: false,
  documentElement: new FakeEl("html"),
  head: new FakeEl("head"),
  body: new FakeEl("body"),
  createElement: (t) => new FakeEl(t),
  getElementById: (id) => byId.get(id) || null,
});
const win = Object.assign(target(), { matchMedia: () => ({ matches: false }) });

globalThis.window = win;
globalThis.matchMedia = (q) => win.matchMedia(q);
globalThis.document = doc;
globalThis.location = { search: "", hash: "" };
globalThis.innerWidth = 1280;
globalThis.innerHeight = 800;
globalThis.HTMLElement = class {
  constructor() { this.shadowRoot = null; this.isConnected = false; }
  attachShadow() { this.shadowRoot = new FakeShadow(this); return this.shadowRoot; }
  dispatchEvent() { return true; }
  addEventListener() {}
};
const registry = new Map();
globalThis.customElements = { get: (n) => registry.get(n), define: (n, c) => registry.set(n, c) };

// The module under test: a fresh build of src/ (dev/build.mjs,
// written to tests/.build/; once per process, and not at all under
// SF_PREBUILT=1, when the run built it before any file started), or
// SF_MODULE (e.g. the fixtures build with the test-only seasons).
const builds = testBuilds();
export const FILE = process.env.SF_MODULE ? path.resolve(process.env.SF_MODULE) : builds.main;
export const BUILDS = builds;
const mod = await import(pathToFileURL(FILE).href);
// resolveDate (tests only): the one dated season due on day n whose turn it
// is (at: as for turnOf; the first id by default), or null.
// The home is in Romania (hass.config.country "RO"): a card without
// shows.cultures follows the Romanian calendar (homeFrom; a test of another
// home sets its own and puts this one back with setHome()).
mod.__test.homeFrom({ config: { country: "RO" } });
export const setHome = (country = "RO") => mod.__test.homeFrom({ config: { country } });
export const T = Object.freeze({ ...mod.__test, resolveDate: (n, seasons, at = null) => mod.__test.CALENDAR.turnOf(mod.__test.resolveAll(n, seasons), at) });
// Every calendar file of the build, loaded from next to the module (as the
// visual editor does), so that the suites know every holiday: the core
// itself carries only the everyday shows' facts (docs/DECISIONS.md, "Show
// files"). SF_NO_CALENDARS=1: none (the calendar loader's own tests).
if (process.env.SF_NO_CALENDARS !== "1") await T.CALENDARS.all();
if (process.env.SF_NO_CALENDARS !== "1" && !Object.keys(T.CULTURES).every((c) => T.CALENDARS.facts.has(c))) throw new Error(`env.mjs: calendar files not loaded: ${Object.keys(T.CULTURES).filter((c) => !T.CALENDARS.facts.has(c)).join(", ")}`);
// Every show file of the build, loaded from next to the module (as the card
// does when a show is due), so the suites can reach each season's code.
// SF_LAZY=1: none (the loader's own tests).
export const LOADED = process.env.SF_LAZY === "1" ? [] : await Promise.all(T.SEASONS.map((s) => T.loadShow(s.id)));
if (LOADED.some((ok) => !ok)) throw new Error(`env.mjs: show files not loaded: ${T.SEASONS.filter((s, i) => !LOADED[i]).map((s) => s.id).join(", ")}`);
export const fake = { doc, win, layer: () => byId.get(T.ids.LAYER_ID) || null, registry };

// Card config that switches every season of the module off except these, so
// a test of one season's dates does not depend on which other holidays exist.
export const only = (...ids) => ({ seasons: Object.fromEntries(T.SEASONS.map((s) => [s.id, ids.includes(s.id)])) });
// A card element configured with cfg and rendered with hass (not connected:
// no scheduler, no sky layer). Returns the element.
export function card(cfg = {}, hass) {
  const el = new T.SkyfolkCard();
  el.setConfig({ entity: "weather.test", ...cfg });
  if (hass) el.hass = hass;
  return el;
}
// Paint key's sky into the fake layer as a connected card with cfg would.
export function paint(cfg, key) {
  T.SkyfolkCard.prototype._paint.call({ _connected: true, _config: { entity: "weather.test", ...cfg } }, key);
  const L = fake.layer();
  return { bg: L.style.background, html: L.innerHTML, cls: L.className, key: L.dataset.key };
}
// hass with one weather entity (and optionally sun.sun).
export function hass(state, attributes = {}, sun) {
  const states = { "weather.test": { state, attributes: { temperature_unit: "°C", wind_speed_unit: "km/h", ...attributes } } };
  if (sun) states["sun.sun"] = sun;
  return { states, themes: { darkMode: false } };
}
// Seeded random source (mulberry32) for route planning.
export function seeded(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------------------------------------------------------------- card
// Pure: the weather entity the card follows. The configured id if there is
// one (even when it is missing from the states: the strip then says
// "Weather unavailable"); else the first weather.* entity in alphabetical
// order; null when there is none.
function weatherEntity(configured, states) {
  if (configured) return configured;
  let first = null;
  for (const id in states || {}) if (id.startsWith("weather.") && (first === null || id < first)) first = id;
  return first;
}

// Whether an element named in `names` sits in the same dashboard view as
// `card` (its hui-view, walked through shadow roots like perches(); the
// document body when the card is in no view). The dev build passes the
// release card's names: a dev card stays off such a view. The release build
// has no rivals.
function rivalOnView(card, names = NAMES.rivals) {
  if (!names.length) return false;
  const want = new Set(names), stack = [viewRoot(card)];
  for (let seen = 0; stack.length && seen < 20000; seen++) {
    const n = stack.pop();
    if (n !== card && want.has(n.localName)) return true;
    if (n.shadowRoot) stack.push(n.shadowRoot);
    for (let c = n.lastElementChild; c; c = c.previousElementSibling) stack.push(c);
  }
  return false;
}

class SkyfolkCard extends HTMLElement {
  // The card picker's starting config: no entity needed (see weatherEntity()).
  static getStubConfig() {
    return {};
  }

  setConfig(config) {
    config = config || {};
    if (config.entity != null && typeof config.entity !== "string") throw new Error(`${NAMES.log}: 'entity' must be a weather.* entity id`);
    this._config = { sun: "sun.sun", intensity: 1, feels_like: true, band_strength: 1, phase_strength: 1, seasonal: true, seasonal_run: 1, seasonal_pause: 3, ...config };
    this._key = null;
    this._band = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.innerHTML = `
        <style>
          :host{display:block}
          ha-card{display:flex;align-items:center;gap:10px;padding:8px 14px;height:100%;box-sizing:border-box;cursor:pointer;
            background:rgba(255,255,255,.55);backdrop-filter:blur(6px);color:var(--primary-text-color)}
          :host-context(html[data-theme=dark]) ha-card,.dark ha-card{background:rgba(30,30,30,.55)}
          ha-icon{--mdc-icon-size:26px;color:var(--state-icon-color,var(--primary-text-color))}
          .t{font-size:15px;font-weight:500}
          .s{font-size:13px;color:var(--secondary-text-color);margin-left:auto;white-space:nowrap}
          .f{opacity:.8}
          .p{font-size:10px;text-transform:uppercase;letter-spacing:.06em;padding:1px 5px;border-radius:4px;border:1px solid currentColor;opacity:.6}
          .p{white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;flex:0 1 auto}
          .p.u{text-transform:none}
          .p[hidden]{display:none}
        </style>
        <ha-card><ha-icon></ha-icon><span class="t"></span><span class="p" hidden>preview</span><span class="s"></span></ha-card>`;
      this.shadowRoot.querySelector("ha-card").addEventListener("click", () => {
        // No weather entity: nothing to open (an entity-less event would close dialogs).
        if (this._entity) this.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: this._entity } }));
      });
    }
    // Seasonal / preview options changed: stop or reschedule shows, re-render a forced sky.
    const c = this._config, seasonKey = JSON.stringify([c.seasonal, c.seasons, c.seasonal_run, c.seasonal_pause, c.seasonal_preview, c.preview]);
    if (seasonKey !== this._seasonKey) {
      this._seasonKey = seasonKey;
      if (c.seasonal === false && SHOW.run && SHOW.run.owner === this) SHOW.stop();
      if (this._hass) this._rerender();
      else if (this._connected) SHOW.rearm();
    }
  }

  // Developer override: setPreview() wins over the YAML `preview:` block, and
  // a preview from the page address (URLP, key by key) over both; null if none.
  _overrides() {
    const b = this._preview || (this._config && this._config.preview);
    const o = { ...(b && typeof b === "object" ? b : {}), ...(URLP ? URLP.overrides : {}) };
    return Object.keys(o).length ? o : null;
  }

  // The effective local date (preview `date` or today), for seasons.
  _date() {
    const v = (this._overrides() || {}).date;
    if (v instanceof Date && !Number.isNaN(v.getTime())) return v;
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(typeof v === "string" ? v.trim() : "");
    return m ? new Date(+m[1], m[2] - 1, +m[3], 12) : new Date();
  }

  // Everything the sky depends on, from the current states. Overrides are
  // merged into the states first, so forced values take the live-data path.
  _scene(hass) {
    const o = this._overrides() || {};
    const entity = (this._entity = weatherEntity(this._config.entity, hass.states));
    let w = entity ? hass.states[entity] : undefined;
    let sun = hass.states[this._config.sun];
    if (o.condition || o.temperature != null || o.humidity != null || o.wind_speed != null) {
      const at = { ...(w && w.attributes) };
      for (const k of ["temperature", "humidity", "wind_speed"]) if (o[k] != null && o[k] !== "") at[k] = Number(o[k]);
      w = { ...w, state: o.condition || (w ? w.state : "unavailable"), attributes: at };
    }
    if (o.elevation != null || o.rising != null) {
      const at = { ...(sun && sun.attributes) };
      if (o.elevation != null) at.elevation = Number(o.elevation);
      if (o.rising != null) at.rising = !!o.rising;
      sun = { state: at.elevation < 0 ? "below_horizon" : "above_horizon", attributes: at };
    }
    const condition = w ? w.state : "unavailable";
    const a = (w && w.attributes) || {};
    const temp = Number(a.temperature);
    const unitF = (a.temperature_unit || "°C").indexOf("F") >= 0;
    const tempC = Number.isFinite(temp) ? (unitF ? ((temp - 32) * 5) / 9 : temp) : NaN;
    const feelsC = this._config.feels_like !== false
      ? SF.feelsLike(tempC, Number(a.humidity), SF.windMs(a.wind_speed, a.wind_speed_unit))
      : tempC;
    const driveC = Number.isFinite(feelsC) ? feelsC : tempC;
    const band = SF.BAND[o.band] ? o.band : Number.isFinite(driveC) ? SF.bandStable(driveC, this._config.bands, this._band) : "cool";
    const phase = SF.PHASE[o.phase] ? o.phase : sun ? SF.phase(sun) : condition === "clear-night" ? "night" : "afternoon";
    const dark = !!(hass.themes && hass.themes.darkMode);
    return { w, entity, condition, temp, unitF, tempC, feelsC, band, phase, dark, preview: !!(this._overrides() || URLP) };
  }

  set hass(hass) {
    this._hass = hass;
    if (this._off === true) return this._notice();
    const sc = (this._sc = this._scene(hass));
    this._band = sc.band;
    const key = `${sc.condition}|${sc.phase}|${sc.dark}|${sc.band}`;
    const existing = document.getElementById(LAYER_ID);
    // Repaint when the sky changed OR when the layer is missing / painted for
    // another sky (self-heal: e.g. a previous instance tore it down).
    if (this._key !== key || !existing || existing.dataset.key !== key) {
      this._key = key;
      this._paint(key);
    }
    // strip
    const icon = this.shadowRoot.querySelector("ha-icon");
    const t = this.shadowRoot.querySelector(".t");
    const s = this.shadowRoot.querySelector(".s");
    icon.setAttribute("icon", ICONS[sc.condition] || "mdi:weather-cloudy-alert");
    t.textContent = LABELS[sc.condition] || (sc.w ? sc.condition : sc.entity ? "Weather unavailable" : "No weather entity");
    if (Number.isFinite(sc.temp)) {
      const unit = (sc.w.attributes.temperature_unit || "°C");
      let text = `${Math.round(sc.temp * 10) / 10} ${unit}`;
      if (this._config.feels_like !== false && Number.isFinite(sc.feelsC)) {
        const feelsShown = sc.unitF ? (sc.feelsC * 9) / 5 + 32 : sc.feelsC;
        if (Math.abs(feelsShown - sc.temp) >= 2) text += ` · feels ${Math.round(feelsShown)}°`;
      }
      s.textContent = text;
    } else s.textContent = "";
    this.shadowRoot.querySelector("ha-card").classList.toggle("dark", sc.dark);
    const tag = this.shadowRoot.querySelector(".p");
    tag.hidden = !sc.preview;
    // A preview from the address names what it forces (full text on hover).
    const tagText = URLP ? `PREVIEW ${URLP.label}` : "preview";
    if (tag.textContent !== tagText) { tag.textContent = tagText; tag.title = URLP ? tagText : ""; }
    tag.classList.toggle("u", !!URLP);
    DECOR.sync(); // snow caps follow the weather (cheap when nothing changes)
  }

  // Developer / testing: force any of condition, temperature, humidity,
  // wind_speed, band, phase, elevation, rising, date (see the header). Unset
  // keys follow the live entities; null or {} clears. Re-renders at once.
  setPreview(overrides) {
    this._preview = overrides && typeof overrides === "object" && Object.keys(overrides).length ? { ...overrides } : null;
    this._rerender();
  }

  clearPreview() {
    this.setPreview(null);
  }

  _rerender() {
    if (!this._config) return;
    this.hass = this._hass || { states: {} };
    if (this._connected) SHOW.rearm(); // the date may have changed
  }

  connectedCallback() {
    urlPreviewChanged(); // HA may have navigated to an address with a new sf_preview
    this._connected = true;
    if (NAMES.rivals.length) {
      // The dev build draws nothing on a view that also has the release card.
      // Checked now, again once the view has settled (HA attaches the cards
      // one by one), then every second while connected (the view may change).
      // A card that was drawing and is attached again (a view re-render, edit
      // mode, a card moved) carries on at once, as the release card does:
      // waiting would leave it out of the live set for 300 ms, and the old
      // attachment's teardown timer would take the sky down and rebuild it.
      this._off = rivalOnView(this) ? true : this._off === false ? false : "wait";
      clearTimeout(this._checkT);
      clearInterval(this._watch);
      SkyfolkCard._watched.add(this);
      this._checkT = setTimeout(() => this._check(), 300);
      this._watch = setInterval(() => this._check(), 1000);
      if (this._off === true && this._hass) this._notice();
      if (this._off) return;
    }
    this._start();
  }

  // The card draws: it joins the live set (sky layer, shows, decorations).
  _start() {
    SkyfolkCard._live.add(this);
    if (this._key) this._paint(this._key);
    SHOW.arm();
    DECOR.sync();
    if (!selfTestAuto && /[?&#]sf_selftest=/.test(location.search + location.hash)) { selfTestAuto = true; this.runSelfTest(); }
  }

  // Dev build: look for the release card in this view; stop drawing when one
  // is there (the notice replaces the strip), start again when it has gone.
  // Not while the tab is hidden (nothing is drawn then); the tab coming back
  // checks at once (the listener after the class).
  _check() {
    if (!this._connected || document.hidden) return;
    if (rivalOnView(this)) {
      if (this._off === true) return;
      const drawing = this._off === false;
      this._off = true;
      if (drawing) {
        SkyfolkCard._live.delete(this);
        if (SHOW.run && SHOW.run.owner === this) SHOW.stop();
        if (SkyfolkCard._live.size === 0) SkyfolkCard._remove();
        else { SHOW.arm(); DECOR.sync(); }
      }
      if (this._hass) this._notice();
    } else if (this._off !== false) {
      this._off = false;
      this._key = null;
      this._start();
      if (this._hass) this.hass = this._hass; // the strip back, and the sky painted
    }
  }

  // The strip of a dev card that is off (see _check).
  _notice() {
    const r = this.shadowRoot;
    if (!r) return;
    r.querySelector("ha-icon").setAttribute("icon", "mdi:weather-cloudy-alert");
    r.querySelector(".t").textContent = NAMES.off;
    r.querySelector(".s").textContent = "";
    r.querySelector(".p").hidden = true;
  }

  disconnectedCallback() {
    this._connected = false;
    clearTimeout(this._checkT);
    clearInterval(this._watch);
    SkyfolkCard._watched.delete(this);
    SkyfolkCard._live.delete(this);
    // A card pass was measured in this card's view: end it.
    if (SHOW.run && SHOW.run.owner === this) SHOW.run.halt();
    // Give a re-attach (e.g. view re-render) a moment before tearing down, and
    // only tear down when no other instance is on screen: HA re-creates card
    // elements on load, and the old instance's timer used to delete the layer
    // the new instance had just painted (background shown on ~50 % of loads).
    setTimeout(() => {
      if (SkyfolkCard._live.size === 0) return SkyfolkCard._remove();
      // Another instance (e.g. on the next view) carries on: the show and the
      // decorations move to it, with a fresh window.
      if (SHOW.run && !SHOW.run.owner.isConnected) { SHOW.stop(); SHOW.arm(); }
      DECOR.sync();
    }, 300);
  }

  _paint(key) {
    if (!this._connected || this._off) return;
    const [condition, phase, darkStr, band] = key.split("|");
    const dark = darkStr === "true";
    const layer = SkyfolkCard._layer();
    const family = SF.FAMILY[condition] || "cloudy";
    const cfg = this._config;
    const sky = SF.sky(family, band, phase, {
      bandStrength: Math.min(1.6, Math.max(0.5, Number(cfg.band_strength) || 1)),
      phaseStrength: Math.min(1.5, Math.max(0.3, Number(cfg.phase_strength) || 1)),
    });
    const intensity = Math.min(1.5, Math.max(0.3, Number(cfg.intensity) || 1));
    layer.dataset.key = key;
    layer.style.background = sky.css;
    layer.className = `${sky.night ? "night" : "day"} ${phase}${band === "freezing" ? " frozen" : ""}`;
    // A soft tint keeps white cards readable on light skies and lifts dark mode slightly.
    const tint = dark ? "rgba(0,0,0,.35)" : "rgba(255,255,255,.08)";
    layer.innerHTML = layersFor(condition, family, sky, band, intensity) + `<div class="l tint" style="--sf-tint:${tint}"></div>`;
    // Night skies are dark: lift the section headings and the top bar to light text.
    // (Card contents keep their own colours; cards are opaque.)
    SkyfolkCard._textVars(sky.night);
  }

  static _textVars(light) {
    const s = document.documentElement.style;
    const vars = {
      "--ha-heading-card-title-color": "#f2f5f8",
      "--ha-heading-card-subtitle-color": "#d5dbe2",
      "--app-header-text-color": "#f2f5f8",
      // the top bar is solid white by default; make it a translucent dark band at night
      "--app-header-background-color": "rgba(10,16,26,.35)",
    };
    for (const [k, v] of Object.entries(vars)) light ? s.setProperty(k, v) : s.removeProperty(k);
  }

  static _layer() {
    let el = document.getElementById(LAYER_ID);
    if (!el) {
      const style = document.createElement("style");
      style.id = LAYER_ID + "-style";
      style.textContent = CSS;
      document.head.appendChild(style);
      el = document.createElement("div");
      el.id = LAYER_ID;
      document.body.appendChild(el);
    }
    // HA paints its own opaque view background (hui-view-background, z-index -1,
    // `var(--lovelace-background, var(--primary-background-color))`). Whether our
    // body-level layer ends up above or below it depends on stacking order, so
    // make the view background transparent while the card is live. Custom
    // properties inherit through shadow roots, so setting it on <html> is enough.
    document.documentElement.style.setProperty("--lovelace-background", "transparent");
    // HA 2026.11 added a second opaque backdrop behind every panel
    // (partial-panel-resolver::before, `var(--ha-panel-background, …)`).
    document.documentElement.style.setProperty("--ha-panel-background", "transparent");
    return el;
  }

  // Start a seasonal show's active window now (id from SEASONS, optionally
  // with a part and day index: "christmas:lead:1"; default: the
  // seasonal_preview one or the one active on the effective date). Resolves
  // true once the window has played (or was stopped), false if none played.
  playSeasonal(id) {
    if (this._off) return Promise.resolve(false);
    return SHOW.play(id, this);
  }

  // Run the live self-test on this page (see tests/README.md). Resolves with
  // the JSON report; options: { force: true } also plays the show with reduced
  // motion, { panel: false } shows no results panel.
  runSelfTest(options) {
    return selfTest(this, options);
  }

  static _remove() {
    SHOW.stop();
    DECOR.stop();
    const el = document.getElementById(LAYER_ID);
    if (el) el.remove();
    const st = document.getElementById(LAYER_ID + "-style");
    if (st) st.remove();
    // The other build's sky is on the page (a dev card and a release card on
    // two views of one dashboard): the variables on <html> are its own now.
    if (OTHER_LAYERS.some((id) => document.getElementById(id))) return;
    document.documentElement.style.removeProperty("--lovelace-background");
    document.documentElement.style.removeProperty("--ha-panel-background");
    SkyfolkCard._textVars(false);
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: "full", rows: 1, min_rows: 1, max_rows: 2 };
  }
}

// Connected instances; the shared layer is removed only when this is empty.
SkyfolkCard._live = new Set();
// Dev build: the attached cards that look for a release card on their view
// (_check), drawing or not. The tab coming back checks them at once.
SkyfolkCard._watched = new Set();
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) for (const c of SkyfolkCard._watched) c._check();
});
SkyfolkCard.version = VERSION;
// Exposed for dev/preview.html; SEASONS for adding or testing seasons (dev/DEVELOPER.md).
SkyfolkCard.SF = SF;
SkyfolkCard.SEASONS = SEASONS;

// The address changed (SPA navigation, edited hash): apply a new or cleared
// URL preview to every card; an address without the parameter changes nothing.
function urlPreviewChanged() {
  if (!urlPreviewRead()) return;
  SHOW.stop();
  for (const c of SkyfolkCard._live) c._rerender();
  SHOW.rearm();
}
for (const ev of ["popstate", "hashchange", "location-changed"]) window.addEventListener(ev, urlPreviewChanged);

// The card's name, and the old name as an alias (a subclass, because a
// class can be registered only once), so dashboards written for the old
// name keep working. The dev build has no alias (NAMES).
class SkyfolkLegacyAlias extends SkyfolkCard {}
if (!customElements.get(NAMES.tag)) customElements.define(NAMES.tag, SkyfolkCard);
if (NAMES.alias && !customElements.get(NAMES.alias)) customElements.define(NAMES.alias, SkyfolkLegacyAlias);

// The card picker (only the new name is listed).
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c && c.type === NAMES.tag)) {
  window.customCards.push({
    type: NAMES.tag,
    name: NAMES.title,
    description: NAMES.description,
    preview: false,
  });
}
console.info(`${NAMES.banner} ${VERSION}${NAMES.stamp}`);

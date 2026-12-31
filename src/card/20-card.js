// ---------------------------------------------------------------- card
// The configured entity (even if missing), else the first weather.* by id.
function weatherEntity(configured, states) {
  if (configured) return configured;
  let first = null;
  for (const id in states || {}) if (id.startsWith("weather.") && (first === null || id < first)) first = id;
  return first;
}
// A new card's config, for the card picker (getStubConfig) and the editor's
// Reset all: a weather entity, written down so that the card keeps it when
// others are added (stubWeather; none: no entity, the card works without
// one). Nothing about the shows: a card without shows.cultures follows its
// home's calendar, or none where Skyfolk has none (defaultCultures).
function stubConfig(hass) {
  const entity = stubWeather(hass && hass.states);
  return entity ? { entity } : {};
}
// The weather entity a new card starts with: the first weather.* by id that
// is available (not "unavailable" or "unknown") and gives a temperature (a
// number, finiteOf); else the first weather.* by id; else null.
function stubWeather(states) {
  const ids = Object.keys(states || {}).filter((id) => id.startsWith("weather.")).sort((a, b) => (a < b ? -1 : a > b ? 1 : 0));
  const good = ids.find((id) => {
    const s = states[id];
    return s && s.state !== "unavailable" && s.state !== "unknown" && Number.isFinite(finiteOf(s.attributes && s.attributes.temperature));
  });
  return good || ids[0] || null;
}

// The sun the card follows. With Home Assistant's config there but no
// usable location (SF.homePlace: latitude or longitude missing or not a
// number, or both exactly 0), the clock sun (SF.clockSunAt: a fixed day of
// 07:00 to 19:00), even when a sun entity is there: that entity would
// place the sun at 0° N 0° E, not at the home. With a location: its sun
// entity (`id`, default sun.sun) while that is there and available, else
// the sun computed in the browser for time `at` (SF.sunAt: elevation,
// rising, next_midnight; no request). With no config at all (not Home
// Assistant's hass): the entity as it is (unavailable or absent: the
// afternoon). → { sun, computed, clock }.
const finiteOf = (v) => (v == null || v === "" ? NaN : Number(v));
function sunOf(hass, id, at = Date.now()) {
  const s = hass && hass.states && id ? hass.states[id] : undefined;
  const c = hass && hass.config && typeof hass.config === "object" ? hass.config : null, place = SF.homePlace(c);
  if (s && s.state !== "unavailable" && s.state !== "unknown" && (!c || place)) return { sun: s, computed: false, clock: false };
  if (!c || !Number.isFinite(at)) return { sun: s, computed: false, clock: false };
  const a = place ? SF.sunAt(place.lat, place.lon, at) : SF.clockSunAt(at);
  return { sun: { entity_id: id, state: a.elevation < 0 ? "below_horizon" : "above_horizon", attributes: a }, computed: true, clock: !place };
}

// The phases a solar day can end in (SF.lastPhase).
const LAST_PHASES = ["night", "dusk", "afternoon"];

// Is this card the live preview of a suggestion in the card picker?
const inSuggestion = (card) => ancestors(card).some((n) => n.localName === "hui-suggestion-card");

// Dev build: is a release card (`names`) in this card's view?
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

// The variables the sky sets on <html>, each with the values a sky (this
// build's or the other's) gives it (_layer, _textVars, SF.shown).
const SKY_OWN = {
  "--lovelace-background": ["transparent"],
  "--ha-panel-background": ["transparent"],
  "--app-header-text-color": ["#f2f5f8"],
  "--app-header-background-color": ["rgba(10,16,26,.35)"],
  "--ha-heading-card-title-color": ["#f2f5f8", "#ffffff", "#000000"],
  "--ha-heading-card-subtitle-color": ["#e3e8ee", "#ffffff", "#000000"],
};

class SkyfolkCard extends HTMLElement {
  // The card picker's starting config (stubConfig).
  static getStubConfig(hass) {
    return stubConfig(hass);
  }

  // The visual editor's shell (card/30-editor.js).
  static getConfigElement() {
    return document.createElement(NAMES.editorTag);
  }

  setConfig(config) {
    config = config || {};
    if (config.entity != null && typeof config.entity !== "string") throw new Error(`${NAMES.log}: 'entity' must be a weather.* entity id`);
    // The settings as the card plays them (core/75-settings.js): a value
    // stored under another version of its setting has no effect, the
    // defaults are filled in and the numbers checked again.
    const played = cardSettings(config);
    const bad = showsProblem(played);
    if (bad) throw new Error(`${NAMES.log}: ${bad}`);
    this._config = played;
    this._raw = config; // as stored: the today card's editor finds this card's entry by it
    this._key = null;
    this._band = null;
    if (!this.shadowRoot) {
      this.attachShadow({ mode: "open" });
      this.shadowRoot.innerHTML = `
        <style>
          :host{display:block}
          ha-card{display:flex;align-items:center;gap:10px;padding:8px 14px;height:100%;box-sizing:border-box;cursor:pointer;
            background:rgba(255,255,255,.55);backdrop-filter:blur(6px);color:var(--primary-text-color)}
          :host-context(html[data-theme=dark]) ha-card,ha-card.dark{background:rgba(30,30,30,.55)}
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
    const c = this._config, seasonKey = JSON.stringify([c.seasonal, c.shows, c.seasons, c.breaks, c.play_minutes, c.break_minutes, c.seasonal_preview, c.preview, c.puddles, c.sky]);
    if (seasonKey !== this._seasonKey) {
      this._seasonKey = seasonKey;
      if (c.seasonal === false && SHOW.run && SHOW.run.owner === this) SHOW.stop();
      if (this._hass) this._rerender();
      else if (this._connected) SHOW.rearm();
    }
    if (this._connected && !this._off) CALENDARS.card(this); // another calendar followed: its file
  }

  // Preview overrides: URLP > setPreview() > YAML `preview:`; null if none.
  _overrides() {
    const b = this._preview || (this._config && this._config.preview);
    const o = { ...(b && typeof b === "object" ? b : {}), ...(URLP ? URLP.overrides : {}) };
    return Object.keys(o).length ? o : null;
  }

  // The effective local date for seasons: the preview `date`, else the date
  // of the solar day running now (or at time `at`, ms): it changes at solar
  // midnight, from the sun entity's next_midnight (solarDate). While the
  // entity has no usable value (unavailable while Home Assistant restarts),
  // the last usable one this card saw is used (in memory only; solarDate
  // rolls it forward up to two days), so the date does not jump back to the
  // clock's for a moment; the clock's date only when there never was one.
  _date(at) {
    const v = (this._overrides() || {}).date;
    if (v instanceof Date && !Number.isNaN(v.getTime())) return v;
    const m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(typeof v === "string" ? v.trim() : "");
    if (m) return new Date(+m[1], m[2] - 1, +m[3], 12);
    const now = at == null ? Date.now() : at, id = this._config && this._config.sun, sun = sunOf(this._hass, id, now).sun;
    const next = sun && sun.attributes && sun.attributes.next_midnight, d = solarDate(next, now);
    if (d) { this._mid = { id, next }; return d; }
    return (this._mid && this._mid.id === id && solarDate(this._mid.next, now)) || new Date(now);
  }

  // Everything the sky depends on; overrides go into the states first.
  _scene(hass) {
    const o = this._overrides() || {};
    const entity = (this._entity = weatherEntity(this._config.entity, hass.states));
    let w = entity ? hass.states[entity] : undefined;
    const found = sunOf(hass, this._config.sun);
    let sun = found.sun;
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
    let condition = w ? w.state : "unavailable";
    const a = (w && w.attributes) || {};
    // a value that is not there (null, "") is none, never 0: the "cool" band
    // and no degrees, 50% humidity, a calm wind (SF.feelsLike)
    const temp = finiteOf(a.temperature);
    const unitF = (a.temperature_unit || "°C").indexOf("F") >= 0;
    const tempC = Number.isFinite(temp) ? (unitF ? ((temp - 32) * 5) / 9 : temp) : NaN;
    const windMs = SF.windMs(finiteOf(a.wind_speed), a.wind_speed_unit);
    const feelsC = this._config.feels_like !== false ? SF.feelsLike(tempC, finiteOf(a.humidity), windMs) : tempC;
    const driveC = Number.isFinite(feelsC) ? feelsC : tempC;
    const band = SF.BAND[o.band] ? o.band : Number.isFinite(driveC) ? SF.bandStable(driveC, this._config.bands, this._band) : "cool";
    const phase = SF.PHASE[o.phase] ? o.phase : sun ? SF.phase(sun) : condition === "clear-night" ? "night" : "afternoon";
    // Where the phase came from: the sun (its entity, or a forced phase), or a guess from the weather.
    const phaseBy = SF.PHASE[o.phase] || sun ? "sun" : "weather";
    // A forced phase takes the sun's `rising` only when that is forced too.
    const rising = SF.rising(phase, SF.PHASE[o.phase] && o.rising == null ? null : sun);
    // The hour after solar noon (afterNoon): forced (preview noon), else
    // unknown with a forced phase or elevation, else from the sun entity.
    const sa = sun && sun.attributes;
    const noon = o.noon != null ? !!o.noon : SF.PHASE[o.phase] || o.elevation != null || !sa ? null : afterNoon(sa.next_noon, sa.next_midnight);
    // The phase this date ends in: forced (preview last_phase), else from the
    // home's location and the effective date (SF.lastPhase).
    const lastPhase = LAST_PHASES.includes(o.last_phase) ? o.last_phase : SF.lastPhase(SF.homePlace(hass.config), this._date());
    // No weather entity at all (none set, none found): a clear sky plays, and
    // the strip says what is missing (docs/DECISIONS.md, "The sky"). A set
    // entity that is missing or unavailable keeps the neutral sky.
    const noWeather = !entity && !w;
    if (noWeather) condition = phase === "night" ? "clear-night" : "sunny";
    const dark = !!(hass.themes && hass.themes.darkMode);
    return { w, entity, condition, temp, unitF, tempC, feelsC, windMs, band, phase, phaseBy, rising, noon, lastPhase, sunComputed: found.computed, sunClock: !!found.clock, noWeather, dark, preview: !!(this._overrides() || URLP) };
  }

  set hass(hass) {
    this._hass = hass;
    homeFrom(hass); // the home's calendar: what a card without shows.cultures follows
    if (this._off === true) return this._notice();
    if (this._connected && !this._off) CALENDARS.card(this); // the calendar files it follows, once each (cheap when they are in)
    const sc = (this._sc = this._scene(hass));
    this._band = sc.band;
    const key = `${sc.condition}|${sc.phase}|${sc.dark}|${sc.band}`;
    // Only a flip of this card's own sky (on to off) looks at the layer: a
    // card with the sky off that checked on every update could take the
    // layer down while a card with the sky on is re-attached (the 300 ms of
    // disconnectedCallback). setConfig and a preview reach here as a flip.
    const on = skyOn(this), flipped = this._skyWas === true && !on;
    this._skyWas = on;
    if (on) {
      const existing = document.getElementById(LAYER_ID);
      // Repaint also when the layer is missing or stale (self-heal).
      if (this._key !== key || !existing || existing.dataset.key !== key) {
        this._key = key;
        this._paint(key);
      }
    } else {
      // The sky off (docs/DECISIONS.md, "Shows without the sky"): nothing
      // painted; the layer goes when no other live card wants it.
      this._key = key;
      if (flipped && this._connected) SkyfolkCard._skyCheck();
    }
    // strip
    const icon = this.shadowRoot.querySelector("ha-icon");
    const t = this.shadowRoot.querySelector(".t");
    const s = this.shadowRoot.querySelector(".s");
    icon.setAttribute("icon", (!sc.noWeather && ICONS[sc.condition]) || "mdi:weather-cloudy-alert");
    t.textContent = sc.noWeather ? "No weather entity" : LABELS[sc.condition] || (sc.w ? sc.condition : "Weather unavailable");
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
    const tagText = URLP ? `PREVIEW ${URLP.label}` : "preview";
    if (tag.textContent !== tagText) { tag.textContent = tagText; tag.title = URLP ? tagText : ""; }
    tag.classList.toggle("u", !!URLP);
    PUDDLES.note(this); // the rain the puddles remember (the owner card's real weather)
    DECOR.sync(); // snow caps and puddles follow the weather (cheap when nothing changes)
    VIEW_COVER.touch(); // the view background watched still on the page (core/78-view-background.js)
    if (this._connected) SHOW.nudge(this); // an idle card looks again soon when the date, weather or phase changed
    this._sunWatch();
    editorPanel(this); // in the edit dialog's preview: the editor's panel under the strip (card/30-editor.js)
  }

  // A sun computed in the browser (sunOf) moves without any state update:
  // while the card follows one, it looks again every minute and renders when
  // the phase or `rising` (and with it the solar date) has moved on. Timing
  // only: the time of day still comes from the sun's elevation and rising.
  _sunWatch() {
    const want = !!(this._connected && this._sc && this._sc.sunComputed);
    if (want === !!this._sunT) return;
    clearInterval(this._sunT);
    this._sunT = want ? setInterval(() => {
      if (!this._hass || this._off || document.hidden) return;
      const sc = this._scene(this._hass);
      if (sc.phase !== this._sc.phase || sc.rising !== this._sc.rising || !sc.sunComputed) this.hass = this._hass;
    }, 60000) : null;
  }

  // Developer: force inputs (the header's `preview:` keys); null or {} clears.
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
    // Home Assistant's "By entity" picker shows the card it suggests live:
    // there only the strip is drawn, no sky and no shows behind the dialog.
    if (this._off === "picker") this._off = undefined;
    if (inSuggestion(this)) {
      this._connected = true;
      this._off = "picker";
      return;
    }
    urlPreviewChanged(); // HA may have navigated to an address with a new sf_preview
    this._connected = true;
    if (NAMES.rivals.length) {
      // Dev build: nothing on a view with the release card. Checked now, after
      // 300 ms (HA attaches cards one by one), then every second. A re-attached
      // drawing card carries on at once, or the old teardown timer would
      // take the sky down.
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
    CALENDARS.card(this); // its calendar files, before the first look (core/85-loader.js)
    if (this._key) this._paint(this._key);
    SHOW.arm();
    PUDDLES.note(this);
    DECOR.sync();
    this._sunWatch();
    VIEW_COVER.soon(); // does the view's own background cover the sky?
    if (!selfTestAuto && /[?&#]sf_selftest=/.test(location.search + location.hash)) { selfTestAuto = true; this.runSelfTest(); }
  }

  // Dev build: stop drawing while a release card is in the view, start again
  // when it has gone (not while the tab is hidden).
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
        else { SkyfolkCard._skyCheck(); SHOW.arm(); DECOR.sync(); }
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
    this._sunWatch();
    clearTimeout(this._checkT);
    clearInterval(this._watch);
    SkyfolkCard._watched.delete(this);
    SkyfolkCard._live.delete(this);
    // A card pass was measured in this card's view: end it.
    if (SHOW.run && SHOW.run.owner === this) SHOW.run.halt();
    // Tear down only after 300 ms and when no other instance is live: HA
    // re-creates cards on load, and the old timer deleted the new layer.
    setTimeout(() => {
      if (SkyfolkCard._live.size === 0) return SkyfolkCard._remove();
      // Another instance carries on with a fresh window.
      if (SHOW.run && !SHOW.run.owner.isConnected) { SHOW.stop(); SHOW.arm(); }
      SkyfolkCard._skyCheck(); // the others may all have the sky off
      DECOR.sync();
    }, 300);
  }

  _paint(key) {
    if (!this._connected || this._off || !skyOn(this)) return;
    const [condition, phase, darkStr, band] = key.split("|");
    const dark = darkStr === "true";
    const layer = SkyfolkCard._layer();
    const family = SF.FAMILY[condition] || "cloudy";
    const cfg = this._config;
    // the sky's strengths: whole percents, already limited (cardSettings)
    const factor = (k) => wholeIn(cfg[k], CONFIG_DEFAULTS[k], ...SKY_PERCENT[k]) / 100;
    const sky = SF.shown(SF.sky(family, band, phase, { bandStrength: factor("band_strength"), phaseStrength: factor("phase_strength") }), dark);
    // tonight's moon: the phase from the date, its tilt from the home's place
    if (sky.night) sky.moon = SF.moonAt(this._date ? this._date().getTime() : Date.now(), SF.homePlace(this._hass && this._hass.config));
    layer.dataset.key = key;
    layer.className = `${sky.night ? "night" : "day"} ${phase}${band === "freezing" ? " frozen" : ""}`;
    SkyfolkCard._sky = { sky, condition, intensity: factor("intensity") };
    // Night and storm skies, and the dark theme's: light top bar text at
    // night; headings white or black, as the sky was held to (SF.shown).
    // While the sky is paused (VIEW_COVER), the theme's own.
    SkyfolkCard._text = [sky.night, sky.head];
    SkyfolkCard._cover();
  }

  // The sky of _sky drawn into the layer on the screen's size now. The same
  // sky on the same screen is left as it is, still moving, and what was
  // painted last is used again when the layer comes back with the same sky (a
  // view without the card, and back). Nothing is painted while the sky is
  // paused or the tab hidden: _cover and the tab coming back do it. A browser that
  // cannot paint (no canvas) keeps the plain gradient, with the night's stars.
  static _draw(layer) {
    if (!layer || !SkyfolkCard._sky || VIEW_COVER.on || document.hidden) return;
    const { sky, condition, intensity } = SkyfolkCard._sky, vw = innerWidth, vh = innerHeight, behind = nightHtml(sky);
    const same = JSON.stringify([condition, intensity, vw, vh, sky.css, sky.phase, sky.band, behind]);
    const was = SkyfolkCard._drawn;
    if (was && was.layer === layer && was.same === same) return;
    const els = was && was.same === same ? was.els : safely(() => SKY_PAINTER.paint({ sky, condition, intensity, vw, vh })) || [];
    SkyfolkCard._drawn = { layer, same, vw, vh, els };
    layer.style.background = sky.css;
    layer.innerHTML = behind;
    for (const el of els) layer.appendChild(el);
  }

  // The screen changed size (a phone turned, a window resized): the sky
  // painted again for it once the resizing has stopped for RESIZE_MS; until
  // then the picture stretches. A browser's bar sliding in or out (a few
  // px of height) repaints nothing. Listened to only while the layer is up
  // (_layer, _unsky).
  static _resized() {
    clearTimeout(SkyfolkCard._resizeT);
    SkyfolkCard._resizeT = setTimeout(() => {
      const layer = document.getElementById(LAYER_ID), was = SkyfolkCard._drawn;
      if (!SkyfolkCard._sky || !layer || !was) return;
      if (was.vw === innerWidth && Math.abs(was.vh - innerHeight) < 0.15 * was.vh) return;
      SkyfolkCard._draw(layer);
    }, SkyfolkCard.RESIZE_MS);
  }

  // The sky paused or going on (VIEW_COVER, core/78-view-background.js): the
  // layer not drawn while the view's own background covers it, and the
  // text colours the sky chose (_text) only while it is drawn. Nothing
  // when no layer is up (every card has the sky off).
  static _cover() {
    const el = document.getElementById(LAYER_ID);
    if (!el) return;
    el.hidden = VIEW_COVER.on;
    SkyfolkCard._draw(el);
    const [light, head] = (!VIEW_COVER.on && SkyfolkCard._text) || [false, null];
    SkyfolkCard._textVars(light, head);
  }

  // The text colours over the sky; one the sky leaves unset is the theme's
  // own again (SkyfolkCard._prior), or none.
  static _textVars(light, head, prior = SkyfolkCard._prior || {}) {
    const s = document.documentElement.style;
    // all cleared first, then set in one fixed order, so the same state is the same style
    const vars = {
      "--app-header-text-color": light && "#f2f5f8",
      // the top bar is solid white by default; make it a translucent dark band at night
      "--app-header-background-color": light && "rgba(10,16,26,.35)",
      "--ha-heading-card-title-color": head && head.title,
      "--ha-heading-card-subtitle-color": head && head.subtitle,
    };
    for (const k of Object.keys(vars)) s.removeProperty(k);
    for (const [k, v] of Object.entries(vars)) if (v || prior[k]) s.setProperty(k, v || prior[k]);
  }

  // The theme's own values of the variables the sky sets on <html> (Home
  // Assistant applies a theme as inline variables there), read once when
  // the layer is made, so that taking the sky away gives them back. A value
  // that is already a sky's own (this build's or the other's) is not one.
  static _record() {
    if (SkyfolkCard._prior) return;
    const s = document.documentElement.style, prior = {};
    for (const [k, own] of Object.entries(SKY_OWN)) {
      const v = s.getPropertyValue(k).trim();
      if (v && !own.includes(v.toLowerCase())) prior[k] = v;
    }
    SkyfolkCard._prior = prior;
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
      SkyfolkCard._record();
      window.addEventListener("resize", SkyfolkCard._resized);
    }
    el.hidden = VIEW_COVER.on;
    // HA's opaque view background (hui-view-background) would hide the layer
    // depending on stacking order: make it transparent (inherits from <html>).
    document.documentElement.style.setProperty("--lovelace-background", "transparent");
    // HA 2026.11: a second backdrop (partial-panel-resolver::before).
    document.documentElement.style.setProperty("--ha-panel-background", "transparent");
    return el;
  }

  // Play a show's window now (see the header) → true once played, false if none.
  playSeasonal(id) {
    if (this._off) return Promise.resolve(false);
    return SHOW.play(id, this);
  }

  // The editor's preview frame only (framedPage; editor/45-frame.js): play
  // this pick's window with motion forced for it, as editorPreview does on
  // the dashboard (the weather's caps and puddles still follow the device,
  // SHOW.deviceReduced) → true once played, false if it could not play now.
  framePlay(id) {
    if (!framedPage() || this._off) return Promise.resolve(false);
    SHOW.force = true;
    const done = (v) => { SHOW.force = false; return v; };
    return SHOW.play(String(id), this).then(done, () => done(false));
  }

  // The live self-test (tests/README.md) → the JSON report.
  runSelfTest(options) {
    return selfTest(this, options);
  }

  static _remove() {
    SHOW.stop();
    DECOR.stop();
    VIEW_COVER.stop();
    SkyfolkCard._unsky();
  }

  // The sky layer, its style and the variables it set on <html> taken away:
  // each variable back to the theme's own value (_record), or none. Only
  // where this build's layer is on the page: a page whose cards all have the
  // sky off never had them, and the theme's own values stay.
  static _unsky() {
    const el = document.getElementById(LAYER_ID), st = document.getElementById(LAYER_ID + "-style");
    if (!el && !st) return;
    if (el) el.remove();
    if (st) st.remove();
    window.removeEventListener("resize", SkyfolkCard._resized);
    clearTimeout(SkyfolkCard._resizeT);
    const prior = SkyfolkCard._prior || {};
    SkyfolkCard._prior = null;
    SkyfolkCard._text = null;
    SkyfolkCard._sky = null;
    // The other build's sky is on the page: the <html> variables are its own.
    if (OTHER_LAYERS.some((id) => document.getElementById(id))) return;
    const s = document.documentElement.style;
    for (const k of ["--lovelace-background", "--ha-panel-background"]) {
      if (prior[k]) s.setProperty(k, prior[k]);
      else s.removeProperty(k);
    }
    SkyfolkCard._textVars(false, null, prior);
  }

  // Does a live card that is drawing have the sky on (skyOn)? The layer
  // lives while one does.
  static _skyWanted() {
    for (const c of SkyfolkCard._live) if (!c._off && c._connected && skyOn(c)) return true;
    return false;
  }

  // The sky turned off on a card, or a card with the sky on gone: the layer
  // and its variables go at once when no live card wants the sky any more;
  // a card with the sky off never takes away another card's.
  static _skyCheck() {
    if (!SkyfolkCard._skyWanted()) SkyfolkCard._unsky();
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
// The theme's own values of the sky's <html> variables while the layer is up (_record).
SkyfolkCard._prior = null;
// The text colours of the sky painted last ([light, head], _paint), set while it is not paused.
SkyfolkCard._text = null;
// The sky painted last ({ sky, condition, intensity }), for a resize (_resized), and what was painted of it, kept for the next layer (_draw).
SkyfolkCard._sky = null;
SkyfolkCard._drawn = null;
SkyfolkCard._resizeT = 0;
SkyfolkCard.RESIZE_MS = 300;
// Dev build: the cards running _check; the tab coming back checks them.
SkyfolkCard._watched = new Set();
document.addEventListener("visibilitychange", () => {
  if (document.hidden) return;
  SkyfolkCard._draw(document.getElementById(LAYER_ID));
  for (const c of SkyfolkCard._watched) c._check();
});
SkyfolkCard.version = VERSION;
// Exposed for dev/preview.html; SEASONS for adding or testing seasons (dev/DEVELOPER.md).
SkyfolkCard.SF = SF;
SkyfolkCard.SEASONS = SEASONS;

// A calendar file came in (CALENDARS, core/85-loader.js): its holidays are
// known now, so the page looks again at once: the page address (a show it
// names may be known now), the snow caps and puddles, an idle scheduler
// (nudge: a holiday due now starts within seconds), the "what's on today"
// cards and the visual editors (their lists).
function calendarsArrived() {
  if (URLP_LATER.length) urlPreviewChanged();
  DECOR.sync();
  for (const c of SkyfolkCard._live) if (c._connected) SHOW.nudge(c);
  for (const t of SkyfolkTodayCard._live) if (t._ui) t._ui.update();
  for (const e of EDITOR.shells) if (e._ed && e._ed.cfg && e._ed.render) safely(() => e._ed.render());
}

// The address changed: apply a new or cleared URL preview to every card,
// and look again at the view's own background (another view: VIEW_COVER).
function urlPreviewChanged() {
  if (SkyfolkCard._live.size) VIEW_COVER.soon();
  if (!urlPreviewRead()) return;
  SHOW.stop();
  for (const c of SkyfolkCard._live) c._rerender();
  SHOW.rearm();
}
for (const ev of ["popstate", "hashchange", "location-changed"]) window.addEventListener(ev, urlPreviewChanged);

// The old name as an alias (a subclass: a class registers only once).
class SkyfolkLegacyAlias extends SkyfolkCard {}
if (!customElements.get(NAMES.tag)) customElements.define(NAMES.tag, SkyfolkCard);
if (NAMES.alias && !customElements.get(NAMES.alias)) customElements.define(NAMES.alias, SkyfolkLegacyAlias);

// The card picker (only the new name is listed; none in the preview frame).
window.customCards = window.customCards || [];
if (!framedPage() && !window.customCards.some((c) => c && c.type === NAMES.tag)) {
  window.customCards.push({
    type: NAMES.tag,
    name: NAMES.title,
    description: NAMES.description,
    preview: false,
    documentationURL: "https://github.com/basile-done/skyfolk#configuration",
    // Add card, "By entity": the card is offered for a weather entity.
    getEntitySuggestion: (hass, id) => (String(id).startsWith("weather.") ? { config: { type: BACKGROUND_TYPES[0], entity: id } } : null),
  });
}
if (!framedPage()) console.info(`${NAMES.banner} ${VERSION}${NAMES.stamp}`);

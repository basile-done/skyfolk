// ---------------------------------------------------------------- "what's on today" card: the shell
// A second card (docs/DECISIONS.md, "The \"what's on today\" card"): no sky
// of its own; tapped, it explains what the Skyfolk card plays on the
// dashboard today, phase by phase. The core carries only this shell and the
// picker entry; the card's code is skyfolk-today.js next to the card,
// fetched once per page when the card is first placed (as the editor's).
// The core names the today file uses (written by the build, as kit).
const todayKit = () => ({});
const TODAY = {
  ...lazyModule(NAMES.todayFile, () => todayKit()), // { mount, pointer, pure }
  failed: (e) => (e && e.sfVersion
    ? "This card is from another version: reload the page."
    : `This card could not be loaded (${NAMES.todayFile} should sit next to the Skyfolk card). Tap to try again.`),
};

// Where the card reads what plays: the first Skyfolk card drawing on the
// page (its config, its date, its weather and phase), else a stand-in made
// from this card's own config (the same keys: entity, sun, shows, seasonal)
// and hass, which draws nothing.
function todaySource(cfg, hass) {
  for (const c of SkyfolkCard._live) if (c._config && c._sc) return c;
  const o = Object.create(SkyfolkCard.prototype);
  o._config = cardSettings(cfg); // gated by version, defaults filled in, as the Skyfolk card's
  o._hass = hass || { states: {} };
  o._sc = o._scene(o._hass);
  return o;
}

class SkyfolkTodayCard extends HTMLElement {
  static getStubConfig() {
    return {};
  }

  // Its editor has no settings: it points to the Skyfolk card's editor
  // (SkyfolkTodayPointer, below).
  static getConfigElement() {
    return document.createElement(NAMES.todayEditorTag);
  }

  setConfig(config) {
    config = config || {};
    const bad = showsProblem(settingsGate(config).config);
    if (bad) throw new Error(`${NAMES.log}: ${bad}`);
    this._config = config;
    this._facts();
    if (this._ui) this._ui.update();
  }

  set hass(hass) {
    this._hass = hass;
    homeFrom(hass);
    this._facts();
    if (this._ui) this._ui.update();
  }

  // The calendar files of the card it reads (the settings todaySource
  // takes, without working out its scene): what plays there today is
  // worked out from them (CALENDARS, core/85-loader.js). It renders again
  // when one comes in (calendarsArrived); one that failed leaves its
  // holidays out. With reduced motion too (this card is text), never in a
  // hidden tab: the tab coming back asks (the listener below).
  _facts() {
    if (!this.isConnected || document.hidden) return;
    let cfg = null;
    for (const c of SkyfolkCard._live) if (c._config && c._sc) { cfg = c._config; break; }
    CALENDARS.forCfg(cfg || cardSettings(this._config || {}));
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return 1;
  }

  connectedCallback() {
    SkyfolkTodayCard._live.add(this);
    this._facts();
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (this._ui || this._loading) return;
    this._loading = true;
    this.shadowRoot.innerHTML = "<style>:host{display:block;min-height:48px}</style>";
    TODAY.load().then((api) => {
      this._loading = false;
      if (!this._ui) this._ui = api.mount(this);
    }).catch((e) => {
      this._loading = false;
      console.warn(`${NAMES.log}: ${e && e.message}`);
      this.shadowRoot.innerHTML = `<ha-card style="display:block;padding:12px 16px;cursor:pointer">${TODAY.failed(e)}</ha-card>`;
      this.shadowRoot.firstChild.addEventListener("click", () => this.connectedCallback(), { once: true });
    });
  }

  disconnectedCallback() {
    SkyfolkTodayCard._live.delete(this);
    if (this._ui) this._ui.close();
  }
}
SkyfolkTodayCard._live = new Set(); // the today cards on the page
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) for (const t of SkyfolkTodayCard._live) t._facts();
});
if (!customElements.get(NAMES.todayTag)) customElements.define(NAMES.todayTag, SkyfolkTodayCard);
// Its editor (docs/DECISIONS.md, "Its editor is a pointer"): a few lines in
// Home Assistant's dialog saying where Skyfolk's settings are, the Skyfolk
// card on this view or another one (read from the page's dashboard, read
// only). No controls: it never fires config-changed, so the dialog's Save
// stays off and Cancel asks nothing. Its words and code are in the today
// file (the dialog's preview card loads it anyway); the editor file is
// never fetched for it.
class SkyfolkTodayPointer extends HTMLElement {
  setConfig(config) {
    this._config = config;
    this._draw();
  }

  set hass(hass) {
    this._hass = hass;
  }

  get hass() {
    return this._hass;
  }

  // The dashboard's configuration, as Home Assistant hands it to a card
  // editor: where the Skyfolk card is when the page's own is not found.
  set lovelace(lovelace) {
    this._lovelace = lovelace;
    this._draw();
  }

  get lovelace() {
    return this._lovelace;
  }

  connectedCallback() {
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    this._draw();
  }

  _draw() {
    if (!this.isConnected || !this.shadowRoot) return;
    TODAY.load().then((api) => { if (this.isConnected) api.pointer(this); }).catch((e) => {
      console.warn(`${NAMES.log}: ${e && e.message}`);
      this.shadowRoot.innerHTML = `<p style="margin:8px 0;cursor:pointer;color:var(--primary-text-color)">${TODAY.failed(e)}</p>`;
      this.shadowRoot.firstChild.addEventListener("click", () => this._draw(), { once: true });
    });
  }
}
if (!customElements.get(NAMES.todayEditorTag)) customElements.define(NAMES.todayEditorTag, SkyfolkTodayPointer);
window.customCards = window.customCards || [];
if (!framedPage() && !window.customCards.some((c) => c && c.type === NAMES.todayTag)) {
  window.customCards.push({ type: NAMES.todayTag, name: NAMES.todayTitle, description: NAMES.todayDescription, preview: false });
}

// ---------------------------------------------------------------- "what's on today" card: the shell
// A second card (docs/DECISIONS.md, "The \"what's on today\" card"): no sky
// of its own; tapped, it explains what the Skyfolk card plays on the
// dashboard today, phase by phase. The core carries only this shell and the
// picker entry; the card's code is skyfolk-today.js next to the card,
// fetched once per page when the card is first placed (as the editor's).
// The core names the today file uses (written by the build, as kit).
const todayKit = () => ({});
const TODAY = {
  ...lazyModule(NAMES.todayFile, () => todayKit()), // { mount, pure }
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

  // Its editor sets up the whole of Skyfolk: the Skyfolk card's settings,
  // written into that card's entry on Save (core/77-dashboard.js).
  static getConfigElement() {
    return document.createElement(NAMES.todayEditorTag);
  }

  setConfig(config) {
    config = config || {};
    const bad = showsProblem(settingsGate(config).config);
    if (bad) throw new Error(`${NAMES.log}: ${bad}`);
    this._config = config;
    if (this._ui) this._ui.update();
    this._tryMove();
  }

  // Settings this page's editor handed the dialog, now saved in this card's
  // entry: moved into the Skyfolk card once no save can be under way
  // (dashBusy: Home Assistant's card dialog closed, no today editor open,
  // the dashboard's config unchanged for a moment), so the two saves do not
  // cross; the first look after DASH.WAIT, then every half second. Only the
  // page whose editor made the key moves it (DASH.ids). A card on the
  // dashboard whose key the dashboard does not hold once all is quiet says
  // so (dashMove's final) instead of waiting for ever.
  _tryMove(tries = 0) {
    clearTimeout(this._mv);
    const p = pendingOf(this._config);
    if (!p || !DASH.ids.has(p.id) || tries > 240) return;
    this._mv = setTimeout(() => {
      if (!this.isConnected) return;
      const found = lovelaceOf(this);
      if (found && dashBusy(found)) return this._tryMove(tries + 1);
      dashMove(p.id, found, !!found).then(() => { if (this._ui) this._ui.update(); });
    }, tries ? 500 : DASH.WAIT);
  }

  set hass(hass) {
    this._hass = hass;
    if (this._ui) this._ui.update();
    editorPanel(this); // in the edit dialog's preview: the editor's panel (card/30-editor.js)
  }

  get hass() {
    return this._hass;
  }

  getCardSize() {
    return 1;
  }

  connectedCallback() {
    SkyfolkTodayCard._live.add(this);
    this._tryMove();
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (this._ui || this._loading) return;
    this._loading = true;
    this.shadowRoot.innerHTML = "<style>:host{display:block;min-height:48px}</style>";
    TODAY.load().then((api) => {
      this._loading = false;
      if (!this._ui) this._ui = api.mount(this);
      editorPanel(this);
    }).catch((e) => {
      this._loading = false;
      console.warn(`${NAMES.log}: ${e && e.message}`);
      this.shadowRoot.innerHTML = `<ha-card style="display:block;padding:12px 16px;cursor:pointer">${TODAY.failed(e)}</ha-card>`;
      this.shadowRoot.firstChild.addEventListener("click", () => this.connectedCallback(), { once: true });
    });
  }

  disconnectedCallback() {
    SkyfolkTodayCard._live.delete(this);
    clearTimeout(this._mv);
    if (this._ui) this._ui.close();
  }
}
SkyfolkTodayCard._live = new Set(); // the today cards on the page
if (!customElements.get(NAMES.todayTag)) customElements.define(NAMES.todayTag, SkyfolkTodayCard);
window.customCards = window.customCards || [];
if (!framedPage() && !window.customCards.some((c) => c && c.type === NAMES.todayTag)) {
  window.customCards.push({ type: NAMES.todayTag, name: NAMES.todayTitle, description: NAMES.todayDescription, preview: false });
}

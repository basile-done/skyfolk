// ---------------------------------------------------------------- visual editor: the shell
// getConfigElement() returns this small element at once; it imports the
// editor file (NAMES.editorFile) from this module's folder and query string
// when first connected, once per page, so viewers never download it. The
// file is a module like a show file ({ version, default(editorKit()) →
// { mount, pure } }); another version is refused; a failure leaves a message
// and the next opening tries again at another address (dev/EDITOR.md).
const editorUrl = (moduleUrl, attempt = 0) => showUrl(moduleUrl, null, attempt, NAMES.editorFile);
// The core names the editor uses (written by the build, as kit).
const editorKit = () => ({});

const EDITOR = {
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  p: null, // the pending or loaded editor ({ mount, pure })
  tries: 0,
  shells: new Set(), // the shells on the page now
  // → Promise of { mount, pure }; rejects with { sfVersion: true } for a file of another version.
  load() {
    if (this.p) return this.p;
    const p = (this.p = Promise.resolve()
      .then(() => this.importer(editorUrl(this.base, this.tries++)))
      .then((m) => {
        const want = VERSION + NAMES.stamp;
        if (!m || m.version !== want) throw Object.assign(new Error(`${NAMES.editorFile} is from version ${m && m.version}, this card is ${want}`), { sfVersion: true });
        return m.default({ ...editorKit() });
      }));
    p.catch(() => { if (this.p === p) this.p = null; }); // the next opening tries again
    return p;
  },
  failed: (e) => (e && e.sfVersion
    ? "The editor is from another version: reload the page."
    : `The editor could not be loaded (${NAMES.editorFile} should sit next to the card). The card itself is not affected; use the code editor.`),
};

class SkyfolkEditorShell extends HTMLElement {
  setConfig(config) {
    this._config = config;
    if (this._ed) this._ed.setConfig(config);
  }

  set hass(hass) {
    this._hass = hass;
    if (this._ed) this._ed.hass = hass;
  }

  get hass() {
    return this._hass;
  }

  set lovelace(lovelace) {
    this._lovelace = lovelace;
    if (this._ed) this._ed.lovelace = lovelace;
  }

  get lovelace() {
    return this._lovelace;
  }

  connectedCallback() {
    EDITOR.shells.add(this);
    if (!this.shadowRoot) this.attachShadow({ mode: "open" });
    if (this._ed || this._loading) return;
    this._loading = true;
    this.shadowRoot.innerHTML = "<style>:host{display:block;min-height:120px}</style>"; // nothing while the file loads, but a height
    EDITOR.load().then((api) => {
      this._loading = false;
      if (this._ed) return;
      this._ed = api.mount(this);
      if (this._hass) this._ed.hass = this._hass;
      if (this._lovelace) this._ed.lovelace = this._lovelace;
      if (this._config) this._ed.setConfig(this._config);
    }, (e) => {
      this._loading = false;
      console.warn(`${NAMES.log}: ${e && e.message}`);
      this.shadowRoot.innerHTML = `<p style="margin:8px 0;color:var(--primary-text-color)">${EDITOR.failed(e)}</p>`;
    });
  }

  disconnectedCallback() {
    EDITOR.shells.delete(this);
  }
}
if (!customElements.get(NAMES.editorTag)) customElements.define(NAMES.editorTag, SkyfolkEditorShell);

// A preview picked in the editor ("mos-nicolae:day"), in memory only: played
// as playSeasonal(pick) once no dialog and no editor is open (card-tied
// things hide under a dialog); forgotten once played, after two minutes, or
// on a cancel (null).
const EDITOR_PICK = { pick: null, until: 0, timer: 0, WAIT: 120000 };
function editorPreview(pick) {
  const P = EDITOR_PICK;
  clearInterval(P.timer);
  P.timer = 0;
  P.pick = pick ? String(pick) : null;
  if (!P.pick) return;
  P.until = Date.now() + P.WAIT;
  P.timer = setInterval(() => {
    if (Date.now() > P.until) return editorPreview(null);
    const o = SHOW.owner();
    if (DIALOG.open || EDITOR.shells.size || document.hidden || !o) return;
    const id = P.pick;
    editorPreview(null);
    SHOW.play(id, o);
  }, 400);
}

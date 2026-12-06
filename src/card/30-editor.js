// ---------------------------------------------------------------- visual editor: the shell
// Imports the editor file next to the card when first shown, once per page
// (dev/EDITOR.md, "Loading the editor file").
const editorUrl = (moduleUrl, attempt = 0) => showUrl(moduleUrl, null, attempt, NAMES.editorFile);
// The core names the editor uses (written by the build, as kit).
const editorKit = () => ({});

// A file of the release fetched only when needed (the editor; the "what's
// on today" card, card/40-today.js): next to the card, once per page, its
// version checked (the core refuses another); a failed load is tried again
// at the next call, at another address (sf_retry). kitOf: the core names
// handed to its default function.
const lazyModule = (file, kitOf) => ({
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  p: null, // the pending or loaded module's api
  tries: 0,
  load() {
    if (this.p) return this.p;
    const want = VERSION + NAMES.stamp, get = () => this.importer(showUrl(this.base, null, this.tries++, file));
    const p = (this.p = Promise.resolve().then(get)
      .then((m) => (m && m.version === want ? m : get()))
      .then((m) => {
        if (!m || m.version !== want) throw Object.assign(new Error(`${file} is from version ${m && m.version}, this card is ${want}`), { sfVersion: true });
        return m.default({ ...kitOf() });
      }));
    p.catch(() => { if (this.p === p) this.p = null; });
    return p;
  },
});

const EDITOR = {
  ...lazyModule(NAMES.editorFile, () => editorKit()), // { mount, pure }
  shells: new Set(), // the shells on the page now
  failed: (e) => (e && e.sfVersion
    ? "The editor is from another version: reload the page (a manual install: bump ?v= in the resource first)."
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
    this.shadowRoot.innerHTML = "<style>:host{display:block;min-height:120px}</style>";
    EDITOR.load().then((api) => {
      this._loading = false;
      if (this._ed) return;
      this._ed = api.mount(this);
      if (this._hass) this._ed.hass = this._hass;
      if (this._lovelace) this._ed.lovelace = this._lovelace;
      if (this._config) this._ed.setConfig(this._config);
    }).catch((e) => { // a failed load, or an editor that throws while it mounts
      this._loading = false;
      this._ed = null;
      console.warn(`${NAMES.log}: ${e && e.message}`);
      this.shadowRoot.innerHTML = `<p style="margin:8px 0;color:var(--primary-text-color)">${EDITOR.failed(e)}</p>`;
    });
  }

  disconnectedCallback() {
    EDITOR.shells.delete(this);
    // The today card's editor closed (Save or Cancel): a transient key the
    // dialog saved is moved into the Skyfolk card now (core/77-dashboard.js).
    if (this._today && DASH.ids.size) setTimeout(() => dashMoveAll(), 0);
  }
}
if (!customElements.get(NAMES.editorTag)) customElements.define(NAMES.editorTag, SkyfolkEditorShell);
// The "what's on today" card's editor: the same editor, editing the Skyfolk
// card's settings (docs/DECISIONS.md, "The 'what's on today' card").
class SkyfolkTodayEditorShell extends SkyfolkEditorShell {
  get _today() {
    return true;
  }
}
if (!customElements.get(NAMES.todayEditorTag)) customElements.define(NAMES.todayEditorTag, SkyfolkTodayEditorShell);

// A preview picked in the editor ("mos-nicolae:day"), in memory: played as
// playSeasonal(pick) once no dialog or editor is open; tried again until it
// has played, for at most two minutes from the pick, or until a cancel
// (null). Once a window has started nothing is looked at or expires until it
// ends (a long play_minutes, a dialog closed late): motion stays forced for
// the whole window, and the force goes when play() resolves.
const EDITOR_PICK = { pick: null, until: 0, timer: 0, next: 0, WAIT: 120000, AGAIN: 10000 };
function editorPreview(pick) {
  const P = EDITOR_PICK, id = pick ? String(pick) : null;
  clearInterval(P.timer);
  SHOW.force = false;
  Object.assign(P, { pick: id, timer: 0, next: 0, until: Date.now() + P.WAIT });
  if (!id) return;
  const until = P.until;
  const look = () => {
    if (Date.now() > P.until) return editorPreview(null);
    if (Date.now() < P.next || DIALOG.open || EDITOR.shells.size || document.hidden || !SHOW.owner()) return;
    clearInterval(P.timer); // one try at a time, and no expiry while it runs
    Object.assign(P, { timer: 0, next: Infinity, until: Infinity });
    SHOW.force = true; // the viewer asked for it: plays even with reduced motion
    const again = () => { // it could not play now: tried again later, until the pick's own deadline
      if (P.pick !== id) return;
      SHOW.force = false;
      Object.assign(P, { next: Date.now() + P.AGAIN, until, timer: setInterval(look, 400) });
    };
    SHOW.play(id).then((ok) => {
      if (P.pick !== id) return;
      if (ok) editorPreview(null);
      else again();
    }, again);
  };
  P.timer = setInterval(look, 400);
}

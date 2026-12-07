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
    // back on the page (the dialog's Visibility tab and back): its panel too
    if (this._ed) setTimeout(() => editorPanels(), 0);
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
    setTimeout(() => editorPanels(), 0); // the panel under the card in the dialog's preview goes with its editor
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

// "With these settings" (docs/DECISIONS.md, "Visual editor"): a Skyfolk
// card or a today card draws the editor's panel under itself only in the
// edit dialog's preview, and fails closed: a Skyfolk editor is open on the
// page, the card sits inside Home Assistant's edit dialog (an ancestor,
// through the shadow roots, named DIALOG.EDIT_TAG) and has no dashboard
// above it (lovelaceOf; Home Assistant sets `preview` on every card in edit
// mode, so that alone does not tell). Anything else (the card picker's
// previews, a card on the dashboard) draws none. The card only gives it a
// place, a box after its own in its shadow root; the editor file draws it
// (Editor.panel) from its live settings, in memory. An editor that throws
// there leaves the card as it is (one console line).
const inEditDialog = (host) => ancestors(host).some((n) => n !== host && n.localName === DIALOG.EDIT_TAG);
let panelWarned = false;
function editorPanel(host) {
  const r = host && host.shadowRoot;
  let slot = host && host._sfWith;
  if (!r || (!slot && !EDITOR.shells.size)) return;
  let ed = null;
  if (host.isConnected && inEditDialog(host) && !lovelaceOf(host)) for (const s of EDITOR.shells) if (s._ed && typeof s._ed.panel === "function") ed = s._ed;
  if (!ed) {
    if (slot) slot.remove();
    host._sfWith = null;
    return;
  }
  if (!slot || slot.parentNode !== r) {
    slot = host._sfWith = document.createElement("div");
    slot.className = "sf-with";
    r.append(slot);
  }
  try {
    ed.panel(slot);
  } catch (e) {
    if (!panelWarned) console.warn(`${NAMES.log}: the editor's panel could not be drawn (${e && e.message})`);
    panelWarned = true;
  }
}
// Every card that may draw it: when the editor changed, or closed.
function editorPanels() {
  for (const set of [SkyfolkCard._live, SkyfolkTodayCard._live]) for (const c of set) editorPanel(c);
}

// A preview picked in the editor ("mos-nicolae-ro:day"), in memory: played as
// playSeasonal(pick) once no dialog or editor is open (Home Assistant's card
// dialog counts until its own dialog-closed, DIALOG.edit); tried again until it
// has played, for at most two minutes, or until a cancel (null). The two
// minutes count from the moment the last dialog and editor closed: while one
// is open the pick waits without expiring. Once a window has started nothing
// is looked at or expires until it ends (a long play_minutes, a dialog closed
// late): motion stays forced for the whole window, and the force goes when
// play() resolves. onEnd(pick), if given, is called once when that pick ends
// (played, expired, cancelled or replaced), so the editor can clear its line.
// gen counts the calls: a try started for an earlier call (even of the same
// pick) that resolves late is ignored, so it can never leave a timer behind.
const EDITOR_PICK = { pick: null, until: 0, timer: 0, next: 0, gen: 0, seen: 0, WAIT: 120000, AGAIN: 10000, EDIT_MAX: 600000, onEnd: null };
function editorPreview(pick, onEnd = null) {
  const P = EDITOR_PICK, id = pick ? String(pick) : null, was = P.pick, end = P.onEnd, gen = ++P.gen;
  clearInterval(P.timer);
  SHOW.force = false;
  Object.assign(P, { pick: id, timer: 0, next: 0, seen: Date.now(), until: Date.now() + P.WAIT, onEnd: id && typeof onEnd === "function" ? onEnd : null });
  if (end && was) {
    try {
      end(was);
    } catch (e) { /* an editor already gone */ }
  }
  if (!id) return;
  let until = P.until;
  const look = () => {
    if (P.gen !== gen) return;
    // the clock starts when they close. DIALOG.edit too: Home Assistant's card
    // dialog may still be open after a dialog it opened on top has closed
    // (dialog-closed clears DIALOG.open), and its code editor removes ours
    // (#58). That flag alone holds the pick for at most EDIT_MAX after the
    // last dialog or editor was seen, in case it was never cleared: then the
    // pick plays.
    const now = Date.now();
    if (DIALOG.open || EDITOR.shells.size) P.seen = now;
    if (DIALOG.open || EDITOR.shells.size || (DIALOG.edit && now - P.seen < P.EDIT_MAX)) { until = P.until = now + P.WAIT; return; }
    if (Date.now() > P.until) return editorPreview(null);
    if (Date.now() < P.next || document.hidden || !SHOW.owner()) return;
    clearInterval(P.timer); // one try at a time, and no expiry while it runs
    Object.assign(P, { timer: 0, next: Infinity, until: Infinity });
    SHOW.force = true; // the viewer asked for it: plays even with reduced motion
    const again = () => { // it could not play now: tried again later, until the pick's own deadline
      if (P.gen !== gen) return;
      SHOW.force = false;
      Object.assign(P, { next: Date.now() + P.AGAIN, until, timer: setInterval(look, 400) });
    };
    SHOW.play(id).then((ok) => {
      if (P.gen !== gen) return;
      if (ok) editorPreview(null);
      else again();
    }, again);
  };
  P.timer = setInterval(look, 400);
}
// The pick waiting now, or null; a newly opened editor shows it in its row,
// and its onEnd replaces the one of the editor that picked it.
function editorPicked(onEnd) {
  const P = EDITOR_PICK;
  if (P.pick && typeof onEnd === "function") P.onEnd = onEnd;
  return P.pick;
}

// ---------------------------------------------------------------- "what's on today" card: the about files
// A show's "About today" text (docs/DECISIONS.md, "About files"): its
// summary, which scene plays on which day and phase, what each scene shows,
// and a sentence on what the weather now changes. One file per show that has
// one, skyfolk-about-<id>.js (NAMES.aboutFile), next to this file like a
// show file (same folder and query string), built from src/about/<id>.json.
// It is a module: `export const version`, `export const id` and the data as
// the default export.
//
// Asked for only by the today card's dialog when it opens, and only for the
// shows of that day (those taking turns and those hidden behind them; on a
// day without a holiday, the everyday shows switched on); never by the
// Skyfolk card. Once per page per show: kept in memory for the page's life.
// A file that cannot be fetched, or is of another version or another show,
// leaves the dialog's short view (one console line) and is tried again, at
// another address, the next time the dialog opens. Nothing is stored.
//
// The shows that have an about file (written by the build, so a show
// without one is never asked for).
const ABOUT_FILES = [];
// An about file's URL (as showUrl).
const aboutUrl = (moduleUrl, id, attempt = 0) => showUrl(moduleUrl, null, attempt, `${NAMES.aboutFile}${id}.js`);
const ABOUT = {
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  // id → { data (once loaded), p (pending Promise), failed (the last try
  // failed), tries }
  state: new Map(),
  st(id) {
    if (!this.state.has(id)) this.state.set(id, { data: null, p: null, failed: false, tries: 0 });
    return this.state.get(id);
  },
  // Does this show have an about file?
  has: (id) => ABOUT_FILES.includes(id),
  // The show's about data, if it is here (else null).
  get(id) { const st = this.state.get(id); return (st && st.data) || null; },
  // Did the last try for this show fail (and none is under way)?
  failed(id) { const st = this.state.get(id); return !!(st && st.failed && !st.p); },
  // Load one show's about file → Promise<the data>, or null (no file for
  // that show, or it failed: said once per failure in the console).
  load(id) {
    if (!this.has(id)) return Promise.resolve(null);
    const st = this.st(id);
    if (st.data) return Promise.resolve(st.data);
    if (st.p) return st.p;
    const file = `${NAMES.aboutFile}${id}.js`, want = VERSION + NAMES.stamp;
    st.p = Promise.resolve()
      .then(() => this.importer(aboutUrl(this.base, id, st.tries++)))
      .then((m) => {
        if (!m || m.version !== want) throw new Error(`${file} is from version ${m && m.version}, this card is ${want}`);
        if (m.id !== id || !m.default || typeof m.default !== "object") throw new Error(`${file} is not the about file of ${id}`);
        st.data = m.default;
        st.failed = false;
        return st.data;
      })
      .catch((e) => {
        st.failed = true;
        console.warn(`${NAMES.log}: could not load ${file} (next to the card): ${e && e.message}; the "what's on today" card shows its short text and tries again when it is next opened`);
        return null;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
};

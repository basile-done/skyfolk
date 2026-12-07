// ---------------------------------------------------------------- "what's on today" card: the about files
// A show's "About today" text (docs/DECISIONS.md, "About files"):
// skyfolk-about-<id>.js (NAMES.aboutFile) next to this file like a show
// file, built from src/about/<id>.json; every show has one (the build fails
// otherwise). A module: `export const version`, `export const id` and the
// data as the default export. Asked for only by the today card's dialog when
// it opens, for the shows of that day, and by the visual editor when the
// user opens a holiday's row, for that holiday only (its summary); once per
// page per show, kept in memory. A failure (not fetched, another version or
// show) leaves the dialog's short view (the row: no text), says so once per
// show per page in the console, and is tried again, at another address, at
// the next opening. Nothing is stored.
// An about file's URL (as showUrl).
const aboutUrl = (moduleUrl, id, attempt = 0) => showUrl(moduleUrl, null, attempt, `${NAMES.aboutFile}${id}.js`);
const ABOUT = {
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  // id → { data (once loaded), p (pending Promise), failed (the last try
  // failed), tries, said (a failure was logged) }
  state: new Map(),
  st(id) {
    if (!this.state.has(id)) this.state.set(id, { data: null, p: null, failed: false, tries: 0, said: false });
    return this.state.get(id);
  },
  // The show's about data, if it is here (else null).
  get(id) { const st = this.state.get(id); return (st && st.data) || null; },
  // Did the last try for this show fail (and none is under way)?
  failed(id) { const st = this.state.get(id); return !!(st && st.failed && !st.p); },
  // Load one show's about file → Promise<the data>, or null (it failed).
  load(id) {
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
        if (!st.said) st.said = true, console.warn(`${NAMES.log}: could not load ${file} (next to the card): ${e && e.message}; the "what's on today" card shows its short text (the editor's row, none) and tries again when it is next opened`);
        return null;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
};

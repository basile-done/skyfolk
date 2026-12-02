// ---------------------------------------------------------------- show files
// Every show ships as its own file next to this one (skyfolk-show-<id>.js,
// NAMES.showFile), loaded with import() only when it is needed
// (docs/DECISIONS.md, "Show files"):
//   - before a window: the scheduler waits for the due show's file (for
//     shows that take turns on a day: all of their files);
//   - at the end of a window: the show due at the next look and the one due
//     after the next (solar) midnight (a holiday's lead-up, day and afterglow are one
//     file), every one of them when shows take turns, so a dashboard left
//     open gets a newly due show without a reload;
//   - everyday shows (weather moments): once, at the first look after the
//     card appears, if switched on;
//   - sf_preview, seasonal_preview, playSeasonal(id) and the self-test: the
//     show they name, first.
// Nothing is requested with reduced motion or seasonal: false. A file that
// cannot be fetched is skipped silently (one console line names it) and
// tried again at later looks, with growing gaps and a slightly different
// address each time (a browser keeps a failed import); after a few failures,
// not again until the next day or a reload. A file that is not valid code
// or throws while it loads is caught like any show error: that show stays off for the page's
// life. Every show file states the exact version it was built with; the core
// refuses another version (one console line), plays no show from it and
// keeps the sky. A show's painted sprites are released when it stops being
// the current one.
//
// The show file is a module: `export const version`, `export const id`, and
// a default function of one argument, the core's toolkit (kit() below), that
// runs the show's own code; its defineSeason fills in the season the core
// already knows from its calendar facts (core/80-seasons.js).

// Pure: a show file's URL from this module's own URL: the same folder and
// the same query string (the install's cache tag), the hash dropped, as for
// the self-test (selfTestUrl). A retry (attempt > 0) adds sf_retry=<n>.
// (file: another file of the folder, the editor's: editorUrl.)
function showUrl(moduleUrl, id, attempt = 0, file = `${NAMES.showFile}${id}.js`) {
  const me = new URL(moduleUrl), url = new URL(file, me);
  url.search = attempt ? `${me.search ? `${me.search}&` : "?"}sf_retry=${attempt}` : me.search;
  url.hash = "";
  return url.href;
}

// The core names show files use, handed to each as its toolkit. The build
// writes the list (dev/build.mjs, namesUsed over every show of the build).
const kit = () => ({});

const LOADER = {
  RETRY: [60000, 5 * 60000, 15 * 60000], // the gap after the 1st, 2nd and 3rd failure; after the 4th: the next day
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  state: new Map(), // id → { p (pending Promise), fails, next (ms), day (of the last failure), off: "broken" | "version" | null }
  told: new Set(), // console lines already written
  st(id) {
    if (!this.state.has(id)) this.state.set(id, { p: null, fails: 0, next: 0, day: null, off: null, tries: 0 });
    return this.state.get(id);
  },
  // May show files be requested for this card? Not with seasonal: false,
  // reduced motion (unless forced) or a hidden tab.
  wanted: (o) => !!(o && o._config && o._config.seasonal !== false && !SHOW.reduced() && !document.hidden),
  // Is this season's code here and usable?
  ready(s) { return !!(s && s.loaded && !this.st(s.id).off); },
  once(key, text) {
    if (this.told.has(key)) return;
    this.told.add(key);
    console.warn(`${NAMES.log}: ${text}`);
  },
  // Load one show's file → Promise<true> once its code is here, false when
  // it is not (failed, refused, waiting for a retry, or not a known show).
  load(id, now = Date.now()) {
    const s = SEASONS.find((x) => x.id === id);
    if (!s) return Promise.resolve(false);
    const st = this.st(id);
    if (st.off) return Promise.resolve(false);
    if (s.loaded) return Promise.resolve(true);
    if (st.p) return st.p;
    if (st.fails > this.RETRY.length) {
      if (DAY.of(new Date(now)) === st.day) return Promise.resolve(false);
      st.fails = 0; // a new day: try again
    }
    if (st.fails && now < st.next) return Promise.resolve(false);
    const file = `${NAMES.showFile}${id}.js`;
    st.p = Promise.resolve()
      .then(() => this.importer(showUrl(this.base, id, st.tries++)))
      .then((m) => this.take(s, st, m, file), (e) => {
        if (e instanceof SyntaxError) { st.off = "broken"; return false; } // fetched but not valid code: like a show that throws
        st.fails++;
        st.day = DAY.of(new Date(now));
        st.next = now + (this.RETRY[st.fails - 1] || 0);
        this.once(`missing ${file}`, `could not load ${file} (next to the card); that show is skipped and tried again later`);
        return false;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
  take(s, st, m, file) {
    const want = VERSION + NAMES.stamp;
    if (!m || m.version !== want) {
      st.off = "version";
      this.once("version", `${file} is from version ${m && m.version}, this card is ${want}: shows from other versions stay off until the page is reloaded with matching files (a manual install copies every file of the release and bumps ?v=)`);
      return false;
    }
    try {
      m.default({ ...kit(), defineSeason: (spec) => { if (!spec || spec.id !== s.id) throw new Error(`${file} defines ${spec && spec.id}`); return defineSeason(spec); } });
      if (!s.loaded) throw new Error(`${file} defined no show`);
    } catch (e) {
      st.off = "broken"; // like any show error: silent, and off for this page
      ART_MADE.length = 0; // art its file made before it threw is no other show's
      return false;
    }
    return true;
  },
  // The weather moments switched on for this card and not here yet (at the
  // first look; a failed one again at later looks, as load() allows) → a
  // Promise while some are loading, else null.
  everyday(o) {
    if (!this.wanted(o)) return null;
    const todo = SEASONS.filter((s) => s.kind === "weather" && !s.loaded && !this.st(s.id).off && seasonOn(s, o._config));
    return todo.length ? Promise.all(todo.map((s) => this.load(s.id))) : null;
  },
  // At the end of a window: the shows due at the next look and after the
  // next midnight (the effective date's: solar midnight, card _date()),
  // all of those that take turns.
  // Then the painted art of every other show is let go.
  ahead(o) {
    if (!this.wanted(o)) return Promise.resolve();
    const on = SEASONS.filter((s) => seasonOn(s, o._config));
    const next = DAY.of(o._date(Date.now() + SHOW.pauseMs(o._config))), midnight = DAY.of(o._date()) + 1;
    const due = [...new Set([...resolveAll(next, on), ...resolveAll(midnight, on)].map((b) => b.id))]; // every show taking turns
    const cur = seasonFor(o);
    this.release(new Set([...due, ...(cur ? [cur.id, ...(cur.turns || [])] : [])]));
    return Promise.all(due.map((id) => this.load(id)));
  },
  // Release the painted sprites of every show not in keep.
  release(keep) {
    for (const s of SEASONS) if (!keep.has(s.id) && s.arts) for (const a of s.arts) a.release();
  },
};

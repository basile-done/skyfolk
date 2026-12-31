// ---------------------------------------------------------------- show files
// Every show ships as its own file next to this one (skyfolk-show-<id>.js,
// NAMES.showFile), loaded with import() only when it is needed
// (docs/DECISIONS.md, "Show files"):
//   - before a window: the scheduler waits for the due show's file (for
//     holidays that take turns on a day: all of their files; for everyday
//     shows, which can be a dozen at once, only the one whose turn it is);
//   - at the end of a window: the show due at the next look and the one due
//     after the next (solar) midnight (a holiday's lead-up, day and afterglow are one
//     file), every one of them when shows take turns, so a dashboard left
//     open gets a newly due show without a reload;
//   - everyday shows (weather moments): the one whose turn it is, when its
//     weather holds, and the next one at the end of its window; one whose
//     weather never comes is never loaded;
//   - sf_preview, seasonal_preview, playSeasonal(id) and the self-test: the
//     show they name, first.
// An entry (docs/DECISIONS.md, "Entries") has no file: asking for it loads
// its show's file, once for both (its state is the show's), and the show's
// defineSeason fills in the entry too (fillEntries).
// Nothing is requested with reduced motion or seasonal: false. A file that
// cannot be fetched is skipped silently (one console line names it) and
// tried again at later looks, with growing gaps and a slightly different
// address each time (a browser keeps a failed import); after a few failures,
// not again until the next day or a reload. A file that is not valid code
// or throws while it loads is caught: that show stays off for the page's
// life, and so does one that throws while it plays (LOADER.crashed). Every show file states the exact version it was built with; the core
// refuses another version (one console line), plays no show from it and
// keeps the sky. A show's painted sprites are released when it stops being
// the current one.
//
// The show file is a module: `export const version`, `export const id`,
// `export const helpers` (the helper families its code uses, written by the
// build) and a default function of one argument, the core's toolkit (kit()
// below, with the names of those families), that runs the show's own code;
// its defineSeason fills in the season the core already knows from its
// calendar facts (core/80-seasons.js).
//
// Helper files (skyfolk-helpers-<family>.js, NAMES.helperFile;
// docs/DECISIONS.md, "Helper files"): shared helpers that only some shows
// use. A family's file is loaded once per page, from the same folder and
// with the same query string, when the first show that names it is loaded,
// before that show's code runs; every later show shares it. It is a module:
// `export const version`, `export const family` and a default function of
// the toolkit that returns the family's names. Its retries, version check
// and console lines are a show file's. A show waits for its families: while
// one is missing the show is not ready (both are tried again at later
// looks); a family that is refused or broken keeps every show that needs it
// off for the page's life.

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

// A helper family's file URL (as showUrl).
const helperUrl = (moduleUrl, family, attempt = 0) => showUrl(moduleUrl, null, attempt, `${NAMES.helperFile}${family}.js`);

// The core names show and helper files use, handed to each as its toolkit.
// The build writes the list (dev/build.mjs, namesUsed over every show and
// helper file of the build).
const kit = () => ({});

const LOADER = {
  RETRY: [60000, 5 * 60000, 15 * 60000], // the gap after the 1st, 2nd and 3rd failure; after the 4th: the next day
  base: import.meta.url,
  importer: (url) => import(url), // replaced by the unit tests
  // key (a show's id, or "helpers:<family>") → { p (pending Promise), fails,
  // next (ms), day (of the last failure), off: "broken" | "version" | null,
  // tries, m (a show module imported, waiting for its helper files) }
  state: new Map(),
  helpers: new Map(), // family → its names, once its file is loaded
  told: new Set(), // console lines already written
  st(key) {
    if (!this.state.has(key)) this.state.set(key, { p: null, fails: 0, next: 0, day: null, off: null, tries: 0, m: null });
    return this.state.get(key);
  },
  // May show files be requested for this card? Not with seasonal: false,
  // reduced motion (unless forced) or a hidden tab.
  wanted: (o) => !!(o && o._config && o._config.seasonal !== false && !SHOW.reduced() && !document.hidden),
  // Is this season's code here and usable? (An entry: its show's.)
  ready(s) { return !!(s && s.loaded && !this.st(s.show || s.id).off); },
  once(key, text) {
    if (this.told.has(key)) return;
    this.told.add(key);
    console.warn(`${NAMES.log}: ${text}`);
  },
  // A show's own code threw while it played (SHOW.play): off for the page's
  // life (an entry and its show alike: one code), said once with the reason.
  crashed(s, e) {
    const id = s.show || s.id;
    this.st(id).off = "broken";
    this.once(`crashed ${id}`, `the show ${id} stopped with an error (${(e && e.message) || e}); it stays off until the page is reloaded, the sky and the other shows go on`);
  },
  // Waiting for a retry (true), or may this file be asked for now?
  waiting(st, now) {
    if (st.fails > this.RETRY.length) {
      if (DAY.of(new Date(now)) === st.day) return true;
      st.fails = 0; // a new day: try again
    }
    return !!(st.fails && now < st.next);
  },
  // Import one file (url(attempt)) → Promise<module>, or null when it could
  // not be fetched (counted for the retries, said once) or is not valid code
  // (off: "broken").
  importFile(st, file, url, now, what) {
    return Promise.resolve()
      .then(() => this.importer(url(st.tries++)))
      .then((m) => m, (e) => {
        if (e instanceof SyntaxError) { st.off = "broken"; return null; } // fetched but not valid code
        st.fails++;
        st.day = DAY.of(new Date(now));
        st.next = now + (this.RETRY[st.fails - 1] || 0);
        this.once(`missing ${file}`, `could not load ${file} (next to the card); ${what} skipped and tried again later`);
        return null;
      });
  },
  // Is m of this card's version? Else off: "version", said once.
  same(st, m, file) {
    const want = VERSION + NAMES.stamp;
    if (m && m.version === want) return true;
    st.off = "version";
    this.once("version", `${file} is from version ${m && m.version}, this card is ${want}: shows from other versions stay off until the page is reloaded with matching files (a manual install copies every file of the release and bumps ?v=)`);
    return false;
  },
  // Load one show's file, and the helper files it names → Promise<true> once
  // its code is here, false when it is not (failed, refused, waiting for a
  // retry, or not a known show). An old id is its new show's.
  load(given, now = Date.now()) {
    const s = showById(given); // an old id (SHOW_ALIASES) loads its new show's file
    if (!s) return Promise.resolve(false);
    if (s.show) return this.load(s.show, now).then((ok) => ok && !!s.loaded); // an entry: its show's file
    const id = s.id, st = this.st(id);
    if (st.off) return Promise.resolve(false);
    if (s.loaded) return Promise.resolve(true);
    if (st.p) return st.p;
    if (!st.m && this.waiting(st, now)) return Promise.resolve(false);
    const file = `${NAMES.showFile}${id}.js`;
    st.p = (st.m ? Promise.resolve(st.m) : this.importFile(st, file, (n) => showUrl(this.base, id, n), now, "that show is"))
      .then((m) => (m ? this.take(s, st, m, file, now) : false))
      .finally(() => { st.p = null; });
    return st.p;
  },
  // A show module imported: its version, then its helper files, then its code.
  async take(s, st, m, file, now) {
    if (!this.same(st, m, file)) return false;
    st.m = m; // kept while its helper files load (or wait for a retry)
    const fams = Array.isArray(m.helpers) ? m.helpers : [];
    const ok = await Promise.all(fams.map((f) => this.helper(f, now)));
    const bad = fams.find((f, i) => !ok[i]);
    if (bad) {
      const off = this.st(`helpers:${bad}`).off;
      if (off) { st.off = off; st.m = null; } // refused or broken: so is the show
      return false; // missing: the show waits, both are tried again later
    }
    st.m = null;
    try {
      m.default(Object.assign({}, kit(), ...fams.map((f) => this.helpers.get(f)), { defineSeason: (spec) => { if (!spec || spec.id !== s.id) throw new Error(`${file} defines ${spec && spec.id}`); return defineSeason(spec); } }));
      if (!s.loaded) throw new Error(`${file} defined no show`);
    } catch (e) {
      st.off = "broken"; // silent, and off for this page
      ART_MADE.length = 0; // art its file made before it threw is no other show's
      return false;
    }
    return true;
  },
  // Load one helper family's file → Promise<true> once its names are here.
  helper(family, now = Date.now()) {
    if (this.helpers.has(family)) return Promise.resolve(true);
    const st = this.st(`helpers:${family}`);
    if (st.off) return Promise.resolve(false);
    if (st.p) return st.p;
    if (this.waiting(st, now)) return Promise.resolve(false);
    const file = `${NAMES.helperFile}${family}.js`;
    st.p = this.importFile(st, file, (n) => helperUrl(this.base, family, n), now, "the shows that need it are")
      .then((m) => {
        if (!m || !this.same(st, m, file)) return false;
        try {
          const names = m.default(kit());
          if (!names || typeof names !== "object") throw new Error(`${file} gave no helpers`);
          this.helpers.set(family, names);
          Object.assign(TOOLKIT, names); // for the tests and the self-test
        } catch (e) {
          st.off = "broken"; // silent, like a show's file
          return false;
        }
        return true;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
  // The files a pick (seasonFor's beat) needs before its window → true when
  // its own is here. Holidays taking turns: all of them at once, waited for
  // when the pick's fails. Everyday shows: the pick's only; when it fails,
  // the next ones in turn, one after another, until one is here.
  async forPick(pick) {
    const turns = pick.turns || [];
    if (!isEveryday(pick.season)) {
      const others = turns.filter((x) => x !== pick.id).map((x) => this.load(x));
      if (await this.load(pick.id)) return true;
      await Promise.all(others);
      return false;
    }
    if (await this.load(pick.id)) return true;
    const k = turns.indexOf(pick.id);
    for (const x of [...turns.slice(k + 1), ...turns.slice(0, Math.max(0, k))]) if (await this.load(x)) break;
    return false;
  },
  // At the end of a window: the shows due at the next look and after the
  // next midnight (the effective date's: solar midnight, card _date()),
  // all of the holidays that take turns, the everyday show whose turn is next.
  // Then the painted art of every other show is let go.
  ahead(o) {
    if (!this.wanted(o) || SHOW.deviceReduced()) return Promise.resolve(); // never for the editor preview's forced motion
    const on = SEASONS.filter((s) => seasonOn(s, o._config));
    const next = DAY.of(o._date(Date.now() + SHOW.pauseMs(o._config))), midnight = DAY.of(o._date()) + 1;
    const due = [...new Set([...resolveAll(next, on), ...resolveAll(midnight, on)].map((b) => b.id))]; // every show taking turns
    const cur = seasonFor(o);
    const moment = !!cur && isEveryday(cur.season);
    this.release(new Set([...due, ...(cur ? [cur.id, ...(moment ? [] : cur.turns || [])] : [])]));
    return Promise.all([...due, ...(moment ? [cur.id] : [])].map((id) => this.load(id)));
  },
  // Release the painted sprites of every show not in keep (ids; an entry
  // keeps its show's: the art is the show's own).
  release(keep) {
    const shows = new Set([...keep].map((id) => { const s = showById(id); return s ? s.show || s.id : id; }));
    for (const s of SEASONS) if (!s.show && !shows.has(s.id) && s.arts) for (const a of s.arts) a.release();
  },
};

// ---------------------------------------------------------------- calendar files
// The calendar facts of every holiday ship in its calendar's file next to
// this one (skyfolk-calendar-<calendar>.js, NAMES.calendarFile; one per key
// of CULTURES; docs/DECISIONS.md, "Show files"); the core itself carries
// only the everyday shows' (SHOW_FACTS). A calendar file is a module:
// `export const version`, `export const calendar` and the facts as its
// default export (plain data, no code). Each is loaded at most once per
// page, from the same folder and with the same query string, and only by:
//   - a Skyfolk card (CALENDARS.card): the calendars it follows, as soon as
//     it has its config and the home's country (its first hass), so a
//     holiday's snow caps come once its file is in; the scheduler waits for
//     them before it decides (SHOW.play). A card that names a show none of
//     the loaded files knows (a hand tick, seasonal_preview, playSeasonal(id))
//     loads every calendar file: the core cannot tell that show's calendar
//     without them. Not with seasonal: false, reduced motion (unless forced)
//     or a hidden tab, like a show file (LOADER.wanted);
//   - the "what's on today" card: the calendars of the card it reads
//     (todaySource), with reduced motion too (it is text);
//   - the visual editor and the self-test: every calendar file, when opened
//     or run;
//   - the page address: when sf_preview names a show no loaded file knows
//     (URLP_LATER, urlPreviewRead), a Skyfolk card that may request files
//     loads every calendar file for it, as for a pick (CALENDARS.card);
//     nothing is loaded for the address alone.
// In the editor's preview frame a card loads only what the pick it is handed
// needs (framePlay).
// A file that cannot be fetched leaves its holidays out (they do not play,
// one console line); the sky and the everyday shows go on, and it is tried
// again with the show files' gaps (LOADER.waiting). A file of another
// version, or that is not a valid calendar file (not code, another
// calendar's, facts that cannot be read), is refused for the page's life,
// with one console line for each file. The facts that arrive are added to
// SEASONS, all of a file or none (addFacts: a holiday in two calendars
// once), and the page looks again (calendarsArrived, card/20-card.js).
// The one-file build (CALENDARS_INLINE, core/80-seasons.js) carries every
// fact itself: each calendar counts as in, and nothing is requested.
const calendarUrl = (moduleUrl, calendar, attempt = 0) => showUrl(moduleUrl, null, attempt, `${NAMES.calendarFile}${calendar}.js`);
const CALENDARS = {
  facts: new Map(), // calendar → its facts, once its file is in
  gen: 0, // how many files were taken in (what is due is worked out again)
  st: (c) => LOADER.st(`calendar:${c}`),
  // Is this calendar's file in, or refused for good?
  done(c) { return CALENDARS_INLINE || this.facts.has(c) || !!this.st(c).off; },
  // The calendars whose file was asked for and did not come in (missing,
  // waiting for a retry, or refused), in CULTURES' order: their holidays
  // are not known (the editor says so).
  missing() { return CALENDARS_INLINE ? [] : Object.keys(CULTURES).filter((c) => !this.facts.has(c) && (this.st(c).off || this.st(c).fails > 0)); },
  // Load one calendar's file → Promise<true> once its facts are in SEASONS.
  load(c, now = Date.now()) {
    if (CALENDARS_INLINE || this.facts.has(c)) return Promise.resolve(true);
    if (!Object.prototype.hasOwnProperty.call(CULTURES, c)) return Promise.resolve(false);
    const st = this.st(c);
    if (st.off) return Promise.resolve(false);
    if (st.p) return st.p;
    if (LOADER.waiting(st, now)) return Promise.resolve(false);
    const file = `${NAMES.calendarFile}${c}.js`;
    const broken = (why) => {
      st.off = "broken";
      LOADER.once(`broken ${file}`, `${file} is not a valid calendar file (${why}); its holidays stay off until the page is reloaded`);
      return false;
    };
    st.p = LOADER.importFile(st, file, (n) => calendarUrl(LOADER.base, c, n), now, "its holidays are")
      .then((m) => {
        if (!m) return st.off === "broken" ? broken("not valid code") : false; // (missing: importFile said so)
        const want = VERSION + NAMES.stamp;
        if (m.version !== want) {
          st.off = "version";
          LOADER.once(`version ${file}`, `${file} is from version ${m.version}, this card is ${want}: its holidays stay off until the page is reloaded with matching files (a manual install copies every file of the release and bumps ?v=)`);
          return false;
        }
        if (m.calendar !== c) return broken(`it is the file of ${m.calendar}`);
        try {
          addFacts(m.default); // all or nothing
        } catch (e) {
          return broken(e && e.message);
        }
        this.facts.set(c, m.default);
        this.gen++;
        safely(calendarsArrived);
        return true;
      })
      .finally(() => { st.p = null; });
    return st.p;
  },
  // Load these calendars' files → a Promise while one of them is loading,
  // else null (all in, refused, or waiting for a retry).
  need(list, now = Date.now()) {
    const ps = list.filter((c) => !this.done(c)).map((c) => this.load(c, now));
    return list.some((c) => !!this.st(c).p) ? Promise.all(ps) : null;
  },
  // Every calendar file (the editor, the self-test) → a Promise that
  // resolves once none is loading (never rejects).
  all() { return Promise.resolve(this.need(Object.keys(CULTURES))).then(() => undefined, () => undefined); },
  // Are all of them in (or refused)?
  complete() { return Object.keys(CULTURES).every((c) => this.done(c)); },
  // The calendar files a card's config needs (calendarsOf), then every one
  // when it, or the picks given, name a show still unknown (unknownIds) →
  // a Promise while some are loading, else null. Nothing for seasonal: false
  // unless a pick is given.
  forCfg(cfg, picks = []) {
    if (!cfg || (cfg.seasonal === false && !picks.length)) return null;
    const rest = () => (unknownIds(cfg, picks).length ? this.need(Object.keys(CULTURES)) : null);
    const first = this.need(calendarsOf(cfg));
    return first ? first.then(rest) : rest();
  },
  // For a Skyfolk card (o) when it may request files (LOADER.wanted), with
  // the shows the page address names that no loaded file knows (URLP_LATER);
  // in the editor's preview frame only for a pick it is handed (framePlay).
  card(o, picks = []) {
    const p = [...picks, ...URLP_LATER].filter(Boolean);
    return LOADER.wanted(o) && (p.length || !framedPage()) ? this.forCfg(o._config, p) : null;
  },
};

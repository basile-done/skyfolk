// ---------------------------------------------------------------- live self-test loader
// The checks live in skyfolk-selftest.js next to this file and are loaded
// only on demand: ?sf_selftest=1 (or =force) in the dashboard URL, or
// card.runSelfTest(). It gets the internals through __test (below), and the
// page names it looks for through __test.names. The Promise is also kept as
// window.skyfolkSelfTest. (The dev build: skyfolk-dev-selftest.js and
// window.skyfolkDevSelfTest, from NAMES.)
const SELFTEST_API = 6; // 6: CALENDAR.resolveAll (shows that take turns); 5: a show may be listed but not loaded
let selfTestAuto = false;

// Pure: the self-test's URL from this module's own URL (import.meta.url):
// the same folder, and the same query string, so whatever cache tag the
// install added (?v=… from the Marketplace or a manual resource, or any
// other parameter) is carried over and both files are fetched fresh
// together. The hash is dropped. Works for /local/…, /local/community/…,
// /hacsfiles/… and the test server alike.
function selfTestUrl(moduleUrl, file = NAMES.selfTestFile) {
  const me = new URL(moduleUrl), url = new URL(file, me);
  url.search = me.search;
  url.hash = "";
  return url.href;
}

// The show asked for ({ season } or &sf_season=, as the self-test reads it)
// is handed over by its new id when it is an old one (SHOW_ALIASES).
function selfTest(card, options) {
  const o = { ...(options || {}) }, where = typeof location === "object" && location ? location.search + location.hash : "";
  const asked = o.season || decodeURIComponent((/[?&#]sf_season=([\w:-]+)/.exec(where) || [])[1] || "");
  if (asked) { const [id, ...rest] = String(asked).split(":"); o.season = [showId(id), ...rest].join(":"); }
  return (window[NAMES.selfTestGlobal] = import(selfTestUrl(import.meta.url)).then((m) => m.run(card, __test, o)));
}

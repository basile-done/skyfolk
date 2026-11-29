// ---------------------------------------------------------------- live self-test loader
// The checks live in skyfolk-selftest.js next to this file and are loaded
// only on demand: ?sf_selftest=1 (or =force) in the dashboard URL, or
// card.runSelfTest(). It gets the internals through __test (below). The
// Promise is also kept as window.skyfolkSelfTest.
const SELFTEST_API = 4;
let selfTestAuto = false;

// Pure: the self-test's URL from this module's own URL (import.meta.url):
// the same folder, and the same query string, so whatever cache tag the
// install added (?v=… from the Marketplace or a manual resource, or any
// other parameter) is carried over and both files are fetched fresh
// together. The hash is dropped. Works for /local/…, /local/community/…,
// /hacsfiles/… and the test server alike.
function selfTestUrl(moduleUrl) {
  const me = new URL(moduleUrl), url = new URL("skyfolk-selftest.js", me);
  url.search = me.search;
  url.hash = "";
  return url.href;
}

function selfTest(card, options) {
  return (window.skyfolkSelfTest = import(selfTestUrl(import.meta.url)).then((m) => m.run(card, __test, options || {})));
}

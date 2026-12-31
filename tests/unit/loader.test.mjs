// Show files (core/85-loader.js): where a show file is looked for, how a
// failed one is retried, the version check, a broken file, the toolkit a
// show file gets, the helper files a show names (loaded once, shared, with
// the same retries and version check), the preload at the end of a window
// and the release of painted art. The importer is replaced (LOADER.importer), so nothing is
// fetched: a season known only from its facts stands in for a show whose
// file is not loaded yet.
import { test, describe, beforeEach, afterEach, mock } from "node:test";
import assert from "node:assert/strict";
import { T } from "./env.mjs";
import { seasonFiles, namesUsed, coreNames } from "../../dev/build.mjs";
import fs from "node:fs";

const { LOADER, showUrl, helperUrl, SEASONS, DAY } = T;
const ID = "zz-loader";
const FACTS = { id: ID, name: "ZZ", date: ["fixed", 9, 9, 9, 9], parts: { lead: { days: 2 }, day: {}, after: { days: 2 } }, defaultOn: false, snowCaps: false };
const SPEC = (K, extra = {}) => ({ id: ID, name: "ZZ", date: K.DATE.fixed(9, 9), defaultOn: false, snowCaps: false, play: async () => {}, art: {}, selftest: {}, ...extra });
const NOON = (y, m, d) => new Date(y, m - 1, d, 12).getTime();
const WANT = T.VERSION + T.names.stamp;

let calls, warns, realImporter, realWarn;
const fakeImport = (fn) => { LOADER.importer = (url) => { calls.push(url); return fn(url); }; };
const good = (extra) => async () => ({ version: WANT, id: ID, default: (K) => { K.defineSeason(SPEC(K, extra)); } });
beforeEach(() => {
  calls = []; warns = [];
  realImporter = LOADER.importer; realWarn = console.warn;
  console.warn = (...a) => warns.push(a.join(" "));
  SEASONS.push(T.fromFacts(FACTS));
  LOADER.state.delete(ID);
  LOADER.told.clear();
});
afterEach(() => {
  LOADER.importer = realImporter; console.warn = realWarn;
  const i = SEASONS.findIndex((s) => s.id === ID);
  if (i >= 0) SEASONS.splice(i, 1);
  LOADER.state.delete(ID);
  LOADER.state.delete(`helpers:${FAM}`);
  LOADER.helpers.delete(FAM);
  delete T.TOOLKIT.zzHelp;
});
const zz = () => SEASONS.find((s) => s.id === ID);
const FAM = "zz-fam";

describe("show file address", () => {
  test("same folder and query string as the card, for every kind of install; the hash is dropped", () => {
    const cases = [
      ["http://ha:8123/local/community/skyfolk/skyfolk.js?hacstag=1234567", "http://ha:8123/local/community/skyfolk/skyfolk-show-craciun-ro.js?hacstag=1234567"],
      ["http://ha:8123/hacsfiles/skyfolk/skyfolk.js?hacstag=99", "http://ha:8123/hacsfiles/skyfolk/skyfolk-show-craciun-ro.js?hacstag=99"],
      ["http://ha:8123/local/skyfolk/skyfolk.js?v=3", "http://ha:8123/local/skyfolk/skyfolk-show-craciun-ro.js?v=3"],
      ["http://ha:8123/local/skyfolk.js?v=2", "http://ha:8123/local/skyfolk-show-craciun-ro.js?v=2"],
      ["http://127.0.0.1:4000/tests/.build/skyfolk.js", "http://127.0.0.1:4000/tests/.build/skyfolk-show-craciun-ro.js"],
      ["https://x.example/a/b/skyfolk.js?v=1&x=y#frag", "https://x.example/a/b/skyfolk-show-craciun-ro.js?v=1&x=y"],
      ["file:///c:/w/tests/.build/skyfolk.js", "file:///c:/w/tests/.build/skyfolk-show-craciun-ro.js"],
    ];
    for (const [card, want] of cases) assert.equal(showUrl(card, "craciun-ro"), want, card);
  });
  test("a retry adds sf_retry=<n>, keeping the cache tag", () => {
    assert.equal(showUrl("http://ha/local/skyfolk/skyfolk.js?v=3", "paste-ro", 2), "http://ha/local/skyfolk/skyfolk-show-paste-ro.js?v=3&sf_retry=2");
    assert.equal(showUrl("http://ha/local/skyfolk/skyfolk.js", "paste-ro", 1), "http://ha/local/skyfolk/skyfolk-show-paste-ro.js?sf_retry=1");
  });
  test("the loader looks next to the module it is part of", () => {
    assert.equal(LOADER.base, T.url);
    assert.match(showUrl(T.url, "snowman"), /\/skyfolk-show-snowman\.js$/);
  });
});

describe("loading a show file", () => {
  test("loads once: the show's code fills in the season the core knows; two calls share one import", async () => {
    fakeImport(good());
    const s = zz();
    assert.equal(s.loaded, false);
    const [a, b] = await Promise.all([LOADER.load(ID), LOADER.load(ID)]);
    assert.equal(a, true); assert.equal(b, true);
    assert.equal(calls.length, 1);
    assert.equal(zz(), s, "the same season object");
    assert.equal(s.loaded, true);
    assert.equal(typeof s.play, "function");
    assert.equal(await LOADER.load(ID), true);
    assert.equal(calls.length, 1, "not fetched again");
    assert.equal(warns.length, 0);
  });
  test("the toolkit a show file gets has every core name each show uses", async () => {
    const kit = T.kit(), core = coreNames();
    for (const f of seasonFiles()) for (const n of namesUsed(fs.readFileSync(f.file, "utf8"), core)) assert.ok(n in kit, `${f.id} uses ${n}`);
    let got = null;
    fakeImport(async () => ({ version: WANT, default: (K) => { got = K; K.defineSeason(SPEC(K)); } }));
    assert.equal(await LOADER.load(ID), true);
    assert.equal(got.PAL, T.PAL);
    assert.equal(got.DECOR, T.DECOR);
  });
  test("a file of another version is refused: nothing runs, one console line, never asked for again", async () => {
    let ran = false;
    fakeImport(async () => ({ version: "0.0.1", default: () => { ran = true; } }));
    assert.equal(await LOADER.load(ID), false);
    assert.equal(ran, false);
    assert.equal(zz().loaded, false);
    assert.equal(warns.length, 1);
    assert.match(warns[0], /skyfolk-show-zz-loader\.js is from version 0\.0\.1, this card is /);
    assert.equal(await LOADER.load(ID, Date.now() + 864e5 * 3), false);
    assert.equal(calls.length, 1);
    assert.equal(warns.length, 1);
  });
  test("a file that throws while it loads is off for the page, silently", async () => {
    fakeImport(async () => ({ version: WANT, default: () => { throw new Error("boom"); } }));
    assert.equal(await LOADER.load(ID), false);
    assert.equal(LOADER.st(ID).off, "broken");
    assert.equal(await LOADER.load(ID, Date.now() + 864e5 * 3), false);
    assert.equal(calls.length, 1);
    assert.equal(warns.length, 0);
  });
  test("a file that throws after defining its show is not ready either", async () => {
    fakeImport(async () => ({ version: WANT, default: (K) => { K.defineSeason(SPEC(K)); throw new Error("late"); } }));
    assert.equal(await LOADER.load(ID), false);
    assert.equal(LOADER.ready(zz()), false);
  });
  test("a file that defines another show, or none, is broken", async () => {
    fakeImport(async () => ({ version: WANT, default: () => {} }));
    assert.equal(await LOADER.load(ID), false);
    assert.equal(LOADER.st(ID).off, "broken");
    LOADER.state.delete(ID);
    fakeImport(async () => ({ version: WANT, default: (K) => K.defineSeason({ id: "other", date: K.DATE.fixed(1, 1), play() {} }) }));
    assert.equal(await LOADER.load(ID), false);
    assert.equal(T.season("other"), null);
  });
  test("a missing file: skipped, one console line naming it, retried with growing gaps and new addresses, then not until the next day", async () => {
    fakeImport(async () => { throw new TypeError("Failed to fetch dynamically imported module"); });
    const t0 = NOON(2026, 9, 1);
    assert.equal(await LOADER.load(ID, t0), false);
    assert.equal(calls.length, 1);
    assert.doesNotMatch(calls[0], /sf_retry/);
    assert.equal(warns.length, 1);
    assert.match(warns[0], /could not load skyfolk-show-zz-loader\.js/);
    // within the first gap: not asked for
    assert.equal(await LOADER.load(ID, t0 + 30000), false);
    assert.equal(calls.length, 1);
    // gaps of 1, 5 and 15 minutes after the 1st, 2nd and 3rd failure
    let t = t0;
    for (const [gap, n] of [[60000, 1], [5 * 60000, 2], [15 * 60000, 3]]) {
      assert.equal(await LOADER.load(ID, t + gap - 1000), false, `not before ${gap}`);
      assert.equal(calls.length, n);
      t += gap;
      assert.equal(await LOADER.load(ID, t), false);
      assert.equal(calls.length, n + 1);
      assert.match(calls[n], new RegExp(`sf_retry=${n}$`), "a new address each retry");
    }
    // the 4th failure: no more today
    assert.equal(await LOADER.load(ID, t + 3600e3), false);
    assert.equal(calls.length, 4);
    assert.equal(warns.length, 1, "said once");
    // the next day: tried again, and it is there now
    fakeImport(good());
    assert.equal(await LOADER.load(ID, NOON(2026, 9, 2)), true);
    assert.equal(calls.length, 5);
    assert.match(calls[4], /sf_retry=4$/);
  });
  test("an unknown show is not asked for", async () => {
    fakeImport(good());
    assert.equal(await LOADER.load("no-such-show"), false);
    assert.equal(calls.length, 0);
  });
});

describe("helper files", () => {
  // the show names FAM; the helper file gives zzHelp
  const files = (o = {}) => async (url) => {
    if (url.includes(`skyfolk-helpers-${FAM}.js`)) {
      if (o.helper) return o.helper(url);
      return { version: WANT, family: FAM, default: (K) => { o.kit = K; return { zzHelp: (x) => x + 1 }; } };
    }
    const id = url.includes(`${ID}.js`) ? ID : "zz-twin";
    return { version: WANT, id, helpers: [FAM], default: (K) => { o.got = K; K.defineSeason({ ...SPEC(K), id, name: id === ID ? "ZZ" : "ZZ twin" }); } };
  };
  const names = () => calls.map((u) => u.split("/").pop().replace(/\?.*$/, ""));
  test("address: same folder and query string as the card, a retry adds sf_retry=<n>", () => {
    assert.equal(helperUrl("http://ha:8123/local/community/skyfolk/skyfolk.js?hacstag=12#x", "wind"), "http://ha:8123/local/community/skyfolk/skyfolk-helpers-wind.js?hacstag=12");
    assert.equal(helperUrl("http://ha/local/skyfolk/skyfolk.js?v=3", "route", 2), "http://ha/local/skyfolk/skyfolk-helpers-route.js?v=3&sf_retry=2");
    assert.match(helperUrl(T.url, "wind"), /\/skyfolk-helpers-wind\.js$/);
  });
  test("a show's helper file is loaded after its show file and before its code runs, which gets the helpers with the core's names", async () => {
    const o = {};
    fakeImport(files(o));
    assert.equal(await LOADER.load(ID), true);
    assert.deepEqual(names(), [`skyfolk-show-${ID}.js`, `skyfolk-helpers-${FAM}.js`]);
    assert.equal(o.got.zzHelp(1), 2);
    assert.equal(o.got.PAL, T.PAL, "and the core's");
    assert.equal(o.kit.PAL, T.PAL, "the helper file gets the core's toolkit");
    assert.equal(LOADER.helpers.get(FAM).zzHelp, o.got.zzHelp);
    assert.equal(T.TOOLKIT.zzHelp, o.got.zzHelp, "the test toolkit has it too");
    assert.equal(warns.length, 0);
  });
  test("two shows that name the same family share one helper file, loaded once", async () => {
    const TWIN = "zz-twin";
    SEASONS.push(T.fromFacts({ ...FACTS, id: TWIN, name: "ZZ twin" }));
    try {
      const o = {};
      fakeImport(files(o));
      const [a, b] = await Promise.all([LOADER.load(ID), LOADER.load(TWIN)]);
      assert.deepEqual([a, b], [true, true]);
      assert.deepEqual(names().filter((n) => n.startsWith("skyfolk-helpers-")), [`skyfolk-helpers-${FAM}.js`]);
      assert.equal(names().length, 3);
    } finally {
      SEASONS.splice(SEASONS.findIndex((s) => s.id === TWIN), 1);
      LOADER.state.delete(TWIN);
    }
  });
  test("a missing helper file: the show waits (not ready), one console line naming the helper file, the show file is not asked for again; retried with growing gaps", async () => {
    let there = false;
    fakeImport(files({ helper: async (url) => { if (!there) throw new TypeError("Failed to fetch dynamically imported module"); return files()(url); } }));
    const t0 = NOON(2026, 9, 1);
    assert.equal(await LOADER.load(ID, t0), false);
    assert.equal(zz().loaded, false);
    assert.equal(LOADER.ready(zz()), false);
    assert.equal(LOADER.st(ID).off, null, "the show is not off");
    assert.equal(warns.length, 1);
    assert.match(warns[0], /could not load skyfolk-helpers-zz-fam\.js \(next to the card\); the shows that need it are skipped and tried again later/);
    assert.equal(await LOADER.load(ID, t0 + 30000), false, "within the gap: not asked for");
    assert.equal(calls.length, 2);
    there = true;
    assert.equal(await LOADER.load(ID, t0 + 60000), true, "after the gap: here now, and the show runs");
    assert.deepEqual(names(), [`skyfolk-show-${ID}.js`, `skyfolk-helpers-${FAM}.js`, `skyfolk-helpers-${FAM}.js`]);
    assert.match(calls[2], /sf_retry=1$/);
    assert.equal(warns.length, 1);
  });
  test("a helper file of another version: refused, every show that needs it off, one console line, never asked for again", async () => {
    let ran = false;
    fakeImport(files({ helper: async () => ({ version: "0.0.1", family: FAM, default: () => { ran = true; return {}; } }) }));
    assert.equal(await LOADER.load(ID), false);
    assert.equal(ran, false);
    assert.equal(LOADER.st(ID).off, "version");
    assert.equal(warns.length, 1);
    assert.match(warns[0], /skyfolk-helpers-zz-fam\.js is from version 0\.0\.1, this card is /);
    assert.equal(await LOADER.load(ID, Date.now() + 864e5 * 3), false);
    assert.equal(calls.length, 2);
  });
  test("a helper file that throws or gives nothing is off for the page, and so is the show, silently", async () => {
    for (const bad of [() => { throw new Error("boom"); }, () => undefined]) {
      LOADER.state.delete(ID); LOADER.state.delete(`helpers:${FAM}`); calls = [];
      fakeImport(files({ helper: async () => ({ version: WANT, family: FAM, default: bad }) }));
      assert.equal(await LOADER.load(ID), false);
      assert.equal(LOADER.st(`helpers:${FAM}`).off, "broken");
      assert.equal(LOADER.st(ID).off, "broken");
      assert.equal(zz().loaded, false);
      assert.equal(LOADER.helpers.has(FAM), false);
    }
    assert.equal(warns.length, 0);
  });
});

describe("when show files are asked for", () => {
  const owner = (cfg, date) => ({ _config: { seasonal: true, breaks: true, break_minutes: 3, ...cfg }, _date: () => new Date(date) });
  test("nothing with seasonal: false or reduced motion", () => {
    assert.equal(LOADER.wanted(owner({ seasonal: false })), false);
    assert.equal(LOADER.wanted(owner({})), true);
    const mm = window.matchMedia;
    window.matchMedia = () => ({ matches: true });
    try {
      assert.equal(LOADER.wanted(owner({})), false);
    } finally {
      window.matchMedia = mm;
    }
  });
  test("the editor preview's forced motion preloads nothing where the device asks for reduced motion", async () => {
    fakeImport(good());
    const on = { seasons: Object.fromEntries(SEASONS.map((s) => [s.id, s.id === ID])) };
    const mm = window.matchMedia;
    window.matchMedia = () => ({ matches: true });
    T.SHOW.force = true;
    try {
      assert.equal(LOADER.wanted(owner(on, NOON(2026, 9, 6))), true, "the preview's own file may load");
      await LOADER.ahead(owner(on, NOON(2026, 9, 6)));
      assert.equal(calls.length, 0, "no other show's file at the window's end");
    } finally {
      T.SHOW.force = false;
      window.matchMedia = mm;
    }
  });
  // Everyday shows for the tests below: three weather moments of the snow.
  const MOMENTS = ["zz-a", "zz-b", "zz-c"];
  const withMoments = async (run) => {
    for (const id of MOMENTS) SEASONS.push(T.fromFacts({ ...FACTS, id, date: undefined, weather: { family: ["snow"] }, parts: { lead: { days: 0 }, day: {}, after: { days: 0 } } }));
    try {
      await run({ seasons: Object.fromEntries(SEASONS.map((s) => [s.id, MOMENTS.includes(s.id)])) });
    } finally {
      for (const id of MOMENTS) { SEASONS.splice(SEASONS.findIndex((s) => s.id === id), 1); LOADER.state.delete(id); }
    }
  };
  const asked = () => calls.map((u) => /skyfolk-show-([a-z-]+)\.js/.exec(u)[1]);
  const snowy = (cfg) => ({ ...owner(cfg, NOON(2026, 9, 1)), _sc: { family: "snow", condition: "snowy", band: "cold", phase: "afternoon" } });
  test("everyday shows whose weather holds take turns, and only the one whose turn it is is loaded", async () => {
    await withMoments(async (on) => {
      fakeImport(async (url) => { const id = /skyfolk-show-([a-z-]+)\.js/.exec(url)[1]; return { version: WANT, id, default: (K) => { const { date, ...spec } = SPEC(K, { id, name: "ZZ", weather: { family: ["snow"] } }); K.defineSeason(spec); } }; });
      const pick = T.seasonFor(snowy(on));
      assert.ok(MOMENTS.includes(pick.id));
      assert.deepEqual([...pick.turns].sort(), MOMENTS);
      assert.equal(await LOADER.forPick(pick), true);
      assert.deepEqual(asked(), [pick.id]);
      assert.equal(T.seasonFor({ ...snowy(on), _sc: { family: "rain", condition: "rainy", band: "cool", phase: "afternoon" } }), null, "another weather: none of them");
    });
  });
  test("an everyday show whose file does not come: the next ones in turn, one after another", async () => {
    await withMoments(async (on) => {
      fakeImport(async () => { throw new Error("404"); });
      const pick = T.seasonFor(snowy(on));
      assert.equal(await LOADER.forPick(pick), false);
      const k = pick.turns.indexOf(pick.id);
      assert.deepEqual([...new Set(asked())], [...pick.turns.slice(k), ...pick.turns.slice(0, k)]);
    });
  });
  test("at the end of a window in an everyday show's weather: only the one whose turn is next", async () => {
    await withMoments(async (on) => {
      fakeImport(async () => { throw new Error("404"); });
      await LOADER.ahead(snowy(on));
      assert.equal(new Set(asked()).size, 1);
      calls = [];
      await LOADER.ahead(owner(on, NOON(2026, 9, 1)));
      assert.equal(calls.length, 0, "no weather known: none");
    });
  });
  test("at the end of a window: the show due at the next look and the one due after midnight", async () => {
    fakeImport(good());
    const on = { seasons: Object.fromEntries(SEASONS.map((s) => [s.id, s.id === ID])) };
    await LOADER.ahead(owner(on, NOON(2026, 9, 1)));
    assert.equal(calls.length, 0, "a week before its lead-up: nothing");
    await LOADER.ahead(owner(on, NOON(2026, 9, 6)));
    assert.equal(calls.length, 1, "the day before its lead-up: preloaded for after midnight");
    assert.equal(zz().loaded, true);
    await LOADER.ahead(owner({ ...on, seasonal: false }, NOON(2026, 9, 6)));
    assert.equal(calls.length, 1);
  });
  test("shows that take turns: both files preloaded, and neither's art released while one plays", async () => {
    const TWIN = "zz-twin";
    SEASONS.push(T.fromFacts({ ...FACTS, id: TWIN, name: "ZZ twin" }));
    try {
      fakeImport(async (url) => { const id = /skyfolk-show-([a-z-]+)\.js/.exec(url)[1]; return { version: WANT, id, default: (K) => { K.defineSeason({ ...SPEC(K), id, name: id === ID ? "ZZ" : "ZZ twin" }); } }; });
      const on = { seasons: Object.fromEntries(SEASONS.map((s) => [s.id, s.id === ID || s.id === TWIN])) };
      await LOADER.ahead(owner(on, NOON(2026, 9, 6)));
      assert.deepEqual(calls.map((u) => /skyfolk-show-([a-z-]+)\.js/.exec(u)[1]).sort(), [ID, TWIN], "both, for their shared lead-up after midnight");
      const released = [];
      for (const id of [ID, TWIN]) Object.defineProperty(SEASONS.find((s) => s.id === id), "arts", { value: [{ release: () => released.push(id) }], configurable: true });
      await LOADER.ahead(owner(on, NOON(2026, 9, 9)));
      assert.deepEqual(released, [], "the day they share: both kept");
      await LOADER.ahead(owner(on, NOON(2026, 10, 9)));
      assert.deepEqual(released.sort(), [ID, TWIN], "a month later: both let go");
    } finally {
      SEASONS.splice(SEASONS.findIndex((s) => s.id === TWIN), 1);
      LOADER.state.delete(TWIN);
    }
  });
  test("the painted art of a show that is not current is released", () => {
    const released = [];
    const s = zz();
    Object.defineProperty(s, "arts", { value: [{ release: () => released.push("a") }, { release: () => released.push("b") }], configurable: true });
    LOADER.release(new Set([ID]));
    assert.deepEqual(released, []);
    LOADER.release(new Set());
    assert.deepEqual(released, ["a", "b"]);
  });
  test("a show file's lazy art can be released and painted again", () => {
    const art = T.lazyArt({});
    assert.equal(art.painted(), false);
    art();
    assert.equal(art.painted(), true);
    art.release();
    assert.equal(art.painted(), false);
  });
});

describe("shows of this build", () => {
  test("each knows the art its file made (released when the show is not current)", () => {
    for (const s of SEASONS.filter((x) => x.loaded && !x.show)) assert.ok(Array.isArray(s.arts) && s.arts.length >= 1 && s.arts.every((a) => typeof a.release === "function"), s.id);
    assert.ok(!T.season("craciun-ro").arts.includes(T.TOOLKIT.sharedArt), "the core's own art is never released");
  });
  test("the scheduler counts a show as ready only once its code is here and not off", () => {
    assert.equal(LOADER.ready(zz()), false);
    assert.equal(LOADER.ready(T.season("craciun-ro")), true);
  });
});
describe("the scheduler while a show file loads", () => {
  const all = () => Object.fromEntries(SEASONS.map((s) => [s.id, s.id === ID]));
  const owner = (cfg = {}) => ({ _config: { seasonal: true, breaks: true, break_minutes: 3, seasons: all(), ...cfg }, _date: () => new Date(2026, 8, 9, 12) });
  const live = T.SkyfolkCard._live;
  let o, open;
  const deferred = () => { fakeImport(() => new Promise((res) => { open = () => res({ version: WANT, default: (K) => K.defineSeason(SPEC(K)) }); })); };
  beforeEach(() => { o = owner(); live.add(o); open = undefined; deferred(); });
  afterEach(() => { live.delete(o); T.SHOW.stop(); });
  const loading = async () => { for (let i = 0; i < 20 && !open; i++) await new Promise((r) => setImmediate(r)); assert.ok(open, "the file was asked for"); };

  test("stop() while it loads: the look gives up", async () => {
    const pr = T.SHOW.play();
    await loading();
    T.SHOW.stop();
    open();
    assert.equal(await pr, false);
    assert.equal(T.SHOW.run, null);
  });
  test("a newer play() wins; if it does not start, the schedule goes on", async () => {
    const pr = T.SHOW.play();
    await loading();
    assert.equal(T.SHOW.timer, 0);
    assert.equal(await T.SHOW.play("no-such-show", o), false);
    assert.ok(T.SHOW.timer, "a look is armed again");
    open();
    assert.equal(await pr, false);
    assert.equal(T.SHOW.run, null);
  });
  test("the card switched to seasonal: false while it loads: nothing plays", async () => {
    const pr = T.SHOW.play();
    await loading();
    o._config = { ...o._config, seasonal: false };
    open();
    assert.equal(await pr, false);
    assert.equal(T.SHOW.run, null);
  });
  test("the card left the page while it loads (playSeasonal on it): nothing plays", async () => {
    const pr = T.SHOW.play(ID, o);
    await loading();
    live.delete(o);
    open();
    assert.equal(await pr, false);
    assert.equal(T.SHOW.run, null);
  });
  test("the date moved on while it loads: the show is looked for again", async () => {
    const pr = T.SHOW.play();
    await loading();
    o._date = () => new Date(2026, 9, 20, 12); // a month later: nothing due
    open();
    assert.equal(await pr, false);
    assert.equal(T.SHOW.run, null);
    assert.ok(T.SHOW.timer, "the next look is armed");
  });
  test("a hidden tab asks for nothing", async () => {
    document.hidden = true;
    try {
      assert.equal(LOADER.wanted(o), false);
      assert.equal(await T.SHOW.play(ID, o), false);
      assert.equal(open, undefined);
    } finally {
      document.hidden = false;
    }
  });
  test("a file that is not valid code is off for the page, not retried as missing", async () => {
    fakeImport(async () => { throw new SyntaxError("Unexpected token"); });
    assert.equal(await LOADER.load(ID), false);
    assert.equal(LOADER.st(ID).off, "broken");
    assert.equal(warns.length, 0);
    assert.equal(await LOADER.load(ID, Date.now() + 864e5 * 2), false);
    assert.equal(calls.length, 1);
  });
});
// A show whose own code throws while it plays: off for the page, like a file
// that is broken, instead of started again after every pause.
describe("a show that crashes while it plays", () => {
  const all = () => Object.fromEntries(SEASONS.map((s) => [s.id, s.id === ID]));
  const live = T.SkyfolkCard._live;
  let o, plays, act;
  beforeEach(async () => {
    plays = 0;
    act = () => { throw new Error("boom"); };
    fakeImport(good({ play: async (run) => { plays++; return act(run); } }));
    await LOADER.load(ID);
    o = { _config: { seasonal: true, breaks: false, seasons: all() }, _date: () => new Date(2026, 8, 9, 12) };
    live.add(o);
  });
  afterEach(() => { live.delete(o); T.SHOW.stop(); });

  test("ten minutes of looks: played once, one console line with the show and the reason, the looks as far apart as with nothing due", async () => {
    mock.timers.enable({ apis: ["Date", "setTimeout"], now: NOON(2026, 9, 9) });
    try {
      T.SHOW.arm();
      const looks = [];
      const play = T.SHOW.play;
      T.SHOW.play = function (...a) { looks.push(Date.now()); return play.apply(this, a); };
      try {
        for (let t = 0; t < 600; t++) {
          mock.timers.tick(1000);
          for (let i = 0; i < 12; i++) await Promise.resolve();
        }
      } finally { T.SHOW.play = play; }
      assert.equal(plays, 1, "played once");
      assert.ok(looks.length <= 5, `${looks.length} looks`);
      assert.ok(T.SHOW.timer, "the schedule goes on");
      assert.equal(warns.length, 1, warns.join("\n"));
      assert.match(warns[0], /zz-loader.*boom/);
    } finally { T.SHOW.stop(); mock.timers.reset(); }
  });
  test("it stays off for the page, also when asked for by name, and its file is not asked for again", async () => {
    await T.SHOW.play();
    assert.equal(LOADER.st(ID).off, "broken");
    assert.equal(LOADER.ready(zz()), false);
    assert.equal(await T.SHOW.play(ID, o), false);
    assert.equal(await LOADER.load(ID, Date.now() + 864e5 * 3), false);
    assert.equal(plays, 1);
    assert.equal(calls.length, 1);
    assert.equal(warns.length, 1);
  });
  test("an error after the window was stopped (a hidden tab), after its card left the page (a view change) or a scene's own stop (STOP) is no crash", async () => {
    act = (run) => { run.kill(); throw new Error("the stage is gone"); };
    await T.SHOW.play();
    assert.equal(LOADER.st(ID).off, null);
    act = () => { throw T.TOOLKIT.STOP; };
    await T.SHOW.play();
    assert.equal(LOADER.st(ID).off, null);
    act = () => { live.delete(o); throw new Error("measured a card that left the page"); };
    await T.SHOW.play();
    assert.equal(LOADER.st(ID).off, null, "the card left the page");
    assert.equal(plays, 3);
    assert.equal(warns.length, 0);
  });
});
void DAY;

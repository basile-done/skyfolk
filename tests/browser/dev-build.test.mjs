// The dev build next to the release build on one mock dashboard. dev=1 loads
// both modules in every test (as on a real dashboard); what counts is which
// card is placed on the view: (1) only the dev card: it draws normally;
// (2) only the release card: it draws, nothing of the dev build appears;
// (3) both: only the release card draws, the dev card shows its notice.
// Cases 1 and 2 are the two views of the first test (and a view change leaks
// nothing), case 3 the second test; the third runs the dev self-test.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, until } from "./lib/helpers.mjs";

const h = harness();
const REL = { layer: "skyfolk-layer", show: "skyfolk-show", decor: "skyfolk-decor" };
const DEV = { layer: "skyfolk-dev-layer", show: "skyfolk-dev-show", decor: "skyfolk-dev-decor" };
const NOTICE = "Skyfolk (dev) is off: this view also has the release card";

// In-page: what one build has on the page (its ids), and whether a show plays.
const state = (p) => p.evaluate(({ REL, DEV }) => {
  const one = (ids) => {
    const L = document.getElementById(ids.layer), S = document.getElementById(ids.show);
    return {
      layer: !!(L && L.dataset.key), style: !!document.getElementById(`${ids.layer}-style`),
      show: !!S, actors: S ? S.querySelectorAll(":scope > .a").length : 0, decor: !!document.getElementById(ids.decor),
      anim: L && L.querySelector(".l.snow") ? getComputedStyle(L.querySelector(".l.snow")).animationName : null,
    };
  };
  return { rel: one(REL), dev: one(DEV), bg: getComputedStyle(document.documentElement).getPropertyValue("--lovelace-background").trim() };
}, { REL, DEV });
const gone = { layer: false, style: false, show: false, actors: 0, decor: false, anim: null };
const strip = (p, card) => p.evaluate((c) => window[c].shadowRoot.querySelector(".t").textContent, card);

describe("dev build next to the release build", () => {
  h.test("two views: the release card on one, the dev card on the other, each with its own sky and show; switching leaks nothing", async (p) => {
    // view 1: the release card draws, the dev build has nothing on the page
    await until(p, ({ id }) => { const s = document.getElementById(id); return s && s.querySelector(":scope > .a"); }, { id: REL.show }, 10000);
    let s = await state(p);
    assert.ok(s.rel.layer && s.rel.show && s.rel.actors > 0, JSON.stringify(s.rel));
    assert.equal(s.rel.anim, "sf-snow");
    assert.deepEqual(s.dev, gone);
    assert.equal(s.bg, "transparent");

    // view 2: the dev card draws its own; the release card's overlays leave with its view
    await p.evaluate(() => mock.showView(1));
    await until(p, ({ dev, rel }) => {
      const S = document.getElementById(dev.show);
      return S && S.querySelector(":scope > .a") && !document.getElementById(rel.layer) && !document.getElementById(rel.show) && !document.getElementById(rel.decor);
    }, { dev: DEV, rel: REL }, 15000);
    s = await state(p);
    assert.ok(s.dev.layer && s.dev.style && s.dev.show && s.dev.actors > 0, JSON.stringify(s.dev));
    assert.equal(s.dev.anim, "sf-dev-snow", "its own keyframes");
    assert.deepEqual(s.rel, gone);
    assert.equal(s.bg, "transparent");
    assert.equal(await strip(p, "wbView2"), "Snowy", "the dev strip shows the weather, not the notice");
    assert.equal(await p.evaluate(() => window.skyfolkDevSelfTest), undefined);

    // back to view 1: the release sky and a show again; nothing of the dev build
    // is left, and its teardown leaves the view background to the release sky
    await p.evaluate(() => mock.showView(0));
    await until(p, ({ dev, rel }) => document.getElementById(rel.layer) && !document.getElementById(dev.layer) && !document.getElementById(`${dev.layer}-style`), { dev: DEV, rel: REL }, 5000);
    await p.waitForTimeout(500); // past the 300 ms teardown grace of the dev card
    assert.equal(await p.evaluate(() => wb.playSeasonal("christmas:day") && true), true);
    await until(p, ({ id }) => { const s = document.getElementById(id); return s && s.querySelector(":scope > .a"); }, { id: REL.show }, 10000);
    s = await state(p);
    assert.ok(s.rel.layer && s.rel.show, JSON.stringify(s.rel));
    assert.deepEqual(s.dev, gone);
    assert.equal(s.bg, "transparent", "the dev card's teardown did not reset the view background under the release sky");
    assert.equal(await p.evaluate(() => sfDevTest.SkyfolkCard._live.size), 0);
  }, { cfg: XMAS, query: { dev: "1", view2: "skyfolk-card-dev" }, timeout: 90000 });

  h.test("one view: the dev card draws nothing and shows the notice; the release card works normally; re-checked when the view changes", async (p) => {
    // From the start and for a few seconds: no dev element, the notice in the dev strip.
    const r = await p.evaluate(async ({ dev }) => {
      const seen = new Set();
      const look = () => { for (const id of [dev.layer, `${dev.layer}-style`, dev.show, dev.decor]) if (document.getElementById(id)) seen.add(id); };
      const obs = new MutationObserver(look);
      obs.observe(document.body, { childList: true, subtree: true });
      look();
      await T.until(() => { const s = document.getElementById("skyfolk-show"); return s && s.querySelector(":scope > .a"); }, 10000);
      await T.sleep(3000);
      obs.disconnect();
      return {
        seen: [...seen], off: wb2._off, live: sfDevTest.SkyfolkCard._live.size, run: !!sfDevTest.SHOW.run, timer: sfDevTest.SHOW.timer,
        played: await wb2.playSeasonal("christmas:day"), relLive: sfTest.SkyfolkCard._live.size,
      };
    }, { dev: DEV });
    assert.deepEqual(r, { seen: [], off: true, live: 0, run: false, timer: 0, played: false, relLive: 1 });
    assert.equal(await strip(p, "wb2"), NOTICE);
    assert.equal(await strip(p, "wb"), "Snowy", "the release strip is untouched");
    let s = await state(p);
    assert.ok(s.rel.layer && s.rel.show && s.rel.actors > 0, JSON.stringify(s.rel));
    assert.deepEqual(s.dev, gone);
    assert.equal(s.bg, "transparent");

    // The release card leaves the view (edit mode): the dev card starts drawing.
    await p.evaluate(() => wb.closest("hui-card").remove());
    await until(p, ({ dev, rel }) => { const L = document.getElementById(dev.layer); return L && L.dataset.key && !document.getElementById(rel.layer) && !document.getElementById(rel.show); }, { dev: DEV, rel: REL }, 5000);
    assert.equal(await strip(p, "wb2"), "Snowy");
    s = await state(p);
    assert.equal(s.bg, "transparent");
    assert.equal(s.dev.anim, "sf-dev-snow");

    // A release card is added to the view again: the dev card stops and leaves
    // the page to it; the release card draws as usual.
    await p.evaluate(() => mock.addCard());
    await until(p, ({ dev, rel }) => document.getElementById(rel.layer) && !document.getElementById(dev.layer) && !document.getElementById(dev.show) && !document.getElementById(dev.decor), { dev: DEV, rel: REL }, 5000);
    assert.equal(await strip(p, "wb2"), NOTICE);
    await p.waitForTimeout(500);
    s = await state(p);
    assert.ok(s.rel.layer, JSON.stringify(s.rel));
    assert.deepEqual(s.dev, gone);
    assert.equal(s.bg, "transparent", "the dev card's teardown left the view background to the release sky");
  }, { cfg: XMAS, query: { dev: "1", tag2: "skyfolk-card-dev" }, timeout: 90000 });
  h.test("the dev self-test (?sf_selftest=1 on a view with only the dev card, both modules loaded): its own file, global and panel, all PASS, the release build untouched", async (p) => {
    await until(p, () => !!window.skyfolkDevSelfTest, null, 10000);
    const rep = await p.evaluate(() => window.skyfolkDevSelfTest);
    assert.deepEqual(rep.checks.filter((c) => c.status !== "PASS").map((c) => `${c.id}: ${c.status} ${c.detail}`), []);
    assert.equal(rep.ok, true);
    assert.equal(rep.season, "christmas");
    assert.match(rep.checks.find((c) => c.id === "module").detail, /skyfolk-dev\.js\?v=test; Skyfolk \(dev\) \d+\.\d+\.\d+\+/);
    assert.match(rep.checks.find((c) => c.id === "layer").detail, /\(\d+ layers/);
    const r = await p.evaluate(() => ({
      loaded: performance.getEntriesByType("resource").map((e) => new URL(e.name).pathname).filter((x) => /selftest/.test(x)),
      release: window.skyfolkSelfTest, relPanel: !!document.getElementById("sf-selftest-panel"),
      panel: document.getElementById("sf-dev-selftest-panel")?.querySelector("b").textContent,
      relIds: ["skyfolk-layer", "skyfolk-show", "skyfolk-decor"].filter((id) => document.getElementById(id)),
    }));
    assert.deepEqual(r, { loaded: ["/tests/.build/dev/skyfolk-dev-selftest.js"], release: undefined, relPanel: false, panel: "Skyfolk (dev) self-test: all good", relIds: [] });
  }, { query: { dev: "1", tag: "skyfolk-card-dev", sf_selftest: "1", sf_season: "christmas" }, timeout: 180000 });
});

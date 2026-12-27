// The dev build next to the release build on one mock dashboard. dev=1 loads
// both modules in every test (as on a real dashboard); what counts is which
// card is placed on the view: (1) only the dev card: it draws normally;
// (2) only the release card: it draws, nothing of the dev build appears;
// (3) both: only the release card draws, the dev card shows its notice.
// Cases 1 and 2 are the two views of the first test (and a view change leaks
// nothing), case 3 the second and third tests (the release card there from
// the start, or arriving within the dev card's 300 ms check); then a drawing
// dev card attached again keeps its sky, and the dev self-test.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, SOON, LATER, until } from "./lib/helpers.mjs";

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
// An init script (runs before the mock attaches any card): window.__devSeen
// collects every dev id that is ever added to the page, even for a moment.
const watchDev = (dev) => {
  const ids = [dev.layer, `${dev.layer}-style`, dev.show, dev.decor], seen = (window.__devSeen = new Set());
  const look = (n) => {
    if (n.nodeType !== 1) return;
    if (ids.includes(n.id)) seen.add(n.id);
    for (const id of ids) if (n.querySelector(`#${id}`)) seen.add(id);
  };
  new MutationObserver((ms) => { for (const m of ms) m.addedNodes.forEach(look); }).observe(document, { childList: true, subtree: true });
};

describe("dev build next to the release build", () => {
  h.test("two views: the release card on one, the dev card on the other, each with its own sky and show; switching leaks nothing", async (p) => {
    // view 1: the release card draws, the dev build has nothing on the page
    await until(p, ({ id }) => { const s = document.getElementById(id); return s && s.querySelector(":scope > .a"); }, { id: REL.show }, LATER);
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
    await until(p, ({ dev, rel }) => document.getElementById(rel.layer) && !document.getElementById(dev.layer) && !document.getElementById(`${dev.layer}-style`), { dev: DEV, rel: REL }, SOON);
    await p.evaluate(() => T.sleep(500)); // past the 300 ms teardown grace of the dev card (a page timer: it fires after the grace's, however slow the page)
    // A window of the release card starts at once (playSeasonal sets SHOW.run before it resolves).
    assert.deepEqual(await p.evaluate(() => { wb.playSeasonal("craciun-ro:day:1"); const r = sfTest.SHOW.run; return r && [r.owner === wb, r.pick.season.id]; }), [true, "craciun-ro"]);
    await until(p, ({ id }) => { const s = document.getElementById(id); return s && s.querySelector(":scope > .a"); }, { id: REL.show }, LATER);
    s = await state(p);
    assert.ok(s.rel.layer && s.rel.show, JSON.stringify(s.rel));
    assert.deepEqual(s.dev, gone);
    assert.equal(s.bg, "transparent", "the dev card's teardown did not reset the view background under the release sky");
    assert.equal(await p.evaluate(() => sfDevTest.SkyfolkCard._live.size), 0);
  }, { cfg: XMAS, query: { dev: "1", view2: "skyfolk-card-dev" }, timeout: 90000 });

  h.test("one view: the dev card draws nothing and shows the notice; the release card works normally; re-checked when the view changes", async (p) => {
    // From the start (the observer runs before the cards attach) and for a few
    // seconds: no dev element, the notice in the dev strip.
    const r = await p.evaluate(async () => {
      await T.until(() => { const s = document.getElementById("skyfolk-show"); return s && s.querySelector(":scope > .a"); }, 10000);
      await T.sleep(3000);
      return {
        seen: [...window.__devSeen], off: wb2._off, live: sfDevTest.SkyfolkCard._live.size, run: !!sfDevTest.SHOW.run, timer: sfDevTest.SHOW.timer,
        played: await wb2.playSeasonal("craciun-ro:day:1"), relLive: sfTest.SkyfolkCard._live.size,
      };
    });
    assert.deepEqual(r, { seen: [], off: true, live: 0, run: false, timer: 0, played: false, relLive: 1 });
    assert.equal(await strip(p, "wb2"), NOTICE);
    assert.equal(await strip(p, "wb"), "Snowy", "the release strip is untouched");
    let s = await state(p);
    assert.ok(s.rel.layer && s.rel.show && s.rel.actors > 0, JSON.stringify(s.rel));
    assert.deepEqual(s.dev, gone);
    assert.equal(s.bg, "transparent");

    // The release card leaves the view (edit mode): the dev card starts drawing.
    await p.evaluate(() => wb.closest("hui-card").remove());
    await until(p, ({ dev, rel }) => { const L = document.getElementById(dev.layer); return L && L.dataset.key && !document.getElementById(rel.layer) && !document.getElementById(rel.show); }, { dev: DEV, rel: REL }, SOON);
    assert.equal(await strip(p, "wb2"), "Snowy");
    s = await state(p);
    assert.equal(s.bg, "transparent");
    assert.equal(s.dev.anim, "sf-dev-snow");

    // A release card is added to the view again: the dev card stops and leaves
    // the page to it; the release card draws as usual.
    await p.evaluate(() => mock.addCard());
    await until(p, ({ dev, rel }) => document.getElementById(rel.layer) && !document.getElementById(dev.layer) && !document.getElementById(dev.show) && !document.getElementById(dev.decor), { dev: DEV, rel: REL }, SOON);
    assert.equal(await strip(p, "wb2"), NOTICE);
    await p.evaluate(() => T.sleep(500)); // past the dev card's teardown grace, on the page's own timers
    s = await state(p);
    assert.ok(s.rel.layer, JSON.stringify(s.rel));
    assert.deepEqual(s.dev, gone);
    assert.equal(s.bg, "transparent", "the dev card's teardown left the view background to the release sky");
  }, { cfg: XMAS, query: { dev: "1", tag2: "skyfolk-card-dev" }, init: watchDev, initArg: DEV, timeout: 90000 });

  h.test("the dev card attached first, a release card arriving on its view within 300 ms: no dev element ever appears", async (p) => {
    // View 2 (not attached yet) has only the dev card. Show it, then add a
    // release card to it 150 ms later, before the dev card's settle check.
    const r = await p.evaluate(async () => {
      const v = mock.views[1];
      mock.showView(1);
      const attached = wbView2.isConnected && wbView2._off === "wait";
      await T.sleep(150);
      const c = document.createElement("skyfolk-card");
      c.setConfig({ entity: "weather.home", ...JSON.parse(new URLSearchParams(location.search).get("cfg")) });
      c.hass = mock.hass;
      const hc = document.createElement("hui-card");
      hc.appendChild(c);
      v.first.appendChild(hc);
      await T.until(() => wbView2._off === true && document.getElementById("skyfolk-layer"), 5000);
      await T.until(() => { const s = document.getElementById("skyfolk-show"); return s && s.querySelector(":scope > .a"); }, 15000);
      await T.sleep(1500); // past more of the dev card's checks
      return { attached, seen: [...window.__devSeen], off: wbView2._off, live: sfDevTest.SkyfolkCard._live.size, relLive: sfTest.SkyfolkCard._live.size };
    });
    assert.deepEqual(r, { attached: true, seen: [], off: true, live: 0, relLive: 1 });
    assert.equal(await strip(p, "wbView2"), NOTICE);
  }, { cfg: XMAS, query: { dev: "1", view2: "skyfolk-card-dev" }, init: watchDev, initArg: DEV, timeout: 90000 });

  h.test("a drawing dev card attached again (moved, a view re-render, edit mode) keeps its sky: the same layer node, no teardown", async (p) => {
    await until(p, ({ dev }) => { const L = document.getElementById(dev.layer); return L && L.dataset.key && wb._off === false; }, { dev: DEV }, 10000);
    const r = await p.evaluate(async ({ dev }) => {
      const L = document.getElementById(dev.layer), St = document.getElementById(`${dev.layer}-style`), removed = [];
      const obs = new MutationObserver((ms) => { for (const m of ms) m.removedNodes.forEach((n) => [dev.layer, `${dev.layer}-style`].includes(n.id) && removed.push(n.id)); });
      obs.observe(document, { childList: true, subtree: true });
      const hc = wb.closest("hui-card"), parent = hc.parentNode;
      // A timer set after the re-attach, with the same 300 ms as the card's
      // teardown timer, fires after it: past the teardown when it resolves.
      const pastTeardown = () => new Promise((res) => setTimeout(res, 300));
      // moved: detached and attached in one go
      parent.appendChild(hc);
      const moved = { live: sfDevTest.SkyfolkCard._live.has(wb), off: wb._off };
      await pastTeardown();
      // edit mode or a view re-render: detached, attached again a moment later
      hc.remove();
      await T.sleep(50);
      parent.appendChild(hc);
      await pastTeardown();
      obs.disconnect();
      return { moved, same: document.getElementById(dev.layer) === L && L.isConnected && !!L.dataset.key, style: document.getElementById(`${dev.layer}-style`) === St, removed, live: sfDevTest.SkyfolkCard._live.size, off: wb._off };
    }, { dev: DEV });
    assert.deepEqual(r, { moved: { live: true, off: false }, same: true, style: true, removed: [], live: 1, off: false });
  }, { cfg: XMAS, query: { dev: "1", tag: "skyfolk-card-dev" }, timeout: 60000 });
  h.test("the dev self-test (?sf_selftest=1 on a view with only the dev card, both modules loaded): its own file, global and panel, all PASS, the release build untouched", async (p) => {
    await until(p, () => !!window.skyfolkDevSelfTest, null, 10000);
    const rep = await p.evaluate(() => window.skyfolkDevSelfTest);
    assert.deepEqual(rep.checks.filter((c) => c.status !== "PASS").map((c) => `${c.id}: ${c.status} ${c.detail}`), []);
    assert.equal(rep.ok, true);
    assert.equal(rep.season, "craciun-ro");
    assert.match(rep.checks.find((c) => c.id === "module").detail, /skyfolk-dev\.js\?v=test; Skyfolk \(dev\) \d+\.\d+\.\d+(-beta\.\d+)?\+/);
    assert.match(rep.checks.find((c) => c.id === "layer").detail, /\(\d+ layers/);
    const r = await p.evaluate(() => ({
      loaded: performance.getEntriesByType("resource").map((e) => new URL(e.name).pathname).filter((x) => /selftest/.test(x)),
      release: window.skyfolkSelfTest, relPanel: !!document.getElementById("sf-selftest-panel"),
      panel: document.getElementById("sf-dev-selftest-panel")?.querySelector("b").textContent,
      relIds: ["skyfolk-layer", "skyfolk-show", "skyfolk-decor"].filter((id) => document.getElementById(id)),
    }));
    assert.deepEqual(r, { loaded: ["/tests/.build/dev/skyfolk-dev-selftest.js"], release: undefined, relPanel: false, panel: "Skyfolk (dev) self-test: all good", relIds: [] });
  }, { query: { dev: "1", tag: "skyfolk-card-dev", sf_selftest: "1", sf_season: "craciun-ro" }, timeout: 180000 });
});

// The live self-test under the conditions found on the real dashboard
// (HA 2026.11.2, desktop Chrome), reproduced in the mock:
//   1. a classic scrollbar: innerWidth is wider than the layout viewport the
//      fixed sky layer covers (documentElement.clientWidth);
//   2. scroll events delivered late (a throttled background window) or not at
//      all: the self-test waits for the event, and SKIPs when none comes;
//   3. the more-info dialog closes only through history.back() (the URL
//      carries more-info-entity-id), not with an entity-less hass-more-info;
//   4. HA's own popstate listener while a dialog is open is not the card's:
//      the listener check counts only the card's listeners.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";

const h = harness({ scrollbars: true }); // classic scrollbars, as on a desktop with a mouse
const statuses = (rep) => Object.fromEntries(rep.checks.map((c) => [c.id, c.status]));
const failures = (rep) => rep.checks.filter((c) => c.status !== "PASS").map((c) => `${c.id}: ${c.status} ${c.detail}`);
const detail = (rep, id) => rep.checks.find((c) => c.id === id).detail;

describe("self-test on real-HA conditions", () => {
  h.test("classic 10 px scrollbar: the layer covers the layout viewport (clientWidth), so layer, sky and vars PASS", async (p) => {
    const vp = await p.evaluate(() => [innerWidth, document.documentElement.clientWidth, Math.round(T.layer().getBoundingClientRect().width)]);
    assert.equal(vp[0] - vp[1], 10, `innerWidth ${vp[0]}, clientWidth ${vp[1]}: the mock has a 10 px scrollbar`);
    assert.equal(vp[2], vp[1], "the fixed layer is as wide as clientWidth");
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    const st = statuses(rep);
    for (const id of ["layer", "sky", "vars"]) assert.equal(st[id], "PASS", `${id}: ${detail(rep, id)}`);
    assert.match(detail(rep, "layer"), new RegExp(`${vp[1]}×`));
    assert.equal(rep.ok, true, failures(rep).join("\n"));
  }, { mode: "window", reduced: true, query: { scrollbar: "classic" }, timeout: 90000 });

  h.test("scroll events arrive 1 s late: the self-test waits for them; every check PASSES", async (p) => {
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    assert.deepEqual(failures(rep), []);
    assert.match(detail(rep, "scroll"), /hidden, back with \d+ caps aligned; position restored/);
    assert.match(detail(rep, "hop"), /gone after a 40 px scroll/);
    assert.equal(await p.evaluate(() => scroller().scrollTop), 0, "scroll position restored");
  }, { mode: "inner", query: { scrolldelay: "1000" }, timeout: 180000 });

  h.test("no scroll events at all (background tab): the scroll-based checks SKIP with a note, nothing FAILS", async (p) => {
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    const st = statuses(rep);
    assert.equal(st.scroll, "SKIP");
    assert.equal(detail(rep, "scroll"), "page did not deliver scroll events (background tab?)");
    assert.equal(st.hop, "SKIP");
    assert.equal(detail(rep, "hop"), "page did not deliver scroll events (background tab?)");
    assert.equal(st.return, "SKIP", "needs hop");
    assert.equal(rep.summary.fail, 0, failures(rep).join("\n"));
    assert.equal(await p.evaluate(() => scroller().scrollTop), 0, "scroll position restored");
  }, { mode: "window", query: { scrolldelay: "never" }, timeout: 180000 });

  h.test("HA 2026.11 dialog: an entity-less hass-more-info does not close it, history.back() does; the URL is restored", async (p) => {
    const r = await p.evaluate(async () => {
      wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: "weather.home" } }));
      const url = new URLSearchParams(location.search).get("more-info-entity-id");
      wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: null } }));
      await T.sleep(300);
      const stillOpen = !!mock.dialog();
      const seen = [];
      for (const t of ["popstate", "wa-after-hide", "closed", "dialog-closed"]) window.addEventListener(t, () => seen.push(t));
      history.back();
      await T.until(() => !mock.dialog(), 10000);
      return { url, stillOpen, closed: !mock.dialog(), seen, urlAfter: new URLSearchParams(location.search).has("more-info-entity-id") };
    });
    assert.deepEqual(r, { url: "weather.home", stillOpen: true, closed: true, seen: ["popstate", "wa-after-hide", "closed", "dialog-closed"], urlAfter: false });
  }, { mode: "window", cfg: { seasonal: false } });

  h.test("a dialog nothing can close: the dialog check FAILS clearly, the listener check counts only the card's (HA's popstate listener is not one)", async (p) => {
    const rep = await p.evaluate(() => wb.runSelfTest({ panel: false, season: "craciun-ro" }));
    const st = statuses(rep);
    assert.equal(st.dialog, "FAIL");
    assert.match(detail(rep, "dialog"), /did not close: close it by hand/);
    assert.equal(st.cleanup, "PASS", detail(rep, "cleanup"));
    assert.match(detail(rep, "cleanup"), /card listeners added and all removed/);
    const r = await p.evaluate(() => ({ dialog: !!mock.dialog(), run: __count_by("run"), haPop: [...__L].filter((e) => e.t === window && e.type === "popstate" && e.fn.name === "onPop").length }));
    assert.equal(r.dialog, true, "the stuck dialog is still open (it cannot be closed from outside)");
    assert.equal(r.run, 0, "no show listener left with the dialog open");
    assert.ok(r.haPop >= 1, "the mock's HA popstate listener is attached");
    await p.evaluate(() => mock.forceClose());
  }, { mode: "inner", query: { dialog: "stuck" }, timeout: 180000 });
});

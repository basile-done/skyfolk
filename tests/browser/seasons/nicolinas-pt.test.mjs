// Nicolinas on the mock dashboard: the oxen and the pine on its cart with
// massed drums, the pine garlanded lying and then raised, call and answer on
// two cards, the prank pile, the embers, the scroll that is too long, the
// apple on the lance, the lance on the rail and the ball, no umbrella on a
// drummer in rain, a stroll without cards, and its real dates switched on.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "nicolinas-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
// 2026 is even: the secret night is day 3 (2 December), the ribbons day 4.
const cfg = (pv, wx) => ({ ...ON, seasonal_preview: pv, preview: { date: "2026-06-01", temperature: 8, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__box = (id) => T.decor(id)[0] || null;
  window.__frame = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth); };
  window.__angle = () => { const w = __box("pine") && __box("pine").querySelector(".nic-pw"); if (!w) return null; const m = new DOMMatrixReadOnly(getComputedStyle(w).transform); return Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI); };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // every drum mark as it appears, with the kind of the nearest actor
  window.__marks = [];
  new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => {
    if (!n.classList || !n.classList.contains("nic-beat")) return;
    const r = __rect(n), x = (r.left + r.right) / 2;
    let best = null, dist = Infinity;
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) { const q = __rect(a), d = Math.abs((q.left + q.right) / 2 - x); if (d < dist) { dist = d; best = a.dataset.sfActor; } }
    __marks.push(best);
  }))).observe(document.querySelector("#skyfolk-show") || document.body, { childList: true, subtree: true });
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Nicolinas", () => {
  h.test("29 Nov, evening: the oxen and the pine on its cart cross together, the cart behind; massed drums on the cards; no pine on a card", async (p) => {
    await install(p);
    await until(p, () => __seen("team").length === 1 && __seen("pinecart").length === 1, null, 30000);
    const r = await p.evaluate(() => {
      const t = __rect(__seen("team")[0]), c = __rect(__seen("pinecart")[0]), dir = sfTest.SHOW.run.nic.side;
      return { behind: dir > 0 ? c.left < t.left : c.left > t.left, pine: !!__box("pine") };
    });
    assert.ok(r.behind, "the cart rides behind the team");
    assert.equal(r.pine, false);
    await until(p, () => __seen("drummer").length >= 3, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("29 Nov, morning: the pine lies on its trestles; the students garland it", async (p) => {
    await install(p);
    await until(p, () => __angle() === 90, null, 15000);
    await until(p, () => __seen("nicolino").length >= 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "morning", rising: true }), timeout: 60000 });

  h.test("30 Nov, morning: the pine goes up, and stays up for the next pass", async (p) => {
    await install(p);
    await until(p, () => __angle() === 90, null, 15000);
    await until(p, () => __angle() === 0 && sfTest.SHOW.run.nic.raised, null, 60000);
    await until(p, () => sfTest.SHOW.run.nic.i >= 2, null, 60000);
    assert.equal(await p.evaluate(() => __angle()), 0);
    assert.equal(await p.evaluate(() => [...__box("pine").querySelectorAll("img")].filter((i) => !i.closest(".nic-pw")).length), 0, "no trestle under the upright pine");
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "morning", rising: true }), timeout: 150000 });

  h.test("1 Dec, afternoon: two drummers call and answer", async (p) => {
    await install(p);
    await until(p, () => __seen("drummer").length === 2, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`, { condition: "sunny", phase: "afternoon" }), timeout: 60000 });

  h.test("the secret night's morning: the pile by the pine", async (p) => {
    await install(p);
    await until(p, () => !!__box("pile"), null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day:3`, { condition: "sunny", phase: "morning", rising: true }), timeout: 60000 });

  h.test("the secret night, small hours: two nicolinos tiptoe past a drummer already asleep", async (p) => {
    await install(p);
    await until(p, () => __seen("nicolino").length === 2 && __seen("drummer").length === 1, null, 40000);
    await until(p, () => !__box("pile") && document.querySelector("#skyfolk-show .nic-zed") && __seen("nicolino").length === 2, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day:3`, { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("4 Dec, dusk: the pan of embers glows; nothing in it fades faster than a second", async (p) => {
    await install(p);
    await until(p, () => { const b = __box("brasa"), g = b && b.querySelector(".ember-g"); return g && +getComputedStyle(g).opacity > 0.5 && g.querySelector(".glow"); }, null, 20000);
    const fast = await p.evaluate(() => document.getAnimations().map((a) => {
      const k = a.effect && a.effect.getKeyframes ? a.effect.getKeyframes() : [];
      const t = a.effect && a.effect.target;
      return k.some((f) => f.opacity != null) && a.effect.getTiming().duration < 1000 && t && t.closest && t.closest('[data-sf-decor="brasa"]') && !t.matches("[data-sf-decor]") ? `${t.className || t.tagName} ${a.effect.getTiming().duration}` : null;
    }).filter(Boolean));
    assert.deepEqual(fast, []);
  }, { mode: "window", cfg: cfg(`${ID}:day:5`, { condition: "clear-night", phase: "dusk" }), timeout: 60000 });

  h.test("5 Dec, afternoon: the scroll runs past the house's foot, then rolls up again", async (p) => {
    await install(p);
    await until(p, () => !!__box("casa"), null, 15000);
    const foot = () => p.evaluate(() => { const b = __box("casa"), s = b.querySelector(".nic-si"); return Math.round(s.getBoundingClientRect().bottom - (b.getBoundingClientRect().top + 84)); });
    await until(p, () => { const b = __box("casa"), s = b && b.querySelector(".nic-si"); return s && s.getBoundingClientRect().bottom > b.getBoundingClientRect().top + 84; }, null, 40000);
    await until(p, () => { const b = __box("casa"), s = b && b.querySelector(".nic-si"); return s && s.getBoundingClientRect().bottom < b.getBoundingClientRect().top + 60; }, null, 40000);
    assert.ok((await foot()) < 0);
  }, { mode: "window", cfg: cfg(`${ID}:day:6`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("6 Dec, afternoon: the girl on the balcony; the apple on the lance comes back a parcel", async (p) => {
    await install(p);
    await until(p, () => !!(__box("casa") && __box("casa").querySelector(".nic-fig")), null, 15000);
    await until(p, () => __seen("nicolino").some((a) => a.querySelector('[data-look="lanca"]') && __frame(a.querySelector('[data-look="tip"] img')) === 0), null, 40000);
    await until(p, () => __seen("nicolino").some((a) => __frame(a.querySelector('[data-look="tip"] img')) >= 1), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day:7`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("7 Dec, dusk: the lance on the rail; the pair dance on the house's card", async (p) => {
    await install(p);
    await until(p, () => !!(__box("casa") && __box("casa").querySelector(".nic-rl")), null, 15000);
    await until(p, () => {
      const n = __seen("nicolino")[0], m = __seen("moca")[0];
      return n && m && Math.abs(__rect(n).bottom - __rect(m).bottom) < 8;
    }, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day:8`, { condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  h.test("rain, 29 Nov at dusk: no drummer under an umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("drummer").length >= 3, null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="drummer"] [data-look="umbrella"]').length), 0);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show .pt")].some((e) => getComputedStyle(e).backgroundColor === "rgb(90, 143, 214)"), null, 30000); // a stroke throws a splash
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "dusk" }), timeout: 60000 });

  h.test("6 Dec, morning: only the drummers throw drum marks", async (p) => {
    await install(p);
    await until(p, () => __seen("nicolino").length >= 1, null, 30000);
    await until(p, () => __marks.length >= 4, null, 40000);
    assert.deepEqual(await p.evaluate(() => [...new Set(__marks)]), ["drummer"]);
  }, { mode: "window", cfg: cfg(`${ID}:day:7`, { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("a 390 px phone, 1 Dec at dusk: the three drummers by the pine stand apart", async (p) => {
    await install(p);
    await until(p, () => {
      const run = sfTest.SHOW.run, M = run && run.nic && sfTest.SHOW.run.nic && window.__seen("drummer");
      if (!M || M.length !== 3) return false;
      const xs = M.map((a) => { const r = __rect(a); return (r.left + r.right) / 2; }).sort((a, b) => a - b);
      window.__xs = window.__xs || [];
      window.__xs.push(xs.join());
      const n = window.__xs.length;
      return n > 8 && window.__xs[n - 1] === window.__xs[n - 8];
    }, null, 60000);
    const xs = await p.evaluate(() => window.__xs[window.__xs.length - 1].split(",").map(Number));
    for (let k = 1; k < xs.length; k++) assert.ok(xs[k] - xs[k - 1] >= 14, `apart: ${xs}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day:2`, { condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  h.test("one usable card: 5 Dec plays two passes, with or without room for the house", async (p) => {
    await install(p);
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.nic && r.nic.i >= 3); }, null, 120000);
  }, { mode: "window", cfg: cfg(`${ID}:day:6`, { condition: "sunny", phase: "afternoon" }), query: { sections: "1", tiles: "1", stack: "0" }, timeout: 150000 });

  h.test("no cards: 6 Dec plays along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("drummer").length >= 1 && __seen("nicolino").length >= 1, null, 20000);
    await until(p, () => sfTest.SHOW.run.nic.i >= 2, null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:day:7`, { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  for (const [date, want] of [["2027-11-29", 0], ["2027-12-07", 8]]) h.test(`on its real dates, switched on: ${date}`, async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "nicolinas-pt"); }, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day", want]);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("8 December 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "nicolinas-pt") || document.querySelector('#skyfolk-show [data-sf-actor="drummer"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-08", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

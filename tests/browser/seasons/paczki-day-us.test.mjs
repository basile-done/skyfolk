// Pączki Day on the mock dashboard: the line and the coat at dawn, the box
// in the morning, the table in the afternoon, at dusk and at night, the
// weather's rows, the screen with no wide card, a scene stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "paczki-day-us";
const cfg = (wx) => ({ ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } }, seasonal_preview: `${ID}:day`, preview: { date: "2027-02-09", temperature: 7, condition: "sunny", ...wx } });
const demo = (wx, more) => ({ mode: "window", cfg: cfg(wx), query: { demo: "home" }, viewport: PHONE, timeout: 150000, ...more });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("paczki-day-us").internals;
  window.__I = I;
  window.__a = (who, kind) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${kind ? `="${kind}"` : ""}]`)].filter((e) => (!who || e.dataset.who === who) && +getComputedStyle(e).opacity > 0.9);
  window.__f = (e) => { const i = e.querySelector("img.st"); return i ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / parseFloat(e.style.width)) : -1; };
  window.__sheet = (e) => { const u = e.querySelector("img.st").src; return Object.keys(I.ART).find((k) => I.sprites()[k].url === u); };
});
const has = (p, fn, arg) => until(p, fn, arg, 90000);
const DAWN = { phase: "dawn", rising: true };
const MORNING = { phase: "morning", rising: true };

describe("Pączki Day", () => {
  h.test("dawn: five in line, one finger at the door, the boy's face in the coat", async (p) => {
    await install(p);
    await has(p, () => __a(null, "queue").length === 5);
    const xs = await p.evaluate(() => __a(null, "queue").map((e) => e.getBoundingClientRect()).map((r) => ({ x: r.x, b: Math.round(r.bottom) })));
    assert.equal(new Set(xs.map((r) => r.b)).size, 1, "all on one edge");
    xs.forEach((r, i) => i && assert.ok(r.x - xs[i - 1].x >= 20, "apart"));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-decor [data-sf-decor="bakery"] [data-house]').length), 1);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-umbrella], #skyfolk-show .umbrella").length), 0);
    await has(p, () => __a("young", "queue").some((e) => __f(e) === __I.F.lean));
    await has(p, () => __a(null, "queue").filter((e) => __f(e) === __I.F.sigh).length === 5);
    await has(p, () => __a("mother").some((e) => __f(e) === __I.F.inside) && !__a("boy").length);
  }, demo(DAWN));
  h.test("morning: the box over the step, heads turned, the lid open, a new one at the back", async (p) => {
    await install(p);
    await has(p, () => __a("baker", "baker").length && __a("baker")[0].querySelector('[data-look="box"]'));
    await has(p, () => __a("oldman")[0]?.querySelector('[data-look="box"]'));
    await has(p, () => __a(null, "queue").filter((e) => __f(e) === __I.F.turn).length >= 2);
    // the breath hangs on its figure, on the side the face looks to (turned: behind the body's side)
    await has(p, () => {
      const all = __a(null, "queue").filter((e) => e.querySelector("[data-breath]"));
      if (!all.some((e) => __f(e) === __I.F.turn)) return false;
      return all.every((e) => {
        const flip = e.querySelector(".fl").style.transform.includes("-1"), face = (flip ? -1 : 1) * (__f(e) === __I.F.turn ? -1 : 1);
        const mid = e.getBoundingClientRect().x + e.offsetWidth / 2;
        return [...e.querySelectorAll("[data-breath]")].every((b) => (b.getBoundingClientRect().x - mid) * face > 0);
      });
    });
    await has(p, () => { const b = __a("oldman")[0]?.querySelector('[data-look="box"] img'); return b && Math.abs(new DOMMatrixReadOnly(b.style.transform).m41) > 50 && __a("boy").some((e) => __f(e) === __I.F.bend); });
    await has(p, () => __a("newcomer", "queue").length === 1 && !__a("oldman").length);
  }, demo(MORNING));
  h.test("afternoon: three at the table, the box open, jam, a nod, sugar", async (p) => {
    await install(p);
    await has(p, () => __a(null, "family").length === 3 && __a(null, "box").length === 1);
    await has(p, () => __f(__a(null, "box")[0]) === __I.TB.six);
    await has(p, () => __a("mother", "family").some((e) => __f(e) === __I.T.jam));
    await has(p, () => __a("oldman", "family").some((e) => __f(e) === __I.T.nod));
    await has(p, () => __a("boy", "family").some((e) => __f(e) === __I.T.lookUp));
    await has(p, () => __a("boy", "family").some((e) => __f(e) === __I.T.lookOver));
    await has(p, () => __a("boy", "family").some((e) => __f(e) === __I.T.sugar) && __a("mother").some((e) => __f(e) === __I.T.holdJam) && __a("oldman").some((e) => __f(e) === __I.T.hold));
  }, demo({ phase: "afternoon", rising: false }));
  h.test("the second time: three in the box, the old man has had enough, one is left", async (p) => {
    await install(p);
    await has(p, () => __a(null, "box").length && __f(__a(null, "box")[0]) === __I.TB.three);
    await has(p, () => __a("oldman", "family").some((e) => __f(e) >= __I.T.full));
    await has(p, () => __a(null, "box").length && __f(__a(null, "box")[0]) === __I.TB.one);
  }, demo({ phase: "afternoon", rising: false }));
  h.test("dusk: cut in three, three hands", async (p) => {
    await install(p);
    await has(p, () => __a(null, "box").length && __f(__a(null, "box")[0]) === __I.TB.cut);
    await has(p, () => { const at = (w, f) => __a(w, "family").some((e) => __f(e) === f); return at("oldman", __I.T.reach) && at("boy", __I.T.reach) && at("mother", __I.T.reach); });
  }, demo({ phase: "dusk", rising: false }));
  h.test("night: two fingers, one small, one big", async (p) => {
    await install(p);
    await has(p, () => __a("boy", "family").some((e) => __f(e) === __I.F.finger) && __a("oldman", "family").some((e) => __f(e) === __I.F.finger));
  }, demo({ phase: "night", rising: false, condition: "clear-night" }));
  h.test("small hours: the baker's window, the man asleep, then awake", async (p) => {
    await install(p);
    await has(p, () => __a("oldman", "queue").some((e) => __f(e) === __I.F.sleep));
    await has(p, () => __a("oldman").some((e) => __f(e) === __I.F.nose));
    await has(p, () => __a("oldman").some((e) => __f(e) === __I.F.wake));
  }, demo({ phase: "night", rising: true, condition: "clear-night" }));
  for (const [name, wx, sheet] of [
    ["rain: hoods", { condition: "rainy" }, /_rain/],
    ["snow at -8: snow and red noses", { condition: "snowy", temperature: -8 }, /_snow2_c$/],
    ["strong wind: scarves", { condition: "windy" }, /_wind/],
    ["27 degrees: short sleeves", { temperature: 27 }, /_hot$/],
  ]) {
    h.test(name, async (p) => {
      await install(p);
      await has(p, (re) => { const all = __a(null, "queue"); return all.length === 5 && all.every((e) => new RegExp(re).test(__sheet(e))); }, sheet.source);
    }, demo({ ...DAWN, ...wx }));
  }
  h.test("no wide card: a box along the bottom, a nose behind it", async (p) => {
    await install(p);
    await has(p, () => __a("oldman")[0]?.querySelector('[data-look="box"]') && __a("boy").length);
    const r = await p.evaluate(() => ["oldman", "boy"].map((w) => __a(w)[0].getBoundingClientRect()).map((b) => ({ l: b.left, r: b.right, b: innerHeight - b.bottom })));
    assert.ok(r[1].r <= r[0].l + 4, "behind");
    assert.ok(r[0].b < 6 && r[1].b < 6, "on the bottom edge");
  }, demo(MORNING, { query: { cols: 4, stack: "0" } }));
  h.test("stopped halfway: nothing left and no error", async (p) => {
    await install(p);
    await has(p, () => __a("baker").length === 1);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForTimeout(2500);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
    assert.deepEqual(p.errs, []);
  }, demo(MORNING));
});

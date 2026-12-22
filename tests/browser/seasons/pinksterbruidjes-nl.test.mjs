// Pinksterbruidjes on the mock dashboard: the Friday's arches and the binding
// indoors, the Saturday's rehearsal, Whit Sunday's street (the ring, the arch
// group, the door), the row and the great ring under the crown, the crown at
// dusk, ponchos and a roof in rain, a phone, and no cards. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pinksterbruidjes-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, date, wx = {}) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 17, condition: "sunny", phase: "morning", rising: true, ...wx } });
// the stage's scene and the pictures on it, once it is up
const stage = (p, scene) => until(p, (s) => !!document.querySelector(`[data-sf-decor="pb-stage"] [data-scene="${s}"]`), scene, 40000);
const count = (p, name) => p.evaluate((n) => document.querySelectorAll(`[data-sf-decor="pb-stage"] [data-pb="${n}"]`).length, name);
const has = (p, sel, ms = 40000) => until(p, (s) => !!document.querySelector(`[data-sf-decor="pb-stage"] ${s}`), sel, ms);

describe("Pinksterbruidjes", () => {
  h.test("lead-up Friday: the bare arches and the hoop wait, a cat beside them", async (p) => {
    await stage(p, "bare");
    assert.equal(await count(p, "arch"), 2);
    assert.equal(await count(p, "hoop"), 1);
    assert.equal(await count(p, "cat"), 1);
  }, { mode: "window", cfg: cfg("lead", "2027-05-14", { phase: "afternoon", rising: false }) });

  h.test("lead-up Friday evening: two grown-ups bind the green indoors", async (p) => {
    await stage(p, "bind");
    assert.equal(await count(p, "hall"), 1);
    assert.equal(await count(p, "folkA") + await count(p, "folkB"), 2);
    assert.equal(await count(p, "umbrella"), 0, "indoors no umbrella, rain or not");
  }, { mode: "window", cfg: cfg("lead", "2027-05-14", { phase: "dusk", rising: false, condition: "rainy" }) });

  h.test("lead-up Saturday: the ring practised in the hall, a dress tried on", async (p) => {
    await stage(p, "practice");
    for (const n of ["hall", "ring", "rack", "fitting", "leader"]) assert.equal(await count(p, n), 1, n);
  }, { mode: "window", cfg: cfg("lead:1", "2027-05-15") });

  h.test("Whit Sunday morning: the ring dances beside the arch, the door opens and treats are tossed", async (p) => {
    await stage(p, "street");
    for (const n of ["ring", "group", "door"]) assert.equal(await count(p, n), 1, n);
    await has(p, '[data-pb="neighbour"]');
    await until(p, () => {
      const img = document.querySelector('[data-pb="ring"] img');
      return !!img && img.getAnimations().length > 0;
    }, null, 40000);
    await has(p, '[data-pb="treat"]');
  }, { mode: "window", cfg: cfg("day", "2027-05-16"), timeout: 120000 });

  h.test("Whit Sunday afternoon: the long row walks on, then the great ring under the crown and the public joins", async (p) => {
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="rosa"]') && document.querySelectorAll('#skyfolk-show [data-sf-actor="row"]').length === 2, null, 40000);
    await stage(p, "square");
    assert.equal(await count(p, "crown"), 1);
    await has(p, '[data-ring="great"]', 60000);
    await has(p, '[data-ring="joined"]', 60000);
  }, { mode: "window", cfg: cfg("day", "2027-05-16", { phase: "afternoon", rising: false }), timeout: 150000 });

  h.test("Whit Sunday dusk: the crown over the empty square", async (p) => {
    await stage(p, "crown");
    assert.equal(await count(p, "crown"), 1);
    assert.equal(await count(p, "ring"), 0);
  }, { mode: "window", cfg: cfg("day", "2027-05-16", { phase: "dusk", rising: false }) });

  h.test("rain: ponchos on the girls, a roof over the ring, an umbrella for the neighbour", async (p) => {
    await stage(p, "street");
    assert.equal(await count(p, "roof"), 1);
    assert.equal(await p.evaluate(() => document.querySelector('[data-pb="ring"]').dataset.art), "ring-small-poncho");
    await has(p, '[data-pb="umbrella"]');
  }, { mode: "window", cfg: cfg("day", "2027-05-16", { condition: "rainy" }) });

  h.test("a phone: the whole street fits on the screen", async (p) => {
    await stage(p, "street");
    const out = await p.evaluate(() => [...document.querySelectorAll('[data-sf-decor="pb-stage"] [data-pb]')].filter((e) => { const r = e.getBoundingClientRect(); return r.left < -2 || r.right > innerWidth + 2; }).map((e) => e.dataset.pb));
    assert.deepEqual(out, []);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "2027-05-16") });
});

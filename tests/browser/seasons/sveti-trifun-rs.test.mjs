// sveti-trifun-rs on the mock dashboard: in the morning the loaf is carried
// in and set on its cloth, the vine is cut cane by cane and then given wine,
// and under a clear sky the growers shake their heads; in snow the vineyard
// and the growers carry snow; in the afternoon the growers stand with their
// glasses, a player by the stone wall, and walk off; in the rain they come
// under umbrellas; at night the vineyard stands empty with its pruned vine.
// Scrolling, dialogs, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sveti-trifun-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (preview) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Watch for ms: the actors seen, the heart vine's frames as they changed,
// whether the loaf lay on the cloth, wine was in the air, and the frames of
// the grower with shears.
const watch = (p, ms) => p.evaluate(async (ms) => {
  const out = { actors: new Set(), vine: [], loaf: false, wine: false, pruner: new Set(), glasses: 0 };
  const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    const v = document.querySelector('[data-sf-decor="vineyard"] [data-vine]');
    if (v && out.vine[out.vine.length - 1] !== +v.dataset.vine) out.vine.push(+v.dataset.vine);
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) out.actors.add(a.dataset.sfActor);
    if (document.querySelector('[data-sf-decor="vineyard"] [data-loaf]')) out.loaf = true;
    if (document.querySelector('#skyfolk-show [data-look="wine"]')) out.wine = true;
    out.glasses = Math.max(out.glasses, document.querySelectorAll('#skyfolk-show [data-look="glass"]').length);
    const img = document.querySelector('#skyfolk-show [data-sf-actor="pruner"] img.st');
    if (img) out.pruner.add(Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / 52));
    await T.sleep(60);
  }
  return { ...out, actors: [...out.actors].sort(), pruner: [...out.pruner] };
}, ms);

describe("sveti-trifun-rs", () => {
  h.test("the morning: the loaf set on its cloth, the vine cut and then given wine; heads shaken at the clear sky", async (p) => {
    await until(p, () => T.decor("vineyard").length === 1, null, 20000);
    await seen(p, actor("pruner"));
    const w = await watch(p, 24000);
    assert.deepEqual(w.vine.slice(0, 4), [0, 1, 2, 3], "uncut, one cane, pruned, wine");
    assert.equal(w.loaf, true, "the loaf on the cloth");
    assert.equal(w.wine, true, "wine poured");
    assert.equal(w.glasses, 0, "no glass in the morning's work");
    for (const n of ["host", "pruner", "pourer"]) assert.ok(w.actors.includes(n), `${n}: ${w.actors}`);
    assert.ok(w.pruner.includes(7) && w.pruner.includes(8), `bent over, shears open and shut: ${w.pruner}`);
    assert.ok(w.pruner.includes(10) || w.pruner.includes(11), `head shaken: ${w.pruner}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the morning in snow: snow on the vine and the growers; no head shaken", async (p) => {
    await until(p, () => document.querySelector('[data-sf-decor="vineyard"] [data-vine-snow]'), null, 20000);
    await seen(p, `${actor("pruner")} [data-look="snow"]`);
    const w = await watch(p, 22000);
    assert.ok(!w.pruner.includes(10) && !w.pruner.includes(11), `pleased: ${w.pruner}`);
    assert.ok(w.vine.includes(3), "the work goes ahead");
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -3 }), timeout: 90000 });

  h.test("the afternoon: glasses among the vines, the stone wall and its player", async (p) => {
    await until(p, () => T.decor("vineyard").length === 1 && T.decor("cellar").length === 1, null, 20000);
    await seen(p, actor("fiddler"));
    const w = await watch(p, 8000);
    assert.equal(w.glasses, 3);
    assert.equal(w.vine[0], 3, "the vine pruned and given wine");
    assert.equal(w.loaf, false);
    for (const n of ["host", "pruner", "pourer", "fiddler"]) assert.ok(w.actors.includes(n), `${n}: ${w.actors}`);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "afternoon" }), timeout: 60000 });

  h.test("the afternoon in rain: the growers under umbrellas", async (p) => {
    await seen(p, `${actor("host")} [data-look="umbrella"]`);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("at night the vineyard stands empty, the pruned vine with its cuts", async (p) => {
    await until(p, () => T.decor("vineyard").length === 1, null, 20000);
    const w = await watch(p, 4000);
    assert.deepEqual(w.actors, []);
    assert.deepEqual(w.vine, [2]);
    assert.equal(await p.evaluate(() => T.decor("cellar").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("on its real date, 14 February 2027", async (p) => {
    await until(p, () => T.decor("vineyard").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-14", condition: "sunny", phase: "morning" } }, timeout: 90000 });
});

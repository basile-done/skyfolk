// Leidens Ontzet on the mock dashboard: the eve at dusk (the boat comes up
// the canal, the hutspot ladled into the two bowls), the canal rising in the
// rain, the table then the empty camp at night (the lid lifted) and the water round it in a
// storm, the weigh-house at dawn (the herring and the loaf handed out), the
// carousel in the afternoon (the child aboard) and standing still in a
// storm, a phone (the table without the canal), no cards, and the real
// dates with the show switched on (the eve only from dusk; Dierendag on the
// 4th). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "leidens-ontzet-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("leidens-ontzet-nl").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  // the frame a decoration's picture shows now (the newest box: a cross-fade puts it on top)
  window.__decoF = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? __frameOf([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url(sprite))) : null; };
  window.__flying = (sprite) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(sprite) && !i.closest("[data-sf-actor]"));
  window.__bodyF = (a) => __frameOf(a.querySelector("img.st"));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // sample for ms: the frames a decoration shows, the props seen in flight, the actors' body frames
  window.__watch = async (ms, id, sprite, props = [], who) => {
    const o = { frames: [], props: [], body: [] };
    for (let t = 0; t < ms; t += 100) {
      const f = id ? __decoF(id, sprite) : null;
      if (f != null && o.frames[o.frames.length - 1] !== f) o.frames.push(f);
      for (const k of props) if (!o.props.includes(k) && __flying(k)) o.props.push(k);
      if (who) for (const a of __seen(who)) { const b = __bodyF(a); if (b != null && !o.body.includes(b)) o.body.push(b); }
      await __sleep(100);
    }
    return o;
  };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Leidens Ontzet", () => {
  h.test("the eve at dusk: the boat comes up the canal, the two step off and the hutspot goes into their bowls", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => __seen("boot").length === 1 && !!T.decor("canal")[0] && !!T.decor("tafel")[0], null, 20000);
    const r = await p.evaluate(() => __watch(16000, null, null, ["hutspot"], "folk"));
    assert.deepEqual(r.props, ["hutspot"]);
    assert.ok(r.body.includes(await p.evaluate(() => sfTest.season("leidens-ontzet-nl").internals.FF.full)), `a full bowl in hand (${r.body})`);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk" }), query: { cols: "1" }, timeout: 90000 });

  h.test("the eve at dusk in rain: the canal rises two levels and the boat with it; umbrellas", async (p) => {
    await install(p);
    await until(p, () => __seen("boot").length === 1, null, 20000);
    await until(p, () => Math.floor((__decoF("canal", "water") || 0) / 2) === 2, null, 20000);
    await until(p, () => __seen("folk").some((a) => a.querySelector('[data-look="umbrella"]')), null, 20000);
  }, { mode: "window", cfg: cfg("lead", { condition: "rainy", phase: "dusk" }), query: { cols: "1" }, timeout: 90000 });

  h.test("the eve at night: the table opens the evening (no canal), then a child in the empty camp lifts the iron pot's lid and puts it back", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("tafel")[0] && __seen("buur").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("canal").length), 0, "no boat by night");
    await until(p, () => __decoF("kamp", "kamp") === 0 && __seen("kind").length === 1, null, 60000);
    const r = await p.evaluate(() => __watch(16000, "kamp", "kamp", [], "kind"));
    assert.deepEqual(r.frames.slice(0, 3), [0, 1, 0]);
    const KF = await p.evaluate(() => sfTest.season("leidens-ontzet-nl").internals.KF);
    assert.ok(r.body.includes(KF.lidUp) && r.body.includes(KF.lidOut), `${r.body}`);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), timeout: 150000 });

  h.test("the camp in a storm: the water creeps round it, level by level", async (p) => {
    await install(p);
    await until(p, () => __seen("kind").length === 1, null, 20000);
    await until(p, () => (__decoF("kamp", "kamp") || 0) >= 4, null, 25000);
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn on the day: three queue at the weigh-house, each shows a ticket and gets a herring and a white loaf", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => !!T.decor("waag")[0] && __seen("folk").length >= 1, null, 20000);
    const r = await p.evaluate(() => __watch(14000, "waag", "waag", ["kaart", "haring", "brood"], "folk"));
    assert.deepEqual(r.props.sort(), ["brood", "haring", "kaart"]);
    assert.ok(r.frames.includes(1), "the helper's hand out of the hatch");
    assert.ok(r.body.includes(await p.evaluate(() => sfTest.season("leidens-ontzet-nl").internals.FF.goods)), `${r.body}`);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("the afternoon: the carousel turns and the child rides it", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("carrousel")[0] && __seen("kind").length === 1, null, 20000);
    const r = await p.evaluate(() => __watch(16000, "carrousel", "carrousel"));
    assert.ok(new Set(r.frames.filter((f) => f < 12)).size >= 3, `it turns (${r.frames})`);
    assert.ok(r.frames.some((f) => f >= 12 && f < 24), `the child aboard (${r.frames})`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("the afternoon in a storm: the carousel stands still and nobody rides", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("carrousel")[0] && __seen("kind").length === 1, null, 20000);
    const r = await p.evaluate(() => __watch(8000, "carrousel", "carrousel"));
    assert.deepEqual(r.frames, [0]);
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the evening of the day: the carousel lit", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("carrousel")[0], null, 20000);
    assert.ok(await p.evaluate(() => __decoF("carrousel", "carrousel") >= 24));
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("a phone: the eve's table plays on a narrow card without the canal", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("tafel")[0] && __seen("buur").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("canal").length), 0);
    await until(p, () => __flying("hutspot"), null, 20000);
  }, { mode: "window", viewport: PHONE, cfg: cfg("lead", { condition: "partlycloudy", phase: "dusk" }), query: { stack: "0" }, timeout: 90000 });

  h.test("no cards: someone strolls along the bottom; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen().length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => ["tafel", "canal", "kamp", "waag", "carrousel"].some((k) => !!T.decor(k)[0])), false);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates, switched on: 3 October 2027, a Sunday, at dusk plays the eve", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => !!T.decor("tafel")[0], null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-10-03", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });

  h.test("Monday 4 October 2027 in the afternoon: the fair", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => !!T.decor("carrousel")[0], null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-10-04", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  for (const [date, phase, why] of [["2027-10-02", "dusk", "in 2027 the eve is the 3rd"], ["2027-10-03", "afternoon", "the eve plays only from dusk"], ["2028-10-04", "afternoon", "the day after: Dierendag's"]]) {
    h.test(`${date} in the ${phase} plays nothing of it (${why})`, async (p) => {
      const hit = await p.evaluate(async () => {
        for (let t = 0; t < 6000; t += 100) {
          const run = sfTest.SHOW.run;
          if ((run && run.ctx && run.ctx().season === "leidens-ontzet-nl") || document.querySelector("#skyfolk-decor [data-sf-decor=tafel], #skyfolk-decor [data-sf-decor=carrousel]")) return true;
          await new Promise((res) => setTimeout(res, 100));
        }
        return false;
      });
      assert.equal(hit, false);
    }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase } }, timeout: 60000 });
  }

  h.test("4 October 2028 with Dierendag on too: Dierendag plays", async (p) => {
    assert.deepEqual(await ctxOf(p), ["dierendag-nl", "day", 0]);
  }, { mode: "window", cfg: { ...only(ID, "dierendag-nl"), shows: { cultures: ["netherlands"], holidays: { [ID]: true, "dierendag-nl": true } }, preview: { date: "2028-10-04", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

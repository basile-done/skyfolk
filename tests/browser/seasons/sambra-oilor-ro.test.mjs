// Sâmbra oilor on the mock dashboard: the fold going up with the flock behind
// the shepherd (lead-up), the fire lit at dusk on the eve, the gate tried by
// day, the measuring at dawn (the pail fills, the tally gains a notch), the
// hood in rain, the meal with the fiddler, the climb with the biggest flock,
// the mountain pasture, the walk when no card is wide enough for the fold and
// along the bottom without cards, and the real dates. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sambra-oilor-ro";
const SUNNY = { condition: "sunny", phase: "morning", temperature: 14 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
// Painted widths (art px + the outline, at scale 2).
const W = { strunga: 72, fire: 26, pail: 18, raboj: 12, spread: 36, ceteras: 30 };
// Page helpers: the actors that can be seen (shown, on the screen); the frame
// a picture of the fold shows now (its running transform, loops included).
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (cls, fw, id = "stana") => {
    const b = T.decor(id)[0], img = b && b.querySelector(`.${cls} img`);
    if (!img) return null;
    const t = getComputedStyle(img).transform, m = t && t !== "none" ? new DOMMatrixReadOnly(t) : null;
    return m ? Math.round(-m.m41 / fw) + 0 : 0;
  };
  window.__most = async (names, ms) => {
    let n = 0;
    const t0 = performance.now();
    while (performance.now() - t0 < ms) { n = Math.max(n, names.reduce((s, k) => s + __seen(k).length, 0)); await new Promise((r) => setTimeout(r, 100)); }
    return n;
  };
});

describe("Sâmbra oilor", () => {
  h.test("lead-up day 1: the fold on a card; the shepherd walks with sheep behind him; the rail fills the fence in", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __frame("fe", w), W.strunga), 0, "two posts and a rail");
    await until(p, () => __seen("baci").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    assert.ok(await p.evaluate(() => __most(["ewe", "lamb"], 12000)) >= 2, "at least two sheep behind him");
    await until(p, (w) => __frame("fe", w) === 1, W.strunga, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("the eve at dusk: the fire is lit and glows; by day it stays laid without a glow", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    await until(p, (w) => __frame("fi", w) >= 2, W.fire, 60000);
    await until(p, () => { const g = T.decor("stana")[0].querySelector(".gl"); return g && +getComputedStyle(g).opacity > 0.5; }, null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the eve by day: a ewe tries the gap and comes back; the shepherd kneels beside her, clear of the fire and the dog", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    // he kneels facing the ewe (mirrored) only for the petting
    await until(p, () => { const b = T.decor("stana")[0].querySelector(".bc"); return b && /scaleX\(-1\)/.test(b.firstChild.style.transform); }, null, 70000);
    const r = await p.evaluate(() => {
      const box = T.decor("stana")[0], q = (c) => box.querySelector(`.${c}`), x = (e) => e && e.getBoundingClientRect();
      const bc = q("bc"), fi = x(q("fi")), dg = x(q("dg")), b = x(bc);
      return { left: bc.style.left, clearFire: b.left >= fi.right, clearDog: !dg || b.left >= dg.right };
    });
    assert.match(r.left, /^-?\d+px$/, "a real place");
    assert.deepEqual([r.clearFire, r.clearDog], [true, true]);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 100000 });

  h.test("the eve in the morning: the fire laid, no glow", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    const r = await p.evaluate(async (w) => {
      let lit = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 12000) {
        const g = T.decor("stana")[0] && T.decor("stana")[0].querySelector(".gl");
        if ((g && +getComputedStyle(g).opacity > 0.1) || __frame("fi", w) !== 0) lit++;
        await new Promise((res) => setTimeout(res, 200));
      }
      return lit;
    }, W.fire);
    assert.equal(r, 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 60000 });

  h.test("the day at dawn: the shepherd brings the flock; the pail fills and the tally gains a notch", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    const t0 = await p.evaluate((w) => __frame("rb", w), W.raboj);
    assert.ok(t0 >= 0 && t0 <= 4, `tally starts at ${t0}`);
    await until(p, () => __seen("baci").length === 1, null, 30000);
    await until(p, (w) => __frame("p0", w) >= 1, W.pail, 60000);
    await until(p, ([w, n]) => __frame("rb", w) === n + 1, [W.raboj, t0], 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn" }), timeout: 120000 });

  h.test("the day in rain: the shepherd wears his hood, never an umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("baci").length === 1, null, 30000);
    const r = await p.evaluate(async () => {
      let umbrella = 0, hood = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 6000) {
        for (const a of __seen("baci")) { if (a.querySelector('[data-look="umbrella"]')) umbrella++; if (a.querySelector('[data-look="hood"]')) hood++; }
        await new Promise((res) => setTimeout(res, 100));
      }
      return { umbrella, hood };
    });
    assert.equal(r.umbrella, 0);
    assert.ok(r.hood > 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "dawn" }), timeout: 90000 });

  h.test("the day's meal (first at dusk): the woman lays the towel, the fiddler on a card plays", async (p) => {
    await install(p);
    await until(p, () => T.decor("ceteras").length === 1 && T.decor("stana")[0] && T.decor("stana")[0].querySelector(".wo"), null, 20000);
    await until(p, (w) => __frame("sd", w) >= 1, W.spread, 15000);
    const bows = await p.evaluate(async (w) => {
      const seen = new Set();
      for (let k = 0; k < 30; k++) { seen.add(__frame("ct", w, "ceteras")); await new Promise((r) => setTimeout(r, 100)); }
      return seen.size;
    }, W.ceteras);
    assert.ok(bows >= 2, `the bow moves (${bows} frames)`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dusk" }), timeout: 60000 });

  h.test("the day in a storm: no meal, no fiddler", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    const r = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 20000) { n += T.decor("ceteras").length; await new Promise((res) => setTimeout(res, 200)); }
      return n;
    });
    assert.equal(r, 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("afterglow day 1: the gate open; the biggest flock climbs away behind the shepherd", async (p) => {
    await install(p);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
    assert.equal(await p.evaluate((w) => __frame("fe", w), W.strunga), 3, "the gate open");
    assert.equal(await p.evaluate((w) => __frame("rb", w), W.raboj), 5, "the full tally");
    await until(p, () => __seen("baci").length === 1, null, 20000);
    assert.ok(await p.evaluate(() => __most(["ram", "ewe", "lamb", "dog"], 14000)) >= 4, "at least four animals behind him at once");
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 90000 });

  h.test("afterglow day 2: the pasture on two or more cards; the dog makes its round", async (p) => {
    await install(p);
    await until(p, () => T.decor("pasune").length >= 2, null, 15000);
    await until(p, () => __seen("dog").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 90000 });

  for (const [what, wx] of [["the meal's turn", { condition: "sunny", phase: "dusk" }], ["exceptional weather", { condition: "exceptional", phase: "afternoon" }]]) {
    h.test(`no card wide enough for the fold (${what}): no fold, the shepherd and the flock walk the narrow cards`, async (p) => {
      await install(p);
      await until(p, () => __seen("baci").length === 1, null, 20000);
      assert.equal(await p.evaluate(() => T.decor("stana").length), 0);
      assert.ok(await p.evaluate(() => T.cards().every((c) => c.r - c.l < 280)), "the narrow tiles only");
    }, { mode: "window", cfg: cfg(`${ID}:day`, wx), query: { stack: "0" }, timeout: 60000 });
  }

  h.test("no cards: the shepherd and the flock stroll along the bottom edge", async (p) => {
    await install(p);
    await until(p, () => __seen("baci").length === 1, null, 20000);
    await until(p, () => __seen("ewe").length >= 1, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates (this show alone): 5 May 2028 is the first lead-up day", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "lead", 0]);
    await until(p, () => T.decor("stana").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-05-05", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: 8 May 2028 plays the climb", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "after", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-05-08", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

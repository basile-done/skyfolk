// Sfântul Ilie on the mock dashboard: the lead-up's apiary (bees between the
// hive and the flowers, the beekeeper and the child with an empty jar, the
// eve's dark cloud), the
// day's fire chariot and its dark driver (high and small in fair weather,
// shading his eyes; twice, big and with a spark shower in a real storm, the
// whip arm up with the sky's lightning; only its glow in fog; the only light at night,
// with fireflies by the hives), the honey on the cards, the apples taken to church and
// only then eaten, and the honey scene,
// and the afterglow (a scorched trail, the hives carried away, an apple).
// (Scrolling, dialogs, teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ONLY = only("sf-ilie-ro"); // independent of the other seasons
const cfg = (pick, preview) => ({ ...ONLY, seasonal_preview: `sf-ilie-ro:${pick}`, preview });
const T_OUT = 150000;

// In the page: helpers for this file.
const setup = (p) => p.evaluate(() => {
  T.ilie = {
    actors: (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)],
    // a box's feet on a card top (2 px into it)?
    onCard: (el) => { const r = __rect(el), x = r.left + r.width / 2; return T.cards().some((c) => Math.abs(r.bottom - (c.t + 2)) < 3 && x >= c.l && x <= c.r); },
    bees: () => document.querySelectorAll('#skyfolk-decor [data-sf-decor="apiary"] [data-bee]').length,
    // the hive's look shown in the first apiary box (0 open, 1 covered, 2 wrapped)
    hive: () => { const b = T.decor("apiary")[0], d = b && b.querySelector('[data-part="hive"]'); return d ? Math.abs(Math.round(new DOMMatrixReadOnly(d.querySelector("img").style.transform).m41 / parseFloat(d.style.width))) : null; },
    look: (actor, name) => !!actor.querySelector(`[data-look="${name}"]`),
  };
});

describe("sf-ilie-ro", () => {
  h.test("lead-up, a warm afternoon: hives and flowers on the cards with bees flying, the beekeeper walks by in holiday clothes, the child behind him with an empty jar", async (p) => {
    await setup(p);
    await until(p, () => T.decor("apiary").length >= 1 && T.ilie.bees() > 0, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["lead", 0]);
    assert.equal(await p.evaluate(() => T.ilie.hive()), 0, "open hives");
    const onTop = await p.evaluate(async () => (await T.sleep(1200)) || T.decor("apiary").every((b) => { const r = __rect(b); return T.cards().some((c) => Math.abs(r.bottom - (c.t + 2)) < 2.5 && r.left >= c.l - 1); }));
    assert.ok(onTop, "the apiary stands on a card top");
    await until(p, () => T.ilie.actors("keeper")[0] && T.ilie.onCard(T.ilie.actors("keeper")[0]), null, 20000);
    const r = await p.evaluate(async () => {
      const k = T.ilie.actors("keeper")[0], c = T.ilie.actors("child")[0];
      const both = await T.until(() => +getComputedStyle(c).opacity > 0.9 && T.ilie.onCard(c), 6000);
      return { smoker: T.ilie.look(k, "smoker"), jar: T.ilie.look(c, "jar"), apple: T.ilie.look(c, "apple"), both: !!both, honey: T.decor("honey").length };
    });
    assert.deepEqual({ ...r, honey: 0 }, { smoker: false, jar: true, apple: false, both: true, honey: 0 });
    assert.equal(r.honey, 0, "no honey before the day");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon", band: "warm" }), timeout: T_OUT });

  h.test("the eve: a small dark cloud drifts across the screen (fixed) and the bees go in under it, then come out again", async (p) => {
    await setup(p);
    await until(p, () => T.ilie.bees() > 0, null, 15000);
    await until(p, () => T.ilie.actors("cloud")[0], null, 20000);
    const r = await p.evaluate(async () => {
      const fixed = "sfFixed" in T.ilie.actors("cloud")[0].dataset;
      const inside = await T.until(() => T.ilie.bees() === 0 && T.ilie.actors("cloud")[0], 15000);
      const gone = await T.until(() => !T.ilie.actors("cloud")[0], 25000);
      const out = await T.until(() => T.ilie.bees() > 0, 8000);
      return { fixed, inside: !!inside, gone: !!gone, out: !!out, ctx: sfTest.SHOW.run.ctx().dayIndex };
    });
    assert.deepEqual(r, { fixed: true, inside: true, gone: true, out: true, ctx: 1 });
  }, { mode: "window", cfg: cfg("lead:1", { condition: "sunny", phase: "morning", band: "warm" }), timeout: T_OUT });

  h.test("the day in fair weather: honey on the cards, the chariot passes high and small (bees hide), the two carry the apples to church and only then the child eats one, then the honey scene", async (p) => {
    await setup(p);
    await until(p, () => T.decor("honey").length >= 1, null, 10000);
    await until(p, () => T.ilie.actors("chariot")[0], null, 15000);
    const c = await p.evaluate(async () => {
      const el = T.ilie.actors("chariot")[0];
      await T.sleep(2500);
      const r = __rect(el);
      // mid-sky the driver shades his eyes and looks for clouds (frames 8–11)
      const look = await T.until(() => !el.isConnected || el.dataset.pose === "8", 20000);
      return { fixed: "sfFixed" in el.dataset, w: Math.round(r.width), top: Math.round(r.top), vh: innerHeight, glow: !!el.querySelector(".glow"), bees: T.ilie.bees(), look: el.dataset.pose === "8" && !!look };
    });
    assert.ok(c.fixed, "fixed to the screen");
    assert.ok(c.w <= 115, `small (${c.w} px)`);
    assert.ok(c.top < c.vh * 0.25, `high (${c.top} px)`);
    assert.ok(c.glow, "a glow");
    assert.equal(c.bees, 0, "the bees hide while it passes");
    assert.ok(c.look, "the driver shades his eyes mid-sky");
    await until(p, () => T.ilie.actors("keeper")[0] && T.ilie.onCard(T.ilie.actors("keeper")[0]), null, 20000);
    // the church on a card; no apple in hand until both have been in at its door
    const a = await p.evaluate(async () => {
      const op = (n) => { const e = T.ilie.actors(n)[0]; return e ? +getComputedStyle(e).opacity : null; };
      const c = T.ilie.actors("child")[0], church = T.decor("church")[0];
      const start = { church: !!church, basket: T.ilie.look(c, "basket"), apple: T.ilie.look(c, "apple") };
      const inside = await T.until(() => T.ilie.look(c, "basket") === false && op("keeper") < 0.05 && op("child") < 0.05, 40000);
      const r = __rect(c), b = __rect(church);
      const atDoor = r.left + r.width / 2 > b.left && r.left + r.width / 2 < b.right;
      const eaten = await T.until(() => { const i = c.querySelector('[data-look="apple"] img'); return op("child") > 0.9 && op("keeper") > 0.9 && i && new DOMMatrixReadOnly(i.style.transform).m41 < 0; }, 15000);
      // they stand apart, he out of the doorway, the child clear of the honey on the card
      const k = __rect(T.ilie.actors("keeper")[0]), e = __rect(c), hits = [...T.decor("honey")].some((h) => { const q = __rect(h); return e.left < q.right && e.right > q.left && e.top < q.bottom && e.bottom > q.top; });
      const apart = Math.abs(k.left + k.width / 2 - e.left - e.width / 2) > 40 && !hits;
      return { ...start, inside: !!inside, atDoor, eaten: !!eaten, apart, basket2: T.ilie.look(T.ilie.actors("keeper")[0], "basket") };
    });
    assert.deepEqual(a, { church: true, basket: true, apple: false, inside: true, atDoor: true, eaten: true, apart: true, basket2: true });
    await until(p, () => T.decor("share").length, null, 60000);
    const s = await p.evaluate(async () => {
      const seen = new Set();
      const t0 = performance.now();
      while (performance.now() - t0 < 9000 && T.decor("share").length) {
        const b = T.decor("share")[0], img = b.querySelector('[data-part="child"] img'), k = b.querySelector('[data-part="keeper"] img');
        seen.add(`k${Math.round(-new DOMMatrixReadOnly(k.style.transform).m41 / 36)}`);
        seen.add(`c${Math.round(-new DOMMatrixReadOnly(img.style.transform).m41 / 28)}`);
        await T.sleep(50);
      }
      return { seen: [...seen].sort() };
    });
    for (const f of ["k1", "c0", "c1", "c2"]) assert.ok(s.seen.includes(f), `${f} in ${s.seen}`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon", band: "warm" }), timeout: T_OUT });

  h.test("the day in a real storm: hives covered, the chariot rides big and low, twice a sequence, each pass ending in a spark shower", async (p) => {
    await setup(p);
    await until(p, () => T.ilie.actors("chariot")[0], null, 15000);
    const r = await p.evaluate(async () => {
      const seen = new Set(), poses = new Set();
      let w = 0, shower = false, bigTop = 0, whipFlash = 0;
      const flash = document.querySelector("#skyfolk-layer .flash");
      const t0 = performance.now();
      while (performance.now() - t0 < 70000 && !(seen.size >= 2 && shower && poses.has("4"))) {
        for (const el of T.ilie.actors("chariot")) {
          seen.add(el); const r = __rect(el); w = Math.max(w, r.width); bigTop = Math.max(bigTop, r.top);
          if (el.dataset.pose) poses.add(el.dataset.pose);
          if (el.dataset.pose === "4" && flash && +getComputedStyle(flash).opacity > 0.05) whipFlash++;
        }
        if (!T.ilie.actors("chariot").length && [...document.querySelectorAll("#skyfolk-show .pt")].filter((e) => e.style.boxShadow).length >= 6) shower = true;
        await T.sleep(40);
      }
      return { n: seen.size, w: Math.round(w), shower, low: bigTop > innerHeight * 0.2, hive: T.ilie.hive(), bees: T.ilie.bees(), part: sfTest.SHOW.run.ctx().family, poses: [...poses].sort(), flash: !!flash, whipFlash };
    });
    assert.ok(r.flash, "the storm sky has its own lightning");
    assert.ok(r.poses.includes("4"), `the whip arm rises with the sky's lightning (${r.poses})`);
    assert.ok(!r.poses.includes("8"), "no looking for clouds in a storm");
    assert.ok(r.whipFlash > 0, "the arm is up when the flash comes");
    assert.equal(r.part, "storm");
    assert.ok(r.n >= 2, `${r.n} passes`);
    assert.ok(r.w >= 150, `big (${r.w} px)`);
    assert.ok(r.low, "lower in the sky");
    assert.ok(r.shower, "a spark shower after a pass");
    assert.equal(r.hive, 1, "the hives under a tarp");
    assert.equal(r.bees, 0, "bees stay in");
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "afternoon", band: "warm" }), timeout: T_OUT });

  h.test("night: fireflies by the hives, no bees; the chariot is the only light (a big glow), embers with a halo", async (p) => {
    await setup(p);
    await until(p, () => T.decor("apiary").length && document.querySelector("#skyfolk-decor [data-firefly]"), null, 15000);
    assert.equal(await p.evaluate(() => T.ilie.bees()), 0);
    await until(p, () => T.ilie.actors("chariot")[0], null, 15000);
    const r = await p.evaluate(async () => {
      const el = T.ilie.actors("chariot")[0], g = el.querySelector(".glow");
      const ember = await T.until(() => [...document.querySelectorAll("#skyfolk-show .pt")].some((e) => e.style.boxShadow), 6000);
      return { glow: g ? parseFloat(g.style.width) : 0, ember: !!ember };
    });
    assert.ok(r.glow >= 180, `glow ${r.glow}`);
    assert.ok(r.ember);
    await until(p, () => T.ilie.actors("child")[0], null, 30000);
    assert.deepEqual(await p.evaluate(() => [T.decor("church").length, T.ilie.look(T.ilie.actors("child")[0], "basket"), T.ilie.look(T.ilie.actors("child")[0], "apple")]), [0, false, false], "no church and no apples at night");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", band: "warm" }), timeout: T_OUT });

  h.test("fog: only the chariot's glow shows (the sprite faint)", async (p) => {
    await setup(p);
    await until(p, () => T.ilie.actors("chariot")[0], null, 15000);
    const r = await p.evaluate(() => { const el = T.ilie.actors("chariot")[0]; return { a: +el.querySelector("img.st").style.opacity, glow: !!el.querySelector(".glow") }; });
    assert.ok(r.a > 0 && r.a < 0.2, `opacity ${r.a}`);
    assert.ok(r.glow);
  }, { mode: "window", cfg: cfg("day", { condition: "fog", phase: "morning", band: "mild" }), timeout: T_OUT });

  h.test("afterglow, first day: a scorched trail high in the sky, the beekeeper carries a hive away (one hive fewer), the child helps with a jar, then eats an apple", async (p) => {
    await setup(p);
    await until(p, () => T.decor("apiary").length >= 1, null, 10000);
    const scorch = await p.evaluate(() => T.until(() => [...document.querySelectorAll("#skyfolk-show .pt")].filter((e) => __rect(e).top < innerHeight * 0.3).length >= 20, 5000));
    assert.ok(scorch, "the scorched trail");
    await until(p, () => T.ilie.actors("keeper")[0], null, 20000);
    const r = await p.evaluate(() => ({ hive: T.ilie.look(T.ilie.actors("keeper")[0], "hive"), left: T.decor("apiary").length, honey: T.decor("honey").length, part: sfTest.SHOW.run.ctx().part }));
    assert.deepEqual(r, { hive: true, left: 1, honey: 2, part: "after" });
    assert.deepEqual(await p.evaluate(() => { const c = T.ilie.actors("child")[0]; return [T.ilie.look(c, "jar"), T.ilie.look(c, "apple")]; }), [true, false], "the child helps");
    await until(p, () => { const c = T.ilie.actors("child")[0]; return c && !T.ilie.actors("keeper")[0] && T.ilie.look(c, "apple"); }, null, 60000);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "afternoon", band: "hot" }), timeout: T_OUT });

  h.test("afterglow in the rain, second day: one honey card, the last hive covered, the beekeeper with an umbrella", async (p) => {
    await setup(p);
    await until(p, () => T.decor("honey").length === 1, null, 10000);
    await until(p, () => T.ilie.actors("keeper")[0], null, 20000);
    const r = await p.evaluate(() => {
      const k = T.ilie.actors("keeper")[0], hv = k.querySelector('[data-look="hive"]');
      // the hive he carries shows its look: covered (frame 1)
      return { umbrella: !!k.querySelector('[data-look="umbrella"]'), covered: hv ? Math.round(-new DOMMatrixReadOnly(hv.querySelector("img").style.transform).m41 / parseFloat(hv.style.width)) : null, left: T.decor("apiary").length };
    });
    assert.deepEqual(r, { umbrella: true, covered: 1, left: 0 });
  }, { mode: "window", cfg: cfg("after:1", { condition: "rainy", phase: "afternoon", band: "mild" }), timeout: T_OUT });

  h.test("heat: the child holds a parasol, bees fan the hive entrance", async (p) => {
    await setup(p);
    await until(p, () => T.ilie.bees() >= 4, null, 15000);
    await until(p, () => T.ilie.actors("child")[0], null, 60000);
    assert.ok(await p.evaluate(() => T.ilie.look(T.ilie.actors("child")[0], "parasol")));
  }, { mode: "window", cfg: cfg("lead:1", { condition: "sunny", phase: "afternoon", band: "hot" }), timeout: T_OUT });

  h.test("on its real dates: 19 Jul is the eve (lead-up, day 2), 22 Jul the afterglow's second day", async (p) => {
    await until(p, () => sfTest.SHOW.run, null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), ["sf-ilie-ro", "lead", 1, 1]);
    const p2 = await h.open({ mode: "window", cfg: { ...ONLY, preview: { date: "2027-07-22" } } });
    try {
      await until(p2, () => sfTest.SHOW.run, null, 10000);
      assert.deepEqual(await p2.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysFromDay]; }), ["sf-ilie-ro", "after", 1, 2]);
    } finally {
      await p2.context().close();
    }
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-07-19" } }, timeout: T_OUT });
});

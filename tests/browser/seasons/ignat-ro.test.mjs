// Ignat's story on the mock dashboard: the pig naps and dreams on a card
// (lead-up), wakes and packs his bundle (the eve), out-runs the farmer over
// the card tops and takes a victory lap (the day), plays hide-and-seek
// behind the farmer's lantern in fog, and munches in the farmyard afterwards.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ALONE = only("ignat-ro");
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// An actor's feet on a card top right now? (within 4 px, over the card)
const onCardTop = (p, name) => p.evaluate((sel) => {
  const el = document.querySelector(sel);
  if (!el || +getComputedStyle(el).opacity < 0.5) return null;
  const r = T.rect(el);
  const c = T.cards().find((k) => r.b >= k.t - 1 && r.b <= k.t + 4 && r.x >= k.l && r.x <= k.r);
  return c ? { x: r.x, b: r.b, card: `${Math.round(c.l)},${Math.round(c.t)}` } : null;
}, actor(name));
// A decoration box standing on a card top (its bottom 2 px into the card),
// once its arrival animation is over (polls up to 5 s).
const decorOnCard = async (p, id) => {
  for (let i = 0; ; i++) {
    const r = await p.evaluate((id) => T.decor(id).map((b) => {
      if (b.getAnimations().length) return null; // still arriving
      const r = __rect(b), x = r.left + r.width / 2;
      const c = T.cards().find((k) => Math.abs(k.t + 2 - r.bottom) < 1.5 && x >= k.l && x <= k.r);
      return c ? `${Math.round(c.l)},${Math.round(c.t)}` : null;
    }), id);
    if ((r.length && r.every(Boolean)) || i >= 50) return r;
    await p.waitForTimeout(100);
  }
};

describe("ignat-ro", () => {
  h.test("lead-up, two days before: the pig naps on a card top, Zzz, and dreams of the farmer's rope", async (p) => {
    await until(p, () => T.decor("pig-nap").length, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 2]);
    assert.ok((await decorOnCard(p, "pig-nap"))[0], "on a card top");
    // the dream bubble (24 × 17 art → 52 × 38 px) appears over him
    await until(p, () => T.decor("pig-nap").some((b) => [...b.querySelectorAll("img")].some((i) => i.height === 38 && i.width === 104)), null, 20000);
    assert.equal(await p.evaluate(() => T.acts().length), 0, "no character on the cards yet: he is asleep");
  }, { mode: "window", cfg: { seasonal_preview: "ignat-ro:lead" }, timeout: 60000 });

  h.test("the eve (19 Dec, real date): he wakes with a start and packs his bundle on a stick", async (p) => {
    await until(p, () => T.decor("pig-nap").length, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysToDay]; }), ["ignat-ro", "lead", 1]);
    // asleep (26 px tall), then standing with the bundle (38 px tall)
    const pigH = () => { const b = T.decor("pig-nap")[0], e = b && b.querySelector(".ig-pig"); return e ? e.offsetHeight : 0; };
    await until(p, `(${pigH})() === 26`, null, 10000);
    await until(p, `(${pigH})() === 38`, null, 30000);
  }, { mode: "window", cfg: { ...ALONE, preview: { date: "2026-12-19", condition: "cloudy" } }, timeout: 60000 });

  h.test("the day in snow: the pig and the farmer on the card tops together, tracks in the caps, then the sled lap", async (p) => {
    let both = null;
    for (let i = 0; i < 150 && !both; i++) {
      const [a, b] = [await onCardTop(p, "pig"), await onCardTop(p, "farmer")];
      if (a && b) both = { a, b };
      else await p.waitForTimeout(100);
    }
    assert.ok(both, "pig and farmer seen on card tops at the same time");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
    await until(p, () => T.caps().some((c) => c.dents.length), null, 15000);
    // the victory lap: a sled (24 × 17 art → 52 px wide), fixed to the screen
    await until(p, () => { const e = document.querySelector('#skyfolk-show [data-sf-actor="pig-lap"]'); return e && e.offsetWidth === 52 && "sfFixed" in e.dataset; }, null, 40000);
  }, { mode: "window", cfg: { seasonal_preview: "ignat-ro:day" }, timeout: 90000 });

  h.test("the day on its real date, clear: the chase, then the plain trot lap (with the bundle), there and back over 8 s or more, with sparkles", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="pig"]'), null, 15000);
    assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.run.pick.id, sfTest.SHOW.run.pick.part]), ["ignat-ro", "day"]);
    await until(p, () => { const e = document.querySelector('#skyfolk-show [data-sf-actor="pig-lap"]'); return e && e.offsetWidth === 40; }, null, 45000);
    const lap = await p.evaluate(async () => {
      const q = () => document.querySelector('#skyfolk-show [data-sf-actor="pig-lap"]'), dirs = [], t0 = performance.now();
      let last = t0, sparkles = 0;
      while (performance.now() - last < 1500 && performance.now() - t0 < 20000) {
        const e = q();
        if (e) {
          last = performance.now();
          const d = e.fl.style.transform.includes("-1") ? -1 : 1;
          if (dirs[dirs.length - 1] !== d) dirs.push(d);
          sparkles = Math.max(sparkles, document.querySelectorAll("#skyfolk-show .pt[data-sf-fixed]").length);
        }
        await T.sleep(60);
      }
      return { dirs, ms: last - t0, sparkles };
    });
    assert.equal(lap.dirs.length, 2, `there and back: ${lap.dirs}`);
    assert.notEqual(lap.dirs[0], lap.dirs[1]);
    assert.ok(lap.ms >= 7500, `on the screen for ${Math.round(lap.ms)} ms (from the first sighting)`);
    assert.ok(lap.sparkles > 0, "sparkles behind him");
  }, { mode: "window", cfg: { ...ALONE, preview: { date: "2026-12-20", condition: "sunny", phase: "afternoon", band: "mild" } }, timeout: 90000 });

  h.test("fog: the farmer searches with a lantern, the pig tiptoes right behind him and leaps over him when he turns", async (p) => {
    const r = await p.evaluate(async () => {
      const q = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`);
      const sides = new Set();
      let behind = 0, glow = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 40000 && sides.size < 2) {
        const f = q("farmer"), g = q("pig");
        if (f && g) {
          glow = glow || !!f.querySelector(".glow");
          const a = T.rect(f), b = T.rect(g);
          if (Math.abs(a.b - b.b) < 2 && T.cards().some((k) => Math.abs(k.t - a.b) < 4)) {
            const facing = f.fl.style.transform.includes("-1") ? -1 : 1, side = Math.sign(b.x - a.x);
            if (side === -facing) behind++;
            sides.add(side);
          }
        }
        await T.sleep(60);
      }
      return { sides: sides.size, behind, glow };
    });
    assert.ok(r.glow, "the farmer's lantern glows");
    assert.ok(r.behind > 3, `the pig stays behind the farmer (${r.behind} samples)`);
    assert.equal(r.sides, 2, "the pig leapt over to his other side");
  }, { mode: "window", cfg: { seasonal_preview: "ignat-ro:day", preview: { condition: "fog", phase: "afternoon", band: "cool" } }, timeout: 90000 });

  h.test("afterglow, second day (phone): the pig munches corn next to the farmer, who feeds the hens on the same card", async (p) => {
    await until(p, () => T.decor("farmyard").length && T.decor("pig-snack").length, null, 40000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysFromDay]; }), ["after", 2]);
    const [yard] = await decorOnCard(p, "farmyard"), [snack] = await decorOnCard(p, "pig-snack");
    assert.ok(yard && snack, "both on card tops");
    assert.equal(yard, snack, "friends: on the same card");
    const overlap = await p.evaluate(() => { const a = __rect(T.decor("farmyard")[0]), b = __rect(T.decor("pig-snack")[0]); return a.right > b.left && b.right > a.left; });
    assert.equal(overlap, false, "side by side, not on top of each other");
    // the corn cob (4 × 8 art → 12 × 20 px)
    assert.ok(await p.evaluate(() => [...T.decor("pig-snack")[0].querySelectorAll(".ig-food img")].some((i) => i.height === 20)));
  }, { mode: "window", viewport: PHONE, cfg: { seasonal_preview: "ignat-ro:after:1" }, timeout: 90000 });

  h.test("afterglow on its real date (21 Dec), rain: the free pig strolls the cards in his scarf, then sits with an apple under a leaf", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="pig"]'), null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysFromDay]; }), ["ignat-ro", "after", 1]);
    await until(p, () => T.decor("pig-snack").length, null, 40000);
    const imgs = await p.evaluate(() => [...T.decor("pig-snack")[0].querySelectorAll("img")].map((i) => [i.width, i.height]));
    assert.ok(imgs.some(([w, hh]) => w === 14 * 3 && hh === 14), "the apple (5 × 5 art, 3 bites)");
    assert.ok(imgs.some(([w, hh]) => w === 44 && hh === 20), "the burdock leaf over him");
  }, { mode: "window", cfg: { ...ALONE, preview: { date: "2026-12-21", condition: "rainy", phase: "afternoon" } }, timeout: 90000 });
});

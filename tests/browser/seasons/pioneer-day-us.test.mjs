// Pioneer Day on the mock dashboard: one test for each time of day, the
// storm, dashboards without cards or with one row of them, and the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pioneer-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-01-15", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const onCard = (p, name, timeout = 30000) => until(p, (sel) => {
  const a = document.querySelector(sel);
  if (!a || +getComputedStyle(a).opacity < 0.9) return false;
  const r = T.rect(a);
  return T.cards().some((c) => r.b >= c.t - 3 && r.b <= c.t + 5 && r.x >= c.l && r.x <= c.r);
}, actor(name), timeout);
const parked = (p, child, timeout = 60000) => until(p, ([child]) => {
  const e = (T.decor("float")[0] || T.decor("table")[0] || document).querySelector(".parked");
  return !!e && e.dataset.child === child;
}, [child ? "1" : "0"], timeout);
const fireworks = (p) => p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-fw]").length);
// the handcart's place is outside the picture beside it, on the card
const clear = (p, id) => p.evaluate((id) => {
  const box = T.decor(id)[0], cart = box.querySelector(".parked").getBoundingClientRect();
  const others = [...box.querySelectorAll("img")].filter((i) => !i.closest(".parked") && !i.classList.contains("umbrella")).map((i) => i.parentElement.getBoundingClientRect()).filter((r) => r.width < 150);
  return others.every((r) => r.right <= cart.left + 1 || r.left >= cart.right - 1);
}, id);

describe("Pioneer Day", () => {
  h.test("small hours: the two adults with a lantern pull in beside the bare float; no child, no pennant, no fireworks", async (p) => {
    await until(p, () => T.decor("float").length === 1, null, 20000);
    await onCard(p, "cart");
    await parked(p, false);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').length + T.decor("float")[0].querySelectorAll(".pennant").length), 0);
    assert.ok(await p.evaluate(() => !!T.decor("float")[0].querySelector(".parked .glow")), "the lantern");
    assert.equal(await fireworks(p), 0);
    assert.ok(await clear(p, "float"));
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("dawn: the float with its pennants; the family with its child stays beside it", async (p) => {
    await until(p, () => T.decor("float")[0] && T.decor("float")[0].querySelectorAll("img.pennant").length === 2, null, 20000);
    await onCard(p, "cart");
    await parked(p, true);
    assert.ok(await clear(p, "float"));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("dawn after the small hours of the same date: the grown-ups stand at the float, only the child runs up and joins them", async (p) => {
    await parked(p, false);
    await p.evaluate(() => wb.setPreview({ date: "2026-01-15", condition: "sunny", phase: "dawn", rising: true }));
    await onCard(p, "child", 60000);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="cart"]')].filter((e) => +getComputedStyle(e).opacity > 0.5).length), 0, "the handcart is not walked in again");
    assert.equal(await p.evaluate(() => T.decor("float")[0].querySelector(".parked").dataset.child), "0", "the grown-ups wait at the float");
    await parked(p, true);
  }, { mode: "window", cfg: { ...cfg({ condition: "clear-night", phase: "night", rising: true }), breaks: true, play_minutes: 3 }, timeout: 180000 });

  h.test("a pose of the parked group changes its frame only: the lantern's glow and the float are not drawn anew", async (p) => {
    await parked(p, false);
    const r = await p.evaluate(async () => {
      const box = T.decor("float")[0], glow = box.querySelector(".parked .glow"), img = box.querySelector(".parked [data-sp] img"), seen = new Set();
      const t0 = performance.now();
      while (performance.now() - t0 < 6000) { seen.add(img.style.transform); await T.sleep(100); }
      return { poses: seen.size, same: box.querySelector(".parked .glow") === glow && box.querySelector(".parked [data-sp] img") === img };
    });
    assert.ok(r.poses >= 2, `${r.poses} poses seen`);
    assert.equal(r.same, true, "the same glow and picture all along");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("morning: the family with the handcart leads; then drummer, horn, float and a wagon, apart", async (p) => {
    await onCard(p, "cart");
    assert.equal(await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((e) => e.dataset.sfActor !== "cart" && +getComputedStyle(e).opacity > 0.5).length), 0, "nobody before the cart is whole");
    for (const name of ["drummer", "horn", "floatRig"]) await onCard(p, name, 45000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="wagon"], #skyfolk-show [data-sf-actor="rider"]'), null, 45000);
    const worst = await p.evaluate(async () => {
      let w = 0;
      for (let i = 0; i < 40; i++) {
        const r = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((e) => +getComputedStyle(e).opacity > 0.9).map((e) => T.rect(e))
          .filter((q) => q.l >= 0 && q.l + q.w <= innerWidth && T.cards().some((c) => q.b >= c.t - 3 && q.b <= c.t + 5 && q.x >= c.l && q.x <= c.r)); // standing on a card, not in a jump
        for (let a = 0; a < r.length; a++) for (let b = a + 1; b < r.length; b++) if (Math.abs(r[a].b - r[b].b) < 3) w = Math.max(w, Math.min(r[a].l + r[a].w, r[b].l + r[b].w) - Math.max(r[a].l, r[b].l));
        await T.sleep(150);
      }
      return w;
    });
    assert.ok(worst < 8, `neighbours overlap by ${Math.round(worst)} px`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning" }), timeout: 150000 });

  h.test("afternoon: the rider in the arena; the family walks up beside it and the child waves", async (p) => {
    await until(p, () => T.decor("arena").length === 1 && T.decor("arena")[0].querySelector(".rider img"), null, 20000);
    await onCard(p, "cart");
    await until(p, () => {
      const i = document.querySelector('#skyfolk-show [data-sf-actor="cart"] img.st');
      return !!i && /translateX\(-(714|816)px\)/.test(i.style.transform);
    }, null, 45000);
    const apart = await p.evaluate(() => {
      const a = document.querySelector('#skyfolk-show [data-sf-actor="cart"]').getBoundingClientRect(), fence = [...T.decor("arena")[0].querySelectorAll("img")].pop().getBoundingClientRect();
      return Math.min(a.right, fence.right) - Math.max(a.left, fence.left);
    });
    assert.ok(apart <= 0, `the cart stands ${apart} px into the fence`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("dusk: the family pulls in beside the table and a small bloom opens", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 20000);
    await parked(p, true);
    assert.ok(await clear(p, "table"));
    await until(p, () => document.querySelector("#skyfolk-show [data-fw]"), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), timeout: 120000 });

  h.test("evening in a storm: the table and the family, no fireworks", async (p) => {
    await parked(p, true);
    const n = await p.evaluate(async () => {
      let n = 0;
      for (let i = 0; i < 60; i++) { n += document.querySelectorAll("#skyfolk-show [data-fw]").length; await T.sleep(100); }
      return n;
    });
    assert.equal(n, 0);
    assert.ok(await p.evaluate(() => !!T.decor("table")[0].querySelector("img.brolly")), "an umbrella over the table");
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "night", rising: false }), timeout: 120000 });

  h.test("no cards at 390 px, evening: the family walks along the bottom to the middle and stands; it leaves by a fade, never cut away; nothing stands on a card", async (p) => {
    const r = await p.evaluate(async () => {
      const last = new Map(), cut = [];
      let mid = false, gone = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 45000 && gone < 2) {
        for (const e of document.querySelectorAll('#skyfolk-show [data-sf-actor="cart"]')) {
          const b = e.getBoundingClientRect(), o = +getComputedStyle(e).opacity;
          last.set(e, o);
          if (o > 0.9 && b.bottom > innerHeight - 20 && Math.abs((b.left + b.right) / 2 - innerWidth / 2) < 8) mid = true;
        }
        for (const [e, o] of last) if (!e.isConnected) { if (o > 0.5) cut.push(o); last.delete(e); gone++; }
        await T.sleep(40);
      }
      return { mid, gone, cut, table: T.decor("table").length };
    });
    assert.ok(r.mid, "the group stands in the middle at the bottom");
    assert.ok(r.gone >= 1, "a sequence ended");
    assert.deepEqual(r.cut, [], "removed while still shown");
    assert.equal(r.table, 0);
  }, { mode: "window", viewport: PHONE, query: { tiles: "0", stack: "0" }, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("no cards, dawn after the small hours of the same date: the family comes with its child", async (p) => {
    const bottom = (p, kind) => until(p, ([kind]) => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="cart"]')].some((e) => {
      const i = e.querySelector("img.st");
      return +getComputedStyle(e).opacity > 0.5 && e.getBoundingClientRect().bottom > innerHeight - 20 && i.getAttribute("src") === sfTest.season("pioneer-day-us").internals.sprites()[kind].url;
    }), [kind], 40000);
    await bottom(p, "cartEarly");
    await p.evaluate(() => wb.setPreview({ date: "2026-01-15", condition: "sunny", phase: "dawn", rising: true }));
    await bottom(p, "cart");
  }, { mode: "window", viewport: PHONE, query: { tiles: "0", stack: "0" }, cfg: { ...cfg({ condition: "clear-night", phase: "night", rising: true }), breaks: true, play_minutes: 3 }, timeout: 150000 });

  h.test("one row of cards under the strip, dusk and then the evening of the same date: the family is never on view twice", async (p) => {
    const most = (ms) => p.evaluate(async (ms) => {
      let most = 0, seen = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < ms) {
        const parked = [...document.querySelectorAll(".parked")].filter((e) => e.getBoundingClientRect().width > 0).length;
        const walking = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="cart"]')].filter((e) => +getComputedStyle(e).opacity > 0.3).length;
        most = Math.max(most, parked + walking);
        seen += parked + walking > 0;
        await T.sleep(100);
      }
      return { most, seen };
    }, ms);
    await until(p, () => T.decor("table").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => !!sfTest.DECOR.cards.standIn), true, "the cards stand in");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="cart"]'), null, 30000);
    const dusk = await most(12000);
    await p.evaluate(() => wb.setPreview({ date: "2026-01-15", condition: "clear-night", phase: "night", rising: false }));
    await until(p, () => T.decor("table").length === 1 && document.querySelector('#skyfolk-show [data-sf-actor="cart"]'), null, 30000);
    const night = await most(15000);
    assert.ok(dusk.seen && night.seen, "the family is on view");
    assert.deepEqual([dusk.most, night.most], [1, 1], "one family at a time");
  }, { mode: "window", query: { sections: "4", tiles: "2", stack: "0" }, cfg: { ...cfg({ condition: "partlycloudy", phase: "dusk", rising: false }), breaks: true, play_minutes: 3 }, timeout: 150000 });

  h.test("on its real date (24 July 2027, this show alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await onCard(p, "cart");
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["usa"] }, preview: { date: "2027-07-24", condition: "cloudy", phase: "morning" } }, timeout: 90000 });
});

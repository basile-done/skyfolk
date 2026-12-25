// St. Lucia Day on the mock dashboard: at dawn the company comes out of the
// doorway, Lucia first and farthest, nobody on another or on the room; in the
// morning the tray goes round and everyone holds a bun; in the small hours
// the grown-up sets the plate straight; later the table with the unlit crown
// and the grown-up; on a phone and with no cards. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "st-lucia-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 6, ...wx } });
const DAWN = { condition: "clear-night", phase: "dawn", rising: true };

const install = (p) => p.evaluate(() => {
  const ALL = "#skyfolk-show [data-sf-actor]";
  window.__who = (name) => [...document.querySelectorAll(name ? `#skyfolk-show [data-sf-actor="${name}"]` : ALL)]
    .filter((a) => +getComputedStyle(a).opacity > 0.9).map((a) => ({ name: a.dataset.sfActor, r: a.getBoundingClientRect(), el: a }));
  window.__room = () => (T.decor("room")[0] || document.querySelector("#skyfolk-show [data-sf-room]"));
  // figures that have left the doorway, sorted left to right, and the room
  window.__placed = () => {
    const room = __room();
    if (!room) return null;
    const b = room.getBoundingClientRect(), f = __who().sort((m, n) => m.r.left - n.r.left);
    return { b: [b.left, b.right], f: f.map((a) => ({ name: a.name, l: a.r.left, r: a.r.right, moving: a.el.getAnimations().length > 0 })) };
  };
});
// How many the sequence brings: all are made at once, so wait until there are three or more.
const cast = async (p) => (await until(p, () => {
  const n = document.querySelectorAll("#skyfolk-show [data-sf-actor]").length;
  return n >= 3 && n;
}, null, 5000)).jsonValue();
// Everyone at rest beside the room: nobody on another, nobody on the room.
async function assertStanding(p, count) {
  const v = await (await until(p, (n) => {
    const s = __placed(), door = __room() && __room().querySelector('[data-k="door"]');
    return s && s.f.length === n && door && door.dataset.open === "0" && s;
  }, count, 30000)).jsonValue();
  const lucia = v.f.find((a) => a.name === "lucia"), right = lucia.l > v.b[0];
  for (let i = 1; i < v.f.length; i++) assert.ok(v.f[i].l >= v.f[i - 1].r - 3, `${v.f[i - 1].name} and ${v.f[i].name} apart`);
  for (const a of v.f) assert.ok(right ? a.l >= v.b[1] - 1 : a.r <= v.b[0] + 1, `${a.name} clear of the room`);
  assert.equal((right ? v.f[v.f.length - 1] : v.f[0]).name, "lucia", "Lucia farthest from the door");
}

describe("St. Lucia Day", () => {
  h.test("dawn: the doorway, then the company, Lucia first with her halo, standing apart beside the room, singing", async (p) => {
    await install(p);
    await until(p, () => __who("lucia").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __who().length), 1, "Lucia first out");
    await assertStanding(p, await cast(p));
    assert.equal(await p.evaluate(() => !!__who("lucia")[0].el.querySelector('[data-look="halo"]')), true);
    await until(p, () => document.querySelectorAll("#skyfolk-show .sl-note").length > 0, null, 15000);
  }, { mode: "window", cfg: cfg(DAWN), timeout: 120000 });

  h.test("morning: the tray goes round from hand to hand until every figure, the carrier too, holds one bun, and is put away", async (p) => {
    await install(p);
    await until(p, () => __who("lucia").length === 1 && document.querySelector('#skyfolk-show [data-look="tray"]'), null, 20000);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-k="passing"]'), null, 40000);
    await until(p, () => {
      const all = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")];
      return all.length > 2 && all.every((a) => a.querySelectorAll('[data-look="bun"]').length === 1)
        && !document.querySelector('#skyfolk-show [data-look="tray"]');
    }, null, 45000);
    // the round was finished: the next entrance brings a full tray again, nobody holding a bun yet
    await until(p, () => !!document.querySelector('#skyfolk-show [data-look="tray"]')
      && !document.querySelector('#skyfolk-show [data-look="bun"]'), null, 45000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }), timeout: 180000 });

  h.test("small hours: the plate stands askew until the grown-up, her hand at it, sets it straight", async (p) => {
    await install(p);
    await until(p, () => __who("grownup").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __room().querySelector('[data-k="plate"]').dataset.askew), "1");
    const r = await (await until(p, () => {
      const room = __room(), plate = room && room.querySelector('[data-k="plate"]'), g = __who("grownup")[0];
      if (!plate || !g || plate.dataset.askew !== "0") return null;
      const b = plate.getBoundingClientRect();
      return { gap: Math.max(b.left - g.r.right, g.r.left - b.right) };
    }, null, 20000)).jsonValue();
    assert.ok(r.gap <= 0, `her reach ends ${r.gap} px short of the plate`);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("evening: the unlit crown and two buns on the table; the grown-up alone beside it", async (p) => {
    await install(p);
    await until(p, () => __who("grownup").length === 1, null, 20000);
    const r = await p.evaluate(() => {
      const room = __room(), b = room.getBoundingClientRect(), g = __who("grownup")[0].r;
      return { crown: !!room.querySelector('[data-k="crown"]'), buns: room.querySelector('[data-k="plate"]').dataset.buns, door: !!room.querySelector('[data-k="door"]'),
        clear: g.left >= b.right - 1 || g.right <= b.left + 1, others: document.querySelectorAll('#skyfolk-show [data-sf-actor]:not([data-sf-actor="grownup"])').length };
    });
    assert.deepEqual(r, { crown: true, buns: "2", door: false, clear: true, others: 0 });
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "night", rising: false }), timeout: 90000 });

  h.test("rain at dawn: nobody takes an umbrella, the window rains", async (p) => {
    await install(p);
    await until(p, () => __who().length >= 3, null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"], #skyfolk-show [data-look="snow"]').length), 0);
    assert.equal(await p.evaluate(() => __room().querySelector('[data-k="pane"] img').getAnimations().length > 0), true);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("a phone: one card holds the room and the company", async (p) => {
    await install(p);
    await until(p, () => __who("lucia").length === 1, null, 20000);
    const n = await cast(p);
    assert.ok(n >= 3, `${n}`);
    await assertStanding(p, n);
  }, { mode: "window", cfg: cfg(DAWN), viewport: { width: 390, height: 800 }, timeout: 120000 });

  h.test("no cards: the room stands on the screen's bottom edge, the company apart beside it", async (p) => {
    await install(p);
    await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-room]") && __who("lucia").length === 1, null, 20000);
    const n = await cast(p);
    await assertStanding(p, n);
    assert.ok(await p.evaluate(() => __who("lucia")[0].r.bottom > innerHeight - 8));
  }, { mode: "window", cfg: cfg(DAWN), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("on its real date: 13 December 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-13", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

// Le Schieweschlawe on the mock dashboard: the small-hours watch, one disc at
// a time and never brighter, figures clear of the fire and of each other, the
// embers after six discs, one row and phone width along the bottom edge.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE, snap } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "schieweschlawe-fr";
const cfg = (phase, condition = "clear-night", o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview: { date: "2027-02-14", condition, phase, temperature: 8, ...o } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.9 && r.left < innerWidth && r.right > 0;
  });
  window.__discs = () => [...document.querySelectorAll('[data-sw="disc"]')];
  window.__rect = (el) => { const r = el.getBoundingClientRect(); return { left: r.left, right: r.right, top: r.top, bottom: r.bottom }; };
  window.__fire = () => T.decor("fire")[0]?.querySelector(".ember-f") || document.querySelector('[data-sw="fire"]');
  window.__log = { most: 0, rose: 0, seen: 0, near: [], touch: [] };
  let last = null, lastOp = 1;
  const tick = () => {
    const d = __discs();
    __log.most = Math.max(__log.most, d.length);
    if (d[0]) {
      const op = +getComputedStyle(d[0]).opacity;
      if (d[0] !== last) { last = d[0]; lastOp = op; __log.seen++; }
      if (op > lastOp + 0.001) __log.rose++;
      lastOp = op;
    }
    const f = __fire(), actors = __seen();
    if (f) {
      const fr = f.getBoundingClientRect();
      for (const a of actors) { const r = a.getBoundingClientRect(); if (r.right > fr.left - 23 && r.left < fr.right + 23 && r.bottom > fr.top) __log.near.push(a.dataset.sfActor); }
    }
    for (let i = 0; i < actors.length; i++) for (let j = i + 1; j < actors.length; j++) {
      const a = actors[i].getBoundingClientRect(), b = actors[j].getBoundingClientRect();
      if (a.left < b.right - 1 && a.right > b.left + 1 && a.top < b.bottom && a.bottom > b.top) __log.touch.push(actors[i].dataset.sfActor + "/" + actors[j].dataset.sfActor);
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
const log = (p) => p.evaluate(() => __log);
const assertStage = (l) => {
  assert.equal(l.most, 1, "exactly one disc at a time");
  assert.equal(l.rose, 0, "the disc never brightens");
  assert.deepEqual([...new Set(l.near)], [], "figures keep clear of the fire");
  assert.deepEqual([...new Set(l.touch)], [], "figures keep apart");
};

describe("schieweschlawe-fr", () => {
  h.test("the evening: fire, three figures and one disc at a time, never brighter", async (p) => {
    await install(p);
    await until(p, () => T.decor("fire").length === 1 && __seen("thrower").length && __seen("heater").length && __seen("child").length, null, 40000);
    await until(p, () => __discs().length === 1, null, 40000);
    await until(p, () => !__discs().length, null, 20000);
    await until(p, () => __log.seen >= 2, null, 60000);
    await until(p, () => __log.most >= 1);
    assertStage(await log(p));
  }, { cfg: cfg("night", "clear-night", { rising: false }) });

  h.test("dusk: the discs are heated and the first one flies", async (p) => {
    await install(p);
    await until(p, () => __seen("heater").length && __seen("thrower").length && __seen("child").length, null, 40000);
    await until(p, () => __discs().length === 1, null, 40000);
    await until(p, () => __log.most >= 1);
    assertStage(await log(p));
  }, { cfg: cfg("dusk") });

  h.test("the small hours: unlit wood, one watcher, the rod left by the stone, no child", async (p) => {
    await install(p);
    await until(p, () => __seen("watcher").length === 1 && T.decor("fire").length === 1, null, 40000);
    await until(p, () => !!T.decor("fire")[0].querySelector('[data-sw="rod"]'), null, 30000);
    assert.equal(await p.evaluate(() => __seen("child").length + __seen("heater").length), 0);
    assert.equal(await p.evaluate(() => +getComputedStyle(T.decor("fire")[0].querySelector(".ember-g")).opacity), 0);
    assert.deepEqual([...new Set((await log(p)).near)], []);
  }, { cfg: cfg("night", "clear-night", { rising: true }) });

  h.test("phone width: the clearing and one disc", async (p) => {
    await install(p);
    await until(p, () => __fire() && __seen("thrower").length, null, 40000);
    await until(p, () => __discs().length === 1, null, 40000);
    await until(p, () => __log.most >= 1);
    assertStage(await log(p));
  }, { cfg: cfg("night", "clear-night", { rising: false }), viewport: PHONE });

  for (const [name, viewport] of [["desktop", undefined], ["phone", PHONE]]) {
    h.test(`no cards, ${name}: the clearing stands along the bottom of the screen and one disc flies`, async (p) => {
      await install(p);
      await until(p, () => document.querySelector('[data-sw="clearing"]') && __seen("thrower").length && __seen("heater").length && __seen("child").length, null, 40000);
      const feet = await p.evaluate(() => [...__seen(), document.querySelector('[data-sw="clearing"]')].map((a) => innerHeight - a.getBoundingClientRect().bottom));
      assert.ok(feet.every((d) => d >= -1 && d < 30), `all on the bottom edge: ${feet}`);
      await snap(p, `sw-nocards-${name}-a`);
      await until(p, () => __discs().length === 1, null, 40000);
      await until(p, () => __log.most >= 1);
      await snap(p, `sw-nocards-${name}-b`);
      assertStage(await log(p));
      assert.equal(await p.evaluate(() => T.decor("fire").length), 0);
    }, { mode: "window", viewport, cfg: cfg("night", "clear-night", { rising: false }), query: { tiles: "0", stack: "0" }, timeout: 90000 });
  }
});

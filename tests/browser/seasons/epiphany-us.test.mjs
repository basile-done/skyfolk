// Epiphany in Tarpon Springs on the mock dashboard: the dove, the dive (the
// cross only ever falling or in the finder's hand), the docks, the quiet
// scenes, the water that stays between sequences, and where it goes when a
// low weather strip scrolls or the screen turns. Dialogs and teardown: the
// conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, frames } from "../lib/helpers.mjs";

const h = harness();
const ID = "epiphany-us";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const count = (p, name) => p.locator(actor(name)).count();
const on = (extra) => ({ ...only(ID), preview: { date: "2027-01-06", condition: "sunny", ...extra } });
const WAIT = 60000;

// In the page: what is on view, sampled on every frame into window.film
// until stop() is true (a string of a function), at most ms. Each row: t, the
// visible things by name ([middle x, top, bottom, opacity, z] each).
const film = (p, stop, ms = 60000) => p.evaluate(([stopSrc, ms]) => new Promise((done) => {
  const stop = eval(stopSrc), rows = [], t0 = performance.now();
  const tick = () => {
    const row = { t: performance.now() - t0, all: {} };
    for (const e of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const o = +getComputedStyle(e).opacity;
      if (o < 0.05) continue;
      const q = __rect(e);
      (row.all[e.dataset.sfActor] ||= []).push([(q.left + q.right) / 2 - innerWidth / 2, q.top - innerHeight, q.bottom - innerHeight, o, +e.style.zIndex]);
    }
    rows.push(row);
    if (stop(row, rows) || row.t > ms) done(rows); else requestAnimationFrame(tick);
  };
  tick();
}), [stop, ms]);
const n = (row, name) => (row.all[name] || []).length;

describe(ID, () => {
  h.test("the afternoon in its order: the dove, then the dive, then the docks", async (p) => {
    const rows = await film(p, "(r) => !!r.all.table", 100000), first = (name) => rows.findIndex((r) => n(r, name));
    const order = ["dove", "diver", "cross", "finder", "table"].map(first);
    assert.ok(order.every((v, i) => v >= 0 && (!i || v > order[i - 1])), `the first frames of the dove, the boys, the cross, the finder, the table: ${order}`);
    // the cross: one at most, only in the air or in his hand, and never seen
    // from the splash until he has it, nor without him afterwards
    assert.ok(rows.every((r) => n(r, "cross") + n(r, "finder") <= 1), "one cross at most");
    const cross = rows.flatMap((r, i) => (n(r, "cross") ? [i] : [])), held = rows.flatMap((r, i) => (n(r, "finder") ? [i] : []));
    assert.equal(cross.at(-1) - cross[0] + 1, cross.length, "it falls once");
    assert.ok(cross.at(-1) < held[0], "he has it only after it went under");
    assert.equal(held.at(-1) - held[0] + 1, held.length, "and holds it until the scene fades");
    // it goes under the front waves, from the side, in front of the back ones
    const pos = cross.map((i) => rows[i].all.cross[0]), z = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show .ep-water")].map((e) => +e.style.zIndex));
    assert.ok(pos[0][0] > pos.at(-1)[0] + 20 && pos[0][1] < pos.at(-1)[1] - 80, "a low arc from above");
    assert.ok(pos.at(-1)[1] >= -30, `under the front waves at the end (its top ${pos.at(-1)[1]} px from the bottom of the screen)`);
    assert.ok(z[0] < pos.at(-1)[4] && pos.at(-1)[4] < z[1], "between the back and the front waves");
    // every boy moves towards the place where it went in
    const from = rows[cross[0]].all.diver.map((d) => Math.abs(d[0])), wet = rows.slice(cross.at(-1), held[0]).filter((r) => n(r, "diver") === 6);
    assert.equal(from.length, 6);
    const last = wet.at(-1).all.diver.map((d) => Math.abs(d[0]));
    last.forEach((x, i) => assert.ok(x < from[i] - 15, `boy ${i}: from ${from[i]} to ${x} px from the place`));
    assert.equal(await count(p, "row"), 2);
    // the dive is the longest thing on view so far, the finder most of it
    const span = (name) => { const t = rows.filter((r) => n(r, name)).map((r) => r.t); return t.at(-1) - t[0]; };
    assert.ok(span("finder") > 12000 && span("finder") > span("bearer"), `the finder ${span("finder")} ms, the dove bearer ${span("bearer")} ms`);
  }, { mode: "window", cfg: on({ phase: "afternoon" }), timeout: 150000 });

  h.test("the white dove rises from the young woman's hands, clear of her, and is gone in the air", async (p) => {
    const rows = (await film(p, "(r, all) => !r.all.dove && all.some((q) => q.all.dove)")).filter((r) => n(r, "dove"));
    const tops = rows.map((r) => r.all.dove[0][1]);
    assert.ok(tops[0] - Math.min(...tops) > 120, `it climbs ${tops[0] - Math.min(...tops)} px`);
    assert.ok(rows.every((r) => n(r, "bearer") === 1 && !n(r, "cross")));
    assert.ok(rows.at(-1).all.dove[0][3] < 0.4, "it fades in flight");
  }, { mode: "window", cfg: on({ phase: "afternoon", noon: true }), timeout: 90000 });

  h.test("the morning: two sponge boats at the dock, no cross and no divers", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 2, actor("sponge"), WAIT);
    assert.equal(await count(p, "folk"), 1);
    assert.equal(await count(p, "diver") + await count(p, "cross") + await count(p, "finder"), 0);
  }, { mode: "window", cfg: on({ phase: "morning" }) });

  h.test("the evening: lamps by the water, and the same scene stays on view from one sequence to the next", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 2, actor("lamp"), WAIT);
    await until(p, () => +getComputedStyle(document.querySelector("#skyfolk-show .ep-bayou")).opacity > 0.99);
    const r = await p.evaluate(async (s) => {
      const lamp = document.querySelector(s), water = document.querySelector("#skyfolk-show .ep-water"), out = { min: 1, gone: 0, other: 0 }, t0 = performance.now();
      while (performance.now() - t0 < 25000) { // over the 12 s sequence and the pause after it
        const o = [document.querySelector("#skyfolk-show .ep-bayou"), document.querySelector(s)].map((e) => (e ? +getComputedStyle(e).opacity : 0));
        if (performance.now() - t0 > 1000) out.min = Math.min(out.min, ...o);
        if (!lamp.isConnected || !water.isConnected) out.gone++;
        out.other += document.querySelectorAll('#skyfolk-show :is([data-sf-actor="diver"],[data-sf-actor="dove"],[data-sf-actor="cross"],[data-sf-actor="finder"])').length;
        await T.sleep(50);
      }
      return out;
    }, actor("lamp"));
    assert.deepEqual(r, { min: 1, gone: 0, other: 0 }, "nothing fades or is drawn anew; no dove, boy or cross");
  }, { mode: "window", cfg: on({ phase: "night", rising: false }), timeout: 90000 });

  h.test("later in the afternoon: food and music on the docks, umbrellas in rain; the water never left", async (p) => {
    await until(p, () => document.querySelector("#skyfolk-show .ep-water"), null, WAIT);
    await p.evaluate(() => { window.water0 = document.querySelector("#skyfolk-show .ep-water"); });
    await until(p, (s) => document.querySelector(s), actor("table"), 100000);
    assert.equal(await count(p, "folk"), 4);
    assert.equal(await p.locator('#skyfolk-show [data-look="umbrella"]').count(), 4);
    assert.ok(await p.evaluate(() => water0.isConnected && +getComputedStyle(water0.closest(".ep-bayou")).opacity > 0.99), "the water of the first scene");
  }, { mode: "window", cfg: on({ phase: "afternoon", condition: "rainy" }), timeout: 150000 });

  // [the water's bottom, the strip's top and bottom, the screen's height]
  const lie = () => { const w = __rect(document.querySelector("#skyfolk-show .ep-water")), s = __rect(wb.shadowRoot.querySelector("ha-card")); return { top: w.top, bottom: w.bottom, strip: [s.top, s.bottom], vh: innerHeight, on: +getComputedStyle(document.querySelector("#skyfolk-show .ep-bayou")).opacity }; };
  h.test("a low weather strip: the water stands above it, and after a scroll it leaves the strip and stands clear again", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 2, actor("sponge"), WAIT);
    await until(p, () => +getComputedStyle(document.querySelector("#skyfolk-show .ep-bayou")).opacity > 0.99);
    const a = await p.evaluate(lie);
    assert.ok(a.strip[0] > a.vh / 2 && a.bottom <= a.strip[0] && a.bottom > a.strip[0] - 6, `just above the strip: ${JSON.stringify(a)}`);
    await p.evaluate((s) => { window.boat0 = document.querySelector(s); scrollBy(0, 60); }, actor("sponge"));
    await frames(p, 2);
    const moved = await p.evaluate(lie);
    assert.ok(moved.strip[0] <= a.strip[0] - 50, "the strip scrolled");
    await until(p, (src) => { const q = eval(src)(); return q.on < 0.05 || q.bottom <= q.strip[0]; }, `(${lie})`, 5000);
    await until(p, (src) => { const q = eval(src)(); return q.on > 0.99 && (q.bottom <= q.strip[0] || q.top >= q.strip[1]); }, `(${lie})`, 5000);
    assert.ok(await p.evaluate(() => boat0.isConnected), "the scene went on, not over again");
  }, { mode: "window", viewport: { width: 1280, height: 560 }, cfg: on({ phase: "morning" }), query: { above: "16" }, timeout: 90000 });

  h.test("a low weather strip that moves 1 px takes the water with it; one a card pushes up is left without a scroll; the man walks on", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 2, actor("sponge"), WAIT);
    await until(p, () => +getComputedStyle(document.querySelector("#skyfolk-show .ep-bayou")).opacity > 0.99);
    const walks = () => p.evaluate(async (s) => {
      const x = () => Math.round(__rect(document.querySelector(s)).left), x0 = x(), t0 = performance.now();
      while (performance.now() - t0 < 25000) { if (Math.abs(x() - x0) > 20) return true; await T.sleep(100); }
      return false;
    }, actor("folk"));
    const a = await p.evaluate(lie);
    await p.evaluate(() => scrollBy(0, 1));
    await until(p, (src) => { const q = eval(src)(); return q.on > 0.99 && q.bottom <= q.strip[0]; }, `(${lie})`, 5000);
    const b = await p.evaluate(lie);
    assert.equal(b.strip[0], a.strip[0] - 1);
    // past the sequence he was in, he must start another
    await p.evaluate(() => T.sleep(15000));
    assert.ok(await walks(), "after 1 px of scrolling the scene goes on");
    await p.evaluate(() => { wb.style.position = "relative"; wb.style.top = "-30px"; });
    await until(p, (src) => { const q = eval(src)(); return q.on > 0.99 && q.bottom <= q.strip[0]; }, `(${lie})`, 5000);
    const c = await p.evaluate(lie);
    assert.ok(c.strip[0] <= b.strip[0] - 29 && c.bottom > c.strip[0] - 6, `clear of the strip again: ${JSON.stringify(c)}`);
  }, { mode: "window", viewport: { width: 1280, height: 560 }, cfg: on({ phase: "morning" }), query: { above: "16" }, timeout: 120000 });

  h.test("a short screen: no figure of the afternoon reaches into the weather strip; the dove waits for a taller one", async (p) => {
    const bottom = await p.evaluate(() => Math.ceil(__rect(wb.shadowRoot.querySelector("ha-card")).bottom));
    await p.setViewportSize({ width: 1280, height: bottom + 124 });
    const r = await p.evaluate(() => new Promise((done) => {
      const out = { worst: Infinity, dove: 0, held: 0 }, t0 = performance.now();
      const tick = () => {
        const s = __rect(wb.shadowRoot.querySelector("ha-card"));
        for (const e of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
          if (+getComputedStyle(e).opacity < 0.2 || +getComputedStyle(e.closest(".ep-bayou")).opacity < 0.2) continue;
          out.worst = Math.min(out.worst, __rect(e).top - s.bottom);
          if (e.dataset.sfActor === "dove") out.dove++;
          if (e.dataset.sfActor === "finder") out.held++;
        }
        if (out.held > 60 || performance.now() - t0 > 60000) done(out); else requestAnimationFrame(tick);
      };
      tick();
    }));
    assert.ok(r.worst >= 0, `the highest figure ${r.worst} px under the strip`);
    assert.ok(r.held > 60, "the dive plays");
    assert.equal(r.dove, 0);
  }, { mode: "window", viewport: { width: 1280, height: 330 }, cfg: on({ phase: "afternoon" }), timeout: 90000 });

  h.test("rain, then dusk, over the evening scene: only what they change fades; the boats, the dock and the people stay", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 2, actor("sponge"), WAIT);
    const looks = '#skyfolk-show [data-look="umbrella"]';
    await p.evaluate(() => { window.kept = [...document.querySelectorAll("#skyfolk-show [data-sf-actor], #skyfolk-show .ep-dock")]; });
    assert.equal(await p.locator(looks).count(), 0);
    const cfg = (extra) => wb.setPreview({ date: "2027-01-06", ...extra });
    await p.evaluate(cfg, { condition: "rainy", phase: "dusk" });
    await until(p, (s) => document.querySelectorAll(s).length === 2, looks, 30000);
    await p.evaluate(cfg, { condition: "snowy", phase: "night", rising: false });
    await until(p, (s) => !document.querySelector(s) && document.querySelectorAll('#skyfolk-show [data-look="snow"]').length === 5, looks, 30000);
    assert.ok(await p.evaluate(() => kept.length === 7 && kept.every((e) => e.isConnected && +getComputedStyle(e).opacity > 0.99)), "nobody was drawn anew");
  }, { mode: "window", cfg: on({ phase: "dusk", condition: "cloudy" }), timeout: 90000 });

  const fits = ([s, k]) => { const r = [...document.querySelectorAll(s)].map((e) => __rect(e)), w = __rect(document.querySelector("#skyfolk-show .ep-water")); return r.length === k && r.every((q) => q.left >= 0 && q.right <= innerWidth && q.bottom > innerHeight - 40 && q.bottom < innerHeight + 10) && Math.abs(w.bottom - innerHeight) < 1 && w.width === innerWidth; };
  h.test("a turned phone and a browser bar that folds: the same boats, on the bottom of the new screen", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 2, actor("sponge"), WAIT);
    assert.ok(await p.evaluate(fits, [actor("sponge"), 2]), "390 x 844");
    await p.evaluate((s) => { window.boat0 = document.querySelector(s); }, actor("sponge"));
    for (const [width, height] of [[844, 390], [390, 844], [390, 700], [390, 780], [844, 390]]) {
      await p.setViewportSize({ width, height });
      await until(p, fits, [actor("sponge"), 2], 5000);
    }
    assert.ok(await p.evaluate(() => boat0.isConnected), "carried along, not drawn anew");
  }, { mode: "window", viewport: { width: 390, height: 844 }, cfg: on({ phase: "morning" }), timeout: 90000 });

  h.test("phone width: the dive fits the screen, boats and boys alike", async (p) => {
    await until(p, ([boys, boats]) => document.querySelectorAll(boys).length === 6 && document.querySelectorAll(boats).length === 2, [actor("diver"), actor("row")], WAIT);
    const r = await p.evaluate((s) => [...document.querySelectorAll(s)].map((e) => { const q = __rect(e); return q.left >= 0 && q.right <= innerWidth; }), `${actor("row")}, ${actor("diver")}`);
    assert.deepEqual(r, Array(8).fill(true));
  }, { mode: "window", viewport: { ...PHONE, width: 320 }, cfg: on({ phase: "afternoon" }) });
});

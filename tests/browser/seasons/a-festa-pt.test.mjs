// A Festa on the mock dashboard: cocoa on the church steps at dawn (steam,
// notes, nobody in the doorway), the night market under its lit string of
// lights, the guitar slung in the rain, the flowers going on the arch by a
// cross-fade, the lamps lit at dusk with nobody ever over the small Child,
// the visits with the covered dish to two nativities, a stroll without
// cards, the rain at the nativity (umbrellas count), the market on a narrow
// card, two cards, a phone, a halt during a late arrival, and the real dates
// with the show switched on.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "a-festa-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (pv, wx) => ({ ...ON, seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
const night = (extra) => ({ condition: "clear-night", phase: "night", rising: false, ...extra });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("a-festa-pt").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__box = (id) => T.decor(id)[0] || null;
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth); };
  window.__decoF = (id) => { const b = __box(id); return b ? __frameOf(b.querySelector(".af-a img")) : null; };
  window.__url = (name) => I.sprites()[name].url;
  window.__propF = (a, name) => { const w = a.querySelector(`[data-look="${name}"] img`); return w ? __frameOf(w) : null; };
  window.__child = (id = "lapinha") => {
    const b = __box(id);
    if (!b) return null;
    const r = __rect(b), x = r.left + (I.CHILD.x + 1) * 2, y = r.top + (I.CHILD.y + 1) * 2;
    return { l: x, t: y, r: x + 6, b: y + 10 };
  };
  window.__overChild = (id) => {
    const c = __child(id);
    if (!c) return [];
    return [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.05).filter((a) => {
      return [__rect(a), ...[...a.querySelectorAll("[data-look]")].map((l) => l.getBoundingClientRect())].some((r) => r.width && r.left < c.r && r.right > c.l && r.top < c.b && r.bottom > c.t);
    }).map((a) => a.dataset.sfActor);
  };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};
// sample for ms: nobody ever over the Child of the nativity `id`
const neverOver = (p, id, ms) => p.evaluate(async ({ id, ms }) => {
  const hits = new Set();
  for (let t = 0; t < ms; t += 100) { for (const n of __overChild(id)) hits.add(n); await __sleep(100); }
  return [...hits];
}, { id, ms });

describe("A Festa", () => {
  h.test("22 Dec, dawn: the church and the nativity are up; three on the steps, none in the doorway; steam and notes rise", async (p) => {
    await install(p);
    assert.deepEqual((await ctxOf(p)).slice(0, 2), [ID, "lead"]);
    await until(p, () => !!__box("adro") && !!__box("lapinha"), null, 15000);
    await until(p, () => __seen().length >= 3, null, 20000);
    const r = await p.evaluate(async () => {
      const b = __rect(__box("adro")), door = b.left + (14.5 + 1) * 2 + 1, out = { steam: false, note: false, inDoor: [] };
      for (let t = 0; t < 14000 && !(out.steam && out.note); t += 100) {
        for (const img of document.querySelectorAll("#skyfolk-show img")) {
          const s = img.getAttribute("src");
          if (s === __url("vapor")) out.steam = true;
          if (s === __url("nota")) out.note = true;
        }
        for (const a of __seen()) { const r = __rect(a); if (Math.abs((r.left + r.right) / 2 - door) < 12) out.inDoor.push(a.dataset.sfActor); }
        await __sleep(100);
      }
      return out;
    });
    assert.ok(r.steam, "steam"); assert.ok(r.note, "notes");
    assert.deepEqual(r.inDoor, [], "nobody in the doorway");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("23 Dec, evening: the stall heaped, the lights lit, the seller and the musician; a basket fills", async (p) => {
    await install(p);
    await until(p, () => __decoF("barraca") === 2, null, 15000);
    assert.equal(await p.evaluate(() => { const b = __box("luzes"), l = b && b.querySelector(".af-lit"); return l ? +getComputedStyle(l).opacity : 0; }), 1);
    await until(p, () => __seen("vendedor").length === 1 && __seen("tocador").length === 1, null, 30000);
    await until(p, () => __seen("freguesa").some((a) => __propF(a, "cesto") === 1), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, night()), timeout: 90000 });

  h.test("23 Dec, rain: the guitar stays slung throughout", async (p) => {
    await install(p);
    await until(p, () => __seen("tocador").length === 1, null, 30000);
    const fs = await p.evaluate(async () => { const s = new Set(); for (let t = 0; t < 15000; t += 150) { for (const a of __seen("tocador")) s.add(__propF(a, "braguinha")); await __sleep(150); } return [...s]; });
    assert.deepEqual(fs, [1]);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, night({ condition: "rainy" })), timeout: 90000 });

  h.test("24 Dec, morning: the flowers go on the arch, a cross-fade from the greens to the dressed nativity", async (p) => {
    await install(p);
    await until(p, () => __decoF("lapinha") === 0, null, 15000);
    await until(p, () => T.decor("lapinha").length === 2, null, 70000); // the cross-fade: the old box over the new
    await until(p, () => __decoF("lapinha") === 2, null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("25 Dec, dusk: the nativity lit, two glows; nobody ever over the Child", async (p) => {
    await install(p);
    await until(p, () => __decoF("lapinha") === 3 && __box("lapinha").querySelectorAll(".af-a .glow").length === 2, null, 40000);
    assert.deepEqual(await neverOver(p, "lapinha", 25000), []);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "dusk", rising: false }), timeout: 90000 });

  for (const [what, pv, wx, ms] of [
    ["25 Dec, dusk (the lamps lit)", "day:1", { phase: "dusk", rising: false }, 25000],
    ["25 Dec, afternoon (music at home)", "day:1", { phase: "afternoon" }, 25000],
    ["25 Dec, evening (by the lit nativity)", "day:1", { phase: "night", rising: false }, 25000],
    ["22 Dec, morning (the walk home, then tending the lamps)", "lead", { phase: "morning", rising: true }, 50000],
  ]) h.test(`rain, ${what}: umbrellas up, and no person or umbrella ever over the Child`, async (p) => {
    await install(p);
    await until(p, () => !!__box("lapinha"), null, 15000);
    const over = neverOver(p, "lapinha", ms);
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor] [data-look="umbrella"]'), null, 50000);
    assert.deepEqual(await over, []);
  }, { mode: "window", cfg: cfg(`${ID}:${pv}`, { condition: "rainy", ...wx }), timeout: 120000 });

  h.test("23 Dec, rain: the seller under the awning has no umbrella; one shopper", async (p) => {
    await install(p);
    await until(p, () => __seen("vendedor").length === 1 && __seen("freguesa").length === 1, null, 30000);
    const r = await p.evaluate(async () => { const o = { sel: 0, shoppers: 0 }; for (let t = 0; t < 8000; t += 200) { if (__seen("vendedor").some((a) => a.querySelector('[data-look="umbrella"]'))) o.sel++; o.shoppers = Math.max(o.shoppers, __seen("freguesa").length); await __sleep(200); } return o; });
    assert.deepEqual(r, { sel: 0, shoppers: 1 });
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, night({ condition: "rainy" })), timeout: 90000 });

  h.test("23 Dec, evening, the stall on a card under 280 px: the seller, both singers, the child and both shoppers", async (p) => {
    await install(p);
    await until(p, () => !!__box("barraca"), null, 15000);
    const w = await p.evaluate(() => sfTest.SHOW.run.af.cards.feira.getBoundingClientRect().width);
    assert.ok(w >= 150 && w < 280, `the stall's card: ${w} px`);
    const seen = await p.evaluate(async () => { const s = new Set(); for (let t = 0; t < 30000 && s.size < 6; t += 200) { for (const a of __seen()) s.add(a.dataset.sfActor + (a.dataset.sfActor === "freguesa" ? __seen("freguesa").indexOf(a) : "")); await __sleep(200); } return [...s].sort(); });
    assert.deepEqual(seen, ["avo", "crianca", "freguesa0", "freguesa1", "tocador", "vendedor"]);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, night()), query: { stack: "0", gap: "0" }, timeout: 90000 });

  h.test("26 Dec, afternoon: one family walks to both houses; the dish is handed over at the first and never comes back", async (p) => {
    await install(p);
    await until(p, () => !!__box("lapinha") && !!__box("lapinha2"), null, 15000);
    const r = await p.evaluate(async () => {
      const o = { most: 0, after: false, both: new Set() };
      const near = (id, a) => { const b = __rect(__box(id)), r = __rect(a); return Math.abs((r.left + r.right) / 2 - (b.left + b.right) / 2) < 110 && Math.abs(r.bottom - b.bottom) < 12; };
      for (let t = 0; t < 40000; t += 100) {
        const v = __seen("visita");
        o.most = Math.max(o.most, document.querySelectorAll('#skyfolk-show [data-sf-actor="visita"]').length);
        const handed = [...__box("lapinha2").querySelectorAll("img")].some((i) => i.getAttribute("src") === __url("travessa"));
        if (handed && document.querySelector('#skyfolk-show [data-look="travessa"]')) o.after = true;
        for (const a of v) for (const id of ["lapinha", "lapinha2"]) if (near(id, a)) o.both.add(id);
        if (o.both.size === 2 && handed) break;
        await __sleep(100);
      }
      return { most: o.most, after: o.after, both: [...o.both].sort() };
    });
    assert.deepEqual(r, { most: 2, after: false, both: ["lapinha", "lapinha2"] });
  }, { mode: "window", cfg: cfg(`${ID}:day:2`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("two cards: both nativities stand; the visits (or the stroll below them) play without throwing", async (p) => {
    await install(p);
    await until(p, () => !!__box("lapinha") && !!__box("lapinha2") && __seen().length >= 1, null, 30000);
    await p.waitForTimeout(8000);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`, { condition: "sunny", phase: "afternoon" }), query: { sections: "1", tiles: "2", stack: "0" }, timeout: 90000 });

  h.test("a phone: the lamps lit at dusk, nobody over the Child", async (p) => {
    await install(p);
    await until(p, () => !!__box("lapinha") && __seen().length >= 1, null, 30000);
    assert.deepEqual(await neverOver(p, "lapinha", 15000), []);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day:1`, { condition: "rainy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("a halt while the child is still dropping in late (the stall going up): no page error", async (p) => {
    await install(p);
    await until(p, () => __seen("vendedor").length === 1, null, 30000);
    assert.ok(await p.evaluate(async () => {
      for (let t = 0; t < 8000; t += 20) {
        const k = document.querySelector('#skyfolk-show [data-sf-actor="crianca"]');
        if (k && +getComputedStyle(k).opacity > 0.02) { T.scrollBy(120); return true; }
        await __sleep(20);
      }
      return false;
    }), "the child came");
    await p.waitForTimeout(2500);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("26 Dec, afternoon: two nativities; the visitors stop at the neighbours', hand over the covered dish, and nobody is over either Child", async (p) => {
    await install(p);
    await until(p, () => !!__box("lapinha") && !!__box("lapinha2"), null, 15000);
    const over = p.evaluate(async () => {
      const hits = new Set();
      for (let t = 0; t < 30000; t += 100) { for (const id of ["lapinha", "lapinha2"]) for (const n of __overChild(id)) hits.add(n); await __sleep(100); }
      return [...hits];
    });
    await until(p, () => __seen("visita").length >= 1, null, 20000);
    await until(p, () => [...__box("lapinha2").querySelectorAll("img")].some((i) => i.getAttribute("src") === __url("travessa")), null, 40000);
    assert.deepEqual(await over, []);
  }, { mode: "window", cfg: cfg(`${ID}:day:2`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("28 Dec, morning: the family carries the covered dish from house to house; no broom, no cupboard", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "after", 1]);
    await until(p, () => __seen("visita").some((a) => __propF(a, "travessa") === 0) && __seen("crianca").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => !!__box("armario") || !!document.querySelector('[data-look="vassoura"]')), false);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`, { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("no cards: they stroll along the bottom; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen().length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => !!__box("lapinha") || !!__box("adro")), false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates, switched on: the night of 23 Dec 2027 is the market", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 1]);
    await until(p, () => __seen("vendedor").length === 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-23", condition: "clear-night", phase: "night", rising: false } }, timeout: 60000 });

  h.test("29 December 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "a-festa-pt") || document.querySelector('#skyfolk-show [data-sf-actor="tocador"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-29", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

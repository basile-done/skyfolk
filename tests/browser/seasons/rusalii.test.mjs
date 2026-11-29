// Rusalii on the mock dashboard: the lead-up (branches, a dancer arrives,
// the flag is planted and more dancers come), the days (the troupe behind the
// flag bearer, stick taps, the fiddler; the Mut on Monday; rain, night) and
// the afterglow (wilted branches, the bearer leaves last with the flag, a
// dancer rests on a card). Scrolling, dialogs and teardown: the conformance
// suites (plus one check that the whole troupe hops out at once).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "rusalii";
const SUNNY = { condition: "sunny", phase: "afternoon" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// an actor standing on a card top (feet within a few px of a card's top edge)
const onCard = (p, name, timeout) => until(p, (sel) => [...document.querySelectorAll(sel)].some((a) => {
  const r = T.rect(a);
  return T.cards().some((c) => r.b >= c.t - 4 && r.b <= c.t + 6 && r.x >= c.l && r.x <= c.r);
}), actor(name), timeout);
const count = (p, name) => p.evaluate((sel) => document.querySelectorAll(sel).length, actor(name));
// The x of each actor that can be seen now: shown (not faded out) and on the
// screen. The ones still to come wait faded out under the weather strip (the
// keep-clear zone), all at the drop-in point; those gone wait off the edge.
const seenXs = (p, name) => p.evaluate((sel) => [...document.querySelectorAll(sel)]
  .filter((a) => +getComputedStyle(a).opacity > 0.05)
  .map((a) => T.rect(a)).filter((r) => r.l < innerWidth && r.l + r.w > 0 && r.t < innerHeight && r.b > 0).map((r) => r.x), actor(name));
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });

describe("Rusalii", () => {
  h.test("lead-up, Friday: green branches on two cards; one dancer arrives on a card", async (p) => {
    await until(p, () => T.decor("leaves").length >= 1, null, 15000);
    await onCard(p, "calusar", 20000);
    assert.deepEqual(await part(p), ["lead", 0]);
    assert.ok((await p.evaluate(() => T.decor("leaves").length)) <= 2);
    assert.equal(await count(p, "calusar"), 1);
    assert.equal(await p.evaluate(() => T.decor("flag").length), 0, "no flag yet");
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("lead-up, Saturday: the flag is planted on a card; two or three dancers arrive one after another", async (p) => {
    await until(p, () => T.decor("flag").length === 1 && T.decor("leaves").length >= 3, null, 15000);
    const onTop = await until(p, () => {
      const f = T.decor("flag")[0], r = __rect(f);
      return T.cards().some((c) => r.bottom >= c.t && r.bottom <= c.t + 8 && r.left >= c.l - 1 && r.right <= c.r + 1);
    }, null, 10000);
    assert.ok(onTop);
    await onCard(p, "calusar", 20000);
    const n = await count(p, "calusar");
    assert.ok(n >= 2 && n <= 3, `${n} dancers`);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 90000 });

  h.test("Sunday: the flag bearer leads five dancers (on a wide screen) along the card tops; the fiddler plays on a card; stick taps", async (p) => {
    await until(p, () => T.decor("fiddler").length === 1 && T.decor("leaves").length >= 3, null, 15000);
    await onCard(p, "flag-bearer", 20000);
    assert.equal(await count(p, "calusar"), 5);
    assert.equal(await count(p, "flag-bearer"), 1);
    assert.equal(await count(p, "mut"), 0);
    await onCard(p, "calusar", 15000);
    // a star where a stick hits, and notes from the fiddle
    await until(p, () => T.stage().querySelectorAll(":scope > img").length > 0, null, 15000);
    await until(p, () => T.capsEl().querySelectorAll('[data-sf-decor="fiddler"] > img').length > 0, null, 5000);
    // the troupe reads as five: they drop in one after another, so wait until
    // all five can be seen at once behind the flag bearer
    await until(p, (sel) => [...document.querySelectorAll(sel)].filter((a) => { const r = T.rect(a); return +getComputedStyle(a).opacity > 0.5 && r.l < innerWidth && r.l + r.w > 0; }).length === 5, actor("calusar"), 15000);
    // the dancers that can be seen keep a gap (they do not stand on each other)
    const xs = await seenXs(p, "calusar");
    assert.ok(xs.length >= 2, `${xs.length} dancers seen`);
    assert.equal(new Set(xs.map(Math.round)).size, xs.length, `dancers seen at x ${xs.map(Math.round)}`);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 90000 });

  h.test("Monday, on a phone: four dancers, and the Mut tags along at the end of the line", async (p) => {
    await onCard(p, "mut", 30000);
    assert.deepEqual(await part(p), ["day", 1]);
    assert.equal(await count(p, "mut"), 1);
    assert.equal(await count(p, "calusar"), 4, "four dancers on a phone");
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day:1`), timeout: 90000 });

  h.test("rain: they dance on in wet costumes (dark ribbons, the cloth clinging to the pole)", async (p) => {
    await onCard(p, "calusar", 20000);
    const r = await p.evaluate(() => {
      const S = sfTest.season("rusalii").internals.sprites(), src = (n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] img.st`).getAttribute("src");
      return { dancer: src("calusar") === S.calusarWet.url, bearer: src("flag-bearer") === S.bearerWet.url };
    });
    assert.deepEqual(r, { dancer: true, bearer: true });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("storm: they hurry and duck together, and nothing screen-sized with a background is added (no flash, no overlay)", async (p) => {
    await p.evaluate(() => {
      window.__big = [];
      const check = (n) => {
        if (n.nodeType !== 1 || n.localName === "style" || n.id) return; // the overlays themselves (ids) are the toolkit's
        const bg = getComputedStyle(n).backgroundColor;
        if (bg === "transparent" || bg === "rgba(0, 0, 0, 0)") return; // an empty container (e.g. a decoration's group) paints nothing
        const r = __rect(n);
        if (r.width >= 200 && r.height >= 200) __big.push(`${n.localName}.${n.className} ${Math.round(r.width)}x${Math.round(r.height)}`);
      };
      new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach((n) => { check(n); if (n.querySelectorAll) n.querySelectorAll("*").forEach(check); }))).observe(document.body, { childList: true, subtree: true });
    });
    await onCard(p, "calusar", 20000);
    // a duck (frame 8 of the dancer's strip) within the pass
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="calusar"] img.st')].some((i) => i.style.transform === `translateX(${-8 * i.parentNode.offsetWidth}px)`), null, 40000);
    await p.waitForTimeout(2000);
    assert.deepEqual(await p.evaluate(() => __big), []);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("night: a lantern on the flag pole, a warm glow around the dancers and the fiddler", async (p) => {
    await onCard(p, "flag-bearer", 20000);
    const r = await p.evaluate(() => ({
      lantern: !!document.querySelector('#skyfolk-show [data-sf-actor="flag-bearer"] [data-look="lantern"]'),
      glow: !!document.querySelector('#skyfolk-show [data-sf-actor="calusar"] .glow'),
      fiddler: !!T.capsEl().querySelector('[data-sf-decor="fiddler"] .glow'),
    }));
    assert.deepEqual(r, { lantern: true, glow: true, fiddler: true });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 90000 });

  h.test("a scroll mid-dance: the whole troupe hops out at once, and comes back", async (p) => {
    await onCard(p, "calusar", 20000);
    const t = await p.evaluate(async () => {
      const t0 = await T.scrollBy(120);
      const gone = await T.until(() => ![...document.querySelectorAll("#skyfolk-show [data-sf-tied]")].some((e) => +getComputedStyle(e).opacity > 0.05), 2000, 5);
      return gone ? performance.now() - t0 : null;
    });
    assert.ok(t !== null && t < 600, `hidden after ${t} ms`);
    await p.evaluate(() => T.scrollBy(-120));
    await onCard(p, "calusar", 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 90000 });

  h.test("Tuesday: wilting branches and the planted flag; two dancers walk home, then the bearer pulls up the flag and leaves last", async (p) => {
    await until(p, () => T.decor("flag").length === 1 && T.decor("leaves").length >= 1, null, 15000);
    await onCard(p, "calusar", 20000);
    assert.deepEqual(await part(p), ["after", 0]);
    assert.equal(await count(p, "calusar"), 2);
    assert.equal(await count(p, "flag-bearer"), 0);
    await onCard(p, "flag-bearer", 60000);
    assert.equal(await p.evaluate(() => T.decor("flag").length), 0, "the flag went with him");
    assert.equal(await count(p, "calusar"), 0, "he leaves last, alone");
  }, { mode: "window", cfg: cfg(`${ID}:after`), timeout: 120000 });

  h.test("Wednesday: dry branches on fewer cards; a dancer rests on a card edge fanning himself with his hat", async (p) => {
    await until(p, () => T.decor("rester").length === 1, null, 15000);
    // legs hanging over the card's edge (once it has settled in)
    await until(p, () => { const b = __rect(T.decor("rester")[0]); return T.cards().some((c) => b.bottom > c.t + 4 && b.bottom < c.t + 16 && b.left >= c.l - 1 && b.right <= c.r + 1); }, null, 5000);
    const leaves = await p.evaluate(() => T.decor("leaves").length);
    assert.ok(leaves <= 3, `${leaves} branches`);
    assert.equal(await p.evaluate(() => T.decor("flag").length), 0);
    await onCard(p, "calusar", 20000);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 90000 });

  h.test("on its real date (Pentecost, 20 June 2027, this season alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
    await until(p, () => T.decor("leaves").length >= 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-06-20", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});

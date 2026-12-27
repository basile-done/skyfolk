// Boboteaza's story on the mock dashboard: the frost comes (icicles under the
// cards, a villager knocking on the ice, a horse groomed and given ribbons),
// the eve (three children calling at the doors) and its night (the basil under
// the pillow, a dream),
// the dive (three swimmers over the cards, into the river at the bottom of
// the screen for the wooden cross: the winner holds it up, the others clap;
// out again in blankets, the cross wrapped in the winner's), the horse race out of the fog, Ion and
// Ioana on their name day, and the afterglow (dripping icicles, a
// swimmer warming up or, in a mild winter, sunbathing).
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only, prepareShow } from "../lib/helpers.mjs";

const h = harness();
const ALONE = only("boboteaza-ro");
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// Actors of that name standing on card tops right now → [{ x, card }] (feet within 4 px of a card's top edge).
const onCards = (p, name) => p.evaluate((sel) => [...document.querySelectorAll(sel)].map((el) => {
  if (+getComputedStyle(el).opacity < 0.5) return null;
  const r = T.rect(el), c = T.cards().find((k) => r.b >= k.t - 1 && r.b <= k.t + 4 && r.x >= k.l && r.x <= k.r);
  return c ? { x: Math.round(r.x), card: `${Math.round(c.l)},${Math.round(c.t)}` } : null;
}).filter(Boolean), actor(name));
const seen = async (p, name, n, ms) => {
  for (const t0 = Date.now(); Date.now() - t0 < ms;) {
    const a = await onCards(p, name);
    if (a.length >= n) return a;
    await p.waitForTimeout(80);
  }
  return [];
};
// A decoration box standing on a card top (its bottom `sink` px into the card), once it has arrived.
const decorOnCard = async (p, id, sink = 2) => {
  for (let i = 0; ; i++) {
    const r = await p.evaluate(([id, sink]) => T.decor(id).map((b) => {
      if (b.getAnimations().length) return null;
      const r = __rect(b), x = r.left + r.width / 2;
      const c = T.cards().find((k) => Math.abs(k.t + sink - r.bottom) < 1.5 && x >= k.l - 12 && x <= k.r + 12);
      return c ? `${Math.round(c.l)},${Math.round(c.t)}` : null;
    }), [id, sink]);
    if ((r.length && r.every(Boolean)) || i >= 60) return r;
    await p.waitForTimeout(100);
  }
};
const count = (p, name) => p.evaluate((sel) => document.querySelectorAll(sel).length, actor(name));
const url = (p, name) => p.evaluate((n) => sfTest.season("boboteaza-ro").internals.sprites()[n].url, name);

describe("boboteaza-ro", () => {
  h.test("lead-up (freezing): icicles grow under the card bottoms, a villager knocks on the ice on a card top", async (p) => {
    await until(p, () => T.decor("ice").length >= 2, null, 15000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    const under = await p.evaluate(() => {
      const bottoms = T.deepAll((n) => n.localName === "ha-card").map((e) => __rect(e).bottom);
      return T.decor("ice").filter((b) => b.querySelector("img")).every((b) => bottoms.some((y) => Math.abs(y - 1 - __rect(b).top) < 1.5));
    });
    assert.ok(under, "every row of icicles hangs from a card's bottom edge");
    assert.ok((await seen(p, "villager", 1, 15000)).length, "the villager on a card top");
    // he crouches to knock: the crouch frame (6) of his strip
    await until(p, (sel) => { const e = document.querySelector(sel); return e && /translateX\(-?\d+px\)/.test(e.querySelector("img.st").style.transform) && e.querySelector("img.st").style.transform.includes(`-${6 * e.offsetWidth}px`); }, actor("villager"), 20000);
  }, { mode: "window", cfg: { seasonal_preview: "boboteaza-ro:lead" }, timeout: 60000 });

  h.test("4 Jan (real date): the horse is groomed on a card and gets a ribbon in its mane", async (p) => {
    await until(p, () => T.decor("groom").length, null, 60000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysToDay]; }), ["boboteaza-ro", "lead", 2]);
    assert.ok((await decorOnCard(p, "groom"))[0], "on a card top");
    const ribbons = () => sfTest.DECOR.list.find((d) => d.id === "groom").data.ribbons;
    assert.equal(await p.evaluate(ribbons), 0, "no ribbon yet");
    await until(p, `(${ribbons})() >= 1`, null, 30000);
  }, { mode: "window", cfg: { ...ALONE, preview: { date: "2027-01-04", condition: "sunny", phase: "afternoon" } }, timeout: 120000 });

  for (const [where, viewport] of [["", undefined], [" on a phone", PHONE]]) h.test(`the eve (5 Jan, real date)${where}: three children call at a door, mouths open; it opens and the woman of the house waves`, async (p) => {
    await until(p, () => T.decor("doors").length, null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 1]);
    await until(p, () => { // all three in a call frame (6 or 7) at once
      const k = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]')].map((e) => { const m = /translateX\((-?[\d.]+)px\)/.exec(e.querySelector("img.st").style.transform); return m ? Math.round(-m[1] / e.offsetWidth) : -1; });
      return k.length === 3 && k.every((f) => f === 6 || f === 7);
    }, null, 45000);
    const frame = (f) => until(p, (f) => T.decor("doors").some((b) => { const i = b.querySelector("[data-spot] img"); return i && i.style.transform === `translateX(${-f * i.parentNode.offsetWidth}px)`; }), f, 15000);
    await frame(3);
    await frame(0);
    assert.equal(await p.evaluate(() => T.decor("groom").length + T.decor("bed").length), 0);
  }, { mode: "window", ...(viewport ? { viewport } : {}), cfg: { ...ALONE, preview: { date: "2027-01-05", condition: "sunny", phase: "afternoon", band: "cold" } }, timeout: 90000 });

  for (const [name, date, rising] of [["the evening of the 5th", "2027-01-05", false], ["the small hours of the 6th", "2027-01-06", true]]) h.test(`the night of Boboteaza, ${name}: a girl puts the basil under her pillow, sleeps and dreams`, async (p) => {
    await until(p, () => T.decor("bed").length, null, 20000);
    assert.ok((await decorOnCard(p, "bed"))[0], "on a card top");
    const shows = (f) => until(p, (f) => { const e = T.decor("bed")[0], b = e && e.querySelector(".bb-bed"); return b && b.querySelector("img").style.transform === `translateX(${-f * b.offsetWidth}px)`; }, f, 15000);
    await shows(1);
    await shows(3);
    await until(p, () => +getComputedStyle(T.decor("bed")[0].querySelector(".bb-dream")).opacity > 0.9, null, 15000);
    assert.equal(await count(p, "child") + await count(p, "swimmer"), 0);
  }, { mode: "window", cfg: { ...ALONE, preview: { date, condition: "clear-night", phase: "night", band: "freezing", rising } }, timeout: 60000 });

  h.test("Boboteaza (snow, freezing): three swimmers race over the cards, dive into the icy river at the bottom, climb out in blankets", async (p) => {
    assert.equal((await seen(p, "swimmer", 3, 20000)).length, 3, "three swimmers on the card tops at once");
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "day");
    // the river: fixed to the bottom of the screen, the icy one (freezing)
    const river = await p.evaluate(() => { const r = document.querySelector("#skyfolk-show .bb-river"); if (!r) return null; const b = __rect(r); return { bottom: Math.round(b.bottom), h: b.height, bg: r.firstChild.style.backgroundImage }; });
    assert.ok(river && river.bottom === 800 && river.h === 44, JSON.stringify(river));
    assert.ok(river.bg.includes(await url(p, "wavesIce")), "ice floes in the river");
    // in the water: a swimming swimmer (swim sprite) waist-deep, the water drawn over him from the waist down;
    // big enough to read: his box reaches 36 px above the water line (the clear rows for raised arms, then about 20 px of head, shoulders and suit)
    const swim = await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="swimmer"]')].some((e) => e.offsetWidth === 40 && +getComputedStyle(e).opacity > 0.5 && __rect(e).bottom > innerHeight - 44 && !e.getAnimations().length), null, 30000);
    assert.ok(swim);
    const dry = await p.evaluate(() => {
      const water = __rect(document.querySelector("#skyfolk-show .bb-river")).top + 2;
      return [...document.querySelectorAll('#skyfolk-show [data-sf-actor="swimmer"]')].filter((e) => e.offsetWidth === 40 && +getComputedStyle(e).opacity > 0.5 && !e.getAnimations().length)
        .map((e) => ({ above: Math.round(water - __rect(e).top), under: Math.round(__rect(e).bottom - water) }));
    });
    assert.ok(dry.length && dry.every((d) => d.above >= 36 && d.under >= 4 && d.under <= 12), `head, shoulders and the suit's top above the water, the rest under it: ${JSON.stringify(dry)}`);
    // the cross floats on the river, then the winner holds it up (frame 2) and another claps (3, 4)
    await until(p, () => { const c = document.querySelector('#skyfolk-show [data-sf-actor="cross"]'); return c && +getComputedStyle(c).opacity > 0.5; }, null, 30000);
    const cross = await p.evaluate(() => { const r = __rect(document.querySelector('#skyfolk-show [data-sf-actor="cross"]')), water = __rect(document.querySelector("#skyfolk-show .bb-river")).top + 2; return { h: r.height, above: Math.round(water - r.top) }; });
    assert.ok(cross.h >= 24 && cross.above >= 16, `the floating cross reads: ${JSON.stringify(cross)}`);
    const frames = await p.evaluate(async () => {
      const seen = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 15000 && !(seen.has(2) && (seen.has(3) || seen.has(4)))) {
        for (const e of document.querySelectorAll('#skyfolk-show [data-sf-actor="swimmer"]')) {
          if (e.offsetWidth !== 40 || +getComputedStyle(e).opacity < 0.5) continue;
          const m = /translateX\((-?[\d.]+)px\)/.exec(e.querySelector("img.st").style.transform);
          if (m) seen.add(Math.round(-m[1] / 40));
        }
        await T.sleep(50);
      }
      return [...seen].sort();
    });
    assert.ok(frames.includes(2) && (frames.includes(3) || frames.includes(4)), `the cross held up, the others clapping (${frames})`);
    // out again: wrapped in blankets on a card top, the cross in the winner's
    const blanket = await url(p, "blanket");
    await until(p, ([sel, src]) => [...document.querySelectorAll(sel)].filter((e) => e.querySelector("img.st").src === src).length >= 2, [actor("swimmer"), blanket], 30000);
    const wrap = await url(p, "crossWrap");
    await until(p, ([sel, src]) => [...document.querySelectorAll(sel)].filter((e) => [...e.querySelectorAll('[data-look="cross"]')].some((i) => i.src === src)).length === 1, [actor("swimmer"), wrap], 15000);
  }, { mode: "window", cfg: { seasonal_preview: "boboteaza-ro:day" }, timeout: 90000 });

  h.test("Boboteaza at night (phone): out of the river, the swimmers in blankets stand on a card top, none left in mid-air", async (p) => {
    const blanket = await url(p, "blanket");
    await until(p, ([sel, src]) => [...document.querySelectorAll(sel)].filter((e) => e.querySelector("img.st").src === src).length === 3, [actor("swimmer"), blanket], 60000);
    // once they have landed (no move running), every one stands on a card top
    const r = await p.evaluate(async ([sel, src]) => {
      const t0 = performance.now();
      while (performance.now() - t0 < 6000) {
        const bl = [...document.querySelectorAll(sel)].filter((e) => e.querySelector("img.st").src === src && +getComputedStyle(e).opacity > 0.5);
        if (bl.length === 3 && bl.every((e) => !e.getAnimations().length)) {
          return bl.map((e) => { const b = __rect(e), x = b.left + b.width / 2; return T.cards().some((k) => b.bottom >= k.t - 1 && b.bottom <= k.t + 4 && x >= k.l && x <= k.r) || b.bottom > innerHeight - 44; });
        }
        await T.sleep(50);
      }
      return null;
    }, [actor("swimmer"), blanket]);
    assert.deepEqual(r, [true, true, true], "on a card top (or in the shallows)");
  }, { mode: "window", viewport: PHONE, cfg: { ...ALONE, preview: { date: "2027-01-06", condition: "clear-night", phase: "night", band: "freezing" } }, timeout: 120000 });

  h.test("Boboteaza on its real date in a mild winter: no ice anywhere, a plain river, the swimmers come out relieved (no blankets)", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="swimmer"]'), null, 15000);
    assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.run.pick.id, sfTest.SHOW.run.pick.part, sfTest.SHOW.run.pick.dayIndex]), ["boboteaza-ro", "day", 0]);
    await until(p, () => document.querySelector("#skyfolk-show .bb-river"), null, 5000);
    assert.ok((await p.evaluate(() => document.querySelector("#skyfolk-show .bb-river").firstChild.style.backgroundImage)).includes(await url(p, "waves")));
    const blanket = await url(p, "blanket");
    const r = await p.evaluate(async ([src]) => {
      let blankets = 0, ice = 0, happy = 0, cross = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 25000 && document.querySelector("#skyfolk-show .bb-river")) {
        ice = Math.max(ice, T.decor("ice").length + T.decor("frost").length);
        for (const e of document.querySelectorAll('#skyfolk-show [data-sf-actor="swimmer"]')) {
          const img = e.querySelector("img.st");
          if (img.src === src) blankets++;
          if (e.offsetWidth === 28 && img.style.transform === `translateX(${-7 * 28}px)`) happy++;
          if (e.offsetWidth === 28 && e.querySelector('[data-look="cross"]')) cross++;
        }
        await T.sleep(100);
      }
      return { blankets, ice, happy, cross };
    }, [blanket]);
    assert.deepEqual([r.blankets, r.ice], [0, 0]);
    assert.ok(r.happy > 0, "arms out, relieved");
    assert.ok(r.cross > 0, "the winner holds the cross");
  }, { mode: "window", cfg: { ...ALONE, preview: { date: "2027-01-06", condition: "sunny", phase: "afternoon", band: "mild" } }, timeout: 90000 });

  h.test("Sf. Ion (7 Jan, real date, freezing): Ion and Ioana meet on the same card, give each other a hand and laugh", async (p) => {
    const frames = (f) => until(p, (f) => ["ion", "ioana"].every((n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return e && e.querySelector("img.st").style.transform === `translateX(${-f * e.offsetWidth}px)`; }), f, 30000);
    await frames(8);
    const [a, b] = [await onCards(p, "ion"), await onCards(p, "ioana")];
    assert.ok(a.length && b.length && a[0].card === b[0].card, "on the same card top");
    const gap = Math.abs(a[0].x - b[0].x);
    assert.ok(gap >= 26 && gap <= 40, `face to face, ${gap} px apart`);
    assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.run.pick.part, sfTest.SHOW.run.pick.dayIndex]), ["day", 1]);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="bucket"]').length), 0);
    await frames(7);
  }, { mode: "window", cfg: { ...ALONE, preview: { date: "2027-01-07" } }, timeout: 90000 });

  h.test("the race in fog: two riders come out of the fog as silhouettes, then in colour", async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="rider"]').length === 2, null, 70000);
    const fog = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="rider"]')].map((e) => !!e.querySelector('img[data-look="fog"]')));
    assert.deepEqual(fog, [true, true]);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="rider"] img[data-look="fog"]')].some((i) => +getComputedStyle(i).opacity < 0.1), null, 8000);
  }, { mode: "window", cfg: { seasonal_preview: "boboteaza-ro:day", preview: { condition: "fog", phase: "afternoon", band: "cold" } }, timeout: 120000 });

  h.test("afterglow, second day (phone), mild: no basil any more, the swimmer sunbathes on a card, no ice", async (p) => {
    await until(p, () => T.decor("warm-up").length, null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysFromDay]; }), ["after", 2]);
    assert.equal(await p.evaluate(() => T.decor("basil").length + T.decor("bed").length), 0);
    assert.ok((await decorOnCard(p, "warm-up", 3))[0], "on a card top");
    const sun = await url(p, "sunbathe");
    assert.ok(await p.evaluate((src) => [...T.decor("warm-up")[0].querySelectorAll("img")].some((i) => i.src === src), sun), "sunbathing on a towel");
    assert.equal(await p.evaluate(() => T.decor("ice").length), 0);
  }, { mode: "window", viewport: PHONE, cfg: { seasonal_preview: "boboteaza-ro:after:1", preview: { condition: "sunny", phase: "afternoon", band: "mild" } }, timeout: 60000 });

  h.test("afterglow on its real date (8 Jan), cold: the swimmer in the blanket sips from a steaming mug; the icicles drip", async (p) => {
    await until(p, () => T.decor("warm-up").length && T.decor("ice").length, null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.daysFromDay]; }), ["boboteaza-ro", "after", 1]);
    const sit = await url(p, "sit");
    assert.ok(await p.evaluate((src) => [...T.decor("warm-up")[0].querySelectorAll("img")].some((i) => i.src === src), sit));
    await until(p, () => T.capsEl().querySelector('[data-sf-decor="ice"] .pt'), null, 15000); // a drop falling from an icicle
    await until(p, () => T.capsEl().querySelector('[data-sf-decor="warm-up"] .pt'), null, 15000); // steam
  }, { mode: "window", cfg: { ...ALONE, preview: { date: "2027-01-08", condition: "cloudy", phase: "afternoon", band: "cold" } }, timeout: 60000 });
  // A weather card low on the dashboard (the mock's 16 tiles above it, its
  // bottom at 507 px): the dive is a swim across the river under it. 600 px
  // tall leaves 93 px under the strip: the river and the swimmers' heads fit,
  // the bank lanterns with their glow do not. 570 px leaves 63 px: no river
  // and no swim. Either way nothing comes over the strip.
  const lowStrip = (height, swim) => h.test(`under a low weather strip with ${swim ? "room for the swim" : "too little room"} (${height} px tall, at night): ${swim ? "a river and swimmers, no lanterns" : "no river, no swimmers"}; nothing over the strip`, async (p) => {
    await prepareShow(p, "boboteaza-ro", "day", { weather: { condition: "clear-night", phase: "night", band: "freezing" } });
    const lantern = await url(p, "lantern");
    const r = await p.evaluate(async (src) => {
      const out = { low: sfTest.keepClear(wb).floor < Infinity, river: 0, swimmers: 0, lanterns: 0, hits: new Set(), samples: 0 };
      let done = false;
      const pr = wb.playSeasonal("boboteaza-ro:day").then((v) => { done = true; return v; });
      const t0 = performance.now();
      while (!done && performance.now() - t0 < 60000) {
        const s = __rect(wb.shadowRoot.querySelector("ha-card")), zone = { bottom: 56, under: s.top, strip: { left: s.left, top: s.top, right: s.right, bottom: s.bottom } };
        for (const x of sfTest.zoneHits(sfTest.showRects(__rect), zone, innerWidth)) out.hits.add(`${x.why}:${x.kind}:${x.name} at ${Math.round(x.t)}`);
        const river = document.querySelector("#skyfolk-show .bb-river");
        if (river) out.river = Math.max(out.river, __rect(river).height);
        out.swimmers = Math.max(out.swimmers, document.querySelectorAll('#skyfolk-show [data-sf-actor="swimmer"]').length);
        out.lanterns = Math.max(out.lanterns, [...document.querySelectorAll("#skyfolk-show img")].filter((i) => i.src === src).length);
        out.samples++;
        await T.sleep(100);
      }
      out.v = done ? await pr : "timeout";
      out.hits = [...out.hits];
      return out;
    }, lantern);
    assert.ok(r.low, "the shows play above the strip");
    assert.equal(r.v, true, "played to the end");
    assert.deepEqual(r.hits, [], "nothing over the strip");
    assert.equal(r.lanterns, 0, `no bank lanterns: ${JSON.stringify(r)}`);
    if (swim) assert.ok(r.river >= 30 && r.swimmers >= 3, `a river and the swimmers: ${JSON.stringify(r)}`);
    else assert.deepEqual([r.river, r.swimmers], [0, 0], "no river fades in empty, no swimmers");
  }, { mode: "window", query: { above: "16" }, viewport: { width: 1280, height }, timeout: 120000 });
  lowStrip(600, true);
  lowStrip(570, false);
});

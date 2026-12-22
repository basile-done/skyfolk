// Sint Piter on the mock dashboard: the two days before (the rider in the
// white cloak on the black horse with the children beside him, the school
// visit, the boot in the shop window), the day (the balloons, the farewell at
// the quay with the boat leaving, the shoe and the sack, the stable, the
// empty quay), half-width phone cards, no cards, and the real dates with the show switched
// on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sint-piter-nl";
const ON = { ...only(ID), shows: { cultures: ["netherlands"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 6, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("sint-piter-nl").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__has = (actor, look) => __seen(actor).some((a) => a.querySelector(`[data-look="${look}"]`));
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  window.__decoF = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? __frameOf([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url(sprite))) : null; };
  // the frame of an actor's body; the px two boxes share sideways
  window.__body = (a) => __frameOf(a.querySelector("img.st"));
  window.__share = (a, b) => Math.min(a.right, b.right) - Math.max(a.left, b.left);
  // every sample of fn (each 60 ms) until stop() is true (or ms are over): the values that are not null
  window.__watch = async (fn, stop, ms = 40000) => {
    const out = [], end = performance.now() + ms;
    while (performance.now() < end && !stop(out)) { const v = fn(); if (v != null) out.push(v); await new Promise((r) => setTimeout(r, 60)); }
    return out;
  };
  window.__flying = (sprite) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(sprite) && !i.closest("[data-sf-actor]"));
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Sint Piter", () => {
  h.test("the days before, in the afternoon: the rider on the black horse with children beside him", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => __has("horse", "rider") && __seen("child").length >= 2, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("sp-water").length), 0, "no boat on the days before");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("a morning before: the rider gets down at the school door, children at the window, and rides on", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-school")[0] && __has("horse", "rider"), null, 30000);
    await until(p, () => __seen("piter").length === 1 && !__has("horse", "rider"), null, 30000);
    await until(p, () => (__decoF("sp-school", "school") % 4) === 2, null, 30000);
    await until(p, () => __seen("piter").length === 0 && __has("horse", "rider"), null, 30000);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "morning", rising: true }), timeout: 120000 });

  // both sides: the second sequence comes in from the other end
  for (const [name, opts] of [["the demo at 1280", { query: { demo: "home" } }], ["half-width phone cards", { viewport: PHONE, query: { stack: "0" } }]]) {
    h.test(`the school, ${name}, two visits: the horse never stands before the school's window`, async (p) => {
      await install(p);
      const seen = await p.evaluate(() => {
        // a school's group: the next one may fade in while the last fades out
        const all = [];
        return __watch(() => {
          const b = T.decor("sp-school").pop(), g = b && b.closest("[data-sf-decor]"), a = __seen("horse")[0];
          if (g && !all.includes(g)) all.push(g);
          return g && a ? { visit: all.length, share: __share(__rect(a), __rect(b)) } : null;
        }, () => all.length > 1 && !all[1].isConnected, 58000);
      });
      assert.ok(seen.some((v) => v.visit === 2), "two visits seen");
      assert.ok(seen.length > 40, `${seen.length} samples`);
      assert.ok(Math.max(...seen.map((v) => v.share)) <= 6, `the horse overlaps the school by ${Math.max(...seen.map((v) => v.share))} px`);
    }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "morning", rising: true }), timeout: 120000, ...opts });

    h.test(`the shop window, ${name}: the parent beside it, the boot in sight, taken and not back again`, async (p) => {
      await install(p);
      const seen = await p.evaluate(() => {
        // the first window alone, to its end (the next may fade in while it fades out)
        let g = null;
        return __watch(() => {
          const b = T.decor("sp-window")[0], kid = __seen("child")[0], mum = __seen("villager")[0];
          if (b && !g) g = b.closest("[data-sf-decor]");
          if (!b || !g.contains(b)) return null;
          const img = [...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url("shop"));
          return img ? { taken: __frameOf(img) % 2, mum: mum ? __share(__rect(mum), __rect(b)) : null, pose: kid && __body(kid) } : null;
        }, () => g && !g.isConnected, 45000);
      });
      const first = seen.findIndex((v) => v.taken);
      assert.ok(first > 0, "the child takes its boot");
      assert.ok(seen.slice(first).every((v) => v.taken), "its place stays empty");
      assert.ok(seen.some((v) => v.pose === 7) && seen.some((v) => v.pose === 8), "it points, then holds the boot up");
      const mums = seen.filter((v) => v.mum != null).map((v) => v.mum);
      assert.ok(mums.length > 20 && Math.max(...mums) <= 6, `the parent overlaps the window by ${Math.max(...mums)} px`);
    }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "night", rising: false }), timeout: 90000, ...opts });
  }

  h.test("the morning of the day itself: the ride, no school", async (p) => {
    await install(p);
    await until(p, () => __has("horse", "rider") && __seen("child").length >= 2, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("sp-school").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "morning", rising: true }), timeout: 60000 });

  h.test("the day at dusk: the children on one rope, he steps into the boat and it leaves while they wave", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => !!T.decor("sp-water")[0] && __seen("kids").length === 1 && __has("horse", "rider"), null, 30000);
    await until(p, () => !__has("horse", "rider") && __seen("piter").length === 0 && __seen("boat").length === 1, null, 40000);
    const x0 = await p.evaluate(() => __rect(__seen("boat")[0]).left);
    // while the boat is on its way and still in sight
    const v = await p.evaluate((x) => __watch(() => {
      const b = __seen("boat")[0];
      return b && Math.abs(__rect(b).left - x) > 20 ? { kids: __seen("kids").length, folk: __seen("villager").length, boat: __body(b) % 4 } : null;
    }, (out) => out.length > 0, 30000).then((out) => out[0]), x0);
    assert.ok(v, "the boat leaves");
    assert.equal(v.kids, 1, "the children still there");
    assert.ok(v.folk >= 2, `${v.folk} grown-ups wave`);
    assert.ok(v.boat >= 2, "he waves from the boat");
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), query: { cols: "1" }, timeout: 120000 });

  h.test("the day at dusk in rain: umbrellas and a blanket under the saddle", async (p) => {
    await install(p);
    await until(p, () => __has("horse", "blanket") && __has("kids", "umbrella"), null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dusk" }), query: { cols: "1" }, timeout: 90000 });

  h.test("the day at dusk in snow and fog: snow on his cloak and the boat, the boat's lamp a soft disc", async (p) => {
    await install(p);
    await until(p, () => __has("horse", "snow-rider") && __has("boat", "snow"), null, 30000);
    await p.evaluate(() => wb.setPreview({ condition: "fog", phase: "dusk", temperature: 3 }));
    await until(p, () => __seen("boat").some((b) => !b.querySelector('[data-look="snow"]') && b.querySelector(".glow")), null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "dusk", temperature: -2 }), query: { cols: "1" }, timeout: 120000 });

  h.test("the ride in the cold: the horse's breath shows", async (p) => {
    await install(p);
    await until(p, () => __has("horse", "rider") && document.querySelectorAll("#skyfolk-show .pt").length > 0, null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "morning", rising: true, temperature: 1 }), timeout: 60000 });

  h.test("the afternoon of the day: balloons let go, once, then the ride", async (p) => {
    await install(p);
    await until(p, () => __has("child", "balloon"), null, 30000);
    await until(p, () => __flying("balloon0"), null, 30000);
    await until(p, () => __has("horse", "rider"), null, 60000);
    // the next sequence is a ride again: no balloon in a hand any more
    await until(p, () => !__seen("horse").length, null, 40000);
    const again = await p.evaluate(() => __watch(() => (__has("child", "balloon") ? "balloon" : __has("horse", "rider") ? "ride" : null), (out) => out.length > 0, 30000));
    assert.deepEqual(again, ["ride"]);
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "afternoon" }), timeout: 120000 });

  h.test("the night of the day: the boot set out, then the sack by the door", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-door")[0] && __seen("child").length === 1, null, 30000);
    await until(p, () => __decoF("sp-door", "door") % 3 === 1, null, 30000);
    await until(p, () => __decoF("sp-door", "door") % 3 === 2, null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("the small hours: the horse alone in its stable", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-stable")[0] && __seen("horse").length === 1, null, 30000);
    // in and out together: never a lit stable at full strength with no horse in it, once both are there
    const seen = await p.evaluate(() => __watch(() => {
      const b = T.decor("sp-stable")[0], a = document.querySelector('#skyfolk-show [data-sf-actor="horse"]');
      if (!b) return null;
      const op = (e) => (e ? +getComputedStyle(e).opacity : 0), g = b.closest("[data-sf-decor]") || b;
      return { stable: op(g) * (b === g ? 1 : op(b)), horse: op(a), wear: a ? a.querySelectorAll("[data-look]").length : 0 };
    }, (out) => out.length > 60 && !T.decor("sp-stable")[0], 40000));
    assert.ok(seen.length > 60);
    assert.ok(seen.every((v) => v.horse > 0.3 || v.stable < 0.6), "the horse and the stable fade together");
    assert.ok(seen.every((v) => v.wear === 0), "indoors: no rider and no blanket");
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn of the day: the empty quay and a duck", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("sp-quay")[0] && __seen("duck").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("boat").length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("half-width phone cards: he boards on foot, clear of the children; children and two grown-ups wave, he waves back", async (p) => {
    await install(p);
    // while he walks to the boat nobody stands on him
    const seen = await p.evaluate(() => __watch(() => {
      const m = __seen("piter")[0], k = __seen("kids")[0], b = __seen("boat")[0];
      return m && __rect(m).bottom > __rect(b).bottom - 40 ? { kids: k ? __share(__rect(m), __rect(k)) : -99, horse: __seen("horse").length } : null;
    }, (out) => out.length > 10 && !__seen("piter").length && __seen("boat").length, 40000));
    assert.ok(seen.length > 10, "he walks to the boat");
    assert.ok(Math.max(...seen.map((v) => v.kids)) <= 14, `the children cover him by ${Math.max(...seen.map((v) => v.kids))} px`);
    assert.ok(seen.every((v) => !v.horse), "no horse where it has no room");
    await until(p, () => __seen("villager").length >= 2 && __seen("boat").some((b) => __body(b) % 4 >= 2) && __seen("kids").some((k) => __body(k) >= 7) && __seen("villager").every((v) => __body(v) >= 7), null, 30000);
    const at = await p.evaluate(() => {
      const mid = (a) => (__rect(a).left + __rect(a).right) / 2, boat = __rect(__seen("boat")[0]), kids = __rect(__seen("kids")[0]), w = T.decor("sp-water")[0], water = __rect(w);
      const card = T.cards().find((c) => Math.abs(c.t - (water.bottom - 10)) < 6 && water.left >= c.l - 4 && water.right <= c.r + 4);
      return { folk: __seen("villager").map(mid).sort((a, b) => a - b), kids: [kids.left, kids.right], boat: [boat.left, boat.right], card: card && [card.l, card.r] };
    });
    assert.ok(at.card && at.card[1] - at.card[0] < 200, "a half-width card");
    assert.ok(at.folk[1] - at.folk[0] >= 18, "the grown-ups stand apart");
    assert.ok(Math.min(at.kids[1], at.boat[1]) - Math.max(at.kids[0], at.boat[0]) <= 4, "the children stand clear of the boat");
    assert.ok(at.folk.every((x) => x < at.kids[0] || x > at.kids[1]), "the grown-ups stand clear of the children");
    assert.ok(at.folk.every((x) => x >= at.card[0] && x <= at.card[1]), "on the card");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), query: { stack: "0" }, timeout: 90000 });

  h.test("the farewell on a full-width phone card: he comes on the horse, and it is clear of the crowd as they wave", async (p) => {
    await install(p);
    await until(p, () => __has("horse", "rider") && __seen("boat").length === 1, null, 30000);
    await until(p, () => __seen("villager").length >= 2 && __seen("boat").some((b) => __body(b) % 4 >= 2), null, 40000);
    const share = await p.evaluate(() => { const h = __seen("horse")[0]; return h ? Math.max(...[...__seen("villager"), ...__seen("kids")].map((a) => __share(__rect(h), __rect(a)))) : 0; });
    assert.ok(share <= 12, `the horse covers a waving villager by ${share} px`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), query: { demo: "home" }, timeout: 90000 });

  h.test("no cards, dawn: the duck swims along the bottom, its frame always one of its sheet", async (p) => {
    await install(p);
    await until(p, () => __seen("duck").length === 1, null, 30000);
    const v = await p.evaluate(async () => { const n = sfTest.season("sint-piter-nl").internals.sprites().duck.n; return { n, frames: [...new Set(await __watch(() => { const d = __seen("duck")[0]; return d ? __body(d) : null; }, (out) => out.length > 60, 8000))] }; });
    assert.ok(v.frames.length && v.frames.every((f) => f >= 0 && f < v.n), JSON.stringify(v));
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dawn", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("no cards: the rider goes along the bottom; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen("horse").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => ["sp-water", "sp-quay", "sp-door", "sp-school"].some((k) => !!T.decor(k)[0])), false);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates, switched on: 19 February 2027 is the first day before", async (p) => {
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-19", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("21 February 2027 at dusk: the farewell", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => !!T.decor("sp-water")[0], null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-21", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });

  h.test("22 February 2027 plays nothing of it (there is no afterglow)", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if (run && run.ctx && run.ctx().season === "sint-piter-nl") return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-22", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

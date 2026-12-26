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
// the show with the rider taken out: its file served with PITER = false (the one constant the show file names)
const riderless = (p) => p.route("**/skyfolk-show-sint-piter-nl.js*", async (route) => {
  const r = await route.fetch(), js = await r.text();
  assert.equal(js.split("const PITER = true;").length, 2, "the constant, once");
  await route.fulfill({ response: r, body: js.replace("const PITER = true;", "const PITER = false;") });
});
// the farewell's end of the card left to the sequence's turn (by itself the end with less drawn on it): the first from the left, the next from the right
const bothSides = (p) => p.route("**/skyfolk-show-sint-piter-nl.js*", async (route) => {
  const r = await route.fetch(), js = await r.text();
  assert.equal(js.split("quaySide(card, P.scene, side)").length, 2, "the call, once");
  await route.fulfill({ response: r, body: js.replace("quaySide(card, P.scene, side)", "side") });
});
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
          return g ? { visit: all.length, share: a ? __share(__rect(a), __rect(b)) : -99, x: Math.round(__rect(b).left), old: all.filter((e) => e.isConnected).length } : null;
        }, () => all.length > 1 && !all[1].isConnected, 58000);
      });
      assert.ok(seen.some((v) => v.visit === 2), "two visits seen");
      assert.ok(seen.filter((v) => v.share > -99).length > 40, `${seen.length} samples`);
      for (const n of [1, 2]) assert.ok(new Set(seen.filter((v) => v.visit === n).map((v) => v.x)).size <= 1, `visit ${n}: the school stays where it was put`);
      assert.ok(seen.every((v) => v.old === 1), "the next school comes once the last has gone");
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
    // let go: the arm that held the string goes with the balloon, and they wave with their own
    await until(p, () => __seen("child").length >= 2 && !__has("child", "balloon"), null, 10000);
    const arms = await p.evaluate(() => __watch(() => { const k = __seen("child"); return k.length ? { arm: __has("child", "arm"), wave: k.some((a) => __body(a) === 11) } : null; }, (out) => out.length > 40, 6000));
    assert.ok(arms.length > 40 && arms.every((v) => !v.arm), "no second arm once the hand is empty");
    assert.ok(arms.some((v) => v.wave), "they wave");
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

  for (const [name, opts] of [["a full-width phone card", { viewport: PHONE, query: { demo: "home" } }], ["the demo at 1280", { viewport: { width: 1280, height: 800 }, query: { demo: "home" } }]]) h.test(`the farewell on ${name}: on the horse, which is clear of the crowd from first to last; the quay and the boat cover nothing drawn`, async (p) => {
    await install(p);
    await until(p, () => __has("horse", "rider") && __seen("boat").length === 1, null, 30000);
    // what is drawn above the card (the core's measure) under the quay's boxes and the moored boat
    const covered = await p.evaluate(() => {
      const w = __rect(T.decor("sp-water")[0]), boxes = [T.decor("sp-quay")[0], __seen("boat")[0]].map(__rect);
      const c = sfTest.DECOR.cards.find((k) => Math.abs(k.top - (w.bottom - 10)) < 6 && w.left >= k.left - 4 && w.right <= k.left + k.width + 4);
      return c && { ink: Array.isArray(c.ink), n: c.ink.filter((q) => boxes.some((b) => Math.min(b.right, q.r) - Math.max(b.left, q.l) > 2 && Math.min(b.bottom, q.b, c.top - 3) - Math.max(b.top, q.t) > 2)).length };
    });
    assert.deepEqual(covered, { ink: true, n: 0 });
    // every moment until he waves from the deck, the horse against each of the crowd
    const seen = await p.evaluate(() => __watch(() => {
      const h = __seen("horse")[0], all = [...__seen("villager"), ...__seen("kids")];
      return { share: h && all.length ? Math.max(...all.map((a) => __share(__rect(h), __rect(a)))) : -99, horse: !!h, waves: all.length >= 3 && __seen("boat").some((b) => __body(b) % 4 >= 2) };
    }, (out) => out.length && out[out.length - 1].waves, 40000));
    assert.ok(seen[seen.length - 1].waves, "he waves from the boat to children and grown-ups");
    assert.ok(seen.filter((v) => v.horse && v.share > -99).length > 20, "the horse and the crowd seen together");
    assert.ok(!seen[seen.length - 1].horse, "the horse has gone by then");
    assert.ok(Math.max(...seen.map((v) => v.share)) <= 14, `the horse overlaps one of the crowd by ${Math.max(...seen.map((v) => v.share))} px`);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), timeout: 90000, ...opts });

  // two farewells: the first comes in from the left, the next from the right
  for (const [name, opts, wx, sheet] of [["a full-width phone card", { viewport: PHONE, query: { demo: "home" } }, "partlycloudy", "rope"], ["half-width phone cards in rain", { viewport: PHONE, query: { stack: "0" } }, "rainy", "rope2"]]) h.test(`the farewell on ${name}, two visits: the children turn for home each in its own place`, async (p) => {
    await install(p);
    const turns = await p.evaluate((sheet) => {
      // each child's coat (and sleeve) on screen, and the umbrellas, as drawn now
      const look = () => {
        const a = __seen("kids")[0];
        if (!a) return null;
        const r = __rect(a), fl = a.querySelector(".fl"), left = fl.style.transform.includes("-1"), W = a.offsetWidth, H = a.offsetHeight;
        const c = Object.assign(document.createElement("canvas"), { width: W, height: H }), g = c.getContext("2d");
        for (const img of a.querySelectorAll("img.st")) {
          if (!img.complete || getComputedStyle(img).visibility === "hidden") continue;
          const k = img.naturalHeight / H; // the sheet's own px for one on screen
          g.imageSmoothingEnabled = false;
          g.drawImage(img, __frameOf(img) * W * k, 0, W * k, H * k, 0, 0, W, H);
        }
        const d = g.getImageData(0, 0, W, H).data, coats = {};
        for (const [name, rgb] of [["R", [194, 80, 58]], ["G", [78, 138, 74]], ["Y", [227, 178, 60]]]) {
          const xs = [];
          // under the hats (kidB's is red), above the rope
          for (let y = 16; y < 20; y++) for (let x = 0; x < W; x++) if (rgb.every((v, k) => Math.abs(d[(y * W + x) * 4 + k] - v) < 3)) xs.push(left ? W - 1 - x : x);
          if (xs.length) coats[name] = r.left + xs.reduce((m, n) => m + n) / xs.length;
        }
        const umbrellas = [...a.querySelectorAll('img[data-look="umbrella"]')].map(__rect).sort((m, n) => m.left - n.left).map((u) => Math.round(u.top - r.top));
        return { left, coats, umbrellas, back: a.querySelector("img.st").getAttribute("src") === sfTest.season("sint-piter-nl").internals.sprites()[`${sheet}Back`]?.url, front: a.querySelector("img.st").getAttribute("src") === __url(sheet) };
      };
      const out = [];
      let last = null, came = null, el = null;
      return new Promise((res) => {
        const end = performance.now() + 110000, tick = () => {
          const a = __seen("kids")[0], v = look();
          if (v) {
            if (a !== el) { el = a; came = v.left; last = null; }
            // the turn for home: the first moment it faces the other way
            if (last && last.left === came && v.left !== came) out.push({ was: last, is: v });
            last = v;
          }
          if (out.length < 2 && performance.now() < end) requestAnimationFrame(tick); else res(out);
        };
        tick();
      });
    }, sheet);
    assert.equal(turns.length, 2, "two farewells");
    assert.deepEqual(turns.map((t) => t.was.left), [false, true], "one from each side");
    for (const { was, is } of turns) {
      const order = (v) => Object.keys(v.coats).sort((a, b) => v.coats[a] - v.coats[b]);
      assert.equal(order(was).length, sheet === "rope" ? 3 : 2);
      assert.deepEqual(order(is), order(was), "the same order from left to right");
      for (const k of order(was)) assert.ok(Math.abs(is.coats[k] - was.coats[k]) <= 12, `${k} jumps ${Math.round(is.coats[k] - was.coats[k])} px`);
      assert.deepEqual(is.umbrellas, was.umbrellas, "the umbrellas at their heights");
      assert.ok(was.front && is.back, "the leaving sheet as it faces back");
    }
  }, { mode: "window", onPage: bothSides, cfg: cfg("day", { condition: wx, phase: "dusk" }), timeout: 150000, ...opts });

  // the constant that takes him out (PITER = false), played
  h.test("PITER = false, the farewell: a villager leads the riderless horse, nobody is seen on the boat, the village waves", async (p) => {
    await install(p);
    await until(p, () => __seen("horse").length === 1 && __seen("villager").length >= 1 && __seen("boat").length === 1, null, 30000);
    const x0 = await p.evaluate(() => __rect(__seen("boat")[0]).left);
    const seen = await p.evaluate((x) => __watch(() => {
      const b = __seen("boat")[0];
      return b && { rider: __has("horse", "rider") || __seen("piter").length > 0, aboard: __body(b) % 4, waving: __seen("villager").filter((v) => __body(v) >= 7).length, gone: Math.abs(__rect(b).left - x) > 20 };
    }, (out) => out.length && out[out.length - 1].gone, 40000), x0);
    assert.ok(seen.length > 40 && seen[seen.length - 1].gone, "the boat leaves");
    assert.ok(seen.every((v) => !v.rider && v.aboard === 0), "he is nowhere to be seen");
    assert.ok(seen[seen.length - 1].waving >= 2, "the village waves");
  }, { mode: "window", onPage: riderless, viewport: { width: 1280, height: 800 }, cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), query: { demo: "home" }, timeout: 90000 });

  for (const [name, opts, horse] of [["wide cards", { viewport: { width: 1280, height: 800 }, query: { demo: "home" } }, true], ["half-width phone cards", { viewport: PHONE, query: { stack: "0" } }, false], ["cards of 130 px", { viewport: { width: 300, height: 800 }, query: { stack: "0" } }, false]]) h.test(`PITER = false, the school on ${name}: everyone stays on the card, two visits`, async (p) => {
    await install(p);
    const seen = await p.evaluate(() => {
      const all = [];
      return __watch(() => {
        const b = T.decor("sp-school").pop(), g = b && b.closest("[data-sf-decor]");
        if (g && !all.includes(g)) all.push(g);
        if (!g) return null;
        const s = __rect(b), c = T.cards().find((k) => Math.abs(k.t - s.bottom) < 8 && s.left >= k.l - 6 && s.right <= k.r + 6);
        const who = [...__seen("horse"), ...__seen("villager")].filter((a) => +getComputedStyle(a).opacity > 0.95);
        return c && who.length ? { visit: all.length, off: Math.max(...who.map((a) => { const r = __rect(a); return Math.max(c.l - r.left, r.right - c.r); })), horse: __seen("horse").length, piter: __seen("piter").length + (__has("horse", "rider") ? 1 : 0) } : null;
      }, () => all.length > 1 && !all[1].isConnected, 60000);
    });
    assert.ok(seen.length > 40 && seen.some((v) => v.visit === 2), `${seen.length} samples`);
    assert.ok(seen.every((v) => !v.piter), "he is nowhere to be seen");
    assert.equal(seen.some((v) => v.horse), horse, "the horse comes where it and its leader have room");
    assert.ok(Math.max(...seen.map((v) => v.off)) <= 8, `someone is ${Math.max(...seen.map((v) => v.off))} px off the card`);
  }, { mode: "window", onPage: riderless, cfg: cfg("lead", { condition: "partlycloudy", phase: "morning", rising: true }), timeout: 120000, ...opts });

  h.test("PITER = false, the ride: the horse on its rein, children beside it, no rider", async (p) => {
    await install(p);
    await until(p, () => __seen("horse").length === 1 && __seen("villager").length === 1 && __seen("child").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __has("horse", "rider")), false);
  }, { mode: "window", onPage: riderless, viewport: PHONE, cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), query: { stack: "0" }, timeout: 60000 });

  h.test("no cards, dawn: the duck swims along the bottom, its frame always one of its sheet", async (p) => {
    await install(p);
    await until(p, () => __seen("duck").length === 1, null, 30000);
    const v = await p.evaluate(async () => { const n = sfTest.season("sint-piter-nl").internals.sprites().duck.n; return { n, frames: [...new Set(await __watch(() => { const d = __seen("duck")[0]; return d ? __body(d) : null; }, (out) => out.length > 60, 8000))] }; });
    assert.ok(v.frames.length && v.frames.every((f) => f >= 0 && f < v.n), JSON.stringify(v));
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dawn", rising: true }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [name, wx, who] of [["by day the rider goes along the bottom", { condition: "sunny", phase: "morning", rising: true }, "horse+rider"], ["at dusk the boat with him waving", { condition: "sunny", phase: "dusk" }, "boat"], ["in the small hours the horse alone", { condition: "clear-night", phase: "night", rising: true }, "horse"]]) h.test(`no cards: ${name}; no decorations`, async (p) => {
    await install(p);
    await until(p, () => __seen("horse").length + __seen("boat").length === 1, null, 30000);
    const v = await p.evaluate(() => ({ who: __seen("boat").length ? "boat" : __has("horse", "rider") ? "horse+rider" : "horse", boat: __seen("boat").map((b) => __body(b) % 4), decor: ["sp-water", "sp-quay", "sp-door", "sp-school", "sp-stable"].some((k) => !!T.decor(k)[0]) }));
    assert.equal(v.who, who);
    assert.ok(v.boat.every((f) => f >= 2), "he waves from it");
    assert.equal(v.decor, false);
  }, { mode: "window", cfg: cfg("day", wx), query: { tiles: "0", stack: "0" }, timeout: 60000 });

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

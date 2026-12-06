// Pão-por-Deus on the mock dashboard: the day (the three children at the
// doors, a gift into each bag, the bags filling, the pomegranates and the
// little one's bag carried home in the afternoon, a single door at dawn,
// umbrellas in rain, one door in a storm, glows in fog, doors ajar in the
// heat, the door that stays shut with its garlic and scarecrow), nothing at
// dusk or at night on the 1st, the eve (the oven, the table and the board
// through the phases, the bags hung on the rack, the small hours'
// kneading), a stroll without cards and the real dates; a scroll halting
// each eve scene while a second figure walks (no page error), the freezing
// slip, the doors on a phone (children apart, the arm towards them), the
// baking on a phone (she carries the board to the oven), and the shut door
// staying shut. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pao-por-deus-pt";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 13, ...wx } });
// Before the card starts: the show's test switches (internals.FORCE).
const FORCE = (f) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("pao-por-deus-pt");
    if (s && s.internals) { Object.assign(s.internals.FORCE, f); clearInterval(t); }
  }, 5);
};
const forced = (f) => ({ init: FORCE, initArg: f });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__doors = () => T.decor("portas").map((b) => __frame(b.querySelector("[data-spot]")));
  window.__box = (id) => T.decor(id)[0] || null;
  window.__tray = () => { const t = __box("mesa") && __box("mesa").querySelector("[data-tray]"); return t ? __frame(t) : null; };
  window.__bags = (name) => __seen(name).flatMap((a) => [...a.querySelectorAll('[data-look="saco"]')].map(__frame));
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 4 && r.bottom <= c.t + 6); };
  window.__rimas = (k) => document.querySelectorAll(`#skyfolk-show .ppd-rima${k == null ? "" : `.r${k}`}`).length;
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; });
// Watch for ms: fn() true at any frame → true.
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("Pão-por-Deus", () => {
  h.test("the day, morning: doors on the cards; the three children on the card tops; a door opens, a gift flies, the bags fill", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length >= 1, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day", "morning"]);
    await until(p, () => ["menina", "menino", "pequeno"].every((n) => __seen(n).some(__onCard)), null, 30000);
    await until(p, () => __doors().some((f) => f >= 2), null, 40000);
    await until(p, () => __seen("dadiva").length > 0, null, 15000);
    await until(p, () => __bags("menina").some((f) => f % 3 === 1), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), ...forced({ stingy: false }), timeout: 120000 });

  h.test("the day, afternoon: pomegranates; the bags full; the little one's pomegranate in his hand and his bag carried by the girl", async (p) => {
    await install(p);
    await until(p, () => __seen("dadiva").some((a) => __frame(a) === 2), null, 60000);
    await until(p, () => __seen("pequeno").some((a) => a.querySelector('[data-look="roma"]')), null, 30000);
    // the girl carries two full bags, the boy one, the little one none
    await until(p, () => { const g = __bags("menina"), b = __bags("menino"); return g.length === 2 && g.every((f) => f % 3 === 2) && b.length === 1 && b[0] % 3 === 2 && __bags("pequeno").length === 0; }, null, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the day, dawn: one door opens in the sequence, and a cake for each", async (p) => {
    await install(p);
    await until(p, () => __doors().some((f) => f >= 2), null, 60000);
    const opened = await p.evaluate(async () => {
      const seen = new Set(), gifts = new Set();
      for (let t = 0; t < 12000; t += 100) {
        T.decor("portas").forEach((b, i) => { if (__frame(b.querySelector("[data-spot]")) >= 2) seen.add(i); });
        __seen("dadiva").forEach((a) => gifts.add(__frame(a)));
        await new Promise((r) => setTimeout(r, 100));
      }
      return { doors: seen.size, gifts: [...gifts] };
    });
    assert.equal(opened.doors, 1);
    assert.ok(opened.gifts.every((f) => f === 0), `${opened.gifts}`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn" }), timeout: 90000 });

  for (const phase of ["dusk", "night"]) {
    h.test(`1 November 2027 at ${phase}: nothing plays`, async (p) => {
      assert.equal(await ever(p, () => !!T.stage() || T.decor("portas").length > 0 || !!document.querySelector("#skyfolk-show [data-sf-actor]"), 6000), false);
    }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-01", condition: "sunny", phase } }, timeout: 30000 });
  }

  h.test("the day in rain: two umbrellas, none on the little one; no door stays shut", async (p) => {
    await install(p);
    await until(p, () => __seen("menina").length && __seen("menino").length && __seen("pequeno").length, null, 30000);
    const u = await p.evaluate(() => ["menina", "menino", "pequeno"].map((n) => __seen(n).some((a) => a.querySelector('[data-look="umbrella"]'))));
    assert.deepEqual(u, [true, true, false]);
    assert.equal(await ever(p, () => __rimas(2) > 0, 20000), false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "morning" }), ...forced({ stingy: true }), timeout: 90000 });

  h.test("the day in a storm: one door opens, no chant picture", async (p) => {
    await install(p);
    await until(p, () => __doors().some((f) => f >= 2), null, 60000);
    const r = await p.evaluate(async () => {
      const seen = new Set();
      let pics = 0;
      for (let t = 0; t < 10000; t += 100) {
        T.decor("portas").forEach((b, i) => { if (__frame(b.querySelector("[data-spot]")) >= 2) seen.add(i); });
        pics += __rimas();
        await new Promise((res) => setTimeout(res, 100));
      }
      return { doors: seen.size, pics };
    });
    assert.deepEqual(r, { doors: 1, pics: 0 });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "morning" }), timeout: 90000 });

  h.test("the day in fog: a glow at each door", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length >= 1, null, 15000);
    assert.ok(await p.evaluate(() => T.decor("portas").every((b) => b.querySelector(".glow"))));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "morning" }), timeout: 60000 });

  h.test("the day in the heat: the doors stand ajar before the knock; sweat, no sunglasses", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length >= 1, null, 15000);
    assert.ok((await p.evaluate(() => __doors())).every((f) => f === 1));
    await until(p, () => __seen("menina").length > 0, null, 30000);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-look="shades"]')), false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", temperature: 33, band: "hot" }), timeout: 60000 });

  h.test("the door that stays shut: the garlic and the scarecrow rise, and no door is open then", async (p) => {
    await install(p);
    const open = await (await until(p, () => {
      if (!(__rimas(2) > 0)) return false;
      const x = T.rect(__seen("menina")[0]).x, ds = T.decor("portas").map((b) => Math.abs(T.rect(b).x - x));
      return { open: __doors().filter((f) => f >= 2).length, door: ds.indexOf(Math.min(...ds)) };
    }, null, 80000)).jsonValue();
    assert.equal(open.open, 0);
    await until(p, () => __rimas(3) > 0, null, 3000);
    // the visited door stays shut until the children have gone on
    const frames = await p.evaluate(async (i) => {
      const seen = new Set();
      for (let t = 0; t < 5000; t += 100) { seen.add(__doors()[i]); await new Promise((r) => setTimeout(r, 100)); }
      return [...seen];
    }, open.door);
    assert.deepEqual(frames, [0]);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "partlycloudy", phase: "morning" }), ...forced({ stingy: true, leader: "menina" }), timeout: 120000 });

  // A scroll while the second line of the scene runs halts both lines: no
  // unhandled rejection (the harness fails on any page error).
  for (const [phase, rising, who, cond] of [["dawn", true, ["menina", "menino"], "sunny"], ["morning", true, ["pequeno"], "sunny"], ["dusk", false, ["menino"], "sunny"], ["night", false, ["pequeno"], "clear-night"]]) {
    h.test(`the eve, ${phase}: a scroll while the second figure walks halts the scene quietly`, async (p) => {
      await install(p);
      await until(p, (w) => __seen("avo").length && w.some((n) => __seen(n).length), who, 40000);
      await p.evaluate(() => T.scrollBy(120));
      await p.waitForTimeout(2500);
      assert.equal(await p.evaluate(() => __seen("avo").length), 0);
    }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: cond, phase, rising }), timeout: 90000 });
  }

  h.test("the day, freezing and dry: the one slip shows the slip frame", async (p) => {
    await install(p);
    const got = await (await until(p, () => {
      const a = [...__seen("menina"), ...__seen("menino")].find((q) => { const i = q.querySelector("img.st"); return i && __frame(i) === 5; });
      return a ? { t: getComputedStyle(a.querySelector("img.st")).transform } : false;
    }, null, 80000)).jsonValue();
    assert.doesNotMatch(got.t, /NaN/);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", temperature: -4, band: "freezing" }), timeout: 120000 });

  h.test("the day on a phone: doors only on cards 150 px wide or more; at an open door the children stand apart and her arm reaches their way", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length >= 1, null, 15000);
    const widths = await p.evaluate(() => T.decor("portas").map((b) => { const c = T.cards().find((q) => { const r = __rect(b); return r.left >= q.l - 1 && r.right <= q.r + 1; }); return c ? c.w : 0; }));
    assert.ok(widths.every((w) => w >= 150), `${widths}`);
    const at = await (await until(p, () => {
      const i = __doors().findIndex((f) => f === 3 || f === 6);
      if (i < 0) return false;
      const d = T.rect(T.decor("portas")[i]), xs = ["menina", "menino", "pequeno"].map((n) => __seen(n)[0]).filter(Boolean).map((a) => T.rect(a).x);
      return xs.length === 3 ? { f: __doors()[i], door: d.x, xs } : false;
    }, null, 80000)).jsonValue();
    const xs = [...at.xs].sort((a, b) => a - b);
    assert.ok(xs[1] - xs[0] >= 11 && xs[2] - xs[1] >= 11, `the children at ${at.xs}`);
    const left = at.xs.filter((x) => x < at.door).length > 1;
    assert.equal(at.f, left ? 6 : 3, `children ${left ? "left" : "right"} of the door at ${at.door}: ${at.xs}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), ...forced({ stingy: false }), timeout: 120000 });

  h.test("the eve, afternoon, on a phone: she carries the board to the oven, wherever it stands", async (p) => {
    await install(p);
    await until(p, () => __box("forno") && __box("mesa"), null, 15000);
    await until(p, () => {
      const o = T.rect(__box("forno"));
      return __seen("avo").some((a) => { const r = T.rect(a); return a.querySelector('[data-look="tray"]') && Math.abs(r.x - o.x) < o.w + 40 && Math.abs(r.b - o.b) < 8; });
    }, null, 60000);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the eve, afternoon: the oven hot with its glow, the table; she bakes, the little one tastes; the board ends with five", async (p) => {
    await install(p);
    await until(p, () => __box("forno") && __box("mesa"), null, 15000);
    assert.equal(await p.evaluate(() => __frame(__box("forno").querySelector(".ember-f"))), 2);
    // the glow breathes, never below one half
    const low = await p.evaluate(async () => {
      let min = 1;
      for (let t = 0; t < 4000; t += 100) { const g = __box("forno").querySelector(".ember-g .glow"); min = Math.min(min, g ? +getComputedStyle(g).opacity * +getComputedStyle(g.parentElement).opacity : 0); await new Promise((r) => setTimeout(r, 100)); }
      return min;
    });
    assert.ok(low >= 0.5, `glow ${low}`);
    await until(p, () => __seen("avo").length === 1, null, 20000);
    await until(p, () => __seen("pequeno").length === 1, null, 40000);
    await until(p, () => __tray() === 4, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the eve, dusk: the cloth over the cakes, the three bags on the rack", async (p) => {
    await install(p);
    await until(p, () => __box("sacos"), null, 15000);
    await until(p, () => __tray() === 5 && __box("sacos").querySelectorAll("[data-bag]").length === 3, null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the eve's evening: all ready; the grandmother with her glow, the little one alone of the children", async (p) => {
    await install(p);
    await until(p, () => __box("sacos") && __box("sacos").querySelectorAll("[data-bag]").length === 3, null, 15000);
    await until(p, () => __seen("avo").some((a) => a.querySelector(".glow")), null, 20000);
    const kids = await p.evaluate(async () => {
      const seen = new Set();
      for (let t = 0; t < 12000; t += 100) { for (const n of ["menina", "menino", "pequeno"]) if (__seen(n).length) seen.add(n); await new Promise((r) => setTimeout(r, 100)); }
      return [...seen];
    });
    assert.deepEqual(kids, ["pequeno"]);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("the eve's small hours: no bags on the rack yet; she kneads at the cold oven", async (p) => {
    await install(p);
    await until(p, () => __box("sacos"), null, 15000);
    assert.equal(await p.evaluate(() => __box("sacos").querySelectorAll("[data-bag]").length), 0);
    assert.equal(await p.evaluate(() => __frame(__box("forno").querySelector(".ember-f"))), 0);
    await until(p, () => __seen("avo").some((a) => [7, 8].includes(__frame(a.querySelector("img.st")))), null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("no cards: the three stroll along the bottom of the screen; no doors", async (p) => {
    await install(p);
    await until(p, () => __seen("menina").length && __seen("pequeno").length && __seen("menino").length, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("portas").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates (this show alone): the eve on 31 October 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "lead", "afternoon"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-10-31", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: the round on the morning of 1 November 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "day", "morning"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-01", condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  h.test("2 November 2027 plays nothing of it", async (p) => {
    assert.equal(await ever(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "pao-por-deus-pt"); }, 6000), false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-02", condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});

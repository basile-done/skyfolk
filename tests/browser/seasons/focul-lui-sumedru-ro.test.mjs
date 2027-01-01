// Focul lui Sumedru on the mock dashboard: the review links' lines, one test each, as far as a program can see them.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "focul-lui-sumedru-ro";
const cfg = (day, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, breaks: true, play_minutes: 5, preview: { date: `2027-10-${25 + day}`, condition, phase, rising: false, temperature: 9, ...o } });

// skip: the sequences of each time of day already played (so the next one is the skip-th)
const open = async (p, skip = 0, day = 0) => {
  await p.evaluate(([skip, id, day]) => {
    window.__q = (s) => [...document.querySelectorAll(s)];
    window.__shown = (e) => +getComputedStyle(e).opacity > 0.5;
    window.__people = () => __q("#skyfolk-show [data-who]").filter(__shown).map((a) => {
      const r = a.getBoundingClientRect();
      return { who: a.dataset.who, x: r.left + r.width / 2, b: r.bottom, w: r.width };
    });
    window.__has = (who, look) => __q(`#skyfolk-show [data-who="${who}"] [data-look="${look}"]`).length > 0;
    window.__fire = () => {
      const e = document.querySelector('[data-sf-decor="sumfire"]');
      if (!e) return null;
      const r = (e.firstElementChild || e).getBoundingClientRect();
      return { x: r.left + r.width / 2, y: r.bottom, w: r.width };
    };
    if (skip) {
      let had = null;
      Object.defineProperty(wb, "sumedruDate", {
        configurable: true, get: () => had,
        set: (v) => { if (v) v.n = new Proxy(v.n, { get: (t, k) => (k in t ? t[k] : skip) }); had = v; },
      });
      wb.sumedruDate = null;
      sfTest.SHOW.stop();
      wb.playSeasonal(`${id}:day:${day}`);
    }
  }, [skip, ID, day]);
};
const has = (p, fn, arg, ms = 90000) => until(p, fn, arg, ms);
const opt = (c, extra = {}) => ({ cfg: c, timeout: 240000, viewport: PHONE, ...extra });
// the demo dashboard, whose wide cards hold the whole flock
const HOME = { mode: "window", query: { demo: "home" } };
// nobody stands within two body widths of the burning pile, on its card
const clear = async (p) => {
  const [fire, people] = await p.evaluate(() => [__fire(), __people()]);
  assert.ok(fire, "the fire is drawn");
  for (const m of people) if (Math.abs(m.b - fire.y) < 20) assert.ok(Math.abs(m.x - fire.x) - fire.w / 2 >= 30, `${m.who} clear of the fire`);
};

describe(ID, () => {
  h.test("eve, night: old women with baskets, a child with a ring on each wrist, clear of the fire", async (p) => {
    await open(p);
    await has(p, () => __has("old1", "basket") && (__has("kid1", "w0") || __has("kid2", "w0")) && (__has("kid1", "w1") || __has("kid2", "w1")));
    await clear(p);
    await has(p, () => __has("kid1", "nuts") || __has("kid2", "nuts"));
    await has(p, () => __has("kid1", "apple") || __has("kid2", "apple"));
    await clear(p);
    assert.equal(await p.evaluate(() => __q('#skyfolk-show [data-look="umbrella"]').length), 0);
  }, opt(cfg(0, "clear-night", "night")));

  h.test("eve, dusk: the stick at arm's length to the pile, then the glow", async (p) => {
    await open(p);
    await has(p, () => __has("lad", "stick") && !!__fire());
    await has(p, () => !__has("lad", "stick"));
    await p.waitForTimeout(3000);
    await clear(p);
  }, opt(cfg(0, "partlycloudy", "dusk")));

  h.test("eve, dusk, second sequence: marks in the air and a child out of a door", async (p) => {
    await open(p, 1);
    await has(p, () => __q('[data-fs="mark"]').length >= 1);
    await has(p, () => __people().some((m) => m.who.startsWith("kid")) && !!document.querySelector('[data-sf-decor="sumhouse"]'));
  }, opt(cfg(0, "partlycloudy", "dusk")));

  h.test("eve, night, fourth sequence: a scoop, a lidded pot, a dot under the apple tree", async (p) => {
    await open(p, 3);
    await has(p, () => __has("lad", "scoop") && !!document.querySelector('[data-fs="pot"]'));
    await clear(p);
    await has(p, () => __has("kid1", "pot"));
    // the child takes the pot only once the lad has stepped well away with the scoop
    assert.ok(await p.evaluate(() => { const x = (w) => __people().find((m) => m.who === w).x; return Math.abs(x("lad") - x("kid1")) > 30; }));
    await has(p, () => !!document.querySelector('[data-fs="dot"]') && !!document.querySelector('[data-sf-decor="sumtree"]'));
    await has(p, () => !document.querySelector('[data-fs="dot"]'));
  }, opt(cfg(0, "clear-night", "night")));

  h.test("eve, morning: brush and a bough to the pile", async (p) => {
    await open(p);
    await has(p, () => __has("lad", "brush"));
    await has(p, () => __has("girl", "bough"));
    await has(p, () => __has("kid1", "sheaf"));
    await has(p, () => !!document.querySelector('[data-fs="sheaf"]'));
    await has(p, () => !!__fire());
  }, opt(cfg(0, "sunny", "morning", { rising: true })));

  h.test("26th, dawn: the ash and a magpie", async (p) => {
    await open(p);
    await has(p, () => __people().some((m) => m.who === "magpie") && !!__fire());
  }, opt(cfg(1, "sunny", "dawn", { rising: true })));

  h.test("26th, morning: a shepherd, five sheep in file with one black, a second shepherd", async (p) => {
    await open(p);
    await has(p, () => {
      const w = __q("#skyfolk-show [data-who]").map((a) => a.dataset.who);
      return w.filter((x) => x === "ewe").length === 4 && w.filter((x) => x === "black").length === 1 && w.includes("herd1") && w.includes("herd2");
    });
    assert.ok(await p.evaluate(() => __has("herd1", "staff") && __has("herd2", "staff")));
  }, opt(cfg(1, "sunny", "morning", { rising: true }), HOME));

  h.test("26th, afternoon, second sequence: a gate, two sheep counted", async (p) => {
    await open(p, 1, 1);
    await has(p, () => !!document.querySelector('[data-sf-decor="sumgate"]') && __people().filter((m) => m.who === "ewe" || m.who === "black").length === 2 && __people().some((m) => m.who === "owner"));
  }, opt(cfg(1, "sunny", "afternoon"), HOME));

  h.test("26th, dusk: a sheep lies on the spread coat", async (p) => {
    await open(p);
    await has(p, () => {
      const coat = document.querySelector('[data-fs="coat"]');
      if (!coat) return false;
      const c = coat.getBoundingClientRect();
      return __q('#skyfolk-show [data-who="ewe"]').some((a) => { const r = a.getBoundingClientRect(); return Math.abs(r.left + r.width / 2 - (c.left + c.width / 2)) < 6; });
    });
  }, opt(cfg(1, "partlycloudy", "dusk")));

  for (const [temperature, smoke] of [[2, true], [14, false]]) {
    h.test(`26th, night, ${temperature} degrees: the fold`, async (p) => {
      await open(p);
      await has(p, () => __people().length >= 4 && !!document.querySelector('[data-sf-decor="sumhouse"]'));
      await p.waitForTimeout(4000);
      assert.equal(await p.evaluate(() => __q(".fs-smoke").length > 0), smoke);
      const x = await p.evaluate(() => __people().map((m) => m.x).sort((a, b) => a - b));
      const gaps = x.slice(1).map((v, i) => v - x[i]);
      assert.equal(Math.max(...gaps) < 36, smoke, `huddled only in the cold: ${gaps}`);
    }, opt(cfg(1, "clear-night", "night", { temperature }), HOME));
  }

  h.test("eve, night, rain: hoods and no umbrella", async (p) => {
    await open(p);
    await has(p, () => __has("old1", "basket") && !!__fire());
    assert.equal(await p.evaluate(() => __q('#skyfolk-show [data-look="umbrella"]').length), 0);
    await clear(p);
  }, opt(cfg(0, "rainy", "night")));

  h.test("eve, night, a narrow card: one old woman and one child", async (p) => {
    await open(p);
    await has(p, () => __people().some((m) => m.who.startsWith("old")) && __people().some((m) => m.who.startsWith("kid")));
    assert.equal(await p.evaluate(() => __people().length), 2);
  }, { cfg: cfg(0, "clear-night", "night"), timeout: 240000, viewport: { width: 480, height: 800 }, mode: "window", query: { demo: "home", cols: 2 } });

  h.test("eve, night, nothing wide enough: the walk along the bottom", async (p) => {
    await open(p);
    await has(p, () => __has("kid1", "w0") && __has("kid1", "pot"));
  }, { cfg: cfg(0, "clear-night", "night"), timeout: 240000, viewport: PHONE, mode: "window", query: { cols: 4, stack: "0" } });
});

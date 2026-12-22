// Pfingsten on the mock dashboard: the Saturday (the birch carried home,
// ribbons tied on, stood by the door at night), Whit Sunday (she finds it,
// the garlanded ox, the cloth on the grass, the shelter in the rain, the
// shade in the heat) and Whit Monday (the Pfingstl); what a date has seen
// stays for its next windows. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pfingsten-de";
const cfg = (pv, wx = {}) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 17, condition: "sunny", phase: "morning", ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  const frame = (img, w) => Math.round(-parseFloat((/translateX\((-?[\d.]+)px\)/.exec(img.style.transform) || [0, 0])[1]) / w);
  const birchOf = (id) => T.decor(id).map((b) => b.querySelector(".birch")).filter(Boolean);
  window.__birch = (id = "pfingsten-door") => birchOf(id).length;
  // frames 24 and up of the birch have its ribbons
  window.__ribboned = (id) => birchOf(id).some((b) => frame(b.querySelector("img"), parseFloat(b.style.width)) >= 24);
  window.__houseFrame = () => { const b = T.decor("pfingsten-door")[0].querySelector(".house"); return frame(b.querySelector("img"), parseFloat(b.style.width)); };
  // the frame an actor on view holds (9 sits, 6 stands), -1 not there
  window.__pose = (name) => { const a = __seen(name)[0]; return a ? frame(a.querySelector("img.st"), parseFloat(a.style.width)) : -1; };
  window.__x = (el) => { const r = __rect(el); return (r.left + r.right) / 2; };
  window.__has = (name, look) => __seen(name).some((a) => a.querySelector(`[data-look="${look}"]`));
});
// The next window of the same date, from the moment its decoration is there.
const nextWindow = async (p, part, decor) => {
  await p.evaluate((pv) => { window.__old = sfTest.SHOW.run; wb.playSeasonal(pv); }, `${ID}:${part}`);
  await until(p, (id) => { const r = sfTest.SHOW.run; return !!r && r !== __old && T.decor(id).length === 1; }, decor, 30000);
};
const count = (p, id) => p.evaluate((i) => T.decor(i).length, id);

describe("Pfingsten", () => {
  h.test("Saturday morning: the birch is carried home past a house that has none yet", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __birch()), 0);
    await until(p, () => __has("lad", "carried"), null, 30000);
    assert.equal(await p.evaluate(() => __birch()), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("Saturday afternoon: ribbons are tied on a bare standing birch, which keeps them in the next window", async (p) => {
    await install(p);
    await until(p, () => __birch("pfingsten-stand") === 1, null, 15000);
    assert.equal(await p.evaluate(() => __ribboned("pfingsten-stand")), false, "bare at first");
    await until(p, () => __seen("lass").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __ribboned("pfingsten-stand")), false, "bare until they get to it");
    await until(p, () => __ribboned("pfingsten-stand"), null, 40000);
    await nextWindow(p, "lead", "pfingsten-stand");
    assert.equal(await p.evaluate(() => __ribboned("pfingsten-stand")), true);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { phase: "afternoon" }), timeout: 150000 });

  h.test("Saturday night: the young man stands the birch beside the door, and there it stays in the next window", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => __birch()), 0);
    await until(p, () => __has("lad", "carried"), null, 30000);
    assert.equal(await p.evaluate(() => __birch()), 0, "still on his shoulder");
    await until(p, () => __birch() === 1, null, 40000);
    assert.equal(await p.evaluate(() => __has("lad", "carried")), false, "the one he carried");
    await nextWindow(p, "lead", "pfingsten-door");
    assert.equal(await p.evaluate(() => __birch()), 1);
    await until(p, () => __seen("lad").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __has("lad", "carried")), false, "he comes by, with no second birch");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { phase: "night", condition: "clear-night" }), timeout: 180000 });

  h.test("Saturday night without a card to walk on: the birch stands when he has passed the door, never twice", async (p) => {
    await install(p);
    await p.evaluate(() => {
      sfTest.DECOR.forPass = () => [];
      window.__twice = 0;
      window.__carried = 0;
      const look = () => { const c = document.querySelectorAll('#skyfolk-show [data-look="carried"]').length; __carried += c; if (c && __birch()) __twice++; requestAnimationFrame(look); };
      look();
    });
    await until(p, () => __carried > 0 && __birch() === 1, null, 60000);
    assert.equal(await p.evaluate(() => __twice), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { phase: "night", condition: "clear-night" }), timeout: 90000 });

  h.test("Sunday dawn: the birch stands at the door and in the village, and she comes out of the open door to it", async (p) => {
    await install(p);
    await p.evaluate(() => {
      const look = () => {
        const a = __seen("lass")[0], house = T.decor("pfingsten-door")[0] && T.decor("pfingsten-door")[0].querySelector(".house");
        if (!a || !house) return requestAnimationFrame(look);
        const r = __rect(house);
        window.__first = { door: __x(a) - r.left, open: __houseFrame() >= 4 };
      };
      look();
    });
    await until(p, () => __birch() === 1 && __birch("pfingsten-village") === 1, null, 15000);
    await until(p, () => window.__first, null, 30000);
    const first = await p.evaluate(() => __first);
    assert.ok(first.open, "the door is open");
    assert.ok(first.door > 4 && first.door < 34, `first seen in the doorway: ${first.door} px into the house`);
    // she looks up at it (frame 11) from beside it
    await until(p, () => __pose("lass") === 11 && __x(__seen("lass")[0]) < __rect(T.decor("pfingsten-door")[0].querySelector(".house")).left, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "dawn" }), timeout: 90000 });

  h.test("Sunday morning: a scroll before the ox was seen does not use it up; once seen it is not led by again", async (p) => {
    await install(p);
    await p.evaluate(() => new Promise((res) => {
      const look = () => {
        const a = document.querySelector('#skyfolk-show [data-sf-actor="oxled"]');
        if (!a) return requestAnimationFrame(look);
        window.dispatchEvent(new Event("scroll"));
        res();
      };
      look();
    }));
    assert.equal(await p.evaluate(() => !!wb.pfDate.st["ox-morning"]), false, "not seen yet");
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="oxled"]'), null, 20000);
    await until(p, () => __seen("oxled").length === 1 && wb.pfDate.st["ox-morning"], null, 40000);
    await nextWindow(p, "day", "pfingsten-door");
    await until(p, () => document.querySelector("#skyfolk-show [data-sf-actor]"), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="oxled"]').length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 150000 });

  h.test("Sunday afternoon: the ox is led by, then two sit on the cloth", async (p) => {
    await install(p);
    await until(p, () => __seen("oxled").length === 1, null, 30000);
    await until(p, () => {
      const cloth = T.decor("pfingsten-cloth")[0];
      if (!cloth || __pose("lass") !== 9 || __pose("lad") !== 9) return false;
      const r = __rect(cloth);
      return ["lass", "lad"].every((n) => { const x = __x(__seen(n)[0]); return x > r.left - 20 && x < r.right + 20; });
    }, null, 90000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "afternoon" }), timeout: 150000 });

  h.test("Sunday afternoon in the heat: no cloth, the two rest under the birch in dark glasses", async (p) => {
    await install(p);
    await until(p, () => {
      if (__pose("lass") !== 9 || __pose("lad") !== 9 || !__has("lass", "shades") || !__has("lad", "shades")) return false;
      const r = __rect(T.decor("pfingsten-door")[0].querySelector(".birch"));
      return ["lass", "lad"].every((n) => { const x = __x(__seen(n)[0]); return x > r.left - 20 && x < r.right; });
    }, null, 120000);
    assert.equal(await count(p, "pfingsten-cloth"), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "afternoon", temperature: 32 }), timeout: 150000 });

  h.test("Sunday afternoon in the rain: no cloth, the two stand at the door under umbrellas", async (p) => {
    await install(p);
    await until(p, () => {
      if (__pose("lass") !== 6 || __pose("lad") !== 6 || !__has("lass", "umbrella") || !__has("lad", "umbrella")) return false;
      const r = __rect(T.decor("pfingsten-door")[0].querySelector(".house"));
      return ["lass", "lad"].every((n) => { const x = __x(__seen(n)[0]); return x > r.left && x < r.right + 4; });
    }, null, 120000);
    assert.equal(await count(p, "pfingsten-cloth"), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 150000 });

  h.test("Monday: the Pfingstl walks through; the birches still stand, with their ribbons", async (p) => {
    await install(p);
    const both = () => __ribboned("pfingsten-door") && __ribboned("pfingsten-village");
    await until(p, both, null, 15000);
    await until(p, () => __seen("pfingstl").length === 1, null, 30000);
    assert.equal(await p.evaluate(both), true);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`), timeout: 90000 });
});

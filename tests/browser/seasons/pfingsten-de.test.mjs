// Pfingsten on the mock dashboard: the Saturday (the birch carried home,
// ribbons tied on, stood by the door at night), Whit Sunday (she finds it once,
// the garlanded ox, the cloth on the grass, the shelter in the rain, the
// shade in the heat) and Whit Monday (the Pfingstl); what a date has seen
// stays for its next windows, a change of light or weather shows inside one,
// and a page of narrow cards has its birch. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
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
  // the ribbons hang straight (wind 0: frames 0 and 1 of each eight)
  window.__limp = (id) => birchOf(id).length === 1 && birchOf(id).every((b) => frame(b.querySelector("img"), parseFloat(b.style.width)) % 8 < 2);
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

  h.test("Saturday afternoon on a phone: the ribbons fade onto the birch while the bunch fades from her hand", async (p) => {
    await install(p);
    await p.evaluate(() => {
      const shade = (e) => { let o = 1; for (; e && e !== document.body; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; };
      window.__fade = { bunch: 0, birch: 0, gone: false };
      let bunch = null;
      const look = () => {
        bunch = bunch || document.querySelector('#skyfolk-show [data-sf-actor="lass"] [data-look="bunch"]');
        if (bunch && !bunch.isConnected) __fade.gone = true;
        else if (bunch) {
          const o = shade(bunch), birches = T.decor("pfingsten-stand").flatMap((d) => [...d.querySelectorAll(".birch")]);
          if (o > 0.05 && o < 0.95) {
            __fade.bunch++;
            if (birches.length === 2 && birches.every((b) => { const s = shade(b); return s > 0.05 && s < 0.95; })) __fade.birch++;
          }
        }
        if (!__fade.gone) requestAnimationFrame(look);
      };
      look();
    });
    await until(p, () => __fade.gone, null, 90000);
    const f = await p.evaluate(() => __fade);
    assert.ok(f.bunch > 0, "the bunch is seen half faded");
    assert.ok(f.birch > 0, "with the bare birch going and the ribboned one coming");
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:lead`, { phase: "afternoon", condition: "partlycloudy" }), timeout: 150000 });

  // the walks alternate: one leaves at the right edge, the next at the left
  h.test("Saturday morning on a phone, both ways: nothing of the carried birch stays at the edge once he has leapt off", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__left = {};
      const look = () => {
        const lad = document.querySelector('#skyfolk-show [data-sf-actor="lad"]'), c = lad && lad.querySelector('[data-look="carried"]');
        if (c && __seen("lass").length && !lad.getAnimations().length) {
          const a = __rect(lad), r = __rect(c), side = a.right <= 0 ? -1 : a.left >= innerWidth ? 1 : 0;
          if (side) __left[side] = Math.max(0, Math.min(r.right, innerWidth) - Math.max(r.left, 0));
        }
        requestAnimationFrame(look);
      };
      look();
    });
    await until(p, () => 1 in __left && -1 in __left, null, 150000);
    assert.deepEqual(await p.evaluate(() => __left), { 1: 0, "-1": 0 }, "px of the birch still on the screen, by edge");
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:lead`, { phase: "morning" }), timeout: 180000 });

  h.test("Sunday afternoon on a phone: the two on the cloth cover no text of the cards", async (p) => {
    await install(p);
    await until(p, () => __pose("lass") === 9 && __pose("lad") === 9 && T.decor("pfingsten-cloth").length === 1, null, 90000);
    const hit = await p.evaluate(() => {
      const texts = [], range = document.createRange();
      const walk = (n) => {
        for (const k of n.childNodes) {
          if (k.nodeType === 3 && k.data.trim()) { range.selectNodeContents(k); for (const r of range.getClientRects()) if (r.width > 1) texts.push([k.data.trim(), r]); }
          else if (k.nodeType === 1 && !/^(style|script)$/i.test(k.tagName) && !/^skyfolk-/.test(k.id)) { if (k.shadowRoot) walk(k.shadowRoot); walk(k); }
        }
      };
      walk(document.body);
      // the figure's own pixels: a sitting one fills the lower 34 px of its box
      return ["lass", "lad"].flatMap((name) => {
        const a = __rect(__seen(name)[0]), body = { left: a.left + 4, right: a.right - 4, top: a.bottom - 34, bottom: a.bottom };
        return texts.filter(([, r]) => r.left < body.right && r.right > body.left && r.top < body.bottom && r.bottom > body.top).map(([t]) => `${name}: ${t}`);
      });
    });
    assert.deepEqual(hit, []);
  }, { mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(`${ID}:day`, { phase: "afternoon" }), timeout: 150000 });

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
    // found once: after that the two walk by, the door stays shut
    await until(p, () => __seen("lass").length === 1 && __seen("lad").length === 1, null, 60000);
    assert.ok(await p.evaluate(() => __houseFrame() < 4));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "dawn" }), timeout: 150000 });

  h.test("Sunday afternoon turning to night and then to rain in one window: the lamp lights, the cloth goes, the ribbons hang", async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-cloth").length === 1, null, 90000);
    assert.ok(await p.evaluate(() => __houseFrame() < 1), "by day the lamp is out");
    await p.evaluate(() => { window.__run = sfTest.SHOW.run; __run.endsAt += 240000; wb.setPreview({ date: "2026-12-01", temperature: 17, phase: "night", condition: "clear-night" }); });
    await until(p, () => T.decor("pfingsten-door").length === 1 && __houseFrame() === 1 && !T.decor("pfingsten-cloth").length, null, 60000);
    assert.equal(await p.evaluate(() => __limp("pfingsten-door")), false, "a breeze still");
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", temperature: 17, phase: "night", condition: "rainy" }));
    await until(p, () => __limp("pfingsten-door") && __limp("pfingsten-village"), null, 60000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run === __run), true, "the same window");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "afternoon" }), timeout: 240000 });

  h.test("Sunday's dusk in snow, as the live self-test asks: the walkers come back after a scroll", async (p) => {
    await install(p);
    for (let k = 0; k < 2; k++) {
      await until(p, () => __seen("lass").length === 1, null, 45000);
      await p.evaluate(() => { window.dispatchEvent(new Event("scroll")); });
      await until(p, () => __seen("lass").length === 0, null, 10000);
    }
    await until(p, () => __seen("lass").length === 1, null, 45000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { phase: "dusk", condition: "snowy" }), timeout: 180000 });

  // every card of the page about 114 px wide, then about 84
  for (const [cols, house] of [["3", true], ["4", false]]) h.test(`narrow cards, ${cols} to a row: ${house ? "the house and" : "no room for the house,"} the birch he stands there at night`, async (p) => {
    await install(p);
    await until(p, () => T.decor("pfingsten-door").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => !!T.decor("pfingsten-door")[0].querySelector(".house")), house);
    assert.equal(await p.evaluate(() => __birch()), 0);
    await until(p, () => __birch() === 1, null, 60000);
    const at = await p.evaluate(() => { const r = __rect(T.decor("pfingsten-door")[0]); return [r.left, r.right]; });
    assert.ok(at[0] >= 0 && at[1] <= 390, at.join(" "));
  }, { mode: "window", viewport: PHONE, query: { cols, stack: "0" }, cfg: cfg(`${ID}:lead`, { phase: "night", condition: "clear-night" }), timeout: 120000 });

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

  h.test("Sunday afternoon in the rain: no cloth, the two stand on both sides of the door under umbrellas", async (p) => {
    await install(p);
    await until(p, () => {
      if (__pose("lass") !== 6 || __pose("lad") !== 6 || !__has("lass", "umbrella") || !__has("lad", "umbrella")) return false;
      const r = __rect(T.decor("pfingsten-door")[0].querySelector(".house")), x = (n) => __x(__seen(n)[0]);
      // the door (its middle 17 px into the house) is free between them
      return x("lass") > r.left - 40 && x("lass") < r.left + 2 && x("lad") > r.left + 40 && x("lad") < r.right + 30;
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

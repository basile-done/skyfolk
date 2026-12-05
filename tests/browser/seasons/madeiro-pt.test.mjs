// Madeiro de Natal on the mock dashboard: the haul (the trunk, then the great
// root, the bell swinging, the villagers waiting), the stacking by day, the
// jug and the stool at dusk, the lighting on the evening of the 24th (the
// glow comes up slowly), the vigil, the charred piece in a storm, the small
// fire in heat, the pan of embers and the ash on the 26th, a stroll without
// cards, and the real dates with the show switched on.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "madeiro-pt";
const ON = { ...only(ID), shows: { cultures: ["portugal"], holidays: { [ID]: true } } };
const cfg = (pv, wx) => ({ ...ON, seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 4, ...wx } });
const night = (extra) => ({ condition: "clear-night", phase: "night", rising: false, ...extra });
// Page helpers: the actors that can be seen, the frame a window shows, an
// actor's frame, a decoration's first box, the fire's frame and glow, the bell.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth || parseFloat(img.closest(".a").style.width);
    return Math.round(-m.m41 / w);
  };
  window.__actorFrame = (a) => { const m = new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img.st")).transform); return Math.round(-m.m41 / parseFloat(a.style.width)); };
  window.__box = (id) => T.decor(id)[0] || null;
  window.__fire = () => { const b = __box("madeiro"), fr = b && b.querySelector(".ember-f img"); return fr ? __frame(fr) : null; };
  window.__glow = () => { const b = __box("madeiro"), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : 0; };
  window.__bell = () => { const b = __box("adro"), i = b && b.querySelector(".md-bell img"); return i ? __frame(i) : null; };
  window.__url = (name) => sfTest.season("madeiro-pt").internals.sprites()[name].url;
  window.__has = (box, name) => !!box && [...box.querySelectorAll("img")].some((i) => i.getAttribute("src") === __url(name));
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};
const flame = (f) => f >= 4 && f <= 6;

describe("Madeiro de Natal", () => {
  h.test("the 22nd, morning: the trunk comes in on the cart with two lads, the bell swings, the pile is started unlit", async (p) => {
    await install(p);
    await until(p, () => __seen("carro").length === 1 && __seen("moco").length >= 2, null, 30000);
    assert.deepEqual((await ctxOf(p)).slice(0, 2), [ID, "lead"]);
    await until(p, () => __bell() > 0, null, 30000);
    await until(p, () => __fire() === 0, null, 60000);
    assert.ok(await p.evaluate(() => __glow() < 0.1), "unlit");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the 23rd, afternoon: the great root on the cart, the villagers wait, the pile ends on its second stage", async (p) => {
    await install(p);
    await until(p, () => __seen("carro").some((a) => a.querySelector(`img[src="${__url("carroRaiz")}"]`)), null, 30000);
    await until(p, () => __seen("mulher").length + __seen("velho").length >= 1, null, 30000);
    await until(p, () => __fire() === 1, null, 90000);
    assert.ok(await p.evaluate(() => __glow() < 0.1), "unlit");
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 150000 });

  h.test("the 24th, afternoon: the pile goes from its third stage to laid, unlit", async (p) => {
    await install(p);
    await until(p, () => __fire() === 2, null, 15000);
    let lit = false;
    await until(p, () => { if (__glow() > 0.1 || __fire() > 3) window.__lit = true; return __fire() === 3; }, null, 90000);
    lit = await p.evaluate(() => !!window.__lit);
    assert.equal(lit, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the 24th, dusk: the jug is set down at the church (or by the pile), the old man sits; no glow", async (p) => {
    await install(p);
    await until(p, () => __has(__box("adro"), "jarro") || __has(__box("madeiro"), "jarro"), null, 60000);
    await until(p, () => __seen("velho").some((a) => __actorFrame(a) === 8), null, 30000);
    assert.ok(await p.evaluate(() => __glow() < 0.1 && __fire() === 3), "laid, unlit");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), timeout: 120000 });

  h.test("the 24th, evening, freezing: the pile is lit, flames then embers; the glow comes up slowly; the bell is still", async (p) => {
    await install(p);
    await until(p, () => __fire() === 3, null, 15000);
    const r = await p.evaluate(async () => {
      const out = { flames: false, step: 0, bell: new Set(), first: null, rise: null };
      let last = __glow();
      for (let t = 0; t < 70000; t += 100) {
        const f = __fire(), g = __glow();
        if (f >= 4 && f <= 6) out.flames = true;
        out.step = Math.max(out.step, Math.abs(g - last));
        if (g > 0.05 && out.first == null) out.first = t;
        if (g > 0.9 && out.rise == null) out.rise = t;
        last = g;
        out.bell.add(__bell());
        if (f === 7 && out.flames) break;
        await __sleep(100);
      }
      return { ...out, bell: [...out.bell], end: __fire() };
    });
    assert.ok(r.flames, "a flame frame shows");
    assert.equal(r.end, 7, "then the embers");
    assert.ok(r.step <= 0.2, `glow step ${r.step}`);
    assert.ok(r.rise - r.first >= 2000, `glow rise ${r.first} → ${r.rise}`);
    assert.ok(r.bell.every((f) => f === 0 || f === null), `bell ${r.bell}`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, night({ temperature: -2 })), timeout: 120000 });

  h.test("the 25th, small hours: the child asleep in the blanket, the old man seated, the fire lit", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 1]);
    await until(p, () => __fire() === 7 && __glow() > 0.5, null, 15000);
    await until(p, () => __seen("crianca").some((a) => __actorFrame(a) === 10) && __seen("velho").some((a) => __actorFrame(a) === 8), null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, night({ rising: true, temperature: -6 })), timeout: 90000 });

  h.test("the 25th, storm: no flames ever; a charred piece is stood on another card", async (p) => {
    await install(p);
    await until(p, () => __fire() === 7, null, 15000);
    const r = await p.evaluate(async () => {
      let flames = false;
      for (let t = 0; t < 90000; t += 150) {
        const f = __fire();
        if (f >= 4 && f <= 6) flames = true;
        const st = sfTest.SHOW.run.md, spots = st && st.brands && st.brands.data.spots;
        if (__box("ticoes") && spots && spots.length) return { flames, other: spots.every((q) => q.el !== st.fireEl) };
        await __sleep(150);
      }
      return { flames, other: null };
    });
    assert.equal(r.flames, false);
    assert.equal(r.other, true, "a ticoes spot, not on the fire's card");
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "lightning-rainy", phase: "afternoon", temperature: 8 }), timeout: 120000 });

  h.test("the 24th, storm: no charred piece", async (p) => {
    await install(p);
    await until(p, () => __seen("moco").length >= 1, null, 30000);
    const hit = await p.evaluate(async () => { for (let t = 0; t < 30000; t += 200) { if (__box("ticoes")) return true; await __sleep(200); } return false; });
    assert.equal(hit, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon", temperature: 6 }), timeout: 90000 });

  h.test("the 25th in heat: a smaller fire", async (p) => {
    await install(p);
    await until(p, () => !!__box("madeiro"), null, 15000);
    assert.match(await p.evaluate(() => __box("madeiro").querySelector(".ember-w").style.transform), /scale\(0\.(7|525)\)/);
  }, { mode: "window", cfg: cfg(`${ID}:day:1`, { condition: "sunny", phase: "afternoon", temperature: 32 }), timeout: 60000 });

  h.test("the 26th, morning: the pan of embers carried home, a charred piece kept, the fire burning down", async (p) => {
    await install(p);
    assert.deepEqual((await ctxOf(p)).slice(0, 2), [ID, "after"]);
    await until(p, () => __fire() === 9, null, 15000);
    await until(p, () => __seen("mulher").some((a) => { const v = a.querySelector('[data-look="vasilha"] img'); return v && __frame(v) === 1; }), null, 60000);
    await until(p, () => !!__box("ticoes"), null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:after`, { condition: "sunny", phase: "morning", rising: true }), timeout: 150000 });

  h.test("the 26th, evening: ash, no glow, no jug", async (p) => {
    await install(p);
    await until(p, () => __fire() === 10, null, 15000);
    assert.ok(await p.evaluate(() => __glow() < 0.1 && !__has(__box("madeiro"), "jarro") && !__has(__box("adro"), "jarro")));
  }, { mode: "window", cfg: cfg(`${ID}:after`, night()), timeout: 60000 });

  h.test("no cards: they stroll along the bottom; no pile, no church", async (p) => {
    await install(p);
    await until(p, () => __seen("moco").length + __seen("crianca").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => !!__box("madeiro") || !!__box("adro")), false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-12-22", ["lead"]], ["2027-12-24", ["day", 0]], ["2027-12-25", ["day", 1]], ["2027-12-26", ["after"]]]) h.test(`on its real dates, switched on: ${date}`, async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "madeiro-pt"); }, null, 15000);
    const [, part, i] = await ctxOf(p);
    assert.deepEqual(want.length === 1 ? [part] : [part, i], want);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("27 December 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "madeiro-pt") || document.querySelector('#skyfolk-show [data-sf-actor="moco"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-27", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

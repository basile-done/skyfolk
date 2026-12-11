// Three Kings Day on the mock dashboard: on the eve the grass cut into the
// shoebox (dug out of the snow first where it snows), from dusk the box by
// the bed and the three saddled horses eating it empty; on the day the
// presents in the empty box's place, then the ring cake cut and the tiny
// figure found; no cards, a phone, and the real dates with the show
// switched on. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "three-kings-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 20, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("three-kings-day-us").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  // the frame a decoration's picture shows (the newest box: a cross-fade puts the new one on top); null: not drawn
  window.__decoF = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? __frameOf([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url(sprite))) : null; };
  window.__flying = (sprite) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(sprite));
  // two horses standing on one line, one over the other (by more than a few px)
  window.__overlap = () => { const r = __seen("horse").map(__rect); return r.some((a, i) => r.some((b, j) => j > i && Math.abs(a.bottom - b.bottom) < 3 && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 8)); };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__watch = async (ms, id, sprite, props = []) => {
    const o = { frames: [], props: [] };
    for (let t = 0; t < ms; t += 100) {
      const f = __decoF(id, sprite);
      if (o.frames[o.frames.length - 1] !== f) o.frames.push(f);
      for (const k of props) if (!o.props.includes(k) && __flying(k)) o.props.push(k);
      await __sleep(100);
    }
    return o;
  };
});
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Three Kings Day", () => {
  h.test("the eve, afternoon: the child brings the empty box, the tufts fly into it until it is full, and it is carried off", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => !!T.decor("grass")[0] && __seen("kid").length === 1, null, 15000);
    const r = await p.evaluate(() => __watch(26000, "grass", "box", ["tuft"]));
    const shown = r.frames.filter((f) => f != null);
    assert.deepEqual(shown.slice(0, 4), [0, 1, 2, 3], "empty, then filling");
    assert.ok(r.frames.indexOf(null, r.frames.indexOf(3)) > 0, "then picked up");
    assert.deepEqual(r.props, ["tuft"]);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("the eve in snow: the patch is white, dug open, then cut", async (p) => {
    await install(p);
    await until(p, () => __decoF("grass", "grass") === 3, null, 15000);
    await until(p, () => __decoF("grass", "grass") === 4, null, 25000);
    await until(p, () => [5, 6].includes(__decoF("grass", "grass")), null, 20000);
  }, { mode: "window", cfg: cfg("lead", { condition: "snowy", phase: "afternoon", temperature: -3 }), timeout: 90000 });

  for (const [name, condition] of [["clear", "clear-night"], ["storm (hurried)", "lightning-rainy"]]) {
    h.test(`the eve at night, ${name}: the full box and the cup by the bed, the child asleep, three horses eat the box empty, never one over another`, async (p) => {
      await install(p);
      await until(p, () => __decoF("room", "box") === 3, null, 20000);
      await until(p, () => __decoF("room", "bed") === 1 && __decoF("room", "cup") === 0, null, 20000);
      const seen = await p.evaluate(async () => {
        const urls = new Set();
        let over = 0;
        for (let t = 0; t < 40000 && __decoF("room", "box") !== 4; t += 100) {
          for (const a of __seen("horse")) urls.add(a.querySelector("img.st").getAttribute("src"));
          if (__overlap()) over++;
          await __sleep(100);
        }
        return { n: urls.size, box: __decoF("room", "box"), mine: [...urls].every((u) => [0, 1, 2].some((i) => u === __url("horse" + i))), over };
      });
      assert.deepEqual(seen, { n: 3, box: 4, mine: true, over: 0 });
    }, { mode: "window", cfg: cfg("lead", { condition, phase: "night", rising: false }), timeout: 120000 });
  }

  h.test("fog on the eve at night: the horses come out of the fog one after another, without a glow, and eat the box empty", async (p) => {
    await install(p);
    await until(p, () => __decoF("room", "box") === 3, null, 25000);
    const seen = await p.evaluate(async () => {
      const urls = new Set();
      let glow = false;
      for (let t = 0; t < 45000 && __decoF("room", "box") !== 4; t += 100) {
        for (const a of __seen("horse")) { urls.add(a.querySelector("img.st").getAttribute("src")); if (a.querySelector(".glow")) glow = true; }
        await __sleep(100);
      }
      return { n: urls.size, box: __decoF("room", "box"), glow };
    });
    assert.deepEqual(seen, { n: 3, box: 4, glow: false });
  }, { mode: "window", cfg: cfg("lead", { condition: "fog", phase: "night", rising: false, temperature: 10 }), timeout: 120000 });

  h.test("the day, morning: the presents stand in the empty box's place, the child gets up and takes one", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __decoF("room", "gifts") === 0 && __decoF("room", "box") === 4, null, 15000);
    await until(p, () => __seen("kid").length === 1, null, 20000);
    await until(p, () => __decoF("room", "gifts") === 1, null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the day, afternoon: the ring cake cut, slices handed out, the tiny figure held up", async (p) => {
    await install(p);
    await until(p, () => __decoF("table", "table") === 0 && __seen("mom").length === 1, null, 20000);
    const r = await p.evaluate(() => __watch(26000, "table", "table", ["slice", "figure"]));
    assert.deepEqual(r.frames.filter((f) => f != null).slice(0, 4), [0, 1, 2, 3]);
    assert.deepEqual(r.props, ["slice", "figure"]);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("rain on the eve: the child cuts under an umbrella; the grass is the wet one", async (p) => {
    await install(p);
    await until(p, () => __seen("kid").some((a) => a.querySelector('[data-look="umbrella"]')), null, 20000);
    assert.notEqual(await p.evaluate(() => __decoF("grass", "grassWet")), null);
  }, { mode: "window", cfg: cfg("lead", { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("a phone: the horses still come to the box, one at a time where the card is short", async (p) => {
    await install(p);
    await until(p, () => __seen("horse").length >= 1 && !!T.decor("room")[0], null, 45000);
    const over = await p.evaluate(async () => { let n = 0; for (let t = 0; t < 20000; t += 100) { if (__overlap()) n++; await __sleep(100); } return n; });
    assert.equal(over, 0);
  }, { mode: "window", viewport: PHONE, cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("no cards: the three horses walk the bottom edge; no decorations", async (p) => {
    await install(p);
    await until(p, () => __seen("horse").length >= 2, null, 20000);
    assert.equal(await p.evaluate(() => !!T.decor("room")[0]), false);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates, switched on: 5 January 2027 is the eve", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0]);
    await until(p, () => __seen("kid").length === 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-01-05", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("7 January 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "three-kings-day-us") || document.querySelector('#skyfolk-show [data-sf-actor="kid"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-01-07", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

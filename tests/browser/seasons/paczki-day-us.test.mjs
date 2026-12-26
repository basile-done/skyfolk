// Pączki Day on the mock dashboard: before light the window lights and a
// third one joins; at dawn the queue grows, stamping and breathing in the
// cold; in the morning one comes out of the open door with a white box and
// goes home past the whole line, which stays as long; what they wear in rain,
// snow and heat; waiting moves in mild weather too; in the afternoon the box
// is opened and one bitten into, and after the third no new one comes; the
// table made in the middle of a window; at dusk the box is empty; at night
// the child on its stool; on a phone, on one row of cards too low to walk on,
// after a scroll (also in the middle of a scene) and without cards; the real date. Dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "paczki-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-06-01", temperature: 4, condition: "sunny", ...wx } });
const install = (p) => p.evaluate(() => {
  const box = () => T.decor("paczki").pop();
  window.__n = (sel) => (box() ? box().querySelectorAll(sel).length : 0);
  // the frame a frame window shows (sel: in the decoration, or an element)
  window.__frame = (sel) => { const e = typeof sel === "string" ? box() && box().querySelector(sel) : sel, i = e && e.querySelector("img"); return i ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / parseFloat(e.style.width)) : null; };
  window.__wear = (what) => [...(box() ? box().querySelectorAll("[data-pz]") : [])].filter((e) => e.querySelector(`[data-wear="${what}"] img`)).length;
  window.__bodies = () => [...(box() ? box().querySelectorAll("[data-body] img") : [])].map((i) => i.src);
  window.__op = () => { let o = box() ? 1 : 0; for (let n = box(); n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
  window.__visible = () => __op() > 0.9;
  window.__mid = (e) => { const r = e.getBoundingClientRect(); return (r.left + r.right) / 2; };
  window.__line = () => __n("[data-pz]");
  window.__tableBox = () => { const b = box() && box().querySelector("[data-box]"); return b ? +b.dataset.box : null; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
  window.__st = () => (sfTest.SHOW.run && sfTest.SHOW.run.owner.paczkiDate || { st: {} }).st;
});

describe("Pączki Day", () => {
  h.test("the small hours: two at the dark door, the window lights, a third joins", async (p) => {
    await install(p);
    await until(p, () => __line() === 2 && __frame("[data-bakery]") === 0, null, 20000);
    await until(p, () => __st().lit && __frame("[data-bakery]") === 1, null, 15000);
    await until(p, () => __line() === 3 && __st().early, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  // every frame: how strong the window and its glow are, what lies under the
  // window while it comes up, and how solid the two who wait are
  const watchLight = (p) => p.evaluate(() => {
    window.__light = [];
    const look = () => {
      const b = T.decor("paczki").pop(), q = (s) => b && b.querySelector(s), op = (e) => (e ? +getComputedStyle(e).opacity : null);
      const win = q("[data-bakery]"), dark = q("[data-dark]");
      if (b) __light.push({ win: op(win), glow: op(q("[data-glow]")), dark: dark && dark.nextElementSibling === win && dark.style.left === win.style.left && dark.style.top === win.style.top ? __frame(dark) : null, people: Math.min(1, ...[...b.querySelectorAll("[data-pz]")].map(op)), bakeries: b.querySelectorAll("[data-bakery], [data-dark]").length });
      requestAnimationFrame(look);
    };
    look();
  });
  const soft = (v) => v !== null && v > 0.1 && v < 0.9;
  const cameUpSoftly = async (p, darkFrame) => {
    await until(p, () => __n("[data-bakery]") === 1 && __n("[data-dark]") === 0 && __n("[data-glow]") === 1 && +getComputedStyle(T.decor("paczki").pop().querySelector("[data-glow]")).opacity > 0.99, null, 20000);
    const all = await p.evaluate(() => __light), mid = all.filter((f) => soft(f.win));
    assert.ok(mid.length > 3, `the window half lit in ${mid.length} frames of ${all.length}`);
    assert.ok(all.filter((f) => soft(f.glow)).length > 3, "the glow comes up too");
    assert.ok(mid.every((f) => f.dark === darkFrame), "the dark window right under it");
    assert.ok(mid.every((f) => f.people === 1), "the two stay solid");
    assert.equal(all.at(-1).bakeries, 1, "one bakery afterwards");
  };
  const phone = (wx) => ({ mode: "window", query: { demo: "home" }, viewport: PHONE, cfg: cfg(wx), timeout: 90000 });
  for (const [what, condition, darkFrame] of [["", "clear-night", 0], [" in snow", "snowy", 3]]) {
    h.test(`the window lights softly${what}`, async (p) => {
      await install(p);
      await until(p, (f) => __line() === 2 && __visible() && __frame("[data-bakery]") === f, darkFrame, 20000);
      await watchLight(p);
      await cameUpSoftly(p, darkFrame);
    }, phone({ condition, phase: "night", rising: true }));
  }
  h.test("dawn comes as the window is about to light: it lights as softly", async (p) => {
    await install(p);
    await until(p, () => __line() === 2 && __visible() && __frame("[data-bakery]") === 0, null, 20000);
    await watchLight(p);
    await p.evaluate(() => wb.setPreview({ ...wb._config.preview, phase: "dawn" }));
    await cameUpSoftly(p, 0);
  }, phone({ condition: "clear-night", phase: "night", rising: true }));
  h.test("a clear dawn comes: the window's glow goes out as softly", async (p) => {
    await install(p);
    await until(p, () => __visible() && T.decor("paczki").pop().querySelector("[data-glow]"), null, 30000);
    const seen = await p.evaluate(() => new Promise((done) => {
      const seen = [], t0 = performance.now();
      const look = () => {
        const g = T.decor("paczki").pop()?.querySelector("[data-glow]");
        if (g) seen.push(+getComputedStyle(g).opacity);
        if (!g || performance.now() - t0 > 60000) return done(g ? null : seen);
        requestAnimationFrame(look);
      };
      setTimeout(() => { wb.setPreview({ ...wb._config.preview, phase: "dawn", condition: "sunny" }); look(); }, 1500);
    }));
    assert.ok(seen, "the glow is out by day");
    assert.ok(seen[0] > 0.9 && seen.filter((v) => v > 0.1 && v < 0.9).length > 3, "not in one step");
  }, phone({ condition: "clear-night", phase: "night", rising: true }));
  h.test("dusk comes over the table: the lamp's light comes up softly", async (p) => {
    await install(p);
    await until(p, () => __tableBox() !== null && __visible(), null, 20000);
    await p.evaluate(() => {
      window.__lamp = [];
      const look = () => { const g = T.decor("paczki").pop()?.querySelector("[data-glow]"); if (g) __lamp.push(+getComputedStyle(g).opacity); requestAnimationFrame(look); };
      look();
      wb.setPreview({ ...wb._config.preview, phase: "dusk" });
    });
    await until(p, () => __lamp.at(-1) > 0.79, null, 60000);
    assert.ok((await p.evaluate(() => __lamp.filter((v) => v > 0.1 && v < 0.7).length)) > 3, "not switched on in one cut");
  }, phone({ condition: "cloudy", phase: "afternoon", rising: false }));

  h.test("dawn: the queue grows by one", async (p) => {
    await install(p);
    await until(p, () => __line() >= 2 && !__st().gathered, null, 20000);
    const n = await p.evaluate(() => __line());
    await until(p, () => __st().gathered, null, 20000);
    assert.equal(await p.evaluate(() => __line()), n + 1, "joined the moment it is marked");
    await until(p, () => [...T.decor("paczki").pop().querySelectorAll("[data-body]")].some((e) => __frame(e) === 7), null, 15000); // a foot stamped
    await until(p, () => T.decor("paczki").pop().parentElement.querySelector(".pt"), null, 15000); // breath
  }, { mode: "window", cfg: cfg({ phase: "dawn", rising: true }), timeout: 90000 });

  h.test("the morning: one comes out with a white box, and the line is as long as before", async (p) => {
    await install(p);
    await until(p, () => __line() >= 3, null, 20000);
    const n = await p.evaluate(() => __line());
    await until(p, () => __frame("[data-bakery]") === 2, null, 10000);
    await until(p, () => __seen("customer").some((a) => a.querySelector('[data-look="prop"]')), null, 30000);
    assert.equal(await p.evaluate(() => __line()), n);
    await until(p, () => __seen("customer").some((a) => __mid(a) < T.decor("paczki").pop().querySelector(`[data-pz="${__line() - 1}"]`).getBoundingClientRect().left), null, 15000); // home past the last in line
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 90000 });

  h.test("rain: an umbrella for each in the line, and for the one going home; then snow: snow on every hat", async (p) => {
    await install(p);
    await until(p, () => __line() === 6 && __wear("umbrella") === 6, null, 20000);
    await until(p, () => __seen("customer").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    await p.evaluate(() => wb.setPreview({ ...wb._config.preview, condition: "snowy", temperature: -4 }));
    await until(p, () => __line() === 6 && __wear("snow") === 6 && __wear("umbrella") === 0 && __frame("[data-bakery]") === 5, null, 60000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", rising: true }), timeout: 120000 });

  h.test("the heat: scarves off, sunglasses on everybody", async (p) => {
    await install(p);
    await until(p, () => __line() === 6, null, 20000);
    const cold = await p.evaluate(() => __bodies());
    assert.equal(await p.evaluate(() => __wear("shades")), 0);
    await p.evaluate(() => wb.setPreview({ ...wb._config.preview, temperature: 33 }));
    await until(p, () => __wear("shades") === 6, null, 60000);
    assert.deepEqual(await p.evaluate((had) => __bodies().filter((s) => had.includes(s)).length, cold), 0, "nobody is drawn as in the cold, with a scarf");
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 120000 });

  h.test("mild small hours: no stamping, but those who wait move", async (p) => {
    await install(p);
    await until(p, () => __st().early, null, 40000);
    await until(p, () => [...T.decor("paczki").pop().querySelectorAll("[data-idle]")].some((e) => e.getAnimations().length), null, 10000);
    assert.equal(await p.evaluate(() => [...T.decor("paczki").pop().querySelectorAll("[data-body]")].every((e) => __frame(e) === 6)), true);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", temperature: 18, phase: "night", rising: true }), timeout: 90000 });

  h.test("the afternoon: the box opened, one taken and bitten into", async (p) => {
    await install(p);
    await until(p, () => __tableBox() === 0, null, 20000);
    await until(p, () => __tableBox() === 1 && __st().opened, null, 20000);
    await until(p, () => __tableBox() === 2 && __st().taken === 1, null, 20000);
    const held = (f) => __seen("child").some((a) => a.querySelector('[data-look="prop"]') && __frame(a.querySelector('[data-look="prop"]')) === f);
    await until(p, held, 0, 10000);
    await until(p, held, 1, 10000); // the bite
    assert.equal(await p.evaluate(() => __line()), 0, "no queue indoors");
  }, { mode: "window", cfg: cfg({ phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("later in the afternoon: three taken, so no new one; the bitten one out of the box and back", async (p) => {
    await install(p);
    await until(p, () => __tableBox() === 1, null, 30000);
    await p.evaluate(() => { const o = sfTest.SHOW.run.owner; o.paczkiDate.st = { opened: true, taken: 3 }; });
    await until(p, () => __seen("child").some((a) => a.querySelector('[data-look="prop"]')), null, 20000);
    assert.deepEqual(await p.evaluate(() => [__frame(__seen("child")[0].querySelector('[data-look="prop"]')), __tableBox()]), [1, 4], "the bitten one, the whole one left in the box");
    await until(p, () => __tableBox() === 6 && !document.querySelector('#skyfolk-show [data-look="prop"]'), null, 20000);
  }, { mode: "window", cfg: cfg({ phase: "afternoon", rising: false }), timeout: 90000 });

  h.test("noon passes in the middle of a window: the queue leaves first, and the two stand at the table's ends", async (p) => {
    await install(p);
    await until(p, () => __line() >= 3, null, 20000);
    await p.evaluate(() => {
      window.__both = 0;
      const look = () => { const all = T.decor("paczki"); if (all.some((d) => d.querySelector("[data-pz]")) && all.some((d) => d.querySelector("[data-table]"))) __both++; requestAnimationFrame(look); };
      look();
      wb.setPreview({ ...wb._config.preview, phase: "afternoon", rising: false });
    });
    await until(p, () => __seen("child").some((a) => a.querySelector('[data-look="prop"]')), null, 60000);
    const at = await p.evaluate(() => { const r = T.decor("paczki").pop().getBoundingClientRect(); return [__mid(__seen("parent")[0]) - r.left, r.right - __mid(__seen("child")[0]), __both]; });
    assert.ok(Math.abs(at[0] - 16) <= 2 && Math.abs(at[1] - 16) <= 2, `at the ends: ${at}`);
    assert.equal(at[2], 0, "never both sets at once");
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 120000 });

  h.test("dusk: the empty box and the sugar; nobody under an umbrella indoors", async (p) => {
    await install(p);
    await until(p, () => __tableBox() === 5 && __seen("parent").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk", rising: false }), timeout: 90000 });

  h.test("the night: the child up on the stool at the empty box", async (p) => {
    await install(p);
    await until(p, () => __tableBox() === 5 && __n("[data-stool]") === 1 && __seen("child").length === 1, null, 30000);
    await until(p, () => __seen("child").some((a) => {
      const c = a.getBoundingClientRect(), s = T.decor("paczki").pop().querySelector("[data-stool]").getBoundingClientRect();
      return Math.abs(c.bottom - s.top) <= 6 && Math.abs(__mid(a) - (s.left + s.right) / 2) <= 2;
    }), null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("on a phone: the line and the bakery on one card", async (p) => {
    await install(p);
    await until(p, () => __line() >= 3 && __n("[data-bakery]") === 1, null, 20000);
    const b = await p.evaluate(() => { const r = T.decor("paczki").pop().getBoundingClientRect(); return [r.left, r.right, innerWidth]; });
    assert.ok(b[0] >= 0 && b[1] <= b[2], `${b}`);
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: cfg({ phase: "morning", rising: true }), timeout: 90000 });

  const ROW = { sections: "4", tiles: "2", stack: "0" }; // one row of cards, too low under the strip to walk on
  h.test("one row of cards: the queue and the bakery on a card that stands in", async (p) => {
    await install(p);
    await until(p, () => __visible() && __line() >= 2 && __frame("[data-bakery]") === 2, null, 20000);
  }, { mode: "window", query: ROW, cfg: cfg({ phase: "morning", rising: true }), timeout: 60000 });
  h.test("one row of cards: the open box, and one bitten into", async (p) => {
    await install(p);
    await until(p, () => __visible() && __tableBox() === 2 && __seen("child").some((a) => a.querySelector('[data-look="prop"]')), null, 30000);
  }, { mode: "window", query: ROW, cfg: cfg({ phase: "afternoon", rising: false }), timeout: 60000 });

  h.test("one row of cards: the empty box at dusk, then the child at it at night", async (p) => {
    await install(p);
    await until(p, () => __visible() && __tableBox() === 5 && __seen("parent").length === 1, null, 30000);
    await p.evaluate(() => wb.setPreview({ ...wb._config.preview, phase: "night" }));
    await until(p, () => __visible() && __tableBox() === 5 && __n("[data-stool]") === 1 && __seen("child").length === 1, null, 40000);
  }, { mode: "window", query: ROW, cfg: cfg({ condition: "cloudy", phase: "dusk", rising: false }), timeout: 90000 });

  // a small scroll just after something has happened: nobody plays on while
  // the set is hidden, and what has happened is still so afterwards
  const scrolled = async (p) => {
    await p.evaluate(() => {
      window.__hidden = window.__stray = window.__undone = 0;
      const look = () => { if (__op() < 0.05) { __hidden++; if (["parent", "child", "customer"].flatMap(__seen).length) __stray++; } if (__tableBox() === 1 || __frame("[data-bakery]") === 0) __undone++; requestAnimationFrame(look); };
      look();
      window.scrollTo(0, 40);
    });
    await until(p, () => __hidden > 0 && __visible(), null, 20000);
    assert.equal(await p.evaluate(() => __stray), 0, "no figure without its set");
  };
  h.test("a scroll just after a doughnut is taken: it stays taken, and the next one follows", async (p) => {
    await install(p);
    await until(p, () => __tableBox() === 2 && __st().taken === 1, null, 40000);
    await scrolled(p);
    await until(p, () => __tableBox() === 3 && __st().taken === 2, null, 40000);
    assert.equal(await p.evaluate(() => __undone), 0, "never four in the box again");
  }, { mode: "window", cfg: cfg({ phase: "afternoon", rising: false }), timeout: 120000 });
  h.test("a scroll just after the window lights: it stays lit; in fog it glows", async (p) => {
    await install(p);
    await until(p, () => __line() === 2 && __frame("[data-bakery]") === 0, null, 20000);
    assert.equal(await p.evaluate(() => __n("[data-glow]")), 0, "dark: no glow");
    await until(p, () => __st().lit, null, 15000);
    await scrolled(p);
    assert.deepEqual(await p.evaluate(() => [__frame("[data-bakery]"), __n("[data-glow]"), __line() >= 2]), [1, 1, true]);
    await until(p, () => __st().early, null, 30000);
    assert.equal(await p.evaluate(() => __undone), 0, "never dark again");
  }, { mode: "window", cfg: cfg({ condition: "fog", phase: "night", rising: true }), timeout: 90000 });

  h.test("scrolled away from its card: the queue stands on another one", async (p) => {
    await install(p);
    await until(p, () => __line() >= 2 && __visible(), null, 20000);
    await p.evaluate(() => window.scrollTo(0, 700));
    await until(p, () => !__visible(), null, 5000);
    await until(p, () => __visible() && __line() >= 2, null, 20000);
    const r = await p.evaluate(() => { const b = T.decor("paczki").pop().getBoundingClientRect(); return [b.top, b.bottom, innerHeight]; });
    assert.ok(r[0] > 0 && r[1] < r[2], `in view: ${r}`);
  }, { mode: "window", cfg: cfg({ phase: "morning", rising: true }), timeout: 90000 });

  h.test("no cards: one walks by with a white box", async (p) => {
    await install(p);
    await until(p, () => __seen("customer").some((a) => "sfFixed" in a.dataset && a.querySelector('[data-look="prop"]') && a.getBoundingClientRect().left > 100 && a.getBoundingClientRect().right < innerWidth - 100), null, 20000);
  }, { mode: "window", query: { tiles: "0", stack: "0" }, cfg: cfg({ phase: "morning", rising: true }), timeout: 60000 });

  h.test("on its real date, 9 February 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-02-09", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

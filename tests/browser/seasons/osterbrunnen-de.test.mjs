// Osterbrunnen's story on the mock dashboard: the dressed well standing all
// window, Good Friday quiet with the keeper alone, Holy Saturday's tidy, the
// Easter family, the afterglow visits by the day's number (a couple, a lone
// visitor who walks round, two neighbours facing each other), the lantern
// round at night, and the weather (rain: wet well and umbrellas; snow: white
// crown and caps). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "osterbrunnen-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (part, condition, phase, temperature = 12) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, temperature } });
const ctxNow = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.family, c.phase]; });
const FRAME = `(el) => { const img = el.querySelector("img"), m = /translateX\\((-?[\\d.]+)px\\)/.exec(img.style.transform || ""); return m ? Math.round(-parseFloat(m[1]) / parseFloat(el.style.width)) : 0; }`;
const wellFrame = (p, cls) => p.evaluate(([f, cls]) => { const b = T.decor("easter-well")[0]; const el = b && b.querySelector("." + cls); return el ? (0, eval)(f)(el) : -1; }, [FRAME, cls]);
const rectOf = (p, sel) => p.evaluate((s) => { const e = document.querySelector(s); if (!e) return null; const r = __rect(e); return { left: r.left, right: r.right, width: r.width, opacity: parseFloat(getComputedStyle(e).opacity) }; }, sel);

describe("osterbrunnen-de", () => {
  h.test("Easter Sunday: the keeper and a visitor stand by the dressed well, apart and none on it", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "clear", "afternoon"]);
    await p.waitForFunction(() => { const b = T.decor("easter-well")[0]; return b && __rect(b).width >= 100 && __rect(b).height >= 80; }, null, { timeout: 20000, polling: 100 });
    const box = await p.evaluate(() => { const b = T.decor("easter-well")[0]; const r = __rect(b); return { w: r.width, h: r.height }; });
    assert.ok(box.w >= 100 && box.h >= 80, `the well takes the card's height (${box.w}x${box.h})`);
    for (const name of ["keeper", "visitor"]) await until(p, (s) => document.querySelector(s), actor(name), 40000);
    await p.waitForFunction(() => {
      const names = ["keeper", "visitor"];
      const well = __rect(T.decor("easter-well")[0]);
      const rs = names.map((n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return e ? __rect(e) : null; });
      if (rs.some((r) => !r || parseFloat(getComputedStyle(document.querySelector(`#skyfolk-show [data-sf-actor="${names[rs.indexOf(r)]}"]`)).opacity) <= 0.5)) return false;
      const cx = rs.map((r) => (r.left + r.right) / 2);
      if (cx.some((x) => x > well.left - 30 && x < well.right + 30)) return false;
      for (let i = 0; i < cx.length; i++) for (let j = i + 1; j < cx.length; j++) if (Math.abs(cx[i] - cx[j]) < 30) return false;
      return true;
    }, null, { timeout: 40000, polling: 100 });
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon", 17), timeout: 120000 });

  h.test("Good Friday: quiet, the keeper alone by the basin and looking, no visitors", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["lead", "clear", "afternoon"]);
    await until(p, (s) => document.querySelector(s), actor("keeper"), 30000);
    let seen = 0;
    for (let i = 0; i < 24; i++) {
      seen += await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="visitor"], #skyfolk-show [data-sf-actor="visitor2"], #skyfolk-show [data-sf-actor="child"]').length);
      await p.waitForTimeout(250);
    }
    assert.equal(seen, 0, "no visitors on the quiet day");
  }, { mode: "window", cfg: cfg("lead:0", "sunny", "afternoon", 10), timeout: 90000 });

  h.test("Holy Saturday: the keeper tidies a string while one visitor watches still", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    await until(p, (s) => document.querySelector(s), actor("keeper"), 30000);
    await until(p, (s) => document.querySelector(s), actor("visitor"), 40000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("child")), false, "no child at the tidy");
  }, { mode: "window", cfg: cfg("lead:1", "sunny", "morning", 12), timeout: 90000 });

  h.test("the day after Easter a couple comes, and in the rain the well is wet and they carry umbrellas", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    assert.deepEqual(await ctxNow(p), ["after", "rain", "afternoon"]);
    const f = await wellFrame(p, "well-crown");
    assert.ok(f >= 2 && f <= 3, `the wet crown (frame ${f})`);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("visitor"), 45000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="umbrella"]'), actor("keeper"), 45000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("child")), false, "no child in the rain visit");
  }, { mode: "window", cfg: cfg("after:0", "rainy", "afternoon", 9), timeout: 120000 });

  h.test("four days after Easter two neighbours meet at the well and face each other across it", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    await until(p, (s) => document.querySelector(s), actor("visitor"), 40000);
    await until(p, (s) => document.querySelector(s), actor("visitor2"), 45000);
    await p.waitForFunction(() => {
      const well = __rect(T.decor("easter-well")[0]), wc = (well.left + well.right) / 2;
      const c = (n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); if (!e || parseFloat(getComputedStyle(e).opacity) <= 0.5) return null; const r = __rect(e); return (r.left + r.right) / 2; };
      const a = c("visitor"), b = c("visitor2");
      return a != null && b != null && a < well.left - 10 && b > well.right + 10 && Math.abs(a - wc) > 40 && Math.abs(b - wc) > 40;
    }, null, { timeout: 40000, polling: 100 });
    const a = await rectOf(p, actor("visitor")), b = await rectOf(p, actor("visitor2"));
    const well = await p.evaluate(() => { const r = __rect(T.decor("easter-well")[0]); return (r.left + r.right) / 2; });
    assert.ok(a.left + a.width / 2 < well && b.left + b.width / 2 > well, "one neighbour each side of the well");
    const flip = await p.evaluate(() => ["visitor", "visitor2"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"] .fl`).style.transform));
    assert.ok(flip[0] !== flip[1], `they face each other (${flip})`);
  }, { mode: "window", cfg: cfg("after:3", "sunny", "afternoon", 14), timeout: 120000 });

  h.test("three days after Easter a lone visitor looks, leaves, and comes back in from the other side", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    await until(p, (s) => document.querySelector(s), actor("visitor"), 40000);
    await until(p, () => ["keeper", "visitor"].every((n) => { const e = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`); return e && parseFloat(getComputedStyle(e).opacity) > 0.5; }), null, 20000);
    const wellC = await p.evaluate(() => { const r = __rect(T.decor("easter-well")[0]); return (r.left + r.right) / 2; });
    const first = await rectOf(p, actor("visitor"));
    const firstSide = first.left + first.width / 2 < wellC ? -1 : 1;
    await p.waitForFunction((s) => !document.querySelector(s), actor("visitor"), { timeout: 60000, polling: 100 });
    await until(p, (s) => document.querySelector(s), actor("visitor"), 60000);
    await until(p, (s) => { const e = document.querySelector(s); return e && parseFloat(getComputedStyle(e).opacity) > 0.5; }, actor("visitor"), 30000);
    const second = await rectOf(p, actor("visitor"));
    const secondSide = second.left + second.width / 2 < wellC ? -1 : 1;
    assert.equal(secondSide, -firstSide, "the visitor looks from the other side the second time");
  }, { mode: "window", cfg: cfg("after:2", "sunny", "afternoon", 14), timeout: 180000 });

  h.test("in snow the well's crown and rim are white and caps lie on the cards", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1 && T.decor("snow-caps").length >= 2, null, 15000);
    assert.deepEqual(await ctxNow(p), ["day", "snow", "afternoon"]);
    const f = await wellFrame(p, "well-crown");
    assert.ok(f >= 4, `the snowy crown (frame ${f})`);
    await until(p, (s) => document.querySelector(s + ' img[data-look="snow"]'), actor("keeper"), 40000);
  }, { mode: "window", cfg: cfg("day", "snowy", "afternoon", -2), timeout: 90000 });

  h.test("at night the keeper comes by with his lantern and looks at the water", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    await until(p, (s) => document.querySelector(s + ' img[data-look="lantern"]'), actor("keeper"), 45000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("visitor")), false, "nobody visiting in the small hours");
  }, { mode: "window", cfg: cfg("after:1", "clear-night", "night", 4), timeout: 90000 });

  h.test("changing from snow to wet while the page is open redraws the well with no dip in its strength", async (p) => {
    await until(p, () => T.decor("easter-well").length >= 1, null, 15000);
    assert.ok((await wellFrame(p, "well-crown")) >= 4, "starts with the snowy crown (the mock's weather)");
    await p.evaluate(() => mock.setWeather("rainy"));
    await p.waitForFunction((f) => { const b = T.decor("easter-well")[0]; const el = b && b.querySelector(".well-crown"); const v = el && (0, eval)(f)(el); return v >= 2 && v <= 3 && parseFloat(getComputedStyle(b).opacity) > 0.9; }, FRAME, { timeout: 30000, polling: 100 });
  }, { mode: "window", cfg: { ...only(ID), seasonal_preview: `${ID}:after:0`, preview: { phase: "afternoon", temperature: 12 } }, timeout: 90000 });

  h.test("on its real dates (28 Mar 2027, Easter Sunday)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-28" } } });
});

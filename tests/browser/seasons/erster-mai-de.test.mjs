// Erster Mai on the mock dashboard: in the small hours of the eve two
// guards flank the lying pole and see off a creeping pair; in the morning
// the crews push it to half-way and it stays there; in the evening a
// chain of dancers crosses in front of the standing pole and back while
// the others clap; on the day the birch stands by its house on another
// card than the pole, set there in the small hours; the day after, an
// adult and a child walk by. Scrolling, dialogs, keep-clear and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "erster-mai-de";
const cfg = (part, condition, phase, rising, date) => ({
  ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3,
  preview: { date, condition, phase, rising, temperature: 9 },
});
const install = (p) => p.evaluate(() => {
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform), w = img.parentElement.offsetWidth;
    return Math.round(-m.m41 / w);
  };
  window.__box = (id) => T.decor(id)[0] || null;
  window.__poleF = () => { const b = __box("pole"); const img = b && b.querySelector("img"); return img ? __frame(img) : null; };
  window.__birchF = () => { const b = __box("birchHouse"); const img = b && b.querySelector("img"); return img ? __frame(img) : null; };
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__centres = (name) => __seen(name).map((a) => { const r = a.getBoundingClientRect(); return r.left + r.width / 2; });
});
const poll = (p, body, ms = 60000) => p.evaluate(async ([body, ms]) => {
  const t0 = Date.now();
  let last = null;
  while (Date.now() - t0 < ms) {
    last = await eval(body);
    if (last) return last;
    await T.sleep(200);
  }
  return last;
}, [body, ms]);

describe("erster-mai-de", () => {
  h.test("the eve's small hours: guards flank the lying pole and a creeping pair is seen off", async (p) => {
    await install(p);
    await until(p, () => __seen("guard").length >= 2 && __poleF() != null && __poleF() % 8 === 0, null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
    const saw = await poll(p, `__seen("sneak").length >= 1`, 30000);
    assert.ok(saw, "the neighbouring pair creeps in");
    const gone = await poll(p, `__seen("guard").length >= 2 && __seen("sneak").length === 0`, 40000);
    assert.ok(gone, "seen off, the guards still at the trunk");
  }, { mode: "window", cfg: cfg("lead", "clear-night", "night", true, "2027-04-30"), timeout: 150000 });

  h.test("the eve's morning: the crews push the pole to half-way and it stays", async (p) => {
    await install(p);
    const reached = await poll(p, `__poleF() != null && __poleF() % 8 === 4 && __seen("raiser").length >= 2`, 70000);
    assert.ok(reached, "half-way, crews below the crossed poles");
  }, { mode: "window", cfg: cfg("lead", "sunny", "morning", true, "2027-04-30"), timeout: 150000 });

  h.test("the eve's evening: a chain of dancers crosses in front of the pole and back, clappers at the side", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const t0 = Date.now();
      let left = false, crossed = false, most = 0;
      while (Date.now() - t0 < 60000) {
        const b = __box("pole"), cs = __centres("villager");
        most = Math.max(most, cs.length + __seen("child").length);
        if (b && cs.length) {
          const tx = b.getBoundingClientRect().left + 32;
          if (cs.some((x) => x < tx - 24)) left = true;
          if (left && cs.some((x) => x > tx + 24)) crossed = true;
        }
        if (crossed && most >= 4) return { crossed, most };
        await T.sleep(180);
      }
      return { crossed, most };
    });
    assert.ok(r.crossed, "dancers cross the front of the pole");
    assert.ok(r.most >= 4, `at least four dancers where there is room: ${r.most}`);
  }, { mode: "window", cfg: cfg("lead", "clear-night", "night", false, "2027-04-30"), timeout: 150000 });

  h.test("1 May morning: the dressed pole up, the birch standing by its house on another card", async (p) => {
    await install(p);
    await until(p, () => __box("pole") && __box("birchHouse") && __seen("villager").length >= 2, null, 60000);
    const r = await p.evaluate(() => {
      const ds = sfTest.DECOR.list.filter((d) => ["pole", "birchHouse"].includes(d.id));
      const cardOf = (id) => { const d = ds.find((x) => x.id === id); const b = d && [...d.boxes.values()][0]; return b && b.card.el; };
      return { sameCard: cardOf("pole") === cardOf("birchHouse"), pole: __poleF() % 8, birch: __birchF() };
    });
    assert.equal(r.sameCard, false, "the birch and its house stand on another card than the pole");
    assert.equal(r.pole, 7, "the pole stands upright");
    assert.ok(r.birch >= 3, `the birch stands by the door: frame ${r.birch}`);
  }, { mode: "window", cfg: cfg("day", "sunny", "morning", true, "2027-05-01"), timeout: 150000 });

  h.test("1 May in the small hours: the setter carries the birch in and it stands by the door", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const t0 = Date.now();
      let first = null, setter = false;
      while (Date.now() - t0 < 70000) {
        if (__seen("setter").length) setter = true;
        const f = __birchF();
        if (f != null && first == null) first = f;
        if (f >= 3) return { first, f, setter };
        await T.sleep(200);
      }
      return { first, f: __birchF(), setter };
    });
    assert.ok(r.setter, "the setter is there with the birch");
    assert.ok(r.first != null && r.first < 3, `the house waits bare at first: ${r.first}`);
    assert.ok(r.f >= 3, `then the birch stands: ${r.f}`);
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", true, "2027-05-01"), timeout: 150000 });

  h.test("2 May morning: an adult and a child walk by the standing pole", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").length >= 1 && __seen("child").length >= 1 && __poleF() % 8 === 7, null, 60000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "after");
  }, { mode: "window", cfg: cfg("after", "sunny", "morning", true, "2027-05-02"), timeout: 150000 });

  h.test("on a phone in the afternoon: the dance plays and every figure stays on the screen", async (p) => {
    await install(p);
    await until(p, () => __box("pole") && __seen("villager").length >= 2, null, 60000);
    let most = 0, off = false;
    for (let i = 0; i < 80; i++) {
      const s = await p.evaluate(() => {
        const els = __seen();
        return { n: els.length, off: els.some((a) => { const r = a.getBoundingClientRect(); const cx = r.left + r.width / 2; return cx < -80 || cx > innerWidth + 80; }) };
      });
      most = Math.max(most, s.n);
      off ||= s.off;
      await p.waitForTimeout(150);
    }
    assert.ok(most >= 2, `figures on the phone: ${most}`);
    assert.equal(off, false, "nobody off the screen");
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", "sunny", "afternoon", false, "2027-05-01"), timeout: 150000 });
});

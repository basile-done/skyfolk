// Sommertagszug on the mock dashboard: the parade and the cones' dance, the
// quiet hours beside the door, rain, one column and no cards. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sommertagszug-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const KIDS = `#skyfolk-show [data-sf-actor="kid"]`;
// the shown figures' boxes on screen: { name, l, r, t, b }
const figures = (p) => p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor]')].filter((a) => +getComputedStyle(a).opacity > 0.5 && a.dataset.sfActor !== "doorstep").map((a) => {
  const r = a.querySelector(".fr").getBoundingClientRect();
  return { name: a.dataset.sfActor, l: r.left, r: r.right, t: r.top, b: r.bottom, x: (r.left + r.right) / 2 };
}));
// Records, every frame, the straw cone: how close it came to the green one,
// whether it was seen walking away while the green one stayed, and its frames
// while it walked away on their card.
const watch = (p) => p.evaluate(() => {
  window.__w = { bouts: 0, lean: null, dist: Infinity, gone: false, leaving: [] };
  const frame = (a) => { const m = /translateX\((-?[\d.]+)px\)/.exec(a.querySelector("img.st").style.transform); return m ? Math.round(-m[1] / parseFloat(a.style.width)) : 0; };
  const mid = (a) => { const r = a.querySelector(".fr").getBoundingClientRect(); return { x: (r.left + r.right) / 2, y: r.bottom }; };
  const tick = () => {
    const w = document.querySelector('#skyfolk-show [data-sf-actor="winter"]'), s = document.querySelector('#skyfolk-show [data-sf-actor="summer"]');
    if (w && s && +getComputedStyle(w).opacity > 0.5) {
      const f = frame(s);
      if ((f === 3 || f === 5) && f !== __w.lean) { if (f === 5 && !__w.gone) __w.bouts++; __w.lean = f; }
      const a = mid(w), b = mid(s);
      if (Math.abs(a.y - b.y) < 3 && __w.lean != null) __w.dist = Math.min(__w.dist, Math.abs(a.x - b.x));
      if (Math.abs(a.y - b.y) < 3 && __w.lean != null && !__w.gone && Math.abs(a.x - b.x) > 72) __w.leaving.push(frame(w));
      if (__w.lean != null && Math.abs(a.x - b.x) > 90) __w.gone = true;
    }
    requestAnimationFrame(tick);
  };
  tick();
});
// until n figures (not the door or the cones) are shown, each standing in its place (frame 6 or later, no walk)
const standing = (p, n) => until(p, (n) => {
  const frame = (a) => { const m = /translateX\((-?[\d.]+)px\)/.exec(a.querySelector("img.st").style.transform); return m ? Math.round(-m[1] / parseFloat(a.style.width)) : 0; }, f = [...document.querySelectorAll('#skyfolk-show [data-sf-actor]')].filter((a) => +getComputedStyle(a).opacity > 0.9 && a.dataset.sfActor !== "doorstep" && a.dataset.sfActor !== "butz");
  return f.length >= n && f.every((a) => frame(a) >= 6);
}, n, 15000);
const danced = async (p) => { await until(p, () => __w.gone, null, 60000); return p.evaluate(() => __w); };

describe("Sommertagszug", () => {
  h.test("sunny afternoon: the trumpet and drum, two children (on this card's width) and both cones; the cones dance without meeting and the straw one walks off at a walk", async (p) => {
    await watch(p);
    await until(p, (s) => document.querySelectorAll(s).length >= 2, KIDS, 20000);
    for (const n of ["sommertag", "drum", "summer", "winter"]) await until(p, (s) => !!document.querySelector(s), actor(n), 20000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).dataset.sprite, actor("sommertag")), "trumpet", "the trumpet leads");
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, KIDS), 2, "two children");
    const w = await danced(p);
    assert.ok(w.dist >= 40, `never closer than ${w.dist} px`);
    assert.ok(w.bouts <= 3, `a short contest: ${w.bouts}`);
    assert.ok(w.leaving.length > 0 && w.leaving.every((f) => f === 1 || f === 2), `walk frames only: ${[...new Set(w.leaving)]}`);
    assert.equal(await p.evaluate((s) => !!document.querySelector(s), actor("summer")), true, "Summer stays");
    await until(p, (s) => !!document.querySelector(`${s} [data-look="stick"]`), actor("kid"), 5000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon", band: "mild" }), timeout: 100000 });

  h.test("snow: the contest is longer than in sun", async (p) => {
    await watch(p);
    const w = await danced(p);
    assert.ok(w.bouts >= 6, `the green cone leans forward ${w.bouts} times`);
    assert.equal(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="snow"]`), actor("winter")), true);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "afternoon", band: "freezing" }), timeout: 100000 });

  h.test("rain: the children carry umbrellas, the drummer none, the cones darken", async (p) => {
    await until(p, (s) => !!document.querySelector(`${s} [data-look="umbrella"]`), actor("kid"), 20000);
    await until(p, (s) => !!document.querySelector(s), actor("winter"), 20000);
    assert.equal(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="umbrella"]`), actor("drum")), false);
    assert.deepEqual(await p.evaluate(() => ["winter", "summer"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`).dataset.sprite)), ["winterWet", "summerWet"]);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  const RACK = { "small hours": [["topped", "bare", "bare"]], dawn: [["topped", "wound", "bare"]], morning: [["topped", "topped", "wound"]], dusk: [["bitten"], ["bitten", "bitten"]], evening: [["eaten", "halfP"]] };
  for (const [phase, rising, scene, kids] of [["night", true, "small hours", 1], ["dawn", null, "dawn", 1], ["morning", null, "morning", 2], ["dusk", null, "dusk", 1], ["night", false, "evening", 1]]) {
    h.test(`${scene}: the door with its sticks, the cones standing, and ${kids} figure(s) beside them, on no decoration`, async (p) => {
      await until(p, () => T.decor("door").length === 1 && T.decor("butzen").length === 1, null, 15000);
      await until(p, (s) => document.querySelector(s) && +getComputedStyle(document.querySelector(s)).opacity > 0.9, actor("sommertag"), 15000);
      if (kids > 1) await until(p, (s) => !!document.querySelector(s), actor("kid"), 15000);
      await standing(p, kids);
      const figs = await figures(p);
      const boxes = await p.evaluate(() => [...T.decor("door"), ...T.decor("butzen")].map((b) => { const r = b.getBoundingClientRect(); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }));
      for (const f of figs) for (const b of boxes) assert.ok(f.r <= b.l + 1 || f.l >= b.r - 1 || f.b <= b.t + 4 || f.t >= b.b - 4, `${f.name} stands on a decoration`);
      if (figs.length > 1) assert.ok(Math.abs(figs[0].x - figs[1].x) >= 40, "apart");
      const cones = await p.evaluate(() => [...T.decor("butzen")[0].querySelectorAll("[data-cone]")].map((c) => c.dataset.cone));
      assert.deepEqual(cones, scene === "dusk" || scene === "evening" ? ["summer"] : ["winter", "summer"]);
      const sticks = await p.evaluate(() => [...T.decor("door")[0].querySelectorAll("[data-stick]")].map((s) => s.dataset.stick));
      assert.ok(RACK[scene].some((r) => JSON.stringify(r) === JSON.stringify(sticks)), `the sticks by the door: ${sticks}`);
      assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="winter"]').length), 0);
    }, { mode: "window", cfg: cfg({ condition: "cloudy", phase, ...(rising == null ? {} : { rising }) }), timeout: 60000 });
  }

  h.test("dusk: the child stands the stick by the door, and it stays", async (p) => {
    await until(p, () => T.decor("door").length === 1 && T.decor("door")[0].querySelectorAll("[data-stick]").length === 2, null, 30000);
    await until(p, (s) => !document.querySelector(s), actor("sommertag"), 30000);
    await until(p, (s) => !!document.querySelector(s), actor("sommertag"), 15000);
    assert.equal(await p.evaluate(() => T.decor("door")[0].querySelectorAll("[data-stick]").length), 2);
    assert.equal(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="stick"]`), actor("sommertag")), false);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), timeout: 90000 });

  h.test("390 px, one column: a drum, two children and both cones, apart from each other", async (p) => {
    await watch(p);
    await until(p, (s) => !!document.querySelector(s), actor("winter"), 20000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor]:not([data-note])').length), 5);
    assert.equal(await p.evaluate((s) => document.querySelector(s).dataset.sprite, actor("sommertag")), "drum", "the drummer leads");
    await until(p, () => __w.lean != null, null, 40000);
    const f = (await figures(p)).sort((a, b) => a.x - b.x);
    for (let i = 1; i < f.length; i++) assert.ok(f[i].x - f[i - 1].x >= 28, `${f[i - 1].name} and ${f[i].name}`);
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: cfg({ condition: "cloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("no cards: the line walks along the bottom of the screen", async (p) => {
    await until(p, (s) => !!document.querySelector(s), actor("winter"), 20000);
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="sommertag"]')].some((a) => { const r = a.getBoundingClientRect(); return r.left > 0 && r.right < innerWidth && r.bottom > innerHeight - 6; }), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "afternoon" }), query: { tiles: "0" }, timeout: 60000 });

  // along the bottom edge: the door with its rack, the cones and the figure
  const edgeWatch = (p) => p.evaluate(() => {
    window.__e = { faded: false, racks: [] };
    const tick = () => {
      const d = document.querySelector('#skyfolk-show [data-sf-actor="doorstep"]');
      if (d) { const o = +getComputedStyle(d).opacity; if (o > 0.05 && o < 0.95) __e.faded = true; }
      requestAnimationFrame(tick);
    };
    tick();
  });
  const racks = (p) => p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="rack"]').length);
  h.test("dusk, no cards: the child stands its stick in the rack by the door along the bottom edge, and it stays; the door fades in and out", async (p) => {
    await edgeWatch(p);
    await until(p, (s) => !!document.querySelector(`${s} [data-look="stick"]`), actor("sommertag"), 20000);
    assert.equal(await racks(p), 1);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-look="rack"]').length === 2, null, 20000);
    await until(p, (s) => !document.querySelector(s), actor("sommertag"), 30000);
    await until(p, (s) => !!document.querySelector(s), actor("sommertag"), 15000);
    assert.equal(await racks(p), 2, "the stick stays in the next repeat");
    assert.equal(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="stick"]`), actor("sommertag")), false);
    assert.equal(await p.evaluate(() => __e.faded), true, "the door fades");
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), query: { tiles: "0" }, timeout: 90000 });

  h.test("320 px, no cards, morning: the children stand clear of the door's rack and the cones", async (p) => {
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="sommertag"]')].some((a) => +getComputedStyle(a).opacity > 0.9), null, 20000);
    await standing(p, 1);
    const boxes = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor]')].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.querySelector(".fr").getBoundingClientRect(), rack = [...a.querySelectorAll('[data-look="rack"]')].map((e) => e.getBoundingClientRect().right);
      return { name: a.dataset.sfActor, l: r.left, r: Math.max(r.right, ...rack) };
    }));
    const people = boxes.filter((b) => b.name === "sommertag" || b.name === "kid"), things = boxes.filter((b) => b.name === "doorstep" || b.name === "butz");
    assert.ok(people.length >= 1 && things.length >= 1, JSON.stringify(boxes));
    for (const f of people) for (const b of things) assert.ok(f.r <= b.l + 1 || f.l >= b.r - 1, `${f.name} ${f.l}-${f.r} meets ${b.name} ${b.l}-${b.r}`);
  }, { mode: "window", viewport: { width: 320, height: 700 }, cfg: cfg({ condition: "cloudy", phase: "morning" }), query: { tiles: "0" }, timeout: 60000 });
});

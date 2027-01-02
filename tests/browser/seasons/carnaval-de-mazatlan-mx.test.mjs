// carnaval-de-mazatlan-mx on the mock dashboard, one test per review link:
// the promenade and the floats, the three crownings, the bay without a
// firework, the children, the sweepers, the last tune, rain, storm and a
// dashboard with no wide card. Scrolling, keep-clear and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "carnaval-de-mazatlan-mx";
const DATE = ["2027-02-04", "2027-02-05", "2027-02-06", "2027-02-07", "2027-02-08", "2027-02-09"];
const cfg = (day, condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { condition, phase, date: DATE[day], rising: phase === "dawn" || phase === "morning", ...o } });
// a phone, where the widest card has room for the floats
const opt = (c, timeout = 120000) => ({ mode: "window", cfg: c, timeout, viewport: { width: 390, height: 844 } });
const who = (key) => `#skyfolk-show [data-who="${key}"]`;
const seen = (p, key, n = 1, timeout = 60000) => until(p, ([s, n]) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.5).length >= n, [who(key), n], timeout);
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
const ground = (p) => until(p, () => T.decor("mz-promenade").length === 1, null, 20000);
// the sequence played ends and the next one starts: the stage empties, then `key` is there
const next = async (p, key) => {
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 90000);
  await seen(p, key);
  assert.deepEqual(p.errs, []);
};
// where an actor stands (its centre, px) and how wide it is
const box = (p, key) => p.evaluate((s) => { const e = document.querySelector(s), m = new DOMMatrixReadOnly(getComputedStyle(e).transform); return { x: m.m41 + parseFloat(e.style.width) / 2, y: m.m42 + parseFloat(e.style.height) }; }, who(key));
const noText = (p) => p.evaluate(() => [...document.querySelectorAll("#skyfolk-show div, #skyfolk-decor div, #skyfolk-show text, #skyfolk-decor text")].map((e) => e.textContent.trim()).join(""));

describe(ID, () => {
  h.test("Sunday afternoon: the promenade, the banda of four, the float with the deer and the Queen, paper coils, nothing written", async (p) => {
    await ground(p);
    for (const k of ["tuba", "trumpet", "clarinet", "drum"]) await seen(p, k);
    await seen(p, "floatDeer");
    await seen(p, "queen");
    await until(p, () => !!document.querySelector("#skyfolk-show [data-coil]"), null, 60000);
    assert.equal(await noText(p), "");
  }, opt(cfg(3, "sunny", "afternoon")));

  h.test("Sunday afternoon: the King on foot shakes a child's hand", async (p) => {
    await seen(p, "king");
    await until(p, ([k, g]) => {
      const a = document.querySelector(k), b = document.querySelector(g);
      if (!a || !b) return false;
      const m = (e) => new DOMMatrixReadOnly(getComputedStyle(e).transform);
      return Math.abs(m(a).m41 - m(b).m41) < 36 && +getComputedStyle(b).opacity > 0.9;
    }, [who("king"), who("girl")], 60000);
  }, opt(cfg(3, "sunny", "afternoon")));

  h.test("Sunday afternoon: the second float with the Floral Queen, the child queen and two riders", async (p) => {
    await seen(p, "floatDeer2");
    await seen(p, "floral");
    await seen(p, "child");
    await seen(p, "riderA");
    await seen(p, "riderB");
    await next(p, "tuba");
  }, opt(cfg(3, "sunny", "afternoon")));

  h.test("Shrove Tuesday: the shell", async (p) => {
    await seen(p, "floatShell");
    assert.equal(await count(p, who("floatDeer")), 0);
  }, opt(cfg(5, "sunny", "afternoon")));

  h.test("Thursday night: the rider's hands set the crown on the King's head; then the banda, paper on the road", async (p) => {
    await until(p, () => T.decor("mz-stage").length === 1, null, 20000);
    await seen(p, "kingBare");
    assert.equal(await count(p, "#skyfolk-decor [data-paper]"), 0);
    await until(p, (s) => { const k = document.querySelector(s); return k && k.querySelector("img.st").src === sfTest.season("carnaval-de-mazatlan-mx").internals.sprites().king.url; }, who("kingBare"), 60000);
    const k = await box(p, "kingBare"), b = await box(p, "setKing");
    assert.ok(Math.abs(b.x - k.x - 24) < 3, `the rider beside him (${b.x - k.x})`); // the crown is drawn over the head at just this distance
    assert.equal(await count(p, "#skyfolk-show [data-crown]"), 0); // it never flies by itself
    await next(p, "boy");
    assert.ok(await count(p, "#skyfolk-decor [data-paper]"));
  }, opt(cfg(0, "clear-night", "night"), 200000));

  h.test("Friday night: the book on its ribbon handed to the winner, who bows", async (p) => {
    await until(p, (s) => !!document.querySelector(`${s} [data-look="book"]`), who("floralBare"), 60000);
    await until(p, (s) => !!document.querySelector(`${s} [data-look="book"]`), who("winner"), 20000);
    await next(p, "boy");
  }, opt(cfg(1, "clear-night", "night"), 200000));

  h.test("Thursday morning: a rider at each post ties the arch's loose ends; then the cushion up the steps", async (p) => {
    await seen(p, "riderATie");
    await seen(p, "riderBTie");
    const left = await p.evaluate(() => T.decor("mz-stage")[0].getBoundingClientRect().left), a = await box(p, "riderATie"), b = await box(p, "riderBTie");
    assert.ok(Math.abs(a.x - left - 21) < 3 && Math.abs(b.x - left - 62) < 3, `each with a hand's reach to its post (${a.x - left}, ${b.x - left})`);
    await until(p, (s) => { const e = document.querySelector(s), m = new DOMMatrixReadOnly(getComputedStyle(e).transform); return m.m41 + parseFloat(e.style.width) / 2 < 110; }, who("bearer"), 30000);
    await next(p, "riderATie");
  }, opt(cfg(0, "sunny", "morning", { rising: true })));

  h.test("Friday morning: the third rider dusts the chair, beside it and not before another", async (p) => {
    await until(p, () => !!document.querySelector('#skyfolk-show [data-sf-actor="duster"] [data-look="duster"]'), null, 30000);
    const at = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="duster"], #skyfolk-show [data-sf-actor="builder"]')].map((e) => new DOMMatrixReadOnly(getComputedStyle(e).transform).m41).sort((a, b) => a - b));
    assert.equal(at.length, 3);
    assert.ok(at[1] - at[0] > 26 && at[2] - at[1] > 26, `${at}`);
    await next(p, "riderB");
  }, opt(cfg(1, "sunny", "morning")));

  h.test("Saturday night: the Queen crowned between two crowned figures", async (p) => {
    await seen(p, "floral");
    await seen(p, "queenBare");
    await seen(p, "king", 1, 90000);
  }, opt(cfg(2, "clear-night", "night"), 150000));

  h.test("Saturday night, later: five backs at the dark bay and no firework", async (p) => {
    await seen(p, "folkA", 1, 120000);
    await seen(p, "folkD");
    assert.equal(await count(p, '#skyfolk-show [data-sf-actor="folk"]'), 5);
    assert.equal(await count(p, '#skyfolk-show .fw, #skyfolk-show [data-sf-actor*="rocket"]'), 0);
    await next(p, "folkA");
  }, opt(cfg(2, "clear-night", "night"), 200000));

  h.test("Monday morning: the child queen in the chair, four children in paper crowns", async (p) => {
    await seen(p, "child");
    for (const k of ["kid0", "kid1", "kid2", "kid3"]) await seen(p, k);
    await next(p, "child");
  }, opt(cfg(4, "sunny", "morning")));

  h.test("Monday morning: the children march on past the child queen and off at the left", async (p) => {
    await seen(p, "kid3");
    await until(p, (s) => { const e = document.querySelector(s); return e && new DOMMatrixReadOnly(getComputedStyle(e).transform).m41 < 20; }, who("kid3"), 60000);
    assert.ok(await count(p, who("child")));
    await next(p, "child");
  }, opt(cfg(4, "sunny", "morning")));

  h.test("Sunday morning, a card too narrow for floats: the Queen up the stepped stand beside the stage, paper flowers on the arch", async (p) => {
    await seen(p, "steps");
    await seen(p, "flower", 2);
    await until(p, ([q, s]) => { const at = (k) => { const e = document.querySelector(k); return new DOMMatrixReadOnly(getComputedStyle(e).transform).m42 + parseFloat(e.style.height); }; return at(s) - at(q) === 12; }, [who("queen"), who("steps")], 30000);
    assert.equal(await count(p, who("floatDeer")), 0);
    await next(p, "queen");
  }, { ...opt(cfg(3, "sunny", "morning")), viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } });

  h.test("Sunday afternoon on that card: the banda, and one float with the Queen", async (p) => {
    await seen(p, "drum");
    await seen(p, "floatDeer");
    await seen(p, "queen");
    assert.equal(await count(p, who("floatDeer2")), 0);
    await next(p, "tuba");
  }, { ...opt(cfg(3, "sunny", "afternoon")), viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } });

  h.test("no wide card, Sunday morning: the banda warms up", async (p) => {
    for (const k of ["tuba", "trumpet", "clarinet", "drum"]) await seen(p, k);
    await next(p, "tuba");
  }, { ...opt(cfg(3, "sunny", "morning")), query: { cols: 4, stack: "0" } });

  h.test("heat: the water seller walks ahead of the banda, clear of the floats", async (p) => {
    await seen(p, "seller");
    await seen(p, "trumpet");
    const s = await box(p, "seller"), t = await box(p, "tuba");
    assert.ok(s.x - t.x > 36, `${s.x} ${t.x}`);
  }, opt(cfg(3, "sunny", "afternoon", { temperature: 30 })));

  h.test("Sunday morning: the Queen helped up the stand of a float", async (p) => {
    await seen(p, "queen");
    await seen(p, "riderB");
    await seen(p, "floatDeer", 2);
    await next(p, "floatDeer");
  }, opt(cfg(3, "sunny", "morning")));

  h.test("Friday dawn: two sweepers push the paper from both ends into one heap, which stays; the gull", async (p) => {
    await seen(p, "sweeperA");
    await seen(p, "sweeperB");
    await seen(p, "gull");
    const n = () => count(p, "#skyfolk-decor [data-paper]"), before = await n();
    const gap = () => p.evaluate(() => { // from each mound to its own broom
      const x = (e) => new DOMMatrixReadOnly(getComputedStyle(e).transform).m41 + parseFloat(e.style.width) / 2, q = (s) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${s}"]`)].map(x);
      const a = q("sweeper"), m = q("mound");
      return m.map((v, i) => Math.round(Math.abs(v - a[i])));
    });
    await p.waitForTimeout(3000);
    for (const g of await gap()) assert.ok(Math.abs(g - 38) < 5, `a mound at its broom (${g})`);
    assert.ok((await n()) < before);
    await until(p, () => !!document.querySelector("#skyfolk-decor [data-swept-heap]"), null, 30000);
    assert.equal(await n(), 0);
    await next(p, "sweeperA");
    assert.equal(await count(p, "#skyfolk-decor [data-swept-heap]"), 1);
    assert.equal(await count(p, '#skyfolk-show [data-sf-actor="mound"]'), 0);
  }, opt(cfg(1, "sunny", "dawn")));

  h.test("the small hours of Friday: paper on the road and on the wall, the gull", async (p) => {
    await seen(p, "gull");
    assert.ok(await count(p, '#skyfolk-decor [data-paper="wall"]'));
    await next(p, "gull");
  }, opt(cfg(1, "clear-night", "night", { rising: true })));

  h.test("Shrove Tuesday night: a crown left on the wall, paper on the road", async (p) => {
    await seen(p, "crown");
    await until(p, ([g, c]) => { // the gull's head comes down behind it
      const x = (q) => { const e = document.querySelector(q); return new DOMMatrixReadOnly(getComputedStyle(e).transform).m41 + parseFloat(e.style.width) / 2; };
      return Math.abs(x(c) - x(g) - 13) < 1.5 && document.querySelector(`${g} img.st`).src === sfTest.season("carnaval-de-mazatlan-mx").internals.sprites().gull.url;
    }, [who("gull"), who("crown")], 30000);
    assert.ok(await count(p, "#skyfolk-decor [data-paper]"));
    await next(p, "gull");
  }, opt(cfg(5, "clear-night", "night")));

  h.test("Thursday afternoon: a clean road; the banda keeps its distances from edge to edge", async (p) => {
    await seen(p, "drum");
    assert.equal(await count(p, "#skyfolk-decor [data-paper]"), 0);
    for (let i = 0; i < 3; i++) {
      const x = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="band"]')].map((e) => new DOMMatrixReadOnly(getComputedStyle(e).transform).m41));
      for (let k = 1; k < 3; k++) if (x[k] < 320 && x[k - 1] < 320) assert.ok(Math.abs(x[k - 1] - x[k] - 34) < 4, `${x}`);
      await p.waitForTimeout(500);
    }
    await next(p, "tuba");
  }, opt(cfg(0, "sunny", "afternoon")));

  h.test("Shrove Tuesday dusk: the banda stands and the King holds his crown to his chest", async (p) => {
    await seen(p, "king", 1, 150000);
    await until(p, (s) => { const k = document.querySelector(s); return k && k.querySelector("img.st").src === sfTest.season("carnaval-de-mazatlan-mx").internals.sprites().kingHolds.url; }, who("king"), 150000);
    await next(p, "king");
  }, opt(cfg(5, "partlycloudy", "dusk"), 240000));

  h.test("rain: capes on queens and banda, two umbrellas along the wall, each shared by two", async (p) => {
    await seen(p, "queen");
    assert.ok(await count(p, `${who("queen")} [data-look="cape"]`));
    assert.ok(await count(p, `${who("tuba")} [data-look="cape"]`));
    for (const k of ["boy", "girl"]) assert.ok(await count(p, `${who(k)} [data-look="cape"]`), k);
    assert.equal(await count(p, who("umbrella")), 2);
    assert.equal(await count(p, '#skyfolk-show [data-look="umbrella"]'), 0);
    const [a, u, b] = [await box(p, "folkA"), await box(p, "umbrella"), await box(p, "folkB")];
    assert.ok(Math.abs(u.x - a.x - 18) < 2 && Math.abs(b.x - u.x - 18) < 2, "the shaft between the two");
    assert.ok(Math.abs(a.y - u.y - 20) < 2 && Math.abs(a.y - b.y) < 2, "its foot in their hands, as they stand");
  }, opt(cfg(3, "rainy", "afternoon")));

  h.test("storm: on foot along the arcade, the deer carried, the floats covered", async (p) => {
    await until(p, () => T.decor("mz-promenade").some((b) => b.querySelector("[data-arcade]")), null, 20000);
    await seen(p, "carryDeer");
    const tarps = () => count(p, "#skyfolk-decor [data-tarp]");
    assert.equal(await tarps(), 2);
    assert.equal(await count(p, who("floatDeer")), 0);
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 90000);
    assert.equal(await tarps(), 2, "they stay when the walkers are gone");
    await next(p, "tuba");
  }, opt(cfg(3, "lightning-rainy", "afternoon")));

  h.test("no wide card: the banda and one small float along the bottom", async (p) => {
    await seen(p, "floatDeer");
    await seen(p, "drum");
    assert.equal(await count(p, who("floatDeer2")), 0);
    const bottom = await p.evaluate((s) => document.querySelector(s).getBoundingClientRect().bottom - innerHeight, who("drum"));
    assert.ok(Math.abs(bottom) < 12, `at the bottom edge (${bottom})`);
    await next(p, "tuba");
  }, { ...opt(cfg(3, "sunny", "afternoon")), query: { cols: 4, stack: "0" } });

  h.test("no wide card, Monday: the child queen sits in the chair under the arch", async (p) => {
    await seen(p, "child");
    const a = await box(p, "arch"), c = await box(p, "child");
    assert.ok(Math.abs(c.x - a.x + 28) < 3, `${c.x} ${a.x}`);
  }, { ...opt(cfg(4, "sunny", "morning")), query: { cols: 4, stack: "0" } });

  h.test("stopped halfway (scrolled, then hidden): no error, nobody left", async (p) => {
    await seen(p, "floatDeer");
    await p.evaluate(() => window.scrollBy(0, 40));
    await p.waitForTimeout(1500);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(1500);
    assert.equal(await count(p, "#skyfolk-show [data-sf-actor]"), 0);
    assert.deepEqual(p.errs, []);
  }, opt(cfg(3, "sunny", "afternoon")));

  h.test("a wide dashboard: the parade is across in under a minute and a half", async (p) => {
    await seen(p, "floatDeer");
    await until(p, (s) => !document.querySelector(s), who("floatDeer"), 90000);
    assert.deepEqual(p.errs, []);
  }, { mode: "window", cfg: cfg(3, "snowy", "afternoon"), timeout: 150000, viewport: { width: 1280, height: 800 }, query: { demo: "home" } });

});

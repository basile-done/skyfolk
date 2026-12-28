// Vrbica on the mock dashboard: in the afternoon the family walks to the
// church, goes in and comes out with willow twigs, the children's bells
// ringing; at dawn the children come without bells and are given them at the
// shelf; at dusk the twigs are stood in the jar by the lamp; in the evening a
// bell is laid beside them, the lamp glowing; in the small hours the mother
// alone lays the bells out; umbrellas in the rain; a storm: no hop, one
// ring at a time; the church leaves when the afternoon ends; no cards: a
// stroll along the bottom edge, in the afternoon and in the evening; and its
// real date. (Scrolling, dialogs, keep-clear,
// teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vrbica-rs";
const ONLY = only(ID);
const cfg = (wx) => ({ ...ONLY, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 12, ...wx } });
const T_OUT = 120000;

// What the sequence shows, sampled until ms pass or `stop` holds: the actors
// by who they are, the children's sheets (by their body image's source:
// plain, belled, twig), ring marks seen, umbrellas, the shelf's frames in
// order, the church, the lamp's glow, the bottom edge, the children's frames
// seen (8: the hop), the most pulses one ring mark carried at once (a pulse: 650 ms; the mark itself fades in when put on).
const watch = (p, ms, stop = "") => p.evaluate(async ([ms, stop]) => {
  const out = { who: new Set(), sheets: new Set(), ring: false, umbrella: 0, shelf: [], church: 0, lamp: false, bottom: true, kids: 0, frames: new Set(), pulses: 0 };
  const t0 = performance.now(), done = stop ? new Function(`return (${stop})`)() : () => false;
  const S = sfTest.season("vrbica-rs").internals.sprites(), url = Object.fromEntries(["girl", "girlBell", "girlTwig", "boy", "boyBell", "boyTwig"].map((k) => [S[k].url, k]));
  while (performance.now() - t0 < ms) {
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const rc = a.getBoundingClientRect();
      if (+getComputedStyle(a).opacity < 0.5 || rc.bottom < 0 || rc.right < 0) continue; // not on the stage yet
      out.who.add(a.dataset.sfActor);
      const img = a.querySelector("img.st");
      if (a.dataset.sfActor === "child" && img) {
        out.sheets.add(url[img.src] || img.src.slice(0, 20));
        out.kids = Math.max(out.kids, document.querySelectorAll('#skyfolk-show [data-sf-actor="child"]').length);
        out.frames.add(Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / S.girl.w));
      }
      const r = a.querySelector('[data-look="ring"]');
      if (r && +getComputedStyle(r).opacity > 0.2) out.ring = true;
      if (r) out.pulses = Math.max(out.pulses, r.getAnimations().filter((n) => n.effect.getTiming().duration === 650).length);
      if (a.querySelector('[data-look="umbrella"]')) out.umbrella++;
      if (rc.bottom < innerHeight - 8) out.bottom = false;
    }
    const f = document.querySelector('[data-sf-decor="shelf"] [data-shelf]');
    if (f && out.shelf[out.shelf.length - 1] !== +f.dataset.shelf) out.shelf.push(+f.dataset.shelf);
    if (document.querySelector('[data-sf-decor="shelf"] [data-lamp]')) out.lamp = true;
    out.church = Math.max(out.church, T.decor("church").length);
    if (done()) break;
    await T.sleep(60);
  }
  return { ...out, who: [...out.who].sort(), sheets: [...out.sheets].sort(), frames: [...out.frames].sort((a, b) => a - b) };
}, [ms, stop]);
const seen = (p, sel, timeout = 25000) => until(p, (s) => document.querySelector(s), sel, timeout);
const CHILD = '#skyfolk-show [data-sf-actor="child"]';

describe("vrbica-rs", () => {
  h.test("a sunny afternoon: the family walks to the church; the children, belled, come out with willow twigs and ring", async (p) => {
    await until(p, () => T.decor("church").length === 1, null, 20000);
    await seen(p, CHILD);
    const o = await watch(p, 60000, "() => !document.querySelector('#skyfolk-show [data-sf-actor]')");
    assert.deepEqual(o.who, ["child", "father", "mother"]);
    assert.ok(o.sheets.some((k) => /Bell$/.test(k)), JSON.stringify(o.sheets));
    assert.ok(o.sheets.some((k) => /Twig$/.test(k)), JSON.stringify(o.sheets));
    assert.ok(!o.sheets.includes("girl") && !o.sheets.includes("boy"), "never without a bell");
    assert.ok(o.ring, "a bell rang");
    assert.ok(o.frames.includes(8), "a hop");
    assert.equal(o.umbrella, 0);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("a storm: nobody hops, and each bell rings once at a time", async (p) => {
    await until(p, () => T.decor("church").length === 1, null, 20000);
    await seen(p, CHILD);
    const o = await watch(p, 60000, "() => !document.querySelector('#skyfolk-show [data-sf-actor]')");
    assert.ok(o.sheets.some((k) => /Twig$/.test(k)), "out of the church");
    assert.ok(o.ring, "a bell rang");
    assert.ok(!o.frames.includes(8), `no hop: ${JSON.stringify(o.frames)}`);
    assert.equal(o.pulses, 1, "one ring");
  }, { mode: "window", cfg: cfg({ condition: "lightning-rainy", phase: "afternoon" }), timeout: T_OUT });

  h.test("the church leaves when the afternoon ends", async (p) => {
    await until(p, () => T.decor("church").length === 1, null, 20000);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-01", condition: "cloudy", phase: "dusk" }));
    await until(p, () => !T.decor("church").length, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("dawn: the children come without bells and the mother hangs them on at the shelf, which empties", async (p) => {
    await until(p, () => T.decor("shelf").length === 1, null, 20000);
    const o = await watch(p, 60000, "() => !document.querySelector('#skyfolk-show [data-sf-actor]') && performance.now() > 0 && document.querySelectorAll('[data-shelf=\"0\"]').length");
    assert.deepEqual(o.who, ["child", "mother"]);
    assert.ok(o.sheets.includes("girl") || o.sheets.includes("boy"), "plain first");
    assert.ok(o.sheets.includes("girlBell") && o.sheets.includes("boyBell"), JSON.stringify(o.sheets));
    assert.deepEqual(o.shelf.slice(0, 3), [1, 4, 0], "the bells laid out, then taken one at a time");
    assert.ok(o.ring);
    assert.equal(o.church, 0, "no church at dawn");
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dawn" }), timeout: T_OUT });

  h.test("dusk: home, the twigs stood in the jar by the lamp, which glows", async (p) => {
    await until(p, () => T.decor("shelf").length === 1, null, 20000);
    const o = await watch(p, 60000, "() => document.querySelector('[data-shelf=\"2\"]') && !document.querySelector('#skyfolk-show [data-sf-actor]')");
    assert.deepEqual(o.who, ["child", "father", "mother"]);
    assert.ok(o.sheets.some((k) => /Twig$/.test(k)));
    assert.deepEqual(o.shelf.filter((f) => f === 5 || f === 2), [5, 2], `one twig, then two: ${JSON.stringify(o.shelf)}`);
    assert.ok(o.lamp, "the lamp glows");
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), timeout: T_OUT });

  h.test("the evening: the girl lays her bell by the twigs", async (p) => {
    await until(p, () => T.decor("shelf").length === 1, null, 20000);
    const o = await watch(p, 60000, "() => document.querySelector('[data-shelf=\"3\"]') && !document.querySelector('#skyfolk-show [data-sf-actor]')");
    assert.deepEqual(o.who, ["child", "mother"]);
    assert.deepEqual(o.shelf.slice(0, 1), [2]);
    assert.ok(o.shelf.includes(3), JSON.stringify(o.shelf));
    assert.ok(o.lamp);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: T_OUT });

  h.test("the small hours: the mother alone lays the bells out by the lamp", async (p) => {
    await until(p, () => T.decor("shelf").length === 1, null, 20000);
    const o = await watch(p, 60000, "() => document.querySelector('[data-shelf=\"1\"]') && !document.querySelector('#skyfolk-show [data-sf-actor]')");
    assert.deepEqual(o.who, ["mother"]);
    assert.deepEqual(o.shelf.slice(0, 2), [0, 1]);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: T_OUT });

  h.test("rain: umbrellas over the family on the way to church", async (p) => {
    await seen(p, CHILD);
    const o = await watch(p, 15000);
    assert.ok(o.umbrella > 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: T_OUT });

  h.test("no cards: the family strolls along the bottom edge, the children belled and holding twigs", async (p) => {
    await seen(p, CHILD);
    const o = await watch(p, 20000);
    assert.equal(await p.evaluate(() => T.decor("church").length), 0);
    assert.deepEqual(o.who, ["child", "father", "mother"]);
    assert.ok(o.kids >= 1, "a child seen");
    assert.ok(o.bottom, "along the bottom edge");
    assert.ok(o.sheets.length && o.sheets.every((k) => /Twig$/.test(k)), JSON.stringify(o.sheets));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });

  h.test("no cards in the evening: the mother and the girl, still belled, stroll along the bottom edge and the bell rings", async (p) => {
    await seen(p, CHILD);
    const o = await watch(p, 20000);
    assert.deepEqual(o.who, ["child", "mother"]);
    assert.ok(o.bottom, "along the bottom edge");
    assert.deepEqual(o.sheets, ["girlBell"]);
    assert.ok(o.ring, "the bell rang");
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), query: { tiles: "0", stack: "0" }, timeout: T_OUT });

  h.test("on its real date (this show alone): Lazarus Saturday 2027 plays the day", async (p) => {
    await until(p, () => T.stage() && sfTest.SHOW.run, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...ONLY, preview: { date: "2027-04-24", condition: "cloudy", phase: "afternoon" } }, timeout: T_OUT });
});

// mi-careme-fr on the mock dashboard: in the afternoon the group in red and
// black walks in step behind its drummers, people by the way clapping or
// stepping on the beat, turned to it on every pass; at dusk it passes on, a
// lamp lit, and the last drum fades to an empty street; umbrellas in a hand
// and only for free hands; nobody slips in frost; nothing at any other time
// of day. Dialogs, no cards, keep-clear and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mi-careme-fr";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const real = (phase, o = {}) => ({ ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } }, preview: { date: "2027-03-04", condition: "sunny", phase, ...o } });
const count = (p, sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);
// An onlooker shows one of these frames of its sheet now (40 px a frame).
const inFrames = (frames) => T.decor("mc-crowd").some((b) => { const m = /translateX\(-(\d+)px/.exec((b.querySelector("[data-spot] img") || { style: {} }).style.transform || ""); return m && frames.includes(+m[1] / 40); });
// The members of the group seen walking on one leg, from its front to its
// back: { names, d (the way they go) } of the fullest leg.
const onOneLeg = () => {
  const legs = {};
  for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
    const r = a.getBoundingClientRect(), walks = a.querySelector("img.st").getAnimations().length > 0;
    if (!walks || +getComputedStyle(a).opacity < 0.5 || r.right < 0 || r.left > innerWidth) continue;
    const d = /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1;
    (legs[`${Math.round(r.bottom)}|${d}`] ||= []).push({ name: a.dataset.sfActor, x: r.left + r.width / 2, d });
  }
  const best = Object.values(legs).sort((a, b) => b.length - a.length)[0] || [];
  return { names: best.sort((a, b) => (b.x - a.x) * a.d).map((q) => q.name), d: best[0] ? best[0].d : 0 };
};

describe("mi-careme-fr", () => {
  h.test("the afternoon: drummers in front, shaker, conch and walkers behind, every step on one beat; people by the way clap", async (p) => {
    await until(p, () => T.decor("mc-crowd").length >= 2, null, 15000);
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("walker"), 30000);
    assert.equal(await count(p, actor("drummer")), 3);
    assert.equal(await count(p, actor("shaker")), 1);
    assert.equal(await count(p, `${actor("conch")} [data-look="call"]`), 1, "the conch is blown");
    // the order on the card itself, front to back, as they are seen walking
    const order = await (await until(p, `(() => { const g = (${onOneLeg})(); return g.names.includes("drummer") && g.names.includes("shaker") && g.names.includes("conch") && g.names; })()`, null, 30000)).jsonValue();
    assert.deepEqual(order.filter((n) => n !== "walker"), [...order.filter((n) => n === "drummer"), "shaker", "conch"]);
    const back = await (await until(p, `(() => { const g = (${onOneLeg})(); return g.names.includes("conch") && g.names.filter((n) => n === "walker").length >= 2 && g.names; })()`, null, 30000)).jsonValue();
    assert.ok(back.indexOf("walker") > back.indexOf("conch"), back.join());
    // in step: every walking frame cycle runs on the same clock
    await until(p, () => {
      const t = [...document.querySelectorAll("#skyfolk-show [data-sf-actor] img.st")].flatMap((i) => i.getAnimations().filter((a) => a.effect.getTiming().iterations === Infinity));
      return t.length >= 3 && t.every((a) => a.startTime === 0 && Math.abs(a.effect.getTiming().duration - 48000 / 108) < 1);
    }, null, 20000);
    // a clap: both frames of it, hands together and apart
    for (const f of [10, 11]) await until(p, `(${inFrames})([${f}])`, null, 40000);
    assert.equal(await p.evaluate(() => T.decor("mc-lamp").length), 0, "no lamp by day");
  }, { mode: "window", cfg: cfg("sunny", "afternoon"), timeout: 150000 });

  h.test("the second pass comes from the other side: the people by the way turn to it and step on the spot", async (p) => {
    const flips = () => p.evaluate(() => T.decor("mc-crowd").map((b) => /scaleX\(-1\)/.test(b.querySelector("[data-spot]").firstChild.style.transform)));
    await until(p, `(${onOneLeg})().d === 1 && (${inFrames})([10, 11])`, null, 40000);
    assert.ok((await flips()).some(Boolean), "turned left, to a group from the left");
    // the leader near an onlooker, on its card and still before it: it is turned to the leader
    const seen = await (await until(p, `(() => {
      if (!(${inFrames})([2]) && !(${inFrames})([3])) return false;
      const lead = document.querySelector('#skyfolk-show [data-sf-actor="drummer"]');
      if (!lead) return false;
      const a = lead.getBoundingClientRect(), d = /scaleX\\(-1\\)/.test(lead.querySelector(".fl").style.transform) ? -1 : 1, x = a.left + a.width / 2;
      for (const b of T.decor("mc-crowd")) {
        const s = b.querySelector("[data-spot]"), r = s.getBoundingClientRect(), cx = r.left + r.width / 2, f = +/-(\\d+)px/.exec(s.querySelector("img").style.transform)[1] / 40;
        if ((f === 2 || f === 3) && Math.abs(r.bottom - a.bottom) < 6 && (cx - x) * d > 20) return { d, left: /scaleX\\(-1\\)/.test(s.firstChild.style.transform) };
      }
      return false;
    })()`, null, 60000)).jsonValue();
    assert.equal(seen.left, seen.d > 0, "it faces the way the group comes from");
  }, { mode: "window", cfg: cfg("sunny", "afternoon"), timeout: 150000 });

  h.test("scrolled away from its onlookers, the next pass has people by the way on cards in view", async (p) => {
    await until(p, () => T.decor("mc-crowd").length >= 1, null, 15000);
    await until(p, (s) => !!document.querySelector(s), actor("drummer"), 30000);
    const before = await p.evaluate(() => { const top = scrollY; scrollTo(0, document.scrollingElement.scrollHeight); return [top, scrollY]; });
    assert.ok(before[1] > before[0] + 300, `the page scrolled: ${before}`);
    await until(p, () => T.decor("mc-crowd").length === 0 && !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 15000); // the old ones are out of view
    await until(p, () => T.decor("mc-crowd").some((b) => { const r = b.querySelector("[data-spot]").getBoundingClientRect(); return r.top > 0 && r.bottom < innerHeight; }) && !!document.querySelector('#skyfolk-show [data-sf-actor="drummer"]'), null, 40000);
  }, { mode: "window", cfg: cfg("sunny", "afternoon"), viewport: { width: 390, height: 500 }, timeout: 120000 });

  h.test("dusk: the group passes on, the people go home, the last drum fades and the lamp is left over an empty street", async (p) => {
    await until(p, () => T.decor("mc-lamp").length === 1, null, 15000);
    await until(p, (s) => !!document.querySelector(s), actor("lastdrum"), 30000);
    await until(p, (s) => { const a = document.querySelector(s); return !!a && +getComputedStyle(a.firstElementChild).opacity < 0.05; }, actor("lastdrum"), 60000);
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]:not([data-sf-actor='lastdrum'])") && T.decor("mc-crowd").every((b) => +getComputedStyle(b).opacity < 0.05), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("mc-lamp").length), 1, "the lamp stays");
  }, { mode: "window", cfg: cfg("clear-night", "dusk", { rising: false }), timeout: 150000 });

  h.test("rain: an umbrella in the hand of each walker and onlooker, none for a drum, the shaker or the conch; nobody claps", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("walker"), 30000);
    // the shaft (the middle of the picture) runs down into the fingers
    const held = await p.evaluate(() => {
      const on = (u, f) => { const a = u.getBoundingClientRect(), b = f.getBoundingClientRect(), x = a.left + a.width / 2; return b.left < x && b.right > x && b.top < a.bottom && b.bottom > a.bottom - 14; };
      return {
        walkers: [...document.querySelectorAll('#skyfolk-show [data-sf-actor="walker"]')].map((w) => on(w.querySelector('[data-look="umbrella"]'), w.querySelector('[data-look="fist"]'))),
        crowd: T.decor("mc-crowd").map((b) => on(b.querySelector("[data-umb]"), b.querySelector("[data-fist]"))),
      };
    });
    assert.deepEqual(held.walkers, [true, true, true]);
    assert.ok(held.crowd.length >= 2 && held.crowd.every(Boolean), "the people by the way too");
    for (const who of ["drummer", "shaker", "conch"]) assert.equal(await count(p, `${actor(who)} [data-look="umbrella"]`), 0, who);
    // greeting the group, an onlooker is on the sheet that holds the shaft
    await until(p, `(${inFrames})([10, 11])`, null, 40000);
    assert.ok(await p.evaluate(() => { const S = sfTest.season("mi-careme-fr").internals.sprites(); return T.decor("mc-crowd").every((b) => ["lookA", "lookB", "lookC"].some((k) => S[k + "Hold"].url === b.querySelector("[data-spot] img").src)); }));
  }, { mode: "window", cfg: cfg("rainy", "afternoon"), timeout: 90000 });

  h.test("freezing: breath, and nobody slips: no one on the cards tilts in a whole pass", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("walker"), 30000);
    const tilted = await p.evaluate(async () => {
      let n = 0;
      while (document.querySelector('#skyfolk-show [data-sf-actor="walker"]')) {
        for (const sq of document.querySelectorAll("#skyfolk-show [data-sf-actor] > .sq")) if (sq.getAnimations().some((a) => a.effect.getKeyframes().some((k) => /rotate/.test(k.transform || "")))) n++;
        await new Promise((r) => setTimeout(r, 100));
      }
      return n;
    });
    assert.equal(tilted, 0);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: -6 }), timeout: 90000 });

  for (const phase of ["afternoon", "dusk"]) {
    h.test(`on its real date, 4 March 2027: it plays (${phase})`, async (p) => {
      await until(p, (s) => !!document.querySelector(s), actor("drummer"), 30000);
      assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", phase]);
    }, { mode: "window", cfg: real(phase), timeout: 90000 });
  }

  for (const [name, phase, o] of [["the small hours", "night", { rising: true }], ["dawn", "dawn", {}], ["morning", "morning", {}], ["night", "night", { rising: false }]]) {
    h.test(`on its real date, ${name}: nothing plays`, async (p) => {
      await new Promise((r) => setTimeout(r, 7000));
      assert.equal(await count(p, "#skyfolk-show [data-sf-actor]"), 0);
      assert.equal(await p.evaluate(() => T.decor("mc-crowd").length + T.decor("mc-lamp").length), 0);
    }, { mode: "window", cfg: real(phase, o), timeout: 60000 });
  }
});

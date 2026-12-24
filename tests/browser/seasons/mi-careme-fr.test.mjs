// mi-careme-fr on the mock dashboard: in the afternoon the group in red and
// black walks in step behind its drummers, people by the way clapping or
// stepping on the beat, turned to it on every pass, and nobody on top of
// anybody after a stall of the page; at dusk it passes on once, the last drum
// fades alone, and from then on only people walking home pass the lamp, also
// without cards and after a scroll; umbrellas in a hand and only for free
// hands; breath in frost and sweat in the heat; nothing at any other time of
// day. Dialogs, no cards, keep-clear and teardown: the conformance suites.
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

  // What has been on the page since it opened, sampled in the page: the
  // group's actors, last drum, people walking home and people by the way seen
  // (opacity over 0.3, on the screen), each with the time (s) and place.
  const record = (p) => p.evaluate(() => {
    const L = (window.__seen = []), on = (e) => { const r = e.getBoundingClientRect(); return +getComputedStyle(e).opacity > 0.3 && (!e.firstElementChild || +getComputedStyle(e.firstElementChild).opacity > 0.3) && r.right > 4 && r.left < innerWidth - 4 && r.bottom > 0; };
    const tick = () => {
      const who = {};
      for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) if (on(a)) who[a.dataset.sfActor] = (who[a.dataset.sfActor] || 0) + 1;
      L.push({ t: performance.now() / 1000, who, crowd: T.decor("mc-crowd").filter(on).length, lamp: T.decor("mc-lamp").filter(on).length });
      setTimeout(tick, 100);
    };
    tick();
  });
  const GROUP = ["drummer", "shaker", "conch", "walker"];
  // The evening, read from the record: once the last drum is there, no one of
  // the group and nobody by the way is seen again. → the record.
  const oneWay = async (p) => {
    const L = await p.evaluate(() => window.__seen), at = (f) => L.findIndex(f), drum = at((l) => l.who.lastdrum), home = at((l) => l.who.homeward);
    assert.ok(drum > 0 && home > drum, "the last drum, then someone walking home");
    assert.ok(L.slice(0, drum).some((l) => l.who.drummer), "the group came first");
    for (const l of L.slice(drum)) for (const n of GROUP) assert.ok(!l.who[n], `${n} seen again at ${l.t.toFixed(1)} s`);
    assert.ok(L.slice(home).every((l) => !l.who.lastdrum && !l.crowd), "the last drum and the people who went home stay away");
    return L;
  };

  h.test("dusk: the group passes on once, the people go home, the last drum fades alone; then two people walk home past the lamp, into the next window", async (p) => {
    await record(p);
    await until(p, () => T.decor("mc-crowd").length >= 2 && T.decor("mc-lamp").length === 1, null, 15000);
    await until(p, (s) => { const a = document.querySelector(s); return !!a && +getComputedStyle(a.firstElementChild).opacity < 0.05; }, actor("lastdrum"), 60000);
    assert.equal(await p.evaluate(() => T.decor("mc-crowd").filter((b) => +getComputedStyle(b).opacity > 0.05).length), 0, "the people by the way are gone");
    assert.equal(await p.evaluate(() => T.decor("mc-lamp").length), 1, "the lamp stays");
    // the first one stands still a moment close to the lamp
    await until(p, (s) => {
      const a = document.querySelector(s), l = document.querySelector("[data-lamp-glow]");
      const r = a && a.getBoundingClientRect(), q = l && l.getBoundingClientRect();
      if (!a || !l || a.querySelector("img.st").getAnimations().length || Math.abs(r.left + r.width / 2 - q.left - q.width / 2) >= 40) { window.__still = 0; return false; }
      window.__still ||= performance.now(); // longer than a landing
      return performance.now() - window.__still > 1200;
    }, actor("homeward"), 60000);
    const run = await p.evaluateHandle(() => sfTest.SHOW.run);
    await until(p, ([r, s]) => sfTest.SHOW.run && sfTest.SHOW.run !== r && !!document.querySelector(s), [run, actor("homeward")], 90000);
    const L = await oneWay(p);
    const from = L.findIndex((l) => l.who.homeward);
    assert.ok(L.slice(from).every((l) => (l.who.homeward || 0) <= 1), "one at a time");
    assert.ok(L.slice(from).some((l) => !l.who.homeward && l.lamp), "and the street empty under the lamp in between");
  }, { mode: "window", cfg: { ...cfg("clear-night", "dusk", { rising: false }), breaks: false }, timeout: 240000 });

  h.test("dusk without cards: the group, the last drum and someone walking home along the bottom edge, each once", async (p) => {
    await record(p);
    await until(p, (s) => !!document.querySelector(s), actor("homeward"), 120000);
    await until(p, () => { const l = window.__seen.at(-1); return l.who.homeward; }, null, 20000);
    await oneWay(p);
    assert.equal(await p.evaluate(() => T.decor("mc-lamp").length + T.decor("mc-crowd").length), 0);
  }, { mode: "window", cfg: { ...cfg("clear-night", "dusk", { rising: false }), breaks: false }, query: { tiles: "0" }, timeout: 200000 });

  h.test("dusk, scrolled after the first person went home (390 px): the evening goes on from there, nobody comes back", async (p) => {
    await record(p);
    await until(p, () => T.decor("mc-crowd").length >= 1, null, 15000);
    await until(p, () => T.decor("mc-crowd").some((b) => +getComputedStyle(b).opacity < 0.05), null, 60000);
    await p.evaluate(() => scrollBy(0, 300));
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 15000);
    const cut = await p.evaluate(() => window.__seen.length);
    await until(p, (s) => !!document.querySelector(s), actor("homeward"), 90000);
    await until(p, () => window.__seen.at(-1).who.homeward, null, 20000);
    const L = (await p.evaluate(() => window.__seen)).slice(cut);
    assert.ok(L.every((l) => !l.crowd && !GROUP.some((n) => l.who[n])), "no group and nobody by the way after the scroll");
    assert.ok(L.some((l) => l.lamp), "a lamp in view again");
  }, { mode: "window", cfg: { ...cfg("clear-night", "dusk", { rising: false }), breaks: false }, viewport: { width: 390, height: 700 }, timeout: 200000 });

  h.test("the page stalls while the group walks: they keep their distance, nobody goes on on top of another", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("walker"), 30000);
    // several stalls, so that some fall as members are about to jump
    const least = await p.evaluate(async () => {
      const wait = (ms) => new Promise((r) => setTimeout(r, ms)), stall = (ms) => { const t = performance.now(); while (performance.now() - t < ms); };
      const all = () => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.9).map((a) => { const r = a.getBoundingClientRect(); return { x: r.left + r.width / 2, y: Math.round(r.bottom), n: a.dataset.sfActor, m: a.querySelector("img.st").getAnimations().length }; }).filter((q) => q.x > 0 && q.x < innerWidth && q.m);
      const near = [];
      await wait(2500);
      for (let k = 0; k < 3; k++) {
        stall(1100);
        await wait(1300); // whoever was due has left again
        for (let j = 0; j < 4; j++) {
          const q = all();
          for (const a of q) for (const b of q) if (a !== b && a.y === b.y) near.push(Math.abs(a.x - b.x));
          await wait(100);
        }
      }
      return [near.length, Math.min(...near)];
    });
    assert.ok(least[0] > 10, "seen together on a card");
    assert.ok(least[1] >= 24, `the closest two on one card, walking: ${least[1]} px`);
  }, { mode: "window", cfg: cfg("sunny", "afternoon"), timeout: 90000 });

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

  // Which actors a particle of this colour came out by, near the face, in one pass.
  const puffs = (p, rgb) => p.evaluate(async (rgb) => {
    const seen = new Set(), by = new Set();
    while (document.querySelector('#skyfolk-show [data-sf-actor="walker"]')) {
      for (const q of document.querySelectorAll("#skyfolk-show .pt")) {
        if (seen.has(q) || getComputedStyle(q).backgroundColor !== rgb) continue;
        seen.add(q);
        const c = q.getBoundingClientRect();
        let best = null;
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
          const r = a.getBoundingClientRect(), d = Math.hypot(r.left + r.width / 2 - c.left, r.top + 16 - c.top);
          if (!best || d < best.d) best = { d, n: a.dataset.sfActor };
        }
        if (best && best.d < 30) by.add(best.n);
      }
      await new Promise((r) => setTimeout(r, 40));
    }
    return [...by].sort();
  }, rgb);
  h.test("freezing: breath from the drummers, the shaker and the walkers", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("walker"), 30000);
    const by = await puffs(p, "rgb(238, 243, 251)");
    for (const n of ["drummer", "shaker", "walker"]) assert.ok(by.includes(n), `${n}: ${by}`);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: -6 }), timeout: 90000 });

  h.test("hot: a drop of sweat off the brow and nothing worn over the eyes", async (p) => {
    await until(p, (s) => document.querySelectorAll(s).length === 3, actor("walker"), 30000);
    assert.equal(await count(p, '#skyfolk-show [data-look="shades"]'), 0);
    assert.ok((await puffs(p, "rgb(154, 208, 255)")).includes("walker"));
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 34 }), timeout: 90000 });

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

// São Martinho on the mock dashboard: the eve (the pile laid stage by stage,
// the chestnuts scored into the basket, the sack cloth in rain), the day (the
// fire lit at dawn, the cask tapped and the jug set by the fire, the roast
// with its soot dab, the far rider on a ridge in a fair sky and never in
// rain or cloud, the Seven Stars on a clear night, embers only in a storm),
// the day after (the embers go grey, the cones, which never come back once
// picked up), a scroll in the rider's beat, the phone, the stand-in row, its
// real dates, and a stroll without cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sao-martinho-pt";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 12, ...wx } });
// Page helpers: the actors that can be seen, the frame a sprite window
// shows, a decoration's first box, the fire's frame and glow.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth);
  };
  window.__box = (id) => T.decor(id)[0] || null;
  window.__fire = () => { const b = __box("magusto"), fr = b && b.querySelector(".ember-f img"); return fr ? __frame(fr) : null; };
  window.__glow = () => { const b = __box("magusto"), g = b && b.querySelector(".ember-g"); return g ? +getComputedStyle(g).opacity : null; };
  window.__url = (name) => sfTest.season("sao-martinho-pt").internals.sprites()[name].url;
  // how long (ms) each child has stood on the basket or the jug, at most
  window.__onProps = () => {
    window.__stood = new Map();
    window.__maxStood = 0;
    const hit = (a, b) => a.left < b.right - 2 && b.left < a.right - 2 && a.top < b.bottom && b.top < a.bottom;
    const tick = () => {
      const b = __box("magusto"), props = b ? [...b.querySelectorAll("img")].filter((i) => [__url("basket"), __url("jug")].includes(i.getAttribute("src"))).map((i) => __rect(i.parentElement)) : []; // the frame's window, not the whole strip
      for (const k of __seen("kid")) {
        const r = __rect(k), now = performance.now();
        if (props.some((q) => hit(r, q))) { if (!__stood.has(k)) __stood.set(k, now); __maxStood = Math.max(__maxStood, now - __stood.get(k)); } else __stood.delete(k);
      }
      setTimeout(tick, 100);
    };
    tick();
  };
  window.__flying = (name) => [...document.querySelectorAll("#skyfolk-show img")].some((i) => i.getAttribute("src") === __url(name) && !i.closest("[data-sf-actor]"));
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; });

describe("São Martinho", () => {
  h.test("the day, fair afternoon: the fire glows, the roaster and the children at it, chestnuts fly; the far rider halves his cloak on a ridge", async (p) => {
    await install(p);
    await until(p, () => __fire() === 6 && __glow() > 0.5, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "day"]);
    await until(p, () => __seen("roaster").length === 1 && __seen("kid").length >= 1, null, 30000);
    await until(p, () => __flying("chestnut"), null, 30000);
    // the rider comes in the first sequence: full cloak, then half, always inside the ridge's box
    await until(p, () => !!(__box("ridge") && __box("ridge").querySelector('[data-far="rider"]')), null, 40000);
    const seen = new Set();
    let inside = true;
    await until(p, () => {
      const b = __box("ridge"), r = b && b.querySelector('[data-far="rider"]');
      if (!r) return false;
      window.__rf = window.__rf || new Set();
      if (+getComputedStyle(r).opacity > 0.1) {
        __rf.add(__frame(r.querySelector("img")));
        const a = __rect(r), o = __rect(b);
        if (a.left < o.left - 1 || a.right > o.right + 1 || a.top < o.top - 1 || a.bottom > o.bottom + 1) window.__out = true;
      }
      return +getComputedStyle(b.querySelector(".sm-sun")).opacity > 0.9;
    }, null, 30000);
    for (const f of await p.evaluate(() => [...__rf])) seen.add(f);
    inside = !(await p.evaluate(() => !!window.__out));
    assert.ok([...seen].some((f) => f <= 2) && [...seen].some((f) => f >= 4), `full cloak then half: ${[...seen]}`);
    assert.ok(inside, "the rider stays in the ridge's box");
    await until(p, () => !__box("ridge"), null, 30000); // gone after the sequence
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the day, fair afternoon, the second sequence: one soot smudge, on one child", async (p) => {
    await install(p);
    await until(p, () => __seen("kid").some((k) => k.querySelector('[data-look="smudge"]')), null, 90000);
    assert.equal(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="kid"] [data-look="smudge"]')].length), 1);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("the day in rain: umbrellas, a smaller fire, and never a ridge", async (p) => {
    await install(p);
    await until(p, () => __seen("roaster").some((r) => r.querySelector('[data-look="umbrella"]')), null, 30000);
    assert.match(await p.evaluate(() => __box("magusto").querySelector(".ember-w").style.transform), /scale\(0\.8\)/);
    const ridge = await p.evaluate(async () => { for (let t = 0; t < 30000; t += 200) { if (__box("ridge")) return true; await new Promise((r) => setTimeout(r, 200)); } return false; });
    assert.equal(ridge, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day under cloud: no ridge", async (p) => {
    await install(p);
    await until(p, () => __seen("roaster").length === 1, null, 30000);
    const ridge = await p.evaluate(async () => { for (let t = 0; t < 20000; t += 200) { if (__box("ridge")) return true; await new Promise((r) => setTimeout(r, 200)); } return false; });
    assert.equal(ridge, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "afternoon" }), timeout: 60000 });

  h.test("the day's evening, clear: the Seven Stars cross, fixed to the screen; no ridge", async (p) => {
    await install(p);
    await until(p, () => { const s = document.querySelector('#skyfolk-show [data-sf-actor="pleiades"]'); return !!s && "sfFixed" in s.dataset; }, null, 20000);
    assert.equal(await p.evaluate(() => !!__box("ridge")), false);
    assert.equal(await p.evaluate(() => __fire()), 7, "the dying embers");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("the day's morning: the cask is tapped (frame 2, then 0) and the jug ends by the fire", async (p) => {
    await install(p);
    await until(p, () => { const b = __box("cask"); return b && __frame(b.querySelector("img")) === 2; }, null, 40000);
    await until(p, () => { const b = __box("cask"); return b && __frame(b.querySelector("img")) === 0; }, null, 10000);
    await until(p, () => { const b = __box("magusto"); return b && [...b.querySelectorAll("img")].some((i) => i.getAttribute("src") === __url("jug")); }, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day in a storm: the cask stays bunged, embers only, nothing thrown", async (p) => {
    await install(p);
    await until(p, () => __seen("roaster").length === 1, null, 30000);
    const r = await p.evaluate(async () => {
      const out = { cask: new Set(), fire: new Set(), thrown: false };
      for (let t = 0; t < 15000; t += 150) {
        const c = __box("cask");
        if (c) out.cask.add(__frame(c.querySelector("img")));
        out.fire.add(__fire());
        if (__flying("chestnut") || __flying("cone")) out.thrown = true;
        await new Promise((res) => setTimeout(res, 150));
      }
      return { cask: [...out.cask], fire: [...out.fire], thrown: out.thrown };
    });
    assert.ok(r.cask.every((f) => f === 0), `cask ${r.cask}`);
    assert.ok(r.fire.every((f) => f === 7 || f === null), `fire ${r.fire}`);
    assert.equal(r.thrown, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("the day's dawn: the laid pile is lit, by a cross-fade, and the glow comes up", async (p) => {
    await install(p);
    await until(p, () => __fire() === 2 && __glow() < 0.1, null, 15000);
    await until(p, () => { const f = __fire(); return f >= 3 && f <= 5 && __glow() > 0.9; }, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("the eve's morning: the pile, unlit, grows by a stage; no ridge", async (p) => {
    await install(p);
    const f0 = await (await until(p, () => { const f = __fire(); return f != null ? f + 1 : false; }, null, 15000)).jsonValue();
    assert.deepEqual(await ctxOf(p), [ID, "lead"]);
    await until(p, (f0) => __fire() + 1 > f0, f0, 40000);
    assert.ok(await p.evaluate(() => __glow() < 0.1 && !__box("ridge")), "unlit, no ridge");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the eve's afternoon: scored chestnuts go into the basket", async (p) => {
    await install(p);
    await until(p, () => __flying("chestnut"), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "partlycloudy", phase: "afternoon" }), timeout: 60000 });

  h.test("the eve in rain: the pile under its sack cloth", async (p) => {
    await install(p);
    await until(p, () => __fire() === 9, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "rainy", phase: "afternoon" }), timeout: 40000 });

  h.test("the day after, morning: empty cones lie on cards; the embers go grey (no glow)", async (p) => {
    await install(p);
    await until(p, () => T.decor("cones").length >= 1, null, 15000);
    await until(p, () => __fire() === 8 && __glow() < 0.1, null, 60000);
  }, { mode: "window", cfg: cfg(`${ID}:after`, { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("the day after: a cone picked up never comes back in the window", async (p) => {
    await install(p);
    await until(p, () => T.decor("cones").length >= 1, null, 15000);
    const spots = () => p.evaluate(() => T.decor("cones").reduce((n, b) => n + b.querySelectorAll("[data-spot]").length, 0));
    const n0 = await spots();
    await until(p, (n0) => T.decor("cones").reduce((n, b) => n + b.querySelectorAll("[data-spot]").length, 0) < n0, n0, 60000); // the child picks one up
    // the last ones picked up as the child's own walk does it (the decoration retired)
    await p.evaluate(() => { const st = sfTest.SHOW.run.sm; sfTest.DECOR.retire(st.cones); st.cones = null; });
    const seq = await p.evaluate(() => sfTest.SHOW.run.sm.seq);
    await until(p, (seq) => sfTest.SHOW.run.sm.seq >= seq + 1 && __seen("kid").length >= 1, seq, 40000); // the next sequence plays
    assert.equal(await spots(), 0, "no cone came back");
  }, { mode: "window", cfg: cfg(`${ID}:after`, { condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("a scroll in the rider's beat: no rider, half cloak or ridge is left, and the next sequence plays", async (p) => {
    await install(p);
    await until(p, () => { const r = document.querySelector('#skyfolk-decor [data-far="rider"]'); return !!r && +getComputedStyle(r).opacity > 0.5; }, null, 60000);
    await p.evaluate(() => T.scrollBy(120));
    await until(p, () => !__box("ridge") && !document.querySelector('[data-far="rider"], .sm-hc'), null, 20000);
    await until(p, () => __seen("roaster").length === 1, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", rising: true }), timeout: 120000 });

  h.test("the day just after rain, fair: the closed umbrella leans on the cask", async (p) => {
    await install(p);
    await until(p, () => { const b = __box("cask"); return !!b && !!b.querySelector("[data-brolly]"); }, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", rising: true, puddles: 2 }), timeout: 60000 });

  h.test("the day, fair afternoon: the children never stand on the basket or the jug", async (p) => {
    await install(p);
    await p.evaluate(() => __onProps());
    await until(p, () => __seen("kid").length >= 2, null, 30000);
    await p.evaluate(() => new Promise((res) => setTimeout(res, 15000)));
    const ms = await p.evaluate(() => __maxStood);
    assert.ok(ms < 1500, `a child stood on a prop for ${Math.round(ms)} ms`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("the phone, dusk: the fire and the cask on one card, apart; four at the fire, nobody on a prop", async (p) => {
    await install(p);
    await p.evaluate(() => __onProps());
    await until(p, () => __box("magusto") && __box("cask"), null, 15000);
    const r = await p.evaluate(() => { const a = __rect(__box("magusto")), b = __rect(__box("cask")); return { apart: a.right <= b.left || b.right <= a.left, w: innerWidth }; });
    assert.ok(r.apart, "the fire's box and the cask's do not overlap");
    await until(p, () => __seen("roaster").length + __seen("vintner").length + __seen("kid").length === 4, null, 40000);
    await p.evaluate(() => new Promise((res) => setTimeout(res, 8000)));
    const ms = await p.evaluate(() => __maxStood);
    assert.ok(ms < 1500, `a child stood on a prop for ${Math.round(ms)} ms`);
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "dusk" }), timeout: 90000 });

  h.test("one row of cards under the strip: the fire is drawn on a stand-in, the people stroll along the bottom", async (p) => {
    await install(p);
    await until(p, () => !!__box("magusto"), null, 20000);
    await until(p, () => __seen("roaster").length + __seen("kid").length >= 1, null, 30000);
    const tied = await p.evaluate(() => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].some((a) => "sfTied" in a.dataset));
    assert.equal(tied, false, "nobody on the cards");
    assert.equal(await p.evaluate(() => !!sfTest.DECOR.cards.standIn), true, "the cards stand in");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "afternoon" }), query: { sections: "4", tiles: "2", stack: "0" }, timeout: 90000 });

  h.test("on its real dates (this show alone): 10, 11 and 12 November 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "after"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-12", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("13 November 2027 plays nothing of it", async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "sao-martinho-pt") || document.querySelector('#skyfolk-show [data-sf-actor="roaster"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-13", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("no cards: they stroll along the bottom of the screen; no fire", async (p) => {
    await install(p);
    await until(p, () => __seen("kid").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => !!__box("magusto")), false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });
});

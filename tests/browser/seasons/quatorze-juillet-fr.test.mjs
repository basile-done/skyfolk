// Le 14 juillet on the mock dashboard: the bunting tied on the eve's morning,
// the ball under lit lanterns at night, the engine at dawn (its beacon never
// lit), the band and the bunting on the day, the long table, the torchlit
// walk, the soft fireworks (and none in a storm, glows only in fog), and the
// real dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "quatorze-juillet-fr";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-12-01", temperature: 20, ...wx } });
// The actors of that name that can be seen (shown, on the screen).
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 2 && r.bottom <= c.t + 8 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
});
const T_OUT = 90000;

describe("Le 14 juillet", () => {
  h.test("eve, morning: a firefighter ties bunting on the cards while he walks", async (p) => {
    await install(p);
    await until(p, () => __seen("pompier").length > 0, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("bunting").length), 0, "no bunting before it is tied");
    await until(p, () => T.decor("bunting").length >= 1, null, 40000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().part), "lead");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("eve, night: couples and the accordionist on the cards, the lanterns lit", async (p) => {
    await install(p);
    await until(p, () => T.decor("lampions").some((b) => b.querySelector(".lw .glow")), null, 15000);
    await until(p, () => __seen("couple").some(__onCard), null, 30000);
    await until(p, () => __seen("accordionist").some(__onCard), null, 30000);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), timeout: T_OUT });

  h.test("eve, night: couples dancing on the same card keep apart (centres 56 px or more)", async (p) => {
    await install(p);
    await until(p, () => __seen("couple").some(__onCard), null, 40000);
    const near = await p.evaluate(async () => {
      let least = Infinity;
      const t0 = performance.now();
      while (performance.now() - t0 < 20000) {
        const cs = __seen("couple").filter(__onCard).map((a) => { const r = __rect(a); return [r.left + r.width / 2, r.bottom]; });
        for (let i = 0; i < cs.length; i++) for (let j = i + 1; j < cs.length; j++) if (Math.abs(cs[i][1] - cs[j][1]) < 4) least = Math.min(least, Math.abs(cs[i][0] - cs[j][0]));
        await new Promise((r) => setTimeout(r, 100));
      }
      return least;
    });
    assert.ok(near >= 56, `closest couples ${near} px apart`);
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), timeout: T_OUT });

  h.test("eve, dawn: the engine stands on a card; nothing of it animates (the beacon never lights)", async (p) => {
    await until(p, () => T.decor("engine").length === 1, null, 15000);
    await p.waitForTimeout(1500);
    assert.equal(await p.evaluate(() => T.decor("engine")[0].getAnimations({ subtree: true }).filter((a) => a.playState === "running").length), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "dawn" }), timeout: T_OUT });

  h.test("day, morning: the band (trumpet, tuba, drum) on the cards, the bunting up, nothing named for a flag", async (p) => {
    await install(p);
    await until(p, () => T.decor("bunting").length >= 1, null, 15000);
    const seen = await p.evaluate(async () => {
      const s = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 30000 && s.size < 3) { for (const n of ["trumpeter", "tuba", "drummer"]) if (__seen(n).length) s.add(n); await new Promise((r) => setTimeout(r, 100)); }
      return [...s].sort();
    });
    assert.deepEqual(seen, ["drummer", "trumpeter", "tuba"]);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-actor*="flag"], [data-sf-decor*="flag"], [data-look*="flag"]').length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("day, afternoon: the long table stands on a card", async (p) => {
    await until(p, () => T.decor("table").length === 1, null, 15000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("day, dusk: a torch held up, with its glow", async (p) => {
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor] [data-look="torch"]')].some((t) => t.closest("[data-sf-actor]").querySelector(".glow") && +getComputedStyle(t.closest("[data-sf-actor]")).opacity > 0.5), null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: T_OUT });

  h.test("day, night: soft fireworks; never more than two bursts, slow sparks, a faint bloom, all under the weather strip", async (p) => {
    await until(p, () => T.decor("crowd").length >= 1, null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-fw="spark"]'), null, 30000);
    const r = await p.evaluate(async () => {
      const out = { most: 0, short: 0, bloom: 0, above: 0, sparks: 0, loose: 0, fast: 0 };
      const t0 = performance.now();
      while (performance.now() - t0 < 20000) {
        const line = sfTest.KEEP.y, sparks = [...document.querySelectorAll('#skyfolk-show [data-fw="spark"]')];
        out.sparks += sparks.length;
        out.most = Math.max(out.most, new Set(sparks.map((s) => s.dataset.fwId)).size);
        for (const s of sparks) {
          for (const a of s.getAnimations()) if (a.effect.getTiming().duration < 1500) out.short++;
          if (+getComputedStyle(s).opacity > 0.05 && __rect(s).top < line) out.above++;
        }
        for (const b of document.querySelectorAll('#skyfolk-show [data-fw="bloom"]')) for (const a of b.getAnimations()) {
          const ks = a.effect.getKeyframes(), d = a.effect.getTiming().duration;
          out.bloom = Math.max(out.bloom, ...ks.map((k) => +k.opacity));
          for (let i = 1; i < ks.length; i++) if (Math.abs(ks[i].opacity - ks[i - 1].opacity) > 0.05 && (ks[i].computedOffset - ks[i - 1].computedOffset) * d < 400) out.fast++;
        }
        // Every piece of the shared fireworks (rocket, trail, bloom, spark, tail, puff) under the line and fixed to the screen.
        for (const e of document.querySelectorAll("#skyfolk-show [data-fw]")) {
          if (!("sfFixed" in e.dataset)) out.loose++;
          if (e.dataset.fw !== "spark" && +getComputedStyle(e).opacity > 0.05 && __rect(e).top < line) out.above++;
        }
        await new Promise((res) => setTimeout(res, 100));
      }
      return out;
    });
    assert.ok(r.sparks > 0, "sparks seen");
    assert.ok(r.most <= 2, `at most two bursts at once (${r.most})`);
    assert.equal(r.short, 0, "every spark takes 1.5 s or more");
    assert.ok(r.bloom > 0 && r.bloom <= 0.3, `the bloom's peak ${r.bloom}`);
    assert.equal(r.above, 0, "nothing above the keep-clear line");
    assert.equal(r.loose, 0, "every piece of the fireworks is fixed to the screen");
    assert.equal(r.fast, 0, "no bloom changes its opacity faster than 400 ms");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("day, night in a storm: no fireworks; the watchers stand on the cards", async (p) => {
    await until(p, () => T.decor("crowd").length >= 1, null, 15000);
    assert.equal(await p.evaluate(async () => {
      let n = 0;
      for (let i = 0; i < 120; i++) { n += document.querySelectorAll("#skyfolk-show [data-fw]").length; await new Promise((r) => setTimeout(r, 100)); }
      return n;
    }), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "night", rising: false }), timeout: T_OUT });

  h.test("day, night in fog: soft glows instead of sparks", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-fw="glow"]'), null, 30000);
    const r = await p.evaluate(async () => {
      const out = { sparks: 0, peak: 0, fast: 0 };
      for (let i = 0; i < 60; i++) {
        out.sparks += document.querySelectorAll('#skyfolk-show [data-fw="spark"]').length;
        for (const g of document.querySelectorAll('#skyfolk-show [data-fw="glow"]')) for (const a of g.getAnimations()) {
          const ks = a.effect.getKeyframes(), d = a.effect.getTiming().duration;
          out.peak = Math.max(out.peak, ...ks.map((k) => +k.opacity));
          for (let j = 1; j < ks.length; j++) if (Math.abs(ks[j].opacity - ks[j - 1].opacity) > 0.05 && (ks[j].computedOffset - ks[j - 1].computedOffset) * d < 400) out.fast++;
        }
        await new Promise((res) => setTimeout(res, 100));
      }
      return out;
    });
    assert.equal(r.sparks, 0);
    assert.ok(r.peak > 0 && r.peak <= 0.55, `the glow's peak ${r.peak}`);
    assert.equal(r.fast, 0, "no glow changes its opacity faster than 400 ms");
  }, { mode: "window", cfg: cfg("day", { condition: "fog", phase: "night", rising: false }), timeout: T_OUT });

  h.test("day, small hours: the lanterns go dark, then come back softly (over 2 s) for the next sequence", async (p) => {
    const lit = () => p.evaluate(() => T.decor("lampions").some((b) => [...b.querySelectorAll(".lw")].some((g) => +getComputedStyle(g).opacity > 0.3)));
    await until(p, () => T.decor("lampions").some((b) => b.querySelector(".lw .glow")), null, 15000);
    await until(p, () => T.decor("lampions").length && !T.decor("lampions").some((b) => b.querySelector(".lw")), null, 40000);
    await until(p, () => T.decor("lampions").some((b) => b.querySelector(".lw")), null, 40000);
    assert.ok(await p.evaluate(() => T.decor("lampions").some((b) => [...b.querySelectorAll(".lw")].some((g) => g.getAnimations().some((a) => a.effect.getTiming().duration >= 2000)))), "the glows fade in over 2 s");
    await p.waitForTimeout(6000);
    assert.ok(await lit(), "lit at the next sequence");
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("day, night in rain: a rocket fizzles into a grey puff, fixed to the screen", async (p) => {
    await until(p, () => [...document.querySelectorAll("#skyfolk-show .pt")].some((e) => getComputedStyle(e).backgroundColor === "rgb(154, 163, 173)" && "sfFixed" in e.dataset), null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "night", rising: false }), timeout: T_OUT });

  h.test("day, night at 390 px without cards: the watchers stand at the bottom edge and the sparks still open", async (p) => {
    await install(p);
    await until(p, () => __seen("man").length > 0, null, 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-fw="spark"]'), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("crowd").length), 0);
  }, { mode: "window", viewport: PHONE, query: { tiles: "0" }, cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: T_OUT });

  h.test("on its real dates (this show alone): 13 July 2027 the eve, 14 July the day", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-07-13", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: 14 July 2027 plays the day", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-07-14", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: nothing of this show on 15 July 2027", async (p) => {
    await p.waitForTimeout(6000);
    assert.equal(await p.evaluate(() => { const r = sfTest.SHOW.run; return r && r.ctx().season; }) === ID, false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-07-15", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

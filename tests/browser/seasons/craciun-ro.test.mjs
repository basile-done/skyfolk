// Christmas's story on the mock dashboard, on its real dates (Christmas
// alone, so other holidays cannot change it): the carollers with the Steaua
// in the lead-up (a bigger group each day, songs, rewards on the cards, the
// tree dressed step by step), Santa on Christmas Eve night and on the day,
// Capra and Ursul with the drummer in the afterglow (gift wrappings, the
// sleigh far away on the 26th); weather touches (the wet star and umbrellas,
// the star's glow at night, Santa's slip on the ice); the beat follows the
// date, also across midnight within a window. (Santa, the sleigh, the gifts and the looks: santa,
// sleigh-gifts, looks .test.mjs, which also exercise the shared toolkit.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, santaOnCard, only } from "../lib/helpers.mjs";

const h = harness();
const ALONE = only("craciun-ro"); // independent of the other seasons
const cfg = (date, wx = {}) => ({ ...ALONE, preview: { date, ...wx } });
const ACT = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// An actor standing on a card top (feet within 3 px of a card's top edge, over the card).
const onCard = (p, name, timeout = 20000) => until(p, (sel) => [...document.querySelectorAll(sel)].some((s) => {
  const r = T.rect(s);
  return T.cards().some((c) => r.b >= c.t - 1 && r.b <= c.t + 3 && r.x >= c.l && r.x <= c.r);
}), ACT(name), timeout);
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay, c.daysFromDay]; });
const names = (p) => p.evaluate(() => [...new Set([...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.sfActor))].sort());
const treeStage = (p) => p.evaluate(() => { const t = sfTest.SHOW.run && sfTest.SHOW.run.xmTree; return t && !t.dead ? t.data.stage : null; });

describe("craciun-ro: the lead-up, the carollers", () => {
  h.test("21 Dec: one child with the Steaua (a small picture in its middle) walks the cards and sings (notes); the bare tree on a card; the card sung at gets a reward", async (p) => {
    await onCard(p, "steaua");
    assert.deepEqual(await ctxOf(p), ["craciun-ro", "lead", 0, 3, 0]);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="steaua"] img[data-look="steaua"]')), "the star on its pole");
    assert.equal(await p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="steaua"] img[data-look="steaua"]').src === sfTest.season("craciun-ro").internals.sprites().steaua.url), true, "the star with the small picture in its middle");
    await until(p, () => T.decor("xmas-tree").length === 1, null, 10000);
    assert.equal(await treeStage(p), 0, "bare");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="note"]'), null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="caroller"]').length), 0, "alone on the first day");
    await until(p, () => document.querySelector('[data-sf-decor="colinde-rewards"] [data-reward]'), null, 40000);
  }, { mode: "window", cfg: cfg("2026-12-21", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("23 Dec: three carollers; two cards already rewarded; the tree gets its baubles (stage 1 → 2)", async (p) => {
    await onCard(p, "caroller");
    assert.deepEqual((await ctxOf(p)).slice(1, 3), ["lead", 2]);
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="caroller"]').length === 2 && document.querySelector('#skyfolk-show [data-sf-actor="steaua"]'), null, 15000);
    assert.ok(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="colinde-rewards"] [data-reward]').length >= 2), "earlier days' rewards");
    await until(p, () => sfTest.SHOW.run.xmTree && sfTest.SHOW.run.xmTree.data.stage === 2, null, 10000);
  }, { mode: "window", cfg: cfg("2026-12-23", { condition: "cloudy", phase: "morning" }), timeout: 90000 });

  h.test("22 Dec in the rain: the Steaua wears its plastic cover, the second child an umbrella", async (p) => {
    await onCard(p, "caroller");
    const r = await p.evaluate(() => ({
      star: [...document.querySelectorAll('#skyfolk-show [data-sf-actor="steaua"] img')].map((i) => i.dataset.look).filter(Boolean),
      kid: [...document.querySelectorAll('#skyfolk-show [data-sf-actor="caroller"] img')].map((i) => i.dataset.look).filter(Boolean),
    }));
    assert.deepEqual(r.star, ["steaua"], "the star, no umbrella");
    assert.deepEqual(r.kid, ["umbrella"]);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().family), "rain");
  }, { mode: "window", cfg: cfg("2026-12-22", { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("at night the star glows", async (p) => {
    await onCard(p, "steaua");
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="steaua"] .glow')));
  }, { mode: "window", cfg: cfg("2026-12-22", { condition: "clear-night", phase: "night" }), timeout: 60000 });

  h.test("24 Dec by day: the carollers; the star goes on top of the tree", async (p) => {
    await onCard(p, "steaua");
    await until(p, () => sfTest.SHOW.run.xmTree && sfTest.SHOW.run.xmTree.data.stage === 3, null, 10000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="santa"]').length), 0);
  }, { mode: "window", cfg: cfg("2026-12-24", { condition: "snowy", phase: "afternoon" }), timeout: 60000 });

  h.test("24 Dec at dusk: Santa's night, by the finished tree and the rewarded cards; the sleigh", async (p) => {
    await santaOnCard(p, 15000);
    assert.deepEqual(await ctxOf(p), ["craciun-ro", "day", 0, 0, 0]);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="steaua"],#skyfolk-show [data-sf-actor="caroller"]').length), 0, "no carollers");
    await until(p, () => sfTest.SHOW.run.xmTree && sfTest.SHOW.run.xmTree.data.stage === 3 && T.decor("xmas-tree").length === 1, null, 10000);
    assert.ok(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="colinde-rewards"] [data-reward]').length >= 2));
    await until(p, () => T.sleigh(), null, 30000);
  }, { mode: "window", cfg: cfg("2026-12-24", { condition: "cloudy", phase: "dusk" }), timeout: 90000 });
});

describe("craciun-ro: the day", () => {
  h.test("25 Dec: Santa on the cards and the sleigh; the finished tree with the unopened gifts beside it, no rewards or wrappings", async (p) => {
    await santaOnCard(p, 15000);
    assert.deepEqual(await ctxOf(p), ["craciun-ro", "day", 1, 0, 0]);
    await until(p, () => T.sleigh(), null, 30000);
    await until(p, () => T.decor("xmas-tree").length === 1 && T.decor("xmas-tree-under").length === 1, null, 10000);
    assert.equal(await treeStage(p), 3, "finished at once");
    assert.deepEqual(await p.evaluate(() => ["colinde-rewards", "gift-wraps"].map((id) => T.decor(id).length)), [0, 0]);
  }, { mode: "window", cfg: cfg("2026-12-25"), timeout: 90000 });

  h.test("25 Dec, freezing and dry: Santa slips once on the ice (arms out, a wobble), then walks on", async (p) => {
    const r = await p.evaluate(async () => {
      await T.until(() => T.santa(), 20000, 10);
      const st = T.santa().querySelector("img.st");
      let slips = 0, was = false, rot = 0;
      while (T.santa()) {
        const now = st.style.transform === "translateX(-160px)" && !st.getAnimations().length; // frame 5: the slip
        if (now && !was) slips++;
        was = now;
        const m = new DOMMatrix(getComputedStyle(T.santa().querySelector(".sq")).transform);
        rot = Math.max(rot, Math.abs((Math.atan2(m.b, m.a) * 180) / Math.PI));
        await T.sleep(30);
      }
      return { slips, rot: Math.round(rot), family: sfTest.SHOW.run.ctx().family, band: sfTest.SHOW.run.ctx().band };
    });
    assert.deepEqual([r.family, r.band], ["clear", "freezing"]);
    assert.equal(r.slips, 1, "one slip in the pass");
    assert.ok(r.rot >= 4, `a wobble (${r.rot} degrees)`);
  }, { mode: "window", cfg: cfg("2026-12-25", { condition: "sunny", phase: "morning", band: "freezing" }), query: { cols: "1" }, timeout: 90000 }); // full-width tiles: long enough legs to slip on

  h.test("25 Dec at dusk: the tree's lights glow softly", async (p) => {
    await until(p, () => T.decor("xmas-tree").length === 1, null, 10000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="xmas-tree"] .glow').length), 1);
  }, { mode: "window", cfg: cfg("2026-12-25", { condition: "cloudy", phase: "dusk" }), timeout: 60000 });

  h.test("the date moves from 25 to 26 Dec: the day's tree and gifts leave at once", async (p) => {
    await until(p, () => T.decor("xmas-tree").length === 1 && T.decor("xmas-tree-under").length === 1, null, 15000);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-26", condition: "cloudy", phase: "afternoon" }));
    await until(p, () => !T.decor("xmas-tree").length && !T.decor("xmas-tree-under").length, null, 3000);
  }, { mode: "window", cfg: cfg("2026-12-25", { condition: "cloudy", phase: "afternoon" }), timeout: 60000 });
});

describe("craciun-ro: the afterglow, the dancers", () => {
  h.test("26 Dec: Capra and the drummer dance on the cards (the jaw clacks); gift wrappings by the full tree", async (p) => {
    await onCard(p, "capra");
    assert.deepEqual(await ctxOf(p), ["craciun-ro", "after", 0, 0, 1]);
    assert.deepEqual(await names(p).then((n) => n.filter((x) => x !== "note")), ["capra", "drum"]);
    await until(p, () => T.decor("gift-wraps").length === 2 && T.decor("xmas-tree").length === 1, null, 10000);
    assert.equal(await treeStage(p), 3);
    // the jaw: the goat's frame strip steps through the open-mouth frames while it walks or dances
    const frames = await p.evaluate(async () => {
      const seen = new Set(), t0 = performance.now();
      while (performance.now() - t0 < 4000) {
        const st = document.querySelector('#skyfolk-show [data-sf-actor="capra"] img.st');
        if (st) seen.add(Math.round(-new DOMMatrix(getComputedStyle(st).transform).m41 / 44));
        await T.sleep(40);
      }
      return [...seen];
    });
    assert.ok(frames.length >= 2, `the goat moves between frames (${frames})`);
  }, { mode: "window", cfg: cfg("2026-12-26", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("27 Dec: Capra, Ursul and the drummer together", async (p) => {
    await onCard(p, "ursul");
    assert.deepEqual((await names(p)).filter((x) => x !== "note"), ["capra", "drum", "ursul"]);
  }, { mode: "window", cfg: cfg("2026-12-27", { condition: "snowy", phase: "night" }), timeout: 60000 });

  h.test("28 Dec: Ursul and the drummer, no goat; seasonal_preview craciun-ro:after:2 plays it whatever the date", async (p) => {
    await onCard(p, "ursul");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex, c.daysFromDay]; }), ["after", 2, 3]);
    assert.deepEqual((await names(p)).filter((x) => x !== "note"), ["drum", "ursul"]);
  }, { mode: "window", cfg: { seasonal_preview: "craciun-ro:after:2", preview: { condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("26 Dec: after the dance the sleigh is seen once, small and far, heading home", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="sleigh-far"]'), null, 60000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="sleigh"]').length), 0, "not the big one");
  }, { mode: "window", cfg: cfg("2026-12-26", { condition: "cloudy", phase: "afternoon" }), timeout: 90000 });
});

describe("craciun-ro: the beat follows the clock", () => {
  h.test("the date moves past the afterglow mid-sequence: the tree and the wrappings leave at once", async (p) => {
    await until(p, () => T.decor("xmas-tree").length === 1 && T.decor("gift-wraps").length === 2, null, 15000);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-29", condition: "cloudy", phase: "afternoon" }));
    await until(p, () => !T.decor("xmas-tree").length && !T.decor("gift-wraps").length, null, 3000);
  }, { mode: "window", cfg: cfg("2026-12-28", { condition: "cloudy", phase: "afternoon" }), timeout: 60000 });

  h.test("a window running over midnight 24→25 Dec: the next sequence is Christmas Day's, the carollers' rewards gone (fake clock)", async (p) => {
    await until(p, () => T.stage(), null, 8000);
    const before = await p.evaluate(() => { T.run = sfTest.SHOW.run; return [T.run.pick.part, T.run.pick.dayIndex]; });
    assert.deepEqual(before, ["day", 0]);
    await until(p, () => T.decor("colinde-rewards").length > 0, null, 15000);
    await p.clock.fastForward(25000);
    await until(p, () => T.run.pick.dayIndex === 1, null, 60000);
    await until(p, () => !T.decor("colinde-rewards").length, null, 5000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run === T.run && T.run.ctx().dayIndex), 1, "the same window, a new beat");
  }, { mode: "window", clock: "2026-12-24T23:59:35", cfg: { ...ALONE, breaks: true, play_minutes: 2 }, timeout: 120000 });
});

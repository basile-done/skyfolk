// Crăciun's story on the mock dashboard, on its real dates (this show alone,
// so other holidays cannot change it): the fir carried home and the baking in
// the lead-up; on 24 Dec the carollers, rewards on the cards and the tree
// dressed as the day goes on; Moș Crăciun in the night of 24 to 25 Dec; the
// presents opened on Christmas morning; the Steaua from that afternoon to the
// 27th, with little Ștefan; weather touches (the wet star and umbrellas, the
// star's glow, a slip on the ice); the beat follows the date, also across
// midnight within a window. (The bringer, the sleigh, the gifts and the
// looks: santa, sleigh-gifts, looks .test.mjs, which also exercise the shared
// toolkit.)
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

const count = (p, name) => p.evaluate((sel) => document.querySelectorAll(sel).length, ACT(name));

describe("craciun-ro: the lead-up, getting ready", () => {
  h.test("21 Dec: two children carry the fir over the cards; no carollers, no star, no tree", async (p) => {
    await onCard(p, "fir-bringers");
    assert.deepEqual(await ctxOf(p), ["craciun-ro", "lead", 0, 3, 0]);
    assert.deepEqual(await names(p), ["fir-bringers"]);
    assert.equal(await p.evaluate(() => T.decor("xmas-tree").length), 0);
  }, { mode: "window", cfg: cfg("2026-12-21", { condition: "sunny", phase: "afternoon" }), timeout: 60000 });

  h.test("22 Dec: the fir lies on a card; the baker sets a covrig down to cool on a card", async (p) => {
    await until(p, () => T.decor("fir").length === 1, null, 10000);
    await onCard(p, "baker");
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="baker"] img[data-look="tray"]')), true, "the tray in the hands");
    await until(p, () => document.querySelector('[data-sf-decor="colinde-rewards"] [data-reward="covrig"]'), null, 40000);
    assert.equal(await count(p, "steaua"), 0);
  }, { mode: "window", cfg: cfg("2026-12-22", { condition: "cloudy", phase: "morning" }), timeout: 90000 });

  h.test("23 Dec at night: yesterday's covrigi on two cards, a cozonac today, the box of baubles; still no tree", async (p) => {
    await until(p, () => document.querySelectorAll('[data-sf-decor="colinde-rewards"] [data-reward="covrig"]').length === 2, null, 10000);
    await onCard(p, "helper");
    assert.deepEqual(await names(p), ["baker", "helper"]);
    await until(p, () => document.querySelector('[data-sf-decor="colinde-rewards"] [data-reward="cozonac"]'), null, 40000);
    assert.equal(await treeStage(p), null);
  }, { mode: "window", cfg: cfg("2026-12-23", { condition: "clear-night", phase: "night" }), timeout: 90000 });
});

describe("craciun-ro: 24 Dec, the eve", () => {
  h.test("in the morning: three carollers and no star; they sing (notes), a card gets its reward; the tree gets its lights (stage 0 → 1)", async (p) => {
    await onCard(p, "caroller");
    assert.deepEqual(await ctxOf(p), ["craciun-ro", "day", 0, 0, 0]);
    await until(p, () => sfTest.SHOW.run.xmTree && sfTest.SHOW.run.xmTree.data.stage === 1, null, 10000);
    await until(p, (sel) => document.querySelectorAll(sel).length === 3, ACT("caroller"), 15000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="note"]'), null, 30000);
    assert.equal(await count(p, "steaua"), 0, "the star waits for Christmas Day");
    await until(p, () => document.querySelector('[data-sf-decor="colinde-rewards"] [data-reward]'), null, 40000);
  }, { mode: "window", cfg: cfg("2026-12-24", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("at dusk: still the carollers, no Moș Crăciun; the star goes on top of the tree; two cards rewarded earlier", async (p) => {
    await onCard(p, "caroller");
    await until(p, () => sfTest.SHOW.run.xmTree && sfTest.SHOW.run.xmTree.data.stage === 3, null, 10000);
    assert.ok(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="colinde-rewards"] [data-reward]').length >= 2));
    assert.equal(await count(p, "santa"), 0);
  }, { mode: "window", cfg: cfg("2026-12-24", { condition: "snowy", phase: "dusk" }), timeout: 60000 });

  h.test("in the evening: Moș Crăciun by the finished tree, no carollers; the presents lie there once he has passed; the sleigh", async (p) => {
    await santaOnCard(p, 15000);
    assert.equal(await count(p, "caroller"), 0);
    assert.equal(await treeStage(p), 3);
    assert.equal(await p.evaluate(() => T.decor("xmas-tree-under").length), 0, "nothing there before he has been");
    await until(p, () => T.decor("xmas-tree-under").length === 1, null, 40000);
    await until(p, () => T.sleigh(), null, 30000);
  }, { mode: "window", cfg: cfg("2026-12-24", { condition: "cloudy", phase: "night", rising: false }), timeout: 90000 });
});

describe("craciun-ro: 25 Dec", () => {
  h.test("in the small hours, freezing and dry: he passes and slips once on the ice (arms out, a wobble); the presents are there", async (p) => {
    await until(p, () => T.decor("xmas-tree").length === 1 && T.decor("xmas-tree-under").length === 1, null, 10000);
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
  }, { mode: "window", cfg: cfg("2026-12-25", { condition: "clear-night", phase: "night", rising: true, band: "freezing" }), query: { cols: "1" }, timeout: 90000 }); // full-width tiles: long enough legs to slip on

  h.test("in the morning: two children open the presents (the pile goes, papers lie there) and walk on with their toys; no Moș Crăciun", async (p) => {
    await until(p, () => T.decor("xmas-tree-under").length === 1, null, 10000);
    await onCard(p, "caroller");
    assert.equal(await p.evaluate(() => T.decor("gift-wraps").length), 0, "still wrapped");
    await until(p, () => T.decor("gift-wraps").length === 2 && !document.querySelector('[data-sf-decor="xmas-tree-under"] [data-under]'), null, 40000);
    await until(p, () => document.querySelector('#skyfolk-show img[data-look="teddy"]') && document.querySelector('#skyfolk-show img[data-look="ball"]'), null, 5000);
    assert.deepEqual([await count(p, "santa"), await count(p, "steaua")], [0, 0]);
  }, { mode: "window", cfg: cfg("2026-12-25", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("in the afternoon: the Steaua (a small picture in its middle) and a singer; notes; the opened papers; no Moș Crăciun and no sleigh", async (p) => {
    await onCard(p, "steaua");
    assert.equal(await p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="steaua"] img[data-look="steaua"]').src === sfTest.season("craciun-ro").internals.sprites().steaua.url), true, "the star with the small picture in its middle");
    await until(p, () => T.decor("gift-wraps").length === 2 && T.decor("xmas-tree").length === 1, null, 10000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="note"]'), null, 30000);
    assert.deepEqual((await names(p)).filter((x) => x !== "note"), ["singer", "steaua"]);
    assert.equal(await p.evaluate(() => !!T.sleigh()), false);
  }, { mode: "window", cfg: cfg("2026-12-25", { condition: "cloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("in the evening: the star and the tree's lights glow", async (p) => {
    await onCard(p, "steaua");
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="steaua"] .glow')));
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="xmas-tree"] .glow').length), 1);
  }, { mode: "window", cfg: cfg("2026-12-25", { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });
});

describe("craciun-ro: 26 and 27 Dec, the second and third day", () => {
  h.test("26 Dec in the rain: a singer and a drummer with the Steaua, which wears its plastic cover; umbrellas for the free hands; no goat, no bear", async (p) => {
    await onCard(p, "drum");
    assert.deepEqual(await ctxOf(p), ["craciun-ro", "day", 2, 0, 0]);
    assert.deepEqual((await names(p)).filter((x) => x !== "note"), ["drum", "singer", "steaua"]);
    const worn = (name) => p.evaluate((sel) => [...document.querySelectorAll(`${sel} img`)].map((i) => i.dataset.look).filter(Boolean), ACT(name));
    assert.deepEqual(await worn("steaua"), ["steaua"], "the star, no umbrella");
    assert.deepEqual(await worn("singer"), ["umbrella"]);
    assert.equal(await p.evaluate(() => { const I = sfTest.season("craciun-ro").internals; return document.querySelector('#skyfolk-show img[data-look="steaua"]').src === I.sprites().steauaWet.url; }), true);
  }, { mode: "window", cfg: cfg("2026-12-26", { condition: "rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("27 Dec: four children, little Ștefan with the bell; a card gets a cozonac; two cards had theirs; seasonal_preview craciun-ro:day:3 plays it whatever the date", async (p) => {
    await onCard(p, "stefan");
    assert.deepEqual((await names(p)).filter((x) => x !== "note"), ["drum", "singer", "steaua", "stefan"]);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="stefan"] img[data-look="handbell"]')));
    await until(p, () => document.querySelectorAll('[data-sf-decor="colinde-rewards"] [data-reward="cozonac"]').length >= 3, null, 40000);
  }, { mode: "window", cfg: { seasonal_preview: "craciun-ro:day:3", preview: { condition: "snowy", phase: "night" } }, timeout: 90000 });
});

describe("craciun-ro: the beat follows the clock", () => {
  h.test("the date moves past the last day mid-sequence: the tree and the cards' things leave at once", async (p) => {
    await until(p, () => T.decor("xmas-tree").length === 1 && T.decor("colinde-rewards").length >= 2, null, 15000);
    await p.evaluate(() => wb.setPreview({ date: "2026-12-28", condition: "cloudy", phase: "afternoon" }));
    await until(p, () => !T.decor("xmas-tree").length && !T.decor("colinde-rewards").length, null, 3000);
  }, { mode: "window", cfg: cfg("2026-12-27", { condition: "cloudy", phase: "afternoon" }), timeout: 60000 });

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

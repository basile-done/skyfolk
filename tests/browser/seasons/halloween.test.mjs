// Halloween's story on the mock dashboard: the jack-o'-lanterns (a card
// decoration whose pumpkins go plain → carved → lit, slumped the morning
// after), the paper bats and cobwebs on the porches, the child carving and
// decorating in the lead-up, the parade by day, the trick-or-treaters from
// dusk, the cat and the bats in the small hours, the pair counting sweets on
// 1 November. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "halloween";
// The frames of a cardSpots decoration's pictures now, and whether each stands on a card top.
const spots = (p, id) => p.evaluate((id) => T.decor(id).map((b) => {
  const pic = b.querySelector("[data-spot]"), img = pic.querySelector("img"), r = __rect(pic), x = r.left + r.width / 2;
  const frame = Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(img.style.transform)[1]) / parseFloat(pic.style.width));
  return { frame, glow: !!b.querySelector(".glow"), onCard: T.cards().some((c) => r.bottom >= c.t && r.bottom <= c.t + 6 && x >= c.l && x <= c.r) };
}), id);
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const seen = (p, name, ms = 15000) => until(p, (s) => document.querySelector(s), actor(name), ms);
const cfg = (part, condition, phase, rising) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...(rising != null ? { rising } : {}) } });

describe("halloween", () => {
  h.test("29 Oct by day: plain pumpkins on the cards, carved as the child walks past", async (p) => {
    await until(p, () => T.decor("lanterns").length >= 2, null, 12000);
    const start = await spots(p, "lanterns");
    assert.ok(start.every((s) => s.frame === 0), `plain pumpkins: ${JSON.stringify(start)}`);
    await p.waitForTimeout(1200); // their drop-in
    assert.ok((await spots(p, "lanterns")).every((s) => s.onCard), "on card tops");
    await seen(p, "kid");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.daysToDay]; }), ["lead", 2]);
    for (let n = 0; n < 90 && !(await spots(p, "lanterns")).some((s) => s.frame === 1); n++) await p.waitForTimeout(500);
    assert.ok((await spots(p, "lanterns")).some((s) => s.frame === 1), "a pumpkin is carved");
    assert.ok((await spots(p, "lanterns")).every((s) => !s.glow), "no candle by day");
  }, { mode: "window", cfg: cfg("lead", "sunny", "afternoon"), timeout: 90000 });

  h.test("30 Oct in wind: cobwebs up, the child hangs the paper bats", async (p) => {
    await until(p, () => T.decor("bats").length >= 1 && T.decor("webs").length >= 1, null, 12000);
    assert.ok((await spots(p, "bats")).every((s) => s.frame === 0), "bare strings first");
    await seen(p, "kid");
    for (let n = 0; n < 90 && !(await spots(p, "bats")).some((s) => s.frame === 1); n++) await p.waitForTimeout(500);
    assert.ok((await spots(p, "bats")).some((s) => s.frame === 1), "a string hung with bats");
    assert.ok(await p.evaluate(() => T.decor("bats").some((b) => b.querySelector("[data-spot]").firstChild.getAnimations().length > 0)), "they sway");
  }, { mode: "window", cfg: cfg("lead:1", "windy", "morning"), timeout: 90000 });

  h.test("31 Oct at dusk in rain: the jack-o'-lanterns glow steady; the ghost leads two others under umbrellas", async (p) => {
    await until(p, () => T.decor("lanterns").length >= 2, null, 12000);
    const l = await spots(p, "lanterns");
    assert.ok(l.every((s) => s.frame === 2 && s.glow), `lit: ${JSON.stringify(l)}`);
    assert.ok(await p.evaluate(() => T.decor("lanterns").every((b) => [...b.querySelectorAll(".glow")].every((g) => getComputedStyle(g).animationName === "none"))), "the glow does not breathe or flicker");
    await seen(p, "ghost");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase, c.family]; }), ["day", "dusk", "rain"]);
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="umbrella"]'), actor("ghost")));
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="witch"],#skyfolk-show [data-sf-actor="skeleton"],#skyfolk-show [data-sf-actor="pumpkin-kid"],#skyfolk-show [data-sf-actor="cat-kid"]').length >= 2, null, 5000);
  }, { mode: "window", cfg: cfg("day", "rainy", "dusk"), timeout: 60000 });

  h.test("31 Oct in the afternoon: a parade of four costumes, the pumpkins carved and dark", async (p) => {
    await until(p, () => T.decor("lanterns").length >= 2, null, 12000);
    assert.ok((await spots(p, "lanterns")).every((s) => s.frame === 1 && !s.glow));
    await seen(p, "ghost");
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor]:not([data-sf-actor="ghost"])').length >= 3, null, 5000);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 60000 });

  h.test("31 Oct in the small hours: the black cat on the porches, bats across the sky", async (p) => {
    await seen(p, "cat");
    await seen(p, "bat", 20000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("bat")), true, "fixed to the screen");
    assert.equal(await p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="ghost"]')), null, "the children are home");
  }, { mode: "window", cfg: cfg("day", "clear-night", "night", true), timeout: 60000 });

  h.test("1 Nov: slumped pumpkins, wrappers, the pair counting sweets", async (p) => {
    await until(p, () => T.decor("pair").length && T.decor("wrappers").length && T.decor("lanterns").length, null, 12000);
    assert.ok((await spots(p, "lanterns")).every((s) => s.frame === 3 && !s.glow));
    assert.ok(await p.evaluate(() => T.decor("pair")[0].querySelector("img").getAnimations().length > 0), "counting and swapping");
  }, { mode: "window", cfg: cfg("after", "snowy", "morning"), timeout: 60000 });

  h.test("on its real dates (30 Oct is the second lead-up day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-10-30" } } });
});

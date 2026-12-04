// Halloween's story on the mock dashboard: the jack-o'-lanterns (a card
// decoration whose pumpkins go plain → carved → lit, slumped the morning
// after), the paper bats and cobwebs on the porches, the child carving and
// decorating in the lead-up, the parade by day, the trick-or-treaters from
// dusk, the cat and the bats in Halloween's late night (the small hours of
// 1 November), the pair counting sweets on 1 November. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "halloween-us";
// The frames of a cardSpots decoration's pictures now, and whether each stands on a card top.
const spots = (p, id) => p.evaluate((id) => T.decor(id).map((b) => {
  const pic = b.querySelector("[data-spot]"), img = pic.querySelector("img"), r = __rect(pic), x = r.left + r.width / 2;
  const frame = Math.round(-parseFloat(/translateX\((-?[\d.]+)px\)/.exec(img.style.transform)[1]) / parseFloat(pic.style.width));
  return { frame, glow: !!b.querySelector(".glow"), onCard: T.cards().some((c) => r.bottom >= c.t && r.bottom <= c.t + 6 && x >= c.l && x <= c.r) };
}), id);
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const seen = (p, name, ms = 15000) => until(p, (s) => document.querySelector(s), actor(name), ms);
const COSTUMED = ["witch", "skeleton", "pumpkin-kid", "cat-kid"].map((n) => `#skyfolk-show [data-sf-actor="${n}"]`).join(",");
const cfg = (part, condition, phase, rising) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...(rising != null ? { rising } : {}) } });

describe("halloween-us", () => {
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

  h.test("29 Oct at dusk: carved pumpkins, dark, lit as the child passes (the glow comes up)", async (p) => {
    await until(p, () => T.decor("lanterns").length >= 2, null, 12000);
    const start = await spots(p, "lanterns");
    assert.ok(start.every((s) => s.frame === 1 && !s.glow), `carved and dark: ${JSON.stringify(start)}`);
    await seen(p, "kid");
    for (let n = 0; n < 90 && !(await spots(p, "lanterns")).some((s) => s.frame === 2); n++) await p.waitForTimeout(500);
    const lit = (await spots(p, "lanterns")).filter((s) => s.frame === 2);
    assert.ok(lit.length >= 1 && lit.every((s) => s.glow), "a lantern lit, with its glow");
  }, { mode: "window", cfg: cfg("lead", "clear-night", "dusk"), timeout: 90000 });

  h.test("30 Oct in wind: cobwebs up, the child hangs the paper bats; only the bats swing", async (p) => {
    await until(p, () => T.decor("bats").length >= 1 && T.decor("webs").length >= 1, null, 12000);
    assert.ok((await spots(p, "bats")).every((s) => s.frame === 0), "bare strings first");
    await seen(p, "kid");
    for (let n = 0; n < 90 && !(await spots(p, "bats")).some((s) => s.frame === 1); n++) await p.waitForTimeout(500);
    assert.ok((await spots(p, "bats")).some((s) => s.frame === 1), "a string hung with bats");
    await p.waitForTimeout(800);
    const sw = await p.evaluate(() => T.decor("bats").map((b) => ({ bats: [...b.querySelectorAll("[data-bat]")].map((e) => e.getAnimations().length), stakes: b.querySelector("[data-spot]").getAnimations().length })));
    assert.ok(sw.some((b) => b.bats.length === 3 && b.bats.every((n) => n > 0)), `three bats swinging: ${JSON.stringify(sw)}`);
    assert.ok(sw.every((b) => b.stakes === 0), "the stakes stand still");
  }, { mode: "window", cfg: cfg("lead:1", "windy", "morning"), timeout: 90000 });

  h.test("31 Oct at dusk in rain: the jack-o'-lanterns glow; the ghost leads two others under umbrellas, sweets at the doors", async (p) => {
    await until(p, () => T.decor("lanterns").length >= 2, null, 12000);
    const l = await spots(p, "lanterns");
    assert.ok(l.every((s) => s.frame === 2 && s.glow), `lit: ${JSON.stringify(l)}`);
    const anims = await p.evaluate(() => T.decor("lanterns").flatMap((b) => [...b.querySelectorAll(".glow")].map((g) => { const cs = getComputedStyle(g); return [cs.animationName, parseFloat(cs.animationDuration), cs.animationTimingFunction]; })));
    assert.ok(anims.every(([name, s, ease]) => name === "none" || (s >= 2 && !/steps/.test(ease))), `a slow breath at most, never a blink: ${JSON.stringify(anims)}`);
    await seen(p, "ghost");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase, c.family]; }), ["day", "dusk", "rain"]);
    assert.ok(await p.evaluate((s) => !!document.querySelector(s + ' img[data-look="umbrella"]'), actor("ghost")));
    await until(p, (s) => document.querySelectorAll(s).length >= 2, COSTUMED, 5000);
    await until(p, () => document.querySelector('#skyfolk-decor [data-sf-decor="lanterns"] .pt'), null, 30000); // sweets into a bucket at a lantern
  }, { mode: "window", cfg: cfg("day", "rainy", "dusk"), timeout: 60000 });

  h.test("31 Oct in the afternoon: a parade of four costumes, the pumpkins carved and dark", async (p) => {
    await until(p, () => T.decor("lanterns").length >= 2, null, 12000);
    assert.ok((await spots(p, "lanterns")).every((s) => s.frame === 1 && !s.glow));
    await seen(p, "ghost");
    await until(p, (s) => document.querySelectorAll(s).length >= 3, COSTUMED, 5000);
  }, { mode: "window", cfg: cfg("day", "sunny", "afternoon"), timeout: 60000 });

  h.test("Halloween's late night (the small hours of 1 Nov): lit porches, the black cat, bats across the sky", async (p) => {
    await until(p, () => T.decor("lanterns").length >= 2 && T.decor("bats").length >= 1, null, 12000);
    assert.ok((await spots(p, "lanterns")).every((s) => s.frame === 2 && s.glow), "still lit");
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase, c.rising]; }), ["after", "night", true]);
    await seen(p, "cat");
    await seen(p, "bat", 20000);
    assert.equal(await p.evaluate((s) => document.querySelector(s).hasAttribute("data-sf-fixed"), actor("bat")), true, "fixed to the screen");
    assert.equal(await p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="ghost"]')), null, "the children are home");
    assert.equal(await p.evaluate(() => T.decor("pair").length + T.decor("wrappers").length), 0, "no sweets counted yet");
  }, { mode: "window", cfg: cfg("after", "clear-night", "night", true), timeout: 60000 });

  h.test("1 Nov in snow: slumped pumpkins, wrappers, the pair counting sweets under their umbrella", async (p) => {
    await until(p, () => T.decor("pair").length && T.decor("wrappers").length && T.decor("lanterns").length, null, 12000);
    assert.ok((await spots(p, "lanterns")).every((s) => s.frame === 3 && !s.glow));
    assert.equal(await p.evaluate(() => T.decor("bats").length + T.decor("webs").length), 0, "the bats and cobwebs are down");
    assert.ok(await p.evaluate(() => T.decor("pair")[0].querySelector("img").getAnimations().length === 1), "counting and swapping");
    assert.equal(await p.evaluate(() => T.decor("pair")[0].querySelector("[data-spot]").dataset.look), "umbrella");
  }, { mode: "window", cfg: cfg("after", "snowy", "morning"), timeout: 60000 });

  h.test("1 Nov in the evening: the pair has gone in; the black cat walks past the slumped pumpkins", async (p) => {
    await until(p, () => T.decor("lanterns").length >= 2, null, 12000);
    assert.ok((await spots(p, "lanterns")).every((s) => s.frame === 3 && !s.glow));
    await seen(p, "cat");
    assert.equal(await p.evaluate(() => T.decor("pair").length), 0);
    assert.equal(await p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="bat"]')), null, "no bats tonight");
  }, { mode: "window", cfg: cfg("after", "clear-night", "night", false), timeout: 60000 });

  h.test("on its real dates (30 Oct is the second lead-up day)", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.daysToDay]; }), [ID, "lead", 1, 1]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-10-30" } } });
});

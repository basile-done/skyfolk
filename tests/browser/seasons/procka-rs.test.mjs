// Pročka on the mock dashboard: what each part of the day shows, the drum's
// ribbons, the torches, the narrow card and the walk without a card.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "procka-rs";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-14", temperature: 7, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 180000 };
// A recorder, every 100 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5;
    const on = [...root.querySelectorAll("[data-sf-actor]")].filter(seen);
    const gate = document.querySelector('[data-sf-decor="pr-gates"] [data-gate]');
    __rec.push({
      who: on.map((a) => a.dataset.sfActor), gate: gate ? gate.dataset.gate : null,
      deck: root.querySelectorAll('[data-look^="deck-"]').length, rings: root.querySelectorAll('[data-pr="ring"]').length,
      stuck: on.filter((a) => a.dataset.sfActor === "stuck").length, breath: root.querySelectorAll('[data-pr="breath"]').length,
      umbrella: !!root.querySelector('[data-look="umbrella"]'), snow: root.querySelectorAll('[data-look="snow"]').length,
    });
  }, 100);
});
const seen = async (p, ok, ms = 60000) => { await install(p); await until(p, ok, null, ms); return p.evaluate(() => __rec); };

describe("Pročka", () => {
  h.test("morning: the party with the banner, the bride and the horned lads, then a stop", async (p) => {
    await seen(p, () => __rec.some((s) => ["standard", "goat", "bride", "buff"].every((k) => s.who.includes(k))));
    await until(p, () => __rec.some((s) => s.who.includes("drummer") && s.who.length <= 2), null, 60000);
    const r = await p.evaluate(() => __rec);
    assert.ok(r.every((s) => !s.umbrella && s.gate === null && s.who.length <= 7));
  }, { ...view, cfg: cfg() });
  h.test("afternoon: the two old people deck the drum, then the round dance", async (p) => {
    await seen(p, () => __rec.some((s) => s.deck >= 7 && s.who.includes("man") && s.who.includes("woman")), 80000);
    await until(p, () => __rec.some((s) => ["man", "woman", "bride", "goat", "buff", "drummer"].every((k) => s.who.includes(k)) && (s.gate === null || s.gate === "none")), null, 80000);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });
  h.test("dusk: two torches turn in two rings, then four torches go into the bucket", async (p) => {
    await seen(p, () => __rec.some((s) => s.rings === 2), 80000);
    await until(p, () => __rec.some((s) => s.who.includes("bucket") && s.stuck === 4), null, 90000);
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false }) });
  h.test("night: the hen held over the post, then the drum goes home", async (p) => {
    await seen(p, () => __rec.some((s) => ["man", "woman", "hen"].every((k) => s.who.includes(k))));
    await until(p, () => __rec.some((s) => s.who.includes("window") && s.who.includes("drummer") && s.who.includes("buff") && s.deck === 7), null, 90000);
  }, { ...view, cfg: cfg({ phase: "night", rising: false }) });
  h.test("small hours: a hen and a mask on the post, nobody else", async (p) => {
    const r = await seen(p, () => __rec.some((s) => s.gate === "rest" && s.who.includes("hen")));
    assert.ok(r.every((s) => s.who.every((k) => k === "hen")));
  }, { ...view, cfg: cfg({ phase: "night" }) });
  h.test("dawn: the lad comes and goes through the gate", async (p) => {
    await seen(p, () => __rec.some((s) => s.who.includes("fence") && s.who.includes("buff")), 60000);
  }, { ...view, cfg: cfg({ phase: "dawn" }) });
  h.test("frost: breath at the mouths", async (p) => {
    await seen(p, () => __rec.some((s) => s.breath > 0));
  }, { ...view, cfg: cfg({ band: "freezing", temperature: -5 }) });
  h.test("dusk in snow and frost: two rings, snow on the figures, breath", async (p) => {
    await seen(p, () => __rec.some((s) => s.rings === 2 && s.snow > 0 && s.breath > 0), 80000);
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false, condition: "snowy", band: "freezing", temperature: -3 }) });
});

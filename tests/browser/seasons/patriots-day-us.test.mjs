// Patriots' Day on the mock dashboard: each review line's scene and what it shows. Scrolling, dialogs, reduced motion
// and teardown: the conformance suites; a scene stopped halfway is tested here too.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE, assertNoErrors } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "patriots-day-us";
const cfg = (date, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${date.endsWith("18") ? "lead" : "day"}`, preview: { date, temperature: 9, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
const MON = "2027-04-19", SUN = "2027-04-18";
// A recorder, every 100 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (e) => +getComputedStyle(e).opacity > 0.5;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, pose: a.dataset.pose || "", sheet: a.dataset.sheet || "", x: r.left, y: r.bottom, w: r.width, got: a.dataset.got, cup: a.dataset.cup, pour: a.dataset.pour, beside: a.dataset.beside, step: a.dataset.step };
    });
    const d = document.querySelector('[data-sf-decor="pd-stage"]');
    const q = (s) => (d ? [...d.querySelectorAll(s)] : []);
    __rec.push({
      actors, doors: q('[data-pd="door"]').map((e) => e.dataset.open).join(""), light: q('[data-pd="dawn"]')[0]?.dataset.light, grass: q('[data-pd="grass"]')[0]?.dataset.grass,
      roof: q('[data-pd="roof"]').length, hung: q('[data-pd="hung"]').length, puddles: q('[data-pd="puddle"]').length, pavement: q('[data-pd="pavement"]').length, church: q('[data-pd="church"]').length, deck: q('[data-pd="deck"]').length,
      shine: root.querySelectorAll('[data-pd="shine"]').length, flames: root.querySelectorAll('[data-pd="flame"]').length, umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const of = (s, n) => s.actors.filter((a) => a.n === n);
const has = (s, n, pose) => of(s, n).some((a) => a.pose === pose);
const seen = async (p, test, ms = 60000) => { await until(p, `__rec.some(${test})`, null, ms); };
const rec = (p) => p.evaluate(() => __rec);
const run = (name, date, wx, body) => h.test(name, async (p) => {
  await install(p);
  await body(p);
  const r = await rec(p);
  assert.ok(r.every((s) => !s.umbrella), "no umbrella anywhere");
  assertNoErrors(p);
}, { ...view, cfg: cfg(date, wx) });

describe("Patriots' Day", () => {
  run("the rider calls, doors open, a young man comes out; then pancakes", MON, {}, async (p) => {
    await seen(p, `(s) => s.doors === "110" && s.actors.some((a) => a.n === "rider") && s.actors.some((a) => a.n === "father") && s.actors.some((a) => a.n === "old")`);
    await seen(p, `(s) => s.doors === "111" && s.actors.some((a) => a.n === "young" && a.pose === "salute" && /_night_/.test(a.sheet))`);
    await seen(p, `(s) => s.actors.some((a) => a.n === "young" && a.pose === "yawn")`);
    await seen(p, `(s) => s.actors.some((a) => a.n === "girl" && a.pose === "plate3")`, 90000);
    await seen(p, `(s) => s.actors.some((a) => a.n === "old" && a.pose === "awake")`);
  });
  run("runners: a cup in passing, the grey one walks beside the old woman", MON, { phase: "afternoon", rising: false }, async (p) => {
    await seen(p, `(s) => s.actors.some((a) => a.n === "runner" && a.cup)`);
    await seen(p, `(s) => s.actors.some((a) => a.n === "basket" && a.got)`);
    await seen(p, `(s) => s.actors.some((a) => a.n === "old" && a.beside) && s.actors.some((a) => a.n === "greyrunner")`);
    const r = await rec(p);
    assert.ok(r.every((s) => of(s, "basket").length <= 1));
  });
  run("dawn: the yawns go down the row, hats off at the far end, the light grows", MON, { phase: "dawn" }, async (p) => {
    await seen(p, `(s) => s.actors.filter((a) => a.n === "reenactor").length === 4 && s.actors.some((a) => a.n === "young" && a.pose === "yawn") && s.light === "0"`);
    await seen(p, `(s) => s.actors.some((a) => a.n === "old" && a.pose === "yawn")`);
    await seen(p, `(s) => s.actors.some((a) => a.n === "pair" && a.pose === "yawnUp")`);
    await seen(p, `(s) => s.actors.filter((a) => a.n === "reenactor" && a.pose === "off").length === 4 && s.light === "1"`);
  });
  run("dusk: four lanterns on the bridge, lights on the water, a head on an arm", MON, { phase: "dusk", rising: false, condition: "partlycloudy" }, async (p) => {
    await seen(p, `(s) => s.deck > 10 && s.flames === 4 && s.shine === 4 && s.actors.some((a) => a.n === "girl" && a.pose === "resthead")`);
  });
  run("Sunday dusk: one lantern, then two; two fingers", SUN, { phase: "dusk", rising: false }, async (p) => {
    await seen(p, `(s) => s.church === 1 && s.hung === 1 && s.actors.some((a) => a.n === "father" && a.pose === "one")`);
    await seen(p, `(s) => s.hung === 2 && s.actors.some((a) => a.n === "girl" && a.pose === "two")`);
    // the next scene: both hang while father and girl are gone and from its first frame
    await seen(p, `(s) => s.hung === 2 && !s.actors.length`);
    await until(p, `__rec.some((s, i) => i && s.actors.some((a) => a.n === "father" && a.pose === "stand") && __rec.slice(0, i).some((e) => e.hung === 2 && !e.actors.length))`, null, 60000);
    const r = await rec(p), first = r.findIndex((s) => s.hung === 2);
    assert.ok(r.slice(first).every((s) => !s.church || s.hung === 2), "hung lanterns stay as long as the church");
  });
  run("Sunday afternoon: fife and drum, and the girl gets into step", SUN, { phase: "afternoon", rising: false }, async (p) => {
    await seen(p, `(s) => s.actors.some((a) => a.n === "fifer") && s.actors.some((a) => a.n === "drummer") && s.pavement === 1 && s.actors.some((a) => a.n === "girl" && a.step === "in")`);
  });
  run("Sunday morning: a lantern between two faces", SUN, {}, async (p) => {
    await seen(p, `(s) => s.church === 1 && s.actors.some((a) => a.n === "girl" && a.pose === "peer") && s.actors.some((a) => a.n === "old" && a.pose === "peer") && s.actors.some((a) => a.n === "lamp2")`);
  });
  run("rain at dawn: hoods", MON, { phase: "dawn", condition: "rainy" }, async (p) => {
    await seen(p, `(s) => s.actors.some((a) => a.n === "young" && /_wet_/.test(a.sheet))`);
  });
  run("storm at dusk: lanterns close to the coat", MON, { phase: "dusk", rising: false, condition: "lightning-rainy" }, async (p) => {
    await seen(p, `(s) => s.actors.some((a) => a.n === "father" && a.pose === "Cst")`);
  });
  run("frost at dawn", MON, { phase: "dawn", temperature: -3 }, async (p) => {
    await seen(p, `(s) => s.grass === "frost" && s.actors.some((a) => a.n === "young")`);
  });
  run("rain in the afternoon: puddles on the runners' way", MON, { phase: "afternoon", rising: false, condition: "rainy" }, async (p) => {
    await seen(p, `(s) => s.puddles === 4 && s.actors.some((a) => a.n === "runner")`);
  });
  run("snow in the afternoon", MON, { phase: "afternoon", rising: false, condition: "snowy", temperature: -3 }, async (p) => {
    await seen(p, `(s) => s.actors.some((a) => a.n === "runner")`);
  });
  run("27 degrees: water over a head, two baskets", MON, { phase: "afternoon", rising: false, temperature: 27 }, async (p) => {
    await seen(p, `(s) => s.actors.filter((a) => a.n === "basket").length === 2`);
    await seen(p, `(s) => s.actors.some((a) => a.pour)`);
  });
  h.test("no wide card: the rider along the bottom", async (p) => {
    await install(p);
    await seen(p, `(s) => s.actors.some((a) => a.n === "rider" && a.y > innerHeight - 12)`);
    assertNoErrors(p);
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg(MON, {}) });
  h.test("stopped halfway: no error", async (p) => {
    await install(p);
    await seen(p, `(s) => s.actors.some((a) => a.n === "rider")`);
    await p.waitForTimeout(1500);
    await p.evaluate(() => window.dispatchEvent(new Event("scroll")));
    await p.waitForTimeout(3000);
    assertNoErrors(p);
  }, { ...view, cfg: cfg(MON, {}) });
});

// Kräftskiva on the mock dashboard: each review line that a program can see.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "kraftskiva-se";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-08-04", temperature: 18, condition: "partlycloudy", phase: "dusk", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// What is on screen, sampled every 100 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const all = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
    const one = (n) => all(n)[0];
    const people = ["cook", "exact", "happy", "new"].filter((n) => one(n));
    const of = (n, k) => (one(n) ? one(n).dataset[k] : null);
    __rec.push({
      people, pose: Object.fromEntries(people.map((n) => [n, of(n, "pose")])),
      x: Object.fromEntries(people.map((n) => [n, one(n).getBoundingClientRect().left])),
      outfit: [...new Set(people.map((n) => of(n, "outfit")))],
      hats: root.querySelectorAll('[data-look="hat"]').length, umbrella: !!root.querySelector('[data-look="umbrella"]'),
      dish: of("dish", "f"), laid: of("table", "laid"), flags: of("table", "flags"), canopy: !!one("canopy"), pot: !!one("pot"), rule: !!one("rule"),
      plates: all("plate").map((a) => +a.dataset.f), stack: of("stack", "n"),
      claw: !!root.querySelector('[data-ks="flying-claw"]'), flyingHat: !!root.querySelector('[data-ks="flying-hat"]'),
      note: !!root.querySelector(".ks-note"), sneeze: !!root.querySelector(".ks-sneeze"), breath: !!root.querySelector(".ks-breath"),
      garden: !!document.querySelector('[data-sf-decor="kk-garden"] [data-ks="bush"]'), hung: !!document.querySelector('[data-ks="hung-hat"]'),
      names: [...new Set([...root.querySelectorAll("[data-sf-actor]")].map((a) => a.dataset.sfActor))],
    });
  }, 100);
});
const seen = async (p, ok, ms = 60000) => { await until(p, `__rec.some(${ok})`, null, ms); };
const rec = (p) => p.evaluate(() => __rec);

describe("Kräftskiva", () => {
  h.test("dusk: the party's five beats (lines 1 to 4, 16)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.people.length === 4 && s.hats === 4 && s.dish === '8' && s.laid === '1'");
    await seen(p, "(s) => s.claw");
    await seen(p, "(s) => s.plates.includes(7) && s.plates.some((f) => f >= 1 && f <= 3)");
    await seen(p, "(s) => s.pose.happy && s.pose.happy.startsWith('blind') && s.note");
    const r = await rec(p);
    assert.ok(r.some((s) => s.pose.new === "wow"), "her eyes wide");
    assert.ok(r.every((s) => !s.umbrella && s.names.every((n) => ["cook", "exact", "happy", "new", "table", "dish", "plate"].includes(n))), "no lantern, no umbrella");
  }, { ...view, cfg: cfg() });
  h.test("afternoon: the dish is filled with the spoon, two flags, dill, the claw tucked (line 5)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.cook === 'tip' && s.pot && s.flags === 'up'");
    await seen(p, "(s) => s.dish === '6'");
    await seen(p, "(s) => s.dish === '7' && s.pose.exact === 'tuck'");
    assert.ok((await rec(p)).every((s) => s.hats === 0));
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false, condition: "sunny" }) });
  h.test("morning: a sneeze behind the dill, the table bare (line 6)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.cook === 'sneeze' && s.sneeze && s.laid === '0'");
    await seen(p, "(s) => s.pose.cook === 'smell'");
  }, { ...view, cfg: cfg({ phase: "morning", rising: true, condition: "sunny" }) });
  h.test("small hours: the folding rule at the bare table (line 8)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.exact === 'measure' && s.rule && s.laid === '0'");
    await seen(p, "(s) => s.pose.exact === 'writeA' && !s.rule");
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: true }) });
  h.test("night: three parties, then clear: asleep behind the biggest heap, the hat set straight (line 7)", async (p) => {
    await install(p);
    // one window after another until the clearing up has come
    await p.evaluate(() => {
      (async () => {
        for (let i = 0; i < 8 && !__rec.some((s) => s.stack === "3"); i++) {
          await wb.playSeasonal("kraftskiva-se:day");
          await new Promise((r) => setTimeout(r, 1000));
        }
      })();
    });
    await seen(p, "(s) => s.pose.new === 'sleepSlip' && s.plates.includes(8)", 200000);
    await seen(p, "(s) => s.pose.exact === 'reachHi' && s.pose.new === 'sleep'");
    await seen(p, "(s) => s.stack === '3'");
  }, { ...view, timeout: 300000, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }) });
  h.test("the last light in the afternoon: lay, then the party (line 9)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.cook === 'tip'");
    await seen(p, "(s) => s.people.length === 4 && s.hats === 4", 90000);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false, last_phase: "afternoon" }) });
  h.test("rain: a canopy, no umbrella (line 10)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.canopy && s.people.length === 4");
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ condition: "rainy" }) });
  h.test("fog: the heap on its table first, the people after", async (p) => {
    await install(p);
    await seen(p, "(s) => s.dish === '8' && s.laid === '1' && s.people.length === 0");
    await seen(p, "(s) => s.people.length === 4");
  }, { ...view, cfg: cfg({ condition: "fog" }) });
  h.test("storm: before the first twist a hand on every hat, the flags flat (line 11)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.flags === 'flat' && s.people.length === 4 && s.people.every((n) => ['hatHold', 'hatC'].includes(s.pose[n]))");
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("27 degrees: a hat used as a fan (line 12)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.pose.happy === 'fanA' && s.outfit.includes('rolled')");
  }, { ...view, cfg: cfg({ temperature: 27 }) });
  h.test("snow, -2 degrees: coats and mittens under the bibs, breath (line 13)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.outfit[0] === 'mitt' && s.canopy && s.breath");
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });
  h.test("a 230 px card: three guests (line 14)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.people.length === 3 && s.laid === '1'");
    assert.ok((await rec(p)).every((s) => !s.people.includes("cook")));
  }, { ...view, viewport: { width: 500, height: 844 }, query: { cols: "2", stack: "0" }, cfg: cfg() });
  h.test("no wide card: three in hats along the bottom (line 15)", async (p) => {
    await install(p);
    await seen(p, "(s) => s.people.length === 3 && s.hats === 3 && s.pose.new === 'holdUp' && s.pose.exact === 'holdUp'");
    assert.ok((await rec(p)).every((s) => !s.garden));
  }, { ...view, query: { cols: "4", stack: "0" }, cfg: cfg() });
});

// Lilanje on the mock dashboard: the yard's scenes of the four days, the fire
// of the 11th with its two turns, the weather's changes, narrow cards and a
// screen with no wide card. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lilanje-rs";
const DAY = { 9: "lead", 10: "lead:1", 11: "day", 12: "after" };
const cfg = (date, wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${DAY[date]}`, preview: { date: `2027-07-${String(date).padStart(2, "0")}`, temperature: 20, condition: "partlycloudy", phase: "dusk", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 240000 };
const morning = { phase: "morning", rising: true, condition: "sunny" };
const night = { phase: "night", condition: "clear-night" };
// A recorder, every 100 ms: who and what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const all = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
    const who = all.map((a) => {
      const r = a.getBoundingClientRect(), it = [...a.querySelectorAll("[data-ll-state]")];
      return { n: a.dataset.sfActor, x: r.left + r.width / 2, l: r.left, r: r.right, b: r.bottom, reach: a.dataset.sfReach || "", it: it.map((e) => e.dataset.llState), tf: a.innerHTML.length };
    }).filter((a) => a.r > 0 && a.l < innerWidth);
    const set = (s) => [...document.querySelectorAll(`[data-sf-decor="ll-set"] ${s}`)];
    __rec.push({
      who, eaves: set("[data-eave]").length, burnt: set("[data-burnt]").length, leaning: set('[data-k="leaning"]').length, shed: set('[data-k="shed"]').length,
      umbrella: !!document.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const names = (s) => s.who.map((a) => a.n);
const count = (s, n) => s.who.filter((a) => a.n === n).length;
const lit = (s) => s.who.filter((a) => a.it.includes("lit"));
const ready = async (p) => { await install(p); };
// wait for a sample that holds
const seen = (p, src, arg = null, ms = 150000) => until(p, new Function("a", `return __rec.some(${src})`), arg, ms);

describe("Lilanje", () => {
  h.test("11 July dusk: light, three flames; then the run with two cows, the smallest in front on the way back", async (p) => {
    await ready(p);
    await seen(p, "(s) => s.who.filter((a) => a.it.includes('lit')).length === 3");
    await seen(p, "(s) => s.who.filter((a) => a.n === 'cow').length === 2 && s.who.filter((a) => a.it.includes('lit')).length === 3");
    await seen(p, "(s, i) => { const l = s.who.find((a) => a.n === 'little'), o = s.who.filter((a) => a.n === 'boy' || a.n === 'sis'), t = __rec[i - 5] && __rec[i - 5].who.find((a) => a.n === 'little'); return l && t && o.length === 2 && l.x < t.x && o.every((a) => a.x > l.x + 40); }");
    const r = await rec(p);
    for (const s of r) {
      const carriers = ["boy", "sis", "little"].map((n) => s.who.find((a) => a.n === n && a.it.includes("lit"))).filter(Boolean);
      if (count(s, "cow") === 2 && carriers.length === 3) {
        const xs = carriers.map((a) => a.x).sort((a, b) => a - b);
        assert.ok(xs[1] - xs[0] >= 36 && xs[2] - xs[1] >= 36, `the carriers stand apart: ${xs}`);
      }
      assert.ok(!(count(s, "cow") && count(s, "dog")), "no dog on the run");
    }
    // a person comes onto the card standing on its top edge
    const y = Math.max(...r.flatMap((s) => s.who.filter((a) => a.n === "boy").map((a) => a.b)));
    const feet = r.flatMap((s) => s.who.filter((a) => ["boy", "little", "sis", "grandpa"].includes(a.n)).map((a) => a.b));
    assert.ok(feet.every((b) => Math.abs(b - y) <= 4), `feet on one edge: ${Math.min(...feet)} ${y}`);
    assert.ok(r.every((s) => s.who.filter((a) => ["boy", "little", "sis", "grandpa", "grandma"].includes(a.n)).every((a) => a.reach)), "reach declared");
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg(11) });

  h.test("11 July night: dancers at the big fire, the old man laughs; then one small flame and four faces", async (p) => {
    await ready(p);
    await seen(p, "(s) => ['grandma','man','sis','grandpa','boy','little'].every((n) => s.who.some((a) => a.n === n)) && s.who.some((a) => a.n === 'bigfire')");
    await seen(p, "(s) => s.who.some((a) => a.n === 'little' && a.it.includes('low')) && s.who.some((a) => a.n === 'boy' && a.it.includes('out')) && ['sis','grandpa'].every((n) => s.who.some((a) => a.n === n))");
    assert.ok((await rec(p)).every((s) => count(s, "dog") === 0));
  }, { ...view, cfg: cfg(11, night) });

  h.test("small hours of the 11th: three lilas under the eaves, one by the door, the dog", async (p) => {
    await ready(p);
    await seen(p, "(s) => s.eaves === 3 && s.leaning === 1 && s.who.some((a) => a.n === 'dog')");
  }, { ...view, cfg: cfg(11, { ...night, rising: true }) });

  h.test("small hours of the 12th: three burnt sticks, one lila, the dog", async (p) => {
    await ready(p);
    await seen(p, "(s) => s.burnt === 3 && s.eaves === 1 && s.who.some((a) => a.n === 'dog')");
  }, { ...view, cfg: cfg(12, { ...night, rising: true }) });

  h.test("9 July morning: the little sister up on the log by the long stick", async (p) => {
    await ready(p);
    await seen(p, "(s) => { const l = s.who.find((a) => a.n === 'little'), b = s.who.find((a) => a.n === 'boy'); return l && b && l.b < b.b - 5 && s.who.some((a) => a.n === 'logDrag'); }");
  }, { ...view, cfg: cfg(9, morning) });

  h.test("9 July afternoon: the strip springs open", async (p) => {
    await ready(p);
    await seen(p, "(s) => s.who.some((a) => a.n === 'sprung') || s.who.some((a) => a.n === 'grandpa' && s.eaves === 2)");
  }, { ...view, cfg: cfg(9, { phase: "afternoon", condition: "sunny" }) });

  h.test("9 July dusk: the boy and the dog at the two ends of a stick", async (p) => {
    await ready(p);
    await seen(p, "(s) => { const d = s.who.find((a) => a.n === 'dog'), b = s.who.find((a) => a.n === 'boy'); return d && b && b.it.includes('bare') && Math.abs(d.x - b.x) < 70; }");
  }, { ...view, cfg: cfg(9) });

  h.test("10 July morning: three tubs, the girl takes an unlit lila", async (p) => {
    await ready(p);
    await seen(p, "(s) => s.who.filter((a) => a.n === 'tub').length === 3 && s.who.some((a) => a.n === 'little' && a.it.includes('unlit'))");
  }, { ...view, cfg: cfg(10, morning) });

  h.test("10 July afternoon: the girl and the dog carry the lila", async (p) => {
    await ready(p);
    await seen(p, "(s) => { const d = s.who.find((a) => a.n === 'dog'), l = s.who.find((a) => a.n === 'little'); return d && l && l.it.includes('unlit') && Math.abs(d.x - l.x) < 60; }");
  }, { ...view, cfg: cfg(10, { phase: "afternoon", condition: "sunny" }) });

  h.test("12 July morning: the dog takes the stick and sits still", async (p) => {
    await ready(p);
    await seen(p, "(s, i) => { const d = s.who.find((a) => a.n === 'dog'), t = __rec[i - 12] && __rec[i - 12].who.find((a) => a.n === 'dog'); return d && t && s.who.some((a) => a.n === 'grandpa') && Math.abs(d.x - t.x) < 1 && s.burnt === 2; }");
  }, { ...view, cfg: cfg(12, morning) });

  h.test("12 July afternoon: the dog behind two posts, the stick across its mouth", async (p) => {
    await ready(p);
    await seen(p, "(s) => s.who.filter((a) => a.n === 'post').length === 2 && s.who.some((a) => a.n === 'dog') && s.who.some((a) => a.n === 'little')");
  }, { ...view, cfg: cfg(12, { phase: "afternoon", condition: "sunny" }) });

  h.test("12 July dusk: the two children and one burning lila, the grandfather behind", async (p) => {
    await ready(p);
    await seen(p, "(s) => s.who.filter((a) => a.it.includes('lit')).length === 1 && ['boy','little','grandpa'].every((n) => s.who.some((a) => a.n === n))");
    assert.ok((await rec(p)).every((s) => lit(s).length <= 1));
  }, { ...view, cfg: cfg(12) });

  h.test("rain: a shed over the fire, no umbrella", async (p) => {
    await ready(p);
    await seen(p, "(s) => s.shed === 1 && s.who.filter((a) => a.it.includes('lit')).length >= 1");
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, { ...view, cfg: cfg(11, { condition: "rainy", temperature: 16 }) });

  h.test("27 degrees on a 220 px card: three people, no cows", async (p) => {
    await ready(p);
    await seen(p, "(s) => ['boy','little','grandpa'].every((n) => s.who.some((a) => a.n === n && (a.n === 'grandpa' || a.it.includes('lit'))))");
    await p.waitForTimeout(30000);
    assert.ok((await rec(p)).every((s) => count(s, "cow") === 0 && count(s, "sis") === 0));
  }, { ...view, viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" }, cfg: cfg(11, { temperature: 27 }) });

  h.test("snow, no wide card: two lilas along the bottom of the screen", async (p) => {
    await ready(p);
    await seen(p, "(s) => s.who.filter((a) => a.it.includes('lit')).length === 2 && s.who.every((a) => a.b > innerHeight - 40)");
  }, { ...view, query: { cols: "4", stack: "0" }, cfg: cfg(11, { condition: "snowy", temperature: -2 }) });

  // the shelter shows only in the wet: nothing of the scene over the strip or
  // above the line, on any frame, on the card under it
  const narrow = { mode: "window", viewport: { width: 500, height: 800 }, query: { cols: "2", stack: "0" }, timeout: 240000 };
  for (const condition of ["rainy", "lightning-rainy"]) for (const [px, v] of [[374, { ...view, query: { demo: "home" } }], [230, narrow]]) {
    h.test(`${condition}, ${px} px: nothing over the strip or above the line`, async (p) => {
      await install(p);
      await p.evaluate(() => {
        const hits = (window.__hits = new Set());
        (function f() {
          for (const x of sfTest.zoneHits(sfTest.showRects(__rect), sfTest.keepClear(wb), innerWidth)) hits.add(`${x.why}:${x.name} from ${Math.round(x.t)}`);
          requestAnimationFrame(f);
        })();
      });
      await seen(p, "(s) => s.shed === 1 && s.who.filter((a) => a.it.includes('lit')).length >= 2");
      assert.deepEqual(await p.evaluate(() => [...__hits]), []);
    }, { ...v, cfg: cfg(11, { condition, temperature: 16 }) });
  }
});

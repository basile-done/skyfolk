// Palmsonntag on the mock dashboard: the children in at the church door and
// out again, the twig, the visit, the looks and the lamp, each weather's
// change, the walk along the bottom of a screen with no wide card, and a
// scene stopped halfway. One test or assertion for each review link.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "palmsonntag-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-21", temperature: 9, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx), ...o });
const AFTERNOON = { phase: "afternoon", rising: false };
// A recorder, every 100 ms: who is on screen, holding what, and the scenery's state.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show"), d = document.querySelector("#skyfolk-decor");
    const actors = [...(root ? root.querySelectorAll("[data-sf-actor]") : [])].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect();
      return {
        name: a.dataset.sfActor, sheet: a.dataset.sheet, x: Math.round(r.left + r.width / 2), foot: Math.round(r.bottom), fixed: "sfFixed" in a.dataset,
        clip: getComputedStyle(a.querySelector(".sq")).clipPath, turned: a.querySelector(".sq").style.transform,
        holds: [...a.querySelectorAll("[data-look]:not([data-sf-leaving])")].map((e) => e.dataset.look),
      };
    });
    const q = (s) => d && d.querySelector(s), house = q('[data-sf-decor="ps-house"] [data-house]');
    __rec.push({
      t: performance.now(), a: actors,
      church: !!q('[data-sf-decor="ps-church"] [data-church]'), priest: q("[data-priest]") ? Math.round(q("[data-priest]").getBoundingClientRect().left) : null,
      door: q("[data-church]") ? Math.round(q("[data-church]").getBoundingClientRect().left) : null, fogGlow: !!q("[data-fogglow]"),
      house: !!house, houseDoor: house ? house.dataset.door : null, twig: !!q("[data-twig]"), bundle: !!q("[data-bundle]"),
      lamp: q("[data-lamp]") ? q("[data-lamp]").dataset.lit : null, umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"], #skyfolk-show [data-look="shades"]'),
      sweat: !!document.querySelector("#skyfolk-show .pt.sweat"),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const wait = (p, fn, arg, ms = 90000) => until(p, fn, arg, ms);
const carriers = (s) => s.a.filter((x) => x.name === "carrier");
// The church scene to its end: three came, all went in, all came out, all gone.
const church = async (p) => {
  await install(p);
  await wait(p, () => { const n = __rec.map((s) => s.a.filter((x) => x.name === "carrier").length); const i = n.indexOf(3); const j = n.findIndex((v, k) => k > i && v === 0); const l = n.findIndex((v, k) => k > j && v === 3); return i >= 0 && j > 0 && l > 0 && n.findIndex((v, k) => k > l && v === 0) > 0; });
  return rec(p);
};
const gaps = (r) => r.filter((s) => carriers(s).length === 3).map((s) => { const x = carriers(s).map((c) => c.x).sort((a, b) => a - b); return Math.min(x[1] - x[0], x[2] - x[1]); });
const median = (v) => v.slice().sort((a, b) => a - b)[v.length >> 1];
const common = (r) => {
  for (const s of r) {
    assert.ok(!s.umbrella && !s.sweat, "no umbrella, no sunglasses, no sweat");
    assert.ok(s.a.every((x) => !/donkey/.test(`${x.name} ${x.sheet}`)), "no donkey");
    assert.ok(carriers(s).every((c) => !c.turned || c.turned === "none"), "the bundle stays upright");
  }
};

describe("Palmsonntag", () => {
  h.test("morning: the priest still at the door, three in a file, the doorway empty, out again the way they came; the house with no bundle and no twig", async (p) => {
    const r = await church(p);
    common(r);
    assert.ok(r.some((s) => carriers(s).length === 3 && s.church && s.priest != null), "beat 3");
    assert.equal(new Set(r.filter((s) => s.church).map((s) => s.priest - s.door)).size, 1, "the priest never moves");
    const n = r.map((s) => carriers(s).length), first = n.indexOf(3), empty = n.findIndex((v, i) => i > first && v === 0), back = n.findIndex((v, i) => i > empty && v > 0);
    assert.ok(r[back].t - r[empty].t > 3500, `the doorway stays empty: ${r[back].t - r[empty].t}`);
    assert.ok(r.slice(back).some((s) => carriers(s).length === 3), "out again, three");
    assert.ok(r.every((s) => carriers(s).every((c) => c.x < s.door + 56)), "nobody past the far side of the doorway");
    assert.ok(r.some((s) => carriers(s).some((c) => c.clip !== "none")), "seen going in");
    assert.ok(median(gaps(r)) >= 36, `apart: ${median(gaps(r))}`);
    assert.ok(r.filter((s) => s.house).every((s) => !s.bundle && !s.twig) && r.some((s) => s.house), "the house card: no bundle, no twig");
  }, view());
  h.test("rain: capes with hoods, no umbrella", async (p) => {
    const r = await church(p);
    common(r);
    assert.ok(r.every((s) => carriers(s).every((c) => /Wet$/.test(c.sheet))));
  }, view({ condition: "rainy" }));
  h.test("storm: the file closer together", async (p) => {
    const r = await church(p);
    common(r);
    assert.ok(median(gaps(r)) <= 33, `${median(gaps(r))}`);
  }, view({ condition: "lightning-rainy" }));
  h.test("wind: the ribbons stream", async (p) => {
    const r = await church(p);
    common(r);
    assert.ok(r.every((s) => carriers(s).every((c) => /Wind(Back)?$/.test(c.sheet))));
    const back = r.findIndex((s) => carriers(s).some((c) => /Back$/.test(c.sheet)));
    assert.ok(back > 0 && r.slice(back).every((s) => carriers(s).every((c) => /Back$/.test(c.sheet))), "turned round, the ribbons stream to the same side of the screen");
  }, view({ condition: "windy" }));
  h.test("snow, -2 degrees: the white roof and snow on the walkers", async (p) => {
    const r = await church(p);
    common(r);
    assert.ok(r.every((s) => carriers(s).every((c) => /Snow$/.test(c.sheet))));
    assert.ok(await p.evaluate(() => !!document.querySelector("#skyfolk-decor [data-church]")));
  }, view({ condition: "snowy", temperature: -2 }));
  h.test("fog: a soft glow at the door and the lamp lit by day", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.fogGlow && s.lamp === "1"));
  }, view({ condition: "fog" }));
  h.test("33 degrees: no jackets, no sweat, no sunglasses", async (p) => {
    const r = await church(p);
    common(r);
    assert.ok(r.every((s) => carriers(s).every((c) => /Hot$/.test(c.sheet))));
  }, view({ temperature: 33 }));
  h.test("afternoon: the twig once, then the visit once, then the child looks", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.sheet === "child")), null, 120000);
    await p.waitForTimeout(2000);
    const r = await rec(p);
    common(r);
    const first = (ok) => r.findIndex(ok), has = (s, name, thing) => s.a.some((x) => x.name === name && x.holds.includes(thing));
    const tucked = first((s) => s.twig), visit = first((s) => s.a.some((x) => x.name === "visitor")), look = first((s) => s.a.some((x) => x.name === "child"));
    assert.ok(tucked > 0 && visit > tucked && look > visit, `${tucked} ${visit} ${look}`);
    assert.ok(r.slice(0, tucked).some((s) => has(s, "grown", "twig") && s.bundle), "the twig in the hand, the bundle leaning");
    assert.ok(r.every((s) => s.bundle || !s.house), "the bundle by the door all afternoon");
    const stick = first((s) => has(s, "grand", "stick")), bag = first((s) => has(s, "visitor", "bag"));
    assert.ok(r.slice(visit, stick).some((s) => has(s, "visitor", "stick")), "the stick from the child's hand");
    assert.ok(stick > visit && bag > stick && r[stick].twig, "into the grandparent's, then the bag into the child's");
    assert.ok(r.slice(bag).some((s) => s.a.some((x) => x.name === "visitor" && !x.holds.length)), "the bag into the pocket");
    assert.ok(r.slice(look).every((s) => s.a.every((x) => !x.holds.includes("stick"))), "no stick in look");
    assert.ok(r.slice(tucked).every((s) => !s.house || s.twig), "the twig stays");
    assert.ok(r.slice(tucked + 10).every((s) => !has(s, "grown", "twig")), "twig plays once");
  }, view(AFTERNOON));
  h.test("dawn: the bundle leaning, a child before it, no twig", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.bundle && !s.twig && s.a.some((x) => x.name === "child" && x.sheet === "child")));
    assert.ok((await rec(p)).every((s) => !s.twig));
  }, view({ phase: "dawn", condition: "sunny" }));
  h.test("small hours: the lamp lit, the bundle by the door, the grown-up looks out", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.lamp === "1" && s.bundle && s.houseDoor === "2" && s.a.some((x) => x.name === "grown")));
    await wait(p, () => __rec.at(-1).houseDoor === "0" && !__rec.at(-1).a.length);
  }, view({ phase: "night", condition: "clear-night" }));
  for (const [name, wx, who] of [["dusk", { phase: "dusk", rising: false, condition: "partlycloudy" }, "grown"], ["night", { phase: "night", rising: false, condition: "clear-night" }, "grand"]]) {
    h.test(`${name}: the twig in the lamp light, the afternoon never played`, async (p) => {
      await install(p);
      await wait(p, (who) => __rec.some((s) => s.twig && s.lamp === "1" && s.bundle && s.a.some((x) => x.name === who)), who);
    }, view(wx));
  }
  h.test("afternoon, snow: the bundle under the eaves as it is", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.bundle && s.a.some((x) => x.sheet === "grownSnow")));
  }, view({ ...AFTERNOON, condition: "snowy", temperature: -1 }));
  for (const [name, wx, who] of [["morning", {}, "carrier"], ["afternoon", AFTERNOON, "grown"]]) {
    h.test(`no wide card, ${name}: one figure along the bottom of the screen`, async (p) => {
      await install(p);
      await wait(p, (who) => __rec.some((s) => s.a.some((x) => x.name === who && x.fixed)), who);
      const r = await rec(p);
      assert.ok(r.every((s) => s.a.length <= 1 && !s.church && !s.house));
      if (who === "grown") assert.ok(r.some((s) => s.a.some((x) => x.holds.includes("twig"))));
    }, view(wx, { query: { cols: 4, stack: "0" } }));
  }
  h.test("a scene stopped halfway leaves no error", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.a.some((x) => x.name === "visitor" || x.holds.includes("twig"))));
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, view(AFTERNOON));
});

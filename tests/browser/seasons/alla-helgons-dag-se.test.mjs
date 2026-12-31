// Alla helgons dag on the mock dashboard: each line of the review links that
// a program can see. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "alla-helgons-dag-se";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:0`, preview: { date: "2027-11-06", temperature: 6, condition: "partlycloudy", phase: "dusk", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// Every 100 ms: who is on screen and what stands in the churchyard.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    const yard = document.querySelector('[data-sf-decor="ah-yard"]');
    const q = (s) => (yard ? [...yard.querySelectorAll(s)] : []);
    const who = root ? [...root.querySelectorAll('[data-sf-actor="visitor"]')].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect();
      return { who: a.dataset.who, pose: a.dataset.pose, v: a.dataset.variant, x: r.left + r.width / 2, y: r.bottom, outside: !!a.dataset.outside, looked: !!a.dataset.looked, clip: a.style.clipPath };
    }) : [];
    window.__rec.push({
      t: performance.now(), who, yard: !!q("[data-wall]").length,
      lights: q("[data-light]").map((e) => e.getBoundingClientRect().left), stones: q('[data-thing^="stone"]').length, flowers: q("[data-flowers]").length,
      lit: !!q("[data-church][data-lit]").length, church: q("[data-church]").map((e) => e.dataset.church)[0], birch: q("[data-birch]").map((e) => e.dataset.birch)[0],
      rings: q("[data-ring]").length, reflect: q("[data-reflect]").length, disc: q("[data-disc]").length, twigs: q("[data-twigs]").length,
      umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]'), breath: !!document.querySelector("#skyfolk-show [data-breath]"),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => window.__rec);
const posed = (p, who, pose, ms = 100000) => until(p, ([who, pose]) => window.__rec.some((s) => s.who.some((a) => a.who === who && a.pose === pose)), [who, pose], ms);
const run = (opts, body) => async (p) => { await install(p); await body(p); };
const go = (name, wx, body, extra = {}) => h.test(name, run(null, body), { ...view, cfg: cfg(wx), ...extra });
const gone = (p) => until(p, () => window.__rec.some((s) => s.who.length) && !window.__rec.at(-1).who.length, null, 100000);

describe("Alla helgons dag", () => {
  go("dusk: the old man sets the sixth light, then stands with his cap in his hand", {}, async (p) => {
    await posed(p, "om", "capbow");
    const r = await rec(p);
    assert.equal(r.find((s) => s.yard).lights.length, 5);
    assert.ok(r.some((s) => s.who.some((a) => a.pose === "set2f")) && r.some((s) => s.lights.length === 6));
    const last = r.at(-1);
    assert.ok(last.stones === 4 && last.lights.length === 6 && last.flowers >= 1 && last.lit && !last.umbrella);
    await gone(p);
  });

  go("dusk, third sequence: a small girl in yellow sets a light close beside her father's and looks back", {}, async (p) => {
    await until(p, () => window.__rec.some((s) => s.who.some((a) => a.who === "ch" && a.looked)), null, 140000);
    const r = await rec(p);
    const xs = r.at(-1).lights.slice().sort((a, b) => a - b);
    assert.equal(xs.length, 9);
    assert.ok(xs.some((x, i) => i && x - xs[i - 1] <= 14), "two lights close together");
    assert.ok(r.some((s) => s.who.some((a) => a.who === "ch" && a.pose === "nudge")));
    assert.ok(r.some((s) => s.who.some((a) => a.pose === "jfbow") && s.who.length === 2));
  }, { timeout: 180000 });

  go("dawn: the first light, no other", { phase: "dawn", rising: true, condition: "sunny" }, async (p) => {
    await posed(p, "om", "beside" + "f");
    const r = await rec(p);
    assert.equal(r.find((s) => s.yard).lights.length, 0);
    assert.equal(r.at(-1).lights.length, 1);
    assert.ok(!r.at(-1).lit);
  });

  go("afternoon: three lights and the flowers stand before the visitor comes", { phase: "afternoon", condition: "sunny" }, async (p) => {
    await until(p, () => window.__rec.some((s) => s.who.length), null, 60000);
    const first = (await rec(p)).find((s) => s.who.length);
    assert.ok(first.lights.length === 3 && first.flowers === 1);
  });

  go("night: seven lights, lit windows, a woman with a stick at the gate", { phase: "night", condition: "clear-night" }, async (p) => {
    await posed(p, "ow", "nod");
    const r = await rec(p);
    assert.ok(r.at(-1).lights.length === 7 && r.at(-1).lit);
    const poses = r.flatMap((s) => s.who.map((a) => a.pose));
    assert.ok(["hs", "look0", "look1", "look2"].every((x) => poses.includes(x)));
    assert.ok(r.every((s) => s.who.every((a) => a.who === "ow")));
  });

  go("small hours: no light, a man's hand on the wall from outside", { phase: "night", rising: true, condition: "clear-night" }, async (p) => {
    await posed(p, "om", "wall");
    const r = await rec(p);
    assert.ok(r.every((s) => !s.lights.length && !s.flowers));
    const a = r.at(-1).who[0];
    assert.ok(a.outside && a.clip.includes("inset"));
  });

  go("rain: hoods, reflections, no umbrella", { condition: "rainy" }, async (p) => {
    await posed(p, "om", "bow");
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella && s.who.every((a) => a.v === "Rain")));
    assert.ok(r.at(-1).reflect === r.at(-1).lights.length && r.at(-1).reflect > 0);
  });

  go("storm: the candle held close, a bent birch, no umbrella", { condition: "lightning-rainy" }, async (p) => {
    await posed(p, "om", "sfwalk");
    const r = await rec(p);
    assert.ok(r.at(-1).birch === "storm" && r.every((s) => !s.umbrella));
  });

  go("snow and frost: a ring round each light, breath", { phase: "night", condition: "snowy", temperature: -3 }, async (p) => {
    await until(p, () => window.__rec.some((s) => s.breath && s.who.length), null, 60000);
    const last = (await rec(p)).at(-1);
    assert.ok(last.rings === last.lights.length && last.rings === 7);
    assert.ok(last.who.every((a) => a.v === "SnowCold"));
  });

  go("fog: a disc at each light, the church only its windows", { phase: "night", condition: "fog" }, async (p) => {
    await posed(p, "ow", "look0");
    const last = (await rec(p)).at(-1);
    assert.ok(last.disc === last.lights.length && last.disc === 7 && last.church === "windows");
  });

  go("wind: twigs, the birch bent", { condition: "windy" }, async (p) => {
    await posed(p, "om", "cfwalk");
    const last = (await rec(p)).at(-1);
    assert.ok(last.twigs === 2 && last.birch === "wind" && last.who[0].v === "Wind");
  });

  h.test("a 230 px card: two stones, five lights at most", async (p) => {
    await install(p);
    await posed(p, "om", "capbow");
    const r = await rec(p);
    const bad = r.filter((s) => s.yard && !(s.stones === 2 && s.lights.length <= 5));
    assert.deepEqual(bad.slice(0, 2).map((s) => [s.stones, s.lights.length]), []);
    assert.equal(r.at(-1).lights.length, 4);
  }, { ...view, viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" }, cfg: cfg() });

  h.test("no card: one person with a candle along the bottom", async (p) => {
    await install(p);
    await posed(p, "om", "cbow", 60000);
    const r = await rec(p);
    assert.ok(r.every((s) => !s.yard && s.who.length <= 1));
    assert.ok(r.at(-1).who[0].y > PHONE.height - 12);
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg() });
});

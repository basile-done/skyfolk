// New Year's pork and sauerkraut on the mock dashboard: one check for each
// review link, read from what is on screen. Scrolling, dialogs and teardown:
// the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pork-and-sauerkraut-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-01", temperature: 9, condition: "sunny", phase: "dawn", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// Every 100 ms: the animals, the furrow, the kitchen and the drops.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const one = (n) => {
      const a = root.querySelector(`[data-sf-actor="${n}"]`);
      if (!a || +getComputedStyle(a).opacity < 0.1) return null;
      const r = a.getBoundingClientRect(), img = a.querySelector("img.st");
      return { x: r.left + r.width / 2, b: r.bottom, o: +getComputedStyle(a).opacity, f: Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) };
    };
    const furrow = root.querySelector('[data-pk="furrow"]'), cv = document.querySelector('canvas[data-pk="kitchen"]');
    __rec.push({
      pig: one("pig"), hen: one("hen"), furrow: furrow ? { w: furrow.getBoundingClientRect().width, kind: furrow.dataset.kind } : null,
      k: cv ? { ...cv.dataset } : null, drops: root.querySelectorAll('[data-pk="drop"]').length,
      umbrella: !!root.querySelector('[data-look="umbrella"]'), snow: root.querySelectorAll('[data-look="snowcap"]').length, h: innerHeight,
    });
  }, 100);
});
const seen = async (p, fn, ms = 45000) => { await until(p, fn, null, ms); };
const clean = async (p) => {
  const r = await p.evaluate(() => __rec);
  assert.ok(r.every((s) => !(s.k && s.pig)), "no pig on the screen while there is food");
  assert.ok(r.every((s) => !s.umbrella));
};
// Every scene ends and the next one starts: somebody there, then nobody, then somebody again.
const next = (p) => seen(p, () => {
  const on = __rec.map((s) => !!(s.k || s.pig || s.hen)), a = on.indexOf(true), gap = on.indexOf(false, a);
  return a >= 0 && gap > a && on.indexOf(true, gap) > gap;
}, 90000);
const run = (name, wx, fn, more = {}) => h.test(name, async (p) => { await install(p); await fn(p); await next(p); await clean(p); }, { ...view, timeout: 180000, ...more, cfg: cfg(wx) });

describe("pork and sauerkraut", () => {
  run("dawn: the pig's snout down, the furrow behind it; the hen slides back, far behind", {}, async (p) => {
    await seen(p, () => __rec.some((s) => s.pig && s.pig.f >= 4 && s.pig.f <= 7 && s.furrow && s.furrow.w > 30));
    await seen(p, () => __rec.some((s, i) => i && s.hen && __rec[i - 1].hen && s.pig && (s.hen.f === 3 || s.hen.f === 4) && s.hen.x < __rec[i - 1].hen.x && s.pig.x - s.hen.x > 100));
    await seen(p, () => __rec.some((s) => !s.pig && s.hen && s.hen.f === 8));
  });
  run("morning: the barrel, on tiptoe, the nose held, then she takes the fork", { phase: "morning" }, async (p) => {
    await seen(p, () => __rec.some((s) => s.k && s.k.scene === "barrel" && s.k.open === "1" && s.k.nose === "1" && +s.k.girl.split(":")[1] > 0));
    await seen(p, () => __rec.some((s) => s.k && s.k.girl.startsWith("wide")));
    await seen(p, () => __rec.some((s) => s.k && s.k.holder === "girl"));
  });
  run("afternoon: the pot in, the lid off, the plates filled, the hollow", { phase: "afternoon", rising: false }, async (p) => {
    await seen(p, () => __rec.some((s) => s.k && s.k.scene === "dinner" && s.k.lidded === "1" && s.k.who.includes("mum")));
    await seen(p, () => __rec.some((s) => s.k && s.k.lidded === "0" && s.k.plates === "1111"));
    await seen(p, () => __rec.some((s) => s.k && s.k.mash[0] === "2" && s.k.mash[2] === "2"));
  });
  run("dusk: three shreds up, the grandfather's the longest, he stands; the bowls half empty", { phase: "dusk", rising: false }, async (p) => {
    await seen(p, () => __rec.some((s) => { if (!s.k) return false; const [a, b, c] = s.k.threads.split(",").map(Number); return a >= 7 && b > a && c >= 16 && +s.k.gp > 3 && s.k.full === "0"; }));
    await seen(p, () => __rec.some((s) => s.k && s.k.threads.split(",")[2] === "0" && s.k.holder === "girl"));
  });
  run("night: the hen on the sleeping pig", { phase: "night", rising: false, condition: "clear-night" }, async (p) => {
    await seen(p, () => __rec.some((s) => s.pig && s.hen && s.pig.f >= 10 && s.pig.f <= 13 && s.hen.f === 7 && s.hen.b < s.pig.b - 8));
    await seen(p, () => __rec.some((s) => s.hen && s.hen.f === 8));
  });
  run("rain: a wet furrow, drops, no umbrella", { condition: "rainy" }, async (p) => {
    await seen(p, () => __rec.some((s) => s.furrow && s.furrow.kind === "rain" && s.drops > 0));
  });
  run("storm: the hen close behind the pig", { condition: "lightning-rainy" }, async (p) => {
    await seen(p, () => __rec.some((s) => s.pig && s.hen && s.pig.x - s.hen.x > 20 && s.pig.x - s.hen.x < 56 && s.pig.x > 220));
  });
  run("wind: the hen pushed back behind where she came in", { condition: "windy" }, async (p) => {
    await seen(p, () => { const f = __rec.find((s) => s.hen); return !!f && __rec.some((s) => s.hen && s.hen.x < f.hen.x - 8); });
  });
  run("snow: a furrow in the snow, snow on both backs", { condition: "snowy", temperature: -3 }, async (p) => {
    await seen(p, () => __rec.some((s) => s.furrow && s.furrow.kind === "snow" && s.furrow.w > 30 && s.snow >= 2));
  });
  run("heat: the pig lies in its furrow", { temperature: 27 }, async (p) => {
    await seen(p, () => __rec.some((s) => s.pig && s.pig.f === 14 && s.furrow && s.furrow.w > 30));
  });
  run("no wide card: pig and hen along the bottom", { phase: "afternoon", rising: false }, async (p) => {
    await seen(p, () => __rec.some((s) => s.pig && s.hen && Math.abs(s.pig.b - s.h) < 12 && Math.abs(s.hen.b - s.h) < 12));
    assert.ok((await p.evaluate(() => __rec)).every((s) => !s.k));
  }, { query: { cols: 4, stack: "0" } });
  run("cards of 230 px: the table with two people", { phase: "afternoon", rising: false }, async (p) => {
    await seen(p, () => __rec.some((s) => s.k && s.k.size === "small" && s.k.who === "gp girl"));
  }, { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } });
});

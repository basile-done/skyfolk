// Mariä Himmelfahrt on the mock dashboard: the morning of the day (the
// walkers with their bundles queue by the priest at the church door, go in,
// he follows, all come out again), the afternoon before (the bundle bound
// at the table and put in the jug), the dawn before (herbs picked into the
// basket), the morning after (a bundle hung on the rail) and a thunderstorm
// the day after (the pinch for the hearth). In every one nobody stands on a
// decoration or on another figure. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mariae-himmelfahrt-de";
const DATES = { lead: "2027-08-14", day: "2027-08-15", after: "2027-08-16" };
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: DATES[part], temperature: 20, ...wx } });
// Record every 50 ms: the figures seen (opacity over 0.5, on the screen),
// the house's parts and the priest seen, the decorations, and the most px
// a figure stood over a decoration's picture or over another figure.
const record = (p) => p.evaluate(() => {
  const r = window.__mh = { kinds: [], parts: [], priestGone: false, priest: false, decor: [], basket: false, bundle: false, pinch: false, onDecor: 0, onFigure: 0, seen: 0 };
  const add = (k, v) => { if (!r[k].includes(v)) r[k].push(v); };
  const over = (p, q) => (Math.abs(p.bottom - q.bottom) < 10 ? Math.max(0, Math.min(p.right, q.right) - Math.max(p.left, q.left)) : 0);
  // a figure's body (its sprite less the outline and what it holds)
  const body = (a) => { const q = __rect(a.querySelector("img.st").parentElement); return { left: q.left + 6, right: q.right - 6, bottom: q.bottom, top: q.top }; };
  setInterval(() => {
    const shown = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5 && a.querySelector("img.st"));
    const pics = [...document.querySelectorAll("#skyfolk-decor [data-sf-decor^='mh-']")].flatMap((g) => [...g.querySelectorAll("[data-k],[data-spot]")]).filter((e) => !e.closest("[data-sf-weather]")).map((e) => __rect(e));
    for (const a of shown) {
      r.seen++;
      add("kinds", a.dataset.sfActor);
      if (a.querySelector('[data-look="basket"]')) r.basket = true;
      if (a.querySelector('[data-look="bundle"]')) r.bundle = true;
      const q = body(a);
      for (const d of pics) r.onDecor = Math.max(r.onDecor, over(q, d));
      for (const b of shown) if (b !== a) r.onFigure = Math.max(r.onFigure, over(q, body(b)) - 4);
    }
    for (const g of document.querySelectorAll("#skyfolk-decor [data-sf-decor^='mh-']")) add("decor", g.dataset.sfDecor);
    for (const e of document.querySelectorAll("#skyfolk-decor [data-k]")) add("parts", e.dataset.k);
    // the hung bundle's frame (2: the pinch taken)
    const hung = document.querySelector('#skyfolk-decor [data-k="hung"]');
    if (hung && -parseFloat(/translateX\((-?[\d.]+)px\)/.exec(hung.querySelector("img").style.transform)[1]) / parseFloat(hung.style.width) === 2) r.pinch = true;
    const pr = document.querySelector('#skyfolk-decor [data-k="priest"]');
    if (pr && +getComputedStyle(pr).opacity > 0.5) r.priest = true;
    if (r.priest && (!pr || +getComputedStyle(pr).opacity < 0.2)) r.priestGone = true;
  }, 50);
});
const rec = (p) => p.evaluate(() => JSON.parse(JSON.stringify(__mh)));
const clear = (r) => {
  assert.ok(r.onDecor <= 2, `nobody stands on a decoration (${r.onDecor} px)`);
  assert.ok(r.onFigure <= 2, `nobody stands on another figure (${r.onFigure} px)`);
};

describe("Mariä Himmelfahrt", () => {
  h.test("the day, morning: woman, girl and elder carry their bundles to the church; the priest goes in after them and is back", async (p) => {
    await record(p);
    await until(p, () => __mh.priestGone && __mh.priest && document.querySelector('#skyfolk-decor [data-k="priest"]') && __mh.kinds.length >= 3, null, 60000);
    const r = await rec(p);
    assert.ok(r.decor.includes("mh-church"), `the church (${r.decor})`);
    assert.deepEqual([...r.kinds].sort(), ["child", "elder", "woman"]);
    assert.ok(r.bundle, "the bundles in their hands");
    clear(r);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the lead-up, afternoon: the bundle bound at the table, then in the jug", async (p) => {
    await record(p);
    await until(p, () => __mh.parts.includes("binding") && !!document.querySelector('#skyfolk-decor [data-k="jugged"]'), null, 60000);
    const r = await rec(p);
    assert.ok(r.decor.includes("mh-house"), `the house (${r.decor})`);
    assert.ok(r.kinds.includes("woman"), `the woman (${r.kinds})`);
    clear(r);
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("the lead-up, dawn: herbs picked into the basket from the tufts", async (p) => {
    await record(p);
    await until(p, () => __mh.basket && __mh.seen > 40 && !document.querySelector('#skyfolk-show [data-sf-actor="woman"]'), null, 60000);
    const r = await rec(p);
    assert.ok(r.decor.some((d) => d.startsWith("mh-tuft-")), `the tufts (${r.decor})`);
    assert.deepEqual(r.kinds, ["woman"], "the woman alone");
    clear(r);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "dawn" }), timeout: 90000 });

  h.test("the afterglow, morning: a bundle hung on the rail, blossoms down", async (p) => {
    await record(p);
    await until(p, () => __mh.parts.includes("hung"), null, 60000);
    const r = await rec(p);
    assert.ok(r.kinds.includes("woman"));
    clear(r);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the afterglow in a thunderstorm: the hearth's embers, a pinch taken from the hung bundle", async (p) => {
    await record(p);
    await until(p, () => __mh.decor.includes("mh-hearth") && __mh.pinch && __mh.seen > 40, null, 60000);
    const r = await rec(p);
    assert.ok(r.kinds.includes("woman"));
    clear(r);
  }, { mode: "window", cfg: cfg("after", { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });
});

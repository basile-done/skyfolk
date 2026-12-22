// 22 mé on the mock dashboard: who stands where in each time of day's scene
// (the conch and the rows of drummers, the walkers up the hill road, the
// song before the drum, the torches), in the rain, on narrow cards, without
// cards, and back again after a scroll or a resize.
// (Dialogs, teardown, reduced motion: the conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vingt-deux-me-fr";
const cfg = (phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", condition: "sunny", temperature: 25, phase, ...o } });
const T_OUT = 120000;
const HOME = { demo: "home" }; // the realistic dashboard

// The figures of the card rows, left to right per decoration: { fig, k, l, r, t, b, flip, frame }.
const rows = (p) => p.evaluate(() => ["drums", "drums-2"].map((id) => T.decor(id).flatMap((box) => [...box.querySelectorAll("[data-fig]")].map((e) => {
  const r = __rect(e), flip = !!e.querySelector('[style*="scaleX(-1)"]'), img = e.querySelector("img");
  return { fig: e.dataset.fig, l: r.left, r: r.right, t: r.top, b: r.bottom, flip, frame: Math.round(-new DOMMatrixReadOnly(img.style.transform).m41 / r.width) || 0 };
}))));
const ordered = (list) => list.every((f, i) => !i || f.l >= list[i - 1].r - 0.5);
const onCards = (p, list) => p.evaluate((list) => list.every((f) => T.cards().some((c) => Math.abs(c.t + 2 - f.b) < 4 && f.l >= c.l - 1 && f.r <= c.r + 1)), list);
const figs = (p, n = 4, timeout = 30000) => until(p, (n) => T.decor("drums").length && document.querySelectorAll('#skyfolk-decor [data-fig]').length >= n, n, timeout);
// Every actor of a name, sampled every 200 ms for ms.
const walkers = (p, name, ms) => p.evaluate(async ({ name, ms }) => {
  const out = [], t0 = performance.now();
  while (performance.now() - t0 < ms) {
    out.push([...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].map((e, i) => {
      const r = __rect(e);
      return { i, x: r.left + r.width / 2, y: r.bottom, op: +getComputedStyle(e).opacity, umbrella: !!e.querySelector('[data-look="umbrella"]'), glow: !!e.querySelector(".glow"), pulse: !!e.querySelector(".glow") && getComputedStyle(e.querySelector(".glow")).animationName !== "none" };
    }));
    await new Promise((r) => setTimeout(r, 200));
  }
  return out;
}, { name, ms });
const seen = (samples) => samples.map((s) => s.filter((a) => a.op > 0.9 && a.x > 0 && a.x < 1280));

describe(ID, () => {
  h.test("dawn: the conch first, the drummers astride their drums in rows on the cards, joining one after another; back after a scroll and a resize", async (p) => {
    await figs(p, 6);
    const [first, second] = await rows(p);
    assert.deepEqual(first.map((f) => f.fig), ["conch", "drum", "drum", "drum"]);
    assert.ok(second.length >= 2 && second.every((f) => f.fig === "drum"), "a second row of drummers");
    for (const row of [first, second]) { assert.ok(ordered(row), "nobody behind another"); assert.ok(await onCards(p, row), "standing on a card"); }
    const resting = (list) => list.filter((f) => f.fig === "drum").every((f) => f.frame % 3 === 0);
    assert.ok(resting(first), "the drums are still while the conch begins");
    await until(p, () => [...document.querySelectorAll('#skyfolk-decor [data-fig="drum"] img')].every((i) => (Math.round(-new DOMMatrixReadOnly(i.style.transform).m41 / i.parentNode.getBoundingClientRect().width) % 3) !== 0), null, 20000);
    // the decorations fade out on a scroll and come back once it stops; so after a resize
    const back = () => until(p, () => ["drums", "drums-2"].every((id) => T.decor(id).length === 1) && +getComputedStyle(document.getElementById("skyfolk-decor")).opacity > 0.99, null, 15000);
    const faded = () => until(p, () => +getComputedStyle(document.getElementById("skyfolk-decor")).opacity < 0.5, null, 5000);
    await p.evaluate(() => T.scrollBy(60));
    await faded();
    await p.evaluate(() => T.scrollBy(-60));
    await back();
    await p.setViewportSize({ width: 1100, height: 800 });
    await faded();
    await back();
    const [again] = await rows(p);
    assert.deepEqual(again.map((f) => f.fig), ["conch", "drum", "drum", "drum"]);
    assert.ok(ordered(again) && (await onCards(p, again)));
    assert.deepEqual(p.errs, []);
  }, { mode: "window", query: HOME, cfg: cfg("dawn"), timeout: T_OUT });

  h.test("morning: a line of walkers goes up the hill road, one behind another, never jumping", async (p) => {
    await until(p, () => T.decor("hill").length === 1 && document.querySelectorAll('#skyfolk-show [data-sf-actor="marcher"]').length >= 4, null, 30000);
    const hill = await p.evaluate(() => { const r = __rect(T.decor("hill")[0]); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; });
    const list = seen(await walkers(p, "marcher", 9000));
    assert.ok(Math.max(...list.map((s) => s.length)) >= 4, "several walk together");
    for (const s of list) {
      const xs = s.map((a) => a.x).sort((a, b) => a - b);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i] - xs[i - 1] > 28, `apart: ${xs}`);
      for (const a of s) assert.ok(a.x >= hill.l && a.x <= hill.r && a.y >= hill.t - 2 && a.y <= hill.b + 6, `on the road: ${JSON.stringify(a)}`);
      // the walker further right is never lower: the road climbs to the right
      const byX = s.slice().sort((a, b) => a.x - b.x);
      for (let i = 1; i < byX.length; i++) assert.ok(byX[i].y <= byX[i - 1].y + 1, "uphill");
    }
    const one = list.flatMap((s) => s.filter((a) => a.i === 0));
    assert.ok(one.at(-1).x > one[0].x && one.at(-1).y < one[0].y - 10, "the first one went along and up");
    assert.equal(await p.evaluate(() => T.decor("drums").length), 0);
  }, { mode: "window", query: HOME, cfg: cfg("morning"), timeout: T_OUT });

  h.test("afternoon: the drum, two dancers facing it, the singer and two who answer; dominoes on another card", async (p) => {
    await figs(p, 7);
    const [first, second] = await rows(p);
    assert.deepEqual(first.map((f) => f.fig), ["drum", "dancer", "dancer", "singer", "chorus", "chorus"]);
    assert.ok(ordered(first) && (await onCards(p, first)));
    assert.ok(!first[0].flip && first.slice(1).every((f) => f.flip), "they face the drum on their left");
    assert.deepEqual(second.map((f) => f.fig), ["dominoes"]);
    assert.ok(Math.abs(second[0].b - first[0].b) > 4 || second[0].l >= first.at(-1).r, "the table is apart");
  }, { mode: "window", query: HOME, cfg: cfg("afternoon"), timeout: T_OUT });

  h.test("afternoon in the rain: umbrellas over the singer and the chorus, none over the drum or the dancers; no dominoes", async (p) => {
    await figs(p, 6);
    const [first, second] = await rows(p);
    assert.equal(second.length, 0, "no table set out");
    const umb = await p.evaluate(() => T.decor("drums")[0].querySelectorAll("[data-umbrella]").length);
    assert.equal(umb, first.filter((f) => f.fig === "singer" || f.fig === "chorus").length);
    assert.ok(umb >= 3);
  }, { mode: "window", query: HOME, cfg: cfg("afternoon", { condition: "rainy" }), timeout: T_OUT });

  for (const phase of ["dusk", "night"]) h.test(`${phase}: a line of torches along the cards, spaced out, each with a still glow`, async (p) => {
    await until(p, () => document.querySelectorAll('#skyfolk-show [data-sf-actor="torch-bearer"]').length >= 4, null, 30000);
    const list = seen(await walkers(p, "torch-bearer", 6000));
    assert.ok(Math.max(...list.map((s) => s.length)) >= 4, "a line of them");
    for (const s of list) {
      const by = s.slice().sort((a, b) => a.y - b.y || a.x - b.x);
      for (let i = 1; i < by.length; i++) if (Math.abs(by[i].y - by[i - 1].y) < 4) assert.ok(by[i].x - by[i - 1].x > 28, JSON.stringify(by));
      for (const a of s) { assert.ok(a.glow && !a.pulse, "a glow that holds still"); assert.ok(!a.umbrella); }
    }
    assert.equal(await p.evaluate(() => T.decor("drums").length + T.decor("hill").length), 0);
  }, { mode: "window", query: HOME, cfg: cfg(phase), timeout: T_OUT });

  h.test("small hours: one person waits by a drum, no torch and no walkers", async (p) => {
    await figs(p, 1);
    const [first, second] = await rows(p);
    assert.deepEqual([first.map((f) => f.fig), second.length], [["waiter"], 0]);
    assert.ok(await onCards(p, first));
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, { mode: "window", query: HOME, cfg: { ...cfg("night"), preview: { date: "2026-12-01", condition: "clear-night", temperature: 22, phase: "night", rising: true } }, timeout: T_OUT });

  h.test("cards under 300 px: the rows stay inside their card, nobody hidden", async (p) => {
    await figs(p, 3);
    const [first] = await rows(p);
    assert.ok(await p.evaluate(() => T.decor("drums").every((b) => __rect(b).width < 300)), "a narrow card");
    assert.deepEqual(first.map((f) => f.fig).slice(0, 2), ["conch", "drum"]);
    assert.ok(ordered(first) && (await onCards(p, first)));
  }, { mode: "window", viewport: { width: 320, height: 800 }, query: { cols: 1, sections: 1 }, cfg: cfg("dawn"), timeout: T_OUT });

  for (const [phase, name, least] of [["dawn", "drum", 3], ["afternoon", "dancer", 2], ["morning", "marcher", 4], ["dusk", "torch-bearer", 3]]) {
    h.test(`no cards, ${phase}: along the bottom of the screen`, async (p) => {
      await until(p, ({ name, least }) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((e) => { const r = __rect(e); return r.left > 0 && r.right < innerWidth && +getComputedStyle(e).opacity > 0.9; }).length >= least, { name, least }, 40000);
      const at = await p.evaluate((name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((e) => +getComputedStyle(e).opacity > 0.9).map((e) => __rect(e).bottom - innerHeight), name);
      for (const d of at) assert.ok(Math.abs(d) < 6, `on the bottom edge: ${d}`);
      assert.deepEqual(p.errs, []);
    }, { mode: "window", query: { tiles: 0 }, cfg: cfg(phase), timeout: T_OUT });
  }
});

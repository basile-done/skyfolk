// Abbots Bromley Horn Dance on the mock dashboard: the morning's fetching from
// the church door and the dance, the dusk's last dance and the return, the
// small hours' lantern, the figures apart and clear of the door and turned
// away from it, wet cloth in the rain, a narrow screen and the lines along
// the bottom.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "horn-dance-gb";
// the demo dashboard: cards wide enough for the two lines
const DEMO = { demo: "home" };
const ON = { ...only(ID), shows: { cultures: ["uk"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", condition: "sunny", temperature: 12, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => {
    const r = a.getBoundingClientRect();
    return +getComputedStyle(a).opacity > 0.9 && r.left >= -1 && r.right <= innerWidth + 1 && r.bottom > 0 && r.top < innerHeight;
  });
  window.__horned = () => __seen("deerman").filter((a) => parseFloat(a.style.width) === 44);
  window.__door = () => T.decor("door")[0] || null;
  window.__doorFrame = () => { const d = __door(), img = d && d.querySelector("img"); if (!img) return null; return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0; };
  window.__facing = (a) => (a.querySelector(".fl").style.transform.includes("-1") ? -1 : 1);
  // figures standing on one line that overlap (their boxes by more than 2 px)
  window.__overlaps = () => {
    const f = ["deerman", "melodeon", "triangle", "hobbyhorse"].flatMap(__seen).map((a) => a.getBoundingClientRect());
    return f.flatMap((a, i) => f.slice(i + 1).filter((b) => Math.abs(a.bottom - b.bottom) < 4 && Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2)).length;
  };
  // the dancers on the door's line all face away from it (null: no door or nobody there)
  window.__away = () => {
    const d = __door();
    if (!d) return null;
    const k = d.getBoundingClientRect(), c = (k.left + k.right) / 2;
    const near = __seen("deerman").filter((a) => Math.abs(a.getBoundingClientRect().bottom - k.bottom) < 12);
    if (!near.length) return null;
    return near.every((a) => { const r = a.getBoundingClientRect(); return __facing(a) === Math.sign((r.left + r.right) / 2 - c); });
  };
  // test fn every 100 ms from now on while it gives true or false: how often, how often false
  window.__w = {};
  window.__watch = (key, fn) => {
    const s = (__w[key] = { n: 0, bad: 0 });
    setInterval(() => { const r = fn(); if (r == null) return; s.n++; if (!r) { s.bad++; s.at = s.at || ["deerman", "melodeon", "triangle", "hobbyhorse"].flatMap((k) => __seen(k).map((a) => { const q = a.getBoundingClientRect(); return `${k}:${q.left | 0}-${q.right | 0}/${q.bottom | 0}`; })).join(" "); } }, 100);
  };
});
// the gap between the two front dancers while the six stand in two lines,
// each change of it kept: they come close and fall back
const install2 = (p) => p.evaluate(() => {
  window.__gaps = [];
  setInterval(() => {
    const six = __horned().map((a) => a.getBoundingClientRect()).sort((a, b) => a.left - b.left);
    if (__door() || six.length !== 6) return;
    const g = Math.round(six[3].left - six[2].right);
    if (__gaps.at(-1) !== g) __gaps.push(g);
  }, 100);
  // the sheet a figure wears
  const S = sfTest.season("horn-dance-gb").internals.sprites();
  window.__wears = (a, sheet) => [...a.querySelectorAll("img.st")].some((i) => i.getAttribute("src") === S[sheet].url);
});
// how often the gap closed to the nearest (16 px or less) after standing open (28 or more)
const closings = (gaps) => { let open = false, n = 0; for (const g of gaps) { if (g >= 28) open = true; else if (g <= 16 && open) { n++; open = false; } } return n; };
const lines = () => __horned().length === 6 && __seen("melodeon").length + __seen("triangle").length > 0;

describe("Abbots Bromley Horn Dance", () => {
  h.test("morning: the door opens, horned dancers come out, then two lines of three face each other with the musicians, come close and fall back twice, apart all through the dance", async (p) => {
    await install(p);
    await install2(p);
    await p.evaluate(() => __watch("over", () => (!__door() && __horned().length === 6 ? __overlaps() === 0 : null)));
    await until(p, () => !!__door(), null, 30000);
    await until(p, () => __doorFrame() === 2, null, 30000);
    await until(p, () => __horned().length > 0, null, 30000);
    await until(p, () => !__door() && __horned().length === 6 && __seen("melodeon").length === 1 && __seen("triangle").length === 1, null, 60000);
    const got = await p.evaluate(() => {
      const six = __horned().sort((a, b) => a.getBoundingClientRect().left - b.getBoundingClientRect().left);
      return { facing: six.map(__facing), over: __overlaps() };
    });
    assert.deepEqual(got.facing, [1, 1, 1, -1, -1, -1]);
    assert.equal(got.over, 0);
    assert.equal(await p.evaluate(() => __all("hobbyhorse").length), 1);
    await until(p, () => __horned().length < 6, null, 30000);
    const w = await p.evaluate(() => __w.over);
    assert.ok(w.n >= 30, `sampled ${w.n} times`);
    assert.equal(w.bad, 0, `figures overlapped during the dance: ${w.at}`);
    const gaps = await p.evaluate(() => __gaps);
    assert.ok(closings(gaps) >= 2, `the gap between the front two: ${gaps}`);
  }, { mode: "window", query: DEMO, cfg: cfg({ phase: "morning" }), timeout: 150000 });

  h.test("dusk: the lines dance, then the door appears, the six walk in and it shuts", async (p) => {
    await install(p);
    await until(p, lines, null, 40000);
    assert.equal(await p.evaluate(() => !!__door()), false, "no door while they dance");
    await until(p, () => __doorFrame() === 2, null, 60000);
    await until(p, () => __horned().length > 0, null, 30000);
    await until(p, () => __doorFrame() === 0 && __horned().length === 0, null, 60000);
  }, { mode: "window", query: DEMO, cfg: cfg({ phase: "dusk", rising: false, condition: "cloudy" }), timeout: 180000 });

  h.test("small hours: one man with a lantern at the shut door, clear of it and turned away from it, no child and no horns", async (p) => {
    await install(p);
    await p.evaluate(() => __watch("away", __away));
    await until(p, () => !!__door() && __seen("deerman").length === 1, null, 40000);
    await until(p, () => {
      const a = __seen("deerman")[0], d = __door();
      if (!a || !d) return false;
      const r = a.getBoundingClientRect(), k = d.getBoundingClientRect();
      return !!a.querySelector("[data-lantern]") && (r.right <= k.left + 1 || r.left >= k.right - 1 || Math.abs(r.bottom - k.bottom) > 8);
    }, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__all("triangle").length, __horned().length, __doorFrame()]), [0, 0, 0]);
    await until(p, () => __w.away.n >= 60, null, 30000);
    assert.equal(await p.evaluate(() => __w.away.bad), 0, "he turned to the door");
  }, { mode: "window", query: DEMO, cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("evening, nothing remembered: a last dance and the horns go back in, then the shut door, dancers without horns and the hobby horse, apart and turned away from the door", async (p) => {
    await install(p);
    await p.evaluate(() => {
      // the shut door's scene: no horns left anywhere, the door shut
      window.__rest = () => __doorFrame() === 0 && !__all("deerman").some((a) => parseFloat(a.style.width) === 44) && __seen("deerman").length > 1 && __seen("hobbyhorse").length === 1;
      __watch("away", () => (__rest() ? __away() : null));
      __watch("over", () => (__rest() ? __overlaps() === 0 : null));
    });
    await until(p, lines, null, 40000);
    await until(p, () => __doorFrame() === 2, null, 60000);
    await until(p, () => __horned().length > 0, null, 30000);
    await until(p, () => __rest(), null, 90000);
    assert.deepEqual(await p.evaluate(() => [__horned().length, __doorFrame()]), [0, 0]);
    await until(p, () => __w.away.n >= 60 && __w.over.n >= 60, null, 60000);
    const w = await p.evaluate(() => __w);
    assert.equal(w.away.bad, 0, "a dancer turned to the door");
    assert.equal(w.over.bad, 0, "figures overlapped");
  }, { mode: "window", query: DEMO, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 300000 });

  h.test("rain on narrow tiles: the lines along the bottom of the screen, in wet cloth, apart from the walk in to the walk off", async (p) => {
    await install(p);
    await install2(p);
    // from the start: whenever two or more figures are on the screen
    await p.evaluate(() => __watch("over", () => (["deerman", "melodeon", "triangle", "hobbyhorse"].flatMap(__seen).length > 1 ? __overlaps() === 0 : null)));
    await until(p, lines, null, 40000);
    const got = await p.evaluate(() => ({
      bottoms: __horned().map((a) => Math.round(innerHeight - a.getBoundingClientRect().bottom)),
      wet: __horned().every((a) => ["hornsWWet", "hornsBWet", "leanWWet", "leanBWet"].some((k) => __wears(a, k))),
      horse: __seen("hobbyhorse").every((a) => __wears(a, "horseWet") || __wears(a, "horseWindWet")),
    }));
    assert.ok(got.bottoms.every((b) => b >= -2 && b <= 12), `${got.bottoms}`);
    assert.deepEqual([got.wet, got.horse], [true, true], "the wet sheets");
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    await until(p, () => __horned().length === 0, null, 40000);
    const w = await p.evaluate(() => __w.over);
    assert.ok(w.n >= 60, `sampled ${w.n} times`);
    assert.equal(w.bad, 0, `figures overlapped: ${w.at}`);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 150000 });

  h.test("narrow tiles: along the bottom edge every figure walks wholly off the screen before it is taken off", async (p) => {
    await install(p);
    // each figure's box and opacity at every frame; when one is taken off the
    // stage, where it was at the last frame
    await p.evaluate(() => {
      const W = (window.__off = { gone: [], bad: [], worst: 0 }), last = new Map();
      const tick = () => {
        for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) last.set(a, { r: a.getBoundingClientRect(), o: +getComputedStyle(a).opacity });
        requestAnimationFrame(tick);
      };
      tick();
      new MutationObserver((ms) => {
        for (const m of ms) for (const n of m.removedNodes) {
          const q = n.dataset && n.dataset.sfActor && last.get(n);
          if (!q) continue;
          // px of it still on the screen (0: wholly off, or faded out)
          const on = q.o < 0.05 ? 0 : Math.max(0, Math.min(q.r.right, innerWidth) - Math.max(q.r.left, 0));
          W.gone.push(n.dataset.sfActor);
          W.worst = Math.max(W.worst, on);
          if (on > 6) W.bad.push(`${n.dataset.sfActor}: ${q.r.left | 0}-${q.r.right | 0}, ${on | 0} px on`);
        }
      }).observe(document.body, { childList: true, subtree: true });
    });
    await until(p, lines, null, 40000);
    // the six, the musicians and the horse walk off at the end of the dance
    await until(p, () => __off.gone.filter((k) => k === "deerman").length >= 6 && ["melodeon", "triangle", "hobbyhorse"].every((k) => __off.gone.includes(k)), null, 60000);
    const w = await p.evaluate(() => __off);
    // a frame's step (6 px at this speed) is the most the last picture may lag
    assert.deepEqual(w.bad, [], `worst ${w.worst} px`);
  }, { mode: "window", cfg: cfg({ phase: "afternoon" }), timeout: 150000 });

  h.test("a phone: the six still dance, apart all through the dance", async (p) => {
    await install(p);
    await p.evaluate(() => __watch("over", () => (__horned().length === 6 ? __overlaps() === 0 : null)));
    await until(p, () => __horned().length === 6, null, 60000);
    await until(p, () => __horned().length < 6, null, 30000);
    const w = await p.evaluate(() => __w.over);
    assert.ok(w.n >= 30, `sampled ${w.n} times`);
    assert.equal(w.bad, 0, `figures overlapped during the dance: ${w.at}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ phase: "afternoon" }), timeout: 150000 });

  h.test("the day of 2027 by the date", async (p) => {
    await install(p);
    await until(p, () => __all("deerman").length > 0, null, 40000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-09-06", condition: "sunny", temperature: 12, phase: "afternoon" } }, timeout: 90000 });
});

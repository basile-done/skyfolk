// Lăsata Secului on the mock dashboard: the review links' lines, one test each, as far as a program can see them.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lasata-secului-ro";
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 5, preview: { date: "2027-03-14", condition, phase, rising: false, temperature: 6, ...o } });
// skip: the sequences of each time of day already played (so the next one is the skip-th)
const install = (p, skip = 0) => p.evaluate((skip) => {
  const frame = (img) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0;
  window.__people = () => [...document.querySelectorAll("#skyfolk-show [data-who]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
    const r = a.getBoundingClientRect();
    return { who: a.dataset.who, l: r.left, r: r.right, b: r.bottom, x: r.left + r.width / 2, f: frame(a.querySelector(".fr img.st")), d: a.querySelector(".fl").style.transform.includes("-1") ? -1 : 1 };
  });
  window.__fires = () => [...document.querySelectorAll('[data-sf-decor^="ls-fire"] .ember-w')].map((w) => {
    const r = w.getBoundingClientRect(), img = [...w.querySelectorAll(".ember-f img")].pop();
    return { x: r.left + r.width / 2, y: r.bottom, w: r.width, f: frame(img), blur: w.style.filter.includes("blur") };
  });
  window.__q = (s) => [...document.querySelectorAll(s)];
  if (skip) {
    let had = null;
    Object.defineProperty(wb, "lsDiary", { configurable: true, get: () => had, set: (v) => { if (v) for (let c = 0; c < 6; c++) v.n[c] = skip; had = v; } });
    wb.lsDiary = null;
  }
}, skip);
const state = (name) => `sfTest.season("${ID}").internals.FIRE_STATES.${name}`;
const F = { stand: 4, cup: 5, raise: 8, point: 9, ear: 10, dance: 12, cap: 14, sit: 17, out: 19 };
// The run restarted so that the skip takes hold from the first sequence.
const open = async (p, skip) => {
  await install(p, skip);
  await p.evaluate((id) => { sfTest.SHOW.stop(); wb.playSeasonal(`${id}:day`); }, ID);
};
const has = (p, fn, arg, ms = 60000) => until(p, fn, arg, ms);

// The scene on screen ends and the next one starts.
const next = async (p) => {
  const played = () => Object.values(wb.lsDiary.n).reduce((a, b) => a + b, 0);
  const n = await p.evaluate(played);
  await has(p, ([n, f]) => eval(f)() > n, [n, `(${played})`], 100000);
};

describe(ID, () => {
  h.test("night: two fires far apart, a lad with cupped hands, marks, nobody near a fire", async (p) => {
    await open(p, 0);
    await has(p, (cup) => __people().some((m) => m.who === "lad" && m.f === cup) && __q('[data-ls="mark"]').length === 3, F.cup);
    const [fires, people] = await p.evaluate(() => [__fires(), __people()]);
    assert.equal(fires.length, 2);
    assert.ok(Math.hypot(fires[0].x - fires[1].x, fires[0].y - fires[1].y) > 200, "far apart");
    for (const m of people) for (const f of fires) if (Math.abs(m.b - f.y) < 20) assert.ok(Math.abs(m.x - f.x) - 26 - 11 >= 44, `${m.who} two body widths from the fire`);
    await has(p, () => __people().some((m) => m.who === "fargirl" && m.f === 5));
    await has(p, () => __q('#skyfolk-show [data-who="child"] .sq').some((e) => new DOMMatrixReadOnly(getComputedStyle(e).transform).m42 < -4));
    await next(p);
  }, { cfg: cfg("clear-night", "night"), timeout: 240000, viewport: PHONE });

  h.test("dusk: the twig at arm's length to the unlit pile, then back, and a second glow", async (p) => {
    await open(p, 0);
    await has(p, () => __q('#skyfolk-show [data-who="lad"] img[data-look="twig"]').length === 1 && __fires().length === 2);
    assert.deepEqual(await p.evaluate(() => __fires().map((f) => f.f)), await p.evaluate((s) => [eval(s), eval(s)], state("p6")));
    await has(p, (point) => __people().some((m) => m.who === "child" && m.f === point), F.point);
    const [fires, lad, lit] = await p.evaluate((s) => [__fires(), __people().find((m) => m.who === "lad"), eval(s)], state("p6"));
    assert.ok(fires.every((f) => f.f !== lit), "both burn");
    const near = fires.reduce((a, b) => (Math.abs(b.y - lad.b) < Math.abs(a.y - lad.b) ? b : a));
    assert.ok(Math.abs(lad.x - near.x) - 26 - 11 >= 44);
    await next(p);
  }, { cfg: cfg("partlycloudy", "dusk"), timeout: 240000, viewport: PHONE });

  h.test("night, second sequence: five in a ring with joined hands", async (p) => {
    await open(p, 1);
    await has(p, () => __people().filter((m) => m.f === 12 || m.f === 13).length === 5);
    await next(p);
  }, { cfg: cfg("clear-night", "night"), timeout: 240000, viewport: PHONE, mode: "window", query: { demo: "home" } });

  h.test("night, third sequence: an open pie and a wedge", async (p) => {
    await open(p, 2);
    await has(p, () => __q('#skyfolk-show [data-who="lad"] img[data-look="pie"]').length >= 1 && __q('#skyfolk-show [data-who="child"] img[data-look="wedge"]').length >= 1);
    await next(p);
  }, { cfg: cfg("clear-night", "night"), timeout: 240000, viewport: PHONE });

  h.test("night, seventh sequence: low embers and a lad sitting", async (p) => {
    await open(p, 6);
    await has(p, (sit) => __people().some((m) => m.who === "lad" && m.f === sit), F.sit);
    await has(p, (s) => { const v = eval(s); return __fires().length === 2 && __fires().every((f) => f.f >= v[0] && f.f < v[0] + v[1]); }, state("embers"));
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => __fires().length), 2, "one fire a card");
    await next(p);
  }, { cfg: cfg("clear-night", "night"), timeout: 240000, viewport: PHONE });

  h.test("morning: stalks carried to an unlit pile", async (p) => {
    await open(p, 0);
    await has(p, () => __q('#skyfolk-show [data-who="child"] img[data-look="bundle"]').length === 1);
    assert.deepEqual(await p.evaluate((s) => [__fires()[0].f, eval(s)], state("p3")).then(([a, b]) => a === b), true);
    // both bundles are laid on the pile and stay there until it takes its next step
    await has(p, () => __q('[data-ls="bundle"]').length === 2);
    const [on, pile] = await p.evaluate(() => [__q('[data-ls="bundle"]').map((e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, b: r.bottom }; }), __fires()[0]]);
    assert.ok(on.every((b) => Math.abs(b.x - pile.x) < 24 && pile.y - b.b < 34), JSON.stringify([on, pile]));
    await next(p);
  }, { cfg: cfg("sunny", "morning", { rising: true }), timeout: 240000, viewport: PHONE });

  h.test("morning, second sequence: the cap at the chest before a door", async (p) => {
    await open(p, 1);
    await has(p, (cap) => __q('[data-ls="door"]').length === 1 && __people().some((m) => m.who === "oldman" && m.f === cap), F.cap);
    await has(p, () => __people().some((m) => m.who === "oldman" && (m.f === 26 || m.f === 28)) && __people().some((m) => m.who === "oldwoman" && (m.f === 15 || m.f === 25)));
    await next(p);
  }, { cfg: cfg("sunny", "morning", { rising: true }), timeout: 240000, viewport: PHONE });

  h.test("afternoon: a pie on a table indoors, a window behind", async (p) => {
    await open(p, 0);
    await has(p, () => __q('[data-sf-decor="ls-room"] [data-window]').length === 1 && __q('[data-sf-actor="table"]').length === 1 && __q('[data-ls="pie"]').length >= 1);
    assert.equal(await p.evaluate(() => __q('#skyfolk-show [data-who] img[data-look="umbrella"]').length), 0);
    // the room goes with the people, not after them
    await has(p, () => __q('[data-sf-actor="table"]').length === 0);
    await has(p, () => __q('[data-sf-decor="ls-room"] [data-window]').length === 0, undefined, 2500);
    await next(p);
  }, { cfg: cfg("sunny", "afternoon"), timeout: 240000, viewport: PHONE });

  h.test("night, wind: a hand behind an ear", async (p) => {
    await open(p, 0);
    await has(p, (ear) => __people().some((m) => m.f === ear), F.ear);
    await next(p);
  }, { cfg: cfg("windy", "night"), timeout: 240000, viewport: PHONE });

  h.test("night, rain: low fires, hands cupped, no umbrella", async (p) => {
    await open(p, 0);
    await has(p, (cup) => __people().some((m) => m.f === cup), F.cup);
    assert.equal(await p.evaluate(() => __q('#skyfolk-show img[data-look="umbrella"]').length), 0);
    assert.ok(await p.evaluate((s) => { const v = eval(s); return __fires().every((f) => f.f >= v[0] && f.f < v[0] + v[1]); }, state("low")));
    await next(p);
  }, { cfg: cfg("rainy", "night"), timeout: 240000, viewport: PHONE });

  h.test("night, fog: the far fire is a glow without a shape", async (p) => {
    await open(p, 0);
    await has(p, () => __fires().length === 2 && __fires().filter((f) => f.blur).length === 1);
    await next(p);
  }, { cfg: cfg("fog", "night"), timeout: 240000, viewport: PHONE });

  h.test("a narrow card: the shouter only", async (p) => {
    await open(p, 0);
    await has(p, () => __people().some((m) => m.f === 5));
    assert.deepEqual(await p.evaluate(() => [__people().map((m) => m.who), __fires().length]), [["lad"], 0]);
    await next(p);
  }, { cfg: cfg("clear-night", "night"), query: { cols: 2, stack: "0" }, viewport: { width: 500, height: 800 }, timeout: 240000 });

  h.test("no wide card: a lad and a girl at the two ends of the bottom edge, no fire", async (p) => {
    await open(p, 0);
    await has(p, () => __people().filter((m) => m.f === 5).length === 2);
    const [people, fires, W, H] = await p.evaluate(() => [__people(), __fires(), innerWidth, innerHeight]);
    assert.equal(fires.length, 0);
    assert.ok(people.every((m) => m.b > H - 8));
    const xs = people.map((m) => m.x).sort((a, b) => a - b);
    assert.ok(xs[0] < 60 && xs[1] > W - 60);
    await next(p);
  }, { cfg: cfg("clear-night", "night"), query: { cols: 4, stack: "0" }, viewport: PHONE, timeout: 240000 });

  h.test("one usable card: the near group shouts, listens and waves towards the far edge", async (p) => {
    await p.evaluate(() => window.mock.tiles.slice(1).forEach((t) => { t.style.width = "150px"; }));
    await open(p, 0);
    const near = () => p.evaluate(() => [__fires(), __people()]);
    for (const f of [F.cup, F.raise]) {
      await has(p, (f) => __people().some((m) => m.who === "lad" && m.f === f), f);
      const [fires, people] = await near();
      assert.equal(fires.length, 1);
      assert.equal(people.length, 3);
      // the fire is at the card's left end, the answer comes from the right
      assert.ok(people.every((m) => m.x > fires[0].x && m.d === 1), `pose ${f}: ${JSON.stringify(people)}`);
    }
    await next(p);
  }, { cfg: cfg("clear-night", "night"), query: { cols: 1, sections: 1, tiles: 3, stack: "0", gap: 90 }, viewport: { width: 600, height: 800 }, mode: "window", timeout: 240000 });

  h.test("one row of cards of different heights under the strip: nobody stands on a card's face", async (p) => {
    await open(p, 0);
    await has(p, () => __people().filter((m) => m.f === 5).length === 2);
    const [people, fires, H] = await p.evaluate(() => [__people(), __fires(), innerHeight]);
    assert.equal(fires.length, 0);
    assert.ok(people.every((m) => m.b > H - 8), JSON.stringify(people));
    await next(p);
  }, { cfg: cfg("clear-night", "night"), query: { cols: 1, sections: 3, tiles: 1, stack: "0", gap: 8 }, viewport: { width: 1280, height: 800 }, mode: "window", timeout: 240000 });
});

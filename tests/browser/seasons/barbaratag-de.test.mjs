// Barbaratag on the mock dashboard: the twigs cut and stood in the vase, the
// vase with its bare twigs really on the page at 1280 and 390 px, the tags,
// the jug at dusk, one bud at night, the small hours, the figure whole on a
// phone, the bottom edge without cards and the real date. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "barbaratag-de";
const cfg = (condition, phase, extra = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...extra } });
// In the page: what the window and the tree show now (null without them).
const install = (p) => p.evaluate(() => {
  const one = (id, sel) => T.decor(id).flatMap((g) => [...g.querySelectorAll(sel)]).pop() || null;
  window.__win = () => {
    const v = one("barbara-window", "[data-vase]"), t = one("barbara-window", "[data-twigs]"), g = one("barbara-window", "[data-tags]"), s = one("barbara-window", "[data-sky]");
    return t && { water: +v.dataset.vase, twigs: +t.dataset.twigs, bud: +t.dataset.bud, tags: +g.dataset.tags, sky: s.dataset.sky };
  };
  window.__tree = () => { const t = one("barbara-tree", "[data-tree]"); return t && +t.dataset.tree; };
  // The vase with bare twigs as it stands on the page: drawn, not faded, inside the screen.
  window.__heart = () => ["[data-window]", "[data-vase]", "[data-twigs]"].map((sel) => {
    const el = one("barbara-window", sel);
    if (!el) return false;
    const r = el.getBoundingClientRect(), img = el.querySelector("img");
    let op = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) op *= parseFloat(getComputedStyle(n).opacity);
    return img.complete && img.naturalWidth > 0 && r.width >= 50 && r.height >= 50 && r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && op > 0.9;
  });
});
const win = (p, want, ms = 45000) => until(p, (want) => { const w = window.__win && __win(); return w && Object.entries(want).every(([k, v]) => w[k] === v); }, want, ms);
const state = (p) => p.evaluate(() => __win());
const heart = async (p) => {
  await win(p, { twigs: 3 });
  await until(p, () => __heart().every(Boolean), null, 10000);
  assert.deepEqual(await p.evaluate(() => __heart()), [true, true, true], "window, vase and twigs on the page");
};

describe("barbaratag-de", () => {
  h.test("the morning: three twigs leave the tree and stand in the vase", async (p) => {
    await install(p);
    await win(p, { twigs: 0, water: 2 }, 20000);
    assert.equal(await p.evaluate(() => __tree()), 0, "the tree still has its three");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="gardener"] [data-look="bunch"]'), null, 30000);
    await heart(p);
    assert.equal(await p.evaluate(() => __tree()), 3, "all three cut");
    assert.equal((await state(p)).tags, 0);
  }, { mode: "window", cfg: cfg("sunny", "morning"), timeout: 120000 });

  h.test("the morning at 390 px: the heart on the page; the figure, the window and the tree stay whole", async (p) => {
    await install(p);
    await win(p, { twigs: 0 }, 20000);
    const bad = await p.evaluate(async () => {
      const out = [], t0 = performance.now();
      let seen = 0;
      while (performance.now() - t0 < 25000 && !(__win().twigs === 3 && seen > 20)) {
        for (const a of document.querySelectorAll('#skyfolk-show [data-sf-actor="gardener"]')) {
          if (parseFloat(getComputedStyle(a).opacity) <= 0.5) continue;
          seen++;
          const r = a.getBoundingClientRect();
          if (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight) out.push(`gardener ${Math.round(r.left)}..${Math.round(r.right)}`);
        }
        for (const el of [...T.decor("barbara-window"), ...T.decor("barbara-tree")].flatMap((g) => [...g.querySelectorAll("[data-window], [data-tree]")])) {
          const r = el.getBoundingClientRect();
          if (r.width && (r.left < 0 || r.right > innerWidth)) out.push(`prop ${Math.round(r.left)}..${Math.round(r.right)}`);
        }
        await new Promise((r) => setTimeout(r, 100));
      }
      if (seen <= 20) out.push("the gardener was not seen");
      return [...new Set(out)];
    });
    assert.deepEqual(bad, []);
    await heart(p);
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "morning"), timeout: 120000 });

  h.test("the afternoon: the heart on the page, then a tag on each twig", async (p) => {
    await install(p);
    await win(p, { twigs: 3, tags: 0 }, 20000);
    await heart(p);
    await win(p, { tags: 3 });
  }, { mode: "window", cfg: cfg("cloudy", "afternoon"), timeout: 90000 });

  h.test("the night at 390 px: the dark window, the heart, one bud swells", async (p) => {
    await install(p);
    await win(p, { twigs: 3, bud: 0, sky: "stars" }, 20000);
    await heart(p);
    await win(p, { bud: 1 });
  }, { mode: "window", viewport: PHONE, cfg: cfg("clear-night", "night"), timeout: 90000 });

  h.test("dusk: the vase is topped up", async (p) => {
    await install(p);
    await win(p, { water: 1, twigs: 3, tags: 3 }, 20000);
    await win(p, { water: 2 });
  }, { mode: "window", cfg: cfg("cloudy", "dusk"), timeout: 90000 });

  h.test("the small hours: no twigs in yet, the empty vase is filled, the tree is whole", async (p) => {
    await install(p);
    await win(p, { water: 0, twigs: 0 }, 20000);
    assert.equal(await p.evaluate(() => __tree()), 0);
    await win(p, { water: 2, twigs: 0 });
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true }), timeout: 90000 });

  h.test("no cards: the vase with its twigs carried along the bottom edge", async (p) => {
    await until(p, () => {
      const v = document.querySelector('#skyfolk-show [data-sf-actor="gardener"] [data-look="held"]');
      if (!v) return false;
      const r = v.getBoundingClientRect();
      return r.left >= 0 && r.right <= innerWidth && r.width > 0 && innerHeight - r.bottom < 60;
    }, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("barbara-window").length), 0, "no window without a card");
  }, { mode: "window", viewport: PHONE, cfg: cfg("sunny", "afternoon"), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  for (const [date, want] of [["2027-12-03", false], ["2027-12-04", true], ["2027-12-05", false]]) {
    h.test(`on its real date (this show alone): ${date} ${want ? "plays" : "nothing"}`, async (p) => {
      const got = await p.evaluate(() => { const b = sfTest.seasonFor(wb); return b ? [b.id, b.part] : null; });
      assert.deepEqual(got, want ? [ID, "day"] : null);
      if (want) await until(p, () => T.decor("barbara-window").length, null, 20000);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  }
});

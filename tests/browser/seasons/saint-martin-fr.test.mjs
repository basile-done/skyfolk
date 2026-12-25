// La Saint-Martin on the mock dashboard: the day before (the beets waiting,
// the carving, the lantern on the windowsill) and the day (the lantern on the
// sill in the small hours, the row of lanterns, the walk: the search, the
// donkey out from behind the dune, the buns, the donkey led back), everyone
// at a place of their own on every layout, each weather's look, no cards, and
// the real dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-martin-fr";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 9, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__body = (el) => __frame(el && el.querySelector("img.st"));
  window.__x = (el) => { const r = __rect(el); return (r.left + r.right) / 2; };
  // the figures of the walk in view now: [name, middle]
  window.__cast = () => ["lantern-child", "donkey", "neighbour"].flatMap((n) => __seen(n).map((a) => [n, __x(a)]));
  window.__spot = (id) => { const d = T.decor(id)[0]; return d ? __frame(d.querySelector("[data-spot]")) : null; };
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; });
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("La Saint-Martin", () => {
  // Watches one walk from the first child to the last one gone, a sample every
  // 100 ms: what a viewer sees of the search, the finding, the buns and the way back.
  const watch = (p) => p.evaluate(async () => {
    const S = { kids: 0, raised: 0, raisedBefore: 0, turned: 0, moved: 0, ears: 0, lying: 0, masked: true, outX: [], offered: 0, bunsMax: 0, bunBack: 0, leftAlone: 0, led: 0, ropeGap: [], pileUp: [], neighbour: 0, slip: 0, thrown: 0, bitten: 0, bunsLed: 0, homeGap: 999, homePairs: 0, stoodAt: 0 };
    const kids = () => __seen("lantern-child"), t0 = performance.now();
    let still = new Map(), before = [], out = false, gone = 0;
    while (performance.now() - t0 < 60000) {
      const k = kids(), dk = __seen("donkey")[0], nb = __seen("neighbour")[0], all = [...k, ...(dk ? [dk] : []), ...(nb ? [nb] : [])];
      S.kids = Math.max(S.kids, k.length);
      const now = new Map(all.map((a) => [a, __x(a)]));
      // standing still for two samples: nobody on somebody else's place
      const stand = all.filter((a) => still.has(a) && Math.abs(still.get(a) - now.get(a)) < 1 && k.length);
      for (let i = 0; i < stand.length; i++) for (let j = i + 1; j < stand.length; j++) {
        const gap = Math.abs(now.get(stand[i]) - now.get(stand[j]));
        if (gap < 34) S.pileUp.push([stand[i].dataset.sfActor, stand[j].dataset.sfActor, Math.round(gap)]);
      }
      // on the way home (the rope is on): the gap between any two who are both walking
      if (dk && dk.querySelector('[data-look="rope"]')) {
        const going = all.filter((a) => still.has(a) && Math.abs(still.get(a) - now.get(a)) > 2);
        for (let i = 0; i < going.length; i++) for (let j = i + 1; j < going.length; j++) { S.homePairs++; S.homeGap = Math.min(S.homeGap, Math.round(Math.abs(now.get(going[i]) - now.get(going[j])))); }
      } else if (dk && nb) { const s = __rect(T.decor("dune")[0].querySelector("[data-spot]")); S.stoodAt = Math.round(Math.abs(__x(dk) - (s.left + s.right) / 2)); }
      const f = dk ? __body(dk) : null, mask = !!document.querySelector("#skyfolk-show [data-front]");
      if (f === 7) S.lying++;
      if (f === 8) S.ears++;
      if (dk && f >= 7 && !mask) S.masked = false;
      const up = k.filter((a) => __body(a) === 7);
      if (up.length) { S.raised++; if (f === 7) S.raisedBefore++; }
      if (f === 7 && new Set(k.map((a) => /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform))).size > 1) S.turned++;
      if (f === 7 && k.length === before.length && k.some((a, i) => Math.abs(__x(a) - before[i]) > 1)) S.moved++;
      if (dk && f < 7) { S.outX.push(Math.round(__x(dk))); out = true; }
      if (nb) { S.neighbour++; if (nb.querySelector('[data-look="offer"]')) S.offered++; }
      if ([...document.querySelectorAll("#skyfolk-show > div")].some((e) => !e.dataset.sfActor && !("front" in e.dataset) && e.querySelector("img"))) S.thrown++;
      const buns = k.filter((a) => a.querySelector('[data-look="bun"]'));
      S.bunsMax = Math.max(S.bunsMax, buns.length);
      if (buns.some((a) => __frame(a.querySelector('[data-look="bun"]')) === 1)) S.bitten++;
      if (dk && dk.querySelector('[data-look="rope"]')) S.bunsLed = Math.max(S.bunsLed, buns.length);
      for (const a of buns) { const b = __rect(a.querySelector('[data-look="bun"]')), m = (b.left + b.right) / 2, faces = /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1; if ((m - __x(a)) * faces < 0) S.bunBack++; }
      if (k.some((a) => __body(a) === 5)) S.slip++;
      const rope = dk && dk.querySelector('[data-look="rope"]');
      if (rope) { S.led++; const n = k.map((a) => Math.abs(__x(a) - __x(dk))); if (n.length) S.ropeGap.push(Math.round(Math.min(...n))); }
      if (dk && !k.length) S.leftAlone++;
      still = now; before = k.map(__x);
      if (out && !dk && !k.length && ++gone > 3) return S;
      await new Promise((r) => setTimeout(r, 100));
    }
    return { ...S, late: true };
  });
  const ownPlaces = (S) => assert.deepEqual(S.pileUp, [], "two figures stand on one place");
  // the donkey leaves with a child right in front of it, the rope's length away, to the end
  const ledBack = (S) => {
    assert.ok(S.led > 10, `on the lead rope: ${S.led}`);
    assert.ok(Math.max(...S.ropeGap) <= 66 && Math.min(...S.ropeGap) >= 50, `rope: ${Math.min(...S.ropeGap)}-${Math.max(...S.ropeGap)}`);
    assert.ok(S.leftAlone <= 4, `alone: ${S.leftAlone} samples`); // only its tail as it goes off the screen's edge
  };
  // nobody walks on top of anybody else on the way home
  const apart = (S) => {
    assert.ok(S.homePairs > 20, `walkers sampled: ${S.homePairs}`);
    assert.ok(S.homeGap >= 50, `the smallest gap on the way home: ${S.homeGap} px`);
  };
  const found = (S, out = 60) => {
    assert.ok(!S.late, "the walk ends");
    assert.ok(S.masked && S.ears > 2, `the ears over the dune: ${S.ears}`);
    assert.ok(Math.max(...S.outX) - Math.min(...S.outX) > out, "it walks out from behind the dune");
  };
  const given = (S, n) => {
    assert.equal(S.bunsMax, n, "a bun for each child");
    assert.ok(S.offered >= n * 4, `handed over: ${S.offered}`);
    assert.ok(S.bitten > 0, "the first child eats its bun");
    assert.equal(S.bunsLed, n - 1, "the others carry theirs home");
    assert.equal(S.thrown, 0, "no bun in the air");
    assert.equal(S.bunBack, 0, "the bun is in front of the child");
  };

  // The whole walk on the default layout (cards 146 px wide), three small
  // cards in a row, and both at phone width: a place for everyone on each.
  for (const [name, o] of [["the default dashboard", {}], ["three narrow cards in a row", { query: { cols: "3" } }], ["a phone", { viewport: PHONE }], ["a phone with three cards in a row", { viewport: PHONE, query: { cols: "3" } }]]) {
    h.test(`the walk at dusk on ${name}: the search, the donkey out from behind the dune, a bun handed to each child, the donkey led back`, async (p) => {
      await install(p);
      await until(p, () => __seen("lantern-child").length >= 1, null, 20000);
      assert.deepEqual(await ctxOf(p), [ID, "day", "dusk"]);
      assert.ok(await p.evaluate(() => __seen("lantern-child").every((a) => a.querySelector('[data-look="lantern"]') && a.querySelector(".glow"))));
      const S = await watch(p);
      assert.ok(S.kids >= 2, `children: ${S.kids}`);
      ownPlaces(S);
      assert.ok(S.raisedBefore > 5 && S.turned > 3 && S.moved > 5, `the search: ${JSON.stringify([S.raisedBefore, S.turned, S.moved])}`);
      found(S);
      assert.ok(S.neighbour > 10, "the neighbour");
      given(S, S.kids);
      ledBack(S); apart(S);
    }, { mode: "window", ...o, cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "dusk" }), timeout: 120000 });
  }

  // Rows of cards only 250 px long hold the short scene and no more (two children
  // closer up, the donkey half out from behind the dune), calm and in a storm.
  for (const [name, condition] of [["at dusk", "cloudy"], ["in a storm", "lightning-rainy"]]) {
    h.test(`the walk ${name} on a very short row: two children, and still a bun each from the neighbour and the donkey led back`, async (p) => {
      await install(p);
      await p.evaluate(() => { for (const g of new Set(mock.tiles.map((t) => t.getRootNode().host))) g.style.width = "250px"; });
      await until(p, () => __seen("lantern-child").length >= 1, null, 20000);
      const S = await watch(p);
      assert.equal(S.kids, 2);
      assert.ok(S.stoodAt >= 24 && S.stoodAt <= 32, `the donkey ${S.stoodAt} px from the dune's middle: the short scene`);
      ownPlaces(S); found(S, 30); given(S, 2); ledBack(S); apart(S);
    }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:day`, { condition, phase: "dusk" }), timeout: 120000 });
  }

  h.test("the walk in a storm: hoods, no search and no lying in wait, the ears show at once, the donkey still led back", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").length >= 1, null, 20000);
    const S = await watch(p);
    assert.equal(S.lying + S.raisedBefore, 0, "no search");
    found(S); ownPlaces(S); given(S, S.kids); ledBack(S); apart(S);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "dusk" }), timeout: 120000 });

  h.test("the walk in rain: every child's hood up, no umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").length >= 2, null, 30000);
    assert.ok(await p.evaluate(() => __seen("lantern-child").every((a) => a.querySelector('[data-look="hood"]') && !a.querySelector('[data-look="umbrella"]'))));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("the walk in wind: a hand cupped round each lantern (the shielded frames), the grass leaning", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").length >= 2, null, 30000);
    assert.ok(await p.evaluate(() => __seen("lantern-child").every((a) => __frame(a.querySelector('[data-look="lantern"]')) >= 4)));
    assert.equal(await p.evaluate(() => __spot("dune")), 1);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "windy", phase: "dusk" }), timeout: 90000 });

  h.test("the walk in fog: wide glows, a second search before the donkey shows", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").length >= 2, null, 30000);
    assert.ok(await p.evaluate(() => __seen("lantern-child").every((a) => a.querySelector("[data-glow]").offsetWidth >= 60)));
    // the first child goes up to the dune (its nearest place) and back, twice
    const trips = await p.evaluate(async () => {
      let n = 0, near = false;
      const t0 = performance.now(), dune = __rect(T.decor("dune")[0].querySelector("[data-spot]")), mid = (dune.left + dune.right) / 2;
      while (performance.now() - t0 < 30000) {
        const dk = __seen("donkey")[0], x = __seen("lantern-child").map((a) => Math.abs(__x(a) - mid));
        if (dk && __body(dk) !== 7) return n;
        const close = Math.min(...x) < 90;
        if (close && !near) n++;
        near = close;
        await new Promise((r) => setTimeout(r, 60));
      }
      return n;
    });
    assert.equal(trips, 2);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "dusk" }), timeout: 90000 });

  h.test("the walk in snow: snow on the dune, in front of the donkey too, and on every head", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").length >= 2, null, 30000);
    assert.ok(await p.evaluate(() => __seen("lantern-child").every((a) => a.querySelector('[data-look="snow"]'))));
    const src = await p.evaluate(() => [T.decor("dune")[0].querySelector("[data-spot] img").src, document.querySelector("#skyfolk-show [data-front] img").src]);
    assert.equal(src[0], src[1], "the same dune in front");
    const white = await p.evaluate(async (s) => {
      const i = new Image(); i.src = s; await i.decode();
      const c = document.createElement("canvas"); c.width = i.naturalWidth; c.height = i.naturalHeight;
      const g = c.getContext("2d"); g.drawImage(i, 0, 0);
      const d = g.getImageData(0, 0, c.width, c.height).data; let n = 0;
      for (let k = 0; k < d.length; k += 4) if (d[k + 3] && d[k] > 235 && d[k + 1] > 235 && d[k + 2] > 235) n++;
      return n;
    }, src[0]);
    assert.ok(white > 40, `white px on the dune: ${white}`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "night", rising: false }), timeout: 90000 });

  h.test("the walk on a dry freezing night: one child slips on the ice", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").some((a) => __body(a) === 5), null, 30000);
    assert.equal(await p.evaluate(() => __seen("lantern-child").filter((a) => __body(a) === 5).length), 1);
  }, { mode: "window", cfg: { ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: -6, condition: "clear-night", phase: "night", rising: false } }, timeout: 60000 });

  h.test("the day by daylight: the lanterns in a row, two children come to look", async (p) => {
    await install(p);
    await until(p, () => T.decor("row").length === 1, null, 15000);
    await until(p, () => __seen("child-0").length && __seen("child-1").length, null, 30000);
    await until(p, () => __frame(__seen("child-0")[0] && __seen("child-0")[0].querySelector("img.st")) === 9, null, 30000);
    assert.equal(await p.evaluate(() => __seen("lantern-child").length), 0);
    assert.ok(await p.evaluate(() => Math.abs(__x(__seen("child-0")[0]) - __x(__seen("child-1")[0])) >= 34), "a place for each");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day's small hours: one lantern on the windowsill, softly lit and steady, and the cat; no doorstep", async (p) => {
    await install(p);
    await until(p, () => T.decor("window").length === 1 && __seen("cat").length === 1, null, 30000);
    const glow = await p.evaluate(() => [...T.decor("window")[0].querySelectorAll(".glow")].map((g) => ({ op: +getComputedStyle(g).opacity, anim: g.getAnimations().length })));
    assert.equal(glow.length, 1, "one lantern's glow");
    assert.ok(glow[0].op > 0 && glow[0].op < 0.6, `softly lit: ${glow[0].op}`);
    assert.equal(glow[0].anim, 0, "steady: nothing animates the glow");
    assert.equal(await p.evaluate(() => T.decor("door").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the day before, small hours: the beets and the cat", async (p) => {
    await install(p);
    await until(p, () => T.decor("beets").length === 1 && __seen("cat").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the day before, morning: the beet on the table goes a stage further while the child carves", async (p) => {
    await install(p);
    await until(p, () => __spot("table") === 1, null, 15000);
    await until(p, () => __seen("child-1").some((a) => [7, 8].includes(__frame(a.querySelector("img.st")))), null, 30000);
    // the knife's tip is on the beet: the child's box reaches into it
    const over = await p.evaluate(() => {
      const spot = T.decor("table")[0].querySelector("[data-spot]"), t = __rect(spot), k = __rect(__seen("child-1")[0]);
      const mir = /scaleX\(-1\)/.test(spot.firstChild.style.transform), beet = mir ? [t.right - 30, t.right - 8] : [t.left + 8, t.left + 30];
      return Math.min(beet[1], k.right) - Math.max(beet[0], k.left);
    });
    assert.ok(over >= 2 && over <= 10, `into the beet: ${over} px`);
    await until(p, () => __spot("table") === 2, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day before, dusk: the lantern on the windowsill with its glow, and the child", async (p) => {
    await install(p);
    await until(p, () => T.decor("window").length === 1 && !!T.decor("window")[0].querySelector(".glow"), null, 15000);
    await until(p, () => __seen("child-0").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "cloudy", phase: "dusk" }), timeout: 60000 });

  h.test("no cards: the children and the donkey on its rope stroll along the bottom edge, apart from each other", async (p) => {
    await install(p);
    await until(p, () => __seen("lantern-child").length >= 1 && __seen("donkey").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("dune").length), 0);
    await until(p, () => __cast().length === 4, null, 20000);
    const xs = await p.evaluate(() => __cast().map((c) => c[1]).sort((q, r) => q - r));
    assert.ok(xs.every((x, i) => !i || x - xs[i - 1] >= 34), `apart: ${xs.map(Math.round)}`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "dusk" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real dates (this show alone): the day before on 9 November 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "lead", "afternoon"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-09", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("on its real dates: the walk on 10 November 2027", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await ctxOf(p), [ID, "day", "dusk"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-10", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });

  h.test("11 November plays nothing of it", async (p) => {
    assert.equal(await ever(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "saint-martin-fr"); }, 6000), false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-11", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });
});

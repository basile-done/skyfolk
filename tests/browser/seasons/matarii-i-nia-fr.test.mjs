// Matari'i i ni'a on the mock dashboard: the float, the dancers and the table
// in the afternoon; at dusk the cluster coming up over the sea and the people
// looking; under cloud no cluster; the evening with its blossoms; the small
// hours before the day; the hour and the weather changing live; rain and storm
// at the shore; the procession's spacing; dashboards without a card for the
// float or for the shore; a scroll; a narrow screen; the real date and the day
// before it.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "matarii-i-nia-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2026-10-01", temperature: 26, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  // on a card or, without one, along the bottom; while it cross-fades the new picture (the last)
  window.__shore = () => T.decor("matarii-shore").pop() || [...document.querySelectorAll('#skyfolk-show [data-sf-actor="shore"] > div')].pop() || null;
  window.__pictures = () => [...document.querySelectorAll(".mt-shore")].map((e) => e.parentElement);
  window.__op = (el) => +getComputedStyle(el).opacity;
  // the procession as it stands: the float and the dancers wholly or partly on screen
  window.__line = () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="float"], #skyfolk-show [data-sf-actor="dancer"]')].filter((a) => __op(a) > 0.02).map((a) => { const r = a.getBoundingClientRect(); return { who: a.dataset.sfActor, l: r.left, r: r.right, x: (r.left + r.right) / 2 }; }).filter((r) => r.r > 0 && r.l < innerWidth);
  // the spacing of the n in sight, sampled for ms, or until the procession is over: the worst overlap of two
  // boxes, the narrowest and widest gap between neighbours once all are up,
  // the most in sight, and whether a table that came was still there, whole, at the end
  window.__watchLine = async (ms, n) => {
    const o = { overlap: 0, min: 1e9, max: 0, most: 0, frames: [], table: 0, dips: 0, alone: 0 }, t0 = performance.now();
    while (performance.now() - t0 < ms) {
      const L = __line().sort((a, b) => a.x - b.x), t = T.decor("matarii-table")[0], op = t ? __op(t) * __op(t.parentElement) : 0;
      if (op < o.table - 0.05) o.dips++;
      o.table = Math.max(o.table, op);
      if (o.most && !L.length) break;
      o.most = Math.max(o.most, L.length);
      for (let i = 1; i < L.length; i++) o.overlap = Math.max(o.overlap, L[i - 1].r - L[i].l);
      if (L.length === n && L[0].l >= 0 && L[n - 1].r <= innerWidth) for (let i = 1; i < n; i++) { const g = L[i].l - L[i - 1].r; o.min = Math.min(o.min, g); o.max = Math.max(o.max, g); }
      if (L.length && !L.some((a) => a.who === "float")) o.alone++;
      for (const d of document.querySelectorAll('#skyfolk-show [data-sf-actor="dancer"] img.st')) { const m = /translateX\((-?[\d.]+)px\)/.exec(d.style.transform), f = m ? Math.round(-m[1] / d.closest(".a").offsetWidth) : 0; if (!o.frames.includes(f)) o.frames.push(f); }
      await __sleep(80);
    }
    return o;
  };
  window.__people = () => [...(__shore() ? __shore().querySelectorAll(".mt-p") : [])];
  // the cluster's top and bottom, and the horizon, from the top of the picture
  window.__stars = () => {
    const s = __shore(), el = s && s.querySelector(".mt-stars"), sea = s && s.querySelector(".mt-sea");
    if (!el) return null;
    const a = el.firstElementChild.getBoundingClientRect(), o = s.getBoundingClientRect();
    return { top: a.top - o.top, bottom: a.bottom - o.top, left: a.left - o.left, sea: sea.getBoundingClientRect().top - o.top };
  };
  window.__frames = () => __people().map((el) => {
    const img = el.querySelector(".mt-body img"), m = /translateX\((-?[\d.]+)px\)/.exec(img.style.transform);
    return Math.round(-m[1] / parseFloat(el.style.width));
  });
  window.__actors = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
});

describe("Matari'i i ni'a", () => {
  h.test("afternoon: the float with dancers behind it on one card, the weaver's table on another, the crown growing", async (p) => {
    await install(p);
    await until(p, () => __actors("float").length === 1 && __actors("dancer").length >= 2, null, 25000);
    const gap = await p.evaluate(() => {
      const x = (a) => a.getBoundingClientRect().left, f = __actors("float")[0];
      return __actors("dancer").map((d) => x(f) - x(d));
    });
    assert.ok(gap.every((g) => g > 0) || gap.every((g) => g < 0), `the dancers follow on one side: ${gap}`);
    await until(p, () => T.decor("matarii-table").length === 1, null, 10000);
    const apart = await p.evaluate(() => {
      const t = T.decor("matarii-table")[0].getBoundingClientRect(), f = __actors("float")[0].getBoundingClientRect();
      return Math.abs(t.bottom - f.bottom);
    });
    assert.ok(apart > 20, `the float does not roll through the table: ${apart}`);
    const src = () => p.evaluate(() => T.decor("matarii-table")[0].querySelector(".mt-crown img").style.transform);
    const first = await src();
    await until(p, (was) => T.decor("matarii-table")[0].querySelector(".mt-crown img").style.transform !== was, first, 10000);
    await until(p, () => T.decor("matarii-table")[0].querySelectorAll(".mt-done").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __shore()), null, "no shore in the afternoon");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("the procession: the dancers follow without touching the float or each other, dance in the halt, and leave with it", async (p) => {
    await install(p);
    await until(p, () => __line().length > 0, null, 25000);
    const o = await p.evaluate(() => __watchLine(40000, 3)); // the float and two: a card of this dashboard
    assert.equal(o.most, 3, JSON.stringify(o));
    assert.ok(o.overlap <= 0, `nobody runs into another: ${JSON.stringify(o)}`);
    assert.ok(o.min >= 1 && o.max <= 20, `the spacing holds to the end: ${JSON.stringify(o)}`);
    assert.ok(o.alone <= 4, `nobody follows nothing: ${JSON.stringify(o)}`);
    for (const f of [7, 8, 9, 10]) assert.ok(o.frames.includes(f), `the round of the dance: ${o.frames}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("a phone with no card for the float: the table comes to stay, and the stroll keeps its order", async (p) => {
    await install(p);
    const o = await p.evaluate(() => __watchLine(40000, 3));
    assert.equal(o.dips, 0, `a table is never taken back: ${JSON.stringify(o)}`);
    assert.ok(o.table > 0.95, `the float leaves the table its card: ${JSON.stringify(o)}`);
    assert.ok(o.most >= 3 && o.overlap <= 0, `nobody inside the float: ${JSON.stringify(o)}`);
  }, { mode: "window", viewport: PHONE, query: { sections: 2, tiles: 2, stack: 0 }, cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("no cards on a wide screen: the stroll keeps one spacing from edge to edge", async (p) => {
    await install(p);
    await until(p, () => __line().length > 0, null, 25000);
    const o = await p.evaluate(() => __watchLine(40000, 3));
    assert.ok(o.most === 3 && o.overlap <= 0 && o.min >= 1 && o.max <= 20, JSON.stringify(o));
  }, { mode: "window", query: { tiles: 0 }, cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("dusk: the cluster comes up out of the sea, low over it, and the people look and point", async (p) => {
    await install(p);
    await until(p, () => !!__stars(), null, 20000);
    // never seen up before it rises: it starts under the horizon and climbs
    assert.ok(await p.evaluate(() => __stars().top >= __stars().sea - 2), "starts under the sea");
    assert.ok(await p.evaluate(() => { const g = [...__shore().querySelectorAll(".mt-glint")]; return g.length > 0 && g.every((e) => __op(e) < 0.05); }), "no light on the water before the stars");
    await until(p, () => __stars().top < __stars().sea - 24, null, 15000);
    const s = await p.evaluate(() => __stars());
    assert.ok(s.bottom <= s.sea + 1 && s.sea - s.bottom <= 12, `low over the sea: ${JSON.stringify(s)}`);
    assert.equal(await p.evaluate(() => __people().length), 3);
    await until(p, () => __frames().includes(8), null, 25000);
    assert.ok(await p.evaluate(() => __people().every((el) => el.getBoundingClientRect().right - __shore().getBoundingClientRect().left < __stars().left)), "the people stand short of the cluster and face it");
    assert.equal(await p.evaluate(() => __actors("float").length), 0);
    // the picture stays from one sequence to the next: the same element, the same three
    await p.evaluate(() => { window.__was = __shore(); });
    // through the end of this sequence (everyone at rest) and the start of the next (heads tip back again)
    const o = await p.evaluate(async () => {
      const o = { gone: 0, low: 0, rested: false, next: 0 }, t0 = performance.now();
      while (performance.now() - t0 < 50000 && o.next < 15) {
        const s = __stars(), f = __frames();
        if (__shore() !== __was || f.length !== 3 || !s) o.gone++;
        else if (s.bottom > s.sea - 4) o.low++;
        if (f.every((x) => x === 6)) o.rested = true;
        else if (o.rested) o.next++;
        await __sleep(200);
      }
      return o;
    });
    assert.equal(o.gone, 0, "nothing vanishes between sequences");
    assert.ok(o.next >= 15, `the next sequence was seen: ${JSON.stringify(o)}`);
    assert.equal(o.low, 0, "the cluster rises once: never under the horizon again");
    assert.ok(await p.evaluate(() => [...__shore().querySelectorAll(".mt-glint")].every((e) => __op(e) > 0.5)), "their light is on the water now");
    // steady: once up, no change of place, size or light from frame to frame
    const looks = await p.evaluate(async () => {
      const seen = new Set();
      for (let t = 0; t < 4000; t += 50) { const el = __shore().querySelector(".mt-stars"), c = getComputedStyle(el), r = el.getBoundingClientRect(); seen.add([c.opacity, c.filter, r.left, r.top, r.width, el.querySelector("img").style.transform].join(" ")); await __sleep(50); }
      return [...seen];
    });
    assert.equal(looks.length, 1, `no twinkle: ${looks}`);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("a scroll during the rise: the picture comes back with the cluster up, not rising again", async (p) => {
    await install(p);
    await until(p, () => !!__stars(), null, 20000);
    await p.evaluate(() => T.scrollBy(60));
    await until(p, () => { const s = __stars(); return !!s && +getComputedStyle(__shore()).opacity > 0.9 && __shore().getClientRects().length > 0; }, null, 15000);
    const s = await p.evaluate(() => __stars());
    assert.ok(s.bottom <= s.sea + 1, `up at once: ${JSON.stringify(s)}`);
    assert.equal(await p.evaluate(() => T.decor("matarii-shore").length), 1);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("overcast dusk: no cluster, a cloud where it would be, the people still look", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3, null, 20000);
    await until(p, () => __frames().every((f) => f === 7 || f === 8), null, 20000);
    assert.equal(await p.evaluate(() => __stars()), null);
    assert.equal(await p.evaluate(() => __shore().querySelectorAll(".mt-glint").length), 0, "no light on the water either");
    assert.equal(await p.evaluate(() => __shore().querySelectorAll(".mt-cloud").length), 1);
    // through the rest of the sequence nobody points at the cloud
    const pointed = await p.evaluate(async () => { let n = 0; for (let t = 0; t < 30000 && !__frames().every((f) => f === 6); t += 100) { if (__frames().includes(8)) n++; await __sleep(100); } return [n, __frames()]; });
    assert.deepEqual(pointed, [0, [6, 6, 6]]);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), timeout: 90000 });

  h.test("rain: the float and the dancers go on without umbrellas", async (p) => {
    await install(p);
    await until(p, () => __actors("float").length === 1 && __actors("dancer").length >= 2, null, 25000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("evening: a few blossoms on the sand, two sit and one stands, the cluster higher", async (p) => {
    await install(p);
    await until(p, () => !!__stars() && __shore().querySelectorAll(".mt-blossom").length >= 3, null, 20000);
    const got = await p.evaluate((id) => ({ s: __stars(), f: __frames(), dusk: sfTest.season(id).internals.LIFT.rising * 2 - sfTest.season(id).internals.sprites().stars.h / 2 }), ID);
    assert.ok(got.s.sea - got.s.bottom >= got.dusk + 4, `higher than at dusk (${got.dusk}): ${JSON.stringify(got.s)}`);
    assert.equal(got.f.filter((f) => f === 9 || f === 10).length, 2, `${got.f}`);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  // the change of hour or weather seen live: the first ms of the new picture
  const change = async (p, wx) => {
    await p.evaluate((w) => wb.setPreview(w), { date: "2026-10-01", temperature: 26, ...wx });
    return p.evaluate(async () => {
      const was = __pictures()[0], t0 = performance.now(), o = { old: [], now: [], tops: [] };
      while (performance.now() - t0 < 40000) {
        const all = __pictures(), now = all[all.length - 1];
        if (now && now !== was) {
          o.old.push(all.includes(was) ? +__op(was).toFixed(2) : 0); o.now.push(+__op(now).toFixed(2));
          const s = now.querySelector(".mt-stars"); if (s) o.tops.push(Math.round(s.firstElementChild.getBoundingClientRect().top - now.getBoundingClientRect().top));
          if (!all.includes(was) && o.now.length > 200) break;
        }
        await __sleep(30);
      }
      return o;
    });
  };
  const soft = (o, name) => {
    assert.ok(o.now.length && o.now[0] < 0.5 && o.old[0] > 0.5, `${name}: the old picture still stands as the new one comes in: ${o.now[0]} / ${o.old[0]}`);
    for (const k of ["now", "old"]) for (let i = 1; i < o[k].length; i++) assert.ok(Math.abs(o[k][i] - o[k][i - 1]) < 0.4, `${name}: no cut (${k}): ${o[k].slice(0, 80)}`);
    assert.equal(o.now[o.now.length - 1], 1);
  };
  h.test("live: dusk turns to evening, then cloud comes, by cross-fades; the stars climb on from where they were", async (p) => {
    await install(p);
    await until(p, () => !!__stars() && __stars().bottom <= __stars().sea - 5, null, 30000);
    await until(p, () => __frames().includes(8), null, 20000);
    const low = await p.evaluate(() => Math.round(__stars().top));
    const night = await change(p, { condition: "clear-night", phase: "night", rising: false });
    soft(night, "evening");
    assert.ok(Math.abs(night.tops[0] - low) <= 1, `the stars start where they stood: ${low} / ${night.tops[0]}`);
    assert.ok(night.tops[night.tops.length - 1] <= low - 6, `and stand higher in the end: ${low} / ${night.tops[night.tops.length - 1]}`);
    const cloud = await change(p, { condition: "cloudy", phase: "night", rising: false });
    soft(cloud, "cloud");
    assert.equal(await p.evaluate(() => __stars()), null);
    assert.equal(await p.evaluate(() => __pictures().length), 1, "the old picture is gone");
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 120000 });

  h.test("live: the afternoon turns to dusk: the table goes as the shore fades in, and nothing cuts", async (p) => {
    await install(p);
    await until(p, () => T.decor("matarii-table").length === 1 && __op(T.decor("matarii-table")[0]) > 0.95, null, 25000);
    await p.evaluate(() => { window.__table = T.decor("matarii-table")[0]; wb.setPreview({ date: "2026-10-01", temperature: 26, condition: "sunny", phase: "dusk" }); });
    const o = await p.evaluate(async () => {
      const o = { table: [], shore: [], floats: 0 }, t0 = performance.now(), whole = (el) => { let v = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) v *= __op(e); return v; };
      while (performance.now() - t0 < 45000 && !(o.shore.length > 100 && !__table.isConnected)) {
        const s = __shore();
        if (s) { o.shore.push(+whole(s).toFixed(2)); o.table.push(__table.isConnected ? +whole(__table).toFixed(2) : 0); o.floats = Math.max(o.floats, __actors("float").length); }
        await __sleep(30);
      }
      return o;
    });
    assert.ok(o.shore.length && o.shore[0] < 0.4 && o.shore[o.shore.length - 1] === 1, `the shore fades in: ${o.shore.slice(0, 60)}`);
    assert.equal(o.table[o.table.length - 1], 0, "the table is gone");
    assert.equal(o.floats, 0, "no float while the shore stands");
    for (const k of ["shore", "table"]) for (let i = 1; i < o[k].length; i++) assert.ok(Math.abs(o[k][i] - o[k][i - 1]) < 0.4, `no cut (${k}): ${o[k].slice(0, 80)}`);
    o.shore.forEach((v, i) => assert.ok(!(v > 0.95 && o.table[i] > 0.95), "never both in full"));
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "afternoon" }), timeout: 120000 });

  h.test("live: the cloud clears at dusk: the cluster is under the horizon in the new picture and rises from there", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3 && __frames().includes(7), null, 25000);
    const o = await change(p, { condition: "sunny", phase: "dusk" });
    soft(o, "clear");
    const s = await p.evaluate(() => __stars());
    assert.ok(o.tops.length && o.tops[0] >= s.sea - 2, `starts under the horizon (${s.sea}): ${o.tops.slice(0, 10)}`);
    await until(p, () => __stars().bottom <= __stars().sea - 5, null, 15000);
  }, { mode: "window", cfg: cfg({ condition: "cloudy", phase: "dusk" }), timeout: 120000 });

  // what comes out by the people: where each particle is seen first and last, from the picture's corner
  const specks = (p) => p.evaluate(async () => {
    const seen = new Map(), t0 = performance.now();
    while (performance.now() - t0 < 60000 && seen.size < 4) {
      const s = __shore(), o = s && s.getBoundingClientRect();
      if (s) for (const e of document.querySelectorAll("#skyfolk-show .pt, #skyfolk-decor .pt")) {
        if (__op(e) < 0.3) continue;
        const r = e.getBoundingClientRect(), at = [Math.round(r.left - o.left), Math.round(r.top - o.top)];
        seen.set(e, [seen.has(e) ? seen.get(e)[0] : at, at]);
      }
      await __sleep(30);
    }
    const heads = __people().map((e) => [parseFloat(e.style.left) + parseFloat(e.style.width) / 2, parseFloat(e.style.top)]);
    return { seen: [...seen.values()], heads };
  });
  // each starts beside a face: ahead of the middle of a head, not under the chin
  const byFaces = (o) => {
    assert.ok(o.seen.length >= 4, `seen: ${JSON.stringify(o)}`);
    for (const [[x, y]] of o.seen) assert.ok(o.heads.some(([hx, hy]) => x >= hx - 6 && x <= hx + 18 && y >= hy && y <= hy + 24), `${x}, ${y}: ${JSON.stringify(o.heads)}`);
  };
  for (const [where, query] of [["on a card", {}], ["along the bottom", { tiles: 0 }]]) {
    h.test(`dusk in the heat, ${where}: sweat runs down from the faces`, async (p) => {
      await install(p);
      const o = await specks(p);
      byFaces(o);
      assert.ok(o.seen.some(([a, b]) => b[1] > a[1]) && o.seen.every(([a, b]) => b[1] >= a[1]), `it falls: ${JSON.stringify(o.seen)}`);
    }, { mode: "window", query, cfg: cfg({ condition: "sunny", phase: "dusk", temperature: 34, band: "hot" }), timeout: 100000 });
    h.test(`dusk in a frost, ${where}: breath at the mouths`, async (p) => {
      await install(p);
      byFaces(await specks(p));
    }, { mode: "window", query, cfg: cfg({ condition: "sunny", phase: "dusk", temperature: -5, band: "freezing" }), timeout: 100000 });
  }

  h.test("no card wide enough: the shore stands whole on the bottom edge and changes by a cross-fade", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3 && !!__stars() && __stars().bottom <= __stars().sea - 5, null, 30000);
    const r = await p.evaluate(() => { const b = document.querySelector(".mt-shore").getBoundingClientRect(); return [b.left, b.right, b.bottom, innerWidth, innerHeight]; });
    assert.ok(r[0] >= 0 && r[1] <= r[3] && Math.abs(r[2] - r[4]) <= 1, `${r}`);
    soft(await change(p, { condition: "cloudy", phase: "night", rising: false }), "cloud");
    assert.equal(await p.evaluate(() => __pictures().length), 1);
  }, { mode: "window", query: { tiles: 0 }, cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  for (const [condition, name] of [["rainy", "rain"], ["lightning-rainy", "a storm"]]) h.test(`${name} at the shore: rings on the sea, cloud, grey sand, everyone stays without umbrellas`, async (p) => {
    await install(p);
    await until(p, () => __people().length === 3 && __frames().every((f) => f === 7 || f === 8), null, 20000);
    const o = await p.evaluate((id) => {
      const S = sfTest.season(id).internals.sprites(), src = (q) => __shore().querySelector(q).src;
      return { rings: __shore().querySelectorAll(".mt-ring").length, cloud: __shore().querySelectorAll(".mt-cloud").length, stars: !!__stars(), rough: src(".mt-waves img") === S.rough_grey.url, sand: [...__shore().querySelectorAll("img")].some((i) => i.src === S.sand_grey.url), umbrella: document.querySelectorAll('[data-look="umbrella"]').length };
    }, ID);
    assert.deepEqual(o, { rings: 5, cloud: 1, stars: false, rough: condition !== "rainy", sand: true, umbrella: 0 });
  }, { mode: "window", cfg: cfg({ condition, phase: "dusk" }), timeout: 60000 });

  h.test("small hours, before the day: one person sits on the quiet shore, no cluster and no blossoms yet", async (p) => {
    await install(p);
    await until(p, () => __people().length === 1, null, 20000);
    assert.ok([9, 10].includes(await p.evaluate(() => __frames()[0])));
    assert.deepEqual(await p.evaluate(() => [__stars(), __shore().querySelectorAll(".mt-blossom, .mt-glint").length]), [null, 0]);
    assert.equal(await p.evaluate(() => T.decor("matarii-table").length + __actors("float").length), 0);
  }, { mode: "window", cfg: cfg({ condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("a narrow screen: the shore fits on a card", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3 && !!__stars(), null, 20000);
    const r = await p.evaluate(() => { const b = __shore().getBoundingClientRect(); return [b.left, b.right, innerWidth]; });
    assert.ok(r[0] >= 0 && r[1] <= r[2], `${r}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg({ condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("the day before its date it does not play", async (p) => {
    await install(p);
    // longer than any first window takes to begin
    const seen = await p.evaluate(async () => { let n = 0; for (let t = 0; t < 8000; t += 200) { if (__pictures().length || __line().length || T.decor("matarii-table").length) n++; await __sleep(200); } return n; });
    assert.equal(seen, 0);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-11-19", condition: "sunny", phase: "dusk", temperature: 26 } }, timeout: 60000 });

  h.test("on its real date it plays", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3, null, 20000);
    assert.equal(await p.evaluate(() => sfTest.SHOW.run.ctx().season), "matarii-i-nia-fr");
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-11-20", condition: "sunny", phase: "dusk", temperature: 26 } }, timeout: 90000 });
});

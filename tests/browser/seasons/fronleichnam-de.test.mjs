// Fronleichnam on the mock dashboard: the sorting table in the lead-up
// (adults in the small hours, the child from the morning), the board
// picture outdoors in the evening, at dawn one carpet on one card growing
// petal by petal under a kneeling hand (tarpaulin in rain), in the morning
// the canopy group crossing the finished carpet, a phone width, the bottom
// edge with no cards, and the real dates.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fronleichnam-de";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-06-01", temperature: 14, ...wx } });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 3 && r.bottom <= c.t + 4 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
  window.__step = (pic) => { const w = T.decor("fl-carpet")[0] && T.decor("fl-carpet")[0].querySelector(`[data-pic="${pic}"]`); return w ? +w.dataset.step : null; };
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
});
const seenOnCard = (p, name) => until(p, (n) => __seen(n).some(__onCard), name, 30000);

describe("Fronleichnam", () => {
  h.test("lead, small hours: the sorting table, two adults, nobody small", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-table").length >= 1, null, 20000);
    await seenOnCard(p, "makerW");
    await until(p, () => __seen("makerM").some(__onCard), null, 20000);
    assert.equal(await p.evaluate(() => __seen("child").length), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "night", rising: true }), timeout: 90000 });

  h.test("lead, morning: the child sits plucking at the table", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-table").length >= 1, null, 20000);
    await seenOnCard(p, "child");
    await until(p, () => __seen("makerW").some(__onCard), null, 20000);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("lead, evening: the finished picture on boards outdoors", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-boards").length >= 1, null, 20000);
    const f = await p.evaluate(() => __frameOf(T.decor("fl-boards")[0].querySelector("img")));
    assert.equal(f, 1, "the finished board picture");
    await seenOnCard(p, "makerM");
  }, { mode: "window", cfg: cfg("lead", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("day, dawn: one carpet on one card, the first picture grows petal by petal under the hand, petals falling", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-carpet").length === 1, null, 20000);
    await seenOnCard(p, "makerW");
    const got = await p.evaluate(async () => {
      const steps = [];
      let handOk = false, petalOk = false;
      const pic = () => { const w = T.decor("fl-carpet")[0].querySelector('[data-pic="0"]'); return w && w.getBoundingClientRect(); };
      for (let t = 0; t < 60000; t += 200) {
        const s = __step(0);
        if (s != null && steps[steps.length - 1] !== s) steps.push(s);
        const mk = __seen("makerW")[0];
        const pr = pic();
        if (mk && pr) {
          const r = __rect(mk);
          const fl = mk.querySelector(".fl");
          const dir = fl && fl.style.transform.includes("scaleX(-1)") ? -1 : 1;
          const handX = dir > 0 ? r.left + r.width * 0.875 : r.right - r.width * 0.875;
          const picCx = pr.left + pr.width / 2;
          if (Math.abs(handX - picCx) <= 14 && Math.abs(r.bottom - pr.bottom) < 60) handOk = true;
          for (const pt of document.querySelectorAll("#skyfolk-show .pt")) {
            const q = pt.getBoundingClientRect();
            if (Math.abs(q.left + q.width / 2 - handX) < 30 && q.top > r.top && q.top < r.bottom + 30) petalOk = true;
          }
        }
        if (s === 4 && handOk && petalOk) break;
        if (s === 4 && t > 20000) break;
        await __sleep(200);
      }
      return { steps, handOk, petalOk };
    });
    assert.deepEqual(got.steps, [...new Set(got.steps)].sort((a, b) => a - b), `steps only rise: ${got.steps}`);
    assert.equal(got.steps[got.steps.length - 1], 4, "one whole picture finished in the first scene");
    assert.ok(got.steps.length >= 3, `grew in steps: ${got.steps}`);
    assert.ok(got.handOk, "the maker's hand at the picture while it grew");
    assert.ok(got.petalOk, "petals falling from the hand");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn" }), timeout: 120000 });

  h.test("day, dawn in rain: the tarpaulin stands over the working end and the picture still grows", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-carpet").length === 1 && !!T.decor("fl-carpet")[0].querySelector("[data-tarp]"), null, 20000);
    await until(p, () => (__step(0) || 0) >= 2, null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dawn" }), timeout: 120000 });

  h.test("day, morning: the canopy group crosses the finished carpet on its card, centre from one end of the carpet to the other, level, one direction", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-carpet").length === 1, null, 20000);
    await until(p, () => [0, 1, 2, 3].every((i) => i >= (T.decor("fl-carpet")[0].querySelectorAll("[data-pic]").length) || __step(i) === 4), null, 20000);
    const track = await p.evaluate(async () => {
      const dr = T.decor("fl-carpet")[0].getBoundingClientRect();
      const samples = [];
      let overlap = null;
      const t0 = performance.now();
      while (performance.now() - t0 < 90000) {
        const els = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="canopy"]')].filter((a) => {
          const q = __rect(a);
          return +getComputedStyle(a).opacity > 0.05 && q.right > 0 && q.left < innerWidth;
        });
        const srv = __seen("serverA")[0];
        if (els.length && srv && overlap == null) {
          const a = __rect(els[0]), b = __rect(srv);
          overlap = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        }
        if (els.length) {
          const q = __rect(els[0]);
          samples.push([Math.round(q.left + q.width / 2), Math.round(q.top + q.height / 2)]);
        } else if (samples.length > 5) break;
        await new Promise((res) => setTimeout(res, 120));
      }
      return { samples, carpet: [Math.round(dr.left), Math.round(dr.right)], overlap };
    });
    assert.ok(track.samples.length >= 10, `canopy samples ${track.samples.length}`);
    const xs = track.samples.map((s) => s[0]), ys = track.samples.map((s) => s[1]);
    const [cl, cr] = track.carpet;
    assert.ok(Math.min(...xs) <= cl + 2, `centre reached the carpet's left end: min ${Math.min(...xs)} carpet ${cl}..${cr}`);
    assert.ok(Math.max(...xs) >= cr - 2, `centre reached the carpet's right end: max ${Math.max(...xs)} carpet ${cl}..${cr}`);
    assert.ok(Math.max(...ys) - Math.min(...ys) <= 3, `level crossing: y ${Math.min(...ys)}..${Math.max(...ys)}`);
    const dir = Math.sign(xs[xs.length - 1] - xs[0]);
    assert.ok(dir !== 0, "canopy moved");
    for (let i = 1; i < xs.length; i++) assert.ok(dir * (xs[i] - xs[i - 1]) >= -2, `one direction at sample ${i}: ${xs[i - 1]} -> ${xs[i]}`);
    assert.ok(track.overlap != null && track.overlap <= 2, `server clear of the canopy group: ${track.overlap}`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 180000 });

  h.test("day, morning in rain: the crossing goes on, umbrellas behind the canopy", async (p) => {
    await install(p);
    await until(p, () => __seen("canopy").some(__onCard), null, 40000);
    await until(p, () => __seen("folW").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "morning" }), timeout: 120000 });

  h.test("day, dawn in wind: petals blow off and a helper goes after one and brings it back", async (p) => {
    await install(p);
    const got = await p.evaluate(async () => {
      let strayMax = 0, minX = Infinity, maxX = -Infinity;
      const t0 = performance.now();
      while (performance.now() - t0 < 60000) {
        const n = document.querySelectorAll("#skyfolk-show [data-stray]").length;
        if (n > strayMax) strayMax = n;
        const m = __seen("makerM")[0];
        if (m) { const q = __rect(m); const cx = q.left + q.width / 2; if (cx < minX) minX = cx; if (cx > maxX) maxX = cx; }
        if (strayMax >= 2 && maxX - minX >= 25) break;
        await __sleep(150);
      }
      return { strayMax, travel: maxX === -Infinity ? 0 : Math.round(maxX - minX) };
    });
    assert.ok(got.strayMax >= 2, `petals blew off: ${JSON.stringify(got)}`);
    assert.ok(got.travel >= 25, `a helper went after one: ${JSON.stringify(got)}`);
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "dawn", temperature: 12 }), timeout: 120000 });

  h.test("day, dawn in fog: a lantern in somebody's hand and the picture still grows", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-carpet").length === 1, null, 20000);
    const got = await p.evaluate(async () => {
      let lanternNear = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 45000) {
        const lamp = document.querySelector('#skyfolk-show [data-look="lantern"]');
        if (lamp && +getComputedStyle(lamp.closest("[data-sf-actor]") || lamp).opacity > 0.4) {
          const lr = lamp.getBoundingClientRect();
          for (const n of ["makerW", "makerM", "folM"]) {
            const a = __seen(n)[0];
            if (!a) continue;
            const r = __rect(a);
            if (Math.abs(lr.left + lr.width / 2 - (r.left + r.width / 2)) < 34 && lr.top > r.top - 6 && lr.top < r.bottom) lanternNear = true;
          }
        }
        if (lanternNear && (__step(0) || 0) >= 1) break;
        await __sleep(200);
      }
      return { lanternNear, step: __step(0) };
    });
    assert.ok(got.lanternNear, "a lantern in a hand in the fog");
    assert.ok(got.step >= 1, `the picture grows in fog: ${JSON.stringify(got)}`);
  }, { mode: "window", cfg: cfg("day", { condition: "fog", phase: "dawn", temperature: 8 }), timeout: 120000 });

  h.test("day, dawn in snow: snow dusting on the grass and the carpet still laid", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-carpet").length === 1, null, 20000);
    await until(p, () => T.decor("fl-carpet")[0].querySelectorAll("[data-snow]").length >= 3, null, 30000);
    await seenOnCard(p, "makerW");
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "dawn", temperature: -2, band: "freezing" }), timeout: 120000 });

  h.test("lead, evening in rain: a tarpaulin stands over the boards outdoors", async (p) => {
    await install(p);
    await until(p, () => T.decor("fl-boards").length >= 1 && !!T.decor("fl-boards")[0].querySelector("[data-tarp]"), null, 30000);
    await seenOnCard(p, "makerM");
  }, { mode: "window", cfg: cfg("lead", { condition: "rainy", phase: "night", rising: false, temperature: 9 }), timeout: 120000 });

  h.test("day, morning: the watchers face the monstrance as it passes and turn with it", async (p) => {
    await install(p);
    const got = await p.evaluate(async () => {
      let matches = 0, mismatches = 0;
      const facings = new Set();
      const t0 = performance.now();
      while (performance.now() - t0 < 90000) {
        const can = __seen("canopy")[0];
        if (can) {
          const cq = __rect(can), ccx = cq.left + cq.width / 2;
          for (const n of ["watchW", "watchM"]) {
            const wa = __seen(n)[0];
            if (!wa) continue;
            const wq = __rect(wa), wcx = wq.left + wq.width / 2;
            if (Math.abs(ccx - wcx) < 14) continue;
            const fl = wa.querySelector(".fl");
            const facing = fl && fl.style.transform.includes("scaleX(-1)") ? -1 : 1;
            facings.add(facing);
            if (facing === Math.sign(ccx - wcx)) matches++;
            else mismatches++;
          }
        }
        if (matches >= 6 && facings.size >= 2) break;
        await __sleep(150);
      }
      return { matches, mismatches, facings: facings.size };
    });
    assert.ok(got.matches >= 3, `watchers seen facing the monstrance: ${JSON.stringify(got)}`);
    assert.equal(got.mismatches, 0, `watchers never show it their backs: ${JSON.stringify(got)}`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 180000 });

  h.test("day, morning in heat: no sweat or other overlay on the canopy group", async (p) => {
    await install(p);
    await until(p, () => __seen("canopy").some(__onCard), null, 60000);
    const overlays = await p.evaluate(() => {
      const a = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="canopy"]')].find((el) => +getComputedStyle(el).opacity > 0.5);
      return a ? a.querySelectorAll("[data-look]").length : -1;
    });
    assert.equal(overlays, 0, "no overlay strip on the canopy group in the heat");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", temperature: 31, band: "hot" }), timeout: 120000 });

  h.test("a phone width: the canopy group and one server on the card, and no followers at any point in the crossing", async (p) => {
    await install(p);
    const seenNames = await p.evaluate(async () => {
      const names = ["canopy", "serverA", "folW", "folM", "watchW", "watchM"];
      const seen = new Set();
      let canopySeen = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 90000) {
        let canopyNow = false;
        for (const n of names) {
          if (__seen(n).length) { seen.add(n); if (n === "canopy") canopyNow = true; }
        }
        if (canopyNow) canopySeen = true;
        else if (canopySeen) break;
        await __sleep(150);
      }
      return [...seen];
    });
    assert.ok(seenNames.includes("canopy"), `canopy crossed: ${seenNames}`);
    assert.ok(seenNames.includes("serverA"), `one server with the canopy: ${seenNames}`);
    assert.deepEqual(seenNames.filter((n) => n === "folW" || n === "folM"), [], `no followers on a phone width at any point: ${seenNames}`);
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "sunny", phase: "morning" }), query: { stack: "0" }, timeout: 180000 });

  h.test("no cards: the procession walks the bottom edge, figures apart", async (p) => {
    await install(p);
    await until(p, () => __seen("canopy").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6), null, 40000);
    const apart = await p.evaluate(() => {
      const c = __seen("canopy")[0], s = __seen("serverA")[0];
      if (!c || !s) return false;
      const a = __rect(c), b = __rect(s);
      return Math.min(a.right, b.right) - Math.max(a.left, b.left) <= 2;
    });
    assert.equal(apart, true, "canopy and server apart at the bottom edge");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("no cards: the sorting table stays on the stage from scene to scene", async (p) => {
    await install(p);
    const people = () => __seen("makerW").length + __seen("makerM").length;
    await until(p, people, null, 40000);
    const table = () => [...document.querySelectorAll("#skyfolk-show [data-sf-fixed]")].filter((e) => e.offsetWidth > 60 && e.offsetHeight > 20 && !e.dataset.sfActor);
    assert.equal(await p.evaluate(`(${table})().length`), 1, "one table");
    await p.evaluate(`window.__table = (${table})()[0]`);
    await until(p, () => !__seen("makerW").length && !__seen("makerM").length, null, 40000);
    assert.ok(await p.evaluate(() => __table.isConnected && +getComputedStyle(__table).opacity > 0.9), "the table stays when its people have left");
    await until(p, people, null, 40000);
    assert.ok(await p.evaluate(() => __table.isConnected), "and it is the same table when they come back");
    assert.equal(await p.evaluate(`(${table})().length`), 1, "still one table");
  }, { mode: "window", cfg: cfg("lead", { condition: "partlycloudy", phase: "morning" }), query: { tiles: "0", stack: "0" }, timeout: 150000 });

  h.test("on its real date: 27 May 2027 at dawn lays the carpet and the picture grows", async (p) => {
    await install(p);
    await until(p, () => { const c = sfTest.SHOW.run && sfTest.SHOW.run.ctx(); return c && c.part === "day"; }, null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", "dawn"]);
    await until(p, () => T.decor("fl-carpet").length === 1, null, 20000);
    await until(p, () => (__step(0) || 0) >= 2, null, 60000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-27", condition: "sunny", phase: "dawn" } }, timeout: 120000 });

  h.test("on its real date: 27 May 2027 in the morning the procession passes over the carpet", async (p) => {
    await install(p);
    await until(p, () => { const c = sfTest.SHOW.run && sfTest.SHOW.run.ctx(); return c && c.part === "day"; }, null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", "morning"]);
    await seenOnCard(p, "canopy");
    const moved = await p.evaluate(async () => {
      let first = null, last = null;
      const t0 = performance.now();
      while (performance.now() - t0 < 40000) {
        const a = __seen("canopy")[0];
        if (a) { const q = __rect(a); const cx = q.left + q.width / 2; if (first == null) first = cx; last = cx; if (Math.abs(last - first) > 45) break; }
        await __sleep(150);
      }
      return first == null || last == null ? null : Math.round(last - first);
    });
    assert.ok(moved != null && Math.abs(moved) >= 45, `canopy passed across the card, moved ${moved}px`);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-27", condition: "sunny", phase: "morning" } }, timeout: 120000 });

  const everPlays = (p, ms) => p.evaluate(async (ms) => {
    const t0 = performance.now();
    while (performance.now() - t0 < ms) {
      if (document.querySelector("#skyfolk-show [data-sf-actor], #skyfolk-show [data-sf-decor]")) return true;
      await new Promise((r) => setTimeout(r, 200));
    }
    return false;
  }, ms);
  for (const [date, phase] of [["2027-05-27", "afternoon"], ["2027-05-27", "night"], ["2027-05-28", "dawn"]]) {
    h.test(`${date} at ${phase}: nothing plays`, async (p) => {
      assert.equal(await everPlays(p, 8000), false);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "sunny", phase } }, timeout: 60000 });
  }
  h.test("26 May 2027 in the morning: the lead day plays", async (p) => {
    assert.equal(await everPlays(p, 20000), true);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-26", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

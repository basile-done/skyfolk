// Junii Brașovului on the mock dashboard: Friday's blanket toss (and the
// mace after it), Saturday's meadow (the rocks, the table laid, a horse
// groomed, the banner planted), the day (at dawn the riders gather under
// the church tower before the ride, the ride past the gate in the morning, the saddling off the gate's card, the second group, the hora
// beside the rocks and the mace, the feast's mace handed over the table,
// the rest, night by lantern, the cloak in the rain but not on the Tineri,
// the shelter at the covered table's ends in a storm, the thrower still under
// the mace in wind, snow, on foot in exceptional weather), the ride along the
// bottom of the screen without cards, and its real dates. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "junii-brasovului-ro";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 14 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 14, ...wx } });
// Page helpers: the actors that can be seen (shown, on the screen); a box's frame; forcing a group or a beat.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__force = (k, v) => { sfTest.season("junii-brasovului-ro").internals.FORCE[k] = v; };
  window.__x = (a) => { const r = __rect(a); return r.left + r.width / 2; };
  window.__walking = (a) => { const img = a.querySelector("img.st"); return !!img && img.getAnimations().some((an) => an.effect.getTiming().iterations === Infinity); };
});
const force = (p, k, v) => p.evaluate(([a, b]) => __force(a, b), [k, v]);
// Before the card starts: switches forced (internals.FORCE), so the first sequence already has them.
const FORCE = (f) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("junii-brasovului-ro");
    if (s && s.internals) { Object.assign(s.internals.FORCE, f); clearInterval(t); }
  }, 5);
};
const forced = (f) => ({ init: FORCE, initArg: f });
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; });

describe("Junii Brașovului", () => {
  h.test("Friday: two hold the blanket on one card, the third is tossed above their heads and comes back down", async (p) => {
    await install(p);
    const r = await (await until(p, () => {
      const bl = __seen("blanket")[0], js = __seen("june");
      if (!bl || js.length < 2) return false;
      const b = __rect(bl), holders = js.filter((j) => Math.abs(__rect(j).bottom - b.bottom) < 20);
      return holders.length >= 2 ? { top: Math.min(...holders.map((j) => __rect(j).top)), blanket: b.top } : false;
    }, null, 30000)).jsonValue();
    assert.deepEqual(await part(p), ["lead", 0]);
    const air = await (await until(p, () => { const a = __seen("june-air")[0]; return a ? __rect(a).top : false; }, null, 15000)).jsonValue();
    assert.ok(air > 0);
    await until(p, (top) => __seen("june-air").some((a) => __rect(a).top < top - 4), r.top, 10000); // above their heads
    await until(p, (b) => __seen("june-air").some((a) => __rect(a).bottom > b), r.blanket, 10000); // and back in the blanket
    assert.equal(await p.evaluate(() => T.decor("banner").length), 1, "a plain banner planted on a card");
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("Saturday: the rocks and the table on the cards; the cloth is spread; a horse stands on a card", async (p) => {
    await install(p);
    await until(p, () => T.decor("rocks").length === 1 && T.decor("table").length === 1, null, 15000);
    assert.deepEqual(await part(p), ["lead", 1]);
    assert.equal(await p.evaluate(() => __frame(T.decor("table")[0].querySelector("img"), 64)), 0, "bare boards first");
    await until(p, () => __seen("horse").length >= 1, null, 90000);
    await until(p, () => __frame(T.decor("table")[0].querySelector("img"), 64) === 1, null, 90000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`), timeout: 200000 });

  h.test("the day, morning: the gate on a card; at least two riders on the card tops, one carrying the banner", async (p) => {
    await install(p);
    await until(p, () => T.decor("gate").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("rocks").length), 0, "the rocks come in the afternoon");
    await until(p, () => __seen("rider").length >= 2 && __seen("rider").some((a) => a.querySelector('[data-look="banner"]')), null, 30000);
    assert.ok(await p.evaluate(() => __seen("rider").some((a) => a.querySelector('[data-look="leader"]'))), "the leader with the sash and mace");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("the day, afternoon (the hora forced): three dancers on the rocks' card, then a mace rises and comes back", async (p) => {
    await install(p);
    await force(p, "beat", "hora");
    await until(p, () => T.decor("rocks").length === 1 && T.decor("table").length === 1, null, 15000);
    const on = await (await until(p, () => {
      const d = __seen("dancer"), rb = __rect(T.decor("rocks")[0]).bottom;
      return d.length >= 3 ? d.every((a) => Math.abs(__rect(a).bottom - rb) < 8) : false;
    }, null, 60000)).jsonValue();
    assert.equal(on, true, "they stand on the rocks' card");
    const y0 = await (await until(p, () => { const m = __seen("mace")[0]; return m ? __rect(m).top : false; }, null, 30000)).jsonValue();
    await until(p, (y) => __seen("mace").some((m) => __rect(m).top < y - 20), y0, 10000);
    await until(p, (y) => __seen("mace").some((m) => __rect(m).top > y - 6) || !__seen("mace").length, y0, 10000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 120000 });

  h.test("the day, night only: the riders carry a glow; the lantern on the table is lit", async (p) => {
    await install(p);
    await until(p, () => T.decor("table").length === 1 && T.decor("table")[0].querySelector(".glow"), null, 15000);
    await until(p, () => __seen("rider").some((a) => a.querySelector(".glow")), null, 30000);
    assert.equal(await p.evaluate(() => T.decor("gate").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 90000 });

  h.test("the day, rain: the Tineri ride in their waistcoats, another group in the shaggy cloak", async (p) => {
    await install(p);
    await force(p, "group", "tineri");
    await until(p, () => __seen("rider").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("rider").some((a) => a.querySelector('[data-look="cloak"]'))), false, "no cloak on the Tineri");
    assert.ok(await p.evaluate(() => __seen("rider").some((a) => a.querySelector('[data-look="ribbons"]'))), "their ribbons");
    await force(p, "group", "curcani");
    await until(p, () => __seen("rider").some((a) => a.querySelector('[data-look="cloak"]')), null, 90000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 150000 });

  h.test("the day, storm: they shelter by the covered table, and no mace is thrown", async (p) => {
    await install(p);
    await until(p, () => __seen("rider").length >= 1, null, 30000);
    const r = await (await until(p, () => (__seen("june").length >= 2 ? { mace: document.querySelectorAll('#skyfolk-show [data-sf-actor="mace"]').length } : false), null, 60000)).jsonValue();
    const maces = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 8000) { n += document.querySelectorAll('#skyfolk-show [data-sf-actor="mace"]').length; await new Promise((res) => setTimeout(res, 100)); }
      return n;
    });
    assert.equal(r.mace + maces, 0);
    assert.equal(await p.evaluate(() => __frame(T.decor("table")[0].querySelector("img"), 64)), 4, "the table under its cover");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 120000 });

  h.test("Friday: the tossed man climbs out clear of the two holding the blanket; then the mace goes up", async (p) => {
    await install(p);
    await until(p, () => __seen("june-air").length === 1, null, 40000);
    await until(p, () => !__seen("june-air").length && __seen("june").length === 3, null, 20000); // he climbs out
    const out = await p.evaluate(() => __seen("june").map(__x).sort((a, b) => a - b));
    for (let i = 1; i < out.length; i++) assert.ok(out[i] - out[i - 1] >= 22, `he climbs out onto a holder: ${out.map(Math.round)}`);
    await until(p, () => __seen("mace").length === 1, null, 20000); // the coda (forced)
  }, { mode: "window", cfg: cfg(`${ID}:lead`), ...forced({ coda: true }), timeout: 90000 });

  h.test("the day, dawn: the church on another card than the gate's; the riders gather under its tower, then ride on", async (p) => {
    await install(p);
    await until(p, () => T.decor("church").length === 1 && T.decor("gate").length === 1, null, 15000);
    assert.ok(await p.evaluate(() => { const card = (id) => [...sfTest.DECOR.list.find((d) => d.id === id).boxes.keys()][0]; return card("church") !== card("gate"); }), "not on the gate's card");
    assert.equal(await p.evaluate(() => T.decor("church")[0].querySelectorAll("img").length), 1, "a building only");
    // standing together under the tower: at least two riders still, their feet on the church's card, near the tower
    await until(p, () => {
      const c = __rect(T.decor("church")[0]), tower = c.left + 10, rs = __seen("rider").filter((a) => Math.abs(__rect(a).bottom - c.bottom) < 8 && Math.abs(__x(a) - tower) < 110 && !__walking(a));
      return rs.length >= 2;
    }, null, 30000);
    // then the ride (the gathering is dawn's closing beat): riders leave the church's card
    await until(p, () => { const c = __rect(T.decor("church")[0]); return __seen("rider").some((a) => Math.abs(__rect(a).bottom - c.bottom) > 8); }, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "partlycloudy", phase: "dawn" }), timeout: 120000 });

  h.test("the day, morning: no church (it is dawn's)", async (p) => {
    await install(p);
    await until(p, () => T.decor("gate").length === 1, null, 15000);
    await p.waitForTimeout(2000);
    assert.equal(await p.evaluate(() => T.decor("church").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 60000 });

  // on the demo dashboard at phone width: narrow cards, as on a phone
  const phone = (pv, wx, f = {}) => ({ mode: "window", viewport: PHONE, query: { demo: "home" }, cfg: cfg(pv, wx), ...forced(f), timeout: 200000 });
  const dusk = { condition: "partlycloudy", phase: "dusk" };

  h.test("Saturday at dusk: the banner is planted by the rocks", async (p) => {
    await install(p);
    await until(p, () => T.decor("rocks").length === 1, null, 15000);
    await until(p, () => T.decor("banner").length === 1 && T.decor("banner")[0].querySelector("img"), null, 150000);
    const gap = await p.evaluate(() => {
      const b = __rect(T.decor("banner")[0].querySelector("div")), r = __rect(T.decor("rocks")[0].querySelector("div"));
      return Math.max(r.left - b.right, b.left - r.right);
    });
    assert.ok(gap >= 0 && gap < 30, `${gap} px between the banner and the rocks`);
  }, phone(`${ID}:lead:1`, dusk, { plant: true }));

  h.test("the day on a phone, storm, two rounds: every horse stands clear of both men", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      let rounds = 0, on = false, worst = 999, horses = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 150000 && !(rounds === 2 && !on)) {
        const js = __seen("june"), hs = __seen("horse");
        if (js.length >= 2 && !on) { on = true; rounds++; } else if (!js.length) on = false;
        horses += hs.length;
        for (const h of hs) for (const j of js) if (Math.abs(__rect(h).bottom - __rect(j).bottom) < 8) worst = Math.min(worst, Math.abs(__x(h) - __x(j)));
        await new Promise((res) => requestAnimationFrame(res));
      }
      return { rounds, worst, horses };
    });
    assert.ok(r.rounds === 2 && r.horses > 0, JSON.stringify(r));
    assert.ok(r.worst >= 36, `a horse ${Math.round(r.worst)} px from a man`);
  }, phone(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }));

  h.test("the day on a phone, dusk (the feast): one mace, in a hand or in the air without a gap", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const els = new Set(), t0 = performance.now();
      let held = false, gaps = 0, unseen = 0, away = 0;
      while (performance.now() - t0 < 90000 && away < 90) {
        const all = [...document.querySelectorAll('#skyfolk-show [data-sf-actor="mace"]')];
        if (!els.size && !all.length) held = !!document.querySelector('#skyfolk-show [data-look="mace"]');
        if (all.length) {
          all.forEach((m) => els.add(m));
          gaps += away; away = 0;
          if (all.length !== 1 || +getComputedStyle(all[0]).opacity < 0.9) unseen++;
        } else if (els.size) away++;
        await new Promise((res) => requestAnimationFrame(res));
      }
      return { held, maces: els.size, gaps, unseen, stillHeld: !!document.querySelector('#skyfolk-show [data-look="mace"]') };
    });
    assert.deepEqual(r, { held: true, maces: 1, gaps: 0, unseen: 0, stillHeld: r.stillHeld });
  }, phone(`${ID}:day`, dusk, { beat: "feast" }));

  h.test("Friday on a phone: the middle man hops up between the holders, the blanket stays in their hands, he climbs out in the middle", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      const t0 = performance.now(), out = { near: 999, hands: 0, tosses: 0, faded: 0, start: null };
      let flown = false, was = false;
      while (performance.now() - t0 < 60000) {
        const bl = __seen("blanket")[0], air = __seen("june-air")[0], js = __seen("june");
        const all = document.querySelector('#skyfolk-show [data-sf-actor="blanket"]');
        if (all) { const o = +getComputedStyle(all).opacity; if (o > 0.05 && o < 0.95) out.faded++; }
        if (!flown && !air && bl && js.length === 3) {
          const xs = js.map(__x).sort((a, b) => a - b);
          out.near = Math.min(out.near, xs[1] - xs[0], xs[2] - xs[1]);
        }
        if (air && bl) {
          flown = true;
          if (__rect(air).bottom < __rect(bl).top - 4) { // in flight: the holders' raised hands (6 px under their tops) at the blanket's ends
            out.tosses++;
            for (const j of js) out.hands = Math.max(out.hands, Math.abs(__rect(bl).top + 2 - (__rect(j).top + 6)));
          }
        }
        if (was && !air && js.length === 3 && out.start == null) {
          const b = __x(bl);
          out.start = Math.min(...js.map((j) => Math.abs(__x(j) - b)));
          break;
        }
        was = !!air;
        await new Promise((res) => requestAnimationFrame(res));
      }
      // to the end of the roll's way into the carrier's hands
      while (performance.now() - t0 < 60000) {
        const all = document.querySelector('#skyfolk-show [data-sf-actor="blanket"]');
        if (!all) break;
        const o = +getComputedStyle(all).opacity;
        if (o > 0.05 && o < 0.95) out.faded++;
        if (o <= 0.05) break;
        await new Promise((res) => requestAnimationFrame(res));
      }
      return out;
    });
    assert.ok(r.tosses > 0, JSON.stringify(r));
    assert.ok(r.near >= 22, `on the way in, ${Math.round(r.near)} px from a holder`);
    assert.ok(r.hands <= 8, `the blanket ${Math.round(r.hands)} px from the raised hands`);
    assert.ok(r.start != null && r.start <= 8, `he starts ${r.start} px from the blanket's middle`);
    assert.equal(r.faded, 0, "the blanket never fades");
  }, phone(`${ID}:lead`, SUNNY, { coda: false }));

  h.test("Friday on a phone, storm: after the shelter the blanket is rolled up and goes to the carrier's hands", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      let last = null;
      for (const t0 = performance.now(); performance.now() - t0 < 60000;) {
        const b = __seen("blanket")[0];
        if (b) last = { frame: __frame(b.querySelector("img.st"), 52), from: Math.min(...__seen("june").map((j) => Math.abs(__x(j) - __x(b)))) };
        else if (last) return { ...last, carried: __seen("june").filter((j) => { const w = j.querySelector('[data-look="blanket"]'); return w && +getComputedStyle(w).opacity > 0.5; }).length };
        await new Promise((res) => requestAnimationFrame(res));
      }
      return last;
    });
    assert.equal(r.frame, 2, `rolled up: ${JSON.stringify(r)}`);
    assert.ok(r.from <= 4 && r.carried === 1, JSON.stringify(r));
  }, phone(`${ID}:lead`, { condition: "lightning-rainy", phase: "afternoon", temperature: 12 }));

  h.test("Friday on a phone: the carried roll leaves the man's face free", async (p) => {
    await install(p);
    const r = await (await until(p, () => {
      const j = __seen("june").find((a) => a.querySelector('[data-look="blanket"]'));
      return j ? __rect(j.querySelector('[data-look="blanket"]')).top - __rect(j).top : false;
    }, null, 30000)).jsonValue();
    assert.ok(r >= 14, `the roll ${r} px under his top: the face ends at 14`);
  }, phone(`${ID}:lead`, SUNNY));

  // Red pixels in a horse's own drawing (the tassel), and on its tassel overlay.
  for (const [name, pv, f] of [["Saturday's groom", `${ID}:lead:1`, { plant: false }], ["the saddling", `${ID}:day`, { beat: "saddle" }]]) {
    h.test(`${name}: the standing horse's bridle is bare until he reaches it and ties the tassel on`, async (p) => {
      await install(p);
      const r = await p.evaluate(async () => {
        const red = (img) => {
          const c = document.createElement("canvas"), g = c.getContext("2d");
          c.width = img.naturalWidth; c.height = img.naturalHeight; g.drawImage(img, 0, 0);
          const d = g.getImageData(0, 0, c.width, c.height).data, [r, gr, b] = sfTest.season("junii-brasovului-ro").internals.JB_PAL.r.match(/[0-9a-f]{2}/gi).map((x) => parseInt(x, 16));
          let n = 0;
          for (let i = 0; i < d.length; i += 4) if (d[i] === r && d[i + 1] === gr && d[i + 2] === b && d[i + 3] === 255) n++;
          return n;
        };
        const t0 = performance.now();
        let before = null;
        while (performance.now() - t0 < 150000) {
          const h = __seen("horse").find((a) => !__walking(a)), j = __seen("june")[0];
          if (h) {
            const t = h.querySelector('[data-look="tassel"]');
            const own = h.querySelector("img.st:not([data-look])");
            if (!t && before == null && own.complete) before = red(own);
            if (t && +getComputedStyle(t).opacity > 0.9) {
              // and until the horse has faded he comes no nearer
              let least = Infinity;
              const o = () => (h.isConnected ? +getComputedStyle(h).opacity : 0);
              for (const t1 = performance.now(); o() > 0.05 && performance.now() - t1 < 20000;) {
                if (j.isConnected && +getComputedStyle(j).opacity > 0.05) least = Math.min(least, Math.abs(__x(h) - __x(j)));
                await new Promise((res) => requestAnimationFrame(res));
              }
              return { least, before, after: red(t.tagName === "IMG" ? t : t.querySelector("img")), apart: Math.abs(__x(h) - __x(j)) };
            }
          }
          await new Promise((res) => requestAnimationFrame(res));
        }
        return { before };
      });
      assert.equal(r.before, 0, "no tassel before");
      assert.ok(r.after > 0, JSON.stringify(r));
      assert.ok(r.apart <= 36 || r.least <= 36, `his hand at the bridle: ${r.apart} px apart`);
      assert.ok(r.least >= 20, `nobody walks through the horse: ${r.least} px`);
    }, phone(pv, SUNNY, f));
  }

  h.test("the day, morning (the saddling forced): the horses and the young man on another card than the gate's", async (p) => {
    await install(p);
    await until(p, () => T.decor("gate").length === 1, null, 15000);
    const r = await (await until(p, () => {
      const h = __seen("horse"), j = __seen("june");
      if (h.length < 2 || !j.length) return false;
      const g = __rect(T.decor("gate")[0]);
      return { onGate: [...h, ...j].some((a) => Math.abs(__rect(a).bottom - g.bottom) < 10 && __x(a) > g.left - 80 && __x(a) < g.right + 80) };
    }, null, 60000)).jsonValue();
    assert.equal(r.onGate, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), ...forced({ beat: "saddle" }), timeout: 90000 });

  h.test("the day (the second group forced): two groups ride, one after the other", async (p) => {
    await install(p);
    await force(p, "group", "tineri");
    await until(p, () => __seen("rider").some((a) => a.querySelector('[data-look="ribbons"]')), null, 30000);
    await until(p, () => __seen("rider").length >= 1 && !__seen("rider").some((a) => a.querySelector('[data-look="ribbons"]')), null, 60000); // a later group, without the Tineri's ribbons
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), ...forced({ beat: "second" }), timeout: 120000 });

  h.test("the day, afternoon (the hora forced): the dancers stand beside the rocks, not on them", async (p) => {
    await install(p);
    await until(p, () => T.decor("rocks").length === 1, null, 15000);
    const r = await (await until(p, () => {
      const d = __seen("dancer");
      if (d.length < 3) return false;
      const rk = __rect(T.decor("rocks")[0].querySelector("div"));
      return d.map((a) => { const q = __rect(a); return q.right <= rk.left + 2 || q.left >= rk.right - 2; });
    }, null, 60000)).jsonValue();
    assert.ok(r.every(Boolean), `a dancer on the rocks: ${r}`);
  }, { mode: "window", cfg: cfg(`${ID}:day`), ...forced({ beat: "hora" }), timeout: 90000 });

  h.test("the day, dusk (the feast forced): a throw, the mace handed over the table, the other catches it", async (p) => {
    await install(p);
    await until(p, () => T.decor("table").length === 1, null, 15000);
    await until(p, () => __seen("june").length === 2, null, 60000);
    const js = await p.evaluate(() => __seen("june").map(__x).sort((a, b) => a - b));
    const seen = await p.evaluate(async ([l, r]) => {
      let left = false, mid = false, right = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 25000 && !(left && mid && right)) {
        for (const m of __seen("mace")) { const x = __x(m); if (x < l + 20) left = true; else if (x > r - 20) right = right || (left && mid); else mid = mid || left; }
        await new Promise((res) => requestAnimationFrame(res));
      }
      return { left, mid, right };
    }, js);
    assert.deepEqual(seen, { left: true, mid: true, right: true }, "from one end across to the other");
    const horse = await p.evaluate(() => __seen("horse").map(__x));
    for (const h of horse) for (const j of js) assert.ok(Math.abs(h - j) >= 36, "the horse clear of the men");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "partlycloudy", phase: "dusk" }), ...forced({ beat: "feast" }), timeout: 90000 });

  h.test("the day on a phone, dusk (the feast forced): the horse never stands on a man", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      let bad = 0, men = 0, horse = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 50000) {
        const js = __seen("june"), hs = __seen("horse");
        if (js.length === 2) men++;
        horse += hs.length;
        for (const h of hs) for (const j of js) if (Math.abs(__rect(h).bottom - __rect(j).bottom) < 6 && Math.abs(__x(h) - __x(j)) < 40) bad++;
        if (men && __seen("mace").length) break;
        await new Promise((res) => requestAnimationFrame(res));
      }
      return { bad, men, horse };
    });
    assert.ok(r.men > 0, "the feast played");
    assert.equal(r.bad, 0);
  }, { mode: "window", viewport: { width: 390, height: 800 }, query: { cols: "1" }, cfg: cfg(`${ID}:day`, { condition: "partlycloudy", phase: "dusk" }), ...forced({ beat: "feast" }), timeout: 90000 });

  h.test("the day, night (the rest forced): two horses doze by the rocks, one low throw", async (p) => {
    await install(p);
    await until(p, () => __seen("horse").length >= 2, null, 60000);
    await until(p, () => __seen("mace").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), ...forced({ beat: "rest" }), timeout: 90000 });

  h.test("the day, storm: the two stand at the covered table's ends, not in front of it", async (p) => {
    await install(p);
    const r = await (await until(p, () => {
      const js = __seen("june");
      return js.length >= 2 ? Math.round(Math.abs(__x(js[0]) - __x(js[1]))) : false;
    }, null, 60000)).jsonValue();
    assert.ok(r >= 72, `${r} px apart: the covered table (64 px) between them`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day in wind (the hora forced): while the mace is up the thrower keeps his pose (no walking on the spot)", async (p) => {
    await install(p);
    const r = await p.evaluate(async () => {
      let up = 0, walked = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 60000) {
        const m = __seen("mace")[0];
        if (m) { up++; for (const j of __seen("june")) if (__walking(j)) walked++; }
        else if (up > 20) break;
        await new Promise((res) => requestAnimationFrame(res));
      }
      return { up, walked };
    });
    assert.ok(r.up > 0, "a mace went up");
    assert.equal(r.walked, 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "windy", phase: "afternoon" }), ...forced({ beat: "hora" }), timeout: 90000 });

  h.test("the day in snow: snow on the riders, the rocks under snow", async (p) => {
    await install(p);
    await until(p, () => T.decor("rocks").length === 1 && __frame(T.decor("rocks")[0].querySelector("img"), 60) === 2, null, 15000);
    await until(p, () => __seen("rider").some((a) => a.querySelector('[data-look="snow"]')), null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "afternoon", temperature: -3 }), timeout: 60000 });

  h.test("the day, exceptional weather: they lead their horses on foot", async (p) => {
    await install(p);
    await until(p, () => __seen("june").length >= 1 && __seen("horse").length >= 1, null, 30000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="rider"]').length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "exceptional", phase: "afternoon" }), timeout: 60000 });

  h.test("no cards: the riders ride along the bottom of the screen and nothing is decorated", async (p) => {
    await install(p);
    await until(p, () => __seen("rider").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("rocks").length + T.decor("table").length + T.decor("gate").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-05-08", "lead"], ["2027-05-09", "day"], ["2027-05-10", null]]) {
    h.test(`on its real dates (this show alone): ${date} ${want || "nothing"}`, async (p) => {
      const got = await p.evaluate(() => { const b = sfTest.seasonFor(wb); return b ? [b.id, b.part] : null; });
      assert.deepEqual(got, want ? [ID, want] : null);
      if (want) await until(p, () => T.stage(), null, 10000);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  }
});

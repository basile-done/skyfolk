// Armindeni on the mock dashboard: the eve (the pole carried home and laid
// on a card, birch sprigs at the corners at dusk), the day (the pole raised,
// the fiddler and the feast: picnic, dance, the sprig, rain, a storm's hold,
// wind, fog, dawn, heat, snow, night only; without a card wide enough for the
// pole) and the afterglow (the fiddler goes home, then the wife takes the
// cloth up; the green pole and the villager alone with the wheat), and the walk along the
// bottom of the screen without cards. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "armindeni-ro";
const SUNNY = { condition: "sunny", phase: "afternoon", temperature: 16 };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 16, ...wx } });
const POLE_W = 26; // (11 + 2) × 2 px a frame
// Before the card starts: the sequence's chance forced (the show's test
// switch, internals.FORCE.r): 0.1 the sprig variant (2 May: the wife comes),
// 0.5 the picnic, 0.9 the dance (a mild afternoon).
const FORCE_R = (r) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("armindeni-ro");
    if (s && s.internals) { s.internals.FORCE.r = r; clearInterval(t); }
  }, 5);
};
const forced = (r) => ({ init: FORCE_R, initArg: r });
// Watch the page every frame for up to ms: fn() → a value ends it (returned), else null.
const watch = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { const v = f(); if (v) return v; await new Promise((r) => requestAnimationFrame(r)); }
  return null;
}, [fn.toString(), ms]);
// Page helpers: the actors that can be seen (shown, on the screen), a
// decoration box's frame, the pole's state.
const install = (p) => p.evaluate((w) => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img, fw) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / fw) + 0 : null; };
  window.__pole = () => {
    const b = T.decor("armindeni-pole")[0], rig = b && b.querySelector(".rig");
    if (!rig) return null;
    return { lying: /rotate\(-90deg\)/.test(rig.style.transform), turning: rig.getAnimations().length > 0, frame: __frame(rig.querySelector("img"), w) };
  };
  window.__notes = (a) => a.querySelectorAll(":scope > div:not(.sq):not(.glow)").length; // a note rising from an actor
  window.__bodyFrame = (a) => { const img = a.querySelector("img.st"); return __frame(img, parseFloat(a.style.width)); };
  window.__one = (name) => __seen(name)[0] || null;
  window.__mirrored = (a) => /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform);
  window.__poleX = () => { const b = T.decor("armindeni-pole")[0]; if (!b) return null; const r = __rect(b); return r.left + r.width / 2; };
}, POLE_W);
const seen = (p, name) => p.evaluate((n) => __seen(n).length, name);

describe("Armindeni", () => {
  h.test("the eve: the villager carries the pole on his shoulder, his wife behind; then it lies on a card", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").some((a) => a.querySelector('[data-look="pole-carried"]')), null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["lead", 0]);
    await until(p, () => __seen("wife").length === 1, null, 15000);
    const pole = await (await until(p, () => { const s = __pole(); return s && s.lying ? s : false; }, null, 30000)).jsonValue();
    assert.equal(pole.frame, 5, "bare, no wreath or ribbon yet");
    assert.equal(await p.evaluate(() => T.decor("armindeni-wheat").length), 1, "young wheat on another card");
    assert.equal(await p.evaluate(() => T.decor("armindeni-branches").length), 0, "no sprigs in the afternoon");
  }, { mode: "window", cfg: cfg(`${ID}:lead`), timeout: 90000 });

  h.test("the eve at dusk: birch sprigs appear at the card corners while nobody is on the screen", async (p) => {
    await install(p);
    await until(p, () => T.decor("armindeni-branches").length > 0, null, 15000);
    // every frame until the last sprig has grown: no character shown anywhere
    const r = await (await p.waitForFunction(() => {
      const boxes = T.decor("armindeni-branches");
      window.__people = (window.__people || 0) + [...document.querySelectorAll("#skyfolk-show .a")].filter((a) => +getComputedStyle(a).opacity > 0.05).length;
      const growing = boxes.some((b) => b.querySelector("*").getAnimations().length > 0);
      return growing ? false : { n: boxes.length, people: window.__people };
    }, null, { timeout: 15000, polling: "raf" })).jsonValue();
    assert.ok(r.n >= 1 && r.n <= 3, `${r.n} sprigs`);
    assert.equal(r.people, 0, "nobody while they grow");
    await until(p, () => __seen("villager").length === 1, null, 20000); // then the pair come by
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "partlycloudy", phase: "dusk" }), timeout: 60000 });

  h.test("the day, morning: the pair walk up and raise the pole; then the fiddler plays by it and notes rise", async (p) => {
    await install(p);
    await until(p, () => { const s = __pole(); return s && s.lying; }, null, 15000);
    await until(p, () => { const s = __pole(); return s && s.turning; }, null, 30000);
    assert.ok(await seen(p, "villager") >= 1, "he is there as it turns up");
    const up = await (await until(p, () => { const s = __pole(); return s && !s.lying && !s.turning ? s : false; }, null, 15000)).jsonValue();
    assert.equal(up.frame, 0, "fresh, the wreath and ribbon on");
    await until(p, () => __seen("fiddler").length === 1, null, 40000);
    await until(p, () => __seen("fiddler").some((a) => __notes(a) > 0), null, 30000); // a note rising from him
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("the day, afternoon: the pole stands from the first frame of the window; the cloth is laid", async (p) => {
    await install(p);
    const s = await (await until(p, () => __pole(), null, 15000)).jsonValue();
    assert.deepEqual([s.lying, s.frame], [false, 0]);
    await until(p, () => T.decor("armindeni-cloth").length === 1, null, 5000);
    assert.equal(await p.evaluate(() => __frame(T.decor("armindeni-cloth")[0].querySelector("img"), 44)), 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`), timeout: 60000 });

  h.test("the day, rain: the cloth is covered, the pole wet; he holds out his palm and looks up", async (p) => {
    await install(p);
    await until(p, () => T.decor("armindeni-cloth").length === 1 && __pole(), null, 15000);
    assert.equal(await p.evaluate(() => __frame(T.decor("armindeni-cloth")[0].querySelector("img"), 44)), 1);
    assert.equal(await p.evaluate(() => __pole().frame), 2);
    assert.equal(await p.evaluate(() => T.decor("armindeni-ox").length), 0, "the ox is in the stable");
    await until(p, () => __seen("villager").some((a) => __bodyFrame(a) === 9), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day, snow: caps on the cards, snow on the pole; they dance and nobody sits", async (p) => {
    await install(p);
    await until(p, () => T.match().ok, null, 15000);
    await until(p, () => { const s = __pole(); return s && s.frame === 3; }, null, 15000);
    await until(p, () => __seen("fiddler").length === 1, null, 30000);
    const sat = await p.evaluate(async () => {
      let sat = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 15000) {
        for (const n of ["villager", "wife"]) if (__seen(n).some((a) => __bodyFrame(a) === 7)) sat = true;
        await new Promise((r) => setTimeout(r, 100));
      }
      return sat;
    });
    assert.equal(sat, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "afternoon", temperature: -3 }), timeout: 90000 });

  h.test("the day, night only: the pole is raised by lantern; the fiddler rests (no notes)", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").some((a) => a.querySelector(".glow")), null, 20000);
    await until(p, () => { const s = __pole(); return s && !s.lying && !s.turning; }, null, 40000);
    await until(p, () => __seen("fiddler").length === 1, null, 40000);
    const notes = await p.evaluate(async () => {
      let n = 0;
      const t0 = performance.now();
      while (performance.now() - t0 < 10000) {
        for (const a of __seen("fiddler")) n += __notes(a);
        await new Promise((r) => setTimeout(r, 100));
      }
      return n;
    });
    assert.equal(notes, 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 120000 });

  h.test("2 May: the fiddler crosses the cards alone, going home; then the wife comes and takes the folded cloth up", async (p) => {
    await install(p);
    await until(p, () => T.decor("armindeni-cloth").length === 1 && __pole(), null, 15000);
    assert.equal(await p.evaluate(() => __frame(T.decor("armindeni-cloth")[0].querySelector("img"), 44)), 3);
    assert.equal(await p.evaluate(() => __pole().lying), false);
    await until(p, () => __seen("fiddler").length === 1, null, 20000);
    // all the while he is there, nobody else
    const others = await p.evaluate(async () => {
      let n = 0;
      while (document.querySelector('#skyfolk-show [data-sf-actor="fiddler"]')) { n += __seen("villager").length + __seen("wife").length; await new Promise((r) => requestAnimationFrame(r)); }
      return n;
    });
    assert.equal(others, 0, "he goes home alone");
    await until(p, () => __seen("wife").length === 1, null, 30000);
    await until(p, () => T.decor("armindeni-cloth").length === 0 && __seen("wife").length === 1, null, 30000); // she takes it up
  }, { mode: "window", cfg: cfg(`${ID}:after`), ...forced(0.1), timeout: 90000 });

  h.test("3 May: the pole stands green; only the villager comes, treads the earth firm at its foot and crouches at the wheat on its card", async (p) => {
    await install(p);
    await until(p, () => { const s = __pole(); return s && !s.lying && s.frame === 0; }, null, 15000);
    const same = await p.evaluate(() => { const w = T.decor("armindeni-wheat")[0], b = T.decor("armindeni-pole")[0]; return !!w && !!b && Math.abs(__rect(w).bottom - __rect(b).bottom) < 6; });
    assert.ok(same, "the wheat stands on the pole's card");
    await until(p, () => __seen("villager").length === 1, null, 20000);
    // his whole visit, frame by frame: where he crouches, where he looks up, who else is there
    const r = await p.evaluate(async () => {
      const out = { others: 0, crouch: null, look: null, green: true }, t0 = performance.now();
      while (performance.now() - t0 < 40000 && !(out.crouch != null && out.look != null)) {
        out.others += __seen("wife").length + __seen("fiddler").length;
        const s = __pole(), v = __one("villager"), w = T.decor("armindeni-wheat")[0];
        if (!s || s.lying || s.frame !== 0) out.green = false;
        if (v && w) {
          const q = __rect(v), x = q.left + q.width / 2, b = __rect(w);
          if (__bodyFrame(v) === 10) out.crouch = Math.abs(x - (b.left + b.width / 2));
          if (__bodyFrame(v) === 9) out.look = Math.abs(x - __poleX());
        }
        await new Promise((r) => requestAnimationFrame(r));
      }
      return out;
    });
    assert.equal(r.others, 0);
    assert.equal(r.green, true, "green all the while");
    assert.ok(r.crouch != null && r.crouch <= 24, `crouching beside the wheat (${r.crouch} px)`);
    assert.ok(r.look != null && r.look <= 24, `looking up beside the pole (${r.look} px)`);
  }, { mode: "window", cfg: cfg(`${ID}:after:1`), timeout: 60000 });

  h.test("the picnic: the pair sit beside the cloth, one at each end, not over it", async (p) => {
    await install(p);
    const r = await (await until(p, () => {
      const c = T.decor("armindeni-cloth")[0], v = __one("villager"), w = __one("wife");
      if (!c || !v || !w || __bodyFrame(v) !== 7 || __bodyFrame(w) !== 7) return false;
      const q = __rect(c), a = __rect(v), b = __rect(w), clear = (x) => x.right <= q.left + 4 || x.left >= q.right - 4;
      return { clear: [clear(a), clear(b)], sides: [a.left + a.width / 2 > q.left + q.width / 2, b.left + b.width / 2 > q.left + q.width / 2] };
    }, null, 40000)).jsonValue();
    assert.deepEqual(r.clear, [true, true], "the jug, the cheese and the cups stay in sight");
    assert.notEqual(r.sides[0], r.sides[1], "one at each end");
  }, { mode: "window", cfg: cfg(`${ID}:day`), ...forced(0.5), timeout: 60000 });

  h.test("the dance: by the pole the pair hop facing each other while the fiddler plays; nobody sits", async (p) => {
    await install(p);
    await until(p, () => __seen("fiddler").some((a) => __notes(a) > 0), null, 40000);
    const r = await watch(p, () => {
      const v = __one("villager"), w = __one("wife");
      if (!v || !w || __bodyFrame(v) !== 4 || __bodyFrame(w) !== 4) return null;
      const a = __rect(v), b = __rect(w), left = a.left < b.left ? v : w, right = left === v ? w : v;
      return { facing: !__mirrored(left) && __mirrored(right) };
    }, 20000);
    assert.ok(r, "they hop together");
    assert.equal(r.facing, true, "facing each other");
    const sat = await watch(p, () => ["villager", "wife"].some((n) => __seen(n).some((a) => __bodyFrame(a) === 7)), 6000);
    assert.equal(sat, null);
  }, { mode: "window", cfg: cfg(`${ID}:day`), ...forced(0.9), timeout: 60000 });

  h.test("the sprig: she raises her hands to his hat and the wormwood appears on it", async (p) => {
    await install(p);
    await until(p, () => { const v = __one("villager"); const s = v && v.querySelector('[data-look="sprig"]'); return s && +getComputedStyle(s).opacity < 0.1; }, null, 40000);
    await until(p, () => { const v = __one("villager"), w = __one("wife"); const s = v && v.querySelector('[data-look="sprig"]'); return s && w && __bodyFrame(w) === 6 && +getComputedStyle(s).opacity > 0.9; }, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), ...forced(0.1), timeout: 90000 });

  h.test("a storm: the pair hold the pole by its trunk, one on each side, without umbrellas; the fiddler stands apart under his", async (p) => {
    await install(p);
    const r = await (await until(p, () => {
      const v = __one("villager"), w = __one("wife"), f = __one("fiddler"), px = __poleX();
      if (!v || !w || !f || px == null || __bodyFrame(v) !== 6 || __bodyFrame(w) !== 9) return false;
      const hand = (a) => { const q = __rect(a); return q.left + q.width / 2 + (__mirrored(a) ? -1 : 1) * 10; };
      const fq = __rect(f);
      return { hands: [hand(v) - px, hand(w) - px], sides: Math.sign(__rect(v).left + __rect(v).width / 2 - px) !== Math.sign(__rect(w).left + __rect(w).width / 2 - px), umbrellas: [v, w].filter((a) => a.querySelector('[data-look="umbrella"]')).length, fiddler: Math.abs(fq.left + fq.width / 2 - px), fUmbrella: !!f.querySelector('[data-look="umbrella"]') };
    }, null, 40000)).jsonValue();
    for (const d of r.hands) assert.ok(Math.abs(d - 1) <= 4, `a hand ${d.toFixed(1)} px from the trunk`);
    assert.ok(r.sides, "one on each side");
    assert.equal(r.umbrellas, 0);
    assert.ok(r.fiddler >= 48, `the fiddler ${r.fiddler} px from the pole`);
    assert.equal(r.fUmbrella, true);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 60000 });

  h.test("wind: the standing pole sways with its tuft swept, and leaves fly off it", async (p) => {
    await install(p);
    await until(p, () => { const s = __pole(); return s && !s.lying && s.frame === 1 && s.turning; }, null, 15000); // the sway runs on the rig
    await until(p, () => { const g = T.decor("armindeni-pole")[0].parentElement; return g && g.querySelectorAll(":scope > :not(.db)").length > 0; }, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "windy", phase: "afternoon" }), timeout: 60000 });

  // #79 (not reproduced): the pole on the card right under the strip (one
  // tile a row), raised in a storm (the 10° overshoot), then swaying: in no
  // frame does its drawing reach the strip or above the keep-clear line.
  // The cards of the first row here have 14 px under the line, no platform;
  // the tightest platform is the next row (78 px). Since #81 the pole would
  // not choose it: its sweep (67 px over the card, lying 49 px to the left)
  // rises past the top of the tile above (56 px tall, 8 px apart), which
  // counts as drawn. So the test pins it there, as on a page where that tile
  // is empty: the tightest case for the strip.
  for (const wx of [{ condition: "lightning-rainy", phase: "morning" }, { condition: "windy", phase: "afternoon" }]) h.test(`the pole stays out of the weather strip on the first platform under it, pinned there (${wx.condition}, ${wx.phase})`, async (p) => {
    await install(p);
    const raise = wx.condition !== "windy";
    // pin it on the platform with the least room it can stand on, as soon as it is drawn
    const pinned = await (await until(p, () => {
      const d = sfTest.DECOR.list.find((x) => x.id === "armindeni-pole");
      if (!d || !d.boxes.size) return false;
      const y = sfTest.keepClear(wb).y, c = sfTest.DECOR.cards.filter((k) => k.width >= 150 && sfTest.zoneBox(d, k, y)).sort((a, b) => a.room - b.room)[0];
      if (!c) return { room: null };
      d.data.cards = new Set([c.el]);
      sfTest.DECOR.redraw(d);
      return { room: c.room };
    }, null, 15000)).jsonValue();
    assert.ok(pinned.room >= 64 && pinned.room < 90, `pinned on the tightest platform (${pinned.room} px under the line)`);
    // the storm: from the pole lying to standing after the raise (4.5 s, its 10° peak at 3.6 s); wind: the sway
    if (raise) await until(p, () => { const s = __pole(); return s && s.lying; }, null, 15000);
    await until(p, () => { const s = __pole(); return s && s.turning; }, null, 30000);
    const r = await p.evaluate(async () => {
      const out = { n: 0, turned: 0, worst: Infinity, gap: null, hits: [], lying: false, up: false };
      const t0 = performance.now();
      while (performance.now() - t0 < 7000) {
        const ps = __pole();
        if (ps && ps.lying) out.lying = true;
        if (ps && !ps.lying) out.up = true; // redrawn standing: the raise has ended
        const b = T.decor("armindeni-pole")[0], rig = b && b.querySelector(".rig");
        if (rig) {
          const kc = sfTest.keepClear(wb), q = __rect(rig.firstElementChild), s = kc.strip;
          out.gap = out.gap == null ? __rect(b).top - kc.y : Math.min(out.gap, __rect(b).top - kc.y);
          out.worst = Math.min(out.worst, q.top - kc.y);
          if (rig.getAnimations().length) out.turned++;
          if (s && Math.min(q.right, s.right) - Math.max(q.left, s.left) > 0 && Math.min(q.bottom, s.bottom) - Math.max(q.top, s.top) > 0) out.hits.push(Math.round(performance.now() - t0));
          out.n++;
        }
        await new Promise((r) => requestAnimationFrame(r));
      }
      return out;
    });
    assert.ok(r.n > 100 && r.turned > 0, `the pole watched turning (${r.turned} of ${r.n} frames)`);
    if (raise) assert.ok(r.lying && r.up, `the whole raise watched (lying ${r.lying}, then standing ${r.up})`);
    assert.ok(r.gap < 30, `its card is the nearest to the strip it can stand on (box ${r.gap} px under the line)`);
    assert.deepEqual(r.hits, [], "never over the strip");
    assert.ok(r.worst >= -3, `never above the line (${r.worst.toFixed(1)} px)`);
  }, { mode: "window", query: { cols: "1" }, cfg: cfg(`${ID}:day`, wx), timeout: 90000 });

  h.test("fog: a soft glow at the standing pole's foot", async (p) => {
    await install(p);
    await until(p, () => { const b = T.decor("armindeni-pole")[0]; return b && __pole() && !__pole().lying && b.querySelector(".glow"); }, null, 15000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "afternoon" }), timeout: 60000 });

  h.test("dawn: dew sparkles on the card tops, and he stoops to wash his face where he lands", async (p) => {
    await install(p);
    await until(p, () => T.decor("armindeni-dew").length >= 1, null, 15000);
    await until(p, () => __seen("villager").some((a) => __bodyFrame(a) === 8), null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", temperature: 10 }), timeout: 60000 });

  h.test("heat: the picnic, both in dark glasses", async (p) => {
    await install(p);
    await until(p, () => ["villager", "wife"].every((n) => __seen(n).some((a) => __bodyFrame(a) === 7 && a.querySelector('[data-look="shades"]'))), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", temperature: 33 }), timeout: 60000 });

  h.test("no card wide enough for the pole (three tiles a row): the feast still plays on the cards, the fiddler bowing with notes", async (p) => {
    await install(p);
    const r = await (await until(p, () => {
      const f = __seen("fiddler").find((a) => __notes(a) > 0 && [6, 7].includes(__bodyFrame(a)));
      return f ? { bottom: Math.abs(__rect(f).bottom - innerHeight) < 6, poles: T.decor("armindeni-pole").length } : false;
    }, null, 40000)).jsonValue();
    assert.equal(r.poles, 0, "no pole");
    assert.equal(r.bottom, false, "on a card, not along the bottom edge");
  }, { mode: "window", cfg: cfg(`${ID}:day`), query: { cols: "3", stack: "0" }, ...forced(0.9), timeout: 60000 });

  h.test("no cards: the villager walks the bottom of the screen holding a short pole, the fiddler after him", async (p) => {
    await install(p);
    await until(p, () => __seen("villager").some((a) => a.querySelector('[data-look="pole-hand"]')), null, 20000);
    await until(p, () => __seen("fiddler").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  h.test("on its real date (1 May 2028, this show alone): the day plays", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
    await until(p, () => T.decor("armindeni-pole").length === 1, null, 15000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2028-05-01", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

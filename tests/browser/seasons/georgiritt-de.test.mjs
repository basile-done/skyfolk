// georgiritt-de on the mock dashboard: in the morning the church on its hill,
// the priest under its porch and the column climbing its path, blanketed in
// snow, a lantern in fog; in the afternoon the sword dancers on their paving,
// white in snow, behind the pillars of an arcade in rain; at dawn the loose
// manes plaited and decked by people beside the horses; dusk and night the
// led horses and the church with its lit windows; no text of the demo
// dashboard covered by the hill, the paving or the arcade; the column along the bottom without cards; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "georgiritt-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 40000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.5), sel, timeout);

// The frame the hill shows, and what it should be ({ snow, lit, priest }).
const hillShows = (p, snow, lit, priest) => until(p, ([id, ...o]) => {
  const d = T.decor("gr-hill")[0], m = d && /translateX\(-?([\d.]+)px\)/.exec(d.querySelector("img").style.transform);
  const I = sfTest.season(id).internals;
  return !!m && Math.round(+m[1] / I.sprites().hill.w) === I.hillFrame(...o);
}, [ID, snow, lit, priest], 20000);
// The hill drawn dimmed, its windows' glow on it.
const hillDim = (p) => p.evaluate((id) => { const d = T.decor("gr-hill")[0]; return d.querySelector("img").src === sfTest.season(id).internals.sprites().hillDusk.url && !!d.querySelector("[data-window-glow]"); }, ID);
// The standing horses' frame: [how far decorated (7: dozing), the cover].
const standing = (p) => p.evaluate((id) => {
  const box = T.decor("gr-stand")[0], m = box && /translateX\(-?([\d.]+)px\)/.exec(box.querySelector("img").style.transform), f = m && Math.round(+m[1] / sfTest.season(id).internals.sprites().stand_bay.w);
  return m ? [Math.floor(f / 3), f % 3] : null;
}, ID);
// An actor of that name is drawn from the sheet of the show's art named key.
const drawnAs = (p, name, key) => until(p, ([s, id, key]) => [...document.querySelectorAll(s)].some((a) => a.querySelector("img.st").src === sfTest.season(id).internals.sprites()[key].url), [actor(name), ID, key], 30000);

describe("georgiritt-de", () => {
  h.test("morning: the church on its hill; the led horse, the riders, the team and the wagon climb past it", async (p) => {
    await until(p, () => T.decor("gr-hill").length === 1, null, 15000);
    await hillShows(p, false, false, true); // the priest at the door
    for (const name of ["leader", "rider", "team", "wagon"]) await seen(p, actor(name));
    await drawnAs(p, "leader", "led_bay0");
    // a rider goes up over the card top on the hill
    await until(p, (s) => {
      const hill = T.decor("gr-hill")[0].getBoundingClientRect();
      return [...document.querySelectorAll(s)].some((a) => { const b = a.getBoundingClientRect(), x = (b.left + b.right) / 2; return +getComputedStyle(a).opacity > 0.9 && x > hill.left + 70 && x < hill.right - 70 && hill.bottom - b.bottom >= 8; });
    }, actor("rider"), 40000);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 9 }), timeout: 120000 });

  h.test("morning on a phone: the wagon is never there without its horses", async (p) => {
    // every frame of the ride: [team's opacity, wagon's], until both are gone
    const ride = await p.evaluate(([team, wagon]) => new Promise((done) => {
      const log = [], of = (s) => { const a = document.querySelector(s); return a ? +getComputedStyle(a).opacity : 0; };
      let solid = false;
      const step = () => {
        const t = of(team), w = of(wagon);
        solid = solid || t > 0.99;
        if (solid) log.push([t, w]);
        if (solid && t === 0 && w === 0) done(log); else requestAnimationFrame(step);
      };
      step();
    }), [actor("team"), actor("wagon")]);
    assert.ok(ride.some(([, w]) => w > 0.99), "the wagon was solid on the way");
    const alone = ride.filter(([t, w]) => w > t + 0.05);
    assert.deepEqual(alone.slice(0, 5), [], `${alone.length} frames with more wagon than team`);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 9 }), query: { demo: "home" }, viewport: PHONE, timeout: 90000 });

  h.test("dawn on a phone: the next pair fades in over the finished one", async (p) => {
    // from the first picture of the second pair's coat: how solid the first
    // pair's box is, frame by frame, until it is gone → [ms, opacity]
    const fade = await p.evaluate((id) => new Promise((done) => {
      const I = sfTest.season(id).internals, url = (pair, i) => I.sprites()[`stand_${I.PAIRS[pair][i]}`].url;
      const imgs = () => T.decor("gr-stand").flatMap((d) => [...d.querySelectorAll("[data-horse] img")]);
      const log = [];
      let from = null;
      const step = () => {
        const all = imgs(), old = all.find((i) => i.src === url(0, 0));
        if (from === null && all.some((i) => i.src === url(1, 1))) from = performance.now();
        if (from !== null) {
          let o = old ? 1 : 0;
          for (let e = old; e; e = e.parentElement) o *= +getComputedStyle(e).opacity;
          log.push([performance.now() - from, o]);
          if (!old) return done(log);
        }
        requestAnimationFrame(step);
      };
      step();
    }), ID);
    assert.ok(fade[0][1] > 0.9, `the finished pair still there as the next comes: ${fade[0][1]}`);
    assert.ok(fade.some(([, o]) => o > 0.2 && o < 0.8), "fading");
    assert.ok(fade.at(-1)[0] > 800, `over about a second: ${Math.round(fade.at(-1)[0])} ms`);
  }, { mode: "window", cfg: cfg("sunny", "dawn", { rising: true, temperature: 4 }), query: { demo: "home" }, viewport: PHONE, timeout: 90000 });

  h.test("morning, snow: the white hill, blankets on the horses, snow on hats", async (p) => {
    await hillShows(p, true, false, true);
    await seen(p, actor("rider"));
    await drawnAs(p, "leader", "led_bay1");
    await drawnAs(p, "rider", "rider_chestnut1");
    await until(p, (s) => !!document.querySelector(`${s} [data-look="snow"]`), actor("rider"));
  }, { mode: "window", cfg: cfg("snowy", "morning", { temperature: -4 }), timeout: 90000 });

  h.test("morning, fog: the leader's lantern, lit church windows", async (p) => {
    await hillShows(p, false, true, true);
    await until(p, (s) => !!document.querySelector(`${s} [data-look="lantern"]`), actor("leader"), 30000);
  }, { mode: "window", cfg: cfg("fog", "morning", { temperature: 12 }), timeout: 90000 });

  h.test("afternoon: the sword dancers come and close into a ring; no hill", async (p) => {
    await seen(p, actor("dancers"));
    // on their paving, in a frame of the ring
    await until(p, ([s, id]) => {
      const a = document.querySelector(s), I = sfTest.season(id).internals, m = a && /translateX\((-?[\d.]+)px\)/.exec(a.querySelector("img.st").style.transform);
      if (!m || !I.DF.ring.includes(Math.round(-parseFloat(m[1]) / parseFloat(a.style.width)))) return false;
      const b = a.getBoundingClientRect(), r = T.decor("gr-square")[0].querySelector("[data-paving]").getBoundingClientRect();
      return b.left >= r.left && b.right <= r.right && Math.abs(b.bottom - r.bottom) < 6;
    }, [actor("dancers"), ID], 30000);
    assert.equal(await p.evaluate(() => T.decor("gr-hill").length), 0);
    assert.equal(await p.evaluate(() => T.decor("gr-arcade").length), 0);
  }, { mode: "window", cfg: cfg("sunny", "afternoon", { temperature: 11 }), timeout: 90000 });

  h.test("afternoon rain: the dancers under the arcade, its pillars in front of them", async (p) => {
    await until(p, () => T.decor("gr-arcade").length === 1, null, 15000);
    await seen(p, actor("dancers"));
    await until(p, (s) => {
      const a = document.querySelector(s), r = T.decor("gr-arcade")[0].getBoundingClientRect();
      if (!a || +getComputedStyle(a).opacity < 0.9) return false;
      const b = a.getBoundingClientRect(), x = (b.left + b.right) / 2;
      const front = document.querySelector("#skyfolk-show [data-arcade-front]"), f = front && front.getBoundingClientRect();
      return Math.abs(x - (r.left + r.right) / 2) < 6 && Math.abs(b.bottom - r.bottom) < 6 && b.top > r.top
        && !!f && Math.abs(f.left - r.left) < 1 && Math.abs(f.top - r.top) < 1 && !!(a.compareDocumentPosition(front) & Node.DOCUMENT_POSITION_FOLLOWING);
    }, actor("dancers"), 30000);
  }, { mode: "window", cfg: cfg("rainy", "afternoon", { temperature: 7 }), timeout: 90000 });

  h.test("afternoon, snow: the white paving, no arcade, snow on the dancers' hats", async (p) => {
    await until(p, (id) => { const d = T.decor("gr-square")[0], m = d && /translateX\(-?([\d.]+)px\)/.exec(d.querySelector("[data-paving] img").style.transform); return !!m && Math.round(+m[1] / sfTest.season(id).internals.sprites().paving.w) === 1; }, ID, 20000);
    await seen(p, actor("dancers"));
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="snow"]`), actor("dancers")));
    assert.equal(await p.evaluate(() => T.decor("gr-arcade").length), 0);
  }, { mode: "window", cfg: cfg("snowy", "afternoon", { temperature: -2 }), timeout: 90000 });

  // on the demo dashboard: what the decoration draws, against every line of text
  for (const [id, condition, phase] of [["gr-arcade", "rainy", "afternoon"], ["gr-square", "sunny", "afternoon"], ["gr-hill", "sunny", "morning"]]) for (const width of [1280, 390]) {
    h.test(`${id} on the demo dashboard at ${width} px covers no text`, async (p) => {
      await until(p, (d) => T.decor(d).length === 1, id, 20000);
      const hit = await p.evaluate((d) => {
        const q = T.decor(d)[0].getBoundingClientRect(), r = document.createRange(), list = [];
        for (const e of T.deepAll((n) => !(n.closest && n.closest("#skyfolk-show, #skyfolk-decor")))) for (const t of e.childNodes) if (t.nodeType === 3 && /\S/.test(t.data) && !/^(style|script|title)$/.test(e.localName)) {
          r.selectNodeContents(t);
          const b = r.getBoundingClientRect();
          if (b.width > 1 && Math.min(q.right, b.right) - Math.max(q.left, b.left) > 1 && Math.min(q.bottom, b.bottom) - Math.max(q.top, b.top) > 1) list.push(t.data.trim());
        }
        return list;
      }, id);
      assert.deepEqual(hit, []);
    }, { mode: "window", cfg: cfg(condition, phase, { temperature: 8 }), query: { demo: "home" }, viewport: { width, height: 800 }, timeout: 60000 });
  }

  h.test("dawn: people beside the horses plait the loose manes, then the flowers go in; no hill", async (p) => {
    const deck = async () => { const s = await standing(p); return s && s[0]; };
    await until(p, () => T.decor("gr-stand").length === 1, null, 15000);
    assert.equal(await deck(), 0, "the manes loose");
    await seen(p, actor("groom"));
    // both work at the mane, each before a horse, feet on the ground the horse stands on
    await until(p, ([s, id]) => {
      const I = sfTest.season(id).internals, horses = [...T.decor("gr-stand")[0].querySelectorAll("[data-horse]")].map((e) => e.getBoundingClientRect()), who = [...document.querySelectorAll(s)];
      return who.length === 2 && who.every((a) => {
        const b = a.getBoundingClientRect(), x = (b.left + b.right) / 2, m = /translateX\((-?[\d.]+)px\)/.exec(a.querySelector("img.st").style.transform), f = m && Math.round(-parseFloat(m[1]) / parseFloat(a.style.width));
        return [I.FR.up, I.FR.low].includes(f) && horses.some((r) => x > r.left && x < r.right && Math.abs(b.bottom - r.bottom) <= 3 && Math.abs(b.height - r.height) <= 4);
      });
    }, [actor("groom"), ID], 30000);
    let was = await deck();
    for (const want of [2, 3, 6]) { // plaited, a flower, the tail
      await until(p, ([id, want]) => { const m = /translateX\(-?([\d.]+)px\)/.exec(T.decor("gr-stand")[0].querySelector("img").style.transform); return Math.floor(Math.round(+m[1] / sfTest.season(id).internals.sprites().stand_bay.w) / 3) >= want; }, [ID, want], 30000);
      const now = await deck();
      assert.ok(now > was && now <= 6, `${was} → ${now}`);
      was = now;
    }
    // then the next two horses, of other coats, loose again
    await until(p, (id) => {
      const I = sfTest.season(id).internals, imgs = T.decor("gr-stand").flatMap((d) => [...d.querySelectorAll("[data-horse] img")]);
      return imgs.length === 2 && imgs.every((img, i) => img.src === I.sprites()[`stand_${I.PAIRS[1][i]}`].url && /translateX\(-?0px\)/.test(img.style.transform));
    }, ID, 30000);
    assert.equal(await p.evaluate(() => T.decor("gr-hill").length), 0);
  }, { mode: "window", cfg: cfg("sunny", "dawn", { rising: true, temperature: 4 }), timeout: 120000 });

  h.test("dawn, rain: blankets on the horses; the umbrellas are down while the hands are at the mane", async (p) => {
    const umbrellas = (vis) => until(p, ([s, vis]) => { const u = [...document.querySelectorAll(`${s} [data-look="umbrella"]`)]; return u.length === 2 && u.every((e) => getComputedStyle(e).visibility === vis); }, [actor("groom"), vis], 30000);
    await umbrellas("visible");
    assert.equal((await standing(p))[1], 1);
    await umbrellas("hidden");
    await umbrellas("visible"); // on the way home again
    assert.equal((await standing(p))[0], 6);
  }, { mode: "window", cfg: cfg("rainy", "dawn", { rising: true, temperature: 6 }), timeout: 120000 });

  h.test("dawn, snow: blankets and snow on the horses", async (p) => {
    await until(p, () => T.decor("gr-stand").length === 1, null, 15000);
    assert.deepEqual(await standing(p), [0, 2]);
  }, { mode: "window", cfg: cfg("snowy", "dawn", { rising: true, temperature: -3 }), timeout: 60000 });

  h.test("dusk, rain, on a phone: one horse led home, an umbrella over the man", async (p) => {
    await seen(p, actor("leader"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("leader")), 1);
    await drawnAs(p, "leader", "led_bay1");
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="umbrella"]`), actor("leader")));
  }, { mode: "window", cfg: cfg("rainy", "dusk", { temperature: 7 }), viewport: { width: 390, height: 800 }, timeout: 90000 });

  h.test("dusk: horses led home, the dim church with its windows lit, no priest and no lantern", async (p) => {
    await hillShows(p, false, true, false);
    assert.ok(await hillDim(p));
    await seen(p, actor("leader"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("leader")), 2);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(`${s} [data-look="lantern"]`).length, actor("leader")), 0);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("rider")), 0);
  }, { mode: "window", cfg: cfg("partlycloudy", "dusk", { temperature: 12 }), timeout: 90000 });

  h.test("night: one horse led home with a lantern; then nobody, the church still there", async (p) => {
    await seen(p, actor("leader"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("leader")), 1);
    assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="lantern"]`), actor("leader")));
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 40000);
    for (let k = 0; k < 6; k++) { await p.waitForTimeout(1000); assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0, "nobody comes"); }
    await hillShows(p, false, true, false);
    assert.ok(await hillDim(p));
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: false, temperature: 4 }), timeout: 90000 });

  h.test("small hours: a horse dozes, not decorated yet, nobody on the cards", async (p) => {
    await until(p, () => T.decor("gr-stand").length === 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("gr-stand")[0].querySelectorAll("[data-horse]").length), 1);
    assert.deepEqual(await standing(p), [7, 0]);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true, temperature: -5 }), timeout: 60000 });

  h.test("no cards: the column along the bottom of the screen; no hill", async (p) => {
    await seen(p, actor("rider"));
    await seen(p, actor("wagon"));
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), actor("wagon")), "on the bottom edge");
    assert.equal(await p.evaluate(() => T.decor("gr-hill").length), 0);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 9 }), query: { tiles: "0", stack: "0" }, timeout: 120000 });

  h.test("on its real date: Easter Monday, 17 April 2028", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["germany/regional"], holidays: { [ID]: true } }, preview: { date: "2028-04-17", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

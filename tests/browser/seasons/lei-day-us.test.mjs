// Lei Day on the mock dashboard: before it is light a lei strung from the
// basket and laid over a friend's shoulders; the court of eight in the
// morning; the rail of contest lei with its ribbon in the afternoon, a lei
// given, and the music and hula on another card; the hula at dusk under a
// lamp; the evening music and a lei given; on 2 May the lei laid one by one
// on the tomb, the friends still wearing theirs, a lei kept on the door; a
// phone, and the real date with the show switched on. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "lei-day-us";
const ON = { ...only(ID), shows: { cultures: ["usa"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { date: "2026-10-01", temperature: 22, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("lei-day-us").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  // an actor of that name shown in that sheet (its body's picture)
  window.__wears = (name, sheet) => __seen(name).some((a) => { const img = a.querySelector("img.st"); return img && img.getAttribute("src") === __url(sheet); });
  window.__in = (id, sel) => T.decor(id).reduce((n, b) => n + b.querySelectorAll(sel).length, 0);
  // the frame a body shows (its strip is moved left by one frame's width per frame)
  window.__bodyFrame = (a) => { const img = a.querySelector("img.st"), m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-m[1] / parseFloat(a.style.width)) + 0 : null; };
  window.__shaded = (name) => __seen(name).filter((a) => a.querySelector('[data-look="shades"]')).length;
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__most = async (f, ms) => { let m = 0; for (let t = 0; t < ms; t += 150) { m = Math.max(m, f()); await __sleep(150); } return m; };
  // each swaying lei's phase on the page's clock (ms into its to-and-fro)
  window.__phases = (id) => T.decor(id).flatMap((b) => [...b.querySelectorAll(".ld-sw")].map((el) => {
    const an = el.getAnimations()[0];
    if (!an) return null;
    const t = an.effect.getTiming(), per = 2 * t.duration;
    return ((an.currentTime - document.timeline.currentTime) % per + per) % per;
  }));
  // the sway's period, to compare two phases round the wrap (just under the period and just over 0 are the same step)
  window.__period = (id) => { const an = T.decor(id).flatMap((b) => [...b.querySelectorAll(".ld-sw")])[0].getAnimations()[0]; return 2 * an.effect.getTiming().duration; };
});
// once the guest wears the lei, the visitor who gave it is bare from then on
const giverBare = async (p) => {
  await until(p, () => __wears("guest", "guestLei"), null, 30000);
  assert.ok(await p.evaluate(() => __wears("visitor", "visitorBare")), "the giver is bare once the lei is given");
  assert.equal(await p.evaluate(() => __most(() => (__wears("visitor", "visitor") ? 1 : 0), 3000)), 0, "the lei never comes back to the giver");
};
const ctxOf = async (p) => {
  await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
  return p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; });
};

describe("Lei Day", () => {
  h.test("dawn: the lei maker strings flowers at the basket, then lays the lei over a friend's shoulders", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "day", 0]);
    await until(p, () => __seen("maker").length === 1 && T.decor("lei-basket").length === 1, null, 20000);
    await until(p, () => __seen("friend").length === 1, null, 25000);
    await until(p, () => __wears("friend", "friendLei"), null, 25000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("morning: the court of eight walks in, each in its island's colour", async (p) => {
    await install(p);
    await until(p, () => __seen("court").length >= 1, null, 20000);
    // the most members seen at once, and the most colours (their pictures) among them
    const [most, colours] = await p.evaluate(async () => {
      let n = 0, c = 0;
      for (let t = 0; t < 20000; t += 150) {
        const shown = __seen("court");
        n = Math.max(n, shown.length);
        c = Math.max(c, new Set(shown.map((a) => a.querySelector("img.st").getAttribute("src"))).size);
        await __sleep(150);
      }
      return [n, c];
    });
    assert.ok(most >= 7, `court members seen at once: ${most}`);
    assert.ok(colours >= 7, `${colours} colours`);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  h.test("morning in the heat: the court of eight in dark glasses", async (p) => {
    await install(p);
    await until(p, () => __seen("court").length >= 1, null, 20000);
    const most = await p.evaluate(() => __most(() => __shaded("court"), 15000));
    assert.ok(most >= 7, `court members in dark glasses at once: ${most}`);
    assert.equal(await p.evaluate(() => __seen("court").length - __shaded("court")), 0, "none without them");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning", temperature: 34 }), timeout: 90000 });

  h.test("dawn in the heat: water flicked over the basket, thrown and falling, again and again; no dark glasses before the sun is up", async (p) => {
    await install(p);
    await until(p, () => __seen("maker").length === 1, null, 20000);
    const I = await p.evaluate(() => sfTest.season("lei-day-us").internals.F.sprinkle);
    // the flicks: how often the maker's frame turns to the falling water, in 25 s
    const flicks = await p.evaluate(async (f) => {
      let n = 0, was = false;
      for (let t = 0; t < 25000; t += 100) {
        const now = __seen("maker").some((a) => __bodyFrame(a) === f + 1);
        if (now && !was) n++;
        was = now;
        await __sleep(100);
      }
      return n;
    }, I);
    assert.ok(flicks >= 4, `flicks seen: ${flicks}`);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="shades"]').length), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn", rising: true, temperature: 33 }), timeout: 90000 });

  h.test("afternoon: the contest lei on the rail, a ribbon on one, a lei given; the music and the hula on another card", async (p) => {
    await install(p);
    await until(p, () => T.decor("lei-rail").length === 1 && __in("lei-rail", ".ld-sw") === 6, null, 20000);
    await until(p, () => __seen("musician").length === 2 && __seen("dancer").length === 1, null, 25000);
    await until(p, () => __in("lei-rail", ".ld-rib") === 1, null, 30000);
    await giverBare(p);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "afternoon" }), timeout: 120000 });

  h.test("afternoon in the wind: the rail lei sway hard, and keep their step when the ribbon is pinned", async (p) => {
    await install(p);
    await until(p, () => T.decor("lei-rail").length === 1 && __in("lei-rail", ".ld-sw") === 6 && __in("lei-rail", ".ld-rib") === 0, null, 20000);
    const before = await p.evaluate(() => __phases("lei-rail"));
    assert.equal(before.filter((v) => v != null).length, 6, "all six sway");
    await until(p, () => __in("lei-rail", ".ld-rib") === 1, null, 30000);
    const after = await p.evaluate(() => __phases("lei-rail"));
    const per = await p.evaluate(() => __period("lei-rail"));
    for (let k = 0; k < 6; k++) { const d = Math.abs(after[k] - before[k]) % per; assert.ok(Math.min(d, per - d) < 40, `lei ${k}: ${before[k]} then ${after[k]}`); }
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "afternoon" }), timeout: 120000 });

  h.test("dusk: two dancers and two musicians, a lamp lit", async (p) => {
    await install(p);
    await until(p, () => __seen("dancer").length === 2 && __seen("musician").length === 2, null, 25000);
    assert.equal(await p.evaluate(() => __in("lei-lamp", ".glow")), 1);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dusk" }), timeout: 90000 });

  h.test("evening: the music under the lamp, and a lei given to a friend", async (p) => {
    await install(p);
    await until(p, () => __seen("musician").length === 2, null, 20000);
    await giverBare(p);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: false }), timeout: 90000 });

  h.test("2 May, morning: the lei laid one by one on the tomb", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "after", 0]);
    await until(p, () => T.decor("lei-tomb").length === 1 && __seen("bearer").length >= 1, null, 20000);
    await until(p, () => __in("lei-tomb", "[data-k]") >= 2, null, 30000);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "morning", rising: true }), timeout: 90000 });

  h.test("2 May, morning in a storm: the stone darker, the lei still laid, slowly", async (p) => {
    await install(p);
    await until(p, () => T.decor("lei-tomb").length === 1 && __seen("bearer").length >= 1, null, 20000);
    assert.equal(await p.evaluate(() => __in("lei-tomb", `img[src="${__url("tombWet")}"]`)), 1, "the wet stone");
    // a bearer's pace: no faster than the calm walk
    const fastest = await p.evaluate(async () => {
      let m = 0, last = new Map();
      for (let t = 0; t < 6000; t += 200) {
        for (const a of __seen("bearer")) { const x = __rect(a).left, l = last.get(a); if (l != null) m = Math.max(m, Math.abs(x - l) / 0.2); last.set(a, x); }
        await __sleep(200);
      }
      return m;
    });
    assert.ok(fastest < 38 * 1.25, `the bearers walk at ${Math.round(fastest)} px/s`);
    await until(p, () => __in("lei-tomb", "[data-k]") >= 1, null, 30000);
  }, { mode: "window", cfg: cfg("after", { condition: "lightning-rainy", phase: "morning", rising: true }), timeout: 90000 });

  h.test("2 May, morning: the tomb stands on the same spot of the same card in the next sequence, walked the other way", async (p) => {
    await install(p);
    // [the sequence, the stone's left and top], once a bearer is on the way to it (the last sequence's stone gone)
    await p.evaluate(() => { window.__tomb = () => { const bs = T.decor("lei-tomb"), img = bs.length === 1 && bs[0].querySelector("img"); if (!img || !__seen("bearer").length) return null; const r = __rect(img); return [sfTest.SHOW.run.ld.seq, Math.round(r.left), Math.round(r.top)]; }; });
    await until(p, () => __tomb(), null, 20000);
    const first = await p.evaluate(() => __tomb());
    await until(p, (s) => { const v = __tomb(); return !!v && v[0] > s; }, first[0], 45000);
    const next = await p.evaluate(() => __tomb());
    assert.deepEqual(next.slice(1), first.slice(1), `the tomb at ${first} then ${next}`);
  }, { mode: "window", cfg: cfg("after", { condition: "lightning-rainy", phase: "morning", rising: true }), timeout: 120000 });

  h.test("2 May, afternoon: two friends still wearing their lei", async (p) => {
    await install(p);
    await until(p, () => __wears("friend", "friendLei") && __wears("visitor", "visitor"), null, 25000);
  }, { mode: "window", cfg: cfg("after", { condition: "sunny", phase: "afternoon" }), timeout: 90000 });

  h.test("2 May, evening in the snow: a lei hung on the door, the lamp lit", async (p) => {
    await install(p);
    await until(p, () => T.decor("lei-door").length === 1 && __seen("visitor").length === 1, null, 20000);
    await until(p, () => __in("lei-door", ".ld-hung") === 1, null, 25000);
    assert.equal(await p.evaluate(() => __in("lei-door", ".glow")), 1);
  }, { mode: "window", cfg: cfg("after", { condition: "snowy", phase: "night", rising: false, temperature: -4 }), timeout: 90000 });

  h.test("phone: the rail and the music", async (p) => {
    await install(p);
    await until(p, () => T.decor("lei-rail").length === 1 && __seen("visitor").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon" }), viewport: PHONE, timeout: 90000 });

  h.test("on its real date, with the show switched on: the tomb the morning after", async (p) => {
    await install(p);
    assert.deepEqual(await ctxOf(p), [ID, "after", 0]);
    await until(p, () => __seen("bearer").length >= 1, null, 30000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-05-02", condition: "sunny", phase: "morning", rising: true } }, timeout: 60000 });
});

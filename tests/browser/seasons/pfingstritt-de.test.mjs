// pfingstritt-de on the mock dashboard: in the morning the file rides behind
// the cross, then comes back; in the afternoon the priest hands over the
// wreath, shown large, and the couple walks ahead of the lads; at dusk the
// wreath lies in a window; ribbons at dawn, a dozing horse before it; the
// weather; no cards; the real date.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pfingstritt-de";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (condition, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { condition, phase, ...o } });
const seen = (p, sel, timeout = 40000) => until(p, (s) => [...document.querySelectorAll(s)].some((a) => +getComputedStyle(a).opacity > 0.8), sel, timeout);
// The riders in sight: their kind, centre and facing.
const file = (p) => p.evaluate((s) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.8).map((a) => {
  const r = a.getBoundingClientRect();
  return { kind: a.dataset.pfRole, x: (r.left + r.right) / 2, bottom: r.bottom, d: /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1 };
}), actor("riders"));
const allSeen = (p, n) => until(p, ([s, n]) => [...document.querySelectorAll(s)].filter((a) => +getComputedStyle(a).opacity > 0.8).length >= n, [actor("riders"), n], 40000);

describe(ID, () => {
  h.test("morning: a long file in one line behind the cross, the lantern and the priest; it walks, then comes back", async (p) => {
    const inOrder = async (d) => {
      await allSeen(p, 5);
      const a = await file(p);
      const lead = [...a].sort((u, v) => d * (v.x - u.x));
      assert.deepEqual(lead.slice(0, 3).map((m) => m.kind), ["cross", "lantern", "priest"]);
      assert.ok(a.every((m) => m.d === d), "all face the way they go");
      assert.ok(Math.max(...a.map((m) => m.bottom)) - Math.min(...a.map((m) => m.bottom)) < 2, "on one road");
      return a;
    };
    const before = await inOrder(1);
    const x0 = before.find((m) => m.kind === "cross").x;
    await until(p, ([s, x]) => { const a = document.querySelector(`${s}[data-pf-role="cross"]`); return !!a && a.getBoundingClientRect().left + a.offsetWidth / 2 > x + 50; }, [actor("riders"), x0], 30000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, `${actor("couple")}, ${actor("close")}, ${actor("wreath")}`), 0, "nothing of the afternoon on the ride");
    // the next sequence: the file comes back
    await until(p, (s) => { const a = document.querySelector(`${s}[data-pf-role="cross"]`); return !!a && +getComputedStyle(a).opacity > 0.8 && /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform); }, actor("riders"), 60000);
    await inOrder(-1);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 16 }), timeout: 150000 });

  h.test("afternoon: the priest hands the tiny wreath to the young man under its close view; then the couple walks ahead of the lads", async (p) => {
    await seen(p, actor("wreath"));
    await seen(p, actor("close"));
    const rect = (s) => p.evaluate((s) => { const r = document.querySelector(s).getBoundingClientRect(); return { x: (r.left + r.right) / 2, w: r.width, h: r.height, top: r.top }; }, s);
    const w0 = await rect(actor("wreath")), priest = await rect(actor("priest")), groom = await rect(actor("groom")), close = await rect(actor("close"));
    assert.ok(w0.w <= 22 && w0.h <= 22, `tiny: ${w0.w} × ${w0.h}`);
    assert.ok(close.w >= 3 * w0.w, "the close view is much larger");
    assert.ok(Math.abs(w0.x - priest.x) < Math.abs(w0.x - groom.x), "first in the priest's hand");
    await until(p, ([w, a, b]) => { const c = (s) => { const r = document.querySelector(s).getBoundingClientRect(); return (r.left + r.right) / 2; }; return Math.abs(c(w) - c(b)) < Math.abs(c(w) - c(a)); }, [actor("wreath"), actor("priest"), actor("groom")], 20000);
    await seen(p, actor("couple"));
    await seen(p, actor("lad"));
    const x = () => p.evaluate(([c, l]) => ({ c: document.querySelector(c).getBoundingClientRect().left, lads: [...document.querySelectorAll(l)].map((a) => a.getBoundingClientRect().left) }), [actor("couple"), actor("lad")]);
    const a = await x();
    assert.ok(a.lads.length >= 2 && a.lads.every((l) => l < a.c), "the couple at the head");
    await until(p, ([s, x0]) => { const c = document.querySelector(s); return !!c && c.getBoundingClientRect().left > x0 + 40; }, [actor("couple"), a.c], 20000);
    assert.ok(await p.evaluate(() => T.decor("pf-pennants").length === 1), "pennants in the street");
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, actor("riders")), 0);
  }, { mode: "window", cfg: cfg("partlycloudy", "afternoon", { temperature: 19 }), timeout: 150000 });

  h.test("dusk: the wreath lies in the window and a young man stops beside it", async (p) => {
    await until(p, () => T.decor("pf-window").length === 1, null, 20000);
    await seen(p, actor("groom"));
    await until(p, (s) => {
      const m = document.querySelector(s), w = T.decor("pf-window")[0];
      if (!m || !w) return false;
      const a = m.getBoundingClientRect(), b = w.getBoundingClientRect();
      return Math.min(Math.abs(a.left - b.right), Math.abs(b.left - a.right)) < 14 && Math.abs(a.bottom - b.bottom) < 6;
    }, actor("groom"), 30000);
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, `${actor("riders")}, ${actor("couple")}`), 0, "a quiet street");
  }, { mode: "window", cfg: cfg("sunny", "dusk", { temperature: 16 }), timeout: 90000 });

  h.test("dawn: the man ties the ribbons, then the green, to the horse's bridle", async (p) => {
    await seen(p, actor("horse"));
    await seen(p, actor("keeper"));
    const frame = (n) => until(p, ([s, n]) => { const a = document.querySelector(s); return !!a && a.querySelector("img.st").style.transform === `translateX(${-n * parseFloat(a.style.width)}px)`; }, [actor("horse"), n], 20000);
    await frame(1);
    await frame(2);
  }, { mode: "window", cfg: cfg("sunny", "dawn", { rising: true, temperature: 10 }), timeout: 90000 });

  h.test("the small hours: a horse dozes beside the lantern, nobody rides", async (p) => {
    await until(p, () => T.decor("pf-post").length === 1, null, 20000);
    await seen(p, actor("horse"));
    assert.equal(await p.evaluate((s) => document.querySelectorAll(s).length, `${actor("riders")}, ${actor("groom")}`), 0);
  }, { mode: "window", cfg: cfg("clear-night", "night", { rising: true, temperature: 9 }), timeout: 90000 });

  h.test("rain in the morning: every rider under a cape", async (p) => {
    await allSeen(p, 4);
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => !!a.querySelector('[data-look="cape"]')), actor("riders")));
  }, { mode: "window", cfg: cfg("rainy", "morning", { temperature: 11 }), timeout: 90000 });

  h.test("a hot morning: a horse rests under a tree while the file rides", async (p) => {
    await allSeen(p, 4);
    await until(p, () => T.decor("pf-shade").length === 1, null, 10000);
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 32 }), timeout: 90000 });

  h.test("rain in the afternoon: umbrellas over the young man and the priest", async (p) => {
    await seen(p, actor("wreath"));
    for (const who of ["priest", "groom"]) assert.ok(await p.evaluate((s) => !!document.querySelector(`${s} [data-look="umbrella"]`), actor(who)), who);
  }, { mode: "window", cfg: cfg("rainy", "afternoon", { temperature: 12 }), timeout: 90000 });

  h.test("no cards: the file rides along the bottom of the screen", async (p) => {
    await allSeen(p, 4);
    assert.ok(await p.evaluate((s) => [...document.querySelectorAll(s)].every((a) => Math.abs(a.getBoundingClientRect().bottom - innerHeight) < 8), actor("riders")), "on the bottom edge");
  }, { mode: "window", cfg: cfg("sunny", "morning", { temperature: 16 }), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real date: Whit Monday 17 May 2027", async (p) => {
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx); }, null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), shows: { cultures: ["germany/regional"], holidays: { [ID]: true } }, preview: { date: "2027-05-17", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

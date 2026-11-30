// Paparuda on the mock dashboard: the day (the leaf-clad dancer and the
// clapping friends, villagers with buckets on the cards, the splash; rain,
// snow, frost, dawn, dusk and night), the lead-up (boz plants and buckets
// filled) and the afterglow (buckets upside down, old leaves), the fallback
// without cards and the real dates. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "paparuda";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// shown (opacity > 0.5) and standing on a card top
const onCard = (p, name, timeout = 25000, n = 1) => until(p, ({ sel, n }) => [...document.querySelectorAll(sel)].filter((a) => {
  if (+getComputedStyle(a).opacity <= 0.5) return false;
  const r = T.rect(a);
  return T.cards().some((c) => r.b >= c.t - 4 && r.b <= c.t + 6 && r.x >= c.l && r.x <= c.r);
}).length >= n, { sel: actor(name), n }, timeout);
// the frame each spot of a decoration shows
const frames = (p, id) => p.evaluate((id) => T.decor(id).map((b) => {
  const box = b.querySelector(":scope > div:not(.glow)"), img = box && box.querySelector("img");
  const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform || "");
  return m ? Math.round(-parseFloat(m[1]) / parseFloat(box.style.width)) : 0;
}), id);
const look = (p, name, kind) => p.evaluate(({ sel, kind }) => { const i = document.querySelector(`${sel} [data-look="${kind}"]`); return i ? +getComputedStyle(i).opacity : null; }, { sel: actor(name), kind });
// Records the splash's highest opacity and how many times it showed (in the page).
const watchSplash = (p) => p.evaluate(() => {
  window.__sp = { max: 0, shows: 0, on: false };
  const tick = () => {
    const e = document.querySelector('#skyfolk-show [data-sf-actor="splash"]'), o = e ? +getComputedStyle(e).opacity : 0;
    __sp.max = Math.max(__sp.max, o);
    if (o > 0.3 && !__sp.on) __sp.shows++;
    __sp.on = o > 0.3;
    requestAnimationFrame(tick);
  };
  tick();
});
const splash = (p) => p.evaluate(() => __sp);
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase]; });

describe("Paparuda", () => {
  h.test("the day, sunny afternoon: the dancer and friends on the card tops, villagers with buckets, a splash (never above 0.9)", async (p) => {
    await watchSplash(p);
    await until(p, () => T.decor("houses").length >= 1 && T.decor("buckets").length >= 1, null, 15000);
    await onCard(p, ID);
    await onCard(p, "friend", 20000, 2);
    assert.deepEqual(await part(p), ["day", "afternoon"]);
    assert.equal(await look(p, ID, "smock"), 1, "in leaves");
    await until(p, () => __sp.shows >= 1, null, 40000);
    const s = await splash(p);
    assert.ok(s.max <= 0.9 + 1e-6, `splash opacity at most 0.9 (${s.max})`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", band: "mild" }), timeout: 90000 });

  h.test("the day, morning: the dancer starts dry and drips after the first dousing", async (p) => {
    await watchSplash(p);
    await onCard(p, ID);
    assert.equal(await look(p, ID, "drips"), 0);
    await until(p, () => __sp.shows >= 1, null, 40000);
    await until(p, (sel) => { const i = document.querySelector(`${sel} [data-look="drips"]`); return i && +getComputedStyle(i).opacity > 0.9; }, actor(ID), 5000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", band: "mild" }), timeout: 90000 });

  h.test("rain: nothing is thrown, the villagers wear their buckets as hats, the dancer alone has no umbrella", async (p) => {
    await watchSplash(p);
    await onCard(p, ID);
    await until(p, () => T.decor("houses").length >= 1, null, 10000);
    assert.ok((await frames(p, "houses")).every((f) => f === 4 || f === 5), "buckets on their heads (or a gift held out)");
    const r = await p.evaluate(({ d, f }) => ({ dancer: !!document.querySelector(`${d} [data-look="umbrella"]`), friend: !!document.querySelector(`${f} [data-look="umbrella"]`) }), { d: actor(ID), f: actor("friend") });
    assert.deepEqual(r, { dancer: false, friend: true });
    await until(p, (sel) => !document.querySelector(sel), actor(ID), 60000); // a whole pass
    assert.equal((await splash(p)).shows, 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("snow: snow in the buckets and on the dancer, caps on the cards, no water thrown", async (p) => {
    await watchSplash(p);
    await onCard(p, ID);
    assert.equal(await p.evaluate((sel) => !!document.querySelector(`${sel} [data-look="snow"]`), actor(ID)), true);
    assert.ok((await p.evaluate(() => T.caps().length)) > 0);
    assert.ok((await frames(p, "buckets")).every((f) => f === 4));
    await until(p, (sel) => !document.querySelector(sel), actor(ID), 60000);
    assert.equal((await splash(p)).shows, 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "afternoon" }), timeout: 90000 });

  h.test("freezing and sunny: the bucket holds a block of ice, which slides out onto the card", async (p) => {
    await until(p, (sel) => [...document.querySelectorAll(sel)].some((e) => {
      const r = T.rect(e);
      return +getComputedStyle(e).opacity > 0.5 && T.cards().some((c) => Math.abs(r.b - c.t) <= 6 && r.x >= c.l && r.x <= c.r);
    }), actor("ice"), 45000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", band: "freezing" }), timeout: 90000 });

  h.test("dawn: the dancer comes in a white shirt and is dressed in leaves", async (p) => {
    await onCard(p, ID);
    assert.ok((await look(p, ID, "smock")) < 0.1, "no leaves yet");
    await until(p, (sel) => { const i = document.querySelector(`${sel} [data-look="smock"]`); return i && +getComputedStyle(i).opacity > 0.9; }, actor(ID), 25000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", band: "mild" }), timeout: 90000 });

  h.test("dusk: the leaves come off and float away along the bottom of the screen, fixed to it", async (p) => {
    await onCard(p, ID);
    assert.equal(await look(p, ID, "smock"), 1);
    await until(p, (sel) => document.querySelector(sel), actor("raft"), 60000);
    assert.ok((await look(p, ID, "smock")) === null || (await look(p, ID, "smock")) < 0.1, "the leaves are off");
    const r = await p.evaluate(async (sel) => {
      const e = document.querySelector(sel), b0 = T.rect(e).b;
      window.dispatchEvent(new Event("scroll"));
      await T.sleep(400);
      return { fixed: e.hasAttribute("data-sf-fixed"), op: +getComputedStyle(e).opacity, low: b0 > innerHeight * 0.7, there: e.isConnected };
    }, actor("raft"));
    assert.deepEqual(r, { fixed: true, op: 1, low: true, there: true });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dusk", band: "mild" }), timeout: 120000 });

  h.test("night: the lantern dance, a glow, at most one dousing a pass", async (p) => {
    await watchSplash(p);
    await onCard(p, ID);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-look="lamp"]') && !!document.querySelector("#skyfolk-show .glow")), true);
    await until(p, (sel) => !document.querySelector(sel), actor(ID), 60000);
    assert.ok((await splash(p)).shows <= 1);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night" }), timeout: 90000 });

  h.test("lead-up, morning: boz plants and empty buckets; the leaves are cut and a bucket filled", async (p) => {
    await until(p, () => T.decor("boz").length >= 1 && T.decor("buckets").length >= 1, null, 15000);
    assert.ok((await frames(p, "buckets")).includes(0));
    await onCard(p, ID);
    const t0 = Date.now();
    for (;;) {
      const [b, z] = [await frames(p, "buckets"), await frames(p, "boz")];
      if (b.includes(1) || z.includes(1)) break;
      assert.ok(Date.now() - t0 < 45000, `nothing cut or filled yet (buckets ${b}, boz ${z})`);
      await p.waitForTimeout(250);
    }
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", band: "mild" }), timeout: 90000 });

  h.test("afterglow: the buckets upside down, old leaves on the cards, the child and a friend", async (p) => {
    await until(p, () => T.decor("buckets").length >= 1 && T.decor("leaves").length >= 1, null, 15000);
    assert.ok((await frames(p, "buckets")).every((f) => f === 3));
    await onCard(p, ID);
    assert.deepEqual((await part(p))[0], "after");
  }, { mode: "window", cfg: cfg(`${ID}:after`, { condition: "sunny", phase: "morning", band: "mild" }), timeout: 60000 });

  h.test("without cards: the group strolls along the bottom edge and the friend's pail still splashes the dancer", async (p) => {
    await watchSplash(p);
    await until(p, (sel) => { const e = document.querySelector(sel); return e && Math.abs(T.rect(e).b - innerHeight) <= 2; }, actor(ID), 20000);
    await until(p, () => __sp.shows >= 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", band: "mild" }), query: { tiles: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-05-19", "lead"], ["2027-05-20", "day"], ["2027-05-21", "after"]]) {
    h.test(`on its real date ${date} (this show alone): the ${want}`, async (p) => {
      await until(p, () => T.stage(), null, 10000);
      assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, want]);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 40000 });
  }
});

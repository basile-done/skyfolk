// Paparuda on the mock dashboard: the day (the leaf-clad dancer and the
// clapping friends, villagers with buckets on the cards, the splash; rain,
// a storm, exceptional weather, snow, frost, cold, heat, fog, dawn, dusk and
// night), the lead-up (boz plants cut and buckets filled) and the afterglow
// (buckets upside down, old leaves), the fallback without cards and the real
// dates. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "paparuda-ro";
const DANCER = "paparuda"; // the leaf-clad dancer's actor name (data-sf-actor)
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
// shown (opacity > 0.5) and standing on a card top
const onCard = (p, name, timeout = 25000, n = 1) => until(p, ({ sel, n }) => [...document.querySelectorAll(sel)].filter((a) => {
  if (+getComputedStyle(a).opacity <= 0.5) return false;
  const r = T.rect(a);
  return T.cards().some((c) => r.b >= c.t - 4 && r.b <= c.t + 6 && r.x >= c.l && r.x <= c.r);
}).length >= n, { sel: actor(name), n }, timeout);
// Before the card starts: the villagers of a day pass (the show's test
// switch, internals.FORCE), so a test does not wait on chance.
const FORCE_HOUSES = (n) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("paparuda-ro");
    if (s && s.internals) { s.internals.FORCE.houses = n; clearInterval(t); }
  }, 5);
};
// the frame each spot of a decoration shows (its picture, whatever else the box holds)
const frames = (p, id) => p.evaluate((id) => T.decor(id).map((b) => {
  const box = b.querySelector(":scope > [data-spot]"), img = box && box.querySelector("img");
  const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform || "");
  return m ? Math.round(-parseFloat(m[1]) / parseFloat(box.style.width)) : 0;
}), id);
const look = (p, name, kind) => p.evaluate(({ sel, kind }) => { const i = document.querySelector(`${sel} [data-look="${kind}"]`); return i ? +getComputedStyle(i).opacity : null; }, { sel: actor(name), kind });
// Records, every frame (in the page): the splash's highest opacity and how
// many times it showed, every frame the villagers' pictures showed (vf) and
// every frame of the dancer's body (df), all read from the DOM.
const watchSplash = (p) => p.evaluate(() => {
  window.__sp = { max: 0, shows: 0, on: false, vf: new Set(), df: new Set() };
  const fr = (img, w) => { const m = /translateX\((-?[\d.]+)px\)/.exec(img ? img.style.transform : ""); return m ? Math.round(-parseFloat(m[1]) / w) + 0 : 0; };
  const tick = () => {
    const e = document.querySelector('#skyfolk-show [data-sf-actor="splash"]'), o = e ? +getComputedStyle(e).opacity : 0;
    __sp.max = Math.max(__sp.max, o);
    if (o > 0.3 && !__sp.on) __sp.shows++;
    __sp.on = o > 0.3;
    for (const b of T.decor("houses")) { const box = b.querySelector(":scope > [data-spot]"); if (box) __sp.vf.add(fr(box.querySelector("img"), parseFloat(box.style.width))); }
    const d = document.querySelector('#skyfolk-show [data-sf-actor="paparuda"]');
    if (d) __sp.df.add(fr(d.querySelector("img.st"), parseFloat(d.style.width)));
    requestAnimationFrame(tick);
  };
  tick();
});
const splash = (p) => p.evaluate(() => ({ max: __sp.max, shows: __sp.shows, vf: [...__sp.vf].sort(), df: [...__sp.df].sort() }));
// one whole pass: the dancer comes onto a card, then leaves the screen
const onePass = async (p, timeout = 60000) => { await onCard(p, DANCER); await until(p, (sel) => !document.querySelector(sel), actor(DANCER), timeout); };
const part = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.phase]; });

describe("Paparuda", () => {
  h.test("the day, sunny afternoon: the dancer and friends on the card tops, villagers with buckets, a splash in the first pass (never above 0.9)", async (p) => {
    await watchSplash(p);
    await until(p, () => T.decor("houses").length >= 1 && T.decor("buckets").length >= 1, null, 15000);
    await onCard(p, DANCER);
    await onCard(p, "friend", 20000, 2);
    assert.deepEqual(await part(p), ["day", "afternoon"]);
    assert.equal(await look(p, DANCER, "smock"), 1, "in leaves");
    await until(p, (sel) => !document.querySelector(sel), actor(DANCER), 60000); // the first pass meets its houses
    const s = await splash(p);
    assert.ok(s.shows >= 1, "doused in the first pass");
    assert.ok(s.vf.includes(1) && s.vf.includes(2), `the villagers swing and throw (${s.vf})`);
    assert.ok(s.max <= 0.9 + 1e-6, `splash opacity at most 0.9 (${s.max})`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", band: "mild" }), timeout: 90000 });

  h.test("the day, morning: the dancer starts dry and drips after the first dousing", async (p) => {
    await watchSplash(p);
    await onCard(p, DANCER);
    assert.equal(await look(p, DANCER, "drips"), 0);
    await until(p, () => __sp.shows >= 1, null, 25000);
    await until(p, (sel) => { const i = document.querySelector(`${sel} [data-look="drips"]`); return i && +getComputedStyle(i).opacity > 0.9; }, actor(DANCER), 5000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", band: "mild" }), timeout: 90000 });

  h.test("rain: nothing is thrown, the villagers keep their buckets on as hats (gifts too), the dancer alone has no umbrella", async (p) => {
    await watchSplash(p);
    await onCard(p, DANCER);
    await until(p, () => T.decor("houses").length >= 1, null, 10000);
    const r = await p.evaluate(({ d, f }) => ({ dancer: !!document.querySelector(`${d} [data-look="umbrella"]`), friend: !!document.querySelector(`${f} [data-look="umbrella"]`) }), { d: actor(DANCER), f: actor("friend") });
    assert.deepEqual(r, { dancer: false, friend: true });
    await until(p, (sel) => !document.querySelector(sel), actor(DANCER), 60000); // a whole pass
    const s = await splash(p);
    assert.equal(s.shows, 0);
    assert.deepEqual(s.vf, [4, 7], "the rain hat, then the gift held out under it (never the bucket at the feet)");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("the eve in rain: the child holds an umbrella like the friend", async (p) => {
    await onCard(p, DANCER);
    await onCard(p, "friend");
    const r = await p.evaluate(({ d, f }) => ({ child: !!document.querySelector(`${d} [data-look="umbrella"]`), friend: !!document.querySelector(`${f} [data-look="umbrella"]`) }), { d: actor(DANCER), f: actor("friend") });
    assert.deepEqual(r, { child: true, friend: true });
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "rainy", phase: "morning" }), timeout: 60000 });

  h.test("a storm: no villagers, no water, the friends under umbrellas", async (p) => {
    await watchSplash(p);
    await onCard(p, DANCER);
    assert.equal(await p.evaluate(() => T.decor("houses").length), 0);
    assert.ok((await p.evaluate(() => T.decor("buckets").length)) >= 1, "the buckets stand out in the rain");
    assert.equal(await p.evaluate((sel) => !!document.querySelector(`${sel} [data-look="umbrella"]`), actor("friend")), true);
    await until(p, (sel) => !document.querySelector(sel), actor(DANCER), 60000);
    assert.equal((await splash(p)).shows, 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("exceptional weather: the group passes the houses without stopping for water; nobody laughs", async (p) => {
    await watchSplash(p);
    await onePass(p);
    const s = await splash(p);
    assert.equal(s.shows, 0);
    assert.ok(s.vf.length >= 1 && !s.vf.includes(3), `no laugh (${s.vf})`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "exceptional", phase: "afternoon" }), timeout: 90000 });

  h.test("heat (one house forced): the villager throws a second bucket", async (p) => {
    await watchSplash(p);
    await onePass(p);
    assert.equal((await splash(p)).shows, 2);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", band: "hot" }), init: FORCE_HOUSES, initArg: 1, timeout: 90000 });

  h.test("cold (one house forced): a sprinkle, and the dancer shivers", async (p) => {
    await watchSplash(p);
    await onePass(p);
    const s = await splash(p);
    assert.equal(s.shows, 1);
    assert.ok(s.df.includes(9), `the shiver frame (${s.df})`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", band: "cold" }), init: FORCE_HOUSES, initArg: 1, timeout: 90000 });

  h.test("fog: lamps and their glow at the villagers' feet, and the villagers still swing, throw and laugh", async (p) => {
    await watchSplash(p);
    await until(p, () => T.decor("houses").length >= 1, null, 15000);
    assert.equal(await p.evaluate(() => T.decor("houses").every((b) => b.querySelector(".glow") && b.querySelectorAll("img").length >= 2)), true);
    await onePass(p);
    const s = await splash(p);
    assert.ok(s.shows >= 1, "doused");
    assert.ok([1, 2, 3].every((f) => s.vf.includes(f)), `swing, throw, laugh (${s.vf})`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "morning", band: "mild" }), timeout: 90000 });

  h.test("snow: snow in the buckets and on the dancer, caps on the cards, no water thrown", async (p) => {
    await watchSplash(p);
    await onCard(p, DANCER);
    assert.deepEqual([await look(p, DANCER, "snow"), await look(p, DANCER, "smock-snow")], [1, 1], "on the hair and on the leaves over it");
    assert.ok((await p.evaluate(() => T.caps().length)) > 0);
    assert.ok((await frames(p, "buckets")).every((f) => f === 4));
    await until(p, (sel) => !document.querySelector(sel), actor(DANCER), 60000);
    assert.equal((await splash(p)).shows, 0);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "snowy", phase: "afternoon" }), timeout: 90000 });

  h.test("freezing and sunny: the bucket holds a block of ice, which slides out onto the card", async (p) => {
    await until(p, (sel) => [...document.querySelectorAll(sel)].some((e) => {
      const r = T.rect(e);
      return +getComputedStyle(e).opacity > 0.5 && T.cards().some((c) => Math.abs(r.b - c.t) <= 6 && r.x >= c.l && r.x <= c.r);
    }), actor("ice"), 45000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", band: "freezing" }), timeout: 90000 });

  h.test("dawn: the dancer comes in a white shirt and is dressed in leaves", async (p) => {
    await onCard(p, DANCER);
    assert.ok((await look(p, DANCER, "smock")) < 0.1, "no leaves yet");
    await until(p, (sel) => { const i = document.querySelector(`${sel} [data-look="smock"]`); return i && +getComputedStyle(i).opacity > 0.9; }, actor(DANCER), 25000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", band: "mild" }), timeout: 90000 });

  h.test("dusk: the leaves come off and float away along the bottom of the screen, fixed to it", async (p) => {
    await onCard(p, DANCER);
    assert.equal(await look(p, DANCER, "smock"), 1);
    await until(p, (sel) => document.querySelector(sel), actor("raft"), 60000);
    assert.ok((await look(p, DANCER, "smock")) === null || (await look(p, DANCER, "smock")) < 0.1, "the leaves are off");
    const r = await p.evaluate(async (sel) => {
      const e = document.querySelector(sel), b0 = T.rect(e).b;
      window.dispatchEvent(new Event("scroll"));
      await T.sleep(400);
      return { fixed: e.hasAttribute("data-sf-fixed"), op: +getComputedStyle(e).opacity, low: b0 > innerHeight * 0.7, there: e.isConnected };
    }, actor("raft"));
    assert.deepEqual(r, { fixed: true, op: 1, low: true, there: true });
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dusk", band: "mild" }), timeout: 120000 });

  h.test("night (two houses forced): the lantern dance, a glow, exactly one dousing a pass, the villager swings and throws", async (p) => {
    await watchSplash(p);
    await onCard(p, DANCER);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-look="lamp"]') && !!document.querySelector("#skyfolk-show .glow")), true);
    assert.equal(await p.evaluate(() => T.decor("houses").length), 2);
    await until(p, (sel) => !document.querySelector(sel), actor(DANCER), 60000);
    const s = await splash(p);
    assert.equal(s.shows, 1, "one dousing, the other house waves");
    assert.ok(s.vf.includes(1) && s.vf.includes(2), `the villager's frame changes: swing and throw (${s.vf})`);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", band: "mild" }), init: FORCE_HOUSES, initArg: 2, timeout: 90000 });

  h.test("lead-up, morning: boz plants and empty buckets; the leaves are cut and a bucket filled", async (p) => {
    await until(p, () => T.decor("boz").length >= 1 && T.decor("buckets").length >= 1, null, 15000);
    assert.ok((await frames(p, "buckets")).includes(0));
    assert.ok((await frames(p, "boz")).includes(0));
    await onCard(p, DANCER);
    const t0 = Date.now();
    let cut = false, filled = false;
    while (!(cut && filled)) {
      const [b, z] = [await frames(p, "buckets"), await frames(p, "boz")];
      cut = cut || z.includes(1);
      filled = filled || b.includes(1);
      assert.ok(Date.now() - t0 < 50000, `cut ${cut}, filled ${filled} (buckets ${b}, boz ${z})`);
      await p.waitForTimeout(250);
    }
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "morning", band: "mild" }), timeout: 90000 });

  h.test("afterglow: the buckets upside down, old leaves on the cards, the child and a friend", async (p) => {
    await until(p, () => T.decor("buckets").length >= 1 && T.decor("leaves").length >= 1, null, 15000);
    assert.ok((await frames(p, "buckets")).every((f) => f === 3));
    await onCard(p, DANCER);
    assert.deepEqual((await part(p))[0], "after");
  }, { mode: "window", cfg: cfg(`${ID}:after`, { condition: "sunny", phase: "morning", band: "mild" }), timeout: 60000 });

  h.test("without cards at dawn: the dancer is dressed in leaves on the bottom edge too", async (p) => {
    await until(p, (sel) => { const e = document.querySelector(sel); return e && Math.abs(T.rect(e).b - innerHeight) <= 2 && +getComputedStyle(e).opacity > 0.5; }, actor(DANCER), 20000);
    await until(p, (sel) => { const i = document.querySelector(`${sel} [data-look="smock"]`); return i && +getComputedStyle(i).opacity > 0.9; }, actor(DANCER), 25000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "dawn", band: "mild" }), query: { tiles: "0" }, timeout: 60000 });

  h.test("without cards: the group strolls along the bottom edge and the friend's pail still splashes the dancer", async (p) => {
    await watchSplash(p);
    await until(p, (sel) => { const e = document.querySelector(sel); return e && Math.abs(T.rect(e).b - innerHeight) <= 2; }, actor(DANCER), 20000);
    await until(p, () => __sp.shows >= 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning", band: "mild" }), query: { tiles: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-05-19", "lead"], ["2027-05-20", "day"], ["2027-05-21", "after"]]) {
    h.test(`on its real date ${date} (this show alone): the ${want}`, async (p) => {
      await until(p, () => T.stage(), null, 10000);
      assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, want]);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 40000 });
  }
});

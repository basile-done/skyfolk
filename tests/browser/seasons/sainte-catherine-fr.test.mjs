// Sainte-Catherine on the mock dashboard: the hat set on her head once and
// kept on, her friends glad for her and always with her, the young tree planted once and staying in the ground, the
// tree left by the door in a freeze and in snow, rain and wind, the lamplit
// evening, the hat growing the day before, the cat in the small hours, the
// walk without cards, cards too narrow for the planting, what the scenery
// covers on the demo dashboards, and the real dates.
// Dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sainte-catherine-fr";
const WX = { date: "2026-12-01", temperature: 11 };
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { ...WX, ...wx } });
const install = (p) => p.evaluate((ID) => {
  const S = sfTest.season(ID).internals.sprites(), sheets = Object.fromEntries(Object.entries(S).map(([k, s]) => [s.url, k]));
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__seen = (name) => __all(name).filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the sheet and the frame an actor shows
  window.__sheet = (a) => sheets[a.querySelector("img.st").src];
  window.__frame = (a) => { const i = a.querySelector("img.st"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / parseFloat(a.style.width)); };
  window.__part = (id, k) => T.decor(`sainte-catherine-${id}`).map((b) => b.querySelector(`[data-k="${k}"]:not([data-gone])`)).find(Boolean) || null;
  window.__has = (id, k) => !!__part(id, k);
  window.__v = (id, k) => { const e = __part(id, k); return e ? +e.dataset.v : null; };
  // look(o) on every frame painted from now on; o keeps what it noted
  window.__watch = (o, look) => { const f = () => { look(o); if (!o.stop) requestAnimationFrame(f); }; f(); return o; };
  window.__restart = () => { sfTest.SHOW.stop(); sfTest.SHOW.play(); };
}, ID);
// a pass of the catherinette over: she was there and has gone
const came = (p, ms = 40000) => until(p, () => __seen("catherinette").length === 1, null, ms);
const gone = (p, ms = 60000) => until(p, () => __all("catherinette").length === 0, null, ms);
const wrapped = (p) => p.evaluate(() => __has("porch", "sapling"));
// Her friends while she is there: always one with her, no laugh, no empty
// hand held out.
const watchFriends = (p) => p.evaluate((ID) => {
  const { FR } = sfTest.season(ID).internals, HELD = '[data-look="bunch"]', two = ["friend", "gardener"];
  window.__f = __watch({ n: 0, bad: {} }, (o) => {
    if (!__seen("catherinette").length) return;
    if (!two.some((k) => __seen(k).length)) o.bad.alone = 1;
    for (const a of two.flatMap((k) => __seen(k))) {
      const f = __frame(a);
      o.n++;
      if (f === FR.laugh) o.bad.laugh = 1;
      if ([FR.give, FR.lift, 15, 16].includes(f) && !a.querySelector(HELD) && !__all("hat").length && !__all("young-tree").length) o.bad.hand = 1;
    }
  });
}, ID);
const friendsWell = async (p) => {
  const r = await p.evaluate(() => { __f.stop = true; return [__f.n > 30, __f.bad]; });
  assert.deepEqual(r, [true, {}]);
};

describe("Sainte-Catherine", () => {
  h.test("morning: the hat is set on her head and she wears it; her friends smile and clap, one brings flowers", async (p) => {
    await install(p);
    await watchFriends(p);
    await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "wearerBare"), null, 25000);
    await until(p, () => __seen("friend").length === 2, null, 20000);
    await until(p, () => __seen("hat").length === 1, null, 20000);
    await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "wearerHat") && !__all("hat").length, null, 20000);
    assert.equal(await wrapped(p), true, "the young tree waits by the door");
    await until(p, () => __seen("catherinette").some((a) => a.querySelector('[data-look="bunch"]')), null, 20000);
    await gone(p);
    await friendsWell(p);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("the hat is set down on her head once: it is not thrown, and she keeps it on in every later pass, through a scroll, a new window and the afternoon", async (p) => {
    await install(p);
    await watchFriends(p);
    await p.evaluate(() => {
      window.__t = __watch({ high: 0, loose: 0, bare: 0, back: 0 }, (o) => {
        for (const e of __seen("hat")) { o.loose++; o.high = Math.max(o.high, sfTest.DECOR.cards.reduce((m, c) => (c.el === o.card ? c.top : m), 0) - __rect(e).bottom); }
        if (__all("catherinette").some((a) => __sheet(a) === "wearerBare")) { o.bare++; if (o.worn) o.back++; }
        if (o.worn && __all("hat").some((e) => e.isConnected && e !== o.hat)) o.back++;
        o.card = T.decor("sainte-catherine-porch").length ? [...sfTest.DECOR.list.find((d) => d.id === "sainte-catherine-porch").boxes.keys()][0] : o.card;
      });
    });
    await until(p, () => __seen("hat").length === 1, null, 30000);
    await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "wearerHat") && !__all("hat").length, null, 20000);
    const r = await p.evaluate(() => { __t.worn = true; return [__t.loose > 10, __t.bare > 10, __t.high]; });
    assert.deepEqual(r.slice(0, 2), [true, true]);
    assert.ok(r[2] > 20 && r[2] <= 40, `lifted over her head, no higher: ${r[2]} px above the card`);
    // cut short by a scroll with the hat on: she comes back in it
    await p.evaluate(() => T.scrollBy(30));
    await gone(p);
    // her friends round her, then a walk by: two passes, each with the hat on
    for (let i = 0; i < 2; i++) {
      await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "wearerHat") && __seen("friend").length === 2, null, 40000);
      await gone(p);
    }
    await p.evaluate(() => __restart());
    await until(p, () => __seen("catherinette").length === 1, null, 40000);
    await gone(p);
    await p.evaluate((wx) => wb.setPreview(wx), { ...WX, condition: "cloudy", phase: "afternoon" });
    await until(p, () => __seen("gardener").length === 1 && __seen("catherinette").length === 1, null, 60000);
    await p.evaluate((wx) => wb.setPreview(wx), { ...WX, condition: "sunny", phase: "morning" });
    await gone(p);
    await until(p, () => __seen("catherinette").length === 1 && !__all("gardener").length, null, 60000);
    assert.equal(await p.evaluate(() => { __t.stop = true; return __t.back; }), 0, "never bareheaded again, the hat never set on again");
    await friendsWell(p);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 300000 });

  h.test("a scroll before the hat is on: it is set on her head in the next pass", async (p) => {
    await install(p);
    await until(p, () => __seen("hat").length === 1, null, 30000);
    await p.evaluate(() => T.scrollBy(30));
    await gone(p);
    await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "wearerBare"), null, 40000);
    await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "wearerHat"), null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 120000 });

  h.test("a grey afternoon: the tree goes in, she and a friend tread the earth with the tree in view between them", async (p) => {
    await install(p);
    await watchFriends(p);
    await until(p, () => __v("bed", "bed") === 0 && !__has("bed", "tree"), null, 15000);
    await until(p, () => __v("bed", "bed") === 2 && !__has("porch", "spade"), null, 30000);
    await until(p, () => __seen("young-tree").length === 1, null, 20000);
    assert.equal(await wrapped(p), false, "in her arms, not by the door");
    await until(p, () => __has("bed", "tree"), null, 30000);
    // she treads: 8 and 9 are her treading frames
    await until(p, () => __seen("catherinette").some((a) => [8, 9].includes(__frame(a))), null, 30000);
    const at = await p.evaluate(() => {
      const r = (e) => { const b = __rect(e); return { l: b.left, r: b.right, m: (b.left + b.right) / 2 }; };
      return { tree: r(__part("bed", "tree")), soil: r(__part("bed", "bed")), her: r(__seen("catherinette")[0]), mate: r(__seen("friend")[0]) };
    });
    for (const k of ["her", "mate"]) {
      assert.ok(Math.min(at.tree.r, at[k].r) - Math.max(at.tree.l, at[k].l) <= 2, `${k} covers the tree: ${JSON.stringify(at)}`);
      assert.ok(at[k].m - 12 >= at.soil.l && at[k].m + 12 <= at.soil.r, `${k} not on the soil: ${JSON.stringify(at)}`);
    }
    await until(p, () => __v("bed", "bed") === 4, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__has("porch", "sapling"), __has("porch", "spade")]), [false, true]);
    await gone(p);
    await friendsWell(p);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "afternoon" }), timeout: 150000 });

  h.test("once in the ground the tree stays: through a scroll, a new window, snow and the evening", async (p) => {
    await install(p);
    await until(p, () => __has("bed", "tree"), null, 60000);
    await p.evaluate(() => {
      window.__t = __watch({ carried: 0, back: 0, out: 0, off: 0, seen: 0 }, (o) => {
        if (!T.decor("sainte-catherine-porch").length) return;
        if (__has("porch", "sapling")) o.back++;
        if (T.decor("sainte-catherine-bed").length) { o.seen++; if (!__has("bed", "tree")) o.out++; }
      });
      return T.scrollBy(30);
    });
    // the pass was cut short; the next one treads the earth down
    await until(p, () => __v("bed", "bed") === 4, null, 60000);
    await p.evaluate(() => __restart());
    await until(p, () => __seen("catherinette").length === 1 && __has("bed", "tree"), null, 40000);
    await p.evaluate((wx) => wb.setPreview(wx), { ...WX, condition: "snowy", phase: "afternoon", temperature: -2 });
    await until(p, () => __has("bed", "treesnow"), null, 60000);
    await came(p);
    await p.evaluate((wx) => wb.setPreview(wx), { ...WX, condition: "clear-night", phase: "dusk", temperature: -3 });
    await until(p, () => __has("bed", "tree") && __has("bed", "lantern"), null, 60000);
    const r = await p.evaluate(() => { __t.stop = true; return [__t.seen > 100, __t.back, __t.out]; });
    assert.deepEqual(r, [true, 0, 0], "never by the door again, never out of the ground");
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "afternoon" }), timeout: 240000 });

  h.test("a scroll before the tree is in: it is by the door again, and planted on a later pass", async (p) => {
    await install(p);
    await until(p, () => __seen("young-tree").length === 1, null, 60000);
    await p.evaluate(() => T.scrollBy(30));
    await until(p, () => __has("porch", "sapling") && __has("porch", "spade") && __v("bed", "bed") === 0 && !__all("young-tree").length, null, 15000);
    await until(p, () => __has("bed", "tree"), null, 60000);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "afternoon" }), timeout: 150000 });

  h.test("snow comes while the tree is on its way: it is carried back to the door, not planted", async (p) => {
    await install(p);
    await until(p, () => __seen("young-tree").length === 1, null, 60000);
    await p.evaluate((wx) => {
      window.__t = __watch({ in: 0 }, (o) => { if (__has("bed", "tree")) o.in++; });
      wb.setPreview(wx);
    }, { ...WX, condition: "snowy", phase: "afternoon", temperature: -1 });
    await until(p, () => __has("porch", "sapling") && __has("porch", "spade") && !__all("young-tree").length, null, 30000);
    await until(p, () => __has("porch", "sapsnow") && !T.decor("sainte-catherine-bed").length, null, 60000);
    await came(p);
    assert.equal(await p.evaluate(() => __t.in), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "afternoon" }), timeout: 180000 });

  for (const [name, wx] of [["a freeze without snow", { condition: "sunny", temperature: -4 }], ["snow", { condition: "snowy", temperature: -2 }]]) {
    h.test(`${name}: a whole pass with nothing planted, the tree by the door, the spade against the wall`, async (p) => {
      await install(p);
      await watchFriends(p);
      await until(p, () => __has("porch", "sapling"), null, 15000);
      await p.evaluate(() => { window.__t = __watch({ n: 0, bad: 0 }, (o) => { o.n++; if (!__has("porch", "sapling") || !__has("porch", "spade") || T.decor("sainte-catherine-bed").length || __all("young-tree").length || document.querySelector('#skyfolk-show [data-look="spade"]')) o.bad++; }); });
      await came(p);
      await gone(p);
      assert.deepEqual(await p.evaluate(() => [__t.n > 100, __t.bad]), [true, 0]);
      await friendsWell(p);
    }, { mode: "window", cfg: cfg("day", { ...wx, phase: "afternoon" }), timeout: 120000 });
  }

  h.test("a frost at dusk after a day by the door: the tree is still there, and stays there when it turns mild", async (p) => {
    await install(p);
    await until(p, () => __has("porch", "sapling") && __has("porch", "lantern") && __has("stand", "stand"), null, 15000);
    await came(p);
    await p.evaluate((wx) => wb.setPreview(wx), { ...WX, condition: "rainy", phase: "dusk", temperature: 6 });
    // the next pass, in the rain: she has an umbrella
    await until(p, () => __seen("catherinette").some((a) => a.querySelector('[data-look="umbrella"]')), null, 60000);
    assert.deepEqual(await p.evaluate(() => [__has("porch", "sapling"), T.decor("sainte-catherine-bed").length]), [true, 0]);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "dusk", temperature: -3 }), timeout: 120000 });

  h.test("snow in the morning: no flowers", async (p) => {
    await install(p);
    await p.evaluate(() => { window.__t = __watch({ bunch: 0 }, (o) => { if (document.querySelector('#skyfolk-show [data-look="bunch"]')) o.bunch++; }); });
    await came(p);
    await gone(p);
    assert.equal(await p.evaluate(() => __t.bunch), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "morning", temperature: -1 }), timeout: 90000 });

  h.test("rain: the tree goes in, the hat has its umbrella", async (p) => {
    await install(p);
    await until(p, () => __has("bed", "tree"), null, 60000);
    await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "rainHat"), null, 30000);
    await until(p, () => __v("bed", "bed") === 4, null, 30000);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "afternoon" }), timeout: 150000 });

  h.test("rain in the morning: under an umbrella before the hat, under the hat's own after; no flowers offered", async (p) => {
    await install(p);
    await watchFriends(p);
    await p.evaluate(() => { window.__t = __watch({ bunch: 0 }, (o) => { if (document.querySelector('#skyfolk-show [data-look="bunch"]')) o.bunch++; }); });
    await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "rainBare" && a.querySelector('[data-look="umbrella"]')), null, 25000);
    await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "rainHat" && !a.querySelector('[data-look="umbrella"]')), null, 30000);
    await gone(p);
    assert.equal(await p.evaluate(() => __t.bunch), 0);
    await friendsWell(p);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "morning" }), timeout: 120000 });

  for (const condition of ["windy", "lightning-rainy"]) {
    h.test(`${condition}: she holds the hat with both hands from the moment it is on`, async (p) => {
      await install(p);
      await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "wearerWind"), null, 40000);
      await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "wearerWind" && __frame(a) === 7), null, 20000);
      assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="bunch"]').length), 0);
    }, { mode: "window", cfg: cfg("day", { condition, phase: "morning" }), timeout: 90000 });
  }

  h.test("dusk: the hat on its stand by the window, she and a friend by the new tree and its lantern", async (p) => {
    await install(p);
    await watchFriends(p);
    await until(p, () => __has("stand", "stand") && __has("bed", "tree") && __has("bed", "lamp"), null, 15000);
    assert.equal(await wrapped(p), false);
    await until(p, () => __seen("catherinette").length === 1 && __seen("friend").length === 1, null, 25000);
    await gone(p);
    await friendsWell(p);
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "dusk" }), timeout: 90000 });

  h.test("a change of weather and light: nothing on the cards comes or goes in one frame", async (p) => {
    await install(p);
    await until(p, () => __has("porch", "sapling") && __has("stand", "window"), null, 15000);
    await until(p, () => ["porch", "stand"].every((k) => T.decor(`sainte-catherine-${k}`).every((b) => !b.getAnimations().length)), null, 15000); // their entrance over
    await p.evaluate(() => {
      const op = (e, top) => { let o = 1; for (; e && e !== top.parentNode; e = e.parentNode) o *= +getComputedStyle(e).opacity; return o; };
      let was = null, t = performance.now();
      window.__t = __watch({ jumps: [], n: 0 }, (o) => {
        const now = {}, dt = performance.now() - t;
        t += dt;
        for (const g of document.querySelectorAll('[data-sf-decor^="sainte-catherine"]')) for (const e of g.querySelectorAll("[data-k]")) {
          const k = `${g.dataset.sfDecor} ${e.dataset.k} ${e.dataset.v || ""}`;
          now[k] = Math.max(now[k] || 0, op(e, g));
        }
        // a fade of 320 ms moves about dt / 320, twice that at its steepest
        if (was) for (const k of new Set([...Object.keys(was), ...Object.keys(now)])) if (Math.abs((now[k] || 0) - (was[k] || 0)) > 0.3 + dt / 130) o.jumps.push(`${k}: ${was[k] || 0} to ${now[k] || 0} in ${Math.round(dt)} ms`);
        was = now;
        o.n++;
      });
    });
    await came(p);
    for (const [wx, want] of [
      [{ condition: "snowy", phase: "dusk", temperature: -3 }, ["porch", "sapsnow"]],
      [{ condition: "partlycloudy", phase: "morning", temperature: 9 }, ["porch", "door"]],
      [{ condition: "cloudy", phase: "afternoon", temperature: 9 }, ["bed", "bed"]],
      [{ condition: "snowy", phase: "afternoon", temperature: -1 }, ["porch", "sapsnow"]],
    ]) {
      await p.evaluate((wx) => { window.__was = __all("catherinette")[0] || null; wb.setPreview(wx); }, { ...WX, ...wx });
      await until(p, () => !__was || !__was.isConnected, null, 60000);
      await until(p, ([id, k]) => __has(id, k), want, 60000);
      await until(p, () => __seen("catherinette").length || __seen("gardener").length, null, 60000);
    }
    const r = await p.evaluate(() => { __t.stop = true; return [__t.n > 200, __t.jumps]; });
    assert.deepEqual(r, [true, []]);
  }, { mode: "window", cfg: { ...cfg("day", { condition: "clear-night", phase: "dusk", temperature: -3 }), breaks: true, play_minutes: 9 }, timeout: 300000 });

  h.test("small hours: the cat by the hat stand, the tree wrapped by the door", async (p) => {
    await install(p);
    await until(p, () => __has("stand", "cat") && __has("porch", "sapling"), null, 15000);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("dawn: a friend looks in on the young tree", async (p) => {
    await install(p);
    await until(p, () => __seen("gardener").length === 1 && __has("porch", "sapling"), null, 25000);
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn" }), timeout: 60000 });

  h.test("the day before: the hat only grows, from a cone to the bird on top, over passes, hours and windows; no friend twice", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__t = __watch({ stages: [], twice: 0, piles: [] }, (o) => {
        const v = __v("table", "hat"), n = __v("table", "basket");
        if (n != null && o.piles[o.piles.length - 1] !== n) o.piles.push(n);
        if (v != null && o.stages[o.stages.length - 1] !== v) o.stages.push(v);
        if (__has("table", "a") && __all("friend").some((a) => ["friendA", "friendC"].includes(__sheet(a)))) o.twice++;
      });
    });
    await until(p, () => __has("table", "a") && __has("table", "c") && __has("table", "hat"), null, 15000);
    await until(p, () => __seen("gardener").length === 1 && __v("table", "hat") === 1, null, 40000);
    // the next pass has something to show for itself too
    await until(p, () => __v("table", "basket") === 1, null, 40000);
    await p.evaluate(() => __restart());
    await p.evaluate((wx) => wb.setPreview(wx), { ...WX, condition: "cloudy", phase: "afternoon" });
    await until(p, () => __v("table", "hat") === 2, null, 60000);
    await p.evaluate((wx) => wb.setPreview(wx), { ...WX, condition: "cloudy", phase: "dusk" });
    await until(p, () => __v("table", "hat") === 4, null, 60000);
    await p.evaluate(() => __restart());
    await until(p, () => __seen("gardener").length === 1 && __has("table", "hat"), null, 40000);
    const r = await p.evaluate(() => { __t.stop = true; return [__t.stages, __t.twice, __t.piles]; });
    assert.deepEqual(r.slice(0, 2), [[0, 1, 2, 3, 4], 0]);
    assert.deepEqual(r[2], [0, 1, 2, 3].slice(0, r[2].length), "the basket only fills");
  }, { mode: "window", cfg: cfg("lead", { condition: "cloudy", phase: "morning" }), timeout: 240000 });

  h.test("390 px: the hat set on her head, inside the screen", async (p) => {
    await install(p);
    await until(p, () => __seen("hat").length === 1, null, 30000);
    await until(p, () => __seen("catherinette").some((a) => __sheet(a) === "wearerHat"), null, 20000);
    const r = await p.evaluate(() => { const b = __rect(__seen("catherinette")[0]); return [b.left, b.right, innerWidth]; });
    assert.ok(r[0] >= -1 && r[1] <= r[2] + 1, r.join(" "));
  }, { mode: "window", viewport: PHONE, cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 90000 });

  // Without cards, a whole walk: who came, what they carried, and how often
  // a figure (with what it carries) lay over another, or she was alone or
  // without her hat.
  const NONE = { tiles: "0", stack: "0" };
  const walk = async (p, first) => {
    await install(p);
    await p.evaluate(() => {
      window.__t = __watch({ who: {}, carried: {}, over: 0, alone: 0, bare: 0 }, (o) => {
        if (__seen("catherinette").length) { if (!__seen("friend").length && !__seen("gardener").length) o.alone++; if (/Bare/.test(__sheet(__seen("catherinette")[0]))) o.bare++; }
        const as = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
        const rs = as.map((a) => {
          o.who[a.dataset.sfActor] = 1;
          const all = [a, ...a.querySelectorAll('[data-look="spade"],[data-look="sapling"],[data-look="umbrella"],[data-look="bunch"],[data-look="lantern"]')];
          for (const e of all.slice(1)) o.carried[e.dataset.look] = 1;
          const b = all.map((e) => __rect(e));
          return [Math.min(...b.map((r) => r.left)), Math.max(...b.map((r) => r.right))];
        }).filter(([l, r]) => r > 0 && l < innerWidth).sort((a, b) => a[0] - b[0]);
        for (let i = 1; i < rs.length; i++) if (rs[i][0] < rs[i - 1][1] - 1) o.over++;
      });
    });
    await until(p, (n) => __seen(n).length === 1, first, 30000);
    await until(p, (n) => __all(n).length === 0, first, 60000);
    return p.evaluate(() => { __t.stop = true; return [Object.keys(__t.who).sort(), Object.keys(__t.carried).sort(), __t.over + __t.alone + __t.bare]; });
  };
  for (const [name, wx, want] of [
    ["snow", { condition: "snowy", phase: "afternoon", temperature: -2 }, []],
    ["a freeze", { condition: "sunny", phase: "afternoon", temperature: -4 }, []],
    ["mild", { condition: "cloudy", phase: "afternoon" }, ["sapling", "spade"]],
  ]) h.test(`no cards, ${name}: they walk one behind the other, ${want.length ? "the tree and the spade with them" : "no tree and no spade out of doors"}`, async (p) => {
    assert.deepEqual(await walk(p, "catherinette"), [["catherinette", "friend", "gardener"], want, 0]);
  }, { mode: "window", cfg: cfg("day", wx), query: NONE, timeout: 120000 });

  h.test("no cards, evening: she walks home in her hat between two friends, a lantern ahead; umbrellas in rain", async (p) => {
    assert.deepEqual(await walk(p, "catherinette"), [["catherinette", "friend"], ["lantern", "umbrella"], 0]);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dusk" }), query: NONE, timeout: 120000 });

  h.test("no cards, small hours: only the cat goes by", async (p) => {
    assert.deepEqual(await walk(p, "cat"), [["cat"], [], 0]);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), query: NONE, timeout: 120000 });

  h.test("cards too narrow for the planting, a mild afternoon: they look after the tree by the door, all day long", async (p) => {
    await install(p);
    await until(p, () => __has("porch", "sapling"), null, 15000);
    const w = await p.evaluate(() => Math.max(...sfTest.DECOR.cards.map((c) => c.width)));
    assert.ok(w < 170, `cards ${w} px wide`);
    for (let i = 0; i < 2; i++) {
      await came(p);
      assert.deepEqual(await p.evaluate(() => [__has("porch", "sapling"), __has("porch", "spade"), T.decor("sainte-catherine-bed").length, __all("young-tree").length]), [true, true, 0, 0]);
      await gone(p);
    }
  }, { mode: "window", cfg: cfg("day", { condition: "cloudy", phase: "afternoon" }), query: { cols: "3", stack: "0" }, timeout: 120000 });

  // What the scenery covers of the page: words, icons and the painted parts
  // of controls, in the show's own light on the demo dashboards, found here
  // on its own (not by the core's measure). → [what, share covered %]
  const covered = (p) => p.evaluate(() => {
    const ids = sfTest.ids, ours = (n) => n.closest && n.closest(`#${ids.SHOW_ID}, #${ids.DECOR_ID}, #${ids.LAYER_ID}`), range = document.createRange(), page = [], out = [];
    const under = __rect(wb.shadowRoot.querySelector("ha-card")).bottom;
    for (const e of T.deepAll((n) => !ours(n))) {
      for (const t of e.childNodes) if (t.nodeType === 3 && /\S/.test(t.data) && !/^(style|script)$/.test(e.localName)) { range.selectNodeContents(t); page.push([t.data.trim(), range.getBoundingClientRect()]); }
      const q = __rect(e), cs = getComputedStyle(e);
      if (e.localName === "svg") { if (q.width <= 48) page.push(["icon", q]); } else if (e.localName !== "ha-card" && e.closest("ha-card") && q.height > 2 && q.height <= 48 && q.width <= 160 && !/^(transparent|rgba\(.*,\s*0\))$/.test(cs.backgroundColor)) page.push([`.${e.className}`, q]);
    }
    for (const d of T.deepAll((n) => n.dataset && /^sainte-catherine/.test(n.dataset.sfDecor || ""))) for (const i of d.querySelectorAll("[data-k]:not([data-k=lamp])")) {
      const a = __rect(i);
      for (const [what, q] of page) {
        const w = Math.min(a.right, q.right) - Math.max(a.left, q.left), h = Math.min(a.bottom, q.bottom) - Math.max(a.top, q.top);
        if (q.top > under && w > 1 && h > 1) out.push([what, Math.round((100 * w * h) / (q.width * q.height))]);
      }
    }
    return out;
  });
  const SIZES = [[1280, { width: 1280, height: 800 }], [390, PHONE]], SETS = [
    ["day", { condition: "partlycloudy", phase: "dusk" }, ["porch", "bed", "stand"]],
    ["lead", { condition: "cloudy", phase: "morning" }, ["porch", "table"]],
  ];
  for (const demo of ["home", "outside", "gallery"]) for (const [width, viewport] of SIZES) for (const [part, wx, wants] of SETS) h.test(`demo ${demo}, ${width} px, the ${part}: what stands on the cards keeps off words, icons and buttons`, async (p) => {
    await install(p);
    // standing, their entrance over
    await until(p, (wants) => wants.every((k) => { const b = T.decor(`sainte-catherine-${k}`); return b.length === 1 && !b[0].getAnimations().length; }), wants, 30000);
    // no spot is free there for the tree: it may touch one tile's name
    const most = demo === "outside" ? 20 : 8;
    assert.deepEqual((await covered(p)).filter(([, share]) => share > most), [], "covered, in %");
  }, { mode: "window", viewport, query: { demo }, cfg: cfg(part, wx), timeout: 60000 });

  for (const [date, part] of [["2027-11-24", "lead"], ["2027-11-25", "day"]]) {
    h.test(`on its real date ${date} (this show alone): the ${part} plays`, async (p) => {
      await until(p, () => T.stage(), null, 10000);
      assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, part]);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 60000 });
  }

  for (const date of ["2027-11-23", "2027-11-26"]) {
    h.test(`not on ${date}`, async (p) => {
      // the schedule has looked at the date and found nothing due
      await until(p, () => sfTest.SHOW.seen != null, null, 15000);
      assert.deepEqual(await p.evaluate(() => [sfTest.SHOW.seen, sfTest.SHOW.run]), ["", null]);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 30000 });
  }
});

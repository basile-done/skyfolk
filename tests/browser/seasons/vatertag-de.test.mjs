// Vatertag on the mock dashboard: the cart and its puller walking the
// cards in the morning with the drawbar between them, the afternoon
// picnic on its cloth with the cart halted beside and bread handed
// round, the carriage as its own sequence, the dawn loading and the
// evening unload with the boots set out, the small-hours check with
// its lantern, rain, snow, a storm with nobody riding, a phone and no
// cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vatertag-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 12, ...wx } });
const SUN = { condition: "sunny", phase: "morning" };
const FORCE = (f) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("vatertag-de");
    if (s && s.internals) { Object.assign(s.internals.FORCE, f); clearInterval(t); }
  }, 5);
};
const forced = (f) => ({ init: FORCE, initArg: f });
// The evening push happens once, at the window's first sequence, so
// its watcher (and the forced step) are installed before the page's
// own scripts run: one self-contained init function.
const EVENINIT = (f) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("vatertag-de");
    if (s && s.internals) { Object.assign(s.internals.FORCE, f); clearInterval(t); }
  }, 5);
  window.__doorMin = 1e9;
  window.__pushSeen = false;
  setInterval(() => {
    try {
      const s = window.sfTest && sfTest.season && sfTest.season("vatertag-de");
      if (!s || !s.internals) return;
      const seen = (n) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${n}"]`)].filter((a) => +getComputedStyle(a).opacity > 0.5);
      const fr = (a) => { const img = a.querySelector("img.st"); const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1] / parseFloat(a.style.width)) : null; };
      const pl = seen("puller")[0], ca = seen("cart")[0];
      if (pl && ca && fr(pl) === 13 && ca.querySelector("img").src === s.internals.sprites().cartDown.url) window.__pushSeen = true;
      const h = document.querySelector('#skyfolk-decor [data-sf-decor="vt-house"] [data-spot]');
      if (h && pl) {
        const hr = h.getBoundingClientRect(), pr = pl.getBoundingClientRect();
        window.__doorMin = Math.min(window.__doorMin, Math.abs((pr.left + pr.width / 2) - (hr.left + hr.width / 2)));
      }
    } catch (e) { /* the stage is not up yet */ }
  }, 40);
};
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (a) => { const img = a.querySelector("img.st"), m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1] / parseFloat(a.style.width)) + 0 : null; };
  window.__cx = (a) => { const r = __rect(a); return (r.left + r.right) / 2; };
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 3 && r.bottom <= c.t + 4 && r.left + r.width / 2 >= c.l && r.left + r.width / 2 <= c.r); };
  window.__face = (a) => a && a.querySelector(".fl") && /scaleX\(-1\)/.test(a.querySelector(".fl").style.transform) ? -1 : 1;
  window.__src = (a) => { const img = a && a.querySelector("img"); return img ? img.src : ""; };
  window.__cartIs = (a, key) => { const s = window.sfTest && sfTest.season("vatertag-de"); return !!(s && s.internals && __src(a) === s.internals.sprites()[key].url); };
  window.__cframe = (a) => { const img = a && a.querySelector("img.st"); if (!img) return null; const tr = getComputedStyle(img).transform; if (!tr || tr === "none") return 0; const m = new DOMMatrixReadOnly(tr); return ((Math.round(-m.m41 / parseFloat(a.style.width)) % 4) + 4) % 4; };
});
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("Vatertag", () => {
  h.test("morning: the puller tows the loaded cart along the cards, the drawbar at his hands, the group behind the cart", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1 && __seen("puller").length === 1, null, 30000);
    const w = await p.evaluate(() => { const r = __rect(__seen("cart")[0]); return Math.round(r.right - r.left); });
    assert.ok(w >= 60, `the cart reads ${w}px wide`);
    // while both walk on a card, the drawbar's tip is at the puller's
    // back hands: centres 45 px apart (within 6 px) along his facing,
    // feet level — and the cart faces the same way as he does, both
    // ways along the route, so its drawbar points back to his hands
    await until(p, () => {
      const pl = __seen("puller")[0], ca = __seen("cart")[0];
      if (!pl || !ca || !__onCard(pl) || !__onCard(ca) || ![0, 1, 2, 3].includes(__frame(pl))) return false;
      if (__face(ca) !== __face(pl)) return false;
      const behind = (__cx(ca) - __cx(pl)) * __face(pl);
      const dy = Math.abs(__rect(pl).bottom - __rect(ca).bottom);
      if (behind < -39 && behind > -51 && dy <= 5) (window.__faceSeen = window.__faceSeen || {})[__face(pl)] = true;
      return !!(window.__faceSeen && window.__faceSeen[1] && window.__faceSeen[-1]);
    }, null, 90000);
    // and between cards, mid-jump, the cart hangs level behind him
    // with hands and drawbar within 6 px, facing his way
    await until(p, () => {
      const pl = __seen("puller")[0], ca = __seen("cart")[0];
      if (!pl || !ca || __frame(pl) !== 4) return false;
      if (__face(ca) !== __face(pl)) return false;
      const behind = (__cx(ca) - __cx(pl)) * __face(pl);
      const dy = Math.abs(__rect(pl).bottom - __rect(ca).bottom);
      return behind < -39 && behind > -51 && dy <= 6;
    }, null, 90000);
    assert.equal(await ever(p, () => {
      const pl = __seen("puller")[0], ca = __seen("cart")[0];
      if (!pl || !ca) return false;
      const cr = __rect(ca);
      // on the ground (walking frames, not the jump between cards)
      return __seen("sticker").concat(__seen("walkerB"), __seen("walkerC"))
        .filter((a) => [0, 1, 2, 3].includes(__frame(a)))
        .some((a) => { const r = __rect(a); return r.left < cr.right - 10 && r.right > cr.left + 10 && Math.abs(r.bottom - cr.bottom) < 6; });
    }, 15000), false);
  }, { mode: "window", cfg: cfg(SUN), timeout: 180000 });

  h.test("afternoon: the picnic on its cloth, the cart halted beside it, bread handed round and the child reaching", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__reachSeen = false;
      window.__loafXs = [];
      const loafUrl = sfTest.season("vatertag-de").internals.sprites().loaf.url;
      window.__reachTimer = setInterval(() => {
        const k = __seen("child")[0];
        if (k && __frame(k) === 8) window.__reachSeen = true;
        document.querySelectorAll("img").forEach((im) => { if (im.src === loafUrl) { const r = im.getBoundingClientRect(); if (r.width > 0) window.__loafXs.push(Math.round(r.left + r.width / 2)); } });
      }, 40);
    });
    await until(p, () => T.decor("vt-picnic").length === 1, null, 40000);
    await until(p, () => __seen("cart").length === 1 && __seen("walkerB").length >= 1, null, 20000);
    // sitters apart from each other, beside the cloth, never on it
    await until(p, () => {
      const all = ["puller", "sticker", "walkerB", "walkerC", "child"].flatMap((n) => __seen(n));
      const sits = all.filter((a) => [8, 9, 10, 7].includes(__frame(a)));
      if (sits.length < 3) return false;
      const xs = sits.map(__cx).sort((x, y) => x - y);
      for (let i = 1; i < xs.length; i++) if (xs[i] - xs[i - 1] < 18) return false;
      const cloth = T.decor("vt-picnic")[0].getBoundingClientRect();
      return sits.every((a) => { const r = __rect(a); return r.right <= cloth.left + 8 || r.left >= cloth.right - 8; });
    }, null, 30000);
    // the halted cart stands beside the sitters while this happens
    await until(p, () => {
      const ca = __seen("cart")[0];
      if (!ca) return false;
      const cloth = T.decor("vt-picnic")[0].getBoundingClientRect();
      return Math.abs(__cx(ca) - (cloth.left + cloth.width / 2)) < 280;
    }, null, 30000);
    // the child reaches at some point (watched from the start: the
    // reaching pose lasts under a second), and the loaf travels from
    // the giver's hands to the taker's across the cloth
    await until(p, () => window.__reachSeen === true, null, 30000);
    await until(p, () => window.__loafXs && window.__loafXs.length > 3 && Math.max(...window.__loafXs) - Math.min(...window.__loafXs) > 18, null, 30000);
    await p.evaluate(() => clearInterval(window.__reachTimer));
    await until(p, () => T.decor("vt-picnic").length === 0, null, 40000);
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "sunny", phase: "afternoon" }), ...forced({ step: 0 }), timeout: 180000 });

  h.test("morning, third sequence: the carriage passes alone, with no handcart anywhere", async (p) => {
    await install(p);
    await until(p, () => __seen("carriage").length === 1, null, 30000);
    assert.equal(await ever(p, () => __seen("cart").length > 0, 8000), false);
    const w = await p.evaluate(() => { const r = __rect(__seen("carriage")[0]); return Math.round(r.right - r.left); });
    assert.ok(w >= 100, `the carriage reads ${w}px wide`);
    const stepped = await ever(p, () => { const c = __seen("carriage")[0]; if (!c) return false; (window.__cframes = window.__cframes || new Set()).add(__cframe(c)); return window.__cframes.size >= 3; }, 12000);
    assert.ok(stepped, "the carriage's wheels and horse legs step through their frames");
  }, { mode: "window", cfg: cfg(SUN), ...forced({ step: 2 }), timeout: 90000 });

  h.test("the small hours: the covered cart by the door, one adult with a lantern checking it", async (p) => {
    await install(p);
    await until(p, () => __seen("puller").length === 1 && T.decor("vt-cartpark").length === 1 && T.decor("vt-cartpark")[0].querySelector("img"), null, 30000);
    const lit = await p.evaluate(() => !!__seen("puller")[0].querySelector('.glow, [data-look="lantern"]'));
    assert.ok(lit, "the lantern glow is out");
    assert.equal(await ever(p, () => __seen("child").length > 0, 8000), false);
    assert.ok(await p.evaluate(() => T.decor("vt-house").length >= 1), "the house stands on a card");
    // the covered cart stands beside the doorway, clear of the house
    // front, boots on the other side of the door — and when he has
    // gone and comes again, both are still on the same sides
    await until(p, () => {
      const h = T.decor("vt-house")[0] && T.decor("vt-house")[0].querySelector("[data-spot]");
      const cp = T.decor("vt-cartpark")[0], b = T.decor("vt-boots")[0];
      if (!h || !cp || !b || !__cartIs(cp, "cartTarpDown")) return false;
      const hr = h.getBoundingClientRect(), cr = cp.querySelector("img").parentElement.getBoundingClientRect(), br = b.querySelector("img").parentElement.getBoundingClientRect();
      const dcx = hr.left + hr.width / 2, ccx = cr.left + cr.width / 2, bcx = br.left + br.width / 2;
      const parkSign = Math.sign(ccx - dcx), bootsSign = Math.sign(bcx - dcx);
      const clear = ccx > dcx ? cr.left > hr.right + 12 : cr.right < hr.left - 12;
      if (!clear || !parkSign || bootsSign !== -parkSign) return false;
      if (window.__parkSign && window.__parkSign !== parkSign) return false;
      window.__parkSign = parkSign;
      return __seen("puller").length === 1;
    }, null, 60000);
    // covered and by the door when nobody is there (after he has
    // gone): the tarpaulin-down parked cart stays standing alone
    await until(p, () => {
      const cp = T.decor("vt-cartpark")[0];
      return !!cp && cp.querySelector("img") && __cartIs(cp, "cartTarpDown") && __seen("puller").length === 0;
    }, null, 60000);
    // second check, same sides
    await until(p, () => {
      const h = T.decor("vt-house")[0] && T.decor("vt-house")[0].querySelector("[data-spot]");
      const cp = T.decor("vt-cartpark")[0];
      if (!h || !cp || !cp.querySelector("img") || __seen("puller").length !== 1) return false;
      const hr = h.getBoundingClientRect(), cr = cp.querySelector("img").parentElement.getBoundingClientRect();
      return Math.sign(cr.left + cr.width / 2 - (hr.left + hr.width / 2)) === window.__parkSign;
    }, null, 90000);
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "sunny", phase: "night", rising: true, temperature: 8 }), timeout: 180000 });

  h.test("dawn: the cart is loaded at the door and the group sets out with it", async (p) => {
    await install(p);
    await p.evaluate(() => {
      window.__cartKeys = [];
      const names = ["cartEmptyDown", "cartDown", "cartTarpDown", "cart", "cartTarp"];
      window.__cartTimer = setInterval(() => {
        const ca = __seen("cart")[0];
        if (!ca) return;
        const key = names.find((n) => __cartIs(ca, n));
        if (key && window.__cartKeys[window.__cartKeys.length - 1] !== key) window.__cartKeys.push(key);
      }, 40);
    });
    await until(p, () => {
      const h = T.decor("vt-house")[0], img = h && h.querySelector("img");
      const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform);
      const ajar = m ? Math.round(-m[1]) >= 36 : false;
      return ajar && __seen("cart").length === 1 && __seen("puller").length >= 1;
    }, null, 40000);
    // then they set out together (walking frames, not the loading
    // stand), the cart at the puller's hands, facing his way,
    // centres within 6 px of the following distance
    await until(p, () => {
      const pl = __seen("puller")[0], ca = __seen("cart")[0];
      if (!pl || !ca || ![0, 1, 2, 3].includes(__frame(pl))) return false;
      if (__face(ca) !== __face(pl)) return false;
      const behind = (__cx(ca) - __cx(pl)) * __face(pl);
      return behind < -39 && behind > -51 && Math.abs(__rect(pl).bottom - __rect(ca).bottom) <= 6;
    }, null, 40000);
    // the load itself, watched from the start: empty and lowered
    // first, then loaded (still lowered at the door), then held
    await until(p, () => {
      const k = window.__cartKeys || [];
      const i0 = k.indexOf("cartEmptyDown"), i1 = i0 < 0 ? -1 : k.indexOf("cartDown", i0 + 1);
      return i1 > i0 && (k.indexOf("cart", i1 + 1) >= 0 || k.indexOf("cartTarp", i1 + 1) >= 0);
    }, null, 60000);
    const keys = await p.evaluate(() => window.__cartKeys);
    await p.evaluate(() => clearInterval(window.__cartTimer));
    const i0 = keys.indexOf("cartEmptyDown"), i1 = keys.indexOf("cartDown", i0 + 1);
    const i2 = i1 < 0 ? -1 : Math.min(...[keys.indexOf("cart", i1 + 1), keys.indexOf("cartTarp", i1 + 1)].filter((v) => v >= 0), Infinity);
    assert.ok(i0 >= 0 && i1 > i0 && i2 > i1 && i2 !== Infinity, `cart load sequence: ${keys.join(",")}`);
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "sunny", phase: "dawn", temperature: 9 }), ...forced({ step: 0 }), timeout: 180000 });

  h.test("evening: the cart comes home, the boots are set beside it and the puller steps in", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1, null, 40000);
    await until(p, () => { const b = T.decor("vt-boots")[0]; const img = b && b.querySelector("img"); const m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform); return m ? Math.round(-m[1]) >= 18 : false; }, null, 60000);
    // he pushes with the drawbar folded down, hands at the cart
    await until(p, () => window.__pushSeen === true, null, 60000);
    // the empty cart parks beside the doorway, clear of the house
    // front, and stays standing there after he has gone in
    await until(p, () => {
      const h = T.decor("vt-house")[0] && T.decor("vt-house")[0].querySelector("[data-spot]");
      const cp = T.decor("vt-cartpark")[0];
      if (!h || !cp || !cp.querySelector("img") || !__cartIs(cp, "cartEmptyDown")) return false;
      const hr = h.getBoundingClientRect(), cr = cp.querySelector("img").parentElement.getBoundingClientRect();
      const dcx = hr.left + hr.width / 2, ccx = cr.left + cr.width / 2;
      const d = Math.abs(ccx - dcx);
      const clear = ccx > dcx ? cr.left > hr.right + 12 : cr.right < hr.left - 12;
      return d > 60 && d < 170 && clear;
    }, null, 60000);
    // he steps in through the door itself (his centre reaches the
    // doorway), and the parked cart remains by the door
    await until(p, () => __seen("puller").length === 0 && T.decor("vt-cartpark").length === 1 && T.decor("vt-cartpark")[0].querySelector("img"), null, 60000);
    const doorMin = await p.evaluate(() => window.__doorMin);
    assert.ok(doorMin < 25, `the puller reached the doorway (closest centre ${Math.round(doorMin)}px)`);
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "sunny", phase: "night", rising: false, temperature: 10 }), init: EVENINIT, initArg: { step: 0 }, timeout: 180000 });

  h.test("rain: umbrellas up and at least two people out with the covered cart", async (p) => {
    await install(p);
    await until(p, () => __seen("puller").some((a) => a.querySelector('[data-look="umbrella"]')), null, 30000);
    await until(p, () => __seen("cart").length === 1 && __seen("sticker").length === 1, null, 30000);
    await until(p, () => __seen("cart").some((a) => __cartIs(a, "cartRain")) && __seen("puller").some((a) => a.querySelector('[data-look="umbrella"]')), null, 40000);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "morning", temperature: 11 }), timeout: 90000 });

  h.test("snow: snow on the puller's head while the cart goes through", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1 && __seen("puller").some((a) => a.querySelector('[data-look="snow"]')), null, 30000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "morning", temperature: -2 }), timeout: 90000 });

  h.test("a storm: no carriage, and the group shelters heads-down with the cart", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1 && __seen("puller").length === 1, null, 30000);
    assert.equal(await ever(p, () => __seen("carriage").length > 0, 20000), false);
    const ducked = await ever(p, () => ["puller", "sticker", "walkerB", "walkerC"].some((n) => __seen(n).some((a) => __frame(a) === 12)), 25000);
    assert.ok(ducked, "heads went down in the shelter stop");
  }, { mode: "window", query: { cols: "1" }, cfg: cfg({ condition: "lightning-rainy", phase: "morning", temperature: 12 }), ...forced({ step: 2 }), timeout: 180000 });

  h.test("a phone width: the cart and puller keep walking, the followers stay home", async (p) => {
    await install(p);
    await until(p, () => __seen("cart").length === 1 && __seen("puller").length === 1, null, 30000);
    await until(p, () => __seen("sticker").length >= 1, null, 30000);
    assert.equal(await ever(p, () => __seen("walkerB").length > 0 || __seen("walkerC").length > 0 || __seen("child").length > 0, 15000), false);
  }, { mode: "window", viewport: PHONE, cfg: cfg(SUN), timeout: 90000 });

  h.test("no cards: the cart and puller walk the bottom of the screen together", async (p) => {
    await install(p);
    await until(p, () => __seen("puller").some((a) => Math.abs(__rect(a).bottom - innerHeight) < 6) && __seen("cart").length === 1, null, 30000);
  }, { mode: "window", cfg: cfg(SUN), query: { tiles: "0", stack: "0" }, timeout: 90000 });

  h.test("on its real date (6 May 2027, this show alone): it plays in the morning", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.phase]; }), [ID, "day", "morning"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-05-06", condition: "sunny", phase: "morning" } }, timeout: 60000 });
});

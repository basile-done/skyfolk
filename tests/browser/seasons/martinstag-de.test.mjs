// Martinstag on the mock dashboard: the eve (the lanterns made on a work
// card by day; at dusk the goose leads the children to a front door, where
// they sing), the day (the bread man out of the oven in the small hours; the
// chase in the morning; the led horse brushed at dawn; at dusk St Martin on
// the white horse rides at the head of the lantern line, the goose ahead of
// him, to the bonfire, cuts his cloak and lays the half round the man by the
// fire, and every child gets a bread man; in rain the lanterns hang from the
// umbrellas; in a storm the walk ends at a door), its real dates, and
// the walk along the bottom of the screen without cards. Scrolling, dialogs
// and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "martinstag-de";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 10, ...wx } });
// Page helpers: the actors that can be seen (shown, on the screen), the
// frame a sprite window shows, a decoration's first box.
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth);
  };
  window.__box = (id) => T.decor(id)[0] || null;
  // pinned pictures of a sprite on an actor (by the sprite's sheet)
  window.__has = (a, name) => { const u = sfTest.season("martinstag-de").internals.sprites()[name].url; return [...a.querySelectorAll("img")].some((i) => i.getAttribute("src") === u); };
  window.__cx = (el) => { const r = __rect(el); return r.left + r.width / 2; };
  // the frame an actor's body shows, and its sheet
  window.__body = (a) => a.querySelector("img.st");
  window.__aframe = (a) => { const m = /translateX\((-?[\d.]+)px\)/.exec(__body(a).style.transform); return m ? Math.round(-m[1] / parseFloat(a.style.width)) : 0; };
  window.__sheet = (a, name) => __body(a).getAttribute("src") === sfTest.season("martinstag-de").internals.sprites()[name].url;
});
const seen = (p, name) => p.evaluate((n) => __seen(n).length, name);

describe("Martinstag", () => {
  h.test("the eve by day: two children bring paper to the work card and its lantern goes up a stage", async (p) => {
    await install(p);
    const s0 = await (await until(p, () => { const b = __box("making"); return b ? __frame(b.querySelector("img")) + 1 : false; }, null, 15000)).jsonValue();
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
    await until(p, () => __seen("kid").length >= 1, null, 20000);
    await until(p, (s0) => { const b = __box("making"); return b && __frame(b.querySelector("img")) + 1 > s0; }, s0, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "cloudy", phase: "morning" }), timeout: 90000 });

  h.test("the eve at dusk: a front door on a card; the goose leads the children there, and they sing", async (p) => {
    await install(p);
    await until(p, () => !!__box("door"), null, 15000);
    // while the line walks on one card the goose is ahead of every child, the way they go
    const r = await (await until(p, () => {
      const g = __seen("goose")[0], kids = __seen("kid");
      if (!g || kids.length < 2) return false;
      const row = (a) => Math.round(__rect(a).bottom);
      if (kids.some((k) => Math.abs(row(k) - row(g)) > 3)) return false; // not all on one card yet
      const gx = __cx(g), d = /scaleX\(-1\)/.test(g.querySelector(".fl").style.transform) ? -1 : 1;
      return { ahead: kids.every((k) => (gx - __cx(k)) * d > 0) };
    }, null, 30000)).jsonValue();
    assert.equal(r.ahead, true, "the goose goes first");
    await until(p, () => __seen("kid").some((k) => __has(k, "note") || __has(k, "noteLight")), null, 40000); // a note rising
    assert.ok(await p.evaluate(() => __seen("kid").every((k) => k.querySelector('[data-look="lantern"]') && k.querySelector(".glow"))), "lit lanterns");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "dusk" }), timeout: 90000 });

  h.test("the eve's small hours: the finished lantern on the work card, the goose asleep by it; it wakes and waddles a round", async (p) => {
    await install(p);
    const r = await (await until(p, () => { const b = __box("making"), im = b && [...b.querySelectorAll("img")]; return im && im.length === 2 ? { stage: __frame(im[0]), goose: __frame(im[1]) } : false; }, null, 15000)).jsonValue();
    assert.deepEqual(r, { stage: 3, goose: 8 }, "the lantern ready, the goose asleep");
    assert.equal(await seen(p, "kid"), 0);
    await until(p, () => __seen("goose").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __box("making").querySelectorAll("img").length), 1, "the goose is up, not in the picture");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the eve's afternoon: once the lantern is finished a third child takes it off the work card and carries it away, unlit", async (p) => {
    await install(p);
    await until(p, () => !!__box("making"), null, 15000);
    await until(p, () => !__box("making") && __seen("kid").some((k) => k.querySelector('[data-look="lantern"]')), null, 60000);
    assert.equal(await p.evaluate(() => __seen("kid").some((k) => k.querySelector('[data-look="lantern"]') && k.querySelector(".glow"))), false, "unlit by day");
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "cloudy", phase: "afternoon" }), timeout: 90000 });

  h.test("the day's small hours: the oven glows open and a bread man comes out past the sleeping goose", async (p) => {
    await install(p);
    await until(p, () => !!__box("oven"), null, 15000);
    await until(p, () => __seen("weckmann").length === 1, null, 30000);
    assert.equal(await seen(p, "goose"), 0, "the goose sleeps on in the oven's picture");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 60000 });

  h.test("the day's morning: a bread man hops off the tray, the goose after him", async (p) => {
    await install(p);
    await until(p, () => !!__box("tray"), null, 15000);
    await until(p, () => __seen("weckmann").length === 1, null, 20000);
    await until(p, () => __seen("goose").length === 1 && __seen("weckmann").length === 1, null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), timeout: 60000 });

  h.test("the day's dawn: the horse is led to a card and brushed, the tray beside; the goose follows and honks at it", async (p) => {
    await install(p);
    await until(p, () => !!__box("tray"), null, 15000);
    await until(p, () => __seen("horse").length === 1 && __seen("goose").length === 1, null, 30000);
    // the brush frame (9) on the horse's sheet
    await until(p, () => { const h = __seen("horse")[0], m = h && /translateX\((-?[\d.]+)px\)/.exec(h.querySelector("img.st").style.transform); return !!m && Math.round(-m[1] / parseFloat(h.style.width)) === 9; }, null, 30000);
    await until(p, () => __seen("goose").some((g) => __has(g, "honk")), null, 20000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "dawn", rising: true }), timeout: 90000 });

  h.test("fog in the morning: the bread man and the goose carry a glow", async (p) => {
    await install(p);
    await until(p, () => __seen("weckmann").length === 1 && __seen("goose").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("weckmann")[0].querySelector(".glow") != null && __seen("goose")[0].querySelector(".glow") != null), true);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "fog", phase: "morning" }), timeout: 60000 });

  h.test("the day at dusk: St Martin leads the children to the bonfire, the goose ahead of him; it is lit, he shares his cloak with the man by the fire, and each child holds up a bread man", async (p) => {
    await install(p);
    await until(p, () => !!__box("bonfire") && !!__box("basket") && !!__box("traveller"), null, 15000);
    assert.equal(await p.evaluate(() => __frame(__box("traveller").querySelector("img")) + 1), 1, "the man sits in his own coat");
    // what the cloak beat shows, watched from now on (it is short)
    await p.evaluate(() => {
      window.__mt = { sword: false, given: false, half: false, givenFirst: false, buns: new Set() };
      setInterval(() => {
        for (const k of __seen("kid")) if (k.querySelector('[data-look="bun"]')) __mt.buns.add(k);
        const m = __seen("martin")[0], b = __box("traveller");
        if (m && [8, 9, 10].includes(__aframe(m))) {
          __mt.sword = true;
          // where he stands for the cut: on the man's card, beside him
          const r = __rect(m), t = b && __rect(b);
          if (t) __mt.at = { sameCard: Math.abs(r.bottom - t.bottom) < 12, dist: Math.abs(__cx(m) - __cx(b)), half: r.width / 2 };
        }
        if (m && __sheet(m, "martinHalf")) __mt.half = true;
        if (b && __frame(b.querySelector("img")) === 2) { if (!__mt.sword) __mt.givenFirst = true; __mt.given = true; }
      }, 100);
    });
    // the line: as many children as the route before the fire holds (the show
    // puts the number on St Martin, data-mt-kids: four on a wide page, fewer
    // on a short route), all of them in it
    await until(p, () => { const m = __seen("martin"); return m.length === 1 && !!m[0].dataset.mtEnd; }, null, 40000);
    const { line, end } = await p.evaluate(() => { const m = __seen("martin")[0]; return { line: +m.dataset.mtKids, end: m.dataset.mtEnd }; });
    assert.ok(line >= 2 && line <= 4, `two to four children in a line that stops (${line})`);
    // one tile a section: a route to the fire that holds the line is found
    assert.equal(end, "fire", "the walk ends at the fire");
    // the line has come down onto the fire's card: St Martin on its row
    await until(p, (n) => { const f = __rect(__box("bonfire").querySelector(".mt-fw")), m = __seen("martin")[0]; return !!m && Math.abs(__rect(m).bottom - f.bottom) < 12 && __seen("kid").length >= n; }, line, 40000);
    assert.equal(await p.evaluate(() => __seen("horse").length), 0, "no led horse in the walk");
    assert.ok(await p.evaluate(() => __sheet(__seen("martin")[0], "martin")), "the whole cloak as he comes");
    // the man sits between the fire and the walk
    const man = await p.evaluate(() => {
      const f = __rect(__box("bonfire").querySelector(".mt-fw")), fx = f.left + f.width / 2, tx = __cx(__box("traveller")), m = __seen("martin")[0];
      return { between: (fx - tx) * (fx - __cx(m)) > 0 && Math.abs(fx - tx) < Math.abs(fx - __cx(m)) };
    });
    assert.equal(man.between, true, "the man by the fire, on the walk's side");
    const unlit = await p.evaluate(() => +getComputedStyle(__box("bonfire").querySelector(".mt-flame")).opacity);
    assert.ok(unlit < 0.1, "laid, not lit, as they come");
    // lit after the horse stops; the flame steps through its frames
    const f0 = await (await until(p, () => { const b = __box("bonfire"), fl = b && b.querySelector(".mt-flame"); return fl && +getComputedStyle(fl).opacity > 0.9 ? __frame(fl.querySelector("img")) + 1 : false; }, null, 40000)).jsonValue();
    await until(p, (f0) => __frame(__box("bonfire").querySelector(".mt-flame img")) + 1 !== f0, f0, 3000);
    // at the stop: the horse short of the fire, the children in a line behind it, none on another's spot
    const at = await p.evaluate(() => {
      const f = __rect(__box("bonfire").querySelector(".mt-fw")), fx = f.left + f.width / 2, h = __seen("martin")[0], d = Math.sign(fx - __cx(h)) || 1;
      const g = __seen("goose")[0], t = __rect(__box("traveller"));
      const kids = __seen("kid").map((k) => ({ x: __cx(k), y: Math.round(__rect(k).bottom) }));
      // the line stands on the fire's row, every child of it: none on a card above
      const onTop = kids.every((k) => Math.abs(k.y - Math.round(f.bottom)) < 12);
      const piled = kids.some((a, i) => kids.some((b, j) => j > i && Math.abs(a.x - b.x) < 8 && Math.abs(a.y - b.y) < 8));
      return {
        gap: (f.left + (d < 0 ? f.width : 0) - (__cx(h) + d * __rect(h).width / 2)) * d, piled, behind: kids.every((k) => (fx - k.x) * d > 0), count: kids.length, onTop, ys: kids.map((k) => k.y), fb: Math.round(f.bottom),
        gooseAhead: !!g && (__cx(g) - __cx(h)) * d > 0, short: !!g && ((d > 0 ? t.left : t.right) - (__cx(g) + d * __rect(g).width / 2)) * d > -6,
      };
    });
    assert.ok(at.gap >= 20, `St Martin stops short of the fire (${at.gap} px)`);
    assert.deepEqual([at.piled, at.behind], [false, true], "the children stand apart, all on the near side of the fire");
    assert.equal(at.count, line, "every child of the line has come to the fire, and no other");
    assert.equal(at.onTop, true, `every child stands on the fire's row: ${JSON.stringify(at)}`);
    assert.deepEqual([at.gooseAhead, at.short], [true, true], "the goose ahead of him, short of the man");
    // the cloak: the sword laid low along it, the cut; the half round the man; St Martin keeps the other half
    await until(p, () => __mt.sword && __mt.given && __mt.half, null, 40000);
    assert.equal(await p.evaluate(() => __mt.givenFirst), false, "the half reaches the man only after the cut");
    const cut = await p.evaluate(() => __mt.at);
    assert.ok(cut.sameCard && cut.dist <= cut.half + 4, `St Martin stands on the man's card, beside him, for the cut: ${JSON.stringify(cut)}`);
    // a bread man for each child of the line
    await until(p, (n) => __mt.buns.size >= n, line, 20000);
    // then they leave the way they came: nobody on the fire's card passes it
    const crossed = await p.evaluate(async () => {
      const f = __rect(__box("bonfire").querySelector(".mt-fw")), fx = f.left + f.width / 2, d = Math.sign(fx - __cx(__seen("martin")[0])) || 1;
      const row = new Set([...__seen("martin"), ...__seen("kid"), ...__seen("goose")].filter((a) => Math.abs(__rect(a).bottom - f.bottom) < 12));
      const t0 = performance.now();
      let n = 0;
      while (performance.now() - t0 < 25000 && [...row].some((a) => a.isConnected)) {
        for (const a of row) if (a.isConnected && +getComputedStyle(a).opacity > 0.5 && (__cx(a) - fx) * d > 0) n++;
        await T.sleep(50);
      }
      return n;
    });
    assert.equal(crossed, 0, "nobody walks or jumps through the fire");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), timeout: 120000, query: { cols: "1" } }); // full-width cards: St Martin on the man's card

  h.test("the day at dusk on narrow cards that leave St Martin on another card than the man's: the cloak is not cut and nothing flies across the gap", async (p) => {
    await install(p);
    await until(p, () => !!__box("bonfire") && !!__box("traveller"), null, 15000);
    await p.evaluate(() => {
      window.__nc = { sword: 0, half: 0, given: 0, air: 0, bun: false };
      setInterval(() => {
        const m = __seen("martin")[0], b = __box("traveller");
        if (m && [8, 9, 10].includes(__aframe(m))) __nc.sword++;
        if (m && __sheet(m, "martinHalf")) __nc.half++;
        if (b && __frame(b.querySelector("img")) === 2) __nc.given++;
        if (document.querySelector('#skyfolk-show [data-mt="air"] img[src="' + sfTest.season("martinstag-de").internals.sprites().cloakHalf.url + '"]')) __nc.air++;
        if (__seen("kid").some((k) => k.querySelector('[data-look="bun"]'))) __nc.bun = true;
      }, 100);
    });
    await until(p, () => __nc.bun, null, 60000);
    const r = await p.evaluate(() => {
      const m = __seen("martin")[0], t = __box("traveller");
      return { ...__nc, apart: !!m && !!t && Math.abs(__cx(m) - __cx(t)) > __rect(m).width / 2 + 4 };
    });
    if (!r.apart) return; // this layout put him beside the man after all: the beat is the full test's
    assert.deepEqual([r.sword, r.half, r.given, r.air], [0, 0, 0, 0], "no cut, no half thrown, the man keeps his own coat");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), timeout: 120000 });

  h.test("rain at dusk: the lanterns hang from the children's umbrellas; the goose has none", async (p) => {
    await install(p);
    await until(p, () => __seen("kid").length >= 2, null, 30000);
    const r = await p.evaluate(() => {
      const kids = __seen("kid");
      return {
        umbrellas: kids.every((k) => k.querySelector('[data-look="umbrella"]')),
        hang: kids.every((k) => k.querySelector('[data-look="lanternHang"]')),
        stick: kids.some((k) => k.querySelector('[data-look="lantern"]')),
      };
    });
    assert.deepEqual(r, { umbrellas: true, hang: true, stick: false });
    await until(p, () => __seen("goose").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => !!__seen("goose")[0].querySelector('[data-look="umbrella"]')), false);
    await until(p, () => __seen("martin").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => { const m = __seen("martin")[0]; return [!!m.querySelector('[data-look="umbrella"]'), !!m.querySelector('[data-look="wet"]'), !!m.querySelector('[data-look="lit"]')]; }), [false, true, true], "St Martin rides on without an umbrella, his cloak wet and lit by the lanterns");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("a storm: the walk ends at a front door, with no bonfire", async (p) => {
    await install(p);
    // the walk that ends at the door: one whose route there holds the line
    // (else it walks through and stops along the way, and the next walk tries again)
    await until(p, () => { const m = __seen("martin")[0]; return !!(m && m.dataset.mtEnd === "door" && __box("door")); }, null, 60000);
    assert.equal(await p.evaluate(() => T.decor("bonfire").length + T.decor("traveller").length), 0, "no fire, no man by it");
    // the door opens and the bread men come from the doorway into the children's hands
    await until(p, () => { const b = __box("door"); return b && b.querySelector(".mt-open"); }, null, 40000);
    await until(p, () => __seen("kid").some((k) => k.querySelector('[data-look="bun"]')), null, 20000);
    assert.equal(await p.evaluate(() => T.decor("bonfire").length + T.decor("basket").length), 0);
    assert.ok(await p.evaluate(() => __sheet(__seen("martin")[0], "martin")), "nothing cut: he keeps the whole cloak");
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "dusk" }), timeout: 90000 });

  h.test("the day's doors: after the walk, the children go singing at a front door with their bread men; the bonfire burns on", async (p) => {
    await install(p);
    await until(p, () => !!__box("bonfire"), null, 15000);
    await until(p, () => { const r = sfTest.SHOW.run; if (!r || !r.mt) return false; r.mt.seq = 2; return true; }, null, 15000); // the next sequence is an even one
    await until(p, () => !!__box("door"), null, 60000);
    assert.equal(await p.evaluate(() => T.decor("bonfire").length + T.decor("traveller").length), 2, "the fire still on its card, the man by it");
    await until(p, () => __seen("kid").length >= 2, null, 30000);
    assert.equal(await p.evaluate(() => __seen("kid").every((k) => k.querySelector('[data-look="bun"]')) && __seen("horse").length + __seen("martin").length === 0), true, "bread men held, no horse");
    await until(p, () => __seen("kid").some((k) => __has(k, "note") || __has(k, "noteLight")), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), timeout: 150000 });

  h.test("on its real dates (this show alone): 10 November 2027 plays the eve", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "lead"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-10", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });

  h.test("12 November 2027 plays nothing of it", async (p) => {
    const r = await p.evaluate(async () => {
      let hit = false;
      const t0 = performance.now();
      while (performance.now() - t0 < 6000) {
        const run = sfTest.SHOW.run;
        if (run && run.ctx && run.ctx().season === "martinstag-de") hit = true;
        if (document.querySelector('#skyfolk-show [data-sf-actor="horse"], #skyfolk-show [data-sf-actor="martin"], #skyfolk-show [data-sf-actor="kid"]')) hit = true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return hit;
    });
    assert.equal(r, false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-11-12", condition: "cloudy", phase: "dusk" } }, timeout: 60000 });

  h.test("no cards: the walk strolls along the bottom of the screen and the bread men appear in the children's hands", async (p) => {
    await install(p);
    await until(p, () => __seen("martin").length === 1, null, 20000);
    await until(p, () => __seen("kid").some((k) => k.querySelector('[data-look="bun"]')), null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "dusk" }), query: { tiles: "0", stack: "0" }, timeout: 90000 });
});

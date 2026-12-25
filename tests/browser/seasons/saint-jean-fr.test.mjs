// Feux de la Saint-Jean on the mock dashboard: bundles brought to the pile
// (22 Jun), the pile lit at dusk, the ring round the fire and the jump over
// the embers (23 Jun), herbs, ashes and the bunch at the door (24 Jun), rain,
// and the scene following the phase. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-jean-fr";
const cfg = (part, condition, phase, band) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { condition, phase, ...(band ? { band } : {}) } });
const actors = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const has = (p, sel, timeout = 30000) => until(p, (s) => T.decor("feu").some((b) => b.querySelector(s)), sel, timeout);
const count = (p, sel) => p.evaluate((s) => Math.max(0, ...T.decor("feu").map((b) => b.querySelectorAll(s).length)), sel);
// Watch the green frame by frame (in the page, the result in window.seen)
// until stop() of the page's window.seen holds: every painted pixel of a
// person (dancers, joined hands, actors) against every pixel of flame and
// ember, as they are shown at that moment (the opacity of everything around
// them counted in: a box that fades shows what is in it faded).
const watch = (p) => p.evaluate(() => {
  const seen = (window.seen = { frames: 0, hits: [], checked: 0, over: 0, back: 0, front: 0, faded: 0, fires: [], burns: [], low: 0, rings: [], places: {}, glows: new Set(), piles: [], phases: [] });
  const sheets = new Map(), FLAME = ["255,154,60", "255,217,138", "200,75,50"];
  const sheet = (img) => {
    if (!img.complete || !img.naturalWidth) return null;
    if (!sheets.has(img.src)) {
      const c = document.createElement("canvas"); c.width = img.naturalWidth; c.height = img.naturalHeight;
      const g = c.getContext("2d"); g.drawImage(img, 0, 0); sheets.set(img.src, g.getImageData(0, 0, c.width, c.height));
    }
    return sheets.get(img.src);
  };
  const opacity = (el) => { let o = 1; for (let e = el; e && e.nodeType === 1; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; };
  // one picture as shown: its window, the sheet's place, mirrored or not
  const view = (img) => {
    const d = sheet(img), at = __rect(img), win = __rect(img.parentElement);
    if (!d) return null;
    let flip = 1;
    for (let e = img; e && e.nodeType === 1; e = e.parentElement) if (/scaleX\(-1\)/.test(e.style.transform)) flip = -flip;
    const k = at.width / d.width, cell = (x, y) => { // the sheet's cell under a point, null outside the window or clear
      if (x < win.left || x >= win.right || y < win.top || y >= win.bottom) return null;
      const cx = Math.floor((flip > 0 ? x - at.left : at.right - x) / k), cy = Math.floor((y - at.top) / k), i = (cy * d.width + cx) * 4;
      return cx >= 0 && cy >= 0 && cx < d.width && cy < d.height && d.data[i + 3] ? `${d.data[i]},${d.data[i + 1]},${d.data[i + 2]}` : null;
    };
    return { win, cell };
  };
  const note = (list, v) => { if (list[list.length - 1] !== v) list.push(v); };
  const tick = () => {
    if (seen.done) return;
    requestAnimationFrame(tick);
    const boxes = T.decor("feu"), stage = T.stage();
    if (!boxes.length) return;
    seen.frames++;
    const all = (q) => boxes.flatMap((b) => [...b.querySelectorAll(q)]).filter((e) => opacity(e) > 0.02);
    const last = boxes[boxes.length - 1], fire = last.querySelector(".sj-fire") ? "fire" : last.querySelector(".sj-embers") ? "embers" : last.querySelector(".sj-burn") ? "burn" : null;
    note(seen.fires, fire);
    const pile = last.querySelector(".sj-pile"), burn = last.querySelector(".sj-burn");
    if (pile) note(seen.piles, +pile.dataset.level);
    if (burn) note(seen.burns, +burn.dataset.burn);
    for (const q of [".sj-ash", ".sj-door", ".sj-hung", ".sj-bed", ".sj-tuft"]) for (const e of [last.querySelector(q)].filter(Boolean)) note((seen.places[q] = seen.places[q] || []), Math.round(__rect(e).left - __rect(last).left));
    for (const g of last.querySelectorAll(".glow")) seen.glows.add(`${getComputedStyle(g).animationName} ${getComputedStyle(g).opacity}`);
    if (last.querySelector('.sj-fire[data-from="2"], .sj-fire[data-from="4"]')) seen.low++;
    // the dancers as shown; see-through only where they come and go, within 20 px of the green's edges
    // (not while the core fades the whole layer, at a scroll)
    let whole = 0;
    const layer = +getComputedStyle(T.capsEl()).opacity === 1;
    for (const b of boxes) for (const e of b.querySelectorAll("[data-dancer] .sj-step")) {
      const o = opacity(e), r = __rect(e), g = __rect(b), x = (r.left + r.right) / 2;
      if (o > 0.98) { whole++; seen[e.closest("[data-dancer]").dataset.layer]++; } else if (layer && o > 0.02 && x > g.left + 21 && x < g.right - 21) seen.faded++;
    }
    note(seen.rings, whole);
    const hot = all(".sj-fire img, .sj-embers img, .sj-burn img").map((img) => ({ img, v: view(img), wood: !!img.closest(".sj-burn"), low: !!img.closest(".sj-embers") })).filter((f) => f.v);
    if (!hot.length) return;
    const people = [...all("[data-dancer] img"), ...(stage ? [...stage.querySelectorAll("[data-sf-actor] img.st")] : []).filter((e) => opacity(e) > 0.02)].map((img) => ({ img, v: view(img) })).filter((q) => q.v);
    const links = all("[data-link]").map((e) => { const m = new DOMMatrixReadOnly(getComputedStyle(e).transform), r = __rect(e.parentElement); return { x: r.left + m.e, y: r.top + m.f, a: m.a * 100, b: m.b * 100, c: m.c * 4, d: m.d * 4 }; });
    const name = (e) => { const a = e.closest("[data-sf-actor]"), d = e.closest("[data-dancer]"); return a ? a.dataset.sfActor : `dancer ${d.dataset.dancer}`; };
    for (const f of hot) {
      const lit = (x, y) => { const c = f.v.cell(x, y); return c && (!f.wood || FLAME.includes(c)); };
      const say = (who, x, y) => { if (seen.hits.length < 20) seen.hits.push(`${who} on the ${f.low ? "embers" : "flames"} at ${Math.round(x - f.v.win.left)},${Math.round(y - f.v.win.top)}, frame ${seen.frames}`); };
      for (const q of people) {
        const a = q.v.win, b = f.v.win, l = Math.max(a.left, b.left), r = Math.min(a.right, b.right), t = Math.max(a.top, b.top), e = Math.min(a.bottom, b.bottom);
        seen.checked++;
        if (f.low && q.img.closest("[data-sf-actor]") && r > l + 8 && a.bottom <= b.top + 1) seen.over++;
        let hit = false;
        for (let y = t + 0.5; y < e && !hit; y++) for (let x = l + 0.5; x < r && !hit; x++) if (q.v.cell(x, y) && lit(x, y)) { hit = true; say(name(q.img), x, y); }
      }
      for (const k of links) for (let u = 0; u <= 1; u += 0.02) for (const w of [0.1, 0.5, 0.9]) { const x = k.x + k.a * u + k.c * w, y = k.y + k.b * u + k.d * w; if (lit(x, y)) { say("joined hands", x, y); u = 2; break; } }
    }
  };
  tick();
});
const result = (p) => p.evaluate(() => { window.seen.done = true; return { ...window.seen, glows: [...window.seen.glows] }; });
// The whole evening: the ring, the embers, the jump and the couple gone again.
const evening = async (p) => {
  await watch(p);
  await until(p, () => seen.fires.includes("embers"), null, 60000);
  await until(p, () => seen.over > 0, null, 40000);
  await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="villager"]'), null, 40000);
};
const clear = (r) => {
  assert.ok(r.frames > 100 && r.checked > 100, `${r.frames} frames, ${r.checked} checks`);
  assert.deepEqual(r.hits, [], "nobody on the flames or the embers");
  assert.ok(r.over >= 5, `the jump goes over the embers (${r.over})`);
  assert.equal(r.faded, 0, "no dancer see-through but at the green's edge");
  assert.deepEqual(r.glows, ["none 0.85"], "the glow holds still");
  assert.ok(r.low || r.fires[0] !== "fire", "low flames before the embers");
};
// The ring as it turns: n dancers in place, hand in hand.
const turning = (p, n, more = "", timeout = 60000) => until(p, ([n, more]) => T.decor("feu").some((b) => {
  const d = b.querySelectorAll(".sj-front [data-dancer]"), hands = b.querySelector(".sj-hands");
  return d.length === n && hands && +getComputedStyle(hands).opacity === 1 && +getComputedStyle(b).opacity === 1 && (!more || b.querySelector(more)) && T.decor("feu").length === 1;
}), [n, more], timeout);
const opts = (part, condition, phase, band) => ({ mode: "window", cfg: cfg(part, condition, phase, band), timeout: 120000 });

describe(ID, () => {
  h.test("22 June: neighbours bring bundles and the pile grows with each", async (p) => {
    await watch(p);
    await until(p, (s) => document.querySelector(s), actors("villager"), 20000);
    await until(p, () => seen.piles.includes(5), null, 60000);
    // what lands after that lies at the foot, and stays there
    await has(p, ".sj-spare", 40000);
    const r = await result(p);
    assert.deepEqual(r.piles, [3, 4, 5]);
    assert.deepEqual(r.fires, [null], "no fire before the 23rd");
  }, opts("lead", "sunny", "morning"));

  h.test("23 June by day: the last bundle goes on top and stays there", async (p) => {
    await watch(p);
    await until(p, () => seen.piles.includes(9), null, 40000);
    await until(p, (s) => !document.querySelector(s), actors("villager"), 30000);
    await until(p, (s) => document.querySelector(s), actors("villager"), 30000);
    await until(p, (s) => !document.querySelector(s), actors("villager"), 30000);
    assert.deepEqual((await result(p)).piles, [8, 9]);
  }, opts("day:0", "sunny", "morning"));

  h.test("23 June at dusk: the villager holds a flame to the pile's foot; it burns up and is not unlit again", async (p) => {
    await watch(p);
    await until(p, (s) => {
      const spill = document.querySelector(s), box = T.decor("feu").slice(-1)[0], pile = box && box.querySelector(".sj-pile");
      if (!spill || !pile) return false;
      const a = __rect(spill), b = __rect(pile);
      return Math.min(a.right, b.right) - Math.max(a.left, b.left) >= 2 && a.bottom > b.bottom - 16 && a.bottom <= b.bottom + 4;
    }, `${actors("villager")} [data-look="spill"]`, 30000);
    await until(p, () => seen.burns.includes(3), null, 30000);
    // the next window: the pile still burns
    await p.evaluate(() => { window.before = sfTest.SHOW.run; });
    await until(p, () => sfTest.SHOW.run && sfTest.SHOW.run !== window.before && T.decor("feu").some((b) => b.querySelector(".sj-burn")), null, 60000);
    let r = await p.evaluate(() => window.seen);
    assert.deepEqual([r.piles, r.burns, r.fires], [[9], [1, 2, 3], [null, "burn"]]);
    // night falls with the show on: the pile burns down, then the ring forms
    await p.evaluate(() => wb.setPreview({ condition: "clear-night", phase: "night" }));
    await turning(p, 8);
    r = await result(p);
    assert.deepEqual(r.fires.slice(-2), ["burn", "fire"]);
    assert.deepEqual(r.hits, [], "nobody on the flames");
    assert.equal(r.faded, 0, "no dancer see-through but at the green's edge");
  }, { ...opts("day:0", "clear-night", "dusk"), cfg: { ...cfg("day:0", "clear-night", "dusk"), breaks: false, test_minute: 20000 }, timeout: 200000 });

  h.test("23 June: the wind gets up in mid-dance, it rains, a scroll, then the 24th begins: nobody on the fire through any change", async (p) => {
    const now = (o) => p.evaluate((o) => wb.setPreview({ date: "2027-06-23", condition: "clear-night", phase: "night", rising: false, ...o }), o);
    await watch(p);
    await turning(p, 8);
    await now({ condition: "windy" });
    await turning(p, 3);
    await now({ condition: "rainy" });
    await turning(p, 8, ".sj-roof");
    // a scroll while the next ring forms
    await now({});
    await until(p, () => T.decor("feu").length === 1 && T.decor("feu")[0].querySelector(".sj-ring") && !T.decor("feu")[0].querySelector(".sj-hood"), null, 60000);
    await p.evaluate(() => window.dispatchEvent(new Event("scroll")));
    await turning(p, 8);
    await now({ date: "2027-06-24", rising: true });
    await until(p, () => seen.over > 0, null, 60000);
    await until(p, (s) => !document.querySelector(s), actors("villager"), 40000);
    const r = await result(p);
    clear(r);
    assert.deepEqual(r.fires, ["fire", "embers"], "the fire burns through it all");
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-06-23", condition: "clear-night", phase: "night", rising: false } }, timeout: 300000 });

  h.test("23 June in the evening: the ring, the jump over the embers, new wood, the ring again; nobody ever on the fire", async (p) => {
    await has(p, ".sj-front [data-dancer]");
    assert.equal(await count(p, ".sj-front [data-dancer]"), 8);
    assert.equal(await count(p, ".sj-back [data-dancer]"), 8);
    await evening(p);
    // the next pass: a neighbour's bundle on the embers before there are flames again
    await until(p, () => seen.fires.length >= 3 && T.decor("feu").some((b) => b.querySelector(".sj-ring")), null, 60000);
    const r = await result(p);
    clear(r);
    assert.deepEqual(r.fires.slice(0, 3), ["fire", "embers", "fire"]);
    assert.ok(r.front > 100 && r.back > 100, "dancers behind and in front");
  }, { ...opts("day:0", "clear-night", "night"), timeout: 200000 });

  h.test("23 June in the evening in wind: an open curve to windward, nobody on the fire", async (p) => {
    await has(p, ".sj-front [data-dancer]");
    assert.equal(await count(p, ".sj-front [data-dancer]"), 3);
    await evening(p);
    clear(await result(p));
  }, { ...opts("day:0", "windy", "night"), timeout: 200000 });

  h.test("23 June in a storm: canvas over the unlit pile at dusk; in the evening hoods, a low fire under canvas, gone before the jump", async (p) => {
    await watch(p);
    await has(p, ".sj-tarp");
    await until(p, (s) => document.querySelector(s), actors("villager"), 30000);
    assert.equal(await count(p, ".sj-burn"), 0, "not lit in the rain");
    await p.evaluate(() => wb.setPreview({ condition: "lightning-rainy", phase: "night" }));
    await has(p, ".sj-front [data-dancer] .sj-hood", 60000);
    assert.ok(await count(p, '.sj-fire[data-from="2"]'), "the low fire");
    assert.ok(await count(p, ".sj-roof"), "the canvas");
    await turning(p, 3);
    assert.deepEqual(await p.evaluate(() => [seen.burns, seen.fires]), [[], [null, "fire"]]);
    await until(p, (s) => document.querySelector(s), actors("villager"), 60000);
    assert.equal(await count(p, ".sj-roof"), 0, "no canvas over the jump");
    await until(p, (s) => !document.querySelector(s), actors("villager"), 40000);
    clear(await result(p));
  }, { ...opts("day:0", "lightning-rainy", "dusk"), timeout: 200000 });

  h.test("23 June in the evening on a phone: ring and jump, nobody on the fire", async (p) => {
    await has(p, ".sj-front [data-dancer]");
    await evening(p);
    clear(await result(p));
  }, { ...opts("day:0", "clear-night", "night"), viewport: { width: 390, height: 800 }, timeout: 200000 });

  h.test("the small hours of the 24th: one more jump over the embers, then they stand by", async (p) => {
    await evening(p);
    await until(p, (s) => document.querySelector(s), actors("villager"), 30000);
    const over = await p.evaluate(() => seen.over);
    await until(p, (s) => !document.querySelector(s), actors("villager"), 30000);
    const r = await result(p);
    clear(r);
    assert.equal(r.over, over, "no second jump");
    assert.deepEqual(r.fires, ["embers"]);
  }, { ...opts("day:1", "clear-night", "night"), cfg: { ...cfg("day:1", "clear-night", "night"), preview: { condition: "clear-night", phase: "night", rising: true } }, timeout: 200000 });

  h.test("24 June at dawn: stem by stem in the dew, tied, beside the grey ring", async (p) => {
    await watch(p);
    await has(p, ".sj-tuft");
    await has(p, ".sj-ash");
    assert.ok(await count(p, ".sj-dew") >= 3, "dew");
    // the bunch in her hand grows and is tied at the end: the frames it shows, in order
    const frames = await p.evaluate(async (s) => {
      const list = [];
      await T.until(() => {
        const b = document.querySelector(s);
        if (b) { const k = Math.round(Math.abs(new DOMMatrixReadOnly(b.querySelector("img").style.transform).e) / b.offsetWidth); if (list[list.length - 1] !== k) list.push(k); }
        return list.includes(3);
      }, 60000);
      return list;
    }, `${actors("villager")} [data-look="bunch"]`);
    assert.deepEqual(frames, [0, 1, 2, 3]);
    assert.equal(await count(p, ".sj-cut"), 3);
    // a neighbour picks what is left, never from a bare tuft
    assert.equal(await count(p, '.sj-tuft[data-cut="1"]'), 3);
    await has(p, '.sj-tuft[data-cut="2"]', 40000);
    assert.equal(await count(p, '[data-cut="0"]'), 0);
    assert.ok(await p.evaluate((s) => !!document.querySelector(s), `${actors("neighbour")} [data-look="bunch"]`), "a neighbour with a bunch");
    await until(p, (s) => !document.querySelector(s), actors("neighbour"), 40000);
    // once the tufts are bare (the date's diary, as the third picking leaves it) they pass by with the bunch they have
    await p.evaluate(() => { const d = sfTest.DECOR.list.find((e) => e.id === "feu"); d.data.v.D.cut.fill(3); sfTest.DECOR.redraw(d); });
    await until(p, (s) => document.querySelector(s), `${actors("neighbour")} [data-look="bunch"]`, 40000);
    await until(p, (s) => !document.querySelector(s), actors("neighbour"), 40000);
    assert.equal(await count(p, '[data-cut="3"]'), 3);
    assert.deepEqual((await result(p)).fires, [null], "no second fire");
  }, { ...opts("day:1", "sunny", "dawn"), timeout: 200000 });

  h.test("without a card for the green: she strolls along the bottom with her bundle", async (p) => {
    await until(p, (s) => { const e = document.querySelector(s); return e && __rect(e).left > 0 && __rect(e).right < innerWidth; }, `${actors("villager")} [data-look="bundle"]`, 30000);
    assert.equal(await p.evaluate(() => T.decor("feu").length), 0);
  }, { ...opts("lead", "sunny", "morning"), viewport: { width: 390, height: 800 }, query: { cols: 3, stack: 0 } });

  h.test("24 June in the morning: cold ash carried to the garden, the soil grey with it and the bowl empty", async (p) => {
    await has(p, ".sj-bed");
    await has(p, ".sj-ash");
    await until(p, (s) => document.querySelector(s), `${actors("villager")} [data-look="ash"]`, 30000);
    await has(p, '.sj-bed[data-ashed="3"]');
  }, opts("day:1", "sunny", "morning"));

  h.test("24 June in the afternoon: the bunch hung where her hand was, and the green in its place over two passes", async (p) => {
    await watch(p);
    const held = await p.evaluate(async (s) => { // where the bunch is in the raised hand, last seen before it hangs
      let at = null;
      await T.until(() => { const b = document.querySelector(s); if (b && b.style.top === "0px") at = __rect(b); return T.decor("feu").some((e) => e.querySelector(".sj-hung")); }, 45000);
      const b = __rect(T.decor("feu").map((e) => e.querySelector(".sj-hung")).find(Boolean));
      return at && [b.left - at.left, b.top - at.top];
    }, `${actors("villager")} [data-look="bunch"]`);
    assert.ok(held && Math.abs(held[0]) <= 2 && Math.abs(held[1]) <= 2, `the bunch hangs ${held} px from her hand`);
    for (let k = 0; k < 3; k++) for (const here of [false, true]) await until(p, ([s, here]) => !!document.querySelector(s) === here, [actors("villager"), here], 30000);
    const r = await result(p);
    for (const q of [".sj-ash", ".sj-door", ".sj-hung"]) assert.equal(r.places[q].length, 1, `${q} at ${r.places[q]}`);
    assert.deepEqual(r.fires, [null]);
  }, { ...opts("day:1", "sunny", "afternoon"), timeout: 200000 });

  h.test("the scene follows the phase while the show plays", async (p) => {
    await has(p, ".sj-tuft");
    await p.evaluate(() => wb.setPreview({ condition: "sunny", phase: "morning" }));
    await has(p, ".sj-bed", 60000);
  }, opts("day:1", "sunny", "dawn"));

  h.test("on its real dates (23 June is a day of the show)", async (p) => {
    await until(p, () => T.stage(), null, 15000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 0]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-06-23", condition: "sunny" } } });
});

// La Toussaint on the mock dashboard: the wall and the gate on a card; the
// family walking in at the gate with their pots, the pot set down and turned,
// the candle lit and sheltered, the evening, the small hours, both dates, the
// weather, a phone, narrow cards, a dashboard without cards and one scrolled
// until the card is gone. Everybody comes and goes whole, behind a pillar.
// On a scroll, a dialog or a resize they fade where they are, without the
// shared hop. The rest of scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "toussaint-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2026-12-01", temperature: 9, ...wx } });
const PEOPLE = ["woman", "man", "elder", "child"];
// Page helpers: people that can be seen (between the two pillars they pass
// behind), the frame a sprite shows, the set piece's box (on a card or at the
// bottom of the screen) and what stands in it.
const install = (p) => p.evaluate((PEOPLE) => {
  window.__all = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)];
  window.__mid = (a) => { const r = __rect(a); return (r.left + r.right) / 2; };
  window.__box = () => T.decor("gate")[0] || document.querySelector('#skyfolk-show [data-sf-scene="gate"]');
  window.__q = (sel) => (__box() ? [...__box().querySelectorAll(sel)] : []);
  // the inner edges of the wall's end pillar and of the gate's far pillar, left to right
  window.__edges = () => {
    const w = __rect(__q("[data-pier]")[0]), g = __rect(__q("[data-gate]")[0]);
    return w.left < g.left ? [w.right, g.right - 12] : [g.left + 12, w.left];
  };
  window.__dir = () => Math.sign(__gateMid() - __mid(__q("[data-pier]")[0])); // the way to the gate
  window.__in = (a) => { const [x0, x1] = __edges(), m = __mid(a); return m > x0 && m < x1; };
  window.__seen = (name) => (__box() ? __all(name).filter((a) => +getComputedStyle(a).opacity > 0.5 && __in(a)) : []);
  window.__people = () => PEOPLE.flatMap(__seen);
  window.__frame = (img) => {
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__af = (a) => __frame(a.querySelector("img.st"));
  window.__facing = (a) => (/scaleX\(-1\)/.test(a.fl.style.transform) ? -1 : 1);
  window.__gate = () => __frame(__q("[data-gate] img")[0]);
  window.__pots = () => __q("[data-pot]").map((e) => ({ x: __rect(e).left, look: __frame(e.querySelector("img")) % 3, turn: +e.dataset.turn, frame: __frame(e.querySelector("img")) }));
  window.__candles = () => __q("[data-candle]").length;
  window.__gateMid = () => { const r = __rect(__q("[data-gate]")[0]); return (r.left + r.right) / 2; };
  // every person's opacity, in the page: whole, or not there
  window.__pale = () => PEOPLE.flatMap(__all).map((a) => +getComputedStyle(a).opacity).filter((o) => o > 0.02 && o < 0.98);
  // The skin next to the foot of an umbrella's shaft: how many px of a hand
  // (the body's frame and the arms over it) lie at its last 14 px.
  window.__grip = (a) => {
    const u = a.querySelector('[data-look="umbrella"]'), arms = a.querySelector('[data-look="arms"]');
    if (!u || u.style.visibility === "hidden" || [...a.querySelectorAll("img")].some((i) => !i.complete)) return null;
    const c = document.createElement("canvas"), g = c.getContext("2d"), w = a.offsetWidth, h = a.offsetHeight;
    c.width = w; c.height = h;
    g.imageSmoothingEnabled = false;
    const st = a.querySelector("img.st");
    g.drawImage(st, -__af(a) * w, 0, st.width, st.height);
    if (arms) {
      const box = document.createElement("canvas"), f = arms.querySelector("img");
      box.width = arms.offsetWidth; box.height = arms.offsetHeight;
      const b = box.getContext("2d");
      b.imageSmoothingEnabled = false;
      b.drawImage(f, -__frame(f) * arms.offsetWidth, 0, f.width, f.height);
      g.drawImage(box, arms.offsetLeft, arms.offsetTop);
    }
    const x = u.offsetLeft + 18, y = u.offsetTop + u.height, px = g.getImageData(x - 4, y - 14, 10, 14).data;
    let n = 0;
    for (let i = 0; i < px.length; i += 4) if (px[i] === 243 && px[i + 1] === 195 && px[i + 2] === 156 && px[i + 3]) n++;
    return n;
  };
  window.__grips = () => __people().map(__grip).filter((n) => n != null);
  // whose umbrella is over x (a shown one's canopy, px to spare on each side)
  window.__under = (x) => __people().filter((a) => { const u = a.querySelector('[data-look="umbrella"]'); if (!u || u.style.visibility === "hidden") return false; const r = __rect(u); return x >= r.left + 2 && x <= r.right - 2; }).map((a) => a.dataset.sfActor);
}, PEOPLE);
const opts = (wx, extra = {}) => ({ mode: "window", cfg: cfg(wx), timeout: 90000, ...extra });
const watch = (p, fn, ms) => p.evaluate(async ({ fn, ms }) => {
  const f = new Function(`return (${fn})`)(), out = [];
  for (let t = 0; t < ms; t += 100) { out.push(f()); await new Promise((r) => setTimeout(r, 100)); }
  return out;
}, { fn: fn.toString(), ms });

// Everyone leaves, from now on: at every moment each is whole or not there,
// and is last seen by the pillar at that end, cut at its inner edge.
const __clear = () => {
  const g = __rect(__q("[data-gate]")[0]), at = __dir() > 0 ? g.left + 6 : g.right - 6; // the pillar's middle
  return __people().every((a) => Math.abs(__mid(a) - at) >= 12);
};
async function leavesWhole(p, end) {
  const r = await p.evaluate(async (end) => {
    const last = {}, pale = [], edges = __edges(), at = end === "gate" ? __dir() : -__dir();
    // the still window the people are seen through is cut at the two pillars
    const view = getComputedStyle(__people()[0].closest("[data-sf-view]")).clipPath.match(/-?[\d.]+px/g).map(parseFloat).filter((v, i) => i % 2 === 0);
    for (let t = 0; t < 30000; t += 50) {
      const all = __people();
      if (!all.length) break;
      pale.push(...__pale());
      for (const a of all) last[a.dataset.sfActor] = Math.abs(__mid(a) - (at > 0 ? edges[1] : edges[0]));
      await new Promise((res) => setTimeout(res, 50));
    }
    return { last, pale, view: [Math.min(...view), Math.max(...view)], edges, left: __people().length };
  }, end);
  assert.equal(r.left, 0, "all gone");
  assert.deepEqual(r.pale, [], "nobody is ever see-through");
  for (const [who, d] of Object.entries(r.last)) assert.ok(d < 12, `${who} is last seen ${d} px from the pillar`);
  for (const i of [0, 1]) assert.ok(Math.abs(r.view[i] - r.edges[i]) <= 1, `seen between ${r.view}, the pillars at ${r.edges}`);
}

describe("La Toussaint", () => {
  h.test("morning: a family of four walks along the wall with pots, towards the gate, and goes in", async (p) => {
    await install(p);
    await until(p, () => !!__box() && __gate() === 2, null, 15000);
    await until(p, () => __people().length === 4, null, 30000);
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="pot"]'))), "each carries a pot");
    assert.ok(await p.evaluate(() => __people().every((a) => !a.querySelector('[data-look="umbrella"]') && !a.querySelector(".glow"))));
    // the feet on the card the wall stands on, and each nearer the gate
    const from = await p.evaluate(() => __all("woman").map((a) => [__mid(a), __rect(a).bottom, __gateMid(), __rect(__box()).bottom])[0]);
    assert.ok(Math.abs(from[1] - from[3]) <= 6, `feet ${from[1]} at the wall's foot ${from[3]}`);
    await p.waitForTimeout(1500);
    const to = await p.evaluate(() => __mid(__all("woman")[0]));
    assert.ok(Math.abs(to - from[2]) < Math.abs(from[0] - from[2]) - 15, `${from[0]} to ${to}, gate ${from[2]}`);
    assert.equal(await p.evaluate(() => __candles()), 0);
    // through the gateway: a little up the picture, and behind the far leaf
    const foot = await p.evaluate(() => __rect(__box()).bottom);
    await until(p, () => __people().some((a) => __dir() * (__mid(a) - __gateMid()) > 4), null, 20000);
    const thro = await p.evaluate(() => {
      const a = __people().find((q) => __dir() * (__mid(q) - __gateMid()) > 4), leaf = document.querySelector("#skyfolk-show [data-sf-far]");
      const g = __rect(__q("[data-gate]")[0]), l = __rect(leaf);
      return { up: __rect(a).bottom, over: leaf.parentElement === a.parentElement && (+getComputedStyle(leaf).zIndex || 0) > (+getComputedStyle(a).zIndex || 0), off: __dir() > 0 ? g.right - 12 - l.right : l.left - g.left - 12, bars: __frame(leaf.querySelector("img")) === __gate() };
    });
    assert.ok(foot - thro.up >= 3 && foot - thro.up <= 5, `${foot - thro.up} px further off`);
    assert.deepEqual([thro.over, Math.round(thro.off), thro.bars], [true, 0, true], "behind the gate's own far leaf");
    // in at the gate, whole to the last, the oldest one last
    await leavesWhole(p, "gate");
  }, opts({ condition: "cloudy", phase: "morning", rising: true }));

  h.test("dawn: the older woman and a man, with pots", async (p) => {
    await install(p);
    const pale = await p.evaluate(async () => { const out = []; for (let t = 0; t < 30000 && !(__seen("elder").length && __seen("man").length); t += 50) { out.push(...__pale()); await new Promise((r) => setTimeout(r, 50)); } return out; });
    assert.deepEqual(pale, [], "they come whole, from behind the pillar");
    await until(p, () => __seen("elder").length === 1 && __seen("man").length === 1, null, 5000);
    assert.equal(await p.evaluate(() => __all("child").length + __all("woman").length), 0);
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="pot"]'))));
  }, opts({ condition: "partlycloudy", phase: "dawn", rising: true }));

  // The pot from her arms to the ground, and round: its three pictures in
  // order, her hand on it meanwhile. n: the place it is set in.
  const setsDown = async (p, n) => {
    await until(p, (n) => !!__box() && __pots().length === n, n, 30000);
    await until(p, () => __seen("woman").some((a) => __af(a) === 15), null, 40000);
    const held = await p.evaluate(() => { const a = __all("woman")[0]; return !!a.querySelector('[data-look="pot"]') && !a.querySelector('[data-look="arms"]'); });
    assert.ok(held, "still in her hands as she kneels");
    const seen = await p.evaluate(async (n) => {
      const out = [];
      for (let t = 0; t < 9000; t += 40) {
        const q = __pots()[n], w = __all("woman")[0];
        if (q && w && (!out.length || out.at(-1)[0] !== q.turn || out.at(-1)[1] !== __af(w))) out.push([q.turn, __af(w), q.frame, !!w.querySelector('[data-look="pot"]')]);
        if (w && __af(w) === 7) break;
        await new Promise((r) => setTimeout(r, 40));
      }
      return out;
    }, n);
    assert.deepEqual(seen.map((q) => q[0]).filter((t, i, l) => t !== l[i - 1]), [2, 1, 0], "from its side, half round, facing the path");
    assert.equal(new Set(seen.map((q) => q[2])).size, 3, "three pictures");
    assert.ok(seen.every((q) => !q[3]), "out of her arms");
    assert.ok(seen.some((q) => q[0] === 1 && q[1] === 16), "her hand on it as it turns");
  };

  h.test("afternoon: she kneels and sets the pot down, turns it to the path; they stand with bowed heads, go in; the next time it stands there already", async (p) => {
    await install(p);
    await setsDown(p, 3);
    await until(p, () => ["woman", "man", "child"].every((n) => __seen(n).some((a) => __af(a) === 7)), null, 15000);
    assert.ok(await p.evaluate(__clear), "nobody stands on the gate's near pillar");
    // they stand beside one another, not on one spot
    const x = await p.evaluate(() => __people().map(__mid).sort((a, b) => a - b));
    for (let i = 1; i < x.length; i++) assert.ok(x[i] - x[i - 1] >= 18, `${x}`);
    await leavesWhole(p, "gate");
    // the pot stays, facing; she comes again with nothing in her arms
    await until(p, () => __seen("woman").length === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => [__pots().length, __pots()[3].turn, !!__all("woman")[0].querySelector('[data-look="pot"]')]), [4, 0, false]);
    await until(p, () => __seen("woman").some((a) => __af(a) === 7), null, 20000);
    assert.equal(await p.evaluate(() => __pots().length), 4);
  }, opts({ condition: "cloudy", phase: "afternoon", rising: false }, { timeout: 120000 }));

  h.test("dusk: a hand round the unlit candle, then round the flame; the others look on; the candle stays, lit and still, and they go in", async (p) => {
    await install(p);
    await until(p, () => !!__box() && __candles() === 0, null, 15000);
    await until(p, () => __seen("woman").some((a) => __af(a) === 17), null, 40000);
    // both others face her
    const looks = await p.evaluate(() => ["man", "child"].map((n) => { const a = __seen(n)[0], w = __seen("woman")[0]; return a && Math.sign(__mid(w) - __mid(a)) === __facing(a); }));
    assert.deepEqual(looks, [true, true], "they face her");
    assert.ok(await p.evaluate(__clear), "nobody stands on the gate's near pillar");
    await until(p, () => __seen("woman").some((a) => __af(a) === 18), null, 10000);
    // the light in her hands: up once, then still, and there to be seen for 5 s
    const hand = await p.evaluate(async () => {
      const out = [], t0 = performance.now(), w = __seen("woman")[0];
      while (__af(w) === 18) {
        const g = w.querySelector("[data-light]"), s = g && getComputedStyle(g);
        if (s) out.push([performance.now() - t0, +s.opacity, s.animationName, __rect(g).width]);
        await new Promise((r) => setTimeout(r, 50));
      }
      return { ms: performance.now() - t0, out };
    });
    assert.ok(hand.ms > 5000, `sheltered for ${Math.round(hand.ms)} ms`);
    for (let i = 1; i < hand.out.length; i++) assert.ok(hand.out[i][1] >= hand.out[i - 1][1], "it never dims");
    assert.deepEqual([...new Set(hand.out.filter((q) => q[0] > 1400).map((q) => q.slice(1).join(" ")))], ["1 none 36"], "and holds still");
    await until(p, () => __candles() === 1, null, 15000);
    const o = await watch(p, () => __q("[data-light]").map((e) => `${getComputedStyle(e).opacity} ${getComputedStyle(e).animationName} ${__rect(e).width}`).join(), 3000);
    assert.equal(new Set(o).size, 1, "the light does not flicker");
    assert.match(o[0], / none 36$/);
    // she stands up clear of it: the candle stays in view
    assert.ok(await p.evaluate(() => Math.abs(__mid(__seen("woman")[0]) - __mid(__q("[data-candle]")[0])) >= 14));
    // the candle is in front of the wall, among the pots, short of the gate
    const at = await p.evaluate(() => [__mid(__q("[data-candle]")[0]), __gateMid(), __rect(__box()).left, __rect(__box()).right]);
    assert.ok(at[0] > at[2] && at[0] < at[3]);
    assert.ok(Math.abs(at[0] - at[1]) > 40, "clear of the gate");
    await leavesWhole(p, "gate");
    // the next time the first still burns, and a second is lit beside it
    await until(p, () => __seen("woman").some((a) => __af(a) === 17), null, 40000);
    assert.equal(await p.evaluate(() => __candles()), 1);
    await until(p, () => __candles() === 2, null, 15000);
  }, opts({ condition: "cloudy", phase: "dusk", rising: false }, { timeout: 120000 }));

  h.test("fog at dusk: the candle's light is wider", async (p) => {
    await install(p);
    await until(p, () => __candles() === 1, null, 60000);
    assert.equal(await p.evaluate(() => __rect(__q("[data-light]")[0]).width), 52);
  }, opts({ condition: "fog", phase: "dusk", rising: false }));

  h.test("windy dusk: both hands round the flame", async (p) => {
    await install(p);
    await until(p, () => __seen("woman").some((a) => __af(a) === 19), null, 40000);
    assert.equal(await p.evaluate(() => __seen("woman").some((a) => __af(a) === 18)), false);
  }, opts({ condition: "windy", phase: "dusk", rising: false }));

  h.test("evening: two come and stand together by three steady candles, without pots, and walk away apart, the older woman ahead", async (p) => {
    await install(p);
    await until(p, () => __candles() === 3, null, 15000);
    await until(p, () => __people().length === 2 && __people().every((a) => __af(a) === 7), null, 40000);
    assert.ok(await p.evaluate(() => __people().every((a) => !a.querySelector('[data-look="pot"]') && __facing(a) === -__dir())), "towards the flowers");
    const [a, b] = await p.evaluate(() => __people().map(__mid));
    assert.ok(Math.abs(a - b) >= 16 && Math.abs(a - b) <= 40, `together: ${a} ${b}`);
    await until(p, () => __people().some((q) => __af(q) < 4), null, 20000);
    const gap = p.evaluate(async () => {
      const out = [];
      for (let t = 0; t < 20000 && __people().length === 2; t += 50) { out.push(__dir() * (__mid(__all("man")[0]) - __mid(__all("elder")[0]))); await new Promise((r) => setTimeout(r, 50)); }
      return out;
    });
    await leavesWhole(p, "wall");
    assert.ok((await gap).every((d) => d >= 22), `two people, not one: ${Math.min(...await gap)} px`);
  }, opts({ condition: "clear-night", phase: "night", rising: false }));

  h.test("the small hours: the gate shut, the flowers and two lights, nobody", async (p) => {
    await install(p);
    await until(p, () => __gate() === 0 && __candles() === 2 && __pots().length === 4, null, 15000);
    const n = await watch(p, () => __people().length, 8000);
    assert.equal(Math.max(...n), 0);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("rain in the morning: an umbrella in everyone's hand, the pot in the other arm; still nobody hurries or slips", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 3, null, 30000);
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="umbrella"]') && a.querySelector('[data-look="pot"]'))));
    const f = await watch(p, () => [__people().map(__af), __grips()], 8000);
    assert.ok(f.flatMap((q) => q[0]).every((k) => k !== 4 && k !== 5), "no jump, no slip");
    assert.ok(f.every((q) => q[1].every((n) => n >= 8)), `a hand at each shaft: ${f.map((q) => q[1].join(" ")).join(", ")}`);
  }, opts({ condition: "rainy", phase: "morning", rising: true }));

  for (const [phase, condition, frames] of [["afternoon", "rainy", [15, 16]], ["dusk", "lightning-rainy", [17, 19]]]) h.test(`${condition}, ${phase}: every umbrella in a hand; kneeling, she has none and the man holds his over her`, async (p) => {
    await install(p);
    await until(p, () => __people().length >= 2, null, 30000);
    const r = await p.evaluate(async (frames) => {
      const grips = [], over = [], own = [], top = [], piers = Math.max(...["[data-pier]", "[data-gate]"].map((s) => __rect(__q(s)[0]).top));
      for (let t = 0; t < 30000 && __people().length; t += 80) {
        for (const a of __people()) if (__grip(a) != null) grips.push([__grip(a), a.dataset.sfActor, __af(a)]);
        for (const u of document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')) if (u.style.visibility !== "hidden" && __people().includes(u.closest("[data-sf-actor]"))) top.push(__rect(u).top + 2 - piers); // 2: its clear border
        const w = __seen("woman")[0];
        // her head: 5 px to her front from the middle of her frame
        if (w && frames.includes(__af(w))) { over.push(__under(__mid(w) - 4 * __dir()).includes("man")); own.push(__grip(w) !== null); }
        await new Promise((res) => setTimeout(res, 80));
      }
      return { low: grips.sort((a, b) => a[0] - b[0])[0], n: grips.length, over, own, top: Math.min(...top) };
    }, frames);
    assert.ok(r.n > 100 && r.low[0] >= 8, `a hand at every shaft: ${r.low}`);
    assert.ok(r.over.length > 10 && r.over.every(Boolean), "his umbrella over her head");
    assert.ok(!r.own.some(Boolean), "hers is put away");
    assert.ok(r.top >= -1, `no umbrella above the pillars, cut in the open air: ${r.top}`);
  }, opts({ condition, phase, rising: false }));

  h.test("storm: three people, not four", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3, null, 30000);
    assert.equal(await p.evaluate(() => __all("man").length), 0);
  }, opts({ condition: "lightning-rainy", phase: "morning", rising: true }));

  h.test("exceptional weather: three people with pots, no umbrellas, at the same slow walk", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__all("man").length, document.querySelectorAll('#skyfolk-show [data-look="umbrella"], #skyfolk-show [data-sf-actor] .glow').length, __people().every((a) => !!a.querySelector('[data-look="pot"]'))]), [0, 0, true]);
    const v = await p.evaluate(async () => { const a = __all("elder")[0], x = __mid(a), t = performance.now(); await new Promise((r) => setTimeout(r, 1500)); return (1000 * Math.abs(__mid(a) - x)) / (performance.now() - t); });
    assert.ok(v > 15 && v < 30, `${v} px/s`);
  }, opts({ condition: "exceptional", phase: "morning", rising: true }));

  // A scroll, a dialog, a resize: whoever is there fades in place. Every
  // frame until they are gone: no one a pixel higher (or moved) than when it
  // began, and gone within 600 ms.
  const FADES = [
    ["a scroll while she shelters the flame", "dusk", () => __seen("woman").some((a) => __af(a) === 18), () => T.scrollBy(30)],
    ["a dialog as they walk along the wall", "morning", () => __people().length >= 2, () => { wb.dispatchEvent(new CustomEvent("hass-more-info", { bubbles: true, composed: true, detail: { entityId: "weather.home" } })); }],
    ["a resize as she turns the pot", "afternoon", () => __seen("woman").some((a) => __af(a) === 16), () => { window.dispatchEvent(new Event("resize")); }],
  ];
  for (const [what, phase, when, act] of FADES) h.test(`${what}: everyone fades where they are, nobody rises`, async (p) => {
    await install(p);
    await until(p, when, null, 40000);
    const r = await p.evaluate(async (act) => {
      const all = __people(), box = (a) => { const q = __rect(a); return [q.left, q.top]; }, out = all.map(() => []);
      const got = new Function(`return (${act})()`)(), t0 = performance.now();
      const from = all.map(box);
      let gone = null;
      while (performance.now() - t0 < 1500 && gone === null) {
        all.forEach((a, i) => { if (a.isConnected) { const q = box(a); out[i].push([q[0] - from[i][0], q[1] - from[i][1], +getComputedStyle(a).opacity]); } });
        if (all.every((a) => !a.isConnected || +getComputedStyle(a).opacity < 0.05)) gone = performance.now() - t0;
        await new Promise((res) => requestAnimationFrame(res));
      }
      await got;
      return { n: all.length, out, gone };
    }, act.toString());
    assert.ok(r.n >= 2 && r.gone !== null && r.gone < 600, `${r.n} people, gone after ${r.gone} ms`);
    for (const o of r.out) {
      assert.ok(o.length > 3 && o.some((q) => q[2] > 0.1 && q[2] < 0.9), "a fade, not a cut");
      assert.ok(o.every((q) => Math.abs(q[0]) <= 1), `moved: ${o.map((q) => q[0].toFixed(1))}`);
      assert.ok(o.every((q) => Math.abs(q[1]) <= 0.5), `rose: ${o.map((q) => q[1].toFixed(1))}`);
    }
    await until(p, () => document.querySelectorAll("#skyfolk-show [data-sf-far]").length <= 1, null, 5000);
  }, opts({ condition: "cloudy", phase, rising: phase === "morning" }));

  h.test("snow: the flowers rimed, snow on heads", async (p) => {
    await install(p);
    await until(p, () => __pots().length >= 1 && __pots().every((q) => q.look === 2), null, 15000);
    await until(p, () => __people().length >= 1, null, 30000);
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="snow"]'))));
  }, opts({ condition: "snowy", phase: "morning", rising: true, temperature: -2 }));

  h.test("frost: the flowers rimed, breath and no slip", async (p) => {
    await install(p);
    await until(p, () => __pots().length >= 1 && __pots().every((q) => q.look === 1), null, 15000);
    await until(p, () => __people().length >= 1, null, 30000);
    await until(p, () => !!document.querySelector("#skyfolk-show .pt"), null, 15000);
    const f = await watch(p, () => __people().map(__af), 6000);
    assert.ok(f.flat().every((k) => k !== 4 && k !== 5));
  }, opts({ condition: "sunny", phase: "morning", rising: true, temperature: -3 }));

  h.test("heat: the same plain figures, no sunglasses, no sweat", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => __pots().map((q) => q.look)), [0, 0]);
    const bad = await watch(p, () => document.querySelectorAll('#skyfolk-show [data-look="shades"], #skyfolk-show .pt').length, 6000);
    assert.ok(bad.every((n) => n === 0));
  }, opts({ condition: "sunny", phase: "morning", rising: true, temperature: 34 }));

  h.test("a 390 px phone: three people, the wall on one card and on the screen", async (p) => {
    await install(p);
    await until(p, () => __people().length === 3, null, 30000);
    const r = await p.evaluate(() => [__rect(__box()).left, __rect(__box()).right, innerWidth, __all("man").length]);
    assert.ok(r[0] >= 0 && r[1] <= r[2], `${r}`);
    assert.equal(r[3], 0);
  }, opts({ condition: "cloudy", phase: "morning", rising: true }, { viewport: PHONE }));

  h.test("a phone at dusk and in the afternoon: the candle lit, the pot set down", async (p) => {
    await install(p);
    await until(p, () => __seen("woman").some((a) => __af(a) === 18), null, 40000);
    await until(p, () => __candles() === 1, null, 15000);
    await p.evaluate(() => wb.setPreview({ condition: "cloudy", phase: "afternoon", rising: false }));
    await setsDown(p, 3);
  }, opts({ condition: "cloudy", phase: "dusk", rising: false }, { viewport: PHONE, timeout: 120000 }));

  h.test("tiles in two columns on a phone: a short wall with its gate on one tile; the pot set down and turned; two go in at the gate", async (p) => {
    await install(p);
    await until(p, () => !!T.decor("gate")[0] && __gate() === 2, null, 15000);
    const r = await p.evaluate(() => { const b = __rect(__box()); return [b.left, b.right, b.width, __q("[data-pier]").length, innerWidth]; });
    assert.ok(r[2] >= 130 && r[2] < 172 && r[3] === 1 && r[0] >= 0 && r[1] <= r[4], `${r}`);
    await setsDown(p, 1);
    await until(p, () => __people().length === 2 && __people().every((a) => __af(a) === 7), null, 15000);
    await leavesWhole(p, "gate");
  }, opts({ condition: "cloudy", phase: "afternoon", rising: false }, { viewport: PHONE, query: { stack: "0", cols: "2" } }));

  h.test("no cards: the wall and the gate at the bottom of the screen; the family goes in there", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 3, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("gate").length), 0);
    assert.ok(await p.evaluate(() => Math.abs(__rect(__box()).bottom - innerHeight) <= 1 && __gate() === 2));
    assert.ok(await p.evaluate(() => __people().every((a) => a.querySelector('[data-look="pot"]') && Math.abs(__rect(a).bottom - innerHeight) <= 8)));
    await leavesWhole(p, "gate");
  }, opts({ condition: "cloudy", phase: "morning", rising: true }, { query: { tiles: "0", stack: "0" } }));

  h.test("no cards, a phone turned round: the wall and the people stay together at the bottom", async (p) => {
    await install(p);
    await until(p, () => __people().length >= 2, null, 30000);
    await p.setViewportSize({ width: 800, height: 390 });
    await p.waitForTimeout(800);
    const r = await p.evaluate(() => [__rect(__box()).bottom, innerHeight, __people().map((a) => __rect(a).bottom)]);
    assert.ok(Math.abs(r[0] - r[1]) <= 1 && r[2].length >= 1 && r[2].every((y) => Math.abs(y - r[1]) <= 8), JSON.stringify(r));
  }, opts({ condition: "cloudy", phase: "morning", rising: true }, { viewport: PHONE, query: { tiles: "0", stack: "0" } }));

  h.test("no cards in the small hours: the flowers and two lights at the bottom, the gate shut", async (p) => {
    await install(p);
    await until(p, () => !!__box() && __candles() === 2 && __gate() === 0 && __pots().length === 4, null, 20000);
    assert.equal(await p.evaluate(() => __people().length), 0);
  }, opts({ condition: "clear-night", phase: "night", rising: true }, { query: { tiles: "0", stack: "0" } }));

  // Scrolled until the card with the wall is above the screen: the wall
  // stands again, on another card, with what was set down on it.
  const scrollsAway = async (p) => {
    await p.evaluate(async () => { window.__was = __box(); await T.scrollBy(Math.round(__rect(__was).bottom + 40)); });
    // a box drawn anew, whole on the screen (never the old one still fading)
    await until(p, () => { const b = T.decor("gate")[0], r = b && b !== __was && __rect(b); return !!r && r.top >= 0 && r.bottom <= innerHeight && T.capOpacity() > 0.99; }, null, 20000);
  };
  h.test("scrolled away in the afternoon: the wall comes back on another card, the pot set down still there, and the people with it", async (p) => {
    await install(p);
    await until(p, () => __pots().length === 4 && __pots()[3].turn === 0, null, 40000);
    await scrollsAway(p);
    // fewer pots on a narrow card, the one set down (the fifth colour, facing) always the last
    const pots = await p.evaluate(() => [__pots().length, __rect(__box()).width < 172 ? 2 : 4, __pots().at(-1).frame]);
    assert.deepEqual(pots.slice(1), [pots[0], 36], "the pot set down is still there");
    await until(p, () => __people().length >= 2, null, 30000);
    assert.ok(await p.evaluate(() => __people().every((a) => Math.abs(__rect(a).bottom - __rect(__box()).bottom) <= 6)), "they walk by the wall");
  }, opts({ condition: "cloudy", phase: "afternoon", rising: false }, { query: { sections: "4", tiles: "60" }, timeout: 120000 }));

  h.test("scrolled away in the small hours: the flowers and the lights come back", async (p) => {
    await install(p);
    await until(p, () => __candles() === 2, null, 15000);
    await scrollsAway(p);
    assert.deepEqual(await p.evaluate(() => [__candles(), __gate(), __pots().length === (__rect(__box()).width < 172 ? 2 : 4)]), [2, 0, true]);
  }, opts({ condition: "clear-night", phase: "night", rising: true }, { query: { sections: "4", tiles: "60" } }));

  for (const date of ["2027-11-01", "2027-11-02"]) h.test(`on its real date, switched on: ${date} plays it`, async (p) => {
    await install(p);
    await until(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "toussaint-fr") && !!__box(); }, null, 20000);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  for (const date of ["2027-10-31", "2027-11-03"]) h.test(`${date} plays nothing of it`, async (p) => {
    const hit = await p.evaluate(async () => {
      for (let t = 0; t < 6000; t += 100) {
        const run = sfTest.SHOW.run;
        if ((run && run.ctx && run.ctx().season === "toussaint-fr") || document.querySelector('#skyfolk-show [data-sf-actor="woman"]')) return true;
        await new Promise((res) => setTimeout(res, 100));
      }
      return false;
    });
    assert.equal(hit, false);
  }, { mode: "window", cfg: { ...ON, preview: { date, condition: "cloudy", phase: "morning" } }, timeout: 60000 });
});

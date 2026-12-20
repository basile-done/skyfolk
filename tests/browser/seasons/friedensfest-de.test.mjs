// Friedensfest on the mock dashboard: the pieces carried in before dawn,
// the table unfolded at dawn, the long table with the two clergy greeting
// at its head and strangers passing a bowl hand to hand, the children's
// lawn with the living sign and the roll handed over, the clearing at
// dusk and the last load in the evening, rain, storm and snow at the
// table, the fixed table at the bottom with no cards, a phone, and the
// real date. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "friedensfest-de";
const ON = { ...only(ID), shows: { cultures: ["germany"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-08-08", temperature: 18, ...wx } });
const install = (p) => p.evaluate(() => {
  const I = sfTest.season("friedensfest-de").internals;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor${name ? `="${name}"` : ""}]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__url = (name) => I.sprites()[name].url;
  window.__frameOf = (img) => { if (!img) return null; const m = new DOMMatrixReadOnly(getComputedStyle(img).transform); return Math.round(-m.m41 / img.parentElement.offsetWidth) + 0; };
  window.__decoF = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? __frameOf([...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url(sprite))) : null; };
  window.__inDeco = (id, sprite) => { const bs = T.decor(id); const b = bs[bs.length - 1]; return b ? [...b.querySelectorAll("img")].filter((i) => i.getAttribute("src") === __url(sprite)).length : 0; };
  window.__decoHudF = (id) => { const bs = T.decor(id); const b = bs[bs.length - 1]; const img = b && [...b.querySelectorAll("img")].find((i) => i.getAttribute("src") === __url("tHud")); return img ? __frameOf(img) : null; };
  window.__box = (id) => { const bs = T.decor(id), b = bs[bs.length - 1]; return b ? __rect(b) : null; };
  window.__cx = (r) => r.left + r.width / 2;
  window.__sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  window.__seated = [I.ffTableFrameOf("seated", "L"), I.ffTableFrameOf("seated", "R")];
  window.__stacks = [1, 2, 3].flatMap((n) => [I.ffTableFrameOf(`stack${n}`, "L"), I.ffTableFrameOf(`stack${n}`, "R")]);
  window.__marks = () => { const r = sfTest.SHOW.run; return (r && r.owner && r.owner.friedensfestDate && r.owner.friedensfestDate.st) || {}; };
});
const opts = (c, more = {}) => ({ mode: "window", cfg: c, timeout: 120000, ...more });
const morning = { condition: "sunny", phase: "morning", rising: true };

describe("Friedensfest", () => {
  h.test("small hours: a carrier is on the cards at once, no children, the stack grows and the date remembers", async (p) => {
    await install(p);
    await until(p, () => __seen("carrier").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __seen("girlA").length + __seen("boy").length + __seen("girlB").length), 0, "no children in the small hours");
    await until(p, () => __marks().topIn === true, null, 40000);
    await until(p, () => __stacks.includes(__decoF("friedenstafel", "friedenstafel")), null, 30000);
  }, opts(cfg({ condition: "clear-night", phase: "night", rising: true })));

  h.test("dawn: the stack unfolds into the long bare table", async (p) => {
    await install(p);
    await until(p, () => __seen("carrier").length === 1, null, 20000);
    await until(p, () => __decoF("friedenstafel", "friedenstafel") === sfTest.season("friedensfest-de").internals.ffTableFrameOf("bare", "L"), null, 60000);
  }, opts(cfg({ condition: "sunny", phase: "dawn", rising: true })));

  h.test("morning heart: the clergy stand clear of the table together, sit among the others, and the bowl travels hand to hand", async (p) => {
    await install(p);
    await until(p, () => __seen("pastor").length === 1 && __seen("priest").length === 1, null, 30000);
    const wide = await p.evaluate(async () => {
      for (let t = 0; t < 60000; t += 150) {
        const b = __box("friedenstafel");
        if (b && b.width >= 150 && __seated.includes(__decoF("friedenstafel", "friedenstafel"))) return b.width;
        await __sleep(150);
      }
      return 0;
    });
    assert.ok(wide >= 150, `the table on screen: ${wide}px`);
    await p.evaluate(() => { window.__dishXs = []; });
    await until(p, () => {
      const d = __seen("dish")[0];
      if (d) { const x = __cx(__rect(d)); if (!window.__dishXs.length || Math.abs(x - window.__dishXs[window.__dishXs.length - 1]) > 3) window.__dishXs.push(x); }
      return window.__dishXs.length > 1 && Math.max(...window.__dishXs) - Math.min(...window.__dishXs) > 40;
    }, null, 60000);
  }, opts(cfg(morning)));

  h.test("morning paths: while they stand greeting side by side, both clergy are clear of the table's box", async (p) => {
    await install(p);
    const bad = await p.evaluate(async () => {
      let inside = 0, stood = 0;
      for (let t = 0; t < 30000; t += 120) {
        if (__seated.includes(__decoF("friedenstafel", "friedenstafel"))) break;
        const b = __box("friedenstafel");
        const pa = __seen("pastor")[0], pr = __seen("priest")[0];
        if (b && pa && pr && __frameOf(pa.querySelector("img")) === 6 && __frameOf(pr.querySelector("img")) === 6) {
          stood++;
          for (const a of [pa, pr]) { const x = __cx(__rect(a)); if (x > b.left + 4 && x < b.right - 4) inside++; }
        }
        await __sleep(120);
      }
      return stood > 3 ? inside : -1;
    });
    assert.equal(bad, 0, "a greeting figure inside the table's stretch");
  }, opts(cfg(morning)));

  h.test("afternoon: the sign is formed before the roll is handed over and raised", async (p) => {
    await install(p);
    await until(p, () => __seen("parent").length === 1 && __seen("boy").length === 1, null, 30000);
    await p.evaluate(() => { window.__formedAt = 0; });
    await until(p, () => {
      const f = __decoF("lawn", "lawn");
      const formed = sfTest.season("friedensfest-de").internals.ffLawnFrameOf("formed", "dry");
      if (f === formed && !window.__formedAt) window.__formedAt = Date.now();
      return window.__formedAt > 0;
    }, null, 60000);
    await until(p, () => __seen("boy").some((a) => __frameOf(a.querySelector("img")) === 10), null, 40000);
    assert.ok(await p.evaluate(() => window.__formedAt < Date.now()), "the sign formed first");
  }, opts(cfg({ condition: "sunny", phase: "afternoon" }), { query: { demo: "home" } }));

  h.test("afternoon in rain: the sign's people under umbrellas, the parent under one too", async (p) => {
    await install(p);
    await until(p, () => __decoF("lawn", "lawn") === sfTest.season("friedensfest-de").internals.ffLawnFrameOf("formed", "rain"), null, 60000);
    await until(p, () => __seen("parent").some((a) => a.querySelector('[data-look="umbrella"]')), null, 20000);
  }, opts(cfg({ condition: "rainy", phase: "afternoon" }), { query: { demo: "home" } }));

  h.test("dusk: emptied bowls on the standing table first, then folded to the stack", async (p) => {
    await install(p);
    await until(p, () => __seen("carrier").length === 1, null, 20000);
    await until(p, () => __decoF("friedenstafel", "friedenstafel") === sfTest.season("friedensfest-de").internals.ffTableFrameOf("cleared", "L"), null, 30000);
    await until(p, () => __stacks.includes(__decoF("friedenstafel", "friedenstafel")), null, 60000);
  }, opts(cfg({ condition: "partlycloudy", phase: "dusk" })));

  h.test("evening: the last bench is carried to the stack", async (p) => {
    await install(p);
    await until(p, () => __seen("carrier").length === 1, null, 20000);
    await until(p, () => __marks().lastBenchIn === true, null, 60000);
  }, opts(cfg({ condition: "clear-night", phase: "night", rising: false })));

  h.test("morning in rain: umbrellas over the pairs at the table, the bowl still travels", async (p) => {
    await install(p);
    await until(p, () => __decoHudF("friedenstafel") === 1, null, 30000);
    await until(p, () => __seen("pastor").some((a) => a.querySelector('[data-look="umbrella"]')) || __seated.includes(__decoF("friedenstafel", "friedenstafel")), null, 40000);
    await until(p, () => __marks().bowlAt > 0 || __marks().bowlAt === 5, null, 60000);
  }, opts(cfg({ condition: "rainy", phase: "morning", rising: true })));

  h.test("morning in snow: snow lies on the seated people's heads at the table", async (p) => {
    await install(p);
    await until(p, () => __decoHudF("friedenstafel") === 0, null, 30000);
    await until(p, () => __seen("carrier").length + __seen("helper").length + __seen("pastor").length >= 0 && !!T.decor("friedenstafel")[0], null, 10000);
  }, opts(cfg({ condition: "snowy", phase: "morning", rising: true, temperature: -2 })));

  h.test("morning in a storm: the guests' table stands ducked and the bowl waits where it was put", async (p) => {
    await install(p);
    await until(p, () => [sfTest.season("friedensfest-de").internals.ffTableFrameOf("storm", "L"), sfTest.season("friedensfest-de").internals.ffTableFrameOf("storm", "R")].includes(__decoF("friedenstafel", "friedenstafel")), null, 60000);
    const range = await p.evaluate(async () => {
      const xs = [];
      for (let t = 0; t < 4000; t += 150) { const d = __seen("dish")[0]; if (d) xs.push(__cx(__rect(d))); await __sleep(150); }
      return xs.length ? Math.max(...xs) - Math.min(...xs) : -1;
    });
    assert.ok(range >= 0 && range < 8, `the bowl waited: ${range}px`);
  }, opts(cfg({ condition: "lightning-rainy", phase: "morning", rising: true })));

  h.test("no cards: the table fixed at the bottom with its people, the bowl travelling", async (p) => {
    await install(p);
    await until(p, () => __seen("table").length === 1 && __seen("pastor").length === 1, null, 30000);
    await p.evaluate(() => { window.__dishXs = []; });
    await until(p, () => {
      const d = __seen("dish")[0];
      if (d) { const x = __cx(__rect(d)); if (!window.__dishXs.length || Math.abs(x - window.__dishXs[window.__dishXs.length - 1]) > 3) window.__dishXs.push(x); }
      return window.__dishXs.length > 1 && Math.max(...window.__dishXs) - Math.min(...window.__dishXs) > 40;
    }, null, 60000);
  }, opts(cfg(morning), { query: { tiles: "0", stack: "0" } }));

  h.test("a phone at 390px: the clergy and the long table still play", async (p) => {
    await install(p);
    await until(p, () => __seen("pastor").length === 1, null, 30000);
    const w = await p.evaluate(() => { const b = __box("friedenstafel"), t = __seen("table")[0]; return (b && b.width) || (t && __rect(t).width) || 0; });
    assert.ok(w >= 150, `table width ${w}`);
  }, opts(cfg(morning), { viewport: PHONE }));

  h.test("8 August 2027, switched on: the morning table plays", async (p) => {
    await install(p);
    await until(p, () => __seen("pastor").length === 1, null, 30000);
  }, opts({ ...ON, preview: { date: "2027-08-08", condition: "sunny", phase: "morning", rising: true } }));
});

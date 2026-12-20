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
  window.__stacks = [0, 1, 2].flatMap((n) => [I.ffTableFrameOf(`stack${n}`, "L"), I.ffTableFrameOf(`stack${n}`, "R")]);
  window.__fixedW = () => { const el = document.querySelector("[data-ff-table]"); if (!el) return 0; const r = __rect(el); return +getComputedStyle(el).opacity > 0.5 && r.left < innerWidth && r.right > 0 ? r.width : 0; };
  window.__hudWanted = (stage, wet) => ["L", "R"].map((h) => I.ffOverlayOf(stage, wet, h));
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

  h.test("dawn: the bowls are laid at the table, from whichever end has a place", async (p) => {
    await install(p);
    await until(p, () => __marks().bowlsLaid === true, null, 60000);
    await until(p, () => [sfTest.season("friedensfest-de").internals.ffTableFrameOf("bareBowls", "L"), sfTest.season("friedensfest-de").internals.ffTableFrameOf("bareBowls", "R")].includes(__decoF("friedenstafel", "friedenstafel")), null, 30000);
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
      return window.__dishXs.length > 1 && Math.max(...window.__dishXs) - Math.min(...window.__dishXs) > 100;
    }, null, 90000);
  }, opts(cfg(morning)));

  h.test("morning paths: the clergy stand apart from each other and clear of the table, along the whole way", async (p) => {
    await install(p);
    const bad = await p.evaluate(async () => {
      let bad = 0, stood = 0, greeting = true;
      const overlap = (r, b) => r.left < b.right - 2 && r.right > b.left + 2 && r.top < b.bottom - 2 && r.bottom > b.top + 2;
      for (let t = 0; t < 45000; t += 120) {
        if (__seated.includes(__decoF("friedenstafel", "friedenstafel"))) break;
        const b = __box("friedenstafel") || (() => { const el = document.querySelector("[data-ff-table]"); return el ? __rect(el) : null; })();
        const pa = __seen("pastor")[0], pr = __seen("priest")[0];
        if (pa && pr) {
          const ra = __rect(pa), rr = __rect(pr), dist = Math.abs(__cx(ra) - __cx(rr));
          const paF = __frameOf(pa.querySelector("img")), prF = __frameOf(pr.querySelector("img"));
          if (stood > 0 && paF !== 6) greeting = false; // the pastor is on his way to his seat (the priest follows after)
          if (greeting && paF === 6 && prF === 6) {
            stood++;
            if (dist < 30) bad++;
            if (b && (overlap(ra, b) || overlap(rr, b))) bad++;
          } else if (dist < 18) bad++;
        }
        await __sleep(120);
      }
      return stood > 3 ? bad : -1;
    });
    assert.equal(bad, 0, "the clergy too close together, or standing inside the table, on their way to their places");
  }, opts(cfg(morning)));

  h.test("afternoon: the sign is formed before the roll is handed over and raised", async (p) => {
    await install(p);
    await p.evaluate(() => { window.__formedAt = 0; window.__rollAt = 0; });
    await until(p, () => {
      const I = sfTest.season("friedensfest-de").internals;
      if (!window.__formedAt && [I.ffLawnFrameOf("formed", "dry"), I.ffLawnFrameOf("wave", "dry")].includes(__decoF("lawn", "lawn"))) window.__formedAt = Date.now();
      if (!window.__rollAt && __seen("boy").some((a) => __frameOf(a.querySelector("img")) === 10)) window.__rollAt = Date.now();
      return window.__formedAt > 0 && window.__rollAt > 0;
    }, null, 90000);
    const times = await p.evaluate(() => [window.__formedAt, window.__rollAt]);
    assert.ok(times[0] && times[1] && times[0] < times[1], `the sign formed first (formed ${times[0]}, roll ${times[1]})`);
  }, opts(cfg({ condition: "sunny", phase: "afternoon" }), { query: { demo: "home" } }));

  h.test("afternoon in rain: the sign's people under umbrellas, the parent under one too", async (p) => {
    await install(p);
    await until(p, () => __decoF("lawn", "lawn") === sfTest.season("friedensfest-de").internals.ffLawnFrameOf("formed", "rain"), null, 60000);
    await until(p, () => __seen("parent").some((a) => a.querySelector('[data-look="umbrella"]')), null, 20000);
  }, opts(cfg({ condition: "rainy", phase: "afternoon" }), { query: { demo: "home" } }));

  h.test("dusk: the carrier comes with empty hands, takes the bowls away laden, then the table folds to the stack", async (p) => {
    await install(p);
    await p.evaluate(() => { window.__hands = { empty: false, laden: false }; });
    await until(p, () => __decoF("friedenstafel", "friedenstafel") === sfTest.season("friedensfest-de").internals.ffTableFrameOf("cleared", "L"), null, 30000);
    await until(p, () => {
      const c = __seen("carrier")[0];
      if (c) { const laden = !!c.querySelector('[data-look="prop"]'); if (laden) window.__hands.laden = true; else if (!__marks().bowlsIn) window.__hands.empty = true; }
      return __stacks.includes(__decoF("friedenstafel", "friedenstafel")) && window.__hands.empty && window.__hands.laden;
    }, null, 90000);
  }, opts(cfg({ condition: "partlycloudy", phase: "dusk" })));

  h.test("evening: the stack gets smaller with each load and the square ends empty", async (p) => {
    await install(p);
    await until(p, () => __seen("carrier").length === 1, null, 20000);
    await until(p, () => __marks().stackLeft === 0, null, 90000);
    await until(p, () => {
      const want = sfTest.season("friedensfest-de").internals.ffTableFrameOf("stack0", "L");
      if (__decoF("friedenstafel", "friedenstafel") === want) return true;
      const img = document.querySelector("[data-ff-table] img");
      return !!img && __frameOf(img) === want;
    }, null, 60000);
  }, opts(cfg({ condition: "clear-night", phase: "night", rising: false })));

  h.test("morning in rain: umbrellas over the pairs at the table, the bowl still travels", async (p) => {
    await install(p);
    await until(p, () => __hudWanted("seated", "rain").includes(__decoHudF("friedenstafel")), null, 30000);
    await until(p, () => __seated.includes(__decoF("friedenstafel", "friedenstafel")), null, 40000);
    await p.evaluate(() => { window.__dishXs = []; });
    await until(p, () => {
      const d = __seen("dish")[0];
      if (d) { const x = __cx(__rect(d)); if (!window.__dishXs.length || Math.abs(x - window.__dishXs[window.__dishXs.length - 1]) > 3) window.__dishXs.push(x); }
      return window.__dishXs.length > 1 && Math.max(...window.__dishXs) - Math.min(...window.__dishXs) > 40;
    }, null, 90000);
  }, opts(cfg({ condition: "rainy", phase: "morning", rising: true })));

  h.test("morning in snow: snow lies on the seated people's heads at the table", async (p) => {
    await install(p);
    await until(p, () => __hudWanted("seated", "snow").includes(__decoHudF("friedenstafel"))
      && __seated.includes(__decoF("friedenstafel", "friedenstafel")), null, 60000);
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

  h.test("no cards: the table stays fixed at the bottom (scenery, not an actor), across plays", async (p) => {
    await install(p);
    await until(p, () => __fixedW() >= 150 && __seen("pastor").length === 1, null, 30000);
    assert.equal(await p.evaluate(() => __seen("table").length), 0, "the fixed table is no actor that vanishes each play");
    // Sample through the end of this play and into the next (a new
    // dish actor): the same fixed element must never go away between.
    const res = await p.evaluate(async () => {
      const fixedEl = document.querySelector("[data-ff-table]");
      let gone = false; const dishes = new Set();
      for (let t = 0; t < 90000; t += 120) {
        if (document.querySelector("[data-ff-table]") !== fixedEl || __fixedW() < 150) gone = true;
        const d = __seen("dish")[0]; if (d) dishes.add(d);
        if (dishes.size >= 2) break;
        await __sleep(120);
      }
      return { gone, plays: dishes.size, same: document.querySelector("[data-ff-table]") === fixedEl };
    });
    assert.ok(res.plays >= 2, `a second play began (dish actors seen: ${res.plays})`);
    assert.equal(res.gone, false, "the fixed table never went away between plays");
    assert.equal(res.same, true, "the same fixed table element stayed the whole window");
  }, opts(cfg(morning), { query: { tiles: "0", stack: "0" } }));

  h.test("afternoon at phone width: the parent and the boy fit beside the lawn and the roll is handed over", async (p) => {
    await install(p);
    await until(p, () => {
      const pa = __seen("parent")[0], bo = __seen("boy")[0];
      if (!pa || !bo) return false;
      return __seen("roll").length > 0 || __frameOf(bo.querySelector("img")) === 10;
    }, null, 120000);
  }, opts(cfg({ condition: "sunny", phase: "afternoon" }), { viewport: PHONE }));

  h.test("a phone at 390px: the clergy stand apart and the long table still plays", async (p) => {
    await install(p);
    await until(p, () => {
      const pa = __seen("pastor")[0], pr = __seen("priest")[0];
      if (!pa || !pr) return false;
      if (__frameOf(pa.querySelector("img")) !== 6 || __frameOf(pr.querySelector("img")) !== 6) return false;
      return Math.abs(__cx(__rect(pa)) - __cx(__rect(pr))) >= 30;
    }, null, 60000);
    const w = await p.evaluate(() => { const b = __box("friedenstafel"); return (b && b.width) || __fixedW() || 0; });
    assert.ok(w >= 150, `table width ${w}`);
  }, opts(cfg(morning), { viewport: PHONE }));

  h.test("8 August 2027, switched on: the morning table plays", async (p) => {
    await install(p);
    await until(p, () => __seen("pastor").length === 1, null, 30000);
  }, opts({ ...ON, preview: { date: "2027-08-08", condition: "sunny", phase: "morning", rising: true } }));
});

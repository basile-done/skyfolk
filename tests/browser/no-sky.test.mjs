// Shows without the sky (sky: false; docs/DECISIONS.md, "Shows without the
// sky") on the mock dashboard: nothing painted and the view's variables
// untouched, the strip there and correct, the shows on the cards keeping
// clear of it, snow caps in snow, no puddles and no history request unless
// puddles: true, the preview token, and switching the sky off and on while
// the page is open (one card and two; a theme's own <html> values given
// back). The per-show suites are not run again
// with the sky off: no show changes and the keep-clear zone is the same.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { XMAS, SOON, LATER, until, only, capsSettled, santaOnCard } from "./lib/helpers.mjs";

const h = harness();
const OFF = { ...XMAS, sky: false };
const NONE = only(); // no show at all: the puddles are the weather's
const RAIN = { state: "rainy", attributes: { temperature: 12, wind_speed: 5 } };
// The theme's own view background and top bar text, set on <html> before the card loads (as a theme does).
// (The script runs before <html> is parsed: it waits for the element.)
const THEME = () => {
  const set = () => {
    document.documentElement.style.setProperty("--lovelace-background", "rgb(1, 2, 3)");
    document.documentElement.style.setProperty("--app-header-text-color", "rgb(4, 5, 6)");
  };
  if (document.documentElement) set();
  else new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); set(); } }).observe(document, { childList: true });
};
// What the sky leaves on the page: its layer and style, the <html> variables, the backdrops and the top bar as drawn.
const page = (p) => p.evaluate(() => {
  const s = document.documentElement.style, cs = (el) => getComputedStyle(el);
  const vars = Object.fromEntries(["--lovelace-background", "--ha-panel-background", "--app-header-text-color", "--app-header-background-color", "--ha-heading-card-title-color", "--ha-heading-card-subtitle-color"].map((k) => [k, s.getPropertyValue(k).trim()]).filter(([, v]) => v));
  return {
    layer: !!T.layer(), style: !!document.getElementById("skyfolk-layer-style"), vars,
    view: cs(mock.root.shadowRoot.querySelector("hui-view-background")).backgroundColor,
    header: [cs(mock.root.shadowRoot.querySelector(".header")).color, cs(mock.root.shadowRoot.querySelector(".header")).backgroundColor],
  };
});
// The strip: its icon, texts and preview tag, and its box.
const strip = (p, card = "wb") => p.evaluate((card) => {
  const r = window[card].shadowRoot, b = r.querySelector("ha-card").getBoundingClientRect();
  return { icon: r.querySelector("ha-icon").getAttribute("icon"), t: r.querySelector(".t").textContent, s: r.querySelector(".s").textContent, tag: r.querySelector(".p").hidden ? null : r.querySelector(".p").textContent, w: b.width, h: b.height };
}, card);

describe("the sky off: what the page keeps", () => {
  h.test("nothing painted: no layer, no variables, the theme's background and top bar as they were; the strip there and correct, its tap opens the weather", async (p) => {
    await capsSettled(p);
    assert.deepEqual(await page(p), { layer: false, style: false, vars: { "--lovelace-background": "rgb(1, 2, 3)", "--app-header-text-color": "rgb(4, 5, 6)" }, view: "rgb(1, 2, 3)", header: ["rgb(4, 5, 6)", "rgb(3, 169, 244)"] });
    const s = await strip(p);
    assert.equal(s.icon, "mdi:weather-snowy");
    assert.equal(s.t, await p.evaluate(() => sfTest.LABELS.snowy));
    assert.match(s.s, /^-2 °C( · feels -\d+°)?$/);
    assert.equal(s.tag, null, "no preview: no tag");
    assert.ok(s.w > 600 && s.h > 30, `the strip keeps its place (${s.w}×${s.h})`);
    await p.evaluate(() => wb.shadowRoot.querySelector("ha-card").click());
    await until(p, () => mock.dialog() && mock.dialog().className === "more-info");
    await p.evaluate(() => mock.closeDialog());
    await until(p, () => !mock.dialog());
  }, { mode: "window", cfg: OFF, init: THEME });

  h.test("the shows play on the cards as before, in the real weather (snow caps while it snows), and keep clear of the strip", async (p) => {
    await capsSettled(p);
    await santaOnCard(p);
    const r = await p.evaluate(async () => {
      const zone = sfTest.keepClear(wb), hits = new Set();
      let samples = 0;
      for (const end = Date.now() + 4000; Date.now() < end; samples++) {
        for (const x of sfTest.zoneHits(sfTest.showRects(), zone, innerWidth)) hits.add(`${x.why}:${x.kind}:${x.name}`);
        await T.sleep(100);
      }
      const ctx = sfTest.seasonCtx(wb);
      return { hits: [...hits], samples, caps: T.caps().length, cards: T.cards().length, layer: !!T.layer(), ctx: [ctx.condition, ctx.family, ctx.band, ctx.phase, ctx.wet] };
    });
    assert.deepEqual(r.hits, [], "nothing in the strip or above it");
    assert.ok(r.samples >= 20);
    assert.ok(r.caps > 3, `caps on the cards (${r.caps} on ${r.cards} cards)`);
    assert.equal(r.layer, false);
    assert.deepEqual(r.ctx, ["snowy", "snow", "freezing", "night", 0], "the shows see the real weather");
  }, { mode: "window", cfg: OFF });

  h.test("reduced motion with the sky off: only the strip", async (p) => {
    await until(p, () => wb.shadowRoot.querySelector("ha-icon").getAttribute("icon") === "mdi:weather-snowy" && T.decorSettled());
    const r = await p.evaluate(async () => ({ v: await wb.playSeasonal("craciun-ro:day:1"), caps: !!T.capsEl(), stage: !!T.stage(), layer: !!T.layer(), vars: document.documentElement.getAttribute("style") || "" }));
    assert.deepEqual(r, { v: false, caps: false, stage: false, layer: false, vars: "" });
    assert.equal((await strip(p)).icon, "mdi:weather-snowy");
  }, { mode: "window", cfg: OFF, reduced: true });
});

describe("the sky off: puddles", () => {
  h.test("rain until 30 min ago with the sky off: no puddles, no history request, ctx.wet 0", async (p) => {
    // the strip drawn and the decorations' owner settled: the history request would have gone by now
    await until(p, () => wb.shadowRoot.querySelector("ha-icon").getAttribute("icon") === "mdi:weather-rainy" && sfTest.DECOR.wantedOwner() === wb && T.decorSettled());
    const r = await p.evaluate(() => ({ puddles: T.puddles().length, ws: mock.ws.length, api: mock.api.length, wet: sfTest.seasonCtx(wb).wet, layer: !!T.layer() }));
    assert.deepEqual(r, { puddles: 0, ws: 0, api: 0, wet: 0, layer: false });
  }, { mode: "window", cfg: { ...NONE, sky: false }, wx: RAIN, query: { hist: "rain:30" } });

  h.test("puddles: true with the sky off: the puddles and their one request come back, still no sky", async (p) => {
    await until(p, () => T.puddles().length > 0 && T.decorSettled(), null, LATER);
    const r = await p.evaluate(() => ({ ws: mock.ws.map((m) => m.type), level: sfTest.PUDDLES.state(wb).level, wet: sfTest.seasonCtx(wb).wet, layer: !!T.layer(), vars: document.documentElement.getAttribute("style") || "" }));
    assert.deepEqual(r, { ws: ["history/history_during_period"], level: 4, wet: 4, layer: false, vars: "" });
  }, { mode: "window", cfg: { ...NONE, sky: false, puddles: true }, wx: RAIN, query: { hist: "rain:30" } });
});

describe("the sky off and on while the page is open", () => {
  h.test("switched off (setConfig, as a Save does): the layer and the variables go at once; on again: painted at once; the shows carry on", async (p) => {
    await capsSettled(p);
    const on = await page(p);
    assert.equal(on.layer, true);
    assert.equal(on.vars["--lovelace-background"], "transparent");
    const off = await p.evaluate(() => {
      wb.setConfig({ ...wb._raw, sky: false });
      return { layer: !!T.layer(), style: !!document.getElementById("skyfolk-layer-style"), vars: document.documentElement.getAttribute("style") || "" };
    });
    assert.deepEqual(off, { layer: false, style: false, vars: "" }, "at once, in the same task");
    assert.equal((await page(p)).view, "rgb(250, 250, 250)", "the view's own background shows");
    await capsSettled(p);
    const back = await p.evaluate(() => {
      const { sky, ...raw } = wb._raw;
      wb.setConfig(raw);
      const L = T.layer();
      return { layer: !!L, key: L && L.dataset.key, card: wb._key, bg: !!(L && L.style.background), view: getComputedStyle(document.documentElement).getPropertyValue("--lovelace-background").trim() };
    });
    assert.equal(back.layer, true, "painted at once, no reload");
    assert.equal(back.key, back.card);
    assert.ok(back.bg);
    assert.equal(back.view, "transparent");
    await capsSettled(p);
  }, { mode: "window", cfg: XMAS });

  h.test("a theme's own values on <html> come back when the sky is switched off, and when the card leaves the page", async (p) => {
    await capsSettled(p);
    const THEMED = { "--lovelace-background": "rgb(1, 2, 3)", "--ha-panel-background": "rgb(7, 8, 9)", "--app-header-text-color": "rgb(4, 5, 6)", "--ha-heading-card-title-color": "rgb(10, 11, 12)" };
    const vars = () => p.evaluate(() => Object.fromEntries(["--lovelace-background", "--ha-panel-background", "--app-header-text-color", "--app-header-background-color", "--ha-heading-card-title-color", "--ha-heading-card-subtitle-color"].map((k) => [k, document.documentElement.style.getPropertyValue(k).trim()]).filter(([, v]) => v)));
    const on = await vars();
    assert.equal(on["--lovelace-background"], "transparent", "the sky's while it is on");
    assert.equal(on["--ha-panel-background"], "transparent");
    assert.equal(on["--app-header-text-color"], "#f2f5f8", "a night sky's top bar text");
    await p.evaluate(() => wb.setConfig({ ...wb._raw, sky: false }));
    assert.deepEqual(await vars(), THEMED, "switched off: the theme's own, at once");
    await p.evaluate(() => { const { sky, ...raw } = wb._raw; wb.setConfig(raw); });
    assert.equal((await vars())["--lovelace-background"], "transparent", "on again: the sky's");
    await p.evaluate(() => wb.closest("hui-card").remove());
    await until(p, () => !T.layer());
    assert.deepEqual(await vars(), THEMED, "the card gone: the theme's own");
  }, { mode: "window", cfg: XMAS, init: () => {
    const set = () => {
      const s = document.documentElement.style;
      s.setProperty("--lovelace-background", "rgb(1, 2, 3)");
      s.setProperty("--ha-panel-background", "rgb(7, 8, 9)");
      s.setProperty("--app-header-text-color", "rgb(4, 5, 6)");
      s.setProperty("--ha-heading-card-title-color", "rgb(10, 11, 12)");
    };
    if (document.documentElement) set();
    else new MutationObserver((m, o) => { if (document.documentElement) { o.disconnect(); set(); } }).observe(document, { childList: true });
  } });

  h.test("the preview token sky:0 turns the sky off for the page, with the PREVIEW tag; sf_preview=off brings it back", async (p) => {
    await capsSettled(p);
    assert.deepEqual(await page(p).then((x) => [x.layer, x.vars]), [false, {}]);
    assert.equal((await strip(p)).tag, "PREVIEW sky 0");
    await p.evaluate(() => { location.hash = "sf_preview=off"; });
    await until(p, () => !!T.layer() && T.layer().dataset.key === wb._key);
    assert.equal((await strip(p)).tag, null);
  }, { mode: "window", cfg: XMAS, hash: "sf_preview=sky:0" });

  h.test("two cards: one with the sky off never takes the other's layer away; the last card with the sky on leaving takes it with it", async (p) => {
    await capsSettled(p);
    const r = await p.evaluate(async () => {
      const out = {};
      wb2.setConfig({ ...wb2._raw, sky: false });
      out.oneOff = !!T.layer();
      wb2.hass = mock.hass;
      out.afterUpdate = !!T.layer() && T.layer().dataset.key === wb._key;
      wb.closest("hui-card").remove(); // the card with the sky on leaves the view
      await T.until(() => !T.layer(), 5000, 50);
      out.gone = { layer: !!T.layer(), vars: document.documentElement.getAttribute("style") || "", live: sfTest.SkyfolkCard._live.size };
      return out;
    });
    assert.equal(r.oneOff, true, "the other card still wants the sky");
    assert.equal(r.afterUpdate, true, "and keeps it through state updates");
    assert.deepEqual(r.gone, { layer: false, vars: "", live: 1 }, "the card with the sky off stays, without a sky");
    await capsSettled(p);
  }, { mode: "window", cfg: XMAS, query: { tag2: "skyfolk-card" } });

  h.test("two cards: a state update on the card with the sky off while the other is re-attached leaves the layer alone", async (p) => {
    await capsSettled(p);
    const r = await p.evaluate(async () => {
      wb2.setConfig({ ...wb2._raw, sky: false });
      const L = T.layer(), box = wb.closest("hui-card"), parent = box.parentNode, next = box.nextSibling;
      box.remove(); // HA re-attaches cards one by one: for a moment only the card with the sky off is live
      wb2.hass = mock.hass;
      const during = T.layer() === L;
      parent.insertBefore(box, next);
      return { during, same: T.layer() === L && L.dataset.key === wb._key, live: sfTest.SkyfolkCard._live.size };
    });
    assert.deepEqual(r, { during: true, same: true, live: 2 });
  }, { mode: "window", cfg: XMAS, query: { tag2: "skyfolk-card" } });
});

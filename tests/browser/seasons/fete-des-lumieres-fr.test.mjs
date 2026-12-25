// Le 8 décembre on the mock dashboard: the bag brought home once and the
// glasses lined up unlit on the 7th (behind the panes in rain), the unlit
// small hours, the lighting at dusk (a glass, its candle, its light, then
// window after window), the evening with the family whose heads go up under
// the lit windows, the glasses behind the panes in rain, the first candle
// after the sky clears (once), the weather turning during the show with no
// light coming or going at a stroke, the relight in the wind, the brushed
// ledge, the discs in fog, a phone, the real date; what the date has seen
// (a second window of the show opens lit, or with the bag home), dusk turning
// to night, and the dashboards where no card has room for a row of houses.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, DESKTOP, PHONE } from "../lib/browser.mjs";
import { until, only, LATER } from "../lib/helpers.mjs";

const h = harness();
const ID = "fete-des-lumieres-fr";
const ON = { ...only(ID), shows: { cultures: ["france"], holidays: { [ID]: true } } };
const PRE = { date: "2026-06-01", temperature: 4 };
const cfg = (wx, part = "day") => ({ ...ON, seasonal_preview: `${ID}:${part}`, preview: { ...PRE, ...wx } });
const DUSK = { condition: "clear-night", phase: "dusk" }, NIGHT = { condition: "clear-night", phase: "night", rising: false };
// From now on, every frame: what is on the ledges (a window's own element;
// .ly-old is the picture it fades out of), and how bright each glass burns.
// __jumps: lights that changed faster than one that takes two seconds may;
// __came: how many of each figure have come so far.
const install = (p) => p.evaluate(() => {
  const op = (e) => +getComputedStyle(e).opacity;
  const all = (sel) => T.decor("lyon-street").flatMap((b) => [...b.querySelectorAll(`.ly-u:not(.ly-old) ${sel}`)]);
  window.__glasses = () => all(".ly-g").length;
  window.__lit = () => all('.ly-g[data-s="2"]').length;
  window.__empty = () => all('.ly-g[data-s="3"]').length;
  window.__windows = () => T.decor("lyon-street").reduce((n, b) => n + b.querySelectorAll(".ly-u:not(.ly-old)").length, 0);
  window.__full = () => __windows() > 0 && __glasses() === 3 * __windows() && !__empty();
  window.__panes = () => all(".ly-p").length;
  window.__res = () => all(".ly-r").length;
  window.__hands = () => all(".ly-c").length;
  window.__sill = () => all(".ly-s").length;
  window.__actors = () => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length;
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return op(a) > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // a figure's picture: the frame its strip is moved to
  window.__frame = (a) => { const i = a.querySelector("img.st"), m = new DOMMatrix(getComputedStyle(i).transform); return Math.round(-m.m41 / __rect(a).width); };
  // the street a figure stands under or right before: on the same card
  window.__under = (a) => T.decor("lyon-street").find((b) => { const r = __rect(a), s = __rect(b), x = (r.left + r.right) / 2; return x > s.left - 60 && x < s.right + 60 && Math.abs(r.bottom - s.bottom) < 8; });
  window.__came = {};
  window.__jumps = [];
  // how bright each glass burns now, the fading picture of its window over the new one
  window.__lights = () => {
    const o = {};
    T.decor("lyon-street").forEach((B, b) => {
      const shown = op(B) * op(B.parentElement), at = {};
      for (const u of B.querySelectorAll(".ly-u")) (at[parseFloat(u.style.left)] ||= []).push(u);
      for (const k in at) for (let j = 0; j < 3; j++) {
        let v = 0;
        for (const u of at[k]) {
          const g = u.querySelector(`[data-g="${j}"]`), l = g ? [...g.querySelectorAll(".ly-l")].reduce((s, x) => 1 - (1 - s) * (1 - op(x) * op(g)), 0) : 0, a = op(u);
          v = a * l + (1 - a) * v;
        }
        o[`${b}/${k}/${j}`] = v * shown;
      }
    });
    return o;
  };
  const known = new Set();
  let before = {}, t = performance.now();
  const frame = () => {
    const now = performance.now(), dt = now - t, L = __lights();
    t = now;
    for (const k of new Set([...Object.keys(before), ...Object.keys(L)])) {
      const a = before[k] || 0, b = L[k] || 0;
      if (Math.abs(a - b) > 0.08 + dt / 900) __jumps.push(`${k}: ${a.toFixed(2)} to ${b.toFixed(2)} in ${Math.round(dt)} ms`);
    }
    before = L;
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) if (!known.has(a)) { known.add(a); __came[a.dataset.sfActor] = (__came[a.dataset.sfActor] || 0) + 1; }
    requestAnimationFrame(frame);
  };
  frame();
});
// Another window of the show on the same date. Asked for by hand it cuts the
// one before short, lights and all; what counts is what follows.
const again = async (p, part) => {
  await p.evaluate(({ id, part }) => { __came = {}; wb.playSeasonal(`${id}:${part}`); }, { id: ID, part });
  await until(p, () => !__windows(), null, LATER);
  await until(p, () => __windows() > 0 && !(__jumps.length = 0), null, LATER);
};
const calm = async (p) => assert.deepEqual(await p.evaluate(() => __jumps), [], "no light comes or goes at a stroke");

describe("Le 8 décembre", () => {
  h.test("7 December: the bag comes home once, the glasses are lined up with their candles, none lit", async (p) => {
    await install(p);
    await until(p, () => __seen("carrier").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => __full()), false, "one ledge is still empty");
    await until(p, () => __empty() === 1, null, 30000);
    await until(p, () => __full(), null, 30000);
    // then a small thing at a window, not the bag again
    await until(p, () => __res() === 0 && !__actors(), null, 20000);
    await until(p, () => __res() === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => [__came.carrier, __lit()]), [1, 0]);
  }, { mode: "window", cfg: cfg({ condition: "sunny", phase: "morning", rising: true }, "lead"), timeout: 120000 });

  h.test("7 December, at night, the next window of the show: the glasses stand there, no second bag, a passer looks up", async (p) => {
    await install(p);
    await until(p, () => __full() && __res() === 0, null, 60000);
    await again(p, "lead");
    assert.equal(await p.evaluate(() => __full()), true, "the ledges are full from the start");
    await until(p, () => __seen("passer").length === 1, null, LATER);
    await until(p, () => __res() === 1, null, 60000);
    assert.deepEqual(await p.evaluate(() => [__came.carrier, __lit()]), [undefined, 0]);
  }, { mode: "window", cfg: cfg(NIGHT, "lead"), timeout: 180000 });

  h.test("7 December in rain: the neighbour under an umbrella, the glasses unlit behind the panes", async (p) => {
    await install(p);
    await until(p, () => __seen("carrier").some((a) => a.querySelector('[data-look="umbrella"]')), null, 20000);
    await until(p, () => __full(), null, 40000);
    assert.deepEqual(await p.evaluate(() => [__panes() === __windows(), __lit()]), [true, 0]);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "afternoon", rising: false }, "lead"), timeout: 90000 });

  h.test("the small hours: the glasses stand unlit, one late passer raises his head to them", async (p) => {
    await install(p);
    const up = await p.evaluate(() => sfTest.season("fete-des-lumieres-fr").internals.W_FRAME.up);
    await until(p, (up) => __seen("passer").some((a) => __frame(a) === up && __under(a)), up, 40000);
    assert.deepEqual(await p.evaluate(() => [__full(), __lit(), __panes()]), [true, 0, 0]);
  }, { mode: "window", cfg: cfg({ ...NIGHT, rising: true }), timeout: 90000 });

  h.test("the small hours in rain: full ledges behind the panes, someone looks out, nobody in the street", async (p) => {
    await install(p);
    await until(p, () => __res() === 1, null, LATER);
    assert.deepEqual(await p.evaluate(() => [__full(), __panes() === __windows(), __lit(), __came]), [true, true, 0, {}]);
  }, { mode: "window", cfg: cfg({ ...NIGHT, condition: "rainy", rising: true }), timeout: 90000 });

  h.test("dusk: a glass, its candle, its light, one by one; then window after window", async (p) => {
    await install(p);
    await until(p, () => __res() === 1 && __empty() === 1 && __lit() === 0, null, 20000);
    for (const n of [1, 2, 3]) await until(p, (n) => __lit() === n && __res() === 1, n, 20000);
    await until(p, () => __full() && __lit() === __glasses() && __res() === 0, null, 40000);
    assert.equal(await p.evaluate(() => __windows() >= 2), true, "a street, not one window");
    assert.equal(await p.evaluate(() => __panes()), 0);
    await until(p, () => Object.values(__lights()).every((v) => v > 0.99));
    await calm(p);
  }, { mode: "window", cfg: cfg(DUSK), timeout: 90000 });

  // the family stops under lit windows with every head raised, the child pointing
  const lookUp = async (p) => {
    await install(p);
    const F = await p.evaluate(() => sfTest.season("fete-des-lumieres-fr").internals.W_FRAME);
    await until(p, (F) => {
      const [c] = __seen("child"), [m] = __seen("mother"), [f] = __seen("father");
      return c && m && f && __frame(c) === F.point && __frame(m) === F.up && __frame(f) === F.up && [c, m, f].some((a) => { const s = __under(a); return s && s.querySelector('.ly-g[data-s="2"]'); });
    }, F, 50000);
  };
  h.test("night: the windows glow, the family stops under them and looks up", async (p) => {
    await lookUp(p);
    await until(p, () => __full() && __lit() === __glasses(), null, 30000);
    await calm(p);
  }, { mode: "window", cfg: cfg(NIGHT), timeout: 90000 });

  // a street already lit opens lit in the next window of the show, and
  // stays lit but for the one candle that is renewed
  for (const [when, wx] of [["dusk", DUSK], ["night", NIGHT]]) h.test(`${when}, the next window of the show: the street comes back lit, and a candle that has burned down is renewed`, async (p) => {
    await install(p);
    await until(p, () => __full() && __lit() === __glasses() && __res() === 0, null, 60000);
    await again(p, "day");
    assert.deepEqual(await p.evaluate(() => [__full(), __lit() === __glasses()]), [true, true], "lit from its first frame");
    await until(p, () => __lit() === __glasses() - 1, null, LATER);
    await until(p, () => __res() === 1 && __empty() === 1, null, LATER);
    await until(p, () => __lit() === __glasses() && __res() === 0, null, LATER);
    await until(p, () => Object.values(__lights()).every((v) => v > 0.99));
    await calm(p);
  }, { mode: "window", cfg: cfg(wx), timeout: 180000 });

  h.test("dusk turns to night: the lit street stays as it is and the family comes", async (p) => {
    await install(p);
    await until(p, () => __full() && __lit() === __glasses() && __res() === 0, null, 60000);
    await p.evaluate((w) => { window.__least = Infinity; const f = () => { __least = Math.min(__least, __lit()); if (!__came.mother) requestAnimationFrame(f); }; f(); wb.setPreview(w); }, { ...PRE, ...NIGHT });
    await until(p, () => __came.mother === 1 && __came.child === 1, null, 40000);
    assert.equal(await p.evaluate(() => __least === __glasses()), true, "no candle went out");
    await calm(p);
  }, { mode: "window", cfg: cfg(DUSK), timeout: 150000 });

  // dashboards where at most one card has room for a house with nothing
  // drawn above it, or none for a row: window after window all the same
  for (const demo of ["outside", "gallery"]) for (const viewport of [DESKTOP, PHONE]) h.test(`the ${demo} dashboard at ${viewport.width} px: more than one window lights up, no words covered`, async (p) => {
    await install(p);
    await until(p, () => __lit() === 3 && __windows() >= 2, null, LATER);
    await until(p, () => __lit() === __glasses() && __full(), null, LATER);
    const covered = await p.evaluate(() => {
      const range = document.createRange(), ours = (n) => n.closest && n.closest(`#${sfTest.ids.SHOW_ID}, #${sfTest.ids.DECOR_ID}, #${sfTest.ids.LAYER_ID}`), out = [];
      const B = T.decor("lyon-street").map((b) => __rect(b));
      for (const e of T.deepAll((n) => !ours(n))) for (const t of e.childNodes) if (t.nodeType === 3 && /\S/.test(t.data) && !/^(style|script)$/.test(e.localName)) {
        range.selectNodeContents(t);
        const q = range.getBoundingClientRect();
        if (q.width > 1 && B.some((b) => Math.min(b.right, q.right) - Math.max(b.left, q.left) > 1 && Math.min(b.bottom - 2, q.bottom) - Math.max(b.top, q.top) > 1)) out.push(t.data.trim());
      }
      return out;
    });
    assert.deepEqual(covered, []);
    await calm(p);
  }, { mode: "window", cfg: cfg(DUSK), viewport, query: { demo }, timeout: 90000 });

  h.test("phone, night: the family looks up at the lit windows", lookUp, { mode: "window", cfg: cfg(NIGHT), viewport: PHONE, timeout: 90000 });

  h.test("dusk in rain: the glasses wait unlit behind the panes, someone looks out, the street empty", async (p) => {
    await install(p);
    await until(p, () => __full() && __res() === 0, null, 30000);
    await until(p, () => __res() === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => [__panes() === __windows(), __lit(), __came]), [true, 0, {}]);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk" }), timeout: 90000 });

  h.test("night in rain: candles lit behind the glass, the street empty", async (p) => {
    await install(p);
    await until(p, () => __full() && __panes() === __windows() && __lit() === __glasses(), null, 40000);
    assert.deepEqual(await p.evaluate(() => __came), {});
    await calm(p);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "night", rising: false }), timeout: 90000 });

  h.test("just cleared: one candle out and lit while the others wait behind their panes; then all; not again that evening", async (p) => {
    await install(p);
    await until(p, () => __windows() >= 2 && __panes() === __windows(), null, 20000);
    await until(p, () => __lit() === 1, null, 40000);
    assert.equal(await p.evaluate(() => __panes()), await p.evaluate(() => __windows() - 1), "only the first window has opened");
    await until(p, () => __full() && __panes() === 0 && __lit() === __glasses(), null, 60000);
    await until(p, () => Object.values(__lights()).every((v) => v > 0.99));
    await calm(p);
    // another window of the show the same evening, the cards still wet
    await again(p, "day");
    assert.deepEqual(await p.evaluate(() => [__panes(), __lit() === __glasses()]), [0, true], "the lit street is not back behind the panes");
    await calm(p);
  }, { mode: "window", cfg: cfg({ ...DUSK, puddles: 3 }), timeout: 150000 });

  h.test("rain comes over the lit street at dusk: the lights die away slowly, behind the panes", async (p) => {
    await install(p);
    await until(p, () => __full() && __lit() === __glasses(), null, 50000);
    await p.evaluate((w) => wb.setPreview(w), { ...PRE, condition: "rainy", phase: "dusk" });
    await until(p, () => __panes() === __windows() && __lit() === 0, null, 40000);
    await until(p, () => Object.values(__lights()).every((v) => v < 0.01));
    await calm(p);
  }, { mode: "window", cfg: cfg(DUSK), timeout: 130000 });

  h.test("the sky clears at night: the candles that burned indoors come out one window after another, none lost at a stroke", async (p) => {
    await install(p);
    await until(p, () => __full() && __panes() === __windows() && __lit() === __glasses(), null, 50000);
    await p.evaluate((w) => wb.setPreview(w), { ...PRE, ...NIGHT, puddles: 3 });
    // the first window alone has opened, the others still burn behind their panes
    await until(p, () => __panes() === __windows() - 1 && __lit() === 3 * (__windows() - 1) + 1, null, 50000);
    await until(p, () => __full() && __panes() === 0 && __lit() === __glasses(), null, 60000);
    await calm(p);
  }, { mode: "window", cfg: cfg({ ...NIGHT, condition: "rainy" }), timeout: 180000 });

  h.test("wind: one flame dies down, hands close round the glass, it is lit again", async (p) => {
    await install(p);
    await until(p, () => __full() && __lit() === __glasses() && __res() === 0, null, 45000);
    await until(p, () => __lit() === __glasses() - 1, null, 30000);
    await until(p, () => __hands() === 1 && __lit() === __glasses() - 1, null, 20000);
    await until(p, () => __hands() === 0 && __res() === 0 && __lit() === __glasses(), null, 20000);
    await calm(p);
  }, { mode: "window", cfg: cfg({ ...NIGHT, condition: "windy" }), timeout: 120000 });

  h.test("snow: the ledge is brushed clear before its glasses go out", async (p) => {
    await install(p);
    await until(p, () => __sill() === 1 && __hands() === 1, null, 20000);
    assert.equal(await p.evaluate(() => __glasses() === 3 * (__windows() - 1)), true, "no glass on the snowy ledge");
    await until(p, () => __sill() === 0 && __glasses() > 3 * (__windows() - 1), null, 20000);
  }, { mode: "window", cfg: cfg({ condition: "snowy", phase: "dusk", temperature: -4 }), timeout: 60000 });

  h.test("fog: a lit candle is a round disc, its glass no longer seen", async (p) => {
    await install(p);
    await until(p, () => __full() && __lit() === __glasses() && Object.values(__lights()).every((v) => v > 0.99), null, 50000);
    const r = await p.evaluate(() => T.decor("lyon-street").flatMap((b) => [...b.querySelectorAll('.ly-u:not(.ly-old) .ly-g[data-s="2"]')]).map((g) => [+getComputedStyle(g.querySelector(".ly-b")).opacity, g.querySelectorAll(".ly-l img").length, g.querySelectorAll(".ly-l .glow").length > 0]));
    assert.ok(r.every(([glass, pictures, disc]) => glass < 0.02 && !pictures && disc), JSON.stringify(r));
  }, { mode: "window", cfg: cfg({ ...NIGHT, condition: "fog" }), timeout: 90000 });

  h.test("no card for a street: someone passes along the bottom, in rain too, under an umbrella", async (p) => {
    await install(p);
    await until(p, () => __seen("passer").some((a) => a.querySelector('[data-look="umbrella"]')), null, LATER);
    assert.equal(await p.evaluate(() => __windows()), 0);
  }, { mode: "window", cfg: cfg({ condition: "rainy", phase: "dusk" }), viewport: { width: 1280, height: 130 }, timeout: 60000 });

  h.test("phone: the lighting at dusk", async (p) => {
    await install(p);
    await until(p, () => __lit() >= 3, null, 30000);
  }, { mode: "window", cfg: cfg(DUSK), viewport: PHONE, timeout: 90000 });

  h.test("on its real date, with the show switched on: the lumignons lit at dusk", async (p) => {
    await install(p);
    await until(p, () => __lit() >= 1, null, 40000);
  }, { mode: "window", cfg: { ...ON, preview: { date: "2027-12-08", condition: "sunny", phase: "dusk" } }, timeout: 60000 });
});

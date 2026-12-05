// Dia de Reis on the mock dashboard: the Janeiras (three neighbours on the
// 4th and no drum, the boy with his drum on the 5th, the doors opening, a
// gift into the basket, the sausage and the jug at the last door on the
// Night of Kings and never on the 4th, the quiet way home, the tuning at
// dawn, the door that stays shut), the day (asked in, the cake cut, the
// bean found, the garlands into the box, the box carried off, the boy's
// peek), the weather (umbrellas and the guitar's bag in rain, one door in
// a storm, glows in fog, doors ajar in the heat), the steady pane, a
// stroll without cards and the real dates; the freezing slip, the doors on a
// phone (the girl clear of the leader, the host's arm towards the band), the
// hurried table in a storm with the umbrellas put away. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "reis-pt";
const cfg = (pv, wx) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", temperature: 8, ...wx } });
// Before the card starts: the show's test switches (internals.FORCE).
const FORCE = (f) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("reis-pt");
    if (s && s.internals) { Object.assign(s.internals.FORCE, f); clearInterval(t); }
  }, 5);
};
const forced = (f) => ({ init: FORCE, initArg: f });
const install = (p) => p.evaluate(() => {
  window.__seen = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  window.__frame = (el) => {
    const img = el && (el.tagName === "IMG" ? el : el.querySelector("img"));
    if (!img) return null;
    const m = new DOMMatrixReadOnly(getComputedStyle(img).transform);
    return Math.round(-m.m41 / img.parentElement.offsetWidth) || 0;
  };
  window.__doors = () => T.decor("portas").map((b) => __frame(b.querySelector("[data-spot]")));
  window.__garlands = () => T.decor("portas").filter((b) => b.querySelector("[data-garland]")).length;
  window.__box = (id) => T.decor(id)[0] || null;
  window.__cake = () => { const b = __box("mesa"), c = b && b.querySelector("[data-bolo]"); return c ? __frame(c) : null; };
  window.__caixa = () => { const b = __box("caixa"), c = b && b.querySelector("[data-caixa]"); return c ? __frame(c) : null; };
  window.__look = (name, look) => __seen(name).flatMap((a) => [...a.querySelectorAll(`[data-look="${look}"]`)].map(__frame));
  window.__onCard = (a) => { const r = __rect(a); return T.cards().some((c) => r.bottom >= c.t - 4 && r.bottom <= c.t + 6); };
  window.__pics = (sel) => document.querySelectorAll(`#skyfolk-show ${sel}`).length;
});
const ctxOf = (p) => p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex, c.phase]; });
// Watch for ms: fn() true at any frame → true.
const ever = (p, fn, ms) => p.evaluate(async ([src, ms]) => {
  const f = new Function(`return (${src})()`), t0 = performance.now();
  while (performance.now() - t0 < ms) { if (f()) return true; await new Promise((r) => requestAnimationFrame(r)); }
  return false;
}, [fn.toString(), ms]);

describe("Dia de Reis", () => {
  h.test("4 Jan, afternoon: doors with garlands; three neighbours on the card tops and no drum; a door opens, a note rises, a gift goes into the basket", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length >= 1 && __garlands() >= 1, null, 15000);
    assert.deepEqual(await ctxOf(p), [ID, "lead", 0, "afternoon"]);
    await until(p, () => ["violeiro", "cantadeira", "miuda"].every((n) => __seen(n).some(__onCard)), null, 30000);
    const drum = ever(p, () => document.querySelector('#skyfolk-show [data-sf-actor="tocador"]'), 40000);
    await until(p, () => __doors().some((f) => f >= 2), null, 40000);
    await until(p, () => __pics(".reis-nota") > 0, null, 5000);
    await until(p, () => __seen("oferta").length > 0, null, 15000);
    await until(p, () => __look("miuda", "cesta").some((f) => f >= 1), null, 15000);
    assert.equal(await drum, false);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "afternoon" }), ...forced({ stingy: false }), timeout: 120000 });

  h.test("5 Jan, dusk: the drum joins; lit panes; the sausage, then the jug; the basket ends with the jug in it", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").some((b) => b.querySelector("[data-luz]")), null, 15000);
    await until(p, () => __seen("tocador").length > 0 && __look("tocador", "bombo").length === 1, null, 30000);
    await until(p, () => __seen("oferta").some((a) => __frame(a) === 3), null, 90000);
    await until(p, () => __seen("oferta").some((a) => __frame(a) === 6), null, 10000);
    await until(p, () => __look("miuda", "cesta")[0] === 3, null, 5000);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "sunny", phase: "dusk" }), ...forced({ stingy: false }), timeout: 150000 });

  h.test("4 Jan, dusk: the sausage at the last door but never the jug", async (p) => {
    await install(p);
    const jug = ever(p, () => __seen("oferta").some((a) => __frame(a) === 6), 70000);
    await until(p, () => __seen("oferta").some((a) => __frame(a) === 3), null, 70000);
    assert.equal(await jug, false);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dusk" }), ...forced({ stingy: false }), timeout: 120000 });

  h.test("the small hours of the 5th: the way home; no door opens, the basket stays full, one note", async (p) => {
    await install(p);
    await until(p, () => __seen("miuda").length > 0, null, 20000);
    const r = await p.evaluate(async () => {
      let open = false, notFull = false, notes = 0;
      for (let t = 0; t < 14000; t += 100) {
        if (__doors().some((f) => f > 0)) open = true;
        if (__look("miuda", "cesta").some((f) => f !== 2)) notFull = true;
        notes = Math.max(notes, __pics(".reis-nota"));
        await new Promise((res) => setTimeout(res, 100));
      }
      return { open, notFull, notes };
    });
    assert.deepEqual([r.open, r.notFull], [false, false]);
    assert.ok(r.notes >= 1);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("dawn on the 4th: tuning up; a door goes ajar and never opens", async (p) => {
    await install(p);
    const opened = ever(p, () => __doors().some((f) => f >= 2), 40000);
    await until(p, () => __doors().some((f) => f === 1), null, 40000);
    assert.equal(await opened, false);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "dawn", band: "cold", temperature: 4 }), timeout: 90000 });

  h.test("the door that stays shut: the sour note rises from a door that never opened, its pane dark", async (p) => {
    await install(p);
    const r = await (await until(p, () => (__pics(".sour") > 0 ? { open: __doors().filter((f) => f >= 2).length, dark: T.decor("portas").some((b) => !b.querySelector("[data-luz]")) } : false), null, 100000)).jsonValue();
    assert.deepEqual(r, { open: 0, dark: true });
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "partlycloudy", phase: "dusk" }), ...forced({ stingy: true }), timeout: 130000 });

  h.test("6 Jan, morning: the table and the cake; asked in at a door first; the cake cut, a slice in hand, the bean and next year's cake rise; the door shut again", async (p) => {
    await install(p);
    await until(p, () => __cake() === 0, null, 15000);
    const seen = (fn) => ever(p, fn, 100000);
    const slice = seen(() => !!document.querySelector('#skyfolk-show [data-look="fatia"]'));
    const bean = seen(() => __pics(".reis-achado.a0") > 0), owes = seen(() => __pics(".reis-achado.a2") > 0);
    // the door opens and waves while the cake is still whole
    const r = await (await until(p, () => (__doors().some((f) => f === 4 || f === 7) || __cake() > 0 ? { cake: __cake() } : false), null, 90000)).jsonValue();
    assert.equal(r.cake, 0, "the cake was cut before the door opened");
    await until(p, () => __doors().every((f) => f < 2), null, 10000);
    await until(p, () => __cake() === 2, null, 60000);
    assert.deepEqual([await slice, await bean, await owes], [true, true, true]);
    assert.ok((await p.evaluate(() => __doors())).every((f) => f < 2));
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "morning" }), ...forced({ finder: "miuda", charm: false }), timeout: 150000 });

  h.test("6 Jan, afternoon: the box on a card; a garland comes off a door and the box takes it", async (p) => {
    await install(p);
    await until(p, () => __caixa() === 0 && __garlands() >= 2, null, 15000);
    const n = await p.evaluate(() => __garlands());
    await until(p, (n) => __garlands() === n - 1, n, 90000);
    await until(p, () => __caixa() === 1, null, 30000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "cloudy", phase: "afternoon" }), timeout: 150000 });

  h.test("6 Jan, dusk: the last slice, the box shut, no garland left", async (p) => {
    await install(p);
    await until(p, () => __cake() === 3 && __caixa() === 1, null, 15000);
    await until(p, () => __cake() === 4, null, 90000);
    await until(p, () => __caixa() === 2 && __garlands() === 0, null, 40000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "partlycloudy", phase: "dusk" }), timeout: 150000 });

  h.test("6 Jan, evening: bare doors; the box leaves the card and goes with the man with the guitar", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length >= 1 && __caixa() === 2 && __cake() === 4, null, 15000);
    assert.equal(await p.evaluate(() => __garlands()), 0);
    await until(p, () => __caixa() === null && __look("violeiro", "caixa").length === 1, null, 90000);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: false }), timeout: 120000 });

  h.test("6 Jan, small hours: only the boy, no drum; the cake comes out from under its cloth and goes back", async (p) => {
    await install(p);
    await until(p, () => __cake() === 5, null, 15000);
    const others = ever(p, () => ["violeiro", "cantadeira", "miuda"].some((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)), 30000);
    await until(p, () => __seen("tocador").length === 1 && __look("tocador", "bombo").length === 0, null, 20000);
    await until(p, () => __cake() === 0, null, 40000);
    await until(p, () => __cake() === 5, null, 10000);
    assert.equal(await others, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "clear-night", phase: "night", rising: true }), timeout: 120000 });

  h.test("rain: two umbrellas, none on the children; the guitar in its bag; no door stays shut", async (p) => {
    await install(p);
    await until(p, () => ["violeiro", "cantadeira", "tocador", "miuda"].every((n) => __seen(n).length), null, 40000);
    const u = await p.evaluate(() => ["violeiro", "cantadeira", "tocador", "miuda"].map((n) => __seen(n).some((a) => a.querySelector('[data-look="umbrella"]'))));
    assert.deepEqual(u, [true, true, false, false]);
    assert.deepEqual(await p.evaluate(() => __look("violeiro", "viola")), [1]);
    assert.equal(await ever(p, () => __pics(".sour") > 0, 20000), false);
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "rainy", phase: "dusk" }), ...forced({ stingy: true }), timeout: 120000 });

  h.test("storm: one door opens in the sequence", async (p) => {
    await install(p);
    await until(p, () => __doors().some((f) => f >= 2), null, 60000);
    // Only this sequence: from its first open door (frames 2 to 4, or 5 to 7
    // when the doorway is turned) till the band has gone; the next sequence
    // opens a door of its own.
    const n = await p.evaluate(async () => {
      const seen = new Set();
      let t = 0;
      for (let gone = 0; t < 40000 && gone < 3; t += 100) {
        T.decor("portas").forEach((b, i) => { if (__frame(b.querySelector("[data-spot]")) >= 2) seen.add(i); });
        gone = document.querySelector("#skyfolk-show [data-sf-actor]") ? 0 : gone + 1;
        await new Promise((r) => setTimeout(r, 100));
      }
      return [seen.size, t < 40000];
    });
    assert.deepEqual(n, [1, true], "one door, and the band gone before the window's end");
  }, { mode: "window", cfg: cfg(`${ID}:lead:1`, { condition: "lightning-rainy", phase: "afternoon" }), timeout: 90000 });

  h.test("6 Jan, morning in a storm: no door, the hurried table (one slice, the bean), the umbrellas put away at the table", async (p) => {
    await install(p);
    await until(p, () => __cake() === 0, null, 15000);
    const opened = ever(p, () => __doors().some((f) => f >= 2), 60000);
    const umb = await (await until(p, () => (__cake() === 1 ? { n: document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length,
      shown: [...document.querySelectorAll('#skyfolk-show [data-look="umbrella"]')].filter((e) => e.style.visibility !== "hidden").length } : false), null, 60000)).jsonValue();
    assert.ok(umb.n >= 1);
    assert.equal(umb.shown, 0);
    await until(p, () => __pics(".reis-achado.a0") > 0, null, 15000);
    assert.equal(await p.evaluate(() => __cake()), 1);
    assert.equal(await opened, false);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "lightning-rainy", phase: "morning" }), timeout: 90000 });

  h.test("the day, freezing and dry: the one slip shows the slip frame", async (p) => {
    await install(p);
    const got = await (await until(p, () => {
      const a = ["violeiro", "cantadeira", "miuda"].flatMap((n) => __seen(n)).find((q) => { const i = q.querySelector("img.st"); return i && __frame(i) === 5; });
      return a ? { t: getComputedStyle(a.querySelector("img.st")).transform } : false;
    }, null, 80000)).jsonValue();
    assert.doesNotMatch(got.t, /NaN/);
  }, { mode: "window", cfg: cfg(`${ID}:day`, { condition: "sunny", phase: "afternoon", temperature: -4, band: "freezing" }), timeout: 120000 });

  h.test("5 Jan, dusk, on a phone: at most two doors; at a giving door the girl stands clear of the leader and the host's arm reaches the band's way", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length >= 1, null, 15000);
    assert.ok((await p.evaluate(() => T.decor("portas").length)) <= 2);
    const at = await (await until(p, () => {
      const i = __doors().findIndex((f) => f === 3 || f === 6);
      const g = __seen("miuda")[0], v = __seen("violeiro")[0];
      if (i < 0 || !g || !v || !__seen("oferta").length) return false;
      return { f: __doors()[i], door: T.rect(T.decor("portas")[i]).x, girl: T.rect(g).x, lead: T.rect(v).x };
    }, null, 90000)).jsonValue();
    const left = at.girl < at.door;
    assert.equal(at.f, left ? 6 : 3, JSON.stringify(at));
    assert.ok(Math.abs(at.lead - at.door) - Math.abs(at.girl - at.door) >= 20, JSON.stringify(at));
  }, { mode: "window", viewport: PHONE, cfg: cfg(`${ID}:lead:1`, { condition: "sunny", phase: "dusk" }), ...forced({ stingy: false }), timeout: 150000 });

  h.test("fog by day: a glow at every door, the panes lit", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length >= 1, null, 15000);
    assert.ok(await p.evaluate(() => T.decor("portas").every((b) => b.querySelector(".glow") && b.querySelector("[data-luz]"))));
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "fog", phase: "morning" }), timeout: 60000 });

  h.test("the heat: the doors stand ajar before the first note; sweat, no sunglasses", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").length >= 1, null, 15000);
    assert.ok((await p.evaluate(() => __doors())).every((f) => f === 1));
    await until(p, () => __seen("violeiro").length > 0, null, 30000);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-look="shades"]')), false);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "afternoon", temperature: 33, band: "hot" }), timeout: 60000 });

  h.test("the lit pane's glow is steady", async (p) => {
    await install(p);
    await until(p, () => T.decor("portas").some((b) => b.querySelector("[data-luz]")), null, 15000);
    const ops = await p.evaluate(async () => {
      const g = () => T.decor("portas").map((b) => b.querySelector("[data-luz]") && b.querySelector(".glow")).find(Boolean), seen = new Set();
      for (let t = 0; t < 4000; t += 200) { const e = g(); if (e) seen.add(getComputedStyle(e).opacity); await new Promise((r) => setTimeout(r, 200)); }
      return [...seen];
    });
    assert.equal(ops.length, 1, `${ops}`);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("no cards: the band strolls along the bottom of the screen and sings; no doors", async (p) => {
    await install(p);
    await until(p, () => __seen("violeiro").length && __seen("miuda").length, null, 20000);
    await until(p, () => __pics(".reis-nota") > 0, null, 30000);
    assert.equal(await p.evaluate(() => T.decor("portas").length), 0);
  }, { mode: "window", cfg: cfg(`${ID}:lead`, { condition: "sunny", phase: "afternoon" }), query: { tiles: "0", stack: "0" }, timeout: 60000 });

  for (const [date, want] of [["2027-01-04", [ID, "lead", 0]], ["2027-01-05", [ID, "lead", 1]], ["2027-01-06", [ID, "day", 0]]]) {
    h.test(`on its real dates (this show alone): ${date}`, async (p) => {
      await until(p, () => T.stage(), null, 10000);
      assert.deepEqual((await ctxOf(p)).slice(0, 3), want);
    }, { mode: "window", cfg: { ...only(ID), preview: { date, condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
  }
  h.test("7 January 2027 plays nothing of it", async (p) => {
    assert.equal(await ever(p, () => { const r = sfTest.SHOW.run; return !!(r && r.ctx && r.ctx().season === "reis-pt"); }, 6000), false);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-01-07", condition: "cloudy", phase: "afternoon" } }, timeout: 60000 });
});

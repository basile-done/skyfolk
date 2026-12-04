// Karneval on the mock dashboard: Thursday's tie-cutters (the man, the
// snip, the cut ends on their string, the doll and the streamers) and their
// walk home at dusk, Friday's doughnut handed to a spectator, Sunday's small
// float, the great parade on Rosenmontag (band, float, sweets caught),
// Shrove Tuesday (the doll taken down at dusk by two neighbours standing
// apart; carried to the heap at night, which glows only once the doll is
// out of sight and is dark again before it leaves; the cat walking home in
// the small hours), Ash Wednesday (the fountain, the washer, the fish
// supper), snow, rain and heat, every day played through once in a spread of
// weathers, the real dates, and the stroll along the bottom edge without cards. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "karneval-de";
const SUNNY = { condition: "sunny", phase: "morning" };
const cfg = (pv, wx = SUNNY) => ({ ...only(ID), seasonal_preview: pv, preview: { date: "2026-12-01", ...wx } });
const INIT = () => {
  // actors of that name that can be seen now: shown (opacity > 0.5) and on the screen
  window.__vis = (name) => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)].filter((a) => {
    const r = __rect(a);
    return +getComputedStyle(a).opacity > 0.5 && r.left < innerWidth && r.right > 0 && r.top < innerHeight && r.bottom > 0;
  });
  // the frame a picture shows now (its running transform, loops included)
  window.__fr = (img) => {
    if (!img) return null;
    const t = getComputedStyle(img).transform, m = new DOMMatrixReadOnly(t === "none" ? undefined : t);
    return Math.round(-m.m41 / img.parentNode.offsetWidth) + 0;
  };
  window.__frames = (id, sel = "img") => T.decor(id).map((b) => __fr(b.querySelector(sel)));
};
const opts = (pv, wx, extra = {}) => ({ mode: "window", cfg: cfg(pv, wx), init: INIT, ...extra });
const seen = (p, name, n = 1, timeout = 30000) => until(p, ({ name, n }) => __vis(name).length >= n, { name, n }, timeout);

describe("Karneval", () => {
  h.test("Thursday: the women meet a man on a card, his tie is snipped and another cut end hangs on the string; the doll and the streamers are up", async (p) => {
    await until(p, () => T.decor("streamers").length >= 2 && T.decor("nubbel").length === 1, null, 20000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.part, c.dayIndex]; }), ["day", 0]);
    await until(p, () => T.decor("ties").length === 1, null, 20000);
    const ends = () => p.evaluate(() => T.decor("ties")[0].querySelectorAll("img").length && [...T.decor("ties")[0].querySelectorAll("img")].filter((i) => __fr(i) > 0).length);
    const n0 = await ends();
    assert.ok(n0 >= 1, `cut ends hang from the start (${n0})`);
    await seen(p, "tie-man");
    await seen(p, "woman", 2);
    assert.ok(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="woman"]')].some((w) => w.querySelector('[data-look="key"]'))), "the leader holds the key up");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="woman"] [data-look="scissors"]'), null, 40000);
    await until(p, (n0) => [...T.decor("ties")[0].querySelectorAll("img")].filter((i) => __fr(i) > 0).length > n0, n0, 10000);
    await until(p, () => {
      const S = sfTest.season("karneval-de").internals.sprites();
      return [...document.querySelectorAll('#skyfolk-show [data-sf-actor="tie-man"] img.st')].some((i) => i.getAttribute("src") === S.tieManCut.url || i.getAttribute("src") === S.tieMan2Cut.url);
    }, null, 5000);
  }, opts(`${ID}:day`, SUNNY, { timeout: 90000 }));

  h.test("Thursday at dusk: after the snip the two women walk home, the key still held up", async (p) => {
    await p.evaluate(() => {
      // every woman who holds the key, once each: the snip's leader, then the one walking home
      const keys = new WeakSet();
      window.__keys = 0;
      window.__kt = setInterval(() => __vis("woman").forEach((w) => { if (w.querySelector('[data-look="key"]') && !keys.has(w)) { keys.add(w); __keys++; } }), 40);
    });
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="woman"] [data-look="scissors"]'), null, 60000);
    await until(p, () => __keys >= 2 && __vis("tie-man").length === 0 && __vis("woman").length >= 2, null, 60000);
  }, opts(`${ID}:day`, { condition: "cloudy", phase: "dusk" }, { timeout: 150000 }));

  h.test("Friday: the strollers carry doughnuts; one is handed to the spectator, who hops", async (p) => {
    await until(p, () => T.decor("spectators").length >= 1, null, 20000);
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor] [data-look="doughnut"]'), null, 30000);
    await until(p, () => T.decor("spectators").some((b) => __fr(b.querySelector("img")) === 3), null, 60000);
  }, opts(`${ID}:day:1`, SUNNY, { timeout: 120000 }));

  h.test("Sunday in the heat: the small float with the thrower's glasses only; dark glasses on the band and the spectators", async (p) => {
    await until(p, () => T.decor("spectators").length >= 1, null, 20000);
    const S = (k) => p.evaluate((k) => sfTest.season("karneval-de").internals.sprites()[k].url, k);
    const spec = [await S("specShades"), await S("kidShades")];
    assert.ok(await p.evaluate((spec) => T.decor("spectators").every((b) => [...b.querySelectorAll("[data-spot] img")].some((i) => spec.includes(i.getAttribute("src")))), spec), "the spectators wear glasses");
    await seen(p, "drummer");
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="drummer"] [data-look="shades"]')));
    await seen(p, "float", 1, 40000);
    const [small, glasses] = [await S("floatSmall"), await S("floatSmallShades")];
    assert.deepEqual(await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="float"] img.st')].map((i) => i.getAttribute("src"))), [small, glasses]);
  }, opts(`${ID}:day:3`, { condition: "sunny", phase: "afternoon", band: "hot" }, { timeout: 120000 }));

  h.test("Rosenmontag: the band (drummer, trumpeter), then the float with the prince; sweets reach the spectators", async (p) => {
    await until(p, () => T.decor("spectators").length >= 2, null, 20000);
    await p.evaluate(() => {
      window.__caught = 0;
      const last = new Map();
      window.__t = setInterval(() => T.decor("spectators").forEach((b, i) => {
        const f = __fr(b.querySelector("img"));
        if (f === 1 && last.get(i) !== 1) __caught++;
        last.set(i, f);
      }), 40);
    });
    await seen(p, "drummer");
    await seen(p, "trumpeter");
    await seen(p, "float", 1, 40000);
    await until(p, () => __caught >= 2, null, 40000);
  }, opts(`${ID}:day:4`, { condition: "sunny", phase: "afternoon" }, { timeout: 120000 }));

  h.test("Shrove Tuesday at night: candles carry the doll to the heap; it is out of sight before the heap glows; no doll on the corner", async (p) => {
    await until(p, () => T.decor("heap").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("nubbel").length), 0, "the doll is not hung");
    await seen(p, "candler", 2);
    const r = await (await until(p, () => {
      const f = __frames("heap", "[data-heap] img")[0];
      if (f !== 1) return false;
      const dolls = [...document.querySelectorAll('#skyfolk-show [data-look="doll"]')].filter((d) => +getComputedStyle(d).opacity > 0.05);
      return { dolls: dolls.length };
    }, null, 60000)).jsonValue();
    assert.deepEqual(r, { dolls: 0 }, "never the doll on the glowing heap");
    // the glow fades down before the heap leaves
    await p.evaluate(() => {
      window.__hg = null;
      window.__ht = setInterval(() => { const g = T.decor("heap")[0]; const e = g && g.querySelector(".kv-hg"); if (e) __hg = +getComputedStyle(e).opacity; }, 40);
    });
    await until(p, () => __hg > 0.5, null, 10000);
    await until(p, () => T.decor("heap").length === 0, null, 60000);
    assert.ok(await p.evaluate(() => __hg) < 0.1, "dark before it leaves");
  }, opts(`${ID}:day:5`, { condition: "clear-night", phase: "night", rising: false }, { timeout: 120000 }));

  h.test("Shrove Tuesday at dusk: two neighbours with candles take the doll down from its corner", async (p) => {
    await until(p, () => T.decor("nubbel").length === 1, null, 20000);
    await seen(p, "candler", 2);
    // as the doll is taken, the two stand apart (never on one spot)
    const xs = await (await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="candler"] [data-look="doll"]') && __vis("candler").map((a) => { const r = __rect(a); return (r.left + r.right) / 2; }), null, 60000)).jsonValue();
    assert.equal(xs.length, 2);
    assert.ok(Math.abs(xs[0] - xs[1]) >= 18, `${xs}`);
    await until(p, () => T.decor("nubbel").length === 0, null, 20000);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="candler"] [data-look="doll"]')), "carried off");
  }, opts(`${ID}:day:5`, { condition: "cloudy", phase: "dusk" }, { timeout: 120000 }));

  h.test("Shrove Tuesday in the small hours: a cat walks home alone; the doll still hangs", async (p) => {
    await until(p, () => T.decor("nubbel").length === 1, null, 20000);
    await seen(p, "cat", 1, 40000);
    assert.equal(await p.evaluate(() => __vis("candler").length), 0);
  }, opts(`${ID}:day:5`, { condition: "clear-night", phase: "night", rising: true }, { timeout: 90000 }));

  h.test("Ash Wednesday: a fountain on a card, the washer holds up an empty purse; at dusk the fish supper; only scraps of streamers", async (p) => {
    await until(p, () => T.decor("fountain").length === 1, null, 20000);
    assert.equal(await p.evaluate(() => T.decor("nubbel").length), 0);
    await seen(p, "washer");
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="washer"] [data-look="purse"]'), null, 40000);
    await until(p, () => T.decor("fish-plate").length === 1, null, 40000);
  }, opts(`${ID}:after`, { condition: "cloudy", phase: "dusk" }, { timeout: 120000 }));

  h.test("snow: caps on the cards; a sweet thrown to the child sinks into the snow and the child digs it out", async (p) => {
    await until(p, () => T.decor("snow-caps").length >= 2 && T.decor("spectators").length >= 1, null, 20000);
    await seen(p, "drummer");
    await until(p, () => T.decor("spectators").some((b) => __fr(b.querySelector("img")) === 4), null, 60000);
  }, opts(`${ID}:day:2`, { condition: "snowy", phase: "morning" }, { timeout: 120000 }));

  h.test("rain: umbrellas for the band, none on the float (the prince's bouquet is his roof)", async (p) => {
    await seen(p, "drummer");
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="drummer"] [data-look="umbrella"]')));
    await seen(p, "float", 1, 40000);
    assert.equal(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-sf-actor="float"] [data-look="umbrella"]')), false);
  }, opts(`${ID}:day:4`, { condition: "rainy", phase: "afternoon" }, { timeout: 120000 }));

  h.test("every day plays one sequence to its end in a spread of weathers", async (p) => {
    const bad = await p.evaluate(async () => {
      sfTest.SHOW.stop();
      sfTest.SHOW.FIRST = 1e9;
      sfTest.SHOW.runMs = () => 1;
      const W = [
        { condition: "windy", phase: "afternoon", band: "warm" }, { condition: "snowy", phase: "night", band: "freezing" }, { condition: "fog", phase: "dawn", band: "cold" },
        { condition: "lightning-rainy", phase: "dusk", band: "mild" }, { condition: "exceptional", phase: "morning", band: "cool" }, { condition: "sunny", phase: "afternoon", band: "hot" },
        { condition: "rainy", phase: "night", band: "cool", rising: true },
      ];
      const out = [];
      const parts = ["day:0", "day:1", "day:2", "day:3", "day:4", "day:5", "after"];
      for (let i = 0; i < parts.length; i++) for (const k of [i, i + 3]) {
        const w = W[k % W.length];
        wb.setPreview({ date: "2026-08-15", ...w });
        const v = await Promise.race([wb.playSeasonal(`karneval-de:${parts[i]}`), T.sleep(90000).then(() => "timeout")]);
        if (v !== true) out.push(`${parts[i]} in ${JSON.stringify(w)}: ${v}`);
      }
      return out;
    });
    assert.deepEqual(bad, []);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2026-08-15", ...SUNNY } }, init: INIT, timeout: 900000 });

  h.test("on its real dates (this show alone): 8 Feb 2027 is Rosenmontag; 11 Feb plays nothing of Karneval", async (p) => {
    await until(p, () => T.stage(), null, 10000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part, c.dayIndex]; }), [ID, "day", 4]);
    await p.evaluate(() => wb.setPreview({ date: "2027-02-11", condition: "cloudy", phase: "morning" }));
    await until(p, () => !sfTest.seasonFor(wb), null, 10000);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-02-08", condition: "cloudy", phase: "morning" } }, timeout: 60000 });

  h.test("on a phone with no cards: the parade strolls along the bottom edge", async (p) => {
    await seen(p, "drummer");
    assert.equal(await p.evaluate(() => T.decor("spectators").length), 0);
  }, { ...opts(`${ID}:day:2`), viewport: PHONE, query: { tiles: "0" }, timeout: 90000 });
});

// St. Urho's Day on the mock dashboard: one assertion per review link, the
// weathers, a phone with no card, and a scene stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "st-urhos-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: ID, preview: { date: "2027-03-16", temperature: 11, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 200000 };
// A recorder, ten times a second: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => ({
      n: a.dataset.sfActor, pose: a.dataset.pose || "", hat: a.dataset.hat, eaten: a.dataset.eaten, back: a.dataset.back, look: a.dataset.look,
      x: Math.round(a.getBoundingClientRect().left), y: Math.round(a.getBoundingClientRect().bottom),
    }));
    __rec.push({ actors, umbrella: !!root.querySelector('[data-look="umbrella"]'), drops: root.querySelectorAll('[data-ur="drop"]').length });
  }, 100);
});
const of = (s, n) => s.actors.filter((a) => a.n === n);
const has = (s, n, pose) => of(s, n).some((a) => a.pose === pose);
const seen = async (p, fn, ms = 90000) => { await until(p, `__rec.some(${fn})`, null, ms); };
const rec = (p) => p.evaluate(() => __rec);
const any = (r, fn) => r.some(fn);
// The scene ends (nobody on screen) and the next one starts, with no error on the way.
const next = async (p) => {
  const n = await p.evaluate(() => __rec.length);
  await until(p, `(() => { const r = __rec.slice(${n}), e = r.findIndex((s) => !s.actors.length); return e >= 0 && r.slice(e).some((s) => s.actors.length); })()`, null, 120000);
  assert.deepEqual(p.errs, []);
};
const H = `const of=(s,n)=>s.actors.filter(a=>a.n===n);`;

describe("St. Urho's Day", () => {
  h.test("links 5 and 1-3, a morning: the green hat, then the shout, the fork in the ground, the leaps and the bow", async (p) => {
    await install(p);
    await seen(p, '(s) => s.actors.some((a) => a.n === "urho" && a.pose === "belt")', 120000);
    await seen(p, '(s) => s.actors.some((a) => a.n === "hopper" && a.pose === "bow")');
    const r = await rec(p);
    assert.ok(any(r, (s) => of(s, "man").some((a) => a.hat === "1") && has(s, "woman", "armHigh")), "link 5: her arm up at the hat on his head");
    assert.ok(any(r, (s) => has(s, "urho", "breathe") && of(s, "fork").length === 1), "link 3");
    assert.ok(any(r, (s) => has(s, "urho", "shout") && of(s, "marks").length && has(s, "hopper", "blown")), "link 1");
    assert.ok(any(r, (s) => has(s, "hopper", "leap")) && any(r, (s) => has(s, "hopper", "bow")), "link 2");
    assert.ok(any(r, (s) => of(s, "vine").some((a) => a.eaten === "0")) && any(r, (s) => of(s, "vine").some((a) => a.eaten === "1")), "C17");
    assert.ok(r.every((s) => !s.umbrella), "no umbrella");
    await next(p);
  }, { ...view, cfg: cfg() });

  h.test("link 4, dawn: grasshoppers with napkins at the grapes", async (p) => {
    await install(p);
    await seen(p, `(s) => { ${H} return of(s, "hopper").filter((a) => a.pose.startsWith("bib")).length === 4; }`);
    const r = await rec(p);
    assert.ok(any(r, (s) => of(s, "vine").length && has(s, "hopper", "held")), "it ties its leaf");
    await next(p);
  }, { ...view, cfg: cfg({ phase: "dawn" }) });

  h.test("link 6, afternoon: pot, pan and the long model on poles, then the shoe and the pointing", async (p) => {
    await install(p);
    await seen(p, '(s) => s.actors.some((a) => a.n === "woman" && a.pose === "point")');
    const r = await rec(p);
    for (const n of ["girl", "boy", "model"]) assert.ok(any(r, (s) => of(s, n).length), `link 6: ${n}`);
    assert.ok(any(r, (s) => has(s, "man", "bend")));
    await next(p);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });

  h.test("link 7, dusk: the soup, the visitor on the pot and the finger on the lips", async (p) => {
    await install(p);
    await seen(p, '(s) => s.actors.some((a) => a.n === "girl" && a.pose === "finger") && s.actors.some((a) => a.n === "tiny")');
    const r = await rec(p);
    assert.ok(any(r, (s) => of(s, "table").length && of(s, "wall").length && of(s, "piece").length === 0));
    await seen(p, '(s) => s.actors.some((a) => a.n === "piece")');
    await seen(p, `(s) => { ${H} return of(s, "girl").length && of(s, "bowl").length === 4; }`);
    const all = await rec(p), visit = all.filter((s) => of(s, "tiny").length);
    assert.ok(visit.length && visit.every((s) => has(s, "woman", "sitAway") && has(s, "man", "toBoy") && has(s, "boy", "overBread")), "nobody but the girl looks at the pot while it is there");
    await next(p);
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false }) });

  h.test("link 8, night: the grasshopper with the end of the scarf", async (p) => {
    await install(p);
    await seen(p, '(s) => s.actors.some((a) => a.n === "hopper" && a.pose === "wrap") && s.actors.some((a) => a.n === "scarf")');
    await next(p);
  }, { ...view, cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }) });

  h.test("link 9, rain: drops fly off the vine, no umbrella", async (p) => {
    await install(p);
    await seen(p, "(s) => s.drops > 0", 120000);
    await seen(p, `(s) => s.actors.some((a) => a.n === "splash")`, 120000);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ condition: "rainy" }) });

  h.test("link 10, storm: the marks blown back, a second shout", async (p) => {
    await install(p);
    await seen(p, '(s) => s.actors.some((a) => a.n === "marks" && a.back === "1")', 120000);
    await seen(p, '(s) => s.actors.some((a) => a.n === "urho" && a.pose === "flinch")');
    await seen(p, '(s) => s.actors.some((a) => a.n === "hopper" && a.pose === "leap")');
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });

  h.test("link 11, snow and frost: the white cloud of breath", async (p) => {
    await install(p);
    await seen(p, '(s) => s.actors.some((a) => a.n === "cloud")', 120000);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -8 }) });

  h.test("link 12, strong wind: the model's streamers to one side", async (p) => {
    await install(p);
    await seen(p, '(s) => s.actors.some((a) => a.n === "model" && a.look === "wind")');
  }, { ...view, cfg: cfg({ condition: "windy", phase: "afternoon", rising: false }) });

  h.test("link 13, heat: leaves as fans", async (p) => {
    await install(p);
    await seen(p, '(s) => s.actors.some((a) => a.n === "hopper" && a.pose === "fan1")', 120000);
  }, { ...view, cfg: cfg({ temperature: 27 }) });

  h.test("link 14, a phone with no wide card: Urho along the bottom, grasshoppers ahead of him", async (p) => {
    await install(p);
    await seen(p, `(s) => { ${H} const u = of(s, "urho")[0], g = of(s, "hopper"); return u && g.length === 2 && g.every((a) => a.x > u.x) && u.y > innerHeight - 60; }`);
    await next(p);
  }, { ...view, query: { cols: "4", stack: "0" }, cfg: cfg() });

  h.test("fog, and a scene stopped halfway leaves no error", async (p) => {
    await install(p);
    await seen(p, '(s) => s.actors.some((a) => a.n === "fog") || s.actors.some((a) => a.n === "woman")');
    await p.evaluate(() => window.scrollBy(0, 40));
    await p.waitForTimeout(2500);
    assert.deepEqual(p.errs, []);
  }, { ...view, cfg: cfg({ condition: "fog" }) });
});

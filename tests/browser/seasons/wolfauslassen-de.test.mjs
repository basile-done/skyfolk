// Wolfauslassen on the mock dashboard: the round at the farmhouse (the march
// in, the door, the raised stick and the silence, the verse, the coin, off
// again), the small hours with the bells at rest, each weather's change, and
// the march along the bottom of a screen with no wide card. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "wolfauslassen-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-11-10", temperature: 7, condition: "partlycloudy", phase: "dusk", ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// A recorder, every 50 ms: what is on screen, as one state per sample.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().left < innerWidth && a.getBoundingClientRect().right > 0;
    const all = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].filter(seen);
    const house = document.querySelector('[data-sf-decor="wo-house"] [data-spot]');
    const ringers = all("ringer"), hirte = all("hirte")[0];
    __rec.push({
      t: performance.now(), n: ringers.length, f: ringers.map(frame), h: hirte ? frame(hirte) : -1,
      names: [...new Set([...root.querySelectorAll("[data-sf-actor]")].map((a) => a.dataset.sfActor))],
      heard: all("heard").length, door: house ? house.dataset.key : null, light: house ? house.dataset.light : null, sash: house ? house.dataset.sash : null,
      coin: !!document.querySelector('#skyfolk-show [data-wo="coin"]'), falling: root.querySelectorAll('[data-wo="falling"]').length,
      masked: [...root.querySelectorAll('[data-sf-actor="ringer"] .sq')].filter((e) => e.style.maskImage).length, fixed: !!hirte && "sfFixed" in hirte.dataset,
      looks: [...new Set([...root.querySelectorAll('[data-sf-actor="ringer"] [data-look]')].map((e) => e.dataset.look))],
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
      tilt: [...root.querySelectorAll('[data-sf-actor="ringer"], [data-sf-actor="hirte"]')].map((a) => (a.querySelector(".sq") || a).style.transform),
      mark: [...root.querySelectorAll('[data-look="marks"]')].map((m) => getComputedStyle(m).opacity),
      bells: document.querySelectorAll('[data-sf-decor="wo-house"] [data-bell]').length, lifted: all("bell").length, lantern: !!root.querySelector('[data-look="lantern"], [data-sf-actor="lantern"]'),
    });
  }, 50);
});
const RING = (f) => f !== 6 && f !== 9 && f !== 4;
const still = (s, n) => s.n === n && s.f.every((f) => f === 6) && s.h >= 7;
const rec = (p) => p.evaluate(() => __rec);
// The round up to the march off.
const round = async (p, n = 6) => {
  await install(p);
  await until(p, (n) => __rec.some((s) => s.n === n && s.f.every((f) => f === 6) && s.h === 8), n, 30000);
  await until(p, (n) => { const i = __rec.findIndex((s) => s.h === 14); return i >= 0 && __rec.slice(i).some((s) => s.h < 4 && s.n === n && s.f.some((f) => f !== 6)); }, n, 30000);
  return rec(p);
};
// The steps of a round, in order, on any weather.
const steps = (r, n) => {
  const first = (ok, from = 0) => { const i = r.findIndex((s, j) => j >= from && ok(s)); assert.ok(i >= 0, ok.toString()); return i; };
  const march = first((s) => s.door === "shut" && s.h === 6 && s.n === n && s.f.every(RING));
  const open = first((s) => s.door === "open", march);
  const up = first((s) => still(s, n) && s.h === 8, open);
  const talk = first((s) => (s.h === 9 || s.h === 10) && s.f.every((f) => f === 6), up);
  const coin = first((s) => s.door === "coin" && s.h === 12, talk); // in his palm, the fingers still on it
  assert.ok(r.every((s) => !s.coin), "the coin is never on its own in the air");
  const off = first((s) => s.h <= 7 && s.f.some(RING), coin); // the stick falling, ringing again
  first((s) => s.h < 4 && s.f.some(RING), off); // and they march off
  assert.ok(r.slice(up, off).every((s) => s.f.every((f) => f === 6) && s.heard === 0), "no bell rings between the stick's rise and its fall");
  return { march, open, up, talk, coin, off, silence: r[talk].t - r[up].t };
};

describe("Wolfauslassen", () => {
  h.test("dusk: heard first, the march to the shut door, the stick and 2 s of silence, the verse, the coin, off again", async (p) => {
    const r = await round(p);
    const s = steps(r, 6);
    const moving = r.slice(0, s.open).filter((x) => x.n >= 3 && x.h < 4);
    assert.ok(moving.length && moving.every((x) => new Set(x.f).size === 1), "everybody in one step on the march");
    assert.ok(r.findIndex((x) => x.heard) < r.findIndex((x) => x.n), "marks at the edge before anybody is seen");
    assert.ok(r.slice(0, s.open).some((x) => x.door === "curtain"));
    assert.ok(s.silence > 1700, `${s.silence}`);
    assert.deepEqual([r[s.march].light, r[s.march].sash], ["dusk", "0"]);
    for (const x of r) assert.ok(x.names.every((n) => ["ringer", "hirte", "heard"].includes(n)), `${x.names}`);
  }, { ...view, cfg: cfg() });
  h.test("night: the same, window and door brighter", async (p) => {
    const r = await round(p);
    steps(r, 6);
    assert.ok(r.some((x) => x.light === "night"));
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: false }) });
  h.test("small hours: a dark house, six bells, one lifted with a lantern beside", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.bells === 6 && s.light === "off"), null, 20000);
    await until(p, () => __rec.some((s) => s.bells === 5 && s.lifted === 1 && s.h === 6 && s.lantern), null, 30000);
    await until(p, () => { const i = __rec.findIndex((s) => s.lifted === 1); return __rec.slice(i).some((s) => s.bells === 6 && !s.lifted); }, null, 30000);
    assert.ok((await rec(p)).every((s) => s.n === 0 && s.heard === 0));
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: true }) });
  h.test("night, rain: drops off the bells, no umbrella", async (p) => {
    const r = await round(p);
    assert.ok(r.some((x) => x.looks.includes("drops")));
    const up = r.findIndex((x) => x.h === 8);
    assert.ok(r.some((x) => x.falling), "the last drops fall");
    assert.ok(r.slice(up).filter((x) => x.t > r[up].t + 600 && x.f.every((f) => f === 6)).every((x) => !x.falling), "and are gone");
    assert.ok(r.every((x) => !x.umbrella));
  }, { ...view, cfg: cfg({ condition: "rainy", phase: "night", rising: false }) });
  h.test("storm: two pairs, a silence of 1 s, the door shut fast", async (p) => {
    const r = await round(p, 4);
    const s = steps(r, 4);
    assert.ok(s.silence < 1700, `${s.silence}`);
    assert.ok(r.every((x) => x.n <= 4));
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("night, snow and frost: snow on caps and bells, one slip", async (p) => {
    const r = await round(p);
    assert.ok(r.some((x) => x.looks.includes("snowcap")));
    assert.ok(r.some((x) => x.f.includes(5) && x.f.includes(9)), "one slips and the others look");
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -3, phase: "night", rising: false }) });
  h.test("fog: the bank first, marks in it, the bells clear before their wearers and the Hirte; marks fewer and pale", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.n === 6 && s.f.every((f) => f === 6)), null, 30000);
    const r = await rec(p), first = (ok) => r.findIndex(ok);
    assert.ok(first((s) => s.names.includes("fog")) <= first((s) => s.heard), "the bank stands first");
    assert.ok(first((s) => s.heard) < first((s) => s.h >= 0 || s.n), "marks before anybody");
    const bells = first((s) => s.n);
    assert.ok(r[bells].masked && bells <= first((s) => s.h >= 0), "a bell is the first thing clear, its wearer's head still in the fog");
    const x = r.find((s) => s.n === 6);
    assert.ok(x.mark.every((o) => +o < 0.6), `${x.mark}`);
  }, { ...view, cfg: cfg({ condition: "fog" }) });
  h.test("wind: everybody leaning the same way", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.n === 6 && s.h >= 0), null, 25000);
    const x = (await rec(p)).find((s) => s.n === 6 && s.h >= 0);
    assert.ok(x.tilt.length === 7 && x.tilt.every((t) => t === "rotate(-10deg)"), `${x.tilt}`);
  }, { ...view, cfg: cfg({ condition: "windy" }) });
  h.test("14 degrees: a window sash open with a second head", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.sash === "1" && s.n === 6), null, 25000);
  }, { ...view, cfg: cfg({ temperature: 14 }) });
  h.test("no card wide enough: the Hirte and two pairs along the bottom, stopped dead under the raised stick", async (p) => {
    await install(p);
    await until(p, () => { const i = __rec.findIndex((s) => s.h === 8 && s.n === 4 && s.f.every((f) => f === 6)); return i >= 0 && __rec.slice(i).some((s) => s.h < 4 && s.f.some((f) => f !== 6)); }, null, 40000);
    const r = await rec(p);
    assert.ok(r.every((s) => s.door === null && s.n <= 4));
    assert.ok(r.some((s) => s.fixed));
  }, { ...view, cfg: cfg(), query: { cols: "4", stack: "0" } });
});

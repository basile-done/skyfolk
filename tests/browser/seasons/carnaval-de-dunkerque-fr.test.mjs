// Carnaval de Dunkerque on the mock dashboard: one test per review link (the
// band and its push, the herrings, the round, the ball, the gulls, the door,
// the trunk, the hat on its stand, the weathers, the march along the bottom).
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "carnaval-de-dunkerque-fr";
const SUN = "2027-02-07", MON = "2027-02-08", SAT = "2027-02-06";
const at = (part, date, preview = {}, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: { ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 7, condition: "sunny", phase: "afternoon", ...preview } }, ...more });
const beat = (p, b, ms = 60000) => until(p, (b) => document.querySelector("#skyfolk-show [data-dk-beat]")?.dataset.dkBeat === b || document.querySelector(`#skyfolk-show[data-dk-beat="${b}"]`), b, ms);
// The scene ends and the next one starts (some leave "start" at once, so every change is watched).
const next = (p) => p.evaluate((ms) => new Promise((done, fail) => {
  const o = new MutationObserver((list) => { if (list.some((r) => r.oldValue === "start" || r.target.dataset.dkBeat === "start")) { o.disconnect(); done(); } });
  o.observe(document.documentElement, { subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ["data-dk-beat"] });
  setTimeout(() => { o.disconnect(); fail(new Error("no next scene")); }, ms);
}), 100000);
const scene = (p, s, ms = 60000) => until(p, (s) => document.querySelector("[data-dk-scene]")?.dataset.dkScene === s, s, ms);
// What is seen: each actor's name, place, frame and facing, and its worn pictures.
const look = (p) => p.evaluate(() => {
  const frame = (img, w) => (img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / w) : -1);
  const A = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
    const r = a.getBoundingClientRect();
    return { n: a.dataset.sfActor, x: r.left + r.width / 2, y: r.bottom, top: r.top, h: r.height, z: +a.style.zIndex, fixed: "sfFixed" in a.dataset, f: frame(a.querySelector("img.st"), r.width),
      worn: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), umbF: [...a.querySelectorAll('[data-look="long-umbrella"] img')].map((i) => frame(i, i.parentNode.offsetWidth))[0] };
  });
  return { A, dk: [...document.querySelectorAll("#skyfolk-show [data-dk]")].map((e) => e.dataset.dk), sharedUmbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]') };
});
const named = (s, n) => s.A.filter((a) => a.n === n);
const people = (s) => s.A.filter((a) => ["grande", "dame", "frac", "fleurs", "patch", "boa"].includes(a.n));
const umbrellas = (s) => s.A.filter((a) => a.worn.includes("long-umbrella"));

describe("Carnaval de Dunkerque", () => {
  h.test("Sunday afternoon, band: the drum major ahead, then the push under two long umbrellas", async (p) => {
    await until(p, () => document.querySelectorAll('[data-sf-actor="horn"]').length, null, 30000);
    await p.waitForTimeout(3500);
    const s = await look(p), x = (n) => named(s, n)[0].x;
    assert.ok(x("drummajor") > x("drum") && x("drum") > x("fife") && x("fife") > x("horn"), "drum major, drum, fife, horn");
    await beat(p, "push");
    await p.waitForTimeout(900);
    const t = await look(p);
    assert.equal(people(t).length, 6);
    assert.equal(umbrellas(t).length, 2);
    assert.equal(named(t, "drummajor")[0].f, 5, "the staff up");
    // 25 and 26 are the same two poses with the hats jogged
    assert.deepEqual(people(t).map((a) => ({ 25: 9, 26: 10 })[a.f] || a.f).sort((a, b) => a - b), [9, 9, 9, 10, 10, 10], "one row holds, one pushes");
    assert.equal(named(t, "pusharm").length, 3, "a hand on each back in front");
    assert.ok(!t.sharedUmbrella);
    await next(p);
  }, at("day", SUN));

  h.test("Sunday, the second sequence is the herrings: one in the air, sleeved hands, raised hands", async (p) => {
    await until(p, () => document.querySelector('[data-sf-actor="balcony"]'), null, 120000);
    assert.equal(named(await look(p), "hands").length, 0, "no hands before they come over the railing");
    await beat(p, "flying", 40000);
    const s = await look(p);
    assert.ok(s.dk.includes("herring"));
    assert.equal(named(s, "hands").length, 2);
    assert.equal(named(s, "balcony").length, 1);
    assert.ok(people(s).some((a) => a.f === 11), "arms raised");
    await until(p, () => document.querySelector('#skyfolk-show [data-look="fish-hat"]'), null, 40000);
    await beat(p, "held", 40000);
    const t = await look(p);
    assert.ok(t.A.some((a) => a.worn.includes("fish-hat")), "one on a hat");
    assert.ok(people(t).some((a) => a.f === 19), "the neighbour points");
    assert.equal(people(t).filter((a) => a.f === 39 && a.worn.includes("fish")).length, 2, "two hold theirs up");
    await next(p);
  }, at("day", SUN));

  h.test("Monday, the second sequence is the band again, no balcony", async (p) => {
    await beat(p, "push");
    await beat(p, "on");
    await beat(p, "start", 40000);
    await beat(p, "push", 60000);
    const s = await look(p);
    assert.equal(named(s, "drummajor").length, 1);
    assert.equal(named(s, "balcony").length, 0);
  }, at("day", MON));

  h.test("Sunday dusk: the ring before and behind the bandstand, then all kneeling, hands raised", async (p) => {
    await beat(p, "round");
    await p.waitForTimeout(1500);
    const s = await look(p);
    assert.equal(named(s, "bandstand").length, 1);
    assert.deepEqual([...new Set(people(s).map((a) => a.z))].sort(), [1, 3]);
    await beat(p, "raised");
    await p.waitForTimeout(500);
    const t = await look(p);
    assert.ok(people(t).length === 6 && people(t).every((a) => a.f === 15));
    await next(p);
  }, at("day", SUN, { phase: "dusk" }));

  h.test("Sunday night, the ball: a hat handed in at the hatch, couples dancing", async (p) => {
    await beat(p, "shelf");
    const s = await look(p);
    assert.equal(named(s, "hatchwoman").length, 1);
    assert.equal(named(s, "couple").length, 4);
    assert.ok(named(s, "couple").every((a) => a.f === 21 || a.f === 22));
    await next(p);
  }, at("day", SUN, { phase: "night" }));

  h.test("Sunday morning: two call like gulls, then three arm in arm", async (p) => {
    await beat(p, "embrace");
    assert.equal(named(await look(p), "embrace").length, 1, "the two in each other's arms");
    await beat(p, "call");
    await p.waitForTimeout(400);
    assert.equal(people(await look(p)).filter((a) => a.f === 17).length, 2);
    await beat(p, "row");
    await p.waitForTimeout(2600);
    const s = await look(p);
    assert.equal(people(s).length, 3);
    assert.equal(umbrellas(s).length, 1);
    await next(p);
  }, at("day", SUN, { phase: "morning" }));

  h.test("Sunday small hours: the propped umbrella, the hat on its handle, a gull", async (p) => {
    await beat(p, "tilt");
    const s = await look(p);
    for (const n of ["house-door", "propped", "hung-hat", "gull"]) assert.equal(named(s, n).length, 1, n);
    assert.equal(people(s).length, 0);
    await next(p);
  }, at("day", SUN, { phase: "night", rising: true }));

  h.test("Saturday morning: a fur coat, a wig, one more feather", async (p) => {
    await beat(p, "coat");
    await until(p, () => document.querySelector('[data-look="held-coat"]'), null, 10000);
    await until(p, () => document.querySelector('[data-look="held-wig"]'), null, 20000);
    await beat(p, "pin");
    await until(p, () => document.querySelector('[data-look="pin-feather"]'), null, 10000);
    await beat(p, "dressed", 30000);
    await next(p);
  }, at("lead", SAT, { phase: "morning" }));

  h.test("Saturday small hours: the plain hat under the lamp, a cat", async (p) => {
    await beat(p, "sniff");
    const s = await look(p);
    for (const n of ["lamp", "hatstand", "trunk", "cat"]) assert.equal(named(s, n).length, 1, n);
    assert.equal(named(s, "cat")[0].f, 3, "up on its hind legs, at the feather");
    assert.ok(s.dk.includes("plain") && !s.dk.includes("extra"));
    await next(p);
  }, at("lead", SAT, { phase: "night", rising: true }));

  h.test("rain: clear capes, long umbrellas only", async (p) => {
    await beat(p, "push");
    const s = await look(p);
    assert.equal(umbrellas(s).length, 2);
    assert.ok(umbrellas(s).every((a) => a.umbF < 2), "open");
    assert.ok(!s.sharedUmbrella);
    await next(p);
  }, at("day", SUN, { condition: "rainy" }));

  h.test("storm: the second sequence is the band, umbrellas closed, no balcony", async (p) => {
    await beat(p, "push");
    await beat(p, "start", 40000);
    await beat(p, "push", 60000);
    const s = await look(p);
    assert.equal(named(s, "balcony").length, 0);
    assert.ok(umbrellas(s).length === 2 && umbrellas(s).every((a) => a.umbF >= 2));
    await next(p);
  }, at("day", SUN, { condition: "lightning-rainy" }));

  h.test("strong wind: a feather sails off, a hand on a hat", async (p) => {
    await until(p, () => document.querySelector('#skyfolk-show [data-dk="loose"]'), null, 60000);
    await until(p, () => document.querySelector('[data-sf-actor="frac"]'), null, 1000);
    await next(p);
  }, at("day", SUN, { condition: "windy" }));

  h.test("-5 degrees at dusk: steam over the ring", async (p) => {
    await beat(p, "round");
    assert.ok((await look(p)).dk.includes("steam"));
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor] [data-dk="breath"]'), null, 10000); // it goes with the figure
    await next(p);
  }, at("day", SUN, { phase: "dusk", temperature: -5 }));

  h.test("no wide card: the drum major, the drum and a row of three along the bottom", async (p) => {
    await beat(p, "push");
    const s = await look(p);
    assert.equal(named(s, "drummajor").length + named(s, "drum").length, 2);
    assert.equal(named(s, "fife").length + named(s, "horn").length, 0);
    assert.equal(people(s).length, 3);
    assert.ok(s.A.every((a) => a.fixed && a.y > 700), "along the bottom");
    await next(p);
  }, at("day", SUN, {}, { query: { cols: "4", stack: "0" } }));

  h.test("stopped halfway (a scroll, then the tab hidden): no error", async (p) => {
    await beat(p, "push");
    await p.evaluate(() => T.scrollBy(120));
    await p.waitForTimeout(2500);
    await beat(p, "start", 40000);
    await p.waitForTimeout(3000);
    await p.evaluate(() => T.hide());
    await p.waitForTimeout(3000);
  }, at("day", SUN, { condition: "windy" }));
});

// Meierblis on the mock dashboard: the review links one by one (the stack's
// states, who is on screen and doing what, the weather's changes, the narrow
// screen). Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "meierblis-nl";
const at = (tokens, query = {}) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: only(ID), query: { shows: ID, sf_preview: tokens, ...(query.cols ? query : { demo: "home" }) } });
const day = (cond, phase, rising, temp, more = "") => `${ID}:day,${cond},${phase},rising:${rising},${more}${temp},2027-04-30`;
// A recorder, every 80 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const I = sfTest.season("meierblis-nl").internals;
    const frame = (el) => { const img = el.querySelector("img.st") || el.querySelector("img"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) : -1; };
    const seen = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
    const people = seen.filter((a) => a.dataset.v).map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, v: a.dataset.v, f: frame(a), x: r.x + r.width / 2, y: r.bottom, lean: (a.querySelector(".sq") || a).style.transform, looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) }; });
    const stacks = [...document.querySelectorAll('[data-sf-decor="meierblis"] .ember-f')];
    const s = stacks.at(-1), box = s && s.getBoundingClientRect();
    const state = s ? Object.keys(I.STATES).find((k) => { const v = I.STATES[k], f = frame(s); return Array.isArray(v) ? f >= v[0] && f < v[0] + v[1] : v === f; }) : null;
    __rec.push({
      state, sx: box ? box.x + box.width / 2 : null, people,
      names: [...new Set(seen.map((a) => a.dataset.sfActor))], pieces: seen.filter((a) => a.dataset.sfActor === "piece").length,
      smoke: !!document.querySelector(".mb-smoke"), small: !!document.querySelector('[data-sf-decor="meierblis-small"]'), village: !!document.querySelector('[data-sf-decor="meierblis-village"]'),
      fog: !!document.querySelector('[data-sf-decor="meierblis"] [data-k="fog"]'), steam: !!document.querySelector(".mb-steam"), breath: !!document.querySelector(".mb-breath"),
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 80);
});
const wait = async (p, fn, arg, t = 60000) => { await until(p, fn, arg, t); return p.evaluate(() => __rec); };
const frames = (p, name) => p.evaluate((n) => sfTest.season("meierblis-nl").internals.F[n], name);
const run = (tokens, body, query) => [async (p) => { await install(p); await body(p); }, at(tokens, query)];
const has = (r, n, f) => r.some((s) => s.people.some((q) => q.n === n && (f == null || q.f === f)));

describe("Meierblis", () => {
  h.test("night: a burning stack, four grown-ups, three children with sticks at a small fire; one bites; the old man sits with a potato", ...run(day("clear-night", "night", 0, 9), async (p) => {
    const F = await p.evaluate(() => sfTest.season("meierblis-nl").internals.F);
    const r = await wait(p, (F) => __rec.some((s) => s.people.some((q) => q.n === "old" && q.f === F.HAS)), F);
    assert.ok(r.every((s) => !s.state || s.state === "burn"), "burns at once, never seen lit");
    const x = r.find((s) => s.people.length === 7);
    assert.ok(x && x.small && x.village);
    const kids = x.people.filter((q) => q.n === "child");
    // (left to right: the long stick furthest out, the one held up, the one across the fire)
    assert.deepEqual([...kids].sort((a, b) => a.x - b.x).map((q) => q.f), [F.OVER, F.HIGH, F.STICK]);
    const adults = x.people.filter((q) => q.n !== "child");
    assert.ok(adults.every((q) => q.x > x.sx) && Math.min(...kids.map((q) => q.x)) > Math.max(...adults.map((q) => q.x)), "the small fire apart, beyond the grown-ups");
    for (const f of [F.TALK, F.LAUGH, F.WARM, F.BACK, F.BLOW, F.TAKE, F.BITE, F.OFFER]) assert.ok(r.some((s) => s.people.some((q) => q.f === f)), `frame ${f}`);
    assert.ok(r.every((s) => !s.umbrella));
  }));
  h.test("dusk: the torch into the foot, unlit until she stands with the others, then the glow climbs", ...run(day("partlycloudy", "dusk", 0, 11), async (p) => {
    const F = await p.evaluate(() => sfTest.season("meierblis-nl").internals.F);
    const r = await wait(p, (F) => __rec.some((s) => s.state === "burn" && s.people.some((q) => q.f === F.POINT)), F);
    const bend = r.findIndex((s) => s.names.includes("torch") && s.people.some((q) => q.n === "lighter" && q.f === F.BEND));
    const lit = r.findIndex((s) => s.state === "lit1");
    assert.ok(bend >= 0 && lit > bend);
    assert.ok(r.slice(0, lit).every((s) => !s.state || s.state === "f"), "nothing burning before");
    const back = r[lit].people, she = back.find((q) => q.n === "lighter"), man = back.find((q) => q.n === "man");
    assert.ok(she && man && Math.abs(she.x - man.x) < 40, "she stands with the others");
    const order = ["lit1", "lit2", "lit3", "burn"].map((k) => r.findIndex((s) => s.state === k));
    assert.deepEqual([...order].sort((a, b) => a - b), order);
    assert.ok(has(r, "child", F.POINT) && has(r, "man", F.LOOK));
  }));
  h.test("afternoon: the trailer's prunings onto the stack; then a child in the hut and a tower; full and unlit", ...run(day("sunny", "afternoon", 0, 12), async (p) => {
    const F = await p.evaluate(() => sfTest.season("meierblis-nl").internals.F);
    const r = await wait(p, (F) => __rec.some((s) => s.pieces === 4 && s.people.some((q) => q.f === F.CHEER)), F, 90000);
    const rig = r.findIndex((s) => s.names.includes("rig")), fall = r.findIndex((s) => s.names.includes("prunings")), tipped = r.findIndex((s) => s.state === "fT");
    assert.ok(rig >= 0 && fall > rig && tipped > fall);
    assert.ok(r.some((s) => s.people.some((q) => q.f === F.SIT && q.n === "child")), "one sits in the hut");
    assert.ok(r.every((s) => !s.state || s.state === "f" || s.state === "fT"));
  }));
  h.test("two days before, morning: a half stack, a bundle in both arms, a plank under the child's", ...run(`${ID}:lead:0,sunny,morning,rising:1,10,2027-04-28`, async (p) => {
    const F = await p.evaluate(() => sfTest.season("meierblis-nl").internals.F);
    const r = await wait(p, () => __rec.some((s) => s.state === "hL"), null);
    assert.ok(r.some((s) => s.state === "h" && s.names.includes("bundle") && s.names.includes("plank")));
    assert.ok(has(r, "man", F.HUG) && has(r, "man", F.BEND) && has(r, "child", F.BEND));
  }));
  h.test("the day before, dusk: three quarters, a child's arm up, the old man nods", ...run(`${ID}:lead:1,partlycloudy,dusk,rising:0,9,2027-04-29`, async (p) => {
    const F = await p.evaluate(() => sfTest.season("meierblis-nl").internals.F);
    const r = await wait(p, (F) => __rec.some((s) => s.people.some((q) => q.f === F.NOD)), F);
    assert.ok(has(r, "child", F.UP));
    assert.ok(r.every((s) => !s.state || s.state === "t"));
  }));
  h.test("small hours: the full stack dark, a hare, nobody", ...run(day("clear-night", "night", 1, 6), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.names.includes("hare")), null);
    assert.ok(r.every((s) => !s.people.length && !s.small && (!s.state || s.state === "f")));
  }));
  h.test("night, rain: hoods, a lower fire, steam, no umbrella", ...run(day("rainy", "night", 0, 9), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.steam && s.people.length === 7), null);
    assert.ok(r.every((s) => (!s.state || s.state === "low") && !s.umbrella && s.people.every((q) => q.v === "Rain")));
  }));
  h.test("dusk, storm: the stack dark, a shaken head, no torch", ...run(day("lightning-rainy", "dusk", 0, 10), async (p) => {
    const F = await p.evaluate(() => sfTest.season("meierblis-nl").internals.F);
    const r = await wait(p, (F) => __rec.some((s) => s.people.some((q) => q.f === F.SHAKE)), F);
    assert.ok(r.every((s) => !s.names.includes("torch") && !s.small && (!s.state || s.state === "f")));
  }));
  h.test("afternoon, storm: after the trailer no hut, the two look at the stack", ...run(day("lightning-rainy", "afternoon", 0, 11), async (p) => {
    const F = await p.evaluate(() => sfTest.season("meierblis-nl").internals.F);
    const r = await wait(p, (F) => __rec.some((s) => s.people.some((q) => q.f === F.UP && q.n === "child")), F, 90000);
    assert.ok(r.every((s) => !s.pieces));
  }));
  h.test("night, strong wind: the grown-ups to windward, everybody leaning one way, smoke off the top", ...run(day("windy", "night", 0, 9), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.smoke && s.people.length === 7), null);
    const x = r.find((s) => s.people.length === 7);
    assert.ok(x.people.every((q) => q.x < x.sx), "upwind of the stack");
    // the grown-ups lean; the children sit low by their fire, upright
    const up = x.people.filter((q) => q.n !== "child"), low = x.people.filter((q) => q.n === "child");
    assert.equal(new Set(up.map((q) => q.lean)).size, 1);
    assert.match(up[0].lean, /rotate\(8deg\)/);
    assert.ok(low.length === 3 && low.every((q) => !q.lean));
  }));
  h.test("dusk, snow and frost: snow on heads, hands to the fire once it burns", ...run(day("snowy", "dusk", 0, -3, "freezing,"), async (p) => {
    const F = await p.evaluate(() => sfTest.season("meierblis-nl").internals.F);
    const r = await wait(p, (F) => __rec.some((s) => s.people.filter((q) => q.f === F.WARM).length === 4), F, 90000);
    assert.ok(r.some((s) => s.people.some((q) => q.looks.includes("snow"))));
    assert.ok(r.some((s) => s.breath));
  }));
  h.test("night, fog: a soft disc, no village", ...run(day("fog", "night", 0, 9), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.fog && s.people.length === 7), null);
    assert.ok(r.every((s) => !s.village));
  }));
  h.test("night, 31 degrees: coats off, the grown-ups further from the fire", ...run(day("clear-night", "night", 0, 31), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.people.length === 7), null);
    const x = r.find((s) => s.people.length === 7);
    assert.ok(x.people.every((q) => q.v === "Hot"));
    assert.ok(Math.min(...x.people.map((q) => q.x)) - x.sx > 92, `a step further: ${Math.min(...x.people.map((q) => q.x)) - x.sx}`);
  }));
  h.test("night, narrow cards: round the small fire at the bottom of the screen, no stack", ...run(day("clear-night", "night", 0, 8), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.people.length === 4), null);
    const x = r.find((s) => s.people.length === 4);
    assert.ok(x.names.includes("smallfire"));
    assert.ok(x.people.every((q) => q.y > 780));
    assert.ok(r.every((s) => !s.state));
  }, { cols: "4", stack: "0" }));
  h.test("morning, narrow cards: branches carried along the bottom", ...run(day("sunny", "morning", 1, 10), async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.names.includes("bundle") && s.people.length === 2), null);
    assert.ok(r.every((s) => !s.state));
  }, { cols: "4", stack: "0" }));
  const hide = (p) => p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
  h.test("stopped halfway (the tab hidden with the torch on its way, then away from the page): no error, nothing left walking", ...run(day("partlycloudy", "dusk", 0, 11), async (p) => {
    await wait(p, () => __rec.some((s) => s.names.includes("torch")), null);
    await hide(p);
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 20000);
    await p.evaluate(() => { history.pushState(null, "", "/elsewhere"); window.dispatchEvent(new CustomEvent("location-changed")); });
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  }));
  h.test("reduced motion: the dusk scene leaves no error", async (p) => { await p.waitForTimeout(5000); }, { ...at(day("partlycloudy", "dusk", 0, 11)), reduced: true });
  h.test("a wide dashboard: the carriers are done within a minute", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.names.includes("bundle")), null);
    const t0 = Date.now();
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 75000);
    assert.ok(Date.now() - t0 < 60000);
  }, { ...at(day("snowy", "morning", 1, -3, "freezing,"), { cols: "4", stack: "0" }), viewport: { width: 1920, height: 900 } });

});

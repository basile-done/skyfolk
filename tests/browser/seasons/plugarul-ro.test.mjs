// Plugarul on the mock dashboard: each review line of the show asserted where a
// program can see it (the harrow's levels, the bindings one by one, the water,
// the search, the deck, the dance, the yard, the walk along the bottom).
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "plugarul-ro";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-03", temperature: 16, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 180000 };
// A recorder, every 60 ms: who is seen, what each holds, where.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5;
    const list = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, who: a.dataset.who, pose: a.dataset.pose, state: a.dataset.state, wade: a.dataset.wade, x: Math.round(r.left + r.width / 2), y: Math.round(r.bottom) };
    });
    __rec.push({ t: performance.now(), list, drops: root.querySelectorAll("[data-sf-actor], img").length, water: !!document.querySelector('[data-sf-decor="pl-stream"]'), umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 60);
});
const of = (s, n) => s.list.filter((a) => a.n === n);
const plo = (s) => of(s, "plo")[0];
const rec = (p) => p.evaluate(() => __rec);
const wait = (p, fn, ms = 90000) => until(p, fn, null, ms);
const common = (r) => {
  assert.ok(r.every((s) => !s.umbrella), "no umbrella");
  assert.ok(r.every((s) => !plo(s) || !/^lay|^carry/.test(plo(s).pose) || plo(s).pose.startsWith("lay")), "he never lies down on the harrow");
};

describe("Plugarul", () => {
  h.test("the afternoon: carried (waist, sway, shoulders), then the stream: the bindings one by one, the hat, the wet face", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.list.some((a) => a.n === "plo" && a.pose === "putOn")), 150000);
    await wait(p, () => __rec.some((s) => s.list.some((a) => a.n === "plo" && a.pose === "face2")), 20000);
    const r = await rec(p);
    common(r);
    const both = r.filter((s) => plo(s) && of(s, "harrow")[0]);
    const up = both.filter((s) => plo(s).pose === "deckWave" && plo(s).state === "d4");
    assert.ok(up.length && up.every((s) => of(s, "lad").length >= 2 && of(s, "harrow")[0].y - plo(s).y >= 8), "standing on the harrow above the lads' hands");
    assert.ok(up.some((s) => of(s, "fiddler").length && of(s, "drummer").length && of(s, "fiddler")[0].x > plo(s).x), "fiddle and drum ahead");
    assert.ok(r.some((s) => plo(s) && /^deckSway/.test(plo(s).pose)), "he sways at the waist");
    const states = [...new Set(r.filter((s) => plo(s)).map((s) => plo(s).state))];
    assert.deepEqual(states, ["d4", "d3", "d2", "d1", "d0", "wet"]);
    assert.ok(r.some((s) => plo(s) && plo(s).wade === "2" && of(s, "float").length >= 2), "knee deep, plaits floating");
    assert.ok(r.some((s) => of(s, "lad").some((a) => /^forkR$|^forkGive$/.test(a.pose)) && plo(s) && plo(s).wade === "2"), "the fork in a lad's hand");
    assert.ok(r.some((s) => plo(s) && plo(s).pose === "swing" && s.water), "the hat swung");
    assert.ok(r.some((s) => of(s, "villager").some((a) => a.pose === "duck") && of(s, "child").some((a) => a.pose === "reach")), "they duck, the child reaches");
  }, { ...view, cfg: cfg() });
  h.test("frost: ankle deep, one hatful", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.list.some((a) => a.n === "plo" && a.pose === "putOn")), 170000);
    const r = await rec(p);
    common(r);
    assert.ok(r.every((s) => !plo(s) || plo(s).wade !== "2"), "never to the knees");
    assert.ok(r.some((s) => plo(s) && plo(s).wade === "1"));
    const throws = r.filter((s, i) => plo(s) && /^swing(L)?$/.test(plo(s).pose) && !(r[i - 1] && plo(r[i - 1]) && plo(r[i - 1]).pose === plo(s).pose));
    assert.equal(throws.length, 1);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });
  h.test("the morning: the hat in the hay, out backwards, then decked on both arms", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.list.some((a) => a.n === "plo" && a.state === "d4" && a.pose === "deck")), 120000);
    const r = await rec(p);
    common(r);
    assert.ok(r.some((s) => of(s, "hay").length && of(s, "lad").some((a) => a.pose === "point")), "a lad points at the hay");
    assert.ok(r.some((s) => plo(s) && plo(s).pose === "back" && of(s, "lad").some((a) => a.pose === "grab")), "pulled out backwards");
    assert.ok(r.some((s) => plo(s) && plo(s).pose === "armR" && of(s, "lad").some((a) => a.pose === "tieL")), "one arm, then");
    assert.ok(r.some((s) => plo(s) && plo(s).pose === "armL" && of(s, "lad").some((a) => a.pose === "tieR")), "the other");
    const deck = r.filter((s) => of(s, "stake").length || (plo(s) && /^arm|^deck/.test(plo(s).pose)));
    assert.ok(deck.length && deck.every((s) => !of(s, "lean").length), "the harrow never stands behind him");
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }) });
  h.test("dawn: two girls plait on a bench", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.list.filter((a) => a.n === "girl").length === 2 && s.list.some((a) => a.n === "bench")), 30000);
  }, { ...view, cfg: cfg({ phase: "dawn", rising: true }) });
  h.test("dusk: a ring dance, his coat open, no bindings", async (p) => {
    await install(p);
    await wait(p, () => __rec.filter((s) => s.list.some((a) => a.n === "plo" && a.state === "open" && /^turn/.test(a.pose))).length > 20, 60000);
    common(await rec(p));
  }, { ...view, cfg: cfg({ phase: "dusk" }) });
  h.test("night: the harrow against the barn, a cat on the hay", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => ["lean", "wall", "cat", "hay"].every((n) => s.list.some((a) => a.n === n))), 30000);
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night" }) });
  h.test("no wide card: carried sitting along the bottom, grain thrown", async (p) => {
    await install(p);
    await wait(p, () => __rec.some((s) => s.list.some((a) => a.n === "plo" && a.pose === "sitThrow" && a.y > innerHeight - 110)), 60000);
    const r = await rec(p);
    common(r);
    assert.ok(r.every((s) => !plo(s) || /^sit/.test(plo(s).pose)), "he sits all the way");
    assert.ok(r.some((s) => of(s, "lad").length === 2 && of(s, "harrow").length));
  }, { ...view, query: { cols: "4", stack: "0" }, cfg: cfg() });
});

// Slaviq on the mock dashboard: each sequence and each weather row, one check
// per line of the review links. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "slaviq-us";
const cfg = (wx, part = "day") => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2027-01-07", temperature: -2, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// A recorder, every 100 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (e) => +getComputedStyle(e).opacity > 0.5;
    const A = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((e) => {
      const r = e.getBoundingClientRect(), star = e.querySelector('[data-look="star"]');
      return { n: e.dataset.sfActor, x: r.left + r.width / 2, y: r.bottom, coat: e.dataset.coat || "", food: e.dataset.food || "", star: star ? star.dataset.star : "", spin: (star && star.dataset.spin) || e.dataset.spin || "",
        looks: [...e.querySelectorAll("[data-look]")].map((k) => k.dataset.look), lean: e.querySelector(".sq") ? e.querySelector(".sq").style.transform : "" };
    });
    const d = document.querySelector('[data-sf-decor="sl-stage"]'), q = (s) => (d ? d.querySelector(s) : null);
    const house = q("[data-porch]"), win = q("[data-window]");
    __rec.push({
      A, stars: root.querySelectorAll('[data-look="star"], [data-look="flat"]').length + A.filter((a) => a.n === "star").length, door: house ? house.dataset.door : null, paint: house ? house.dataset.paint : null, look: house ? house.dataset.look : null,
      win: win ? win.dataset.window : null, frost: win ? win.dataset.frost : null, room: !!q("[data-room]"),
      food: d ? d.querySelectorAll("[data-food]").length : 0, stools: d ? d.querySelectorAll("[data-stool]").length : 0,
      print: root.querySelectorAll('[data-sl="print"]').length, fog: !!root.querySelector('[data-sl="fog"]'), flat: (root.querySelector('[data-look="flat"]') || { dataset: {} }).dataset.f || null,
      umbrella: !!document.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const has = (n) => `(s) => s.A.some((a) => a.n === ${JSON.stringify(n)})`;
// wait for a sample that holds
const seenOnce = (p, fn, t = 60000) => until(p, (f) => __rec.some(eval(f)), String(fn), t);
// the scene ends, everybody gone, and the next one starts
const nextStarts = (p) => until(p, () => {
  const a = __rec.findIndex((s) => s.A.length), b = __rec.findIndex((s, i) => i > a && !s.A.length);
  return a >= 0 && b > 0 && __rec.some((s, i) => i > b && s.A.length);
}, null, 90000);
const actor = (s, n) => s.A.find((a) => a.n === n);
// one star at every moment: never two, in a hand and on its own
const oneStar = (r) => assert.ok(r.every((s) => s.stars <= 1), "one star");
const SINGERS = ["woman", "girl", "old-man"];

describe("Slaviq", () => {
  h.test("afternoon: the star first and spinning, three singers a body apart, an open door, the star sideways", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.door === "2" && s.A.some((a) => a.n === "bearer" && a.star === "side"));
    const r = await rec(p);
    const all = r.filter((s) => ["bearer", ...SINGERS].every((n) => actor(s, n)) && actor(s, "bearer").star === "dry");
    assert.ok(all.length, "all four on the card");
    for (const s of all) {
      const xs = ["bearer", ...SINGERS].map((n) => actor(s, n).x);
      for (let i = 1; i < xs.length; i++) assert.ok(xs[i - 1] - xs[i] >= 30, `${xs}`);
      assert.ok(!actor(s, "bearer").star || actor(s, "bearer").spin === "1");
    }
    assert.ok(r.some((s) => actor(s, "hostess")));
    assert.ok(r.every((s) => !s.umbrella));
    oneStar(r);
    await nextStarts(p);
  }, { ...view, cfg: cfg() });
  h.test("night: the room, four singers behind the spinning star; bowls and bread handed out, the star at the wall", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.room && s.A.filter((a) => a.food).length && s.A.some((a) => a.n === "star"));
    await seenOnce(p, (s) => s.A.filter((a) => a.n === "sweet").length === 2);
    const r = await rec(p);
    assert.ok(r.some((s) => ["bearer", ...SINGERS].every((n) => actor(s, n)) && actor(s, "bearer").spin === "1" && SINGERS.every((n) => actor(s, n).x < actor(s, "bearer").x)));
    assert.ok(r.some((s) => s.A.some((a) => a.food === "bowl")) && r.some((s) => s.A.some((a) => a.food === "loaf")));
    oneStar(r);
    // the two sweets lie in the old man's hand, out on his free side
    const given = r.filter((s) => s.A.filter((a) => a.n === "sweet").length === 2).at(-1);
    for (const s of given.A.filter((a) => a.n === "sweet")) assert.ok(actor(given, "old-man").x - s.x >= 12, "beside him, not on a jumper");
    await nextStarts(p);
  }, { ...view, cfg: cfg({ condition: "clear-night", phase: "night" }) });
  h.test("morning: the table set, two more stools; then gold tinsel wound round a point", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.room && s.food === 4 && s.stools === 4);
    await seenOnce(p, (s) => s.flat === "3", 90000);
    await seenOnce(p, (s) => s.A.some((a) => a.n === "bearer" && a.star));
    const r = await rec(p);
    assert.equal(r.find((s) => s.room).food, 0, "empty at first");
    assert.ok(r.some((s) => s.flat === "0") && r.some((s) => s.A.some((a) => a.n === "gold")));
    // he gets up without ever going from the step
    const sat = r.findIndex((s) => s.flat === "3"), up = r.findIndex((s, i) => i > sat && actor(s, "bearer") && actor(s, "bearer").star);
    assert.ok(up > sat && r.slice(sat, up).every((s) => actor(s, "bearer")), "he stands up in sight");
    oneStar(r);
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }) });
  h.test("9 January, night: the bearer beside the boy, who spins the star", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.A.some((a) => a.n === "star" && a.spin === "1") && s.A.some((a) => a.n === "boy") && s.A.some((a) => a.n === "bearer"));
    const r = await rec(p);
    assert.ok(r.findIndex((s) => s.A.some((a) => a.n === "bearer" && a.star)) < r.findIndex((s) => s.A.some((a) => a.n === "star" && a.spin === "1")), "he stands with it first");
    oneStar(r);
    await nextStarts(p);
  }, { ...view, cfg: cfg({ date: "2027-01-09", condition: "clear-night", phase: "night" }, "day:2") });
  h.test("8 January, small hours: the leaning star, the boy at a blue house", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.door === "1" && s.paint === "1" && s.A.some((a) => a.n === "boy") && s.A.some((a) => a.n === "star"));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ date: "2027-01-08", condition: "clear-night", phase: "night", rising: true }, "day:1") });
  h.test("rain: hoods, drops, wet prints, no umbrella", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.print > 0 && s.look === "wet" && s.A.some((a) => a.n === "woman" && a.coat === "hood") && s.A.some((a) => a.star === "rain"));
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ condition: "rainy", temperature: 4 }) });
  h.test("storm: bent, the star held still against the chest", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.A.some((a) => a.star === "chest" && !a.spin && /skew/.test(a.lean)));
    await seenOnce(p, (s) => s.A.some((a) => a.star === "side" && a.spin === "1"));
  }, { ...view, cfg: cfg({ condition: "lightning-rainy", temperature: 4 }) });
  h.test("snow and hard frost: snow on the hoods, the roof and the star, prints", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.look === "snow" && s.print > 0 && s.A.some((a) => a.n === "woman" && a.looks.includes("snowcap")) && s.A.some((a) => a.star === "snow"));
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -15 }) });
  h.test("wind: the tinsel streams, hoods held", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.A.some((a) => a.star === "wind") && s.A.some((a) => a.n === "woman" && a.coat === "wind"));
  }, { ...view, cfg: cfg({ condition: "windy", temperature: 4 }) });
  h.test("fog and heat", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.fog && s.A.some((a) => a.star === "fog"));
  }, { ...view, cfg: cfg({ condition: "fog", temperature: 4 }) });
  h.test("hot: open parkas, the door open from the start", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.door === "2" && s.A.some((a) => a.n === "bearer" && a.coat === "hot") && !s.A.some((a) => a.n === "hostess"));
  }, { ...view, cfg: cfg({ temperature: 27 }) });
  h.test("stopped halfway by a scroll: nothing left behind, no error", async (p) => {
    await install(p);
    await seenOnce(p, (s) => s.print > 0 && s.A.some((a) => a.n === "bearer"));
    await p.mouse.move(100, 400);
    await p.mouse.wheel(0, 200);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sl], #skyfolk-show [data-sf-actor="bearer"]'), null, 15000);
    await p.waitForTimeout(1500);
  }, { ...view, cfg: cfg({ condition: "snowy" }) });
  h.test("no wide card: the bearer and two singers along the bottom, the star spinning", async (p) => {
    await install(p);
    await seenOnce(p, (s) => ["bearer", "woman", "girl"].every((n) => s.A.some((a) => a.n === n)) && !s.A.some((a) => a.n === "old-man"));
    const r = await rec(p);
    assert.ok(r.every((s) => s.door === null && !s.room));
    assert.ok(r.some((s) => s.A.some((a) => a.n === "bearer" && a.spin === "1")));
  }, { ...view, cfg: cfg(), query: { cols: 4, stack: "0" } });
});

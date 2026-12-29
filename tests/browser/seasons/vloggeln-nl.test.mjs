// Vlöggeln on the mock dashboard, one assertion per review link: the chain from
// the pile through the house, the lift, the church's two scenes, the streets,
// the walk home, each weather's change, a dashboard with no card for it, and a
// scene stopped halfway. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "vloggeln-nl";
const cfg = (wx = {}, day = 0) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: day ? "2027-03-29" : "2027-03-28", temperature: 13, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = (wx, day, more) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: cfg(wx, day), ...more });
// A recorder, ten times a second: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().left < innerWidth && a.getBoundingClientRect().right > 0;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => {
      const r = a.getBoundingClientRect();
      return {
        n: a.dataset.sfActor, k: a.dataset.n, f: +(a.dataset.f || 0), v: a.dataset.v, x: Math.round(r.left + r.width / 2), y: Math.round(r.bottom), w: Math.round(r.width), fixed: "sfFixed" in a.dataset,
        looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), halo: !!a.querySelector(".vl-halo"),
      };
    });
    __rec.push({ actors, notes: root.querySelectorAll(".vl-note").length, breaths: root.querySelectorAll(".vl-breath").length, cheers: [...root.querySelectorAll(".vl-cheer")].length, text: [...root.querySelectorAll(":scope *:not(style)")].filter((e) => !e.childElementCount && e.localName !== "style").map((e) => e.textContent.trim()).join(""), umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 100);
});
const seenBy = async (p, fn, ms = 60000) => { await until(p, `__rec.some(${fn})`, null, ms); };
const rec = async (p) => {
  const r = await p.evaluate(() => __rec);
  assert.ok(r.every((s) => !s.text && !s.umbrella), "link 18: no words, no umbrella");
  assert.ok(r.every((s) => s.actors.every((a) => ["poaskearl", "townsperson", "child", "woman", "church", "pile", "house", "room", "lamp", "step"].includes(a.n))), "link 18: nothing else on the stage");
  return r;
};
// A thing that stands goes by a fade: half-seen samples between full strength and gone.
const fadesOut = async (p, name) => {
  const trace = await p.evaluate(async (name) => {
    const seen = [], at = () => document.querySelector(`#skyfolk-show [data-sf-actor="${name}"]`);
    for (let i = 0; i < 1800 && !at(); i++) await new Promise((ok) => setTimeout(ok, 50));
    for (let i = 0; i < 1800 && at(); i++) { seen.push(+getComputedStyle(at()).opacity); await new Promise((ok) => setTimeout(ok, 50)); }
    return seen;
  }, name);
  const after = trace.slice(trace.lastIndexOf(1) + 1);
  assert.ok(after.filter((v) => v > 0.02 && v < 0.98).length >= 3, `${name} fades out: ${after}`);
};
const of = (s, n) => s.actors.filter((a) => a.n === n);
const chain = (s) => s.actors.filter((a) => a.n === "poaskearl" || a.n === "townsperson");
// The line on one card: neighbours exactly a hand apart (or across the gap a hidden or fading one leaves).
const linked = (s) => {
  const rows = new Map();
  for (const a of chain(s).filter((a) => !(a.n === "townsperson" && a.f >= 26))) rows.set(a.y, [...(rows.get(a.y) || []), a.x]);
  return [...rows.values()].every((xs) => xs.sort((a, b) => a - b).every((x, i) => !i || Math.abs(((x - xs[i - 1]) % 22 + 22 + 11) % 22 - 11) <= 1.5));
};
const throughHouse = (s) => { const d = of(s, "house")[0]; if (!d) return false; const xs = chain(s).filter((a) => Math.abs(a.y - d.y) < 4).map((a) => a.x); return xs.some((x) => x < d.x - d.w / 2) && xs.some((x) => Math.abs(x - d.x) < d.w / 2) && xs.some((x) => x > d.x + d.w / 2); };

describe("Vlöggeln", () => {
  h.test("links 1-3, Sunday afternoon: hands taken by the pile, townspeople linking on, through the house", async (p) => {
    await install(p);
    await seenBy(p, '(s) => { const d = s.actors.find((a) => a.n === "house"); return d && s.actors.some((a) => a.k === "t5" && Math.abs(a.y - d.y) < 4 && a.x > d.x + d.w / 2); }');
    const r = await rec(p);
    const start = r.find((s) => of(s, "poaskearl").length === 8 && of(s, "poaskearl").every((a) => [4, 12, 13].includes(a.f)) && of(s, "poaskearl").filter((a) => a.f === 4).length >= 6);
    assert.ok(start && of(start, "pile").length === 1 && !of(start, "townsperson").length && of(start, "poaskearl").filter((a) => a.f === 4).length >= 6, "link 2");
    assert.ok(r.some((s) => of(s, "poaskearl").some((a) => a.f === 13) && of(s, "poaskearl").some((a) => a.f === 5)), "link 2: one after another");
    const ground = (s) => Math.max(...of(s, "poaskearl").map((a) => a.y));
    assert.ok(r.some((s) => of(s, "townsperson").some((a) => a.f >= 26 && Math.abs(a.y - ground(s)) <= 1)), "link 3: walking up on the ground");
    const one = r.find((s) => of(s, "townsperson").length === 1);
    assert.equal(of(one, "townsperson")[0].k, "t0", "link 3: a townswoman first");
    assert.ok(r.some((s) => of(s, "townsperson").length === 6), "link 3: six link on");
    assert.ok(r.every(linked), "nobody lets go or overtakes");
    assert.ok(r.some(throughHouse), "link 1");
    assert.ok(r.some((s) => s.notes), "they sing");
    await fadesOut(p, "house");
  }, view());

  h.test("links 4 and 5, dusk: three children held high with a cheer mark, three times, then the chain", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "house") && s.actors.filter((a) => a.n === "poaskearl").length === 8', 90000);
    const r = await rec(p);
    const up = r.map((s) => of(s, "child").length === 3 && of(s, "child").every((c) => Math.max(...chain(s).map((a) => a.y)) - c.y > 25));
    assert.equal(up.filter((v, i) => v && !up[i - 1]).length, 3, "lifted three times");
    assert.ok(r.some((s, i) => up[i] && s.cheers === 3), "link 4");
    assert.ok(r.findIndex((s) => of(s, "house").length) > up.lastIndexOf(true), "link 5: the lift first, then the chain");
  }, view({ phase: "dusk", condition: "partlycloudy" }));

  h.test("link 6, dawn: eight two by two by the church, singing", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.f === 25).length === 2');
    const r = await rec(p);
    assert.ok(r.some((s) => of(s, "church").length && of(s, "poaskearl").length === 8 && s.notes), "link 6");
    const over = (front) => r.some((s) => { const c = s.actors.findIndex((a) => a.n === "church"); if (c < 0) return false; const ch = s.actors[c]; return s.actors.some((a, i) => a.n === "poaskearl" && Math.abs(a.x - ch.x) < ch.w / 4 && (front ? i > c : i < c)); });
    assert.ok(over(true), "past the church's front");
    assert.ok(over(false), "and behind it");
    await fadesOut(p, "church");
  }, view({ phase: "dawn", rising: true }));

  h.test("link 7, morning: the eight singing, a woman listening", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "woman" && a.f === 5) && s.actors.filter((a) => a.n === "poaskearl").length === 8 && s.notes > 0');
    await rec(p);
  }, view({ phase: "morning", rising: true }));

  h.test("link 8, Monday afternoon: as Sunday", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "house") && s.actors.some((a) => a.n === "pile") && s.actors.filter((a) => a.n === "poaskearl").length === 8');
    await rec(p);
  }, view({}, 1));

  h.test("link 9, the small hours: a lit window, hats lifted, a nod, no notes", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.f === 15).length === 3');
    const r = await rec(p);
    assert.ok(r.some((s) => of(s, "church").length && of(s, "poaskearl").filter((a) => a.f === 14).length === 2), "link 9");
    assert.ok(r.every((s) => !s.notes), "nobody sings yet");
  }, view({ phase: "night", rising: true, condition: "clear-night" }));

  h.test("link 10, the evening: four with hats in hand by the lamp, hands shaken, two each way", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.f === 19).length === 4');
    await seenBy(p, '(s) => { const l = s.actors.find((a) => a.n === "lamp"), m = s.actors.filter((a) => a.n === "poaskearl" && a.f === 20); return l && m.filter((a) => a.x < l.x - 60).length === 2 && m.filter((a) => a.x > l.x + 60).length === 2; }');
    const r = await rec(p);
    assert.ok(r.some((s) => of(s, "lamp").length && of(s, "poaskearl").filter((a) => a.f === 24).length === 4), "link 10");
  }, view({ phase: "night", condition: "clear-night" }));

  h.test("link 11, rain: hoods and collars, drops, the chain unbroken", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "townsperson").length === 6');
    const r = await rec(p);
    assert.ok(r.every((s) => chain(s).every((a) => a.v === "wet" && a.looks.includes("drops"))) && r.every(linked), "link 11");
  }, view({ condition: "rainy" }));

  h.test("link 12, storm at dusk: the children lifted once", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "house")', 90000);
    const r = await rec(p);
    const up = r.map((s) => of(s, "child").length === 3 && of(s, "child").every((c) => Math.max(...chain(s).map((a) => a.y)) - c.y > 25));
    assert.equal(up.filter((v, i) => v && !up[i - 1]).length, 1);
  }, view({ condition: "lightning-rainy", phase: "dusk" }));

  for (const [link, wx, test] of [
    [13, { condition: "windy" }, (a) => a.v === "wind"],
    [14, { condition: "snowy", temperature: -2 }, (a) => a.looks.includes("snow")],
    [16, { temperature: 29 }, (a) => a.v === "hot"],
  ]) h.test(`link ${link}: the weather's look on everyone in the chain`, async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "townsperson").length >= 2');
    const r = await rec(p);
    assert.ok(r.every((s) => chain(s).every(test)) && r.some((s) => chain(s).length > 8));
    assert.equal(r.some((s) => s.breaths), link === 14, "breath in the cold only");
  }, view(wx));

  h.test("link 15, dawn in fog: a soft halo round the church window", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.some((a) => a.n === "church" && a.halo)');
    await rec(p);
  }, view({ condition: "fog", phase: "dawn", rising: true }));

  h.test("link 17, no wide card: the chain along the bottom of the screen", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "townsperson").length === 6');
    const r = await rec(p);
    assert.ok(r.every((s) => chain(s).every((a) => a.fixed && a.y > p.viewportSize().height - 20)) && r.every(linked) && r.every((s) => !of(s, "house").length && !of(s, "pile").length));
  }, view({}, 0, { query: { cols: 4, stack: "0" } }));

  h.test("a scene stopped halfway leaves no error", async (p) => {
    await install(p);
    await seenBy(p, '(s) => s.actors.filter((a) => a.n === "townsperson").length >= 1');
    await p.evaluate(() => window.dispatchEvent(new Event("resize")));
    await p.setViewportSize({ width: 420, height: 800 });
    await p.waitForTimeout(3000);
    assert.deepEqual(p.errs, []);
  }, view());
});

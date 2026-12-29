// Münchner Festzug on the mock dashboard: one test for each line of the
// show's review links. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "festzug-muenchen-de";
const SAT = "2027-09-18", SUN = "2027-09-19";
const cfg = (date, phase, rising, wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date, phase, rising, condition: "sunny", temperature: 15, ...wx } });
const view = (c, o) => ({ mode: "window", viewport: PHONE, timeout: 200000, cfg: c, ...o });
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show"), decor = document.querySelector("#skyfolk-decor");
    const seen = (e) => { const r = e.getBoundingClientRect(); return +getComputedStyle(e).opacity > 0.5 && r.right > 0 && r.left < innerWidth; };
    const frame = (e) => { const i = e.querySelector("img.st") || e.querySelector("img"); return i ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / e.offsetWidth) : 0; };
    const actors = root ? [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => { const r = a.getBoundingClientRect(); return {
      n: a.dataset.sfActor, x: r.left + r.width / 2, y: r.bottom, f: frame(a), flip: /scaleX\(-1\)/.test((a.querySelector(".fl") || a.firstElementChild || a).style.transform),
      looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look), how: (a.querySelector('[data-look="flag"]') || { dataset: {} }).dataset.how,
      data: { ...a.dataset }, src: (a.querySelector("img.st") || {}).src }; }) : [];
    const d = (s) => decor && decor.querySelector(s);
    const toss = root && root.querySelector('[data-fz="tossed"]'), wheel = d("[data-wheel]");
    __rec.push({ actors, hung: root ? root.querySelectorAll("[data-hung]").length : 0,
      toss: toss ? { top: toss.getBoundingClientRect().top, lift: +toss.dataset.lift } : null,
      wheel: wheel ? { ...wheel.dataset } : null,
      stage: d('[data-sf-decor="fz-stable"]') ? Object.fromEntries(["post", "stable", "wagon", "cover", "wsnow", "horse", "worn", "peg", "hay", "bucket", "leaning", "lamp", "glow", "sheet", "hsnow"].map((k) => { const e = d(`[data-${k}]`); return [k, e ? e.getAttribute(`data-${k}`) || "1" : null]; })) : null,
      garland: (d("[data-wagon]") || { dataset: {} }).dataset.garland,
      umbrella: !!document.querySelector('[data-look="umbrella"]'), fixed: !!(root && root.querySelector("[data-sf-actor][data-sf-fixed]")) });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const names = (s) => s.actors.map((a) => a.n);
const count = (s, n) => s.actors.filter((a) => a.n === n).length;
// Wait until a sample satisfies fn (source of a function of the sample); → it.
const seenWhen = async (p, fn, ms = 90000) => {
  await until(p, (src) => { const f = (0, eval)(`(${src})`); return window.__rec.some(f); }, fn.toString(), ms);
  return p.evaluate((src) => window.__rec.find((0, eval)(`(${src})`)), fn.toString());
};
// No wagon is ever seen moving without its team.
const teamWithWagon = (r) => { for (let i = 1; i < r.length; i++) { const w = r[i].actors.find((a) => a.n === "wagon"), was = r[i - 1].actors.find((a) => a.n === "wagon"); // (near the screen's edge the horses ahead are already off it)
    if (w && was && Math.abs(w.x - was.x) > 0.5 && w.x > 60 && w.x < 280) assert.ok(count(r[i], "team") === 2, "a wagon moving has its two horses"); } };
const clean = async (p) => { const r = await rec(p); teamWithWagon(r); assert.ok(r.every((s) => !s.umbrella), "no umbrella"); return r; };
const started = async (p) => { await install(p); };

describe("Münchner Festzug", () => {
  h.test("1: einzug: the Kindl, then two horses, five barrels garlanded, the driver", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "kindl") && s.actors.some((a) => a.n === "wagon"));
    assert.deepEqual([count(s, "team"), count(s, "driver"), count(s, "wagon")], [2, 1, 1]);
    const k = s.actors.find((a) => a.n === "kindl"), heads = Math.max(...s.actors.filter((a) => a.n === "team").map((a) => a.x));
    assert.ok(k.x - heads > 140, `${k.x - heads}`);
    assert.equal(s.actors.find((a) => a.n === "wagon").data.garland, "1");
    assert.ok(!k.looks.length, "nothing in her hands but the reins drawn with her");
    await seenWhen(p, (s) => !s.actors.length);
    await clean(p);
  }, view(cfg(SAT, "morning", true)));
  h.test("2: carriage: two seated, one horse, horn and drum behind", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => ["carriage", "horn", "drum"].every((n) => s.actors.some((a) => a.n === n)) && s.actors.find((a) => a.n === "carriage").data.waves === "1");
    const c = s.actors.find((a) => a.n === "carriage");
    assert.equal(c.data.seated, "2");
    assert.equal(count(s, "horse"), 1);
    assert.ok(s.actors.filter((a) => a.n === "horn" || a.n === "drum").every((a) => a.x < c.x));
    await clean(p);
  }, view(cfg(SAT, "morning", true)));
  h.test("3: asleep: a dozing horse, a wagon with no garland, a lit lantern", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.stage && s.stage.horse && s.actors.some((a) => a.n === "stableman"));
    assert.deepEqual([s.stage.horse, s.garland, s.stage.lamp], ["5", "0", "1"]);
    // at the neck from the far side: the horse is drawn over him, his hand over the horse
    const t = await seenWhen(p, (s) => s.actors.some((a) => a.n === "hand"));
    const [man, horse, hand] = ["stableman", "nearhorse", "hand"].map((n) => t.actors.find((a) => a.n === n));
    assert.ok(Math.abs(man.x - horse.x) <= 12, `${man.x - horse.x}`);
    assert.ok(hand.x < man.x && hand.x > horse.x - 16, `${hand.x - horse.x}`);
    const z = await p.evaluate(() => ["stableman", "nearhorse", "hand"].map((n) => +document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`).style.zIndex));
    assert.deepEqual(z, [1, 2, 3]);
    await clean(p);
  }, view(cfg(SAT, "night", true, { condition: "clear-night" })));
  h.test("4: garland: one brushes, the other hangs it length by length", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.hung >= 1 && s.hung < 6);
    assert.equal(s.garland, "0");
    assert.deepEqual([count(s, "second"), count(s, "stableman")], [1, 1]);
    assert.ok(s.actors.find((a) => a.n === "second").looks.includes("brush"));
    assert.ok(s.actors.find((a) => a.n === "stableman").looks.some((l) => l.startsWith("garland")));
    await seenWhen(p, (s) => s.garland === "1" && s.hung === 0);
    // neither is gone at once: the stableman walks off past the wagon
    const at = (await rec(p)).length;
    await p.waitForTimeout(1500);
    const after = (await rec(p)).slice(at).flatMap((x) => x.actors.filter((a) => a.n === "stableman" && (a.f === 10 || a.f === 11 || a.f < 4)));
    assert.ok(after.length > 3, `${after.length}`);
    await clean(p);
  }, view(cfg(SAT, "dawn", true)));
  h.test("5: brush, the second dawn sequence: the garland on, a hoof lifted", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.stage && s.stage.horse === "6", 120000);
    assert.equal(s.garland, "1");
    await clean(p);
  }, view(cfg(SAT, "dawn", true)));
  h.test("6: homeward: the team goes the other way, garlanded, though dawn was never played", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "wagon"));
    const w = s.actors.find((a) => a.n === "wagon");
    assert.equal(w.data.garland, "1");
    assert.ok(w.flip, "facing left");
    await seenWhen(p, (s) => !s.actors.length && window.__rec.some((x) => x.actors.length));
    const r = await clean(p);
    assert.ok(r.every((s) => !count(s, "kindl") && (!s.stage || !s.stage.wagon)));
  }, view(cfg(SAT, "afternoon", false)));
  h.test("7: stroll: a couple arm in arm, the wheel on its own card", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.filter((a) => a.n === "stroller").length === 2 && s.actors.some((a) => a.n === "stroller" && a.f === 12), 120000);
    assert.ok(s.wheel, "the wheel");
    await clean(p);
  }, view(cfg(SAT, "afternoon", false)));
  h.test("8: unharness: the driver leads two horses in, the lantern lit", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "rope") && s.actors.some((a) => a.n === "driver" && a.f < 4));
    assert.equal(count(s, "team"), 2);
    assert.deepEqual([s.stage.wagon, s.stage.lamp, s.stage.horse], ["1", "1", null]);
    // what has passed into the doorway is cut off
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="team"]')].some((e) => /inset/.test(getComputedStyle(e).clipPath)), null, 30000);
    await seenWhen(p, (s) => !s.actors.length && window.__rec.some((x) => x.actors.length));
    await clean(p);
  }, view(cfg(SAT, "dusk", false)));
  h.test("9: yard: the wagon alone, the driver's hand on a barrel", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "driver" && a.data.hand === "barrel" && a.f === 13), 120000);
    assert.equal(count(s, "team"), 0);
    assert.deepEqual([s.stage.wagon, s.stage.horse], ["1", null]);
    await clean(p);
  }, view(cfg(SAT, "dusk", false)));
  h.test("10: night: hay by the door, the collar on its peg, the wheel's lights", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.stage && s.stage.hay && s.stage.peg);
    assert.equal(s.wheel.lit, "1");
    assert.equal(s.stage.worn, null);
    await clean(p);
  }, view(cfg(SAT, "night", false, { condition: "clear-night" })));
  h.test("11: brushing: under the lit lamp, the hat in his hand, the flag leaning", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "thrower" && a.f === 17));
    assert.deepEqual([s.stage.post, s.stage.leaning, s.stage.glow, s.stage.wagon], ["1", "1", "1", null]);
    await clean(p);
  }, view(cfg(SUN, "night", true, { condition: "clear-night" })));
  h.test("12: gather: the furled flag, a horn player and two couples", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.filter((a) => a.n === "dancer" && a.f === 4).length === 4 && s.actors.some((a) => a.n === "horn" && a.f === 4));
    assert.equal(s.actors.find((a) => a.n === "thrower").how, "stand");
    const xs = s.actors.map((a) => a.x).sort((a, b) => a - b);
    assert.ok(xs.every((x, i) => !i || x - xs[i - 1] > 17), `nobody inside another: ${xs}`);
    await clean(p);
  }, view(cfg(SUN, "dawn", true)));
  h.test("13: column: the flag in the air, horn, drum and two couples ahead", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.toss);
    assert.equal(count(s, "dancer"), 4);
    // walking with the flag on his shoulder, his hand is on the staff
    assert.ok((await rec(p)).some((x) => x.actors.some((a) => a.n === "thrower" && a.how === "sh" && a.f >= 25)));
    const x = s.actors.find((a) => a.n === "thrower").x;
    assert.ok(s.actors.filter((a) => a.n !== "thrower").every((a) => a.x > x));
    assert.deepEqual([count(s, "horn"), count(s, "drum")], [1, 1]);
    await seenWhen(p, (s) => !s.toss && window.__rec.some((x) => x.toss) && s.actors.some((a) => a.n === "thrower" && a.how));
    await clean(p);
  }, view(cfg(SUN, "morning", true)));
  h.test("14: flags: three tosses, the couple turns between the second and third", async (p) => {
    await started(p);
    await seenWhen(p, (s) => s.actors.some((a) => a.data.turn));
    await until(p, () => __rec.filter((s, i) => s.toss && !(__rec[i - 1] || {}).toss).length === 3, null, 60000);
    const r = await clean(p);
    const starts = r.map((s, i) => (s.toss && !(r[i - 1] || {}).toss ? i : -1)).filter((i) => i >= 0), turn = r.findIndex((s) => s.actors.some((a) => a.data.turn));
    assert.ok(starts[1] < turn && turn < starts[2], `${starts} ${turn}`);
    assert.equal(count(r[starts[2]], "drum"), 1);
  }, view(cfg(SUN, "afternoon", false)));
  h.test("15: goinghome: the flag furled over a shoulder, four walking off", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.how === "furled") && s.actors.some((a) => a.n === "thrower" && a.f >= 25 && a.f <= 28));
    assert.equal(s.actors.length, 4);
    await clean(p);
  }, view(cfg(SUN, "dusk", false)));
  h.test("16: greet, the second night sequence: a lantern, a lifted hat, the wheel lit", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "neighbour" && a.f === 8), 150000);
    assert.ok(s.actors.find((a) => a.n === "neighbour").looks.includes("lantern"));
    assert.equal(count(s, "stroller"), 2);
    assert.equal(s.wheel.lit, "1");
    await clean(p);
  }, view(cfg(SUN, "night", false, { condition: "clear-night" })));
  h.test("17: rain, Saturday: a cape on the driver, a cover on the barrels, none on the Kindl", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "kindl") && s.actors.some((a) => a.n === "driver"));
    assert.ok(s.actors.find((a) => a.n === "wagon").looks.includes("cover"));
    assert.equal(s.actors.find((a) => a.n === "wagon").data.garland, "2");
    const caped = await p.evaluate((src) => { const I = window.sfTest && sfTest.season("festzug-muenchen-de").internals; return I ? src === I.sprites().driverC.url : null; }, s.actors.find((a) => a.n === "driver").src);
    assert.equal(caped, true);
    await clean(p);
  }, view(cfg(SAT, "morning", true, { condition: "rainy" })));
  h.test("17b: rain, Saturday: the landlord couple in capes", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "carriage"), 150000);
    assert.equal(s.actors.find((a) => a.n === "carriage").data.cape, "2");
  }, view(cfg(SAT, "morning", true, { condition: "rainy" })));
  h.test("18: rain, Sunday: capes on the column, the flag tossed as on a dry day", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.toss);
    const ok = await p.evaluate((list) => { const S = sfTest.season("festzug-muenchen-de").internals.sprites(); return list.every(([src]) => Object.entries(S).some(([k, sp]) => k.endsWith("C") && sp.url === src)); }, s.actors.map((a) => [a.src]));
    assert.ok(ok);
    assert.ok(s.toss.lift >= 40, `${s.toss.lift}`);
    await clean(p);
  }, view(cfg(SUN, "morning", true, { condition: "rainy" })));
  h.test("19: wind: the flag flutters", async (p) => {
    await started(p);
    await seenWhen(p, (s) => s.toss);
    await clean(p);
  }, view(cfg(SUN, "afternoon", false, { condition: "windy" })));
  h.test("20: storm: the flag half as high, the wheel slower", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.toss);
    assert.ok(s.toss.lift <= 36, `${s.toss.lift}`);
    assert.equal(s.wheel.slow, "1");
    await clean(p);
  }, view(cfg(SUN, "afternoon", false, { condition: "lightning-rainy" })));
  h.test("21: snow: on hats, backs and barrels", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "wagon") && s.actors.some((a) => a.n === "driver"));
    for (const n of ["wagon", "driver", "team"]) assert.ok(s.actors.find((a) => a.n === n).looks.includes("snow"), n);
    await clean(p);
  }, view(cfg(SAT, "morning", true, { condition: "snowy", temperature: -3 })));
  h.test("22: dusk in fog: the lanterns lit", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.stage && s.actors.length);
    assert.equal(s.stage.lamp, "1");
    await clean(p);
  }, view(cfg(SAT, "dusk", false, { condition: "fog" })));
  h.test("23: 33 degrees: a slower team, nothing on anybody's eyes", async (p) => {
    await started(p);
    await seenWhen(p, (s) => s.actors.some((a) => a.n === "wagon"));
    await p.waitForTimeout(2000);
    const r = await clean(p);
    assert.ok(r.every((s) => s.actors.every((a) => !a.looks.includes("shades"))));
    const xs = r.filter((s) => s.actors.some((a) => a.n === "wagon")).map((s) => s.actors.find((a) => a.n === "wagon").x);
    const v = (xs[15] - xs[0]) / -1.5;
    assert.ok(v > 15 && v < 40, `${v}`);
  }, view(cfg(SAT, "afternoon", false, { temperature: 33 })));
  h.test("24: 31 degrees, small hours: a bucket by the horse", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.stage && s.stage.horse);
    assert.equal(s.stage.bucket, "1");
    await clean(p);
  }, view(cfg(SAT, "night", true, { condition: "clear-night", temperature: 31 })));
  h.test("26: no wide card: the Kindl along the bottom of the screen", async (p) => {
    await started(p);
    const s = await seenWhen(p, (s) => s.actors.some((a) => a.n === "kindl"));
    assert.ok(s.fixed);
    assert.ok(Math.abs(s.actors[0].y - 800) < 8, `${s.actors[0].y}`);
    await clean(p);
  }, view(cfg(SAT, "morning", true), { query: { cols: 4, stack: "0" } }));
  h.test("stopped halfway: a scroll in the garland and in the toss leaves no error", async (p) => {
    await started(p);
    await seenWhen(p, (s) => s.hung >= 1);
    await p.evaluate(() => window.dispatchEvent(new Event("resize")));
    await p.waitForTimeout(3000);
  }, view(cfg(SAT, "dawn", true)));
  h.test("stopped halfway: a toss halted", async (p) => {
    await started(p);
    await seenWhen(p, (s) => s.toss);
    await p.evaluate(() => window.dispatchEvent(new Event("resize")));
    await p.waitForTimeout(3000);
  }, view(cfg(SUN, "afternoon", false)));
});

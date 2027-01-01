// Jocul Urșilor on the mock dashboard: the dance at the gate (the file in, the
// beats, the wish, the loaf), the road, the morning at the post, the quiet
// gate, the rest on the wall, each weather's change, a narrow card and a
// screen with no wide card. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "jocul-ursilor-ro";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-12-31", temperature: 4, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx), ...o });
// A recorder, every 60 ms: what is on screen, as one state per sample.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const seen = (a) => { const r = a.getBoundingClientRect(); return +getComputedStyle(a).opacity > 0.5 && r.right > 0 && r.left < innerWidth; };
    const all = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)].filter(seen);
    const one = (n) => all(n)[0];
    const at = (a) => { const r = a.getBoundingClientRect(); return { x: Math.round(r.left + r.width / 2), y: Math.round(r.bottom), f: frame(a), src: a.querySelector("img.st").src.length, fixed: "sfFixed" in a.dataset, kind: a.dataset.bear, looks: [...a.querySelectorAll("[data-look]")].filter((e) => +getComputedStyle(e).opacity > 0.5).map((e) => e.dataset.look) }; };
    const s = { t: performance.now(), names: [...new Set([...root.querySelectorAll("[data-sf-actor]")].map((a) => a.dataset.sfActor))], bears: all("bear").map(at), prints: all("print").length, notes: root.querySelectorAll('img[src]').length };
    for (const n of ["keeper", "piper", "child", "woman", "drum", "gate", "heap", "wall", "dog"]) s[n] = one(n) ? at(one(n)) : null;
    __rec.push(s);
  }, 60);
});
const rec = (p) => p.evaluate(() => __rec);
const start = async (p) => { await p.evaluate(() => { window.sfTest.SHOW.MINUTE = 900000; }); await install(p); };
// How often the keeper's frame turns to the beat, up to sample `to`.
const beats = (r, to = r.length) => r.slice(0, to).filter((s, i) => s.keeper && s.keeper.f === 8 && !(r[i - 1] && r[i - 1].keeper && r[i - 1].keeper.f === 8)).length;
const wished = (p) => until(p, () => __rec.some((s) => s.keeper && s.keeper.f === 10), null, 60000);

describe("Jocul Urșilor", () => {
  h.test("night: three bears in a row, boots and tassels, eight beats, the cap lifted, the loaf, the cub's paw", async (p) => {
    await start(p);
    await wished(p);
    await until(p, () => __rec.some((s) => s.keeper && s.keeper.f === 20) && __rec.some((s) => s.bears.some((b) => b.kind === "cub" && b.f === 11)) && __rec.some((s) => s.child && s.child.f === 2), null, 30000);
    const r = await rec(p), cap = r.findIndex((s) => s.keeper && s.keeper.f === 10);
    assert.equal(beats(r, cap), 8);
    const row = r.find((s) => s.bears.length === 3 && s.bears.some((b) => b.f === 7 || b.f === 9));
    assert.ok(row, "a foot raised");
    assert.ok(row.keeper && row.piper && row.child && row.woman, "the keeper, the piper, the household");
    assert.equal(new Set(row.bears.map((b) => b.y)).size, 1, "in a row, on two feet");
    assert.ok(r[cap].bears.every((b) => [6, 13].includes(b.f)), "the bears stand still at the wish");
    const hand = r.find((s) => s.woman && s.woman.f === 2 && s.keeper && s.keeper.f === 11);
    assert.ok(hand, "both hold the loaf");
    assert.ok(hand.woman.x < hand.keeper.x && hand.keeper.x - hand.woman.x < 70);
    assert.ok(r.some((s) => s.child && s.child.f === 2), "the child waves");
    // the keeper stays by the gate: nobody crosses behind a bear
    assert.ok(r.every((s) => !s.keeper || !s.keeper.f || s.keeper.f < 7 || s.bears.every((b) => b.x > s.keeper.x)));
    assert.ok(r.every((s) => s.names.every((n) => ["gate", "keeper", "piper", "bear", "child", "woman"].includes(n))), `${r.at(-1).names}`);
  }, view());
  h.test("night, storm: four beats, hoods, no umbrella", async (p) => {
    await start(p);
    await wished(p);
    const r = await rec(p);
    assert.equal(beats(r, r.findIndex((s) => s.keeper && s.keeper.f === 10)), 4);
    assert.ok(r.every((s) => !s.keeper || !s.keeper.looks.includes("umbrella")));
  }, view({ condition: "lightning-rainy" }));
  h.test("night, rain: no umbrella on anybody", async (p) => {
    await start(p);
    await wished(p);
    const r = await rec(p);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    assert.equal(beats(r, r.findIndex((s) => s.keeper && s.keeper.f === 10)), 8);
  }, view({ condition: "rainy" }));
  h.test("night, snow: snow on the bears until the first stamp, stamp marks after", async (p) => {
    await start(p);
    await wished(p);
    const r = await rec(p), first = r.findIndex((s) => s.keeper && s.keeper.f === 8);
    assert.ok(r.slice(0, first).some((s) => s.bears.some((b) => b.looks.includes("snowcap"))));
    assert.ok(r.slice(first + 20).every((s) => s.bears.every((b) => !b.looks.includes("snowcap"))));
    assert.ok(r.some((s) => s.prints >= 3));
  }, view({ condition: "snowy", temperature: -3 }));
  h.test("night, frost: a cloud of breath at the jaws and mouths", async (p) => {
    await start(p);
    await until(p, () => __rec.some((s) => s.bears.length === 3), null, 30000);
    await until(p, () => [...document.querySelectorAll("#skyfolk-show div img")].some((i) => { const a = i.closest("[data-sf-actor]"); return !a && i.width === 16 && i.height === 10; }), null, 20000);
  }, view({ temperature: -10 }));
  h.test("morning: the drum down from the post, the tassel set straight, nobody in the costume", async (p) => {
    await start(p);
    await until(p, () => __rec.some((s) => s.keeper && s.keeper.f === 16 && s.heap && s.heap.f === 1), null, 60000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.drum && s.gate));
    assert.ok(r.some((s) => s.heap && s.heap.f === 0));
    assert.ok(r.every((s) => s.bears.length === 0 && !s.piper));
    assert.ok(r.some((s) => s.keeper && s.keeper.f === 15 && !s.drum), "the strap, the drum on him");
  }, view({ condition: "sunny", phase: "morning", rising: true }));
  h.test("small hours: the drum on the fence, the dog lifts its head and lays it down", async (p) => {
    await start(p);
    await until(p, () => { const i = __rec.findIndex((s) => s.dog && s.dog.f === 3); return i >= 0 && __rec.slice(i).some((s) => s.dog && s.dog.f === 2); }, null, 40000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.drum && s.gate && s.drum.y < s.gate.y - 12));
    assert.ok(r.every((s) => !s.keeper && !s.bears.length));
  }, view({ rising: true }));
  h.test("night, the third sequence: five sit on the wall in their costumes", async (p) => {
    await start(p);
    await until(p, () => __rec.some((s) => s.wall && s.keeper && s.keeper.f === 14 && s.piper && s.piper.f === 14 && s.bears.length === 3 && s.bears.every((b) => b.f >= 14)), null, 120000);
  }, view());
  h.test("dusk: the road, the whistle first, the cub last", async (p) => {
    await start(p);
    await until(p, () => __rec.some((s) => s.bears.length === 3 && s.piper && s.keeper), null, 40000);
    const r = await rec(p), s = r.find((k) => k.bears.length === 3 && k.piper && k.keeper);
    const first = r.find((k) => k.piper), cubFirst = r.findIndex((k) => k.bears.some((b) => b.kind === "cub"));
    assert.equal(first.bears.length, 0);
    assert.ok(cubFirst > r.findIndex((k) => k.bears.some((b) => b.kind === "big")));
    assert.ok(!s.gate);
  }, view({ condition: "partlycloudy", phase: "dusk" }));
  h.test("night, fog: the tassels show before the bear", async (p) => {
    await start(p);
    await until(p, () => __rec.some((s) => s.bears.length === 3), null, 40000);
    await p.waitForTimeout(2500);
    const r = await rec(p), seen = r.flatMap((s) => s.bears.filter((b) => b.kind === "mid").map((b) => b.src));
    assert.ok(seen[0] < seen.at(-1), "the first picture holds the tassels alone");
  }, view({ condition: "fog" }));
  h.test("a card of 220 px: the big bear, the cub and the keeper", async (p) => {
    await start(p);
    await wished(p);
    const r = await rec(p);
    assert.ok(r.some((s) => s.bears.length === 2));
    assert.ok(r.every((s) => s.bears.length <= 2 && !s.piper && !s.woman));
    assert.deepEqual([...new Set(r.flatMap((s) => s.bears.map((b) => b.kind)))].sort(), ["big", "cub"]);
  }, view({}, { viewport: { width: 480, height: 844 }, query: { cols: "2", stack: "0" } }));
  h.test("no wide card: the keeper and two bears along the bottom, four stamps", async (p) => {
    await start(p);
    await until(p, () => { const i = __rec.findIndex((s) => s.keeper && s.keeper.f === 8); return i >= 0 && __rec.slice(i).some((s) => !s.keeper); }, null, 60000);
    const r = await rec(p);
    const all = r.slice(0, r.findIndex((s, i) => i > r.findIndex((k) => k.keeper) && !s.keeper && !s.bears.length));
    assert.equal(beats(all), 4);
    assert.ok(all.some((s) => s.bears.length === 2 && s.keeper.fixed));
  }, view({}, { query: { cols: "4", stack: "0" } }));
});

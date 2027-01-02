// El Niñopa on the mock dashboard: one test for each review link. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ninopa-mx";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-02-02", temperature: 15, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// what is on screen, every 60 ms
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const seen = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5 && getComputedStyle(a).visibility !== "hidden");
    const list = seen.map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, x: r.left + r.width / 2, b: r.bottom, w: r.width, f: frame(a), look: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) }; });
    const street = document.querySelector('[data-sf-decor="ni-street"] svg');
    __rec.push({ t: performance.now(), scene: root.dataset.niScene || document.querySelector("[data-ni-scene]")?.dataset.niScene, list, street: street ? street.innerHTML : "" });
  }, 60);
});
const names = (s, n) => s.list.filter((a) => a.n === n);
const rec = (p) => p.evaluate(() => __rec);
const wait = (p, fn, ms = 60000) => until(p, fn, null, ms);
const start = async (p) => install(p);
// the two under the parasol: one drawing; its frames: 0 to 10 with the canopy up (9 and 10 the nod), from 11 one of them alone
const bearer = (s) => names(s, "host").find((a) => a.f <= 10);
// the girl's hand (its outline 24 px left of the two's middle) and the gown (its outline 36 px right of the bearers' middle) keep a
// gap of five drawn pixels or more while she reaches and is held, and they step back before it goes by
const apart = (r) => {
  const both = r.map((s) => [names(s, "girl-and-mother")[0], bearer(s)]).filter(([g, h]) => g && h && Math.abs(g.b - h.b) < 6);
  assert.ok(both.some(([g]) => g.f === 1) && both.some(([g]) => g.f === 3), "she reaches, and her hand is taken back");
  for (const [g, h] of both) if (h.x > g.x) assert.ok(h.x + 4 - (g.x + 30) >= 10, "there again only behind the gown");
  else assert.ok(g.x - 24 - (h.x + 36) >= 10, `${g.x - 24 - (h.x + 36)} px between the hand and the gown`);
};
const noExtras = (r) => assert.ok(r.every((s) => s.list.every((a) => !/priest|rocket|bottle/.test(a.n))), "no priest, no rocket, no bottle");

describe("El Niñopa", () => {
  h.test("afternoon: the procession, the girl's hand, the arch (links 1 to 3 and 14), then the tables (link 7)", async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => s.scene === "tables" && s.list.some((a) => a.n === "outgoing") && s.list.filter((a) => a.n === "eating").length === 4), 110000);
    const r = (await rec(p)).filter((s) => s.scene === "to-new-home");
    // 1: the chinelos ahead, the drum behind them, a clear gap, the bearers, the couple, the neighbours; cut paper
    assert.ok(r.some((s) => { const h = bearer(s), c = names(s, "couple")[0], d = names(s, "drum")[0], ch = names(s, "chinelo"); return h && c && d && ch.length === 3 && Math.abs(c.b - h.b) < 4 && c.x < h.x - 60 && s.street.includes("l-2 -2"); }));
    assert.ok(r.some((s) => { const h = bearer(s), d = names(s, "drum")[0]; return h && d && Math.abs(d.b - h.b) < 4 && d.x > h.x + 70; }), "a gap before her");
    assert.ok(r.some((s) => ["n1", "n2", "n5", "n6"].flatMap((n) => names(s, n)).length === 6), "six neighbours");
    assert.ok(r.every((s) => names(s, "host").every((a) => a.f <= 10)), "never without the canopy");
    // 2: the girl reaches, the mother takes the hand back, the host turns her head; they are in their doorway
    apart(r);
    assert.ok(r.some((s) => names(s, "girl-and-mother")[0]?.f === 3 && bearer(s)?.f === 9), "her hand held, the nod");
    assert.ok(r.some((s) => bearer(s)?.f === 9));
    // 3: under the arch with the parasol lowered, the chinelos hopping beside it
    assert.ok(r.some((s) => { const a = names(s, "arch")[0], h = bearer(s); return a && h && h.f >= 6 && Math.abs(h.x - a.x) < 20 && names(s, "chinelo").every((c) => c.x > a.x + 30); }));
    assert.ok(r.every((s) => names(s, "host").length <= 1), "one bearer");
    noExtras(r);
    const t = (await rec(p)).filter((s) => s.scene === "tables");
    assert.ok(t.some((s) => names(s, "eating").length >= 2 && names(s, "bench").length === 2 && names(s, "pot").length === 2 && names(s, "server").length === 1 && names(s, "daughter").length === 1 && names(s, "arch").length === 0 && names(s, "jug").length >= 1 && names(s, "stranger").length === 1 && names(s, "outgoing").length === 1));
    assert.ok(t.some((s) => names(s, "stranger")[0]?.look.includes("pack")));
    assert.ok(t.some((s) => { const m = names(s, "outgoing")[0], o = names(s, "stranger")[0]; return m?.f === 23 && o && m.x - o.x > 20 && names(s, "table")[0].x - names(s, "table")[0].w / 2 > m.x; }), "he waves in the open");
    assert.ok(t.some((s) => names(s, "eating").length === 4));
  }, { cfg: cfg(), ...view });

  h.test("morning: out of the door, in at the gate (links 4, 5), then the wait in the yard (link 6)", async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => s.scene === "yard-waits" && s.list.some((a) => a.n === "friend" && a.f === 10)), 110000);
    const r = await rec(p), a = r.filter((s) => s.scene === "to-church"), w = r.filter((s) => s.scene === "yard-waits");
    assert.ok(a.some((s) => names(s, "host").some((h) => h.f >= 11 && h.f <= 13) && names(s, "host").some((h) => h.f === 17)), "the parasol half open");
    assert.ok(a.every((s) => names(s, "host").every((h) => h.f < 17 || h.x > names(s, "old-house")[0].x + 66)), "it opens outdoors");
    assert.ok(a.some((s) => names(s, "host").length === 1 && names(s, "host")[0].f <= 2));
    assert.ok(a.some((s) => { const h = bearer(s), g = names(s, "church")[0], c = names(s, "chinelo"); return h && g && Math.abs(h.b - g.b) < 4 && Math.abs(h.x - (g.x - 50)) < 14 && c.length === 2 && c.every((k) => k.x > h.x + 20); }), "she walks in at the gate");
    assert.ok(a.some((s) => { const g = names(s, "church")[0], c = names(s, "chinelo"); return g && c.some((k) => Math.abs(k.x - (g.x - 102)) < 4) && c.filter((k) => k.x > g.x - 50).length === 2; }), "the chinelos on both sides of the gate");
    for (const s of a) { const h = bearer(s); if (h) for (const o of [...names(s, "watcher"), ...names(s, "chinelo"), ...names(s, "drum")]) if (Math.abs(o.b - h.b) < 6 && h.x < names(s, "church")[0].x - 90) assert.ok(o.x - 10 > h.x + 36 || o.x + 10 < h.x + 4, `${o.n} at ${o.x}, the bearers at ${h.x}`); }
    assert.ok(a.some((s) => names(s, "watcher").length === 3 && names(s, "watcher").every((w) => w.f === 7)) && a.some((s) => names(s, "watcher").some((w) => w.f === 22)), "hats off at the doors");
    noExtras(a);
    assert.ok(w.some((s) => names(s, "resting").length >= 2 && names(s, "hat").length >= 2 && names(s, "daughter")[0]?.f === 3));
    assert.ok(w.some((s) => [8, 9].includes(names(s, "outgoing")[0]?.f) && names(s, "friend")[0]?.f === 10));
    assert.ok(w.every((s) => names(s, "host").length === 0), "he comes out alone");
  }, { cfg: cfg({ phase: "morning", rising: true }), ...view });

  h.test("dusk: the room, the bed, people at the door (link 8)", async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => s.list.filter((a) => a.n === "n1" || a.n === "n2").length === 2));
    // and the next sequence begins: she stands with the bundle again
    await wait(p, () => { const k = __rec.findIndex((s) => s.list.some((a) => a.n === "host" && a.f === 3)); return k >= 0 && __rec.slice(k).some((s) => s.list.some((a) => a.n === "host" && a.f === 0)); });
    const r = await rec(p);
    assert.ok(r.some((s) => names(s, "room").length === 1 && names(s, "room")[0].f >= 2 && names(s, "host")[0]?.f === 3 && names(s, "n6").concat(names(s, "n5")).filter((v) => v.x > names(s, "room")[0].x - 58 && v.x < names(s, "host")[0].x - 20).length === 2), "two in the doorway, beside her");
    noExtras(r);
  }, { cfg: cfg({ phase: "dusk", condition: "partlycloudy" }), ...view });

  h.test("dawn: ladders, strings, the arch raised, the bed smoothed (link 9)", async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => s.list.some((a) => a.n === "arch" && a.f === 3)));
    const r = await rec(p);
    await wait(p, () => { const k = __rec.findIndex((s) => s.list.some((a) => a.n === "arch" && a.f === 3)); return k >= 0 && __rec.slice(k).some((s) => s.list.some((a) => a.n === "arch" && a.f === 0)); });
    assert.ok(r.some((s) => names(s, "paper-flowers").length === 1 && names(s, "ladder").length >= 1 && names(s, "hanger").length >= 1 && names(s, "raiser").length >= 2));
    assert.ok(r.some((s) => names(s, "arch")[0]?.f === 0) && r.some((s) => names(s, "arch")[0]?.f === 2));
    assert.ok(r.some((s) => names(s, "daughter")[0]?.f >= 2));
    assert.ok(!r[0].street.includes("l-2 -2") && r.at(-1).street.includes("l-2 -2"));
  }, { cfg: cfg({ phase: "dawn", rising: true }), ...view });

  h.test("night: lamps and two couples, then the open door (links 10 and 11)", async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => s.scene === "open-door" && s.list.some((a) => a.n === "watching")), 100000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.scene === "tables-late" && names(s, "lamps").length === 2 && names(s, "eating").length === 4 && names(s, "sleeper").length === 1));
    assert.ok(r.some((s) => s.scene === "open-door" && names(s, "room")[0]?.f >= 2 && names(s, "watching").length === 1 && names(s, "eating").length === 0));
  }, { cfg: cfg({ phase: "night", condition: "clear-night" }), ...view });

  for (const [what, wx, check] of [
    ["rain: a clear sheet over the parasol, chinelos in the rain (link 12)", { condition: "rainy" }, (r) => assert.ok(r.some((s) => bearer(s)?.look.includes("sheet") && names(s, "holder").length === 1 && names(s, "chinelo").length >= 1))],
    ["storm: tarpaulins across the street, the parasol low (link 13)", { condition: "lightning-rainy" }, (r) => assert.ok(r.some((s) => s.street.includes("#4d7fa8") && !s.street.includes("l-2 -2") && bearer(s)?.f >= 6))],
    ["cold: a shawl over the gown, the girl's hand short of it", { temperature: 3 }, (r) => assert.ok(r.some((s) => bearer(s)))],
    ["wind: the parasol in both hands and a neighbour at its edge", { condition: "windy" }, (r) => assert.ok(r.some((s) => bearer(s)?.f >= 6 && names(s, "steady").length === 1))],
  ]) h.test(what, async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => s.list.some((a) => a.n === "girl-and-mother" && a.f === 3)), 70000);
    const r = await rec(p);
    check(r);
    apart(r);
    noExtras(r);
  }, { cfg: cfg(wx), ...view });

  h.test("cards of 230 px: the same gap between the girl's hand and the gown", async (p) => {
    await start(p);
    await wait(p, () => { const k = __rec.findIndex((s) => s.list.some((a) => a.n === "girl-and-mother" && a.f === 3)); return k >= 0 && __rec.slice(k).some((s) => s.list.some((a) => a.n === "host") && !s.list.some((a) => a.n === "girl-and-mother")); }, 70000);
    apart(await rec(p));
  }, { cfg: cfg(), ...view, viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } });

  h.test("no wide card: along the bottom, the hem past a man's shoulder, three chinelos and a small arch (link 15)", async (p) => {
    await start(p);
    await wait(p, () => __rec.some((s) => s.list.some((a) => a.n === "side-pair") && s.list.filter((a) => a.n === "chinelo").length === 3 && s.list.some((a) => a.n === "arch")));
    await wait(p, () => __rec.length > 20 && __rec.some((s) => s.list.some((a) => a.n === "side-pair" && a.x > innerWidth - 30)), 60000);
    const r = await rec(p), arch = names(r.at(-1), "arch")[0];
    assert.ok(arch.x + arch.w / 2 <= PHONE.width + 2, "the arch whole");
    noExtras(r);
  }, { cfg: cfg(), ...view, query: { cols: 4, stack: "0" } });
});

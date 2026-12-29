// Schwörmontag on the mock dashboard: each review link's line, one test each
// or together where one scene holds them. Scrolling, dialogs and teardown in
// general: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "schwoermontag-de";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-07-19", temperature: 24, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// A recorder, every 100 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show"), decor = document.querySelector("#skyfolk-decor");
    const q = (s) => [...(root ? root.querySelectorAll(s) : []), ...(decor ? decor.querySelectorAll(s) : [])];
    const seen = (e) => { const r = e.getBoundingClientRect(); return +getComputedStyle(e).opacity > 0.3 && r.right > 0 && r.left < innerWidth; };
    const actors = (n) => q(`[data-sf-actor="${n}"]`).filter(seen);
    const box = (e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.right), Math.round(r.bottom)]; };
    const frame = (e) => { const img = e.querySelector("img.st, img"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / e.offsetWidth) : -1; };
    const river = q("[data-sm-river]")[0], house = q("[data-house]")[0], raft = q("[data-raft]")[0], bell = q("[data-bell]")[0], pump = q("[data-pump]")[0], line = q("[data-line]")[0];
    __rec.push({
      river: river ? box(river) : null, water: river ? river.dataset.smRiver : null, H: innerHeight, W: innerWidth,
      names: [...new Set(q("[data-sf-actor]").filter(seen).map((e) => e.dataset.sfActor))],
      crew: Object.fromEntries(["raft", "tub", "boat", "band"].map((n) => [n, actors(n).map((e) => ({ box: box(e), riders: e.querySelectorAll("[data-crew]").length, frames: [...e.querySelectorAll("[data-crew]")].map(frame), wet: e.querySelectorAll("[data-wet]").length, over: e.querySelectorAll("[data-overboard]").length }))[0]])),
      splash: q('[data-sm="splash"]').length, floating: q('[data-sm="floating"]').map(box)[0] || null,
      bank: actors("bank").map((e) => ({ box: box(e), f: frame(e) })), coats: q('[data-sf-actor="bank"] img.st').length,
      umbrella: q('[data-look="umbrella"]').length, text: q("*").filter((e) => e.tagName !== "STYLE" && [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())).length,
      house: house ? box(house) : null, bell: bell ? +bell.dataset.bell : null,
      people: ["bystander", "kid", "late"].flatMap((n) => actors(n).map((e) => ({ n, box: box(e), f: frame(e), src: (e.querySelector("img.st") || {}).src }))),
      cap: q('[data-look="cap-held"]').length,
      raft: raft ? { key: raft.dataset.raft, towel: raft.dataset.towel, fitted: +raft.dataset.fitted, box: box(raft) } : null,
      lamp: q("[data-lamp]").length, part: actors("part").length, held: q('[data-look="held"]').map((e) => e.closest("[data-sf-actor]")?.dataset.sfActor),
      pump: pump ? frame(pump) : null, ring: actors("swimring").map(frame)[0], line: line ? line.dataset.line : null,
      rope: q('[data-sm="rope"]').map(box)[0] || null, neck: q('[data-look="neck"]').length, swimmers: actors("swimmer").length,
      beached: q("[data-beached]").length, tarp: actors("tarpaulin").length,
      reach: q('[data-sm="reach"]').map(box)[0] || null, oar: q('[data-sm="paddle-arm"]').filter((e) => e.style.display !== "none").length,
      horn: q("[data-horn]").length, leap: q("[data-leap]").length, cord: q("[data-cord]").length,
      turn: q('[data-hull="tub"][data-turn]').map((e) => +e.dataset.turn)[0] ?? null,
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const run = async (p, test, ms = 60000) => { await install(p); await until(p, test, null, ms); return rec(p); };

describe("Schwörmontag", () => {
  h.test("afternoon: the river along the bottom, the raft, the tub and the boat, a water fight, the bank waving, the ring", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.floating) && __rec.length > 250);
    const all = r.find((s) => s.crew.raft && s.crew.tub && s.crew.boat && s.crew.boat.box[2] <= s.W + 4 && s.crew.raft.box[0] >= -8);
    assert.ok(all, "three craft across the bottom at 390 px");
    assert.deepEqual([all.crew.raft.riders, all.crew.tub.riders, all.crew.boat.riders], [2, 1, 2]);
    assert.ok(all.river[3] === all.H && all.river[3] - all.river[1] <= all.H / 5);
    assert.ok(r.some((s) => s.crew.raft && s.crew.raft.frames.every((f) => f === 1 || f === 2)), "waving with both arms");
    assert.ok(r.some((s) => s.splash > 3 && s.crew.tub && s.crew.boat && s.crew.boat.box[0] - s.crew.tub.box[2] < 30), "water between the boat and the tub");
    assert.ok(r.some((s) => s.bank.length >= 3 && s.bank.some((b) => b.f === 12 || b.f === 13)), "the bank waves");
    assert.ok(r.every((s) => !s.umbrella && !s.text));
    assert.ok(r.some((s) => s.oar && s.crew.tub), "the tub paddles with an arm over the rim");
    assert.deepEqual([...new Set(r.filter((s) => s.crew.tub).map((s) => s.turn))].sort(), [0, 1, 2, 3], "the tub goes round");
    assert.ok(r.every((s) => s.oar <= 1));
    const touch = r.find((s) => s.reach && s.floating && s.reach[0] <= s.floating[2] && s.reach[3] >= s.floating[1]);
    assert.ok(touch && touch.floating[0] >= -4, "a hand at the ring, on screen");
  }, { ...view, cfg: cfg() });
  h.test("scrolled: the river stays at the bottom, below the strip", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.river && s.crew.raft), null, 30000);
    await p.mouse.move(200, 400);
    await p.mouse.wheel(0, 500);
    await p.waitForTimeout(900);
    const s = (await rec(p)).at(-1);
    assert.ok(s.river && s.river[3] === s.H && s.river[1] > s.H * 0.8);
  }, { ...view, cfg: cfg() });
  h.test("morning: the empty balcony, the bell, five looking up, a child pointing, the latecomer with his cap", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.cap));
    const s = r.find((x) => x.bell === 1 || x.bell === 2);
    assert.ok(s && r.some((x) => x.bell === 1) && r.some((x) => x.bell === 2), "the bell swings");
    assert.ok(r.every((x) => x.people.every((q) => q.box[0] + 6 >= x.house[2] - 12)), "nobody at the house or on its balcony");
    assert.equal(s.people.filter((q) => q.n !== "late").length, 4, "three and the carrier with the child");
    assert.ok(r.some((x) => x.people.some((q) => q.n === "kid" && q.f === 1)), "the child points");
    assert.ok(r.some((x) => x.people.some((q) => q.n === "late" && q.f === 11) && x.cap));
  }, { ...view, cfg: cfg({ phase: "morning", rising: true, temperature: 20 }) });
  h.test("morning in the rain: one hood pushed back, no umbrella", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.bell === 2));
    const srcs = new Map();
    for (const x of r) x.people.forEach((q) => { if (q.n === "bystander") srcs.set(q.box[0], new Set([...(srcs.get(q.box[0]) || []), q.src])); });
    assert.equal([...srcs.values()].filter((v) => v.size > 1).length, 1);
    assert.ok(r.every((x) => !x.umbrella));
  }, { ...view, cfg: cfg({ phase: "morning", rising: true, condition: "rainy", temperature: 16 }) });
  h.test("small hours: a half-built raft under a lamp, a plank from one pair of hands to another, fitted and kept", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.raft && s.raft.fitted === 1));
    assert.ok(r.some((s) => s.raft && s.raft.key === "2-3-loose" && s.lamp));
    const from = r.findIndex((s) => s.held.includes("passer")), to = r.findIndex((s) => s.held.includes("builder"));
    assert.ok(from >= 0 && to > from);
    assert.equal(r.at(-1).raft.key, "2-4-loose");
  }, { ...view, cfg: cfg({ phase: "night", rising: true, temperature: 15, condition: "clear-night" }) });
  h.test("dawn: a finished raft, the pump goes down, the ring swells", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.ring === 2));
    assert.ok(r.some((s) => s.raft && s.raft.key === "4-6-rope"));
    assert.ok(r.some((s) => s.pump === 1) && r.some((s) => s.ring === 0));
  }, { ...view, cfg: cfg({ phase: "dawn", rising: true, temperature: 16 }) });
  h.test("dusk: the raft pulled up by a rope, a towel on the line", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.line === "1") && __rec.some((s) => s.names.includes("paddler")));
    const moving = r.filter((s) => s.rope && s.raft && s.names.includes("hauler"));
    assert.ok(moving.length && moving[0].raft.box[0] - moving.at(-1).raft.box[0] > 40, "the raft moves with the rope");
  }, { ...view, cfg: cfg({ phase: "dusk", condition: "partlycloudy", temperature: 21 }) });
  h.test("night: the towel over the raft, bare feet, a ring round a neck", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.neck && s.names.includes("sitter")));
    assert.ok(r.at(-1).raft.towel === "1" && r.at(-1).lamp);
  }, { ...view, cfg: cfg({ phase: "night", condition: "clear-night", temperature: 17 }) });
  h.test("34 degrees: swimmers, every crew in the water and back", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.crew.raft && s.crew.raft.over === 2) && __rec.at(-1).crew.raft && __rec.at(-1).crew.raft.over === 0);
    assert.ok(r.some((s) => s.swimmers === 2));
    assert.ok(r.some((s) => s.leap >= 5), "out of the seat, whole figures");
    assert.ok(r.every((s) => !s.leap || !s.oar), "no paddling arm while both arms are up");
  }, { ...view, cfg: cfg({ temperature: 34 }) });
  h.test("rain: the craft go, the crews soaked, coats on the bank, no umbrella", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.crew.raft && s.crew.boat && s.bank.length >= 3) && __rec.length > 100);
    assert.ok(r.some((s) => s.crew.raft && s.crew.raft.wet === 2));
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ condition: "rainy", temperature: 19 }) });
  h.test("storm: an empty river, the craft on the bank, a tarpaulin", async (p) => {
    const r = await run(p, () => __rec.some((s) => s.tarp && s.river) && __rec.length > 80);
    assert.ok(r.every((s) => !s.crew.raft && !s.crew.tub && !s.crew.boat && !s.umbrella));
    assert.ok(r.some((s) => s.beached === 2 && s.tarp === 1));
  }, { ...view, cfg: cfg({ condition: "lightning-rainy", temperature: 20 }) });
  // a scene stopped halfway (the page scrolled, then reduced motion) leaves no error on the page
  for (const [name, wx] of [["build", { phase: "night", rising: true }], ["square", { phase: "morning", rising: true }], ["nabada", { temperature: 34 }], ["ashore", { phase: "dusk" }]]) {
    h.test(`stopped halfway: ${name}`, async (p) => {
      await install(p);
      await until(p, () => __rec.some((s) => s.names.length), null, 30000);
      await p.waitForTimeout(name === "nabada" ? 13000 : 5000);
      await p.mouse.move(200, 400);
      await p.mouse.wheel(0, 500);
      await p.waitForTimeout(700);
      await p.emulateMedia({ reducedMotion: "reduce" });
      await p.waitForTimeout(2500);
      assert.deepEqual(p.errs, []);
    }, { ...view, cfg: cfg(wx) });
  }
});

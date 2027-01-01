// Târgul de fete on the mock dashboard: one test for each review link of the
// scenario. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "targul-de-fete-ro";
const SUN = "2027-07-18", SAT = "2027-07-17";
const wx = (o) => ({ date: SUN, temperature: 18, condition: "sunny", phase: "dawn", rising: true, ...o });
const view = (o, more = {}) => ({ mode: "window", viewport: { width: 390, height: 844 }, timeout: 240000, ...more, cfg: { ...only(ID), seasonal_preview: `${ID}:${o.date === SAT ? "lead" : "day"}`, preview: wx(o) } });
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const T = window.sfTest; if (T && T.SHOW) T.SHOW.MINUTE = 900000;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.6).map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, pose: a.dataset.tgPose || "", x: r.left + r.width / 2, y: r.bottom, k: a.dataset.tgPlayer }; });
    __rec.push({
      scene: root.dataset.tgScene || null, beat: root.dataset.tgBeat || "", actors,
      items: [...document.querySelectorAll('[data-sf-decor="tg-set"] [data-item]')].map((i) => `${i.dataset.item}:${i.dataset.f}`),
      rock: !!document.querySelector('[data-sf-decor="tg-set"] [data-rock]'), ridges: !!document.querySelector('[data-sf-decor="tg-set"] [data-ridges]'),
      marks: root.querySelectorAll(".tg-mark").length, umbrella: !!root.querySelector('[data-look="umbrella"]'), fog: !!root.querySelector('[data-tg="fog"]'),
    });
  }, 120);
});
const seen = (p, fn, ms = 90000) => until(p, fn, null, ms);
const rec = (p) => p.evaluate(() => __rec);

describe("Târgul de fete", () => {
  h.test("Sunday dawn, the second sequence: one horn raised, then four together, then the staffs and the hats (A1, A2, A3)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "horns" && s.beat === "3" && s.marks && s.actors.filter((a) => a.n === "player" && a.pose === "raised").length === 1 && s.actors.filter((a) => a.pose === "low").length === 3), 150000);
    await seen(p, () => __rec.some((s) => s.beat === "5" && s.marks >= 4 && s.actors.filter((a) => a.pose === "raised").length === 4));
    await seen(p, () => __rec.some((s) => s.beat === "6" && s.actors.some((a) => a.pose === "hat") && s.actors.filter((a) => a.n === "player" && /stand|nod/.test(a.pose)).length === 4));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella && !s.items.some((i) => /cross|flag|tent|chest/.test(i))));
    assert.ok(r.some((s) => s.scene === "climb"), "the climb opens");
  }, view({}));
  h.test("Sunday morning, second sequence, fair: the cloth, a woman with a spoon, a boy with a pail (A4)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "fair" && s.beat === "pay" && ["cloth", "tub1", "pail", "spoons"].every((id) => s.items.some((i) => i.startsWith(id))) && s.actors.some((a) => a.n === "woman") && s.actors.some((a) => a.n === "boy")), 200000);
    assert.ok((await rec(p)).some((s) => s.actors.some((a) => a.pose === "spoon")));
    assert.ok((await rec(p)).every((s) => !s.items.some((i) => /tent|chest/.test(i))));
  }, view({ phase: "morning" }));
  h.test("Sunday afternoon, second sequence, dance: two couples under joined hands, the fiddler seated (A5)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "dance" && s.beat === "turn" && s.actors.filter((a) => a.n === "dancer-man" && a.pose === "up").length === 2 && s.actors.filter((a) => a.n === "dancer-woman").length === 2 && s.actors.some((a) => a.n === "fiddler" && /sit|play/.test(a.pose)) && s.items.includes("stool:0")), 150000);
  }, view({ phase: "afternoon", rising: false }));
  h.test("Sunday small hours, climb: a file behind a lantern (A6)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "climb" && s.actors.filter((a) => /^(man|woman|girl|boy)$/.test(a.n)).length >= 3));
    const s = (await rec(p)).findLast((x) => x.scene === "climb" && x.actors.length >= 3), lead = s.actors.find((a) => a.n === "man");
    assert.ok(s.actors.every((a) => a.x <= lead.x + 1), "the lantern's bearer leads");
  }, view({ phase: "night", condition: "clear-night" }));
  h.test("Sunday dusk, down: half-full panniers, a boy on shoulders, the players last (A7)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "down" && s.actors.some((a) => a.n === "man-with-boy") && s.actors.some((a) => a.n === "player")));
    await seen(p, () => __rec.some((s) => s.actors.some((a) => a.n === "horse")));
    for (const s of await rec(p)) for (const a of s.actors) if (a.n === "player") assert.ok(s.actors.every((b) => b.n === "player" || b.x > a.x), "the players are last");
  }, view({ phase: "dusk", rising: false }));
  h.test("Sunday night, hen: a hen on a nest on the empty meadow (A8)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "hen" && s.actors.some((a) => a.n === "hen") && s.items.includes("nest:1")));
    assert.ok((await rec(p)).every((s) => s.actors.every((a) => a.n === "hen")));
  }, view({ phase: "night", rising: false, condition: "clear-night" }));
  h.test("Saturday afternoon, village: a horn sounding, two children with fingers in their ears (A9)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "village" && s.marks && s.actors.filter((a) => a.pose === "ears").length === 2 && s.actors.filter((a) => a.n === "player").length === 4));
  }, view({ date: SAT, phase: "afternoon", rising: false }));
  h.test("Saturday dusk, camp: a hobbled horse, people round a lantern, no fire (A10)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.beat === "rest" && s.items.includes("lamp:0") && s.actors.some((a) => a.n === "horse" && a.pose === "hob") && s.actors.some((a) => a.pose === "sleep") && s.actors.filter((a) => a.pose === "sit").length === 3));
    assert.ok((await rec(p)).every((s) => !s.items.some((i) => /fire/.test(i))));
  }, view({ date: SAT, phase: "dusk", rising: false }));
  h.test("rain: the horns under dark cloaks, no umbrella (A11)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "horns" && s.beat === "3" && s.marks), 150000);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-sf-actor="player"] img')));
  }, view({ condition: "rainy" }));
  h.test("storm: off the top, by a rock, horns stood upright (A12)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "horns" && s.beat === "3" && s.rock && !s.ridges && s.actors.filter((a) => a.n === "player" && a.pose === "rest").length >= 2), 150000);
    assert.ok((await rec(p)).every((s) => !s.ridges && s.marks === 0 && s.actors.every((a) => a.pose !== "raised" && a.pose !== "low")));
  }, view({ condition: "lightning-rainy" }));
  h.test("fog: no far ridges, the marks go into white (A13)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "horns" && s.beat === "5" && s.fog && s.marks), 150000);
    assert.ok((await rec(p)).filter((s) => s.scene === "horns").every((s) => !s.ridges));
  }, view({ condition: "fog" }));
  h.test("a 200 px card: two players (A14)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "horns" && s.beat === "3" && s.actors.filter((a) => a.n === "player").length === 2), 150000);
    const most = Math.max(...(await rec(p)).filter((s) => s.scene === "horns").map((s) => s.actors.filter((a) => a.n === "player").length));
    assert.equal(most, 2);
  }, view({}, { viewport: { width: 440, height: 800 }, query: { cols: "2", stack: "0" } }));
  h.test("no wide card: three players along the bottom edge, horns raised, in turn (A15)", async (p) => {
    await install(p);
    await seen(p, () => __rec.some((s) => s.scene === "walk-players" && s.marks && s.actors.filter((a) => a.n === "player").length === 3 && s.actors.some((a) => a.pose === "raised")));
    const s = (await rec(p)).find((x) => x.marks);
    assert.ok(s.actors.every((a) => a.y > 780), "on the bottom edge");
  }, view({ phase: "morning" }, { query: { cols: "4", stack: "0" } }));
});

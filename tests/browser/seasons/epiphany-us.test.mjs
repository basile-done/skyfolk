// Epiphany in Tarpon Springs on the mock dashboard: one test a review link.
// Scrolling, dialogs, teardown and the keep-clear zone: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "epiphany-us";
const WIDE = { width: 1280, height: 800 };
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-06", temperature: 16, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (viewport = PHONE) => ({ mode: "window", viewport, timeout: 120000 });
// A recorder, every 50 ms: what the stage shows, one state a sample.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  let n = 0;
  setInterval(() => {
    const st = document.querySelector("#skyfolk-show [data-ep-stage]");
    if (!st) return;
    // each sequence plays in a layer of its own, the last one on the stage
    const layer = st.lastElementChild;
    if (layer && !layer.dataset.ep && !layer.dataset.seq) layer.dataset.seq = ++n;
    const seen = (e) => { for (let n = e; n && n !== st; n = n.parentElement) if (+getComputedStyle(n).opacity < 0.5) return false; return true; };
    const all = (q) => [...st.querySelectorAll(q)].filter(seen);
    const actors = all("[data-sf-actor]").map((e) => { const r = e.getBoundingClientRect(); return { n: e.dataset.sfActor, pose: e.dataset.pose || "", dress: e.dataset.dress || "", swim: !!e.dataset.swim, x: r.left + r.width / 2, y: r.top + r.height / 2, bottom: r.bottom }; });
    const count = (k) => all(`[data-ep="${k}"]`).length;
    __rec.push({
      scene: st.dataset.epScene, seq: n, actors,
      n: Object.fromEntries(["water", "dock", "boat", "lamp", "streak", "rope", "rope2", "ring", "roof", "snow", "breath", "steam", "tray", "bowl", "loaf", "pile", "stream", "feet", "fog", "ripple", "cross-ring"].map((k) => [k, count(k)])),
      trayHeld: !!document.querySelector('[data-sf-actor="gran"] [data-ep="tray"]'),
      umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]'),
    });
  }, 50);
});
const got = (p, fn, arg) => until(p, fn, arg, 70000);
const rec = (p) => p.evaluate(() => __rec);
// The sequence that is playing ends, and the next one starts. The minute's
// window may be over by then (a loaded machine), and this harness opens no
// second one by itself: then it is asked for.
const nextStarts = async (p) => until(p, (n) => {
  if (__rec.some((s) => s.seq > n)) return true;
  if (!sfTest.SHOW.run) sfTest.SHOW.play();
  return false;
}, await p.evaluate(() => __rec.at(-1).seq), 70000);
const boys = (s) => s.actors.filter((a) => a.n.startsWith("boy-"));
const has = (s, n) => s.actors.some((a) => a.n === n);
const CROSS = (s) => s.actors.filter((a) => a.n.startsWith("cross")).length;

describe("Epiphany in Tarpon Springs", () => {
  h.test("morning: the dove over open hands, then the dive: the cross in the air, three divers, the finder held up with hands at his shoulders", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.n === "woman" && a.pose === "open") && s.actors.some((a) => a.n === "dove")));
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.n === "cross-air")));
    await got(p, () => __rec.some((s) => s.actors.filter((a) => a.n === "diver").length === 3));
    await got(p, () => __rec.some((s) => s.actors.filter((a) => /^reach/.test(a.pose)).length === 2 && s.actors.some((a) => a.pose === "cross")));
    const r = await rec(p);
    const dove = r.filter((s) => s.scene === "dove"), dive = r.filter((s) => s.scene === "dive");
    assert.ok(dove.every((s) => CROSS(s) === 0), "no cross in the dove");
    const end = dive.find((s) => s.actors.some((a) => a.pose === "cross") && s.actors.filter((a) => /^reach/.test(a.pose)).length === 2);
    assert.equal(end.actors.find((a) => a.pose === "cross").n, "boy-curly");
    assert.ok(boys(end).every((a) => a.swim), "chest-deep, nobody stands on the water");
    assert.ok(dive.some((s) => s.n.pile === 1), "the towels wait on the dock");
    assert.ok(r.every((s) => s.n.water === 1 && s.n.dock === 1 && s.n.boat === 2 && !s.umbrella));
    // the dove is last seen at the right side, in flight, not faded out over a card
    // (the first flight: the dove of the next round may be in her hands again)
    const last = dove.filter((s) => s.seq === dove[0].seq).flatMap((s) => s.actors.filter((x) => x.n === "dove")).at(-1);
    assert.ok(last.x > WIDE.width - 90, `the dove was last seen at x ${last.x}`);
    await nextStarts(p);
  }, { ...view(WIDE), timeout: 240000, cfg: cfg() });
  h.test("390 px: one boat, two boys, the cross held up by the curly one", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.pose === "cross") && s.actors.some((a) => a.pose === "reachBoth")));
    const r = await rec(p);
    assert.ok(r.every((s) => s.n.boat === 1 && boys(s).length <= 2));
    assert.ok(r.some((s) => boys(s).length === 2));
    assert.equal(r.find((s) => s.actors.some((a) => a.pose === "cross")).actors.find((a) => a.pose === "cross").n, "boy-curly");
    await nextStarts(p);
  }, { ...view(), cfg: cfg() });
  h.test("dawn: the sponge wrung out, the girl's hands held out, the sponge at her cheek", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.n.stream > 0));
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.n === "girl" && a.pose === "hands")));
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.n === "girl" && a.pose === "cheek") && s.actors.some((a) => a.n === "sponge")));
    assert.ok((await rec(p)).every((s) => s.scene === "boats" && CROSS(s) === 0 && s.n.rope2 === 0 && s.n.feet === 0));
    await nextStarts(p);
  }, { ...view(), cfg: cfg({ phase: "dawn" }) });
  h.test("dusk: towels round three boys, a tray, three loaves taken, a dance, the cross on the curly boy's knees", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.actors.filter((a) => a.n === "towel").length === 3 && s.n.tray === 1));
    await got(p, () => __rec.some((s) => s.actors.filter((a) => a.n === "loaf").length === 3));
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.n === "dancers") && s.actors.some((a) => a.n === "cross-knees")));
    const r = await rec(p), s = r.find((x) => x.actors.some((a) => a.n === "dancers"));
    assert.equal(boys(s).length, 3);
    const first = r.find((x) => x.n.tray === 1);
    assert.ok(first.trayHeld && first.actors.find((a) => a.n === "gran").x < 0, "the tray comes in with her, from off the screen");
    assert.ok(!s.trayHeld, "set down");
    assert.ok(s.actors.some((a) => a.n === "boy-curly" && a.pose === "sitcross") && boys(s).every((a) => a.dress === "wet") && s.n.lamp === 2);
    await nextStarts(p);
  }, { ...view(WIDE), cfg: cfg({ phase: "dusk", rising: false }) });
  h.test("night: the lamp's streak, a fish on one side and then the other", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.n === "fish")));
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.n === "boatman" && a.pose === "lookL") && __rec.some((t) => t.actors.some((a) => a.n === "boatman" && a.pose === "lookR"))));
    const r = await rec(p);
    assert.ok(r.every((s) => s.scene === "still" && CROSS(s) === 0));
    assert.ok(r.some((s) => s.n.streak > 4 && s.n.lamp === 1));
    await nextStarts(p);
  }, { ...view(), cfg: cfg({ condition: "clear-night", phase: "night", rising: false }) });
  h.test("rain: rings on the water, capes, no umbrella", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.n === "woman" && a.dress === "rain")));
    const r = await rec(p);
    assert.ok(r.every((s) => !s.umbrella) && r.some((s) => s.n.ring > 10));
    await nextStarts(p);
  }, { ...view(), cfg: cfg({ condition: "rainy" }) });
  h.test("storm: a second rope, no dove, nobody in the water", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.n.rope2 === 1));
    assert.ok((await rec(p)).every((s) => s.scene === "boats" && !has(s, "dove") && !has(s, "woman") && boys(s).length === 0 && CROSS(s) === 0 && !s.umbrella));
    await nextStarts(p);
  }, { ...view(), cfg: cfg({ condition: "lightning-rainy" }) });
  h.test("strong wind: hair and dress to one side, ripples", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.actors.some((a) => a.n === "woman" && a.dress === "wind") && s.n.ripple > 0));
    await nextStarts(p);
  }, { ...view(), cfg: cfg({ condition: "windy" }) });
  h.test("dusk, snow, -3 degrees: snow on the dock, breath, steam", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.n.snow > 0 && s.n.breath > 0));
    await got(p, () => __rec.some((s) => s.n.steam > 0));
    await nextStarts(p);
  }, { ...view(), cfg: cfg({ condition: "snowy", phase: "dusk", rising: false, temperature: -3, band: "freezing" }) });
  h.test("dawn, 28 degrees: the girl's feet in the water, the boatman in a shirt", async (p) => {
    await install(p);
    await got(p, () => __rec.some((s) => s.n.feet === 1 && s.actors.some((a) => a.n === "boatman" && a.dress === "hot") && s.actors.some((a) => a.n === "girl" && /^sit/.test(a.pose))));
    await nextStarts(p);
  }, { ...view(), cfg: cfg({ phase: "dawn", temperature: 28, band: "hot" }) });
});

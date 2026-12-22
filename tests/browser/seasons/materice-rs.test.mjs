// materice-rs on the mock dashboard, on its real dates: Detinjci's parents
// tie both children; Materice's children tie their mother, who holds the
// plate out, and then a neighbour at the door; Oci's father is tied and
// pays; the small hours lay out, dawn creeps, the lunch and the rest; snow
// on the neighbour; and with one row of cards the game stands along the
// bottom of the screen. Scrolling, dialogs, keep-clear and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "materice-rs";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const cfg = (date, preview) => ({ ...only(ID), breaks: true, play_minutes: 3, preview: { date, ...preview } });
const seen = (p, sel, timeout = 30000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Watch for ms: the actors seen, each actor's frames (as they changed) and
// the frames that show a cord.
const watch = (p, ms) => p.evaluate(async (ms) => {
  const frames = {}, extra = { snow: false, umbrella: false, lunch: [] };
  const t0 = performance.now();
  while (performance.now() - t0 < ms) {
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      const img = a.querySelector("img.st"), m = img && /translateX\((-?[\d.]+)px\)/.exec(img.style.transform);
      const w = parseFloat(a.style.width), f = m ? Math.round(-m[1] / w) : 0, list = (frames[a.dataset.sfActor] ||= []);
      if (list[list.length - 1] !== f) list.push(f);
      if (a.dataset.sfActor === "neighbour") {
        if (a.querySelector('[data-look="snow"]')) extra.snow = true;
        if (a.querySelector('[data-look="umbrella"]')) extra.umbrella = true;
      }
    }
    const l = document.querySelector('[data-sf-decor="room"] [data-lunch]');
    if (l && extra.lunch[extra.lunch.length - 1] !== l.dataset.lunch) extra.lunch.push(l.dataset.lunch);
    await T.sleep(50);
  }
  return { frames, ...extra, names: Object.keys(frames).sort() };
}, ms);
const F = { kneel: 8, offer: 12, door: 16, scold: 18 }, K = { tied: 10, offer: 11, asleep: 16 };

describe("materice-rs", () => {
  h.test("Detinjci morning (19 December 2027): the parents kneel and tie both children, who hold out their treats", async (p) => {
    await seen(p, actor("boy"));
    const w = await watch(p, 16000);
    assert.deepEqual(w.names, ["boy", "father", "girl", "mother"]);
    assert.ok(w.frames.mother.includes(F.kneel) && w.frames.father.includes(F.kneel), "the parents tie");
    for (const k of ["girl", "boy"]) assert.ok(w.frames[k].includes(K.tied) && w.frames[k].includes(K.offer), `${k}: ${w.frames[k]}`);
  }, { mode: "window", cfg: cfg("2027-12-19", { condition: "sunny", phase: "morning" }), timeout: 60000 });

  h.test("Materice morning: the mother tied holds out her plate; then the neighbour is tied at the door, snow on her in snow", async (p) => {
    await seen(p, actor("mother"));
    const w = await watch(p, 30000);
    assert.ok(w.frames.mother.includes(F.offer), `the plate held out: ${w.frames.mother}`);
    assert.ok(w.names.includes("neighbour"), `${w.names}`);
    assert.ok(w.frames.neighbour.includes(F.door), `tied: ${w.frames.neighbour}`);
    assert.equal(w.snow, true);
    assert.equal(w.umbrella, false);
  }, { mode: "window", cfg: cfg("2027-12-26", { condition: "snowy", phase: "morning", temperature: -4 }), timeout: 90000 });

  h.test("Materice morning in rain: the neighbour comes with an umbrella", async (p) => {
    await seen(p, actor("neighbour"));
    const w = await watch(p, 3000);
    assert.equal(w.umbrella, true);
    assert.equal(w.snow, false);
  }, { mode: "window", cfg: cfg("2027-12-26", { condition: "rainy", phase: "morning", temperature: 8 }), timeout: 90000 });

  h.test("Materice afternoon: the lunch, the pot brought to the table", async (p) => {
    await until(p, () => T.decor("room").length === 1, null, 30000);
    const w = await watch(p, 12000);
    assert.deepEqual(w.names, ["mother"]);
    assert.ok(w.lunch.includes("2") && w.lunch.includes("0"), `the pot set down: ${w.lunch}`);
  }, { mode: "window", cfg: cfg("2027-12-26", { condition: "sunny", phase: "afternoon" }), timeout: 60000 });

  h.test("Oci morning (2 January 2028): the father is tied, scolds for show and then holds out a parcel", async (p) => {
    await seen(p, actor("father"));
    const w = await watch(p, 16000);
    assert.deepEqual(w.names, ["boy", "father", "girl", "mother"]);
    const scold = w.frames.father.indexOf(F.scold);
    assert.ok(scold >= 0 && w.frames.father.indexOf(F.offer) > scold, `${w.frames.father}`);
  }, { mode: "window", cfg: cfg("2028-01-02", { condition: "sunny", phase: "morning" }), timeout: 60000 });

  h.test("the small hours lay out the table; dawn creeps with nobody tied", async (p) => {
    await seen(p, actor("girl"));
    await p.evaluate(() => wb.setPreview({ date: "2027-12-19", condition: "partlycloudy", phase: "dawn" }));
    await until(p, () => document.querySelector('#skyfolk-show [data-sf-actor="father"]'), null, 40000);
    const w = await watch(p, 8000);
    assert.ok(w.frames.girl.includes(K.asleep), `${w.frames.girl}`);
    assert.ok(!w.frames.girl.includes(K.tied));
  }, { mode: "window", cfg: cfg("2027-12-19", { condition: "clear-night", phase: "night", rising: true }), timeout: 90000 });

  h.test("the evening: the family at rest by the lit lamp, the children asleep", async (p) => {
    await seen(p, actor("boy"));
    await seen(p, '[data-sf-decor="room"] [data-lamp]');
    const w = await watch(p, 3000);
    assert.deepEqual(w.names, ["boy", "father", "girl", "mother"]);
    assert.ok(w.frames.boy.includes(K.asleep));
  }, { mode: "window", cfg: cfg("2027-12-26", { condition: "clear-night", phase: "night", rising: false }), timeout: 60000 });

  h.test("with no card to walk on the game plays along the bottom of the screen", async (p) => {
    await seen(p, '#skyfolk-show [data-sf-actor="mother"][data-sf-fixed]');
    const w = await watch(p, 16000);
    assert.ok(w.frames.mother.includes(F.offer), `${w.frames.mother}`);
  }, { mode: "window", query: { sections: "1", tiles: "2", cols: "1", stack: "0" }, cfg: cfg("2027-12-26", { condition: "sunny", phase: "morning" }), timeout: 90000 });
});

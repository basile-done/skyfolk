// Día del Niño on the mock dashboard: one test for each review link, read
// from what each picture of the yard holds (the canvas keeps its last one).
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dia-del-nino-mx";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-04-30", temperature: 22, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = (wx, o = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: cfg(wx), ...o });
// A recorder: every picture of every canvas, every 100 ms.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    for (const cv of document.querySelectorAll('[data-sf-decor="nino-yard"] canvas, [data-sf-actor="yard-strip"] canvas')) {
      const f = cv.sfFrame;
      if (!f || !cv.dataset.scene) continue;
      __rec.push({ scene: cv.dataset.scene, beat: +cv.dataset.beat, t: f.t, W: cv.width, marks: f.marks, items: f.items, bottom: !!cv.closest('[data-sf-actor="yard-strip"]') });
    }
  }, 100);
});
// Wait for a picture for which the test (source of a function of s, with has, get, all) holds.
const seen = async (p, test, timeout = 60000) => {
  await until(p, (src) => {
    const has = (s, k) => s.items.some((i) => i.k === k), get = (s, k) => s.items.find((i) => i.k === k), all = (s, re) => s.items.filter((i) => new RegExp(re).test(i.k));
    const f = new Function("has", "get", "all", `return (${src})`)(has, get, all);
    return __rec.some(f);
  }, test.toString(), timeout);
};
const open = async (p, test, timeout) => { await install(p); await seen(p, test, timeout); };

// The scene plays to its end and the next one starts.
const next = async (p, scene) => {
  await until(p, () => { const a = __rec.at(-1), b = __rec.at(-2); if (!a || !b || a.t < 9.5) return false; __rec.length = 0; return true; }, null, 60000);
  await until(p, (to) => __rec.some((s) => s.scene === to && s.t < 2), scene, 90000);
};

describe("Día del Niño", () => {
  h.test("morning race, beat 4: four in sacks under the pennants, one far ahead, one on his back", async (p) => {
    await open(p, (s) => s.scene === "race" && s.beat === 4 && get(s, "faller").pose === "back" && s.marks.pennants === 1 && s.marks.line === 1 &&
      all(s, "^(third|second|winner)$").filter((i) => i.sack === 1).length === 3 && get(s, "winner").x - get(s, "faller").x > 30 && has(s, "teacher") && has(s, "fifth"));
    await next(p, "clown");
  }, view());
  h.test("morning race, beats 2 and 5: the whistle mark, then the winner's arm held up and a girl lifting hers", async (p) => {
    await open(p, (s) => s.beat === 2 && has(s, "whistle-mark") && all(s, "^(faller|third|second|winner)$").filter((i) => i.sack === 1).length === 4);
    await seen(p, (s) => s.beat === 5 && get(s, "winner").hands[1].join() === get(s, "teacher").hands[0].join() && get(s, "second").hands[1][1] < get(s, "second").y - 16);
  }, view());
  h.test("second sequence, clown: five seated, the scarf out of his sleeve, across to the smallest child", async (p) => {
    await open(p, (s) => s.scene === "clown" && s.beat === 2 && has(s, "scarf") && s.items.filter((i) => i.pose === "ground").length === 5, 90000);
    await seen(p, (s) => s.beat === 3 && has(s, "scarf") && get(s, "scarf").to - get(s, "scarf").from >= 30);
    await seen(p, (s) => s.beat === 4 && has(s, "scarf") && get(s, "scarf").popped);
    await next(p, "race");
  }, view());
  h.test("afternoon, snack first: six cones along the bench and the clown with his nose in his hand", async (p) => {
    await open(p, (s) => s.scene === "snack" && s.marks.bench != null && all(s, "-cone$").length === 7 && has(s, "nose"));
    await next(p, "race");
  }, view({ phase: "afternoon", rising: false }));
  h.test("dusk, gifts: a ball and a bag from the net, a ball over the wall; then go-home with the clown's shoes", async (p) => {
    await open(p, (s) => s.scene === "gifts" && has(s, "net") && has(s, "give-ball"));
    await seen(p, (s) => has(s, "kid-ball") && has(s, "kid-bag"));
    await seen(p, (s) => has(s, "over-ball"));
    await seen(p, (s) => s.scene === "go-home" && has(s, "arm-ball") && has(s, "hand-bag") && has(s, "shoes"));
    await next(p, "go-home");
  }, view({ phase: "dusk", rising: false }));
  h.test("dawn: the teacher up the ladder ties the pennants, the chalk line is drawn", async (p) => {
    await open(p, (s) => s.scene === "hang" && has(s, "ladder") && get(s, "teacher").y < 36 && s.marks.lying && s.marks.pennants > 0 && s.marks.pennants < 1);
    await seen(p, (s) => s.scene === "hang" && s.marks.line > 0 && s.marks.line < 1 && has(s, "chalk"));
    await seen(p, (s) => s.scene === "empty-yard" && s.marks.pennants === 1 && s.marks.line === 1 && has(s, "cat") && !has(s, "left-sack"));
  }, view({ phase: "dawn" }));
  h.test("night: a sack on the bench, a ball by the wall, pennants up", async (p) => {
    await open(p, (s) => s.scene === "empty-yard" && has(s, "left-sack") && has(s, "ball-by-wall") && has(s, "cat") && s.marks.pennants === 1);
    await next(p, "empty-yard");
  }, view({ condition: "clear-night", phase: "night", rising: false }));
  h.test("small hours: a bare yard", async (p) => {
    await open(p, (s) => s.scene === "empty-yard" && s.marks.pennants === 0 && !has(s, "left-sack") && !has(s, "ball-by-wall"));
  }, view({ condition: "clear-night", phase: "night", rising: true }));
  h.test("rain: wet sacks, everybody in a hooded raincoat, the teacher with the whistle, no umbrella", async (p) => {
    await open(p, (s) => s.scene === "race" && s.beat === 4 && !s.marks.under && s.marks.rain === 1 && s.items.filter((i) => i.who).every((i) => i.hood) && has(s, "whistle"));
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-look="umbrella"]').length), 0);
  }, view({ condition: "rainy" }));
  h.test("storm: the sacks hop under the roof; then the scarf's end is run down out in the rain", async (p) => {
    await open(p, (s) => s.scene === "race" && s.beat === 3 && s.marks.under);
    await seen(p, (s) => s.scene === "clown" && has(s, "runner") && get(s, "runner").x > s.marks.roof, 90000);
  }, view({ condition: "lightning-rainy" }));
  h.test("4 degrees: sacks over coats and breath", async (p) => {
    await open(p, (s) => s.scene === "race" && s.beat === 3 && all(s, "-breath$").length && s.items.filter((i) => i.sack).every((i) => i.coat));
  }, view({ temperature: 4, phase: "afternoon", rising: false, condition: "cloudy" }, {}));
  h.test("4 degrees, snack: steaming cups and no cones", async (p) => {
    await open(p, (s) => s.scene === "snack" && has(s, "steam") && all(s, "-cup$").length >= 6 && all(s, "-cone$").length === 0);
  }, view({ temperature: 4, phase: "afternoon", rising: false }));
  h.test("no piñata, no letters, no flag: pennants are plain triangles and nothing else hangs", async (p) => {
    await open(p, (s) => s.scene === "race" && s.beat >= 3);
    const names = await p.evaluate(() => [...new Set(__rec.flatMap((s) => s.items.map((i) => i.k)))]);
    assert.ok(names.every((k) => !/pinata|flag|banner/.test(k)), `${names}`);
  }, view({ condition: "windy" }));
  h.test("no wide card: three hoppers along the bottom, the clown behind with the scarf", async (p) => {
    await open(p, (s) => s.bottom && s.scene === "race" && s.beat === 3 && all(s, "^(faller|third|winner)$").filter((i) => i.sack).length === 3 &&
      has(s, "scarf") && has(s, "end-child") && get(s, "clown").x < get(s, "faller").x);
  }, view({}, { query: { cols: 4, stack: "0" } }));
});

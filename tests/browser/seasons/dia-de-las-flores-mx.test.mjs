// Día de las Flores on the mock dashboard: one test for each review link
// (the Friday's garden, alley, door, last buckets and empty garden; the
// Thursday's road, balconies and dance; rain; a phone with no wide card),
// and a scene stopped halfway. Scrolling, dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dia-de-las-flores-mx";
const FRI = { date: "2027-03-19" }, THU = { date: "2027-03-18" };
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { temperature: 20, condition: "sunny", phase: "morning", rising: true, ...(part === "day" ? FRI : THU), ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 180000 };

// A recorder, every 100 ms: the scene, who is on screen (pose, place, what is
// in the hands) and what the garden shows.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  // one long window, so that a third sequence comes
  window.sfTest.SHOW.MINUTE = 900000;
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const st = root.querySelector("[data-scene]") || root, scene = (st.dataset && st.dataset.scene) || "";
    const beat = (st.dataset && st.dataset.beat) || "";
    const who = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.6).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, pose: a.dataset.pose, x: r.left + r.width / 2, b: r.bottom, plays: a.dataset.plays || "", red: "red" in a.dataset, behind: "behind" in a.dataset, rim: "rim" in a.dataset, mouth: a.dataset.pose === "blow",
        things: [...a.querySelectorAll("[data-thing]")].filter((i) => !i.closest("[data-sf-leaving]")).map((i) => i.dataset.thing), looks: [...a.querySelectorAll("[data-look]")].map((i) => i.dataset.look) };
    });
    const g = document.querySelector('[data-sf-decor="ddf-garden"]'), 
      // each place once: while the garden changes softly, its old and its new picture are both there
      places = (k) => new Map((g ? [...g.querySelectorAll(`[data-df="${k}"]`)] : []).map((e) => [Math.round(e.getBoundingClientRect().left), e])), all = (k) => places(k).size;
    __rec.push({ scene, beat, who, stalls: [...places("stall").values()].map((s) => s.dataset.stock), balconies: all("balcony"), paper: all("paper"), trees: all("tree"),
      door: all("door"), stack: all("stack"), petals: all("petals"), left: all("left"), cloth: all("cloth"), band: all("bandstand"), bunches: all("bunch"), buckets: all("bucket"), broom: all("broom"), drops: root.querySelectorAll('[data-df="drop"]').length,
      roof: (() => { const e = g && g.querySelector("[data-wide]"); return e ? e.getBoundingClientRect().right : 0; })(), arcade: (() => { const e = g && g.querySelector('[data-df="arcade"]'); return e ? e.getBoundingClientRect().left : 0; })() });
  }, 100);
});
const seen = (p, fn, ms = 60000) => until(p, `__rec.some(${fn})`, null, ms);
const named = `const N = (s, n) => s.who.filter((a) => a.n === n);`;
const has = (p, body, ms) => seen(p, `(s) => { ${named} return ${body}; }`, ms);
const t = (name, part, wx, fn, o) => h.test(name, async (p) => { await install(p); await fn(p); }, { ...view, cfg: cfg(part, wx), ...o });

describe("Día de las Flores", () => {
  t("giving: the garden, beats 2, 3, 4 and 6 (lines 1 to 4)", "day", {}, async (p) => {
    await has(p, `s.scene === "giving" && s.beat === "2" && s.stalls.length === 3 && s.balconies === 2 && s.trees === 4 && N(s, "girl").some((a) => a.pose === "both" && a.things.includes("b_yellow")) && N(s, "gran").some((a) => a.pose === "bend")`);
    await has(p, `s.beat === "3" && ["friend1", "friend2"].every((n) => N(s, n).some((a) => a.pose === "out" && a.things.length === 1))`);
    await has(p, `s.beat === "4" && N(s, "man").some((a) => a.pose === "shy" && a.things.includes("b_pink")) && N(s, "woman").some((a) => a.things.length === 2)`);
    await has(p, `s.beat === "5" && N(s, "woman").some((a) => a.pose === "csmell" && a.things.length === 3)`);
    await has(p, `s.beat === "6" && N(s, "son").some((a) => a.red && a.things.includes("b_white") && a.pose === "out")`);
  });
  t("chain, the second sequence of the morning (line 5)", "day", {}, async (p) => {
    await has(p, `s.scene === "chain" && s.paper >= 8 && N(s, "oldman").some((a) => a.pose === "hat" && a.things.includes("b_purple"))`, 120000);
    await has(p, `s.scene === "chain" && N(s, "sweeper").some((a) => a.things.includes("pocket"))`, 60000);
  });
  t("altar-door, the third sequence of the afternoon (line 6)", "day", { phase: "afternoon", rising: false }, async (p) => {
    await has(p, `s.scene === "altar-door" && s.door === 1 && s.stalls.length === 0 && N(s, "gran").some((a) => a.things.includes("b_yellow"))`, 150000);
    await has(p, `s.scene === "altar-door" && s.door === 1 && N(s, "gran").some((a) => !a.things.length && a.pose === "down")`, 30000);
    assert.ok(await p.evaluate(() => __rec.filter((s) => s.scene === "altar-door").every((s) => s.who.every((a) => a.n === "gran"))));
  });
  t("first-buyers at dawn (line 7)", "day", { phase: "dawn" }, async (p) => {
    await has(p, `s.stalls.length === 3 && s.stalls.every((x) => x === "full") && N(s, "man").some((a) => a.pose === "count" && a.things.includes("coins") && a.things.includes("b_pink"))`);
    await has(p, `N(s, "man").some((a) => a.pose === "back" && a.things.join() === "b_pink")`);
  });
  t("last-buckets at dusk (line 8)", "day", { phase: "dusk", rising: false }, async (p) => {
    await has(p, `s.stack === 1 && s.stalls.every((x) => x === "rows") && s.buckets === 1 && ["mother", "father", "son"].every((n) => N(s, n).some((a) => a.things.length === 1 && a.things[0].startsWith("b_")))`);
  });
  t("last-buckets, the second run: the husband keeps his bunch while he works", "day", { phase: "dusk", rising: false }, async (p) => {
    await has(p, `s.stack === 1 && s.buckets === 0 && N(s, "father").some((a) => a.things.includes("b_red") && a.x < 120)`, 120000);
    await has(p, `s.stalls.includes("flat")`, 30000);
    assert.ok(await p.evaluate(() => { const L = __rec.filter((s) => s.who.some((a) => a.n === "father")), i = L.findIndex((s) => s.stack === 1 && s.buckets === 0); return L.slice(i).every((s) => s.who.some((a) => a.n === "father" && a.things.includes("b_red"))); }));
  });
  t("garden-after at night (line 9)", "day", { phase: "night", rising: false, condition: "clear-night" }, async (p) => {
    await has(p, `s.petals > 0 && s.left === 1 && s.stalls.length === 0 && N(s, "cat").length === 1`);
    assert.ok(await p.evaluate(() => __rec.every((s) => s.who.every((a) => a.n === "cat"))));
  });
  t("road-in on Thursday morning (line 10)", "lead", {}, async (p) => {
    await has(p, `s.scene === "road-in" && s.stalls.length === 0 && ["mother", "father", "son"].every((n) => N(s, n).length === 1)`);
    await has(p, `N(s, "son").some((a) => a.things.includes("ear"))`);
    assert.ok(await p.evaluate(() => __rec.some((s) => s.who.some((a) => a.n === "mother" && a.things.includes("head")))));
  });
  t("balconies on Thursday dusk (line 11)", "lead", { phase: "dusk", rising: false }, async (p) => {
    await has(p, `s.broom === 1 && s.bunches === 15 && N(s, "man").length === 0`);
    await has(p, `s.balconies === 2 && s.paper > 0 && N(s, "host1").length === 1 && N(s, "host2").length === 1`);
    await has(p, `N(s, "man").some((a) => a.pose === "up" && a.things.includes("pole") && a.things.includes("flower")) && s.broom === 0`);
    await has(p, `s.paper === 8 && N(s, "host2").some((a) => a.things.includes("flower"))`);
  });
  t("the dance on Thursday night (line 12)", "lead", { phase: "night", rising: false, condition: "clear-night" }, async (p) => {
    await has(p, `s.band === 1 && ["trumpet", "guitar", "drum"].every((i) => s.who.some((a) => a.plays === i)) && N(s, "friend1").length === 1 && N(s, "man").length === 1 && N(s, "son").some((a) => a.pose === "lean") && N(s, "bundle").length === 1 && s.stalls.every((x) => x === "cover")`);
    await has(p, `s.who.some((a) => a.plays === "trumpet" && a.mouth)`);
    await has(p, `s.who.some((a) => a.pose === "twirl")`);
    // partners change sides, and later the two pairs change places
    const x = (n) => `N(s, "${n}")[0].x`, all = `["friend1", "friend2", "stranger", "sweeper"].every((n) => N(s, n).length)`;
    await has(p, `${all} && ${x("friend1")} > ${x("friend2")} + 10 && ${x("stranger")} > ${x("sweeper")} + 10`);
    await has(p, `${all} && ${x("stranger")} > ${x("friend2")} + 10 && ${x("sweeper")} > ${x("friend1")} + 10`);
  });
  t("the dance in rain: everybody but the growers under the wide roof", "lead", { phase: "night", rising: false, condition: "rainy" }, async (p) => {
    await has(p, `s.roof > 0 && s.who.length === 13 && s.who.filter((a) => a.x < s.roof).length === 9`);
  });
  t("set-up: bunch by bunch onto the tables, and the next run adds to what stands", "lead", { phase: "afternoon", rising: false }, async (p) => {
    await has(p, `s.scene === "set-up" && s.bunches === 15 && s.buckets === 3`);
    assert.ok(await p.evaluate(() => __rec.every((s, i) => !i || Math.abs(s.bunches - __rec[i - 1].bunches) <= 3)), "never a whole table at once");
    await has(p, `s.buckets === 6`, 90000);
    assert.ok(await p.evaluate(() => { const i = __rec.findIndex((s) => s.bunches === 15); return __rec.slice(i).every((s) => s.bunches >= 14 && s.stalls.length === 3); }));
  });
  t("still-up, the second sequence of the small hours (line 13)", "day", { phase: "night", condition: "clear-night" }, async (p) => {
    await has(p, `s.scene === "still-up" && s.who.some((a) => a.pose === "stretch")`, 90000);
    await has(p, `s.scene === "still-up" && s.stalls.filter((x) => x === "full").length === 3 && s.who.some((a) => a.rim)`, 40000);
    await p.waitForTimeout(15000);
    assert.ok(await p.evaluate(() => { const L = __rec.filter((s) => s.scene === "still-up"), i = L.findIndex((s) => s.stalls.length === 3 && s.stalls.every((x) => x === "full")); return L.slice(i).every((s) => !s.stalls.includes("cover")); }), "an open stall stays open");
  });
  t("rain: cloths, hoods, one walker behind with an umbrella and a bunch (line 14)", "day", { condition: "rainy" }, async (p) => {
    await has(p, `s.cloth === 3 && s.who.some((a) => a.behind && a.looks.includes("umbrella") && a.things.length === 1)`);
    assert.ok(await p.evaluate(() => __rec.every((s) => s.who.every((a) => a.behind || !a.looks.includes("umbrella")))));
    assert.ok(await p.evaluate(() => __rec.every((s) => s.who.filter((a) => a.behind).every((a) => s.who.every((b) => Math.abs(a.b - b.b) <= 4)))), "on the same paving");
  });
  t("storm: the girl buys at the table under the arcade, and nobody stands in the air", "day", { condition: "lightning-rainy" }, async (p) => {
    await has(p, `s.beat === "2" && s.stalls.length === 1 && ["girl", "father"].every((n) => N(s, n).some((a) => a.x > s.arcade)) && N(s, "girl").some((a) => a.things.includes("b_yellow"))`);
    assert.ok(await p.evaluate(() => __rec.every((s) => !s.who.some((a) => a.behind))));
  });
  t("wind: bunches against the chest", "day", { condition: "windy" }, async (p) => {
    await has(p, `s.beat === "2" && ["man", "friend1", "friend2", "woman", "lass"].every((n) => N(s, n).some((a) => a.pose === "chest"))`);
  });
  t("heat: a bucket from the fountain, and flowers sprinkled", "day", { temperature: 30 }, async (p) => {
    await has(p, `N(s, "son").some((a) => a.things.includes("pail"))`);
    await has(p, `s.drops > 0 && N(s, "mother").some((a) => a.pose === "up")`);
    await has(p, `s.beat === "6" && N(s, "son").some((a) => a.red)`);
  });
  h.test("390 px with no wide card: both ways along the bottom, a bunch from hand to hand (line 15)", async (p) => {
    await p.evaluate(() => 0);
    await install(p);
    await has(p, `N(s, "father").some((a) => ["fp_pink", "fp_yellow"].every((x) => a.things.includes(x))) && s.who.length >= 1 && s.who.every((a) => a.b > innerHeight - 8)`);
    await has(p, `N(s, "gran").some((a) => a.things.includes("b_pink")) && N(s, "bucket").length === 2 && s.who.length >= 7`);
    await has(p, `["oldman", "friend1"].some((n) => N(s, n).some((a) => a.things.includes("b_pink")))`);
  }, { ...view, query: { shows: ID, cols: "4", stack: "0" }, cfg: cfg("day") });
  t("a scene stopped halfway leaves no error and nobody behind", "day", {}, async (p) => {
    await has(p, `s.beat === "2"`);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { value: true, configurable: true }); document.dispatchEvent(new Event("visibilitychange")); });
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
  });
});

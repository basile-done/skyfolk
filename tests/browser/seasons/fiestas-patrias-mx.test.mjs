// Fiestas Patrias on the mock dashboard: one test for each review link. What
// each canvas shows is read from its data-state. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "fiestas-patrias-mx";
const view = { mode: "window", viewport: PHONE, timeout: 180000 };
const cfg = (day, wx) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { temperature: 18, condition: "sunny", phase: "morning", rising: true, date: day ? "2027-09-16" : "2027-09-15", ...wx } });
const NIGHT = { condition: "clear-night", phase: "night", rising: false };

// A recorder, every 100 ms: every canvas of the show as it says it is.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  window.sfTest.SHOW.MINUTE = 900000;
  const roots = (r, out) => { for (const e of r.querySelectorAll("*")) { if (e.tagName === "CANVAS" && e.dataset.state) out.push(e); if (e.shadowRoot) roots(e.shadowRoot, out); } return out; };
  setInterval(() => { for (const c of roots(document, [])) __rec.push({ ...JSON.parse(c.dataset.state), ch: c.getBoundingClientRect().height }); }, 100);
});
const has = (p, body, ms = 90000) => until(p, `__rec.some((s) => { const N = (n) => s.people.filter((a) => a.who === n); const crowd = s.people.filter((a) => a.who !== "dog"); return ${body}; })`, null, ms);
const all = (p, body) => p.evaluate(`__rec.every((s) => { const N = (n) => s.people.filter((a) => a.who === n); const crowd = s.people.filter((a) => a.who !== "dog"); return ${body}; })`);
// The next sequence starts: a scene of that name, after whatever plays now has ended.
const next = async (p, scene, after) => {
  if (after) await until(p, `__rec.at(-1).scene === ${JSON.stringify(after)}`, null, 90000);
  const n = await p.evaluate("__rec.at(-1).n");
  await until(p, `__rec.at(-1).n > ${n} && __rec.at(-1).scene === ${JSON.stringify(scene)}`, null, 90000);
};
const t = (name, day, wx, fn, o) => h.test(name, async (p) => { await install(p); await fn(p); }, { ...view, cfg: cfg(day, wx), ...o });

describe("Fiestas Patrias", () => {
  t("grito, the shout: arms up, the bell swinging with its ring marks, the flag (line 1)", 0, NIGHT, async (p) => {
    await has(p, `s.scene === "grito" && s.beat === "4" && s.shout && s.bell === 1 && s.rings === 3 && crowd.length >= 5 && crowd.filter((a) => a.who !== "boy").every((a) => a.up >= 1) && N("boy")[0].hold.includes("pinwheel")`);
    await has(p, `s.pose === 1`);
    await has(p, `s.pose === 2`);
    await next(p, "fireworks");
  });
  t("grito, the hush, the cord, the flag, the blossoms (lines 2 to 4)", 0, NIGHT, async (p) => {
    await has(p, `s.scene === "grito" && s.beat === "1" && s.bell === 0 && s.cord === 0 && crowd.length >= 5 && crowd.every((a) => a.up === 0)`);
    await has(p, `s.beat === "2" && s.cord > 0.9 && s.bell === 1 && s.rings === 3`);
    await has(p, `s.beat === "3" && s.tip === 1`);
    await has(p, `s.beat === "6" && N("gran").some((a) => a.shut && a.hold.includes("corner"))`);
    await has(p, `s.beat === "7" && s.blooms.some((b) => b[0] === 0)`);
    await next(p, "fireworks");
  });
  t("fireworks, the second sequence: heads back, two blossoms, the trio (line 5)", 0, NIGHT, async (p) => {
    await has(p, `s.scene === "fireworks" && s.blooms.length >= 2 && crowd.filter((a) => !["trumpet", "tuba", "drummer"].includes(a.who)).every((a) => a.look) && N("boy")[0].point === "r" && s.notes > 0 && N("trumpet").length === 1 && N("tuba").length === 1 && N("drummer").length === 1`, 150000);
    await next(p, "grito", "fireworks");
  });
  t("gather at dusk: the boy goes up, the grandmother by the lamp post (line 6)", 0, { phase: "dusk", rising: false, condition: "partlycloudy" }, async (p) => {
    await has(p, `s.scene === "gather" && N("boy").some((a) => a.y >= 12) && N("gran").some((a) => a.x > s.w / 2)`);
    await has(p, `s.scene === "gather" && crowd.length >= 5 && crowd.every((a) => a.look)`);
    // once it is full, the square stays full when the sequence starts again
    const from = await p.evaluate("__rec.length");
    await until(p, `__rec.slice(${from}).some((s) => s.people.length && s.people.every((a) => !a.look)) && __rec.at(-1).people.some((a) => a.look)`, null, 90000);
    assert.ok(await p.evaluate(`__rec.slice(${from}).every((s) => s.people.length >= 6)`), "nobody vanishes");
    // and something happens all the time: no two and a half seconds without a change
    const still = await p.evaluate(`(() => { let was = "", n = 0, most = 0; for (const s of __rec.slice(${from})) { const is = JSON.stringify(s.people); n = is === was ? n + 1 : 0; was = is; most = Math.max(most, n); } return most; })()`);
    assert.ok(still < 25, `still for ${still} looks`);
    assert.ok(await p.evaluate(`__rec.some((s) => s.people.some((a) => a.who === "dog" && a.sit))`), "the dog sits down");
  });
  t("dress-up: the ribbon in the girl's hair, the dog's bow (line 7)", 0, {}, async (p) => {
    await has(p, `s.scene === "dress-up" && N("girl").some((a) => !a.ribbon)`);
    await has(p, `N("girl").some((a) => a.ribbon) && N("boy").some((a) => a.rosette) && N("dog").some((a) => a.bow)`);
    // they look at each other, all dressed
    await has(p, `s.scene === "dress-up" && N("father").some((a) => a.d === 1 && a.view === "side") && N("mother").some((a) => a.d === -1) && N("girl").some((a) => a.ribbon && a.view === "side") && N("boy").some((a) => a.rosette) && N("dog").some((a) => a.bow)`);
    // once more, after a soft fade: what is put on is never taken off while it can be seen, and nobody vanishes
    await until(p, `(() => { const on = __rec.findIndex((s) => s.people.some((a) => a.who === "dog" && a.bow)); return on >= 0 && __rec.slice(on).some((s) => s.veil < 0.2) && __rec.at(-1).veil === 1 && !__rec.at(-1).people.some((a) => a.who === "dog" && a.bow); })()`, null, 90000);
    const worn = await p.evaluate(`__rec.slice(__rec.findIndex((s) => s.scene === "dress-up" && s.people.length)).map((s) => ({ n: s.people.length, veil: s.veil, on: ["ribbon", "rosette", "bow"].map((k, i) => !!s.people.find((a) => a.who === ["girl", "boy", "dog"][i])?.[k]) }))`);
    assert.ok(worn.every((s) => s.n === 5), "nobody vanishes");
    for (let i = 1; i < worn.length; i++) for (const k of [0, 1, 2]) if (worn[i - 1].on[k] && !worn[i].on[k]) assert.ok(worn[i - 1].veil < 0.2 && worn[i].veil < 0.2, `taken off in view: ${JSON.stringify(worn.slice(i - 1, i + 1))}`);
  });
  t("bunting from two ladders (line 8)", 0, { phase: "afternoon", rising: false }, async (p) => {
    await has(p, `s.scene === "bunting" && s.ladders === 2 && crowd.length === 2 && crowd.every((a) => a.hold.includes("string"))`);
    await has(p, `s.scene === "bunting" && s.strings === 1 && s.sag === 3`);
    await next(p, "dress-up");
  });
  t("pozole in the small hours: ladle, radish, lettuce, lime, a spoon (line 9)", 1, { condition: "clear-night", phase: "night" }, async (p) => {
    await has(p, `s.scene === "pozole" && ["pot", "radish", "lettuce", "lime"].every((k) => s.things.includes(k)) && N("gran").some((a) => a.hold.includes("ladle"))`);
    await has(p, `s.scene === "pozole" && N("gran").some((a) => a.dip)`);
    await has(p, `s.scene === "pozole" && N("gran").some((a) => a.pour)`);
    await has(p, `N("girl").some((a) => a.hold.includes("spoon")) && N("boy").some((a) => !a.shut)`);
    assert.ok(await all(p, `!crowd.some((a) => a.who === "boy" && a.y > 10)`));
    await next(p, "square-after");
  });
  t("the empty square at dawn: pinwheel and pigeons (line 10)", 1, { phase: "dawn" }, async (p) => {
    await has(p, `s.scene === "square-after" && s.pin === 1 && s.birds.length >= 2 && s.people.length === 0`);
    await next(p, "square-after");
  });
  t("day off: the family crosses, the boy picks up the pinwheel (line 11)", 1, {}, async (p) => {
    await has(p, `s.scene === "day-off" && s.pin === 1 && crowd.length >= 4`);
    await has(p, `s.pin === 0 && N("boy").some((a) => a.hold.includes("pinwheel"))`);
    await next(p, "day-off");
  });
  t("leftovers: the ribbon round the dog", 1, { phase: "dusk", rising: false }, async (p) => {
    await has(p, `s.scene === "leftovers" && N("dog").some((a) => a.tied) && N("girl").some((a) => !a.ribbon) && s.things.includes("bowlSmall")`);
    assert.ok(await all(p, `!N("girl").some((a) => a.ribbon) && !N("dog").some((a) => a.bow)`), "one ribbon only");
    await next(p, "leftovers");
  });
  t("rain: umbrellas go up with the arms (line 12)", 0, { ...NIGHT, condition: "rainy" }, async (p) => {
    await has(p, `s.scene === "grito" && s.shout && crowd.filter((a) => a.hold.includes("umbrella")).length >= 3 && crowd.filter((a) => a.who !== "boy").every((a) => a.up >= 1) && crowd.filter((a) => a.hold.includes("umbrella")).every((a) => a.up === 2)`);
    await next(p, "fireworks");
  });
  t("storm: under the arcade, no firework (line 13)", 0, { ...NIGHT, condition: "lightning-rainy" }, async (p) => {
    await has(p, `s.scene === "grito" && s.beat === "7" && s.arcade`);
    assert.ok(await all(p, `!s.arcade || crowd.every((a) => a.view === "side" && a.d === -1)`), "all look along the arcade to the balcony");
    await has(p, `s.scene === "fireworks" && s.notes > 0`, 150000);
    await next(p, "grito", "fireworks");
    assert.ok(await all(p, `s.blooms.length === 0`));
  });
  t("frost: nobody on the balcony, the canvas no taller than its stage (line 14)", 0, { ...NIGHT, temperature: 3 }, async (p) => {
    await has(p, `s.scene === "grito" && s.shout`);
    assert.ok(await all(p, `s.ch <= 140 && crowd.every((a) => a.y <= 20)`));
    await next(p, "fireworks");
  });
  t("a phone with no wide card: the family along the bottom edge (line 15)", 0, { ...NIGHT, temperature: 15 }, async (p) => {
    await has(p, `s.edge && s.shout && crowd.length >= 3 && crowd.filter((a) => a.who !== "boy").every((a) => a.view === "back" || a.who === "gran") && crowd.filter((a) => a.who !== "boy").every((a) => a.up >= 1)`);
    await next(p, "fireworks");
  }, { query: { cols: "4", stack: "0" } });
  t("no wide card: the string lies along the bottom with the pigeons beside it", 0, { phase: "dawn" }, async (p) => {
    await has(p, `s.edge && s.scene === "square-empty" && s.lying && s.birds.length === 2`);
    await next(p, "square-empty");
  }, { query: { cols: "4", stack: "0" } });
  t("no wide card, the day after: the mother walks too, and the boy finds the pinwheel on the ground", 1, {}, async (p) => {
    await has(p, `s.edge && s.scene === "day-off" && s.pin === 1 && N("mother").length === 1 && N("boy").some((a) => !a.hold.includes("pinwheel"))`);
    await has(p, `s.edge && s.pin === 0 && crowd.length === 5 && N("boy").some((a) => a.hold.includes("pinwheel"))`);
    assert.ok(await all(p, `!(s.pin === 1 && N("boy").some((a) => a.hold.includes("pinwheel")))`), "one pinwheel only");
    await next(p, "day-off");
  }, { query: { cols: "4", stack: "0" } });
  t("no wide card: the two with ladders pull the string tight along the bottom", 0, { phase: "afternoon", rising: false }, async (p) => {
    await has(p, `s.edge && s.scene === "bunting" && s.ladders === 2 && crowd.length === 2 && crowd.every((a) => a.hold.includes("string"))`);
    await has(p, `s.edge && s.scene === "bunting" && s.strings === 1 && s.sag === 3`);
    await next(p, "dress-up");
  }, { query: { cols: "4", stack: "0" } });
});

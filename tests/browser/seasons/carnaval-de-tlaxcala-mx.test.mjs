// Carnaval de Tlaxcala on the mock dashboard: one test per review link (section 11 of the scenario), each on the
// date, part of the day and weather of its link. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "carnaval-de-tlaxcala-mx";
const DATES = ["2027-02-07", "2027-02-08", "2027-02-09"];
const cfg = (day, wx) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: DATES[day], temperature: 15, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 170000 };
const POSES = ["walk0", "walk1", "walk2", "walk3", "stand", "bob", "bow", "linkA", "linkB", "front", "flare", "frontFlare", "cane", "caneA", "caneB", "caneBow",
  "nod", "inside", "lift", "hatBow", "hatUp", "rest", "fanA", "fanB", "bareA", "bareB", "homeA", "homeB", "reach", "archA", "archB", "offer", "maskUp", "push",
  "open", "button", "holdMask", "tie", "hatHands", "hatRaise", "knock", "slip", "slipBow", "take", "stormTurn", "caneHatUp", "caneHatBow", "caneSlip", "caneSlipBow", "caneReach", "homeOpenA", "homeOpenB", "side", "linkLow", "snap", "grab", "jugSide", "jugMid", "hatLift", "caneHatLift"];
// A recorder, every 100 ms: every actor on screen with its name, place, pose and facing.
const install = (p) => p.evaluate((poses) => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) { __rec.push({ t: performance.now(), list: [], feather: false, umbrella: false }); return; }
    const list = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const r = a.getBoundingClientRect(), img = a.querySelector("img.st"), f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth);
      return { n: a.dataset.sfActor, who: a.dataset.who || "", x: Math.round(r.left + r.width / 2), y: Math.round(r.bottom), w: r.width, f, pose: a.dataset.sfActor === "catrin" ? poses[f % poses.length] : "",
        d: a.querySelector(".fl").style.transform ? -1 : 1, child: "child" in a.dataset, k: a.dataset.n,
        looks: [...a.querySelectorAll("[data-look]")].map((e) => e.dataset.look) };
    });
    __rec.push({ t: performance.now(), list, feather: !!root.querySelector('[data-look*="feather"], [data-look*="whip"]'), umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 100);
}, POSES);
const run = async (p, cond, arg = null, ms = 60000) => {
  await until(p, cond, arg, ms).catch(async (e) => { console.log("SEEN", await p.evaluate(() => JSON.stringify([...new Set(__rec.flatMap((s) => s.list.map((a) => `${a.n}:${a.pose}:${a.w}`)))]))); throw e; });
  const r = await p.evaluate(() => __rec);
  assert.ok(r.every((s) => !s.feather && !s.umbrella), "no feathers, no whip and no shared umbrella");
  return r;
};
// The scene ends and the next one starts.
const next = (p) => until(p, () => { const on = __rec.map((s) => s.list.length > 0), a = on.indexOf(true), b = on.indexOf(false, a); return a >= 0 && b > a && on.indexOf(true, b) > b; }, null, 90000);
const saw = (fn) => `__rec.some((s) => { const c = s.list.filter((a) => a.n === "catrin"); return ${fn}; })`;
const all = (r, fn) => r.some((s) => fn(s.list.filter((a) => a.n === "catrin"), s.list));
const band = (list) => list.filter((a) => a.n === "band").map((a) => a.who).sort().join();

describe("Carnaval de Tlaxcala", () => {
  h.test("1, 2, 3: quadrille: two lines of four mid-bow with the band, the cross, the linked turn", async (p) => {
    await install(p);
    const r = await run(p, saw('c.length === 8 && c.every((a) => a.pose === "linkA" || a.pose === "linkB")'));
    const bow = r.find((s) => s.list.filter((a) => a.pose === "bow").length === 8);
    assert.ok(bow, "all eight bow");
    const c = bow.list.filter((a) => a.n === "catrin").sort((a, b) => a.x - b.x);
    assert.deepEqual(c.map((a) => a.d), [1, 1, 1, 1, -1, -1, -1, -1], "two lines facing");
    assert.ok(c.every((a) => a.looks.includes("rose")));
    assert.equal(band(bow.list), "clarinet,drum,trumpet");
    const left = new Set(c.slice(0, 4).map((a) => a.k)), mid = (c[3].x + c[4].x) / 2;
    assert.ok(all(r, (k) => k.length === 8 && k.filter((a) => left.has(a.k)).every((a) => a.x > mid)), "they have passed through");
    assert.ok(all(r, (k) => k.filter((a) => left.has(a.k)).some((a) => k.some((b) => !left.has(b.k) && Math.abs(a.x - b.x) < 16 && a.y < b.y - 8))), "one line behind the other");
    await next(p);
  }, { ...view, cfg: cfg(0) });
  h.test("4: lancers, the second sequence: a pair between the lines with the umbrellas together", async (p) => {
    await install(p);
    const r = await run(p, saw('c.filter((a) => a.pose === "archA" || a.pose === "archB").length >= 2'), null, 90000);
    assert.ok(all(r, (c) => { const a = c.filter((x) => x.pose.startsWith("arch")); return a.length >= 2 && a.some((x) => a.some((y) => y.x > x.x && y.x - x.x <= 30 && x.d === -1 && y.d === 1)); }));
    assert.ok(r.every((s) => s.list.filter((a) => a.pose.startsWith("arch")).length <= 2), "one pair at a time under the arch");
    await until(p, () => __rec.some((s) => { const c = s.list.filter((a) => a.n === "catrin"); const out = c.filter((a) => a.pose.startsWith("walk")).map((a) => a.x), still = c.filter((a) => a.pose === "stand").map((a) => a.x); return still.length >= 5 && Math.min(...out) < Math.min(...still) - 10 && Math.max(...out) > Math.max(...still) + 10; }), null, 20000);
    await next(p);
  }, { ...view, cfg: cfg(0) });
  h.test("5: entry: pairs behind the band", async (p) => {
    await install(p);
    const r = await run(p, saw('c.length === 8 && c.every((a) => a.pose === "stand")'), null, 60000);
    const first = r.find((s) => s.list.some((a) => a.n === "catrin"));
    assert.ok(band(first.list) === "clarinet,drum,trumpet", "the band is there first");
    assert.ok(all(r, (c) => c.length >= 4 && c.every((a) => a.pose.startsWith("walk"))), "in step, umbrellas open");
    const look = (d) => r.some((s) => { const k = s.list.filter((a) => a.n === "watcher"); return k.length >= 3 && k.every((a) => a.d === d); });
    assert.ok(look(1) && look(-1), "the watchers look to the way in, then turn after the troupe");
    await next(p);
  }, { ...view, cfg: cfg(0, { phase: "morning", rising: true }) });
  h.test("6: rest, the third sequence on Monday: eight masks pushed up, umbrellas in a row", async (p) => {
    await install(p);
    const r = await run(p, saw('c.length === 8 && c.every((a) => ["rest", "offer", "fanA", "fanB", "jugSide", "jugMid"].includes(a.pose))'), null, 110000);
    assert.ok(all(r, (c, l) => c.length === 8 && l.filter((a) => a.n === "leaned").length === 8 && l.some((a) => a.n === "bandstand")));
    await until(p, () => ["jugSide", "jugMid"].every((q) => __rec.some((s) => s.list.some((a) => a.pose === q))), null, 20000);
    await next(p);
  }, { ...view, cfg: cfg(1) });
  h.test("7: little-one: the child's hat slips, a finger lifts it", async (p) => {
    await install(p);
    const r = await run(p, saw('c.some((a) => a.pose === "reach")'));
    const s = r.find((x) => x.list.some((a) => a.pose === "reach"));
    const child = s.list.find((a) => a.child), near = s.list.find((a) => a.pose === "reach");
    assert.ok(child && ["slip", "stand"].includes(child.pose) && Math.abs(child.x - near.x) <= 30 && Math.abs(child.y - near.y) <= 6);
    assert.ok(r.some((x) => x.list.some((a) => a.child && a.pose === "slipBow")));
    await next(p);
  }, { ...view, cfg: cfg(2, { phase: "morning", rising: true }) });
  h.test("8: last-bow: all facing the watchers, hats lifted off", async (p) => {
    await install(p);
    const r = await run(p, saw('c.length === 8 && c.every((a) => a.pose === "hatBow")'));
    const s = r.find((x) => x.list.filter((a) => a.pose === "hatBow").length === 8);
    const watch = s.list.filter((a) => a.n === "watcher"), c = s.list.filter((a) => a.n === "catrin");
    assert.ok(watch.length >= 3 && c.every((a) => a.d === 1) && watch.every((w) => w.d === -1 && w.x > Math.max(...c.map((a) => a.x))));
    await next(p);
  }, { ...view, cfg: cfg(2, { phase: "dusk" }) });
  h.test("9: dressing: the mask tied indoors, the umbrella opened outside, the wife shakes her head", async (p) => {
    await install(p);
    const r = await run(p, () => __rec.some((s) => s.list.some((a) => a.n === "wife" && a.f === 12)));
    const at = (pose) => r.findIndex((s) => s.list.some((a) => a.pose === pose));
    assert.ok(at("button") >= 0 && at("button") < at("tie") && at("tie") < at("hatRaise") && at("hatRaise") < at("knock"));
    const x = (pose) => r[at(pose)].list.find((a) => a.pose === pose).x;
    assert.ok(x("knock") - x("tie") > 20, "outside the door");
    assert.ok(r.slice(0, at("knock")).every((s) => s.list.every((a) => !["stand", "walk0", "bob"].includes(a.pose))), "no umbrella opened indoors");
    assert.ok(r.some((s) => s.list.some((a) => a.n === "wife" && (a.f === 9 || a.f === 10))));
    await next(p);
  }, { ...view, cfg: cfg(1, { phase: "dawn", rising: true }) });
  h.test("10: home-walk: two with furled umbrellas and masks in hand", async (p) => {
    await install(p);
    const r = await run(p, saw('c.length === 2 && c.every((a) => a.pose === "homeA" || a.pose === "homeB")'));
    assert.ok(r.every((s) => s.list.every((a) => a.n === "catrin")));
    await next(p);
  }, { ...view, cfg: cfg(1, { phase: "night", condition: "clear-night" }) });
  h.test("10, rain: home-walk under open umbrellas", async (p) => {
    await install(p);
    const r = await run(p, saw('c.length === 2 && c.every((a) => a.pose === "homeOpenA" || a.pose === "homeOpenB")'));
    assert.ok(all(r, (c) => c.length === 2 && c.every((a) => a.looks.includes("drops"))));
    await next(p);
  }, { ...view, cfg: cfg(1, { phase: "night", condition: "rainy" }) });
  h.test("11: hats-on-table: the three things, then the cat in the hat", async (p) => {
    await install(p);
    const r = await run(p, () => __rec.some((s) => s.list.some((a) => a.n === "cat" && a.f === 4)));
    const s = r.find((x) => x.list.some((a) => a.n === "cat" && a.f === 4));
    assert.deepEqual(s.list.map((a) => a.n).sort(), ["cat", "maskflat", "table", "tophat", "umbrella-furled", "window"]);
    const mask = r.flatMap((x) => x.list.filter((a) => a.n === "maskflat").map((a) => `${a.x},${a.y}`));
    assert.equal(new Set(mask).size, 1, "the mask does not move");
    await next(p);
  }, { ...view, cfg: cfg(2, { phase: "night", rising: true, condition: "clear-night" }) });
  h.test("12: rain: the same dance, drops off the umbrellas, watchers under the arcade", async (p) => {
    await install(p);
    const r = await run(p, saw('c.length === 8 && c.every((a) => a.pose === "bow")'));
    assert.ok(all(r, (c, l) => {
      const roof = l.find((a) => a.n === "porch"), k = l.filter((a) => a.n === "watcher");
      return c.length === 8 && c.every((a) => a.looks.includes("drops")) && roof && k.length === 4 && k.every((a) => Math.abs(a.x - roof.x) < roof.w / 2 - 8);
    }));
    await next(p);
  }, { ...view, cfg: cfg(0, { condition: "rainy" }) });
  h.test("13: storm: one line of pairs, umbrellas furled, bows and turns in place", async (p) => {
    await install(p);
    const r = await run(p, saw('c.some((a) => a.pose === "stormTurn")'));
    assert.ok(all(r, (c) => c.length === 8 && c.every((a) => a.pose === "caneBow") && new Set(c.map((a) => a.y)).size === 1));
    assert.ok(r.every((s) => s.list.every((a) => !["stand", "bob", "bow", "linkA"].includes(a.pose))));
    for (const s of r) { const k = s.list.filter((a) => a.pose === "caneBow").sort((a, b) => a.x - b.x); if (k.length === 8) for (let i = 1; i < 8; i += 2) assert.ok(k[i].x - k[i - 1].x >= 36, "the two heads of a pair keep a gap"); }
    await next(p);
  }, { ...view, cfg: cfg(0, { condition: "lightning-rainy" }) });
  h.test("wind: the head dancer nods, then the last of the right line has his umbrella turned inside out", async (p) => {
    await install(p);
    const r = await run(p, saw('c.some((a) => a.pose === "snap")'));
    const at = (pose) => r.findIndex((s) => s.list.some((a) => a.pose === pose));
    assert.ok(at("nod") >= 0 && at("nod") < at("inside") && at("inside") < at("snap"));
    assert.equal(Math.max(...r.map((s) => s.list.filter((a) => a.pose === "inside").length)), 1);
    await next(p);
  }, { ...view, cfg: cfg(0, { condition: "windy" }) });
  h.test("14: snow: scarves and white umbrellas, shaken off in the bow", async (p) => {
    await install(p);
    const r = await run(p, saw('c.length === 8 && c.every((a) => a.pose === "bow")'));
    assert.ok(all(r, (c) => c.length === 8 && c.every((a) => a.looks.includes("umsnow"))));
    assert.ok(all(r, (c) => c.length === 8 && c.every((a) => a.pose === "bow" && !a.looks.includes("umsnow"))));
    await next(p);
  }, { ...view, cfg: cfg(0, { condition: "snowy", temperature: -3 }) });
  h.test("15: no wide card: four along the bottom in two facing pairs, bowing", async (p) => {
    await install(p);
    const r = await run(p, saw('c.length === 4 && c.every((a) => a.pose === "bow")'));
    const c = r.find((s) => s.list.filter((a) => a.pose === "bow").length === 4).list.filter((a) => a.n === "catrin").sort((a, b) => a.x - b.x);
    assert.deepEqual(c.map((a) => a.d), [1, 1, -1, -1]);
    assert.ok(c.every((a) => a.y > PHONE.height - 20), `${c.map((a) => a.y)}`);
    await next(p);
  }, { ...view, cfg: cfg(0), query: { cols: "4", stack: "0" } });
});

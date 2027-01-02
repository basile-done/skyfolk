// Candelaria on the mock dashboard: the lines of the review links, as far as a
// program can see them. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "candelaria-mx";
const cfg = (wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:0`, preview: { date: "2027-02-02", temperature: 15, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 200000 };
// A recorder, every 60 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000; // one window for the whole test
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a.querySelector(".sq")).opacity > 0.5;
    const box = (e) => { const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.bottom, w: r.width, top: r.top }; };
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => ({ n: a.dataset.sfActor, p: a.dataset.pose, ...box(a) }));
    const sets = [...document.querySelectorAll('[data-sf-decor="candelaria"]')];
    const q = (s) => sets.flatMap((d) => [...d.querySelectorAll(`[data-cd="${s}"]`)]);
    const props = [...root.querySelectorAll('[data-cd="prop"]')].map((e) => ({ pm: e.dataset.pm, ...box(e) }));
    const stage = document.querySelector("[data-pm-scene]") || root;
    __rec.push({
      scene: stage.dataset.pmScene, walk: stage.dataset.cdWalk, turn: +(stage.dataset.cdTurn || 0), actors, props,
      still: q("still").map((e) => e.dataset.who), nino: q("shelfnino").map((e) => box(e).x), candles: q("candle").length, manger: q("manger").length,
      open: q("panel").some((e) => e.dataset.open === "1"), casement: q("casement").length, vh: innerHeight,
      steam: [...root.querySelectorAll('[data-pm="steam"]')].map((e) => e.offsetWidth), cloud: root.querySelectorAll('[data-pm="cloud"]').length,
      wisps: root.querySelectorAll('[data-pm="wisp"]').length, fog: root.querySelectorAll('[data-pm="fogbank"]').length, stream: root.querySelectorAll('[data-pm="stream"]').length,
      arms: [...root.querySelectorAll('[data-pm^="arm"]')].filter((e) => e.dataset.pm !== "armhand").map((e) => { const m = new DOMMatrixReadOnly(getComputedStyle(e).transform); return Math.hypot(m.a, m.b) * e.offsetWidth; }),
      dogZ: [...root.querySelectorAll('[data-pm="dog"]')].map((e) => +e.style.zIndex), tableZ: [...root.querySelectorAll('[data-cd="table"]')].map((e) => +e.style.zIndex),
      breath: root.querySelectorAll('[data-pm="breath"]').length, umbrella: actors.filter((a) => a.p && a.p.startsWith("brolly")).map((a) => a.n),
    });
  }, 60);
});
const until_ = async (p, fn, ms = 120000) => { await until(p, fn, null, ms); return p.evaluate(() => __rec); };
// the scene after this one starts, with something to see (every test ends so)
const goesOn = async (p, ms = 120000) => {
  const turn = await p.evaluate(() => __rec[__rec.length - 1].turn);
  await until(p, (t) => __rec.some((s) => s.turn > t && (s.actors.length || s.props.length || s.still.length || s.manger)), turn, ms);
  const r = await p.evaluate(() => __rec);
  // one of each, always, across the change of scenes too
  for (const s of r) { const n = s.actors.map((a) => a.n); assert.equal(new Set(n).size, n.length, `twice on stage: ${n}`); }
  // no arm longer than a grown-up's body without the head
  for (const s of r) for (const a of s.arms) assert.ok(a <= 31, `${s.scene}: an arm of ${a} px`);
  return r;
};
// the candles in their hands: two in all
const inHands = (s) => s.actors.reduce((n, a) => n + (a.p === "candles" || a.p === "watch" ? 2 : a.p === "candle" ? 1 : 0), 0);
// nobody walks inside another: the walkers keep their distances
const apart = (r, least) => {
  for (const s of r) for (const a of s.actors) for (const b of s.actors) if (a !== b) { const d = Math.abs(a.x - b.x), m = least([a.n, b.n].sort().join("-")); assert.ok(d >= m, `${a.n} and ${b.n}: ${Math.round(d)} px, not ${m}`); }
};
// the boy walks so close behind her that his hand lies on her skirt (the unit test has the pixels)
const near = (r) => { for (const s of r) { const [g, b] = ["grandma", "brother"].map((n) => s.actors.find((a) => a.n === n)); if (g && b) assert.ok(Math.abs(g.x - b.x) <= 24.5, `${Math.abs(g.x - b.x)} px behind her`); } };
const posed = (r, n, name) => r.some((s) => s.actors.some((a) => a.n === n && a.p && a.p.split(".")[0] === name));
const has = (s, pm) => s.props.some((x) => x.pm === pm);
const of = (r, scene) => r.filter((s) => s.scene === scene);
// the figure never moves: one place on the shelf, in every sample that shows it
const still = (r) => { const xs = [...new Set(r.flatMap((s) => s.nino).map(Math.round))]; assert.ok(xs.length <= 1, `the figure on its shelf moved: ${xs}`); };

describe("Candelaria", () => {
  h.test("afternoon: the walk home, then the uncle pays", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.some((s) => s.actors.some((a) => a.n === "uncle" && a.p === "sitSip")), 150000);
    // walk-back: one candle in the boy's fists and one in hers, the same three the other way
    const back = of(r, "walk-back");
    assert.ok(posed(back, "brother", "candle") && posed(back, "grandma", "carry") && posed(back, "girl", "candle"));
    assert.ok(back.every((s) => inHands(s) <= 2) && back.some((s) => inHands(s) === 2), "two candles in all");
    const g = back.flatMap((s) => s.actors.filter((a) => a.n === "grandma").map((a) => a.x));
    assert.ok(g[g.length - 1] > g[0], "to the right");
    const t = of(r, "tamales");
    // beat 1: in through the open door, leaning back
    assert.ok(t.some((s) => s.open && s.actors.some((a) => a.n === "uncle" && a.p.startsWith("steamer"))));
    // beat 2: the speck on the table, his hand at it
    assert.ok(t.some((s) => has(s, "speck") && has(s, "armhand") && s.props.some((x) => /^arm./.test(x.pm) && x.pm !== "armhand")));
    // beat 3: the lid, the cloud, the figure between two candles behind
    assert.ok(t.some((s) => has(s, "lid") && s.cloud && s.nino.length === 1 && s.candles === 2));
    // beats 4 and 5: tongs, plates, atole; the opened husk and the boy blowing
    assert.ok(t.some((s) => has(s, "tongs")) && t.some((s) => has(s, "jug")));
    assert.ok(t.some((s) => s.props.filter((x) => x.pm === "plate").length >= 5) && posed(t, "girl", "sitOpen") && posed(t, "brother", "sitBlow"));
    // (the small one's tamale is free of cups: his neighbour has taken hers up)
    assert.ok(t.some((s) => s.actors.some((a) => a.n === "brother" && a.p === "sitBlow") && s.actors.some((a) => a.n === "mother" && a.p === "sitSip")));
    // beat 6: he sits last and gets a cup
    assert.ok(posed(t, "uncle", "sitSmile") && posed(t, "uncle", "sitSip"));
    assert.ok(t.every((s) => !s.manger));
    assert.ok(t.some((s) => s.wisps) && t.some((s) => s.stream), "the cups steam, and the jug pours");
    still(r);
    await goesOn(p);
  }, { ...view, cfg: cfg(), timeout: 280000 });

  h.test("morning: the gown, then the walk", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.filter((s) => s.scene === "walk" && s.actors.some((a) => a.n === "grandma")).length > 40);
    const gown = of(r, "gown");
    for (const pose of ["lap0", "lap1", "lap2", "lapCap", "lap3"]) assert.ok(posed(gown, "grandma", pose), pose);
    assert.ok(posed(gown, "brother", "hem") && posed(gown, "girl", "watch"));
    assert.ok(gown.some((s) => has(s, "speck")) && gown.every((s) => inHands(s) <= 2));
    assert.ok(gown.every((s) => !s.nino.length), "not on the shelf while she dresses it");
    const walk = of(r, "walk");
    assert.ok(posed(walk, "grandma", "carry") && posed(walk, "girl", "candles") && posed(walk, "brother", "skirt"));
    near(walk);
    const xs = walk.flatMap((s) => s.actors.filter((a) => a.n === "grandma").map((a) => a.x));
    assert.ok(xs[xs.length - 1] < xs[0], "to the left");
    assert.ok(walk.every((s) => !s.nino.length && !s.manger && !s.umbrella.length), "not in the room");
    assert.ok(walk.every((s) => inHands(s) <= 2), "two candles in all");
    await goesOn(p);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }) });

  h.test("dawn: a husk folded, the stack beside him", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.some((s) => s.actors.some((a) => a.p === "sigh")));
    for (const pose of ["spread", "fold", "count3", "look", "sigh"]) assert.ok(posed(r, "uncle", pose), pose);
    assert.ok(r.some((s) => has(s, "stack") && has(s, "potGround")));
    await goesOn(p);
  }, { ...view, cfg: cfg({ phase: "dawn", rising: true }) });

  h.test("dusk: tamales, then two fingers over the pot", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.some((s) => s.scene === "table" && s.actors.some((a) => a.p === "two") && s.props.filter((x) => x.pm === "heap").length === 5), 180000);
    const t = of(r, "table");
    assert.ok(t.some((s) => s.actors.some((a) => a.p === "two") && s.props.filter((x) => x.pm === "heap").length === 5 && has(s, "steamerOpen")));
    still(r);
    await goesOn(p);
  }, { ...view, cfg: cfg({ phase: "dusk", condition: "partlycloudy" }), timeout: 300000 });

  h.test("night: the shelf, the candles, the dog under the table", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.filter((s) => s.nino.length && s.props.some((x) => x.pm === "dog")).length > 60);
    assert.ok(r.some((s) => s.candles === 2 && has(s, "heapBig")));
    assert.ok(r.filter((s) => s.dogZ.length && s.tableZ.length).every((s) => s.dogZ[0] < s.tableZ[0]), "under the table, behind its legs");
    assert.ok(r.every((s) => !s.manger && !s.actors.length));
    still(r);
    await goesOn(p);
  }, { ...view, cfg: cfg({ phase: "night", condition: "clear-night" }) });

  h.test("small hours: the figure in the manger in its cloth, no candles", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.filter((s) => s.manger).length > 20);
    assert.ok(r.every((s) => !s.nino.length && !s.candles && !s.actors.length));
    await goesOn(p);
  }, { ...view, cfg: cfg({ phase: "night", condition: "clear-night", rising: true }) });

  h.test("rain in the morning walk: covered, no umbrella for grandmother", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.filter((s) => s.scene === "walk" && s.actors.some((a) => a.n === "grandma")).length > 20);
    const walk = of(r, "walk");
    assert.ok(posed(walk, "girl", "tucked") && posed(walk, "woman", "brolly") && posed(walk, "brother", "skirt"));
    near(walk);
    assert.ok(walk.every((s) => !s.umbrella.includes("grandma")));
    await goesOn(p);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true, condition: "rainy" }) });

  h.test("fog: out of it and into it again; the basket stays in his hands", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.filter((s) => s.scene === "walk" && s.actors.some((a) => a.n === "man")).length > 20);
    const walk = of(r, "walk").filter((s) => s.actors.length);
    assert.ok(walk.every((s) => s.fog === 2), "a bank at each end");
    assert.ok(walk.every((s) => s.actors.every((a) => a.n !== "man" || a.p.startsWith("basket"))));
    apart(walk, (k) => (k === "brother-grandma" ? 20 : 38));
    await goesOn(p);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true, condition: "fog" }) });

  h.test("a 320 px card: a second figure ahead, a seed basket behind", async (p) => {
    await p.setViewportSize({ width: 344, height: 800 });
    await install(p);
    const r = await until_(p, () => __rec.some((s) => s.scene === "walk" && s.actors.length === 5));
    const s = r.find((x) => x.scene === "walk" && x.actors.length === 5), at = (n) => s.actors.find((a) => a.n === n).x;
    assert.ok(at("woman") < at("grandma") && at("man") > at("brother"), "she ahead, he behind (walking left)");
    assert.ok(posed(r, "man", "basket") && posed(r, "woman", "carry"));
    await goesOn(p);
  }, { ...view, viewport: { width: 344, height: 800 }, cfg: cfg({ phase: "morning", rising: true }) });

  h.test("cold, -2: cups in both hands, larger steam, breath", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.some((s) => s.actors.some((a) => a.p === "sitSip2")), 160000);
    assert.ok(r.some((s) => s.breath > 0), "breath in the street");
    assert.ok(of(r, "tamales").some((s) => s.steam.some((w) => w === 20)));
    await until_(p, () => __rec.some((s) => s.scene === "tamales" && ["grandma", "girl", "brother", "mother", "uncle"].every((n) => s.actors.some((a) => a.n === n && a.p === "sitSip2"))), 60000);
    await goesOn(p);
  }, { ...view, cfg: cfg({ temperature: -2 }), timeout: 300000 });

  h.test("a 200 px card: the pot, the uncle, two reaching hands", async (p) => {
    await p.setViewportSize({ width: 430, height: 800 });
    await install(p);
    const r = await until_(p, () => __rec.some((s) => s.scene === "tamales" && s.actors.some((a) => a.p === "sitBlow")), 160000);
    const people = [...new Set(of(r, "tamales").flatMap((s) => [...s.actors.map((a) => a.n), ...s.still]))].sort();
    assert.deepEqual(people, ["brother", "girl", "uncle"]);
    assert.deepEqual([...new Set(of(r, "walk-back").flatMap((s) => s.actors.map((a) => a.n)))].sort(), ["girl", "grandma"]);
    assert.ok(posed(of(r, "walk-back"), "girl", "candles"), "both candles hers, without the small one");
    await goesOn(p);
  }, { ...view, viewport: { width: 430, height: 800 }, query: { cols: 2, stack: "0" }, cfg: cfg() });

  h.test("390 px with no wide card: along the bottom edge", async (p) => {
    await install(p);
    const r = await until_(p, () => __rec.filter((s) => s.scene === "walk" && s.actors.length === 3).length > 20);
    const s = r.find((x) => x.scene === "walk" && x.actors.length === 3);
    assert.deepEqual(s.actors.map((a) => a.n).sort(), ["brother", "girl", "grandma"]);
    assert.ok(s.actors.every((a) => Math.abs(a.y - s.vh) < 12), "on the bottom edge");
    await goesOn(p);
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg({ phase: "morning", rising: true }) });

  h.test("stopped halfway (the tab hidden): no error, nothing left", async (p) => {
    const warned = [];
    p.on("console", (m) => { if (/stopped with an error/.test(m.text())) warned.push(m.text()); });
    await install(p);
    await until_(p, () => __rec.some((s) => s.actors.some((a) => a.n === "uncle" && a.p.startsWith("steamer"))));
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor], #skyfolk-show [data-cd="prop"], #skyfolk-show [data-cd="table"], [data-sf-decor="candelaria"]'), null, 20000);
    await p.waitForTimeout(3000);
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg() });
});

// Navidad on the mock dashboard: one test for each line of the review links.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "navidad-mx";
const cfg = (wx = {}, day = 0) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: `2027-12-${24 + day}`, temperature: 12, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
// A recorder, every 60 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  window.__starts = 0;
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000; // one window for the whole test: a third sequence comes too
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a.querySelector(".sq")).opacity > 0.5;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, p: a.dataset.pose, x: r.left + r.width / 2, y: r.bottom }; });
    const sets = [...document.querySelectorAll('[data-sf-decor="navidad"]')], q = (s) => sets.map((d) => d.querySelector(`[data-nv="${s}"]`)).find(Boolean);
    const all = (s) => sets.reduce((n, d) => n + d.querySelectorAll(`[data-nv="${s}"]`).length, 0);
    const props = [...root.querySelectorAll('[data-nv="prop"]')].map((e) => e.dataset.pm);
    const fig = q("figure"), nat = q("nativity");
    const turn = +((document.querySelector("[data-nv-turn]") || { dataset: {} }).dataset.nvTurn || 0);
    __starts = Math.max(__starts, turn);
    const arms = [...root.querySelectorAll('[data-nv="prop"]')].filter((e) => /^arm/.test(e.dataset.pm)).length, back = (document.querySelector("[data-nv-back]") || {}).dataset;
    __rec.push({
      turn, people: actors.length + sets.reduce((n, d) => n + d.querySelectorAll('[data-nv="still"]').length, 0), chairs: all("seat"), floor: !!q("floor"), open: (q("panel") || { dataset: {} }).dataset.open === "1", anyTable: !!root.querySelector('[data-nv="table"]') || !!q("walltable"),
      arms, table: !!root.querySelector('[data-nv="table"]'), back: !!back, shaken: +((document.querySelector("[data-nv-shaken]") || { dataset: {} }).dataset.nvShaken || 0),
      scene: (document.querySelector("[data-pm-scene]") || root).dataset.pmScene, actors, props, steam: root.querySelectorAll('[data-pm="steam"]').length,
      figure: fig ? fig.getBoundingClientRect().left : null, nat: !!nat, pots: all("pot"), parcels: all("parcel"), tree: !!q("tree"),
      snow: !!q("sillsnow"), shutter: !!q("shutter"), casement: !!q("casement"), lamps: all("lamp"), chair: !!q("nativity"),
      notes: root.querySelectorAll("img[src]").length, umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 60);
});
const seenAll = async (p, fn, ms = 60000) => { await until(p, fn, null, ms); return p.evaluate(() => __rec); };
// every scene is played to its end: the next one starts
const nextStarts = (p, n = 2, ms = 90000) => until(p, (k) => __starts >= k, n, ms);
const pose = (r, n, name) => r.some((s) => s.actors.some((a) => a.n === n && a.p === name));
const names = (s) => s.actors.map((a) => a.n);

describe("Navidad", () => {
  h.test("24 December at night: rocked, touched, laid; then the dinner", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "mother" && a.p === "sitDipOut")) && __rec.some((s) => s.scene === "dinner" && s.actors.some((a) => a.p === "sitDoze")) && __rec.filter((s) => s.scene === "dinner" && s.props.includes("cup")).length > 5, 120000);
    // (the first telling: up to the dinner)
    const a = r.slice(0, r.findIndex((s) => s.scene === "dinner")).filter((s) => s.scene === "arrullo");
    // 1: the half ring, the rocking, the notes, the nativity with its empty manger
    assert.ok(pose(a, "grandma", "rockA") && pose(a, "grandma", "rockB"));
    const rock = a.find((s) => s.actors.some((x) => x.p === "rockA"));
    assert.ok(a.filter((s) => names(s).includes("grandma")).every((s) => s.back), "the table is back before she comes");
    assert.ok(a.some((s) => s.open && names(s).includes("uncle")) && !rock.open, "the guests through the open door, then it is shut");
    // from the first picture to the dinner nothing of the room is ever gone
    const room = r.slice(r.findIndex((s) => s.nat));
    assert.ok(room.every((s) => s.nat && s.tree && s.chairs === 7 && s.floor && s.anyTable), "nativity, tree, table and chairs stay");
    assert.ok(room.slice(room.findIndex((s) => s.people === 8)).every((s) => s.people >= 8), "and so does everybody in it");
    assert.equal(names(rock).length, 8);
    assert.ok(rock.nat && rock.tree && rock.pots >= 2 && rock.figure == null);
    assert.ok(a.some((s) => s.notes > 0 && s.actors.some((x) => x.p === "sing")));
    // 2: the girl, then her small brother, and nobody else
    assert.ok(pose(a, "girl", "girlTouch") && pose(a, "brother", "boyTouch"));
    assert.ok(a.findIndex((s) => s.actors.some((x) => x.p === "girlTouch")) < a.findIndex((s) => s.actors.some((x) => x.p === "boyTouch")));
    // 3: never in the manger before she bends to it; there afterwards, all still
    const bend = a.findIndex((s) => s.actors.some((x) => x.p === "lay")), there = a.findIndex((s) => s.figure != null);
    assert.ok(a.slice(bend, there).every((s) => s.actors.some((x) => x.p === "lay") || s.props.includes("baby")), "in her hands, then before her, never behind her");
    assert.ok(bend >= 0 && there > bend, "laid from her hands");
    const seen = [...new Set(a.slice(there).filter((s) => s.nat).map((s) => s.figure))];
    assert.ok(seen.length === 1, `it never moves by itself: ${seen}`);
    assert.ok(a.slice(there).some((s) => !s.actors.some((x) => /rock|sing/.test(x.p))));
    // 4: the dinner
    const d = r.filter((s) => s.scene === "dinner");
    assert.ok(d.every((s) => s.figure != null), "once laid, the figure stays");
    assert.ok(d.some((s) => s.props.includes("served")) && d.some((s) => s.arms >= 2) && d.some((s) => s.props.includes("discs")) && d.some((s) => s.steam > 0));
    assert.ok(d.some((s) => s.props.includes("knife") && s.arms) && d.some((s) => s.props.includes("cushion")) && pose(d, "uncle", "sitTalk") && pose(d, "brother", "sitDoze"));
    assert.ok(r.every((s) => !s.props.some((x) => /bottle/.test(x)) && !s.umbrella));
    await nextStarts(p, 3);
  }, { ...view, cfg: cfg(), timeout: 240000 });

  h.test("dawn: only straw in the manger, the dog, the tree", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.filter((s) => s.scene === "empty-manger" && s.nat).length > 40);
    assert.ok(r.every((s) => s.figure == null && s.parcels === 0 && !s.actors.length));
    assert.ok(r.some((s) => s.tree && s.props.includes("dog")));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "dawn", condition: "sunny", rising: true }) });

  h.test("morning: a dish stirred, the cod shredded, the turkey carried, a spoon to lick", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.p === "lick")) && __rec.some((s) => s.actors.some((a) => a.p === "turkeyDown")));
    assert.ok(pose(r, "mother", "stir") && pose(r, "grandma", "shred") && pose(r, "brother", "lick"));
    assert.ok(r.some((s) => s.props.includes("shred") && s.props.includes("bowl")) && r.every((s) => !s.props.includes("string")), "shreds over the bowl, no loose string");
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "father" && a.p === "turkey")));
    assert.ok(r.every((s) => s.figure == null));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "morning", condition: "sunny", rising: true }) });

  h.test("dusk: the cloth spread, a poinsettia in each arm, parcels by the tree", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.filter((s) => s.actors.some((a) => a.n === "uncle" && a.p === "stand")).length > 10);
    assert.ok(pose(r, "girl", "cloth") && pose(r, "cousin", "cloth") && r.some((s) => s.props.includes("sheet")));
    assert.ok(pose(r, "uncle", "pots") && pose(r, "uncle", "potsDown") && pose(r, "uncle", "crouchFree"));
    const two = r.findIndex((s) => s.actors.some((a) => a.n === "uncle" && a.p === "crouchFree"));
    assert.ok(r.slice(two).filter((s) => s.turn === 1 && s.props.includes("pot")).every((s) => s.props.filter((x) => x === "pot").length === 2), "the second pot is never gone between arm and floor");
    assert.ok(r.filter((s) => s.nat).every((s) => s.parcels === 6 && s.figure == null));
    assert.ok(r.some((s) => s.props.filter((x) => x === "pot").length === 2));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "dusk", condition: "partlycloudy" }) });

  h.test("25 December, small hours: parcels handed round, the top, the scarf, the finger", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.p === "giggle")));
    assert.ok(r.some((s) => s.props.filter((x) => /^parcel/.test(x)).length >= 3), "in their hands");
    assert.ok(r.some((s) => s.props.includes("top")) && pose(r, "girl", "whistle") && pose(r, "uncle", "point"));
    assert.ok(pose(r, "grandma", "tryOn"));
    assert.ok(r.filter((s) => s.nat).every((s) => s.figure != null));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ rising: true }, 1) });

  h.test("25 December, dawn: nobody, a string on the floor, the figure", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.filter((s) => s.scene === "room-night" && s.nat).length > 40);
    assert.ok(r.every((s) => !s.actors.length));
    assert.ok(r.some((s) => s.props.includes("string") && s.figure != null && s.props.includes("dog")));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "dawn", condition: "sunny", rising: true }, 1) });

  h.test("morning: asleep in the chair with the gloves, the top on the floor", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.filter((s) => s.actors.some((a) => a.p === "sleep")).length > 30);
    assert.ok(pose(r, "father", "sleep") && pose(r, "mother", "feet") && r.some((s) => s.props.includes("top")));
    assert.ok(pose(r, "girl", "restOut") || pose(r, "brother", "restOut"));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "morning", condition: "sunny", rising: true }, 1) });

  h.test("afternoon: the pot back on the table, the man in his coat pulled in", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.filter((s) => s.actors.some((a) => a.n === "uncle" && a.p === "freeSmile")).length > 10);
    assert.ok(pose(r, "mother", "pot") && pose(r, "girl", "pull") && pose(r, "uncle", "laugh"));
    assert.ok(r.some((s) => s.props.filter((x) => x === "pot").length === 2), "both pots");
    assert.ok(r.some((s) => s.open) && !r[r.length - 1].open, "the door opens and shuts");
    assert.ok(r.some((s) => s.props.includes("punch")) && r.some((s) => ["small", "greenSmall", "tortillasSmall"].every((x) => s.props.includes(x))));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "afternoon", condition: "sunny" }, 1) });

  h.test("snow: white on the outer sill, none on the tree", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.filter((s) => s.snow && s.tree).length > 5);
    assert.ok(r.some((s) => s.snow) && r.filter((s) => s.nat).every((s) => s.floor), "the floor lies over the card's snow");
    await nextStarts(p);
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -3 }) });

  h.test("storm: shutters, a second lamp, and an umbrella shaken out at the open door", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.filter((s) => s.shutter).length > 5 && __rec.some((s) => s.props.includes("brolly")));
    const wet = r.find((s) => s.props.includes("drop"));
    assert.ok(wet && wet.open, "the drops fall on the threshold");
    assert.ok(r.some((s) => s.shutter && s.lamps === 2));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });

  h.test("wind: the poinsettia by the open door shakes", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.shaken > 0));
    assert.ok(r.some((s) => s.shaken && s.props.filter((x) => x === "pot").length === 2));
    await nextStarts(p);
  }, { ...view, cfg: cfg({ phase: "dusk", condition: "windy" }) });

  h.test("a 240 px card: the nativity, the grandmother, the mother and two children", async (p) => {
    await p.setViewportSize({ width: 520, height: 800 });
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.p === "girlTouch")));
    assert.deepEqual([...new Set(r.flatMap(names))].sort(), ["brother", "girl", "grandma", "mother"]);
    assert.ok(r.some((s) => s.nat));
    await nextStarts(p);
  }, { ...view, viewport: { width: 520, height: 800 }, query: { cols: 2, stack: "0" }, cfg: cfg() });

  h.test("cards of 146 px: the grandmother and the dog at night", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.figure != null));
    assert.ok(r.filter((s) => s.actors.length).every((s) => s.props.includes("curl")));
    await nextStarts(p);
  }, { ...view, viewport: { width: 640, height: 800 }, query: { cols: 4, stack: "0" }, cfg: cfg() });

  h.test("no wide card: the nativity on the bottom edge, the family in a line", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.figure != null), 70000);
    const rock = r.find((s) => s.actors.some((a) => a.p === "rockA"));
    assert.ok(rock && rock.pots === 2 && rock.actors.length >= 5 && rock.figure == null);
    const g = rock.actors.find((a) => a.n === "grandma");
    assert.ok(rock.actors.every((a) => a === g || a.x > g.x + 16), "the family behind her");
    const vh = await p.evaluate(() => innerHeight);
    assert.ok(Math.abs(g.y - vh) < 12, `on the bottom edge: ${g.y} ${vh}`);
    await nextStarts(p);
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg() });

  h.test("stopped halfway (the tab hidden): no error, nothing left on the screen", async (p) => {
    const warned = [];
    p.on("console", (m) => { if (/stopped with an error/.test(m.text())) warned.push(m.text()); });
    await install(p);
    await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.p === "rockA")));
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor], #skyfolk-show [data-nv="prop"], #skyfolk-show [data-nv="table"], [data-sf-decor="navidad"]'), null, 20000);
    await p.waitForTimeout(3000);
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg() });
});

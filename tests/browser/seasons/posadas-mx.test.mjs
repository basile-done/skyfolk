// Las Posadas on the mock dashboard: one test for each line of the review
// links. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "posadas-mx";
const cfg = (wx = {}, date = "2027-12-16") => ({ ...only(ID), seasonal_preview: `${ID}:day:${+date.slice(-2) - 16}`, preview: { date, temperature: 12, condition: "partlycloudy", phase: "dusk", rising: false, ...wx } });
// Whoever is not swinging stays out of the stick's reach, the aunt too.
const clear = (r) => { for (const s of r) { const k = s.actors.find((a) => a.p === "swing" || a.p === "hit"); if (k) for (const a of s.actors) if (a !== k) assert.ok(Math.abs(a.x - k.x) > 50, `${a.n} too near the stick: ${Math.round(a.x - k.x)}`); } };
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
const night = { phase: "night", condition: "clear-night" };
// A recorder, every 60 ms: what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a.querySelector(".sq")).opacity > 0.5 && a.getBoundingClientRect().right > 0 && a.getBoundingClientRect().left < innerWidth;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => ({ n: a.dataset.sfActor, p: a.dataset.pose, x: a.getBoundingClientRect().left + a.offsetWidth / 2, y: a.getBoundingClientRect().bottom }));
    const sets = [...document.querySelectorAll('[data-sf-decor="posadas"]')], q = (s) => sets.map((d) => d.querySelector(s)).find(Boolean);
    const pin = q('[data-pm="pin"]'), panel = q('[data-pm="panel"]');
    const stage = document.querySelector("[data-pm-scene]") || root;
    __rec.push({
      t: performance.now(), scene: stage.dataset.pmScene, actors, props: root.querySelectorAll('[data-pm="prop"]').length, star: !!pin,
      notes: [...root.querySelectorAll('img[src]')].length, frame: pin ? +pin.dataset.frame : null,
      open: panel ? +panel.dataset.open : null, inside: !!q('[data-pm="inside"]'), sheet: !!q('[data-pm="sheet"]'), cones: sets.reduce((n, d) => n + d.querySelectorAll('[data-pm="cone"]').length, 0),
      cord: !!q('[data-pm="cord"]'), piles: root.querySelectorAll('img[src]').length, steam: root.querySelectorAll('[data-pm="steam"]').length, cupSteam: root.querySelectorAll('[data-pm="cupSteam"]').length, stoolBoard: !!q('[data-pm="stoolBoard"]'),
      umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 60);
});
const rec = (p) => p.evaluate(() => __rec);
const seenAll = async (p, fn, ms = 60000, arg) => { await until(p, fn, arg, ms); return rec(p); };
const pose = (r, n, name) => r.some((s) => s.actors.some((a) => a.n === n && a.p === name));
const start = async (p) => { await install(p); };
const names = (s) => s.actors.map((a) => a.n);

describe("Las Posadas", () => {
  h.test("night, first: the piñata, from the whole star to the fruit, the cones and the orange", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "brother" && a.p === "sitOffer")) && __rec.some((s) => s.actors.some((a) => a.p === "upOrange")), 90000);
    assert.equal(r[r.length - 1].scene, "pinata");
    assert.ok(pose(r, "father", "pull"), "the rope in the father's hands");
    assert.ok(r.some((s) => names(s).includes("father") && s.cord));
    assert.ok(pose(r, "brother", "blindStick") && pose(r, "brother", "swing"), "the small one swings");
    const wrong = r.find((s) => s.actors.some((a) => a.n === "brother" && a.p === "swing"));
    assert.ok(wrong);
    assert.ok(pose(r, "neighbour", "swing") && pose(r, "girl", "listen") && pose(r, "girl", "hit"));
    assert.ok(pose(r, "aunt", "onShoulder"), "her hand on the shoulder before anybody goes in");
    const frames = [...new Set(r.map((s) => s.frame).filter((f) => f != null))];
    assert.deepEqual(frames, [0, 1, 2], "whole, two cones off, open");
    assert.ok(r.some((s) => s.cones === 2), "two cones on the ground");
    assert.ok(pose(r, "girl", "upReach"), "the blindfold pushed up");
    clear(r);
    assert.ok(pose(r, "cousin", "cheer") && r.some((s) => s.actors.some((a) => a.n === "aunt" && a.p === "withStick") && s.actors.every((a) => a.p !== "cheer" && a.p !== "point")), "arms up with a shout, down between");
    assert.ok(r.every((s) => !s.umbrella));
    // nobody passes the aunt but the child she turns: the waiting stay left of her, the others right
    for (const s of r) { const at = (n) => s.actors.find((a) => a.n === n), aunt = at("aunt"), dad = at("father"); if (aunt && dad && aunt.p === "withStick") for (const n of ["cousin", "father"]) if (at(n)) assert.ok(at(n).x > aunt.x, n); }
  }, { ...view, cfg: cfg(night) });

  h.test("dusk: the flame passed on, the board lifted; then the door sung at, opened, the board in first", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "door" && s.inside), 100000);
    const walk = r.filter((s) => s.scene === "walk");
    assert.ok(pose(walk, "grandma", "give") && pose(walk, "neighbour2", "take") && pose(walk, "mother", "linkTake"), "from candle to candle");
    assert.ok(walk.some((s) => names(s).includes("pair")));
    const lift = walk.findIndex((s) => names(s).includes("pair"));
    assert.ok(walk.slice(walk.findIndex((s) => s.stoolBoard), lift + 5).every((s) => s.stoolBoard || names(s).includes("pair")), "the board is never out of sight");
    const door = r.filter((s) => s.scene === "door");
    const shut = door.findIndex((s) => s.open === 0 && s.actors.length >= 6);
    assert.ok(shut >= 0, "the whole file at the shut door");
    assert.ok(door.some((s) => s.actors.some((a) => a.p === "littleSing")), "the brother sings");
    assert.ok(door.some((s) => s.actors.some((a) => a.p === "shake")), "the old neighbour shakes his head");
    const open = door.findIndex((s) => s.open === 1);
    assert.ok(open > shut);
    assert.ok(door.slice(open).some((s) => s.actors.some((a) => a.n === "uncle" && a.p === "welcome")));
    const boardIn = door.findIndex((s) => s.inside);
    assert.ok(door[boardIn - 2].actors.filter((a) => ["grandma", "old", "mother", "neighbour2", "brother"].includes(a.n)).length === 5, "the board goes in first");
    // in the file everyone stands on one line, a body apart
    const file = [...door[shut].actors].sort((a, b) => a.x - b.x);
    for (let i = 1; i < file.length; i++) assert.ok(file[i].x - file[i - 1].x >= 14 && Math.abs(file[i].y - file[i - 1].y) <= 2, `${file[i - 1].n} and ${file[i].n}`);
    // the board is level: both its bearers are one picture, and it never tilts
    for (const s of door) assert.ok(s.actors.filter((a) => a.n === "pair").length <= 1);
  }, { ...view, cfg: cfg() });

  h.test("morning: the cones fixed one by one, three to seven", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.frame === 8), 40000);
    assert.deepEqual([...new Set(r.map((s) => s.frame).filter((f) => f != null))], [0, 1, 2, 3, 4, 5, 6, 7, 8]);
    assert.ok(pose(r, "aunt", "fixTop") && pose(r, "girl", "steady") && pose(r, "cousin", "paste2"));
    assert.ok(r.some((s) => s.props === 1), "a cone on its way from hand to hand");
  }, { ...view, cfg: cfg({ phase: "morning", condition: "sunny", rising: true, date: "2027-12-17" }, "2027-12-17") });

  h.test("afternoon: filled, and hauled up over the branch", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "father" && a.p === "pull2")), 40000);
    assert.ok(pose(r, "uncle", "pour") && pose(r, "father", "throwR") && pose(r, "father", "tieR"));
    assert.ok(r.some((s) => s.cord && s.frame === 0));
  }, { ...view, cfg: cfg({ phase: "afternoon", condition: "sunny" }, "2027-12-17") });

  h.test("night, second and third: the punch and the buñuelos, then the bags and the board carried out", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "aguinaldos" && !s.inside && s.actors.some((a) => a.n === "pair")), 140000);
    const po = r.filter((s) => s.scene === "ponche");
    assert.ok(pose(po, "uncle", "ladle") && pose(po, "grandma", "cupBlow") && pose(po, "brother", "two"));
    assert.ok(pose(po, "old", "cup"), "a second cup handed on");
    assert.ok(pose(po, "neighbour", "sitPass") && pose(po, "cousin", "sitOne"), "the discs go round");
    assert.ok(pose(po, "mother", "offer1") && pose(po, "mother", "plate0"), "she keeps the plate");
    assert.ok(r.filter((s) => s.scene !== "pinata").slice(20).every((s) => !s.star), "no star is left");
    assert.ok(po.some((s) => s.steam > 0) && po.some((s) => s.cupSteam > 1), "steam over the pot and over the cups");
    assert.ok(pose(po, "old", "sip") && pose(po, "grandma", "sip"), "both drink");
    const ag = r.filter((s) => s.scene === "aguinaldos");
    assert.ok(pose(ag, "aunt", "basketGive") && pose(ag, "old", "thanks") && pose(ag, "girl", "pocket") && pose(ag, "neighbour", "pocket"));
    assert.ok(ag.some((s) => s.inside), "the board stood on its table");
  }, { ...view, cfg: cfg(night), timeout: 200000 });

  h.test("small hours on the 18th: the rope with its scrap, two cones, the dog", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "dog" && a.p === "sniff")), 30000);
    assert.ok(r.some((s) => s.cones === 2));
  }, { ...view, cfg: cfg({ ...night, rising: true }, "2027-12-18") });

  h.test("small hours on the 16th: the bare rope and the dog looking up", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "dog" && a.p === "lookUp")), 30000);
    assert.ok(r.every((s) => s.cones === 0));
  }, { ...view, cfg: cfg({ ...night, rising: true }) });

  h.test("rain at the door: hooded, a hand before each flame, no umbrella", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "door" && s.open === 1), 100000);
    assert.ok(pose(r, "grandma", "cupped") && pose(r, "old", "singCupped"));
    assert.ok(r.every((s) => !s.umbrella));
  }, { ...view, cfg: cfg({ condition: "rainy" }, "2027-12-20") });

  h.test("storm at night: the star under a sheet, a child swinging", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.p === "swing")), 60000);
    clear(r);
    assert.ok(r.some((s) => s.sheet && s.frame != null));
  }, { ...view, cfg: cfg({ ...night, condition: "lightning-rainy" }) });

  h.test("a narrow card: four people at the door, the board level", async (p) => {
    await p.setViewportSize({ width: 500, height: 800 });
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.scene === "door" && s.open === 1 && s.actors.some((a) => a.n === "uncle")), 100000);
    const door = r.filter((s) => s.scene === "door");
    assert.equal(Math.max(...door.map((s) => s.actors.length)), 3, "the pair, the mother and the uncle: four people");
  }, { ...view, viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" }, cfg: cfg() });

  h.test("no wide card: a small star at the bottom and a blindfolded child", async (p) => {
    await start(p);
    const r = await seenAll(p, () => __rec.some((s) => s.frame === 2), 60000);
    clear(r);
    assert.ok(r.some((s) => s.frame === 1 && s.cones === 2), "two cones off the star and on the ground");
    assert.ok(r.every((s) => !s.actors.some((a) => a.n === "father")));
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg(night) });

  h.test("stopped halfway (the tab hidden): no error, nobody left on the screen", async (p) => {
    const warned = [];
    p.on("console", (m) => { if (/stopped with an error/.test(m.text())) warned.push(m.text()); });
    await start(p);
    await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.p === "blindStick")), 60000);
    await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor], [data-sf-decor="posadas"]'), null, 20000);
    await p.waitForTimeout(3000);
    assert.deepEqual(warned, []);
  }, { ...view, cfg: cfg(night) });
});

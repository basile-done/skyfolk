// Easter (United Kingdom) on the mock dashboard: one test per review link.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "easter-gb";
const at = (part, date, wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 10, condition: "sunny", phase: "morning", ...wx } });
const FRI = "2027-03-26", SAT = "2027-03-27", SUN = "2027-03-28", MON = "2027-03-29";
const run = (name, cfg, body) => h.test(name, body, { cfg, mode: "window", viewport: PHONE, timeout: 150000 });
// what is shown now: actors and what they hold, by name
const read = () => {
  const root = document.querySelector("#skyfolk-show");
  if (!root) return { n: {}, held: {}, a: [], shells: 0 };
  const seen = (e) => +getComputedStyle(e).opacity > 0.5 && getComputedStyle(e).visibility !== "hidden";
  const a = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((e) => {
    const r = e.getBoundingClientRect();
    return { name: e.dataset.sfActor, x: r.left + r.width / 2, y: r.bottom, wear: e.dataset.wear, side: e.dataset.side, held: [...e.querySelectorAll("[data-look]:not([data-sf-leaving])")].map((k) => k.dataset.look) };
  });
  const n = {}, held = {};
  for (const x of a) { n[x.name] = (n[x.name] || 0) + 1; for (const k of x.held) held[`${x.name}:${k}`] = true; }
  return { n, held, a, bank: !!document.querySelector('[data-sf-decor="bank"] svg'), track: !!document.querySelector('[data-sf-decor="bank"] [data-track]'), umbrella: !!root.querySelector('[data-look="umbrella"]'), capHeld: !!root.querySelector("[data-cap-held]"), still: !!root.querySelector("[data-still]"), shells: +(root.querySelector("[data-shells]")?.dataset.shells || 0) };
};
// waits until a sample satisfies ok
const see = (p, ok, ms = 40000) => until(p, ([src, r]) => new Function(`return (${src})`)()(new Function(`return (${r})`)()()), [ok.toString(), read.toString()], ms);

describe("Easter (United Kingdom)", () => {
  run("Monday morning: eggs roll, two children run after them, watchers on both sides", at("day:1", MON), async (p) => {
    await see(p, (s) => s.bank && s.n.egg >= 3 && s.n.girl && s.n.boy && s.n.watcher === 6);
    const s = await p.evaluate(read);
    assert.deepEqual([...new Set(s.a.filter((x) => x.name === "watcher").map((x) => x.side))].sort(), ["far", "near"]);
    await see(p, (s) => s.still && s.n.egg === 4);
    await see(p, (s) => s.held["boy:egg"]);
  });
  run("Good Friday morning: a bun split, the toaster, the half with the cross", at("lead", FRI), async (p) => {
    await see(p, (s) => s.n.toaster && s.held["grandfather:top"] && s.held["grandfather:low"]);
    await see(p, (s) => s.n.half === 2);
    await see(p, (s) => s.held["girl:half"]);
  });
  run("Good Friday afternoon: two at the table, two buns, no toaster", at("lead", FRI, { phase: "afternoon" }), async (p) => {
    await see(p, (s) => s.n.grandfather && s.n.girl && s.n.bun === 2);
    const s = await p.evaluate(read);
    assert.ok(!s.n.toaster && !s.n.boy);
    await see(p, (s) => s.held["girl:bun"] && s.held["grandfather:bun"]);
  });
  run("Saturday morning: onion skins round the egg, a knot on a finger", at("lead:1", SAT), async (p) => {
    await see(p, (s) => s.n.egg && s.held["girl:leaf"]);
    await see(p, (s) => s.n.knot);
  });
  run("Saturday afternoon: the veined egg, cheek to cheek", at("lead:1", SAT, { phase: "afternoon" }), async (p) => {
    await see(p, (s) => s.n.egg && s.held["grandfather:reflect"]);
  });
  run("Sunday dawn: the boy takes the foil egg from behind the back", at("day", SUN, { phase: "dawn" }), async (p) => {
    await see(p, (s) => s.held["grandfather:gift"]);
    await see(p, (s) => s.held["boy:gift"]);
  });
  run("Sunday morning, second sequence: the garden, the cap in the grass", at("day", SUN), async (p) => {
    await see(p, (s) => s.n.daffodils >= 3 && s.n.cap, 80000);
  });
  run("Sunday dusk: brown pieces sorted", at("day", SUN, { phase: "dusk" }), async (p) => {
    await see(p, (s) => s.n.piece === 3);
  });
  run("Monday dawn: three walk up the empty slope", at("day:1", MON, { phase: "dawn" }), async (p) => {
    await see(p, (s) => s.bank && s.n.grandfather && s.n.girl && s.n.boy && !s.n.watcher && !s.n.egg);
  });
  run("Monday night: three at the foot, shells in the cap", at("day:1", MON, { phase: "night" }), async (p) => {
    await see(p, (s) => s.bank && s.n.cap && s.shells === 4 && s.n.grandfather && s.n.girl && s.n.boy);
  });
  run("Monday in rain: two watchers, hoods, a line in the grass, no umbrella", at("day:1", MON, { condition: "rainy", phase: "afternoon" }), async (p) => {
    await see(p, (s) => s.n.watcher === 2);
    await see(p, (s) => s.track);
    const s = await p.evaluate(read);
    assert.ok(!s.umbrella && s.a.filter((x) => x.name === "girl" || x.name === "boy").every((x) => x.wear === "hood"));
  });
  run("Monday in a storm: the cap held on", at("day:1", MON, { condition: "lightning-rainy", phase: "afternoon" }), async (p) => {
    await see(p, (s) => s.capHeld && s.n.egg >= 2);
  });
  run("Monday in sun: the largest crowd", at("day:1", MON, { phase: "afternoon" }), async (p) => {
    await see(p, (s) => s.n.watcher === 6);
  });
  h.test("390 px with no wide card: two eggs and two children along the bottom", async (p) => {
    await see(p, (s) => s.n.egg === 2 && s.n.girl && s.n.boy && !s.bank);
  }, { cfg: at("day:1", MON, { phase: "afternoon" }), mode: "window", viewport: PHONE, timeout: 150000, query: { cols: 4, stack: "0" } });
});

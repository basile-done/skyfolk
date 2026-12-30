// Saint-Nicolas on the mock dashboard: one test for each review link. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-nicolas-fr";
const view = (part, date, wx, more = {}) => ({ mode: "window", viewport: PHONE, timeout: 170000, cfg: { ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 5, condition: "partlycloudy", ...wx } }, ...more });

// A sample every 100 ms of everything the show has on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.6).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, sheet: a.dataset.sheet || "", f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : 0, x: r.left + r.width / 2, y: r.bottom, stache: a.dataset.stache || "", pocket: a.dataset.pocket || "" };
    });
    const q = (s) => [...document.querySelectorAll(s)];
    const on = {};
    for (const e of q("[data-on]")) on[e.dataset.on] = (on[e.dataset.on] || 0) + 1;
    const house = q('[data-front="house"]')[0];
    __rec.push({
      actors, scene: root.dataset.snScene, on,
      open: house ? +house.dataset.open : null, colour: house ? house.dataset.colour : null,
      faces: q("[data-face]").map((e) => ({ k: e.dataset.face, yawn: +e.dataset.yawn, sink: +e.dataset.sink })),
      level: Object.fromEntries(q("[data-level]").map((e) => [e.dataset.on, +e.dataset.level])),
      carrot: (q("[data-carrot]")[0] || { dataset: {} }).dataset.carrot || "",
      prints: q("[data-print]").length, crookmarks: q("[data-crookmark]").length,
      lamp: q("[data-lamp]").length, glow: q("[data-lampglow]").length, leaning: q("[data-leaning]").length,
      tiny: q("[data-tiny]").length, hill: q("[data-hill]").length,
      puffs: q("[data-sf-breath]").length, umbrella: q('[data-look="umbrella"]').length,
    });
  }, 100);
});
// Wait for a sample that holds `ok` (the source of a function of the sample) → that sample.
const seen = async (p, ok, ms = 90000) => {
  const src = ok.toString();
  const find = `(s) => { const all = (n) => s.actors.filter((a) => a.n === n); return (${src})(s, all); }`;
  await until(p, (f) => window.__rec.some(new Function(`return ${f}`)()), find, ms);
  const s = await p.evaluate((f) => window.__rec.find(new Function(`return ${f}`)()), find);
  assert.equal(s.umbrella, 0);
  return s;
};
// No two children or grown-ups stand inside each other for more than a passing moment.
const PEOPLE = ["girl", "boy", "mother", "baker"];
const apart = async (p) => {
  const worst = await p.evaluate((names) => {
    let run = 0, max = 0;
    for (const s of window.__rec) {
      const k = s.actors.filter((a) => names.includes(a.n));
      const close = k.some((a, i) => k.slice(i + 1).some((b) => Math.abs(a.x - b.x) < 10));
      run = close ? run + 1 : 0; max = Math.max(max, run);
    }
    return max;
  }, PEOPLE);
  assert.ok(worst < 15, `figures inside each other for ${worst / 10} s`);
};
const show = (name, opts, fn) => h.test(name, async (p) => { const errors = []; p.on("pageerror", (e) => errors.push(e.message)); await install(p); await fn(p); assert.deepEqual(errors, []); }, opts);
const D5 = "2027-12-05", D6 = "2027-12-06";

describe(ID, () => {
  show("5 December, night: after the visit and the usual rest a second visit comes, at a door of another colour", { ...view("lead", D5, { phase: "night", rising: false, condition: "clear-night" }, { timeout: 260000 }), cfg: { ...view("lead", D5, { phase: "night", rising: false, condition: "clear-night" }).cfg, breaks: false } }, async (p) => {
    const first = await seen(p, (s, all) => all("saint").length === 1 && all("donkey").length === 1);
    await until(p, (c) => window.__rec.some((s) => s.colour !== null && s.colour !== c && s.actors.some((a) => a.n === "saint") && s.actors.some((a) => a.n === "donkey")), first.colour, 200000);
  });
  // The storm cloak with the bag and the wind cloak with a scarf have their own sheets.
  show("storm, night: the bag stays in his hand, and no second crook", view("lead", D5, { phase: "night", rising: false, condition: "lightning-rainy" }), async (p) => {
    await seen(p, (s, all) => all("saint").some((a) => a.sheet.endsWith("B")));
    await seen(p, (s) => s.level.glass === 3, 90000);
    const odd = await p.evaluate(() => window.__rec.filter((s) => s.leaning && s.actors.some((a) => a.n === "saint" && !/[BE]$/.test(a.sheet) && a.x > 0)).length);
    assert.ok(odd < 5, `a crook in his hand while his own leans, ${odd} samples`);
  });
  show("11 1 2 5 December, night: two faces yawn in the window, then the donkey eats the carrot and gingerbread goes into a shoe", view("lead", D5, { phase: "night", rising: false, condition: "clear-night" }), async (p) => {
    await seen(p, (s) => s.faces.length === 2 && s.faces.some((f) => f.yawn > 0));
    await seen(p, (s) => s.faces.some((f) => f.sink > 0));
    await seen(p, (s, all) => all("donkey").length === 1 && all("saint").length === 1 && s.carrot === "whole");
    await seen(p, (s, all) => !s.carrot && all("donkey").length === 1 && all("saint").length === 1, 40000);
    await seen(p, (s, all) => all("saint").length === 1 && s.on.ginger > 0, 40000);
    await seen(p, (s) => s.on.ginger === 2 && s.on.orange === 2 && s.level.glass === 3, 60000);
    // they leave together, side by side and whole, until both are out of the picture
    await seen(p, (s, all) => s.level.glass === 3 && s.actors.length === 2 && all("saint")[0].x < 40 && Math.abs(all("saint")[0].x - all("donkey")[0].x) < 60, 60000);
  });
  show("3 4 5 December, dusk: two pairs of shoes, a carrot, a bowl; a milk moustache", view("lead", D5, { phase: "dusk", rising: false }), async (p) => {
    await seen(p, (s) => s.on.bigShoes && s.on.smallShoes && s.carrot === "whole" && s.level.oats === 1);
    await seen(p, (s, all) => all("boy").some((a) => a.stache === "1"), 60000);
    await seen(p, (s) => s.open === 0 && s.on.bigShoes && s.actors.length === 0, 40000);
    await apart(p);
  });
  show("5 6 6 December, morning: gingerbread and an orange, then brioche men on a tray", view("day", D6, { phase: "morning", rising: true, condition: "sunny" }), async (p) => {
    await seen(p, (s, all) => s.scene === "find" && all("girl").length === 1 && all("boy").length === 1 && all("bishop").concat(all("bishop-smile")).length + (s.on.ginger || 0) > 0);
    await seen(p, (s, all) => s.scene === "find" && all("boy").some((a) => a.pocket), 60000);
    await apart(p);
    await seen(p, (s, all) => s.scene === "little" && all("baker").length === 1, 90000);
  });
  show("7 8 6 December, afternoon: the saint bows to the verse; a stump on a flat palm, taken by the donkey", view("day", D6, { phase: "afternoon", rising: false, condition: "sunny" }), async (p) => {
    await seen(p, (s, all) => s.scene === "round" && s.open > 0 && all("saint").length === 1 && all("mother").length === 1 && all("girl").length === 1 && all("boy").length === 1 && all("donkey").length === 1);
    await seen(p, (s, all) => all("donkey").some((a) => a.f >= 7), 60000);
    await apart(p);
  });
  show("9 5 December, small hours: a tiny light on a dark hill", view("lead", D5, { phase: "night", rising: true, condition: "clear-night" }), async (p) => {
    const s = await seen(p, (s) => s.hill > 0 && s.tiny > 0);
    assert.equal(s.actors.filter((a) => a.n === "saint").length, 0);
  });
  show("10 5 December, morning: noses at the pane while the baker ices", view("lead", D5, { phase: "morning", rising: true, condition: "sunny" }), async (p) => {
    await seen(p, (s, all) => s.scene === "bakery" && all("girl").length === 1 && all("boy").length === 1);
    await apart(p);
  });
  show("12 6 December, night: peel, hoof prints, a mouse", view("day", D6, { phase: "night", rising: false, condition: "clear-night" }), async (p) => {
    await seen(p, (s, all) => s.on.peel && s.prints > 3 && all("mouse").length === 1);
  });
  show("13 6 December, small hours, rain: shoes in the porch, no umbrella", view("day", D6, { phase: "night", rising: true, condition: "rainy" }), async (p) => {
    const s = await seen(p, (s, all) => s.on.bigShoes && all("saint").length === 1 && all("donkey").length === 1);
    assert.match(s.actors.find((a) => a.n === "saint").sheet, /wet/);
  });
  show("14 6 December, small hours, strong wind: the cape to one side", view("day", D6, { phase: "night", rising: true, condition: "windy" }), async (p) => {
    const s = await seen(p, (s, all) => all("saint").length === 1 && all("donkey").length === 1);
    assert.match(s.actors.find((a) => a.n === "saint").sheet, /wind/);
  });
  show("15 6 December, small hours, snow at -4: prints, a capped carrot, breath", view("day", D6, { phase: "night", rising: true, condition: "snowy", temperature: -4 }), async (p) => {
    await seen(p, (s) => s.on.cappedCarrot);
    await seen(p, (s) => s.puffs > 0);
    await seen(p, (s) => s.prints > 0 && s.crookmarks > 0, 60000);
  });
  show("16 6 December, small hours, fog: the donkey's ears before the saint", view("day", D6, { phase: "night", rising: true, condition: "fog" }), async (p) => {
    await seen(p, (s, all) => all("saint").length === 1 && all("donkey").length === 1);
    const before = await p.evaluate(() => window.__rec.findIndex((s) => s.actors.some((a) => a.n === "saint")));
    const ears = await p.evaluate(() => window.__rec.findIndex((s) => s.actors.some((a) => a.n === "donkey")));
    assert.ok(ears <= before);
  });
  show("17 5 December, night, no wide card: donkey and saint along the bottom", view("lead", D5, { phase: "night", rising: false, condition: "clear-night" }, { query: { cols: "4", stack: "0" } }), async (p) => {
    const s = await seen(p, (s, all) => s.scene === "stroll" && all("saint").length === 1 && all("donkey").length === 1);
    for (const a of s.actors) assert.ok(a.y > PHONE.height - 12, `${a.n} on the bottom`);
  });
  show("18 6 December, storm: the saint with his donkey, nothing else with them", view("day", D6, { phase: "night", rising: true, condition: "lightning-rainy" }), async (p) => {
    const s = await seen(p, (s, all) => all("saint").length === 1 && all("donkey").length === 1);
    for (const a of s.actors) assert.ok(["saint", "donkey", "mouse"].includes(a.n), a.n);
  });
  show("reduced motion halfway through the visit leaves no error", view("day", D6, { phase: "night", rising: true }), async (p) => {
    await seen(p, (s, all) => all("saint").length === 1);
    await p.emulateMedia({ reducedMotion: "reduce" });
    await p.waitForTimeout(3000);
  });
});

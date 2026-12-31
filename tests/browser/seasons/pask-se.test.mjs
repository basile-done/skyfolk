// pask-se on the mock dashboard, one test or more per review link: the round
// at a door (the three witches with their spots and the pot, the alarmed
// host, the drawing turned upside down, the sweets into the pot), the blue
// nose, the sweets in three rows by a sleeping man, Good Friday's one man,
// the feathers, the egg, the hunt, the hen, each weather's change, the walk
// along the bottom without a wide card, and a scene stopped halfway.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "pask-se";
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const DATES = { "lead:0": "2027-03-25", "lead:1": "2027-03-26", "day:0": "2027-03-27", "day:1": "2027-03-28", "day:2": "2027-03-29" };
const cfg = (part, phase, o = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, breaks: true, play_minutes: 3, preview: { date: DATES[part], condition: "sunny", temperature: 9, phase, ...o } });
const view = (more = {}) => ({ mode: "window", viewport: PHONE, timeout: 150000, ...more });
const seen = (p, sel, timeout = 40000) => until(p, (s) => document.querySelector(s), sel, timeout);
// Every 50 ms: what is on the stage.
const record = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const q = (s) => [...root.querySelectorAll(s)];
    const house = document.querySelector('[data-pk="house"]');
    __rec.push({
      actors: q("[data-sf-actor]").filter((a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().right > 0).map((a) => {
        const r = a.getBoundingClientRect();
        return { n: a.dataset.sfActor, x: r.left + r.width / 2, b: r.bottom, v: a.dataset.pkV || "", looks: [...a.querySelectorAll("img[data-look]")].map((i) => i.dataset.look), alarm: !!a.dataset.pkAlarm };
      }),
      turned: !!root.querySelector("[data-pk-turned]"), sweets: q('[data-pk="sweet"]').map((e) => { const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top)]; }),
      left: q('[data-pk="left"]').length, umbrella: !!root.querySelector('[data-look="umbrella"]'), notes: q('[class*="note"]').length,
      door: house ? house.dataset.open : null, feathers: document.querySelectorAll('[data-pk="feather"]').length,
    });
  }, 50);
});
const rec = (p) => p.evaluate(() => __rec);
const names = (s) => s.actors.map((a) => a.n);
const who = (s, n) => s.actors.find((a) => a.n === n);
const any = (r, ok, what) => assert.ok(r.some(ok), what);

describe("pask-se: the round", () => {
  h.test("three witches in file with a copper pot and drawings, a host alarmed, the drawing turned, sweets into the pot", async (p) => {
    await record(p);
    await until(p, () => __rec.some((s) => s.turned) && __rec.some((s) => s.sweets.length > 0), null, 90000);
    await until(p, () => __rec.length > 40 && __rec.at(-1).actors.length === 0, null, 60000);
    const r = await rec(p);
    any(r, (s) => ["tall", "boy", "small"].every((n) => names(s).includes(n)) && who(s, "tall").looks.includes("pot") && who(s, "boy").looks.includes("drawing") && who(s, "small").looks.includes("drawing") && s.door === "0", "three at the shut door");
    any(r, (s) => who(s, "host") && who(s, "host").alarm && s.door === "2", "the host's hands at the face");
    any(r, (s) => s.turned && who(s, "host").looks.includes("drawing"), "the drawing upside down in the host's hand");
    any(r, (s) => s.sweets.length && who(s, "tall").looks.includes("pot"), "sweets into the pot");
    await seen(p, `${actor("tall")} [data-pk-fill="3"]`, 60000);
    assert.ok(r.every((s) => !s.umbrella), "no umbrella");
    // nobody stands inside anybody: one may walk past another on the way to the door, never stay there
    let close = 0;
    for (const s of r) {
      const x = s.actors.filter((a) => ["tall", "boy", "small"].includes(a.n)).map((a) => a.x).sort((a, b) => a - b);
      close = x.some((v, i) => i && v - x[i - 1] <= 14) ? close + 1 : 0;
      assert.ok(close < 16, `standing too close: ${x}`);
    }
  }, view({ cfg: cfg("lead:0", "afternoon") }));
});

describe("pask-se: indoors", () => {
  h.test("Thursday morning: the children draw, and the small one ends with a blue nose and a big blue shape", async (p) => {
    await seen(p, `${actor("small")}[data-pk-nose="blue"] [data-look="bigblue"]`, 60000);
  }, view({ cfg: cfg("lead:0", "morning", { rising: true }) }));

  h.test("Thursday night: nine sweets in three rows, one more before the sleeping man", async (p) => {
    await record(p);
    await seen(p, `${actor("grandfather")}[data-pk-asleep]`);
    await until(p, () => __rec.some((s) => s.left === 1 && s.sweets.length === 9), null, 60000);
    const s = (await rec(p)).find((k) => k.left === 1 && k.sweets.length === 9);
    const rows = new Set(s.sweets.map(([, y]) => y));
    assert.equal(rows.size, 3, `three rows: ${[...rows]}`);
  }, view({ cfg: cfg("lead:0", "night", { condition: "clear-night", rising: false }) }));

  h.test("Saturday morning: a child and her grandfather tie feathers on, one more on the twigs, one in her hair", async (p) => {
    await seen(p, `${actor("small")} [data-look="hair"]`);
    await until(p, () => document.querySelectorAll('[data-pk="feather"]').length === 2, null, 15000);
    await until(p, () => document.querySelectorAll('[data-pk="feather"]').length === 3, null, 40000);
  }, view({ cfg: cfg("day:0", "morning", { rising: true }) }));

  h.test("Saturday afternoon: the egg is given, opened and shut; then the three go to a door", async (p) => {
    await seen(p, `${actor("mother")} [data-look="big"]`);
    await seen(p, `${actor("small")} [data-look="big"]`);
    const src = () => p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="small"] [data-look="big"]:not([data-sf-leaving])').src);
    const shut = await src();
    await until(p, (s) => { const i = document.querySelector('#skyfolk-show [data-sf-actor="small"] [data-look="big"]:not([data-sf-leaving])'); return i && i.src !== s; }, shut, 20000);
    await seen(p, actor("host"), 90000);
  }, view({ cfg: cfg("day:0", "afternoon"), timeout: 180000 }));
});

describe("pask-se: outdoors", () => {
  h.test("Good Friday: one man walks past the quiet house; no child, no notes", async (p) => {
    await record(p);
    await seen(p, actor("grandfather"));
    await until(p, () => __rec.length > 40 && __rec.at(-1).actors.length === 0, null, 60000);
    const r = await rec(p);
    assert.ok(r.every((s) => names(s).every((n) => n === "grandfather")), "nobody but him");
    assert.ok(r.every((s) => !s.notes), "no notes");
    any(r, (s) => s.door === "0", "the house, its door shut");
  }, view({ cfg: cfg("lead:1", "afternoon") }));

  h.test("Sunday morning: the boy walks past the egg with his hand over his eyes, then finds it and lifts it", async (p) => {
    await seen(p, actor("egg"));
    await seen(p, actor("boy"));
    await seen(p, `${actor("boy")} [data-look="egg"]`, 60000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="egg"]').length), 0, "the hidden egg is in his hand");
  }, view({ cfg: cfg("day:1", "morning", { rising: true }) }));

  h.test("Monday afternoon: a hen, three chicks and a child at the end of the file", async (p) => {
    await record(p);
    await until(p, () => __rec.some((s) => s.actors.length >= 5), null, 40000);
    const s = (await rec(p)).filter((k) => k.actors.length >= 5).at(-1);
    assert.equal(names(s).filter((n) => n === "chick").length, 3);
    const x = (n) => s.actors.filter((a) => a.n === n).map((a) => a.x);
    assert.ok(x("hen")[0] < Math.min(...x("chick")) && Math.max(...x("chick")) < x("small")[0], "the hen first, the child last");
  }, view({ cfg: cfg("day:2", "afternoon") }));
});

describe("pask-se: the weather", () => {
  const walk = async (p) => { await record(p); await seen(p, actor("tall")); await p.waitForTimeout(4000); return rec(p); };
  h.test("rain: oilcloth capes, the drawings under them until the door opens, no umbrella", async (p) => {
    const r = await walk(p);
    any(r, (s) => who(s, "tall") && who(s, "tall").v === "cape" && who(s, "boy") && !who(s, "boy").looks.includes("drawing"), "capes, drawings hidden");
    await seen(p, `${actor("boy")} [data-look="drawing"]`, 60000);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
  }, view({ cfg: cfg("lead:0", "afternoon", { condition: "rainy" }) }));

  h.test("storm: the three stand close to the wall of the house", async (p) => {
    await seen(p, actor("boy"));
    await p.waitForTimeout(7500);
    const d = await p.evaluate(() => {
      const house = document.querySelector('[data-pk="house"]').getBoundingClientRect();
      return ["tall", "small", "boy"].map((n) => { const r = document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`).getBoundingClientRect(), x = r.left + r.width / 2; return Math.max(house.left - x, x - house.right, 0); });
    });
    assert.ok(d.every((k) => k < 45), `from the house: ${d}`);
  }, view({ cfg: cfg("lead:0", "afternoon", { condition: "lightning-rainy" }) }));

  h.test("snow at -4: snow on the headscarves and mittens", async (p) => {
    const r = await walk(p);
    any(r, (s) => who(s, "tall") && who(s, "tall").v === "cold" && who(s, "tall").looks.includes("snow"));
  }, view({ cfg: cfg("lead:0", "afternoon", { condition: "snowy", temperature: -4 }) }));

  h.test("27 degrees: the shawls round the waists", async (p) => {
    const r = await walk(p);
    any(r, (s) => ["tall", "small", "boy"].every((n) => who(s, n) && who(s, n).v === "hot"));
  }, view({ cfg: cfg("lead:0", "afternoon", { temperature: 27 }) }));

  h.test("no card wide enough: three in file along the bottom with pot and drawings", async (p) => {
    await record(p);
    await until(p, () => __rec.some((s) => s.actors.length === 3 && s.actors.every((a) => a.x > 20 && a.x < innerWidth - 20)), null, 40000);
    const s = (await rec(p)).filter((k) => k.actors.length === 3).at(-1);
    assert.ok(s.actors.every((a) => a.b > 700), "along the bottom");
    assert.ok(who(s, "tall").looks.includes("pot") && who(s, "boy").looks.includes("drawing"));
  }, view({ cfg: cfg("lead:0", "afternoon"), query: { cols: "4", stack: "0" } }));
});

describe("pask-se: stopped halfway", () => {
  for (const [name, part, phase, wait] of [["the round", "lead:0", "afternoon", 14000], ["the sweets", "lead:0", "night", 9000], ["the egg", "day:0", "afternoon", 8000], ["the hunt", "day:1", "morning", 7000]]) {
    h.test(`${name}: the tab hidden, no error`, async (p) => {
      await seen(p, "#skyfolk-show [data-sf-actor]");
      await p.waitForTimeout(wait);
      await p.evaluate(() => { Object.defineProperty(document, "hidden", { configurable: true, get: () => true }); document.dispatchEvent(new Event("visibilitychange")); });
      await p.waitForTimeout(2500);
    }, view({ cfg: cfg(part, phase) }));
  }
});

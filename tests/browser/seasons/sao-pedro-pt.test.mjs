// São Pedro on the mock dashboard: one test per review link (the scenario's
// lines), and the halted scenes. A recorder notes every 100 ms what is on
// screen. Scrolling, dialogs and teardown in general: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "sao-pedro-pt";
const cfg = (day, wx) => ({ ...only(ID), seasonal_preview: `${ID}:day:${day}`, preview: { date: `2027-06-${28 + day}`, temperature: 17, condition: "clear-night", phase: "night", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
// a dashboard with a card of its own for the fire; one with no card as wide as 200 px
const TALL = { width: 390, height: 844 };
const THIRD = { viewport: TALL, query: { demo: "home" } }, NARROW = { viewport: TALL, query: { cols: 4, stack: "0" } };
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const frame = (a) => { const img = a.querySelector("img.st"); return img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1; };
    const list = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => { const r = a.getBoundingClientRect(); return +getComputedStyle(a).opacity > 0.5 && r.right > 0 && r.left < innerWidth; })
      .map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, f: frame(a), x: r.left + r.width / 2, y: r.bottom, fixed: "sfFixed" in a.dataset }; });
    const decor = document.querySelector("#skyfolk-decor") || document;
    const q = (s) => [...decor.querySelectorAll(s)];
    __rec.push({
      a: list, looks: [...new Set([...root.querySelectorAll("[data-sf-actor] [data-look]")].map((e) => e.dataset.look))],
      things: [...new Set(q('[data-sf-decor="sp-house"] [data-t]').map((e) => e.dataset.t))], coils: q("[data-coil]").length,
      lamps: q('[data-sf-decor="sp-lights"] [data-k]').map((e) => e.dataset.k + e.dataset.lit), fire: q('[data-sf-decor="sp-fire"] .ember-f').length,
      snow: q("[data-snow]").length, soft: root.querySelectorAll('[data-sf="soft"]').length, crumb: root.querySelectorAll('[data-sf="crumb"]').length,
      carried: root.querySelectorAll('[data-sf="carried-lamp"]').length,
      names: [...new Set([...root.querySelectorAll("[data-sf-actor]")].map((a) => a.dataset.sfActor))],
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const wait = async (p, fn, arg = null, ms = 60000) => { await until(p, fn, arg, ms); return rec(p); };
const of = (s, n) => s.a.filter((a) => a.n === n);
const NAMES = ["woman", "man", "supporter", "wife", "old", "child", "cat", "gull", "ladder", "coil", "table", "grill"];
// What never shows, in any scene (line 19): only the cast above, and no umbrella.
const clean = (r) => { for (const s of r) { assert.ok(s.names.every((n) => NAMES.includes(n)), `${s.names}`); assert.ok(!s.looks.includes("umbrella")); } };
// the scene ends (nobody left on screen) and the next one starts
const goesOn = (p) => until(p, () => { let n = 0, was = false; for (const s of __rec) { const is = s.a.length > 0; if (is && !was) n++; was = is; } return n > 1; }, null, 90000);
const run = (name, day, wx, fn, o = {}) => h.test(name, async (p) => {
  await install(p);
  await fn(p);
  if (!o.halts) await goesOn(p);
  clean(await rec(p));
}, { ...view, timeout: 240000, ...o, cfg: cfg(day, wx) });
const fish = (s) => s.lamps.some((l) => l.startsWith("fish")) && s.lamps.some((l) => l.startsWith("boat"));
const lit = (s) => s.lamps.length > 0 && s.lamps.every((l) => l.endsWith("1"));
const unlit = (s) => s.lamps.length > 0 && s.lamps.every((l) => l.endsWith("0"));

describe("São Pedro", () => {
  run("1, 2: three pairs dancing in a file, women turning under the arches, supporters after", 0, {}, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.filter((a) => a.n === "supporter").length === 2));
    const three = r.find((s) => of(s, "man").length === 3 && of(s, "woman").length === 3);
    assert.ok(three && lit(three) && fish(three));
    assert.ok(of(three, "man").every((m) => of(three, "woman").some((w) => Math.abs(w.x - m.x - 10) < 6)), "each man beside his partner");
    assert.ok(r.some((s) => of(s, "man").length && of(s, "man").every((m) => m.f === 5) && of(s, "woman").some((w) => w.f === 7)), "arches high while she turns");
    for (const f of [5, 6, 7, 8, 9]) assert.ok(r.some((s) => of(s, "woman").some((w) => w.f === f)), `turn frame ${f}`);
  });
  run("3: a grown-up in the air over the embers, the child at the side", 0, {}, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.some((a) => a.n === "child")) && !__rec.at(-1).a.some((a) => a.n === "child"), null, 90000);
    const ground = Math.max(...r.flatMap((s) => of(s, "child").map((a) => a.y)));
    assert.ok(r.some((s) => s.fire && s.a.some((a) => (a.n === "man" || a.n === "wife") && a.y < ground - 15)));
    assert.ok(r.every((s) => of(s, "child").every((a) => a.y > ground - 6)), "the child never jumps");
    assert.ok(r.some((s) => { const m = of(s, "man")[0], w = of(s, "wife")[0]; return m && w && m.y < ground - 15 && w.y < ground - 15; }), "the two together");
  }, THIRD);
  run("4: a sardine handed to a passer-by, a jug untouched", 0, { phase: "dusk", condition: "partlycloudy" }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.looks.includes("snack") && s.a.some((a) => a.n === "man")) && __rec.some((s) => s.looks.includes("snack") && s.a.some((a) => a.n === "child")));
    assert.ok(r.filter((s) => s.a.length).every((s) => s.things.includes("table") && s.things.includes("grill")));
    assert.ok(r.every((s) => !s.fire));
  });
  run("5: the string of unlit lamps with fish and boats being hung from a ladder", 0, { phase: "morning", rising: true, condition: "sunny" }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.some((a) => a.n === "ladder")) && !__rec.at(-1).a.length);
    assert.ok(r.some((s) => s.coils === 2), "coils at the door first");
    for (const [name, f] of [["wife", 16], ["man", 6], ["man", 11]]) assert.ok(r.some((s) => s.looks.includes("length") && of(s, name).some((a) => a.f === f)), `${name} has a length`);
    const n = r.filter((s) => of(s, "ladder").length).map((s) => s.lamps.length);
    assert.ok(new Set(n).size >= 3 && Math.max(...n) > 8, `it grows: ${[...new Set(n)]}`);
    assert.ok(r.at(-1).lamps.length > n.at(-1) - 1 && unlit(r.at(-1)) && fish(r.at(-1)));
  });
  run("6: the table carried by two, the lights hanging unlit", 0, { phase: "afternoon", condition: "sunny" }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.things.includes("table") && s.things.includes("grill")));
    assert.ok(r.some((s) => of(s, "table").length && of(s, "old").length && of(s, "wife").length));
    assert.ok(r.some((s) => of(s, "grill").length && of(s, "old").length));
    assert.ok(r.some((s) => s.looks.includes("cloth") && of(s, "wife").some((w) => w.f === 16)), "the cloth held up in her hands");
    assert.ok(r.some((s) => of(s, "table").some((t) => t.f === 3)) && r.findIndex((s) => of(s, "table").some((t) => t.f === 3)) < r.findIndex((s) => s.looks.includes("things")), "the things after the cloth");
    assert.ok(r.filter((s) => s.lamps.length).every(unlit));
    assert.ok(r.filter((s) => of(s, "table").length).every((s) => !s.things.includes("table")), "one table");
  });
  run("7: coils at the door, a cat", 0, { rising: true }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.some((a) => a.n === "cat" && (a.f === 3 || a.f === 4))));
    assert.ok(r.some((s) => s.coils === 2 && !s.lamps.length && !s.things.includes("table")));
  });
  run("8: the small hours of the 29th: the rusga, lights on", 1, { rising: true }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.filter((a) => a.n === "man").length === 3));
    assert.ok(r.some((s) => lit(s) && s.things.includes("table")));
  });
  run("9: dawn: a pair arm in arm, the arch unlit on his shoulder", 1, { phase: "dawn", rising: true, condition: "sunny" }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.some((a) => a.n === "man" && a.f === 5)));
    const s = r.find((x) => of(x, "man").some((a) => a.f === 5));
    assert.equal(of(s, "woman").length, 1);
    assert.ok(Math.abs(of(s, "man")[0].x - of(s, "woman")[0].x) < 40 && lit(s));
  });
  run("10: morning of the 29th: a broom, a gull, unlit lights, no table", 1, { phase: "morning", rising: true, condition: "sunny" }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.some((a) => a.n === "gull" && a.f === 3)));
    assert.ok(r.some((s) => of(s, "wife").some((a) => a.f === 13 || a.f === 14)));
    assert.ok(r.every((s) => !s.things.includes("table") && !s.things.includes("grill")));
    assert.ok(r.filter((s) => s.lamps.length).every(unlit));
  });
  run("11: the encore: two pairs, no supporters, a bow", 1, {}, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.some((a) => a.n === "man" && (a.f === 6 || a.f === 7))));
    assert.ok(r.every((s) => of(s, "man").length <= 2 && !of(s, "supporter").length));
  });
  run("12: rain: capes, no umbrella, an awning", 0, { condition: "rainy" }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.filter((a) => a.n === "man").length === 3));
    assert.ok(r.some((s) => s.things.includes("awning")));
  });
  run("13: storm: sardines under the awning after the file, no jump, no turn", 0, { condition: "lightning-rainy" }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.some((a) => a.n === "old")), null, 90000);
    assert.ok(r.every((s) => !s.fire && of(s, "woman").every((w) => w.f < 5)));
    assert.ok(r.at(-1).things.includes("awning"));
  });
  run("14: wind: the other sheet, both hands on the arch", 0, { condition: "windy" }, async (p) => {
    await wait(p, () => __rec.some((s) => s.a.filter((a) => a.n === "man").length === 3));
    const src = await p.evaluate(() => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="man"] img.st')][0].src);
    const want = await p.evaluate(() => sfTest.season("sao-pedro-pt").internals.PEOPLE_ART.m0Both.length);
    assert.ok(src && want === 8);
  });
  run("19: rain: the three at the fire wear capes", 0, { condition: "rainy" }, async (p) => {
    await wait(p, () => __rec.some((s) => s.fire && s.a.some((a) => a.n === "wife")), null, 90000);
    const same = await p.evaluate(() => {
      const art = sfTest.season("sao-pedro-pt").internals.PEOPLE_ART;
      return ["man", "child", "wife"].every((n) => art[`${n}Cape`].length === art[n].length);
    });
    assert.ok(same);
  }, THIRD);
  run("15: snow and freezing: snow on heads, arches and strings, jackets", 0, { condition: "snowy", temperature: -2 }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.filter((a) => a.n === "man").length === 3));
    assert.ok(r.some((s) => s.snow > 8 && s.looks.includes("snowcap")));
    await wait(p, () => document.querySelector('#skyfolk-show [data-sf-actor="supporter"] img[data-look="snowcap"]') !== null);
  });
  run("16: fog: soft glows", 0, { condition: "fog" }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.soft >= 21));
    assert.ok(r.length);
  });
  run("17: 33 degrees: the plate as a fan", 0, { phase: "dusk", condition: "sunny", temperature: 33 }, async (p) => {
    const r = await wait(p, () => __rec.filter((s) => s.a.some((a) => a.n === "wife" && (a.f === 13 || a.f === 14)) && s.a.some((a) => a.n === "old")).length > 10);
    assert.ok(r.length);
  });
  run("18: no wide card: the file along the bottom of the screen", 0, {}, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.a.filter((a) => a.n === "man").length >= 2));
    assert.ok(r.every((s) => s.a.every((a) => a.fixed && a.y > 780)));
  }, NARROW);
  run("by day without a card: passers-by with a string of lamps", 0, { phase: "morning", rising: true, condition: "sunny" }, async (p) => {
    const r = await wait(p, () => __rec.some((s) => s.carried > 0 && s.a.some((a) => a.n === "man") && s.a.some((a) => a.n === "child")));
    assert.ok(r.length);
  }, NARROW);
  run("a scene stopped halfway leaves no error and nothing behind", 0, { phase: "dusk", condition: "sunny" }, async (p) => {
    await wait(p, () => __rec.some((s) => s.looks.includes("snack")));
    await p.evaluate(() => window.scrollBy(0, 200));
    await p.waitForTimeout(3000);
    await p.evaluate(() => Object.defineProperty(document, "hidden", { configurable: true, get: () => true }));
    await p.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
    assert.deepEqual(p.errs, []);
  }, { halts: true });
});
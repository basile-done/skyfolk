// Año Nuevo Seri on the mock dashboard: one test for each line of the review
// links. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "ano-nuevo-seri-mx";
const cfg = (wx = {}, date = "2027-06-30") => ({ ...only(ID), seasonal_preview: `${ID}:day:${date.endsWith("06-30") ? 0 : 1}`, preview: { date, temperature: 25, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 200000 };
const WOMEN = ["grandma", "mother", "mother2", "young"], GIRLS = ["girl12", "girl9", "girl7"], KIDS = [...GIRLS, "boy1", "boy2"];
// A recorder, every 100 ms: who is seen, in which pose and where, and what the shore shows.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  if (window.sfTest && window.sfTest.SHOW) window.sfTest.SHOW.MINUTE = 900000; // one window for all four scenes of an afternoon
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show"), decor = document.querySelector('[data-sf-decor="se-shore"]');
    if (!root) return;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.6).map((a) => {
      const r = a.getBoundingClientRect();
      return { n: a.dataset.who || a.dataset.sfActor, p: a.dataset.pose, x: r.left + r.width / 2, y: r.bottom, h: r.height, lifted: !!a.dataset.lifted, given: a.dataset.given || "", held: [...a.querySelectorAll("[data-look]")].map((w) => w.dataset.look), op: +getComputedStyle(a).opacity };
    });
    const strip = root.querySelector('[data-se="strip"]'), where = strip || decor;
    const q = (s) => (where ? [...where.querySelectorAll(s)] : []);
    const hut = q('[data-se="hut"]')[0];
    window.__rec.push({
      t: performance.now(), actors, hut: hut ? +hut.dataset.step : null, ribs: q('[data-on="hut"]').length, line: q('[data-on="line"]').length, poles: q('[data-se="pole"]').length,
      colours: [...new Set(q("[data-rib]").map((e) => e.dataset.rib))].sort().join(""), windy: q('[data-from="2"]').length, island: q('[data-se="island"]').length,
      cactus: q('[data-se="cactus"]').length, fruit: +(q('[data-se="cactus"]')[0]?.dataset.fruit || 0), cloth: q('[data-se="cloth"]').length, bread: q('[data-se="bread"]').length, pot: q('[data-se="pot"]').length, fish: q('[data-se="fish"]').length,
      folded: q('[data-se="folded"]').length, mark: q('[data-se="mark"]').length, lantern: q('[data-se="lantern"][data-lit="1"]').length, bird: q('[data-se="bird"]').length,
      strip: !!strip, fire: q('[data-se="fire"]').map((e) => { const b = e.getBoundingClientRect(); return b.left + b.width / 2; })[0] ?? null, awn: q('[data-se="awning"]').map((e) => e.getBoundingClientRect().right)[0] ?? null, hutX: hut ? hut.getBoundingClientRect().left : null, bay: q('[data-se="bay"]').length, drop: new DOMMatrixReadOnly(q('[data-se="cord"]')[0] ? getComputedStyle(q('[data-se="cord"]')[0]).transform : undefined).m42, plates: q('[data-se="plate"]').length, notes: root.querySelectorAll('img[width="14"][height="14"]').length, umbrella: !!root.querySelector('[data-look="umbrella"]'),
    });
  }, 100);
});
const rec = (p) => p.evaluate(() => window.__rec);
const seen = async (p, fn, ms = 60000) => { await until(p, fn, undefined, ms); return rec(p); };
const pose = (r, n, name) => r.some((s) => s.actors.some((a) => a.n === n && a.p === name));
const names = (s) => s.actors.map((a) => a.n);
const place = (s, n) => s.actors.find((a) => a.n === n);
// The least distance from one of these to the next, px.
const apart = (s, ns) => { const xs = ns.map((n) => place(s, n).x).sort((a, b) => a - b); return Math.min(...xs.slice(1).map((x, i) => x - xs[i])); };
const clean = (r) => assert.ok(r.every((s) => !s.umbrella && s.actors.every((a) => !a.held.some((k) => /flag|turtle|feather|shell/.test(k)))), "no umbrella, no flag");

describe("Año Nuevo Seri", () => {
  h.test("30 June afternoon: the dance, the race, the food, the embraces", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.line === 9 && s.actors.filter((a) => a.p === "hug").length >= 6), 180000);
    // 1: the shore and the ring
    const ring = r.find((s) => [...WOMEN, ...GIRLS].every((n) => names(s).includes(n)) && names(s).includes("grandpa") && names(s).includes("boy1") && s.actors.some((a) => a.p === "stepL"));
    assert.ok(ring, "four women and three girls");
    assert.deepEqual([ring.hut, ring.island, ring.cactus, ring.colours, ring.poles], [3, 1, 1, "BNR", 2]);
    assert.ok(ring.ribs >= 12);
    const woman = place(ring, "mother"), seated = r.filter((s) => ["grandpa", "boy1", "visitor1", "visitor2"].every((n) => names(s).includes(n) && /^sit/.test(place(s, n).p)) && [...WOMEN, ...GIRLS].every((n) => names(s).includes(n)));
    assert.ok(seated.length > 10, "the grandfather, a boy and the two visitors sit together and watch");
    for (const s of seated) {
      assert.ok(s.actors.every((a) => WOMEN.includes(a.n) || GIRLS.includes(a.n) || a.x < place(s, "grandma").x - 20), "beside the round");
      assert.ok(apart(s, ["grandpa", "boy1", "visitor1", "visitor2"]) >= 27, "nobody before another");
      assert.equal(s.actors.filter((a) => a.x > s.hutX - 4 && a.x < s.hutX + 112).length, 2, "two in the hut, no more before it");
    }
    const steps = r.filter((s) => [...WOMEN, ...GIRLS].every((n) => names(s).includes(n)) && /^step/.test(place(s, "mother").p) && /^step/.test(place(s, "young").p) && !s.cloth && !s.mark);
    assert.ok(steps.length > 20 && steps.every((s) => apart(s, [...WOMEN, ...GIRLS]) >= 16), "each dancer has a place");
    assert.ok(steps.every((s) => Math.min(...["grandma", "young"].map((n) => place(s, n).y)) - place(s, "girl9").y >= 6), "a round, its ends nearer than its middle");
    assert.ok(ring.actors.find((a) => a.n === "girl9").h < woman.h - 8, "girls clearly shorter");
    // the ring moves: each dancer several px along it
    const xs = r.filter((s) => s.actors.some((a) => a.n === "mother" && /step|stand/.test(a.p)) && names(s).includes("girl7")).map((s) => s.actors.find((a) => a.n === "mother")).filter((a) => a.p === "stepL" || a.p === "stepR").map((a) => a.x);
    assert.ok(Math.max(...xs) - Math.min(...xs) >= 8);
    // 2: the smallest looks up, a half step behind
    assert.ok(pose(r, "girl7", "look"));
    assert.ok(pose(r, "grandma", "nod"), "the grandmother nods");
    assert.ok(pose(r, "boy1", "high") && r.some((s) => s.actors.some((a) => a.n === "visitor1" && a.p === "sit")), "a boy waves the visitors in");
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "mother2" && a.p === "kneelHug") && place(s, "girl7").p === "hug" && apart(s, [...WOMEN, ...GIRLS]) >= 18), "hugged by her mother, who kneels in the clear");
    // 3: the race to the line, the smallest holding her skirt
    const race = r.filter((s) => s.mark > 0);
    assert.ok(race.length && KIDS.every((n) => race.some((s) => names(s).includes(n))));
    assert.ok(race.some((s) => s.actors.some((a) => a.n === "girl7" && a.p === "skirt")));
    const ran = race.flatMap((s) => s.actors.filter((a) => a.n === "girl12")).map((a) => a.x);
    assert.ok(Math.max(...ran) - Math.min(...ran) > 240, "the race runs the length of the beach");
    // 4: two women kneeling at the cloth; the fruit in the hat
    const food = r.find((s) => s.cloth && s.actors.some((a) => a.n === "mother" && /kneel/.test(a.p)) && s.actors.some((a) => a.n === "mother2" && /kneel/.test(a.p)));
    assert.ok(food);
    assert.ok(r.some((s) => s.cloth && s.bread >= 1 && s.pot === 1 && s.fish === 1));
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "mother" && a.p === "serve" && a.held.includes("ladle") && (a.held.includes("plate") || a.held.includes("beans")))), "beans ladled on a plate");
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "grandma" && a.given === "beans")));
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "boy2" && a.held.includes("hat") && a.held.includes("fruit"))), "the fruit caught in the hat");
    assert.ok(r.some((s) => s.fruit === 2), "one fruit fewer on the cactus");
    for (const n of ["grandma", "visitor1", "visitor2", "young"]) assert.ok(r.some((s) => s.actors.some((a) => a.n === n && a.given)), `${n} gets a share`);
    const first = (n) => r.findIndex((s) => s.actors.some((a) => a.n === n && a.given));
    assert.ok(first("grandma") < Math.min(first("visitor1"), first("visitor2")), "the grandmother first");
    for (const n of ["young", "girl12", "father"]) assert.ok(first(n) > Math.max(first("visitor1"), first("visitor2")), `${n} after both visitors`);
    // 5: three girls tie the last ribbons; everybody embraces
    for (const n of GIRLS) assert.ok(r.some((s) => s.line >= 6 && s.line < 9 && s.actors.some((a) => a.n === n && a.p === "high")), n);
    assert.ok(r.filter((s, i) => i && s.line > r[i - 1].line && r[i - 1].line >= 6).every((s) => s.drop > 30), "the line is let down to the girls' hands");
    for (let i = 1; i < r.length; i++) assert.ok(Math.abs(r[i].drop - r[i - 1].drop) <= 4 + 0.1 * (r[i].t - r[i - 1].t), `the line moves slowly: ${r[i - 1].drop} ${r[i].drop} in ${r[i].t - r[i - 1].t} ms`);
    // the stage stays from the first scene to the last
    const from = r.findIndex((s) => s.hut === 3);
    assert.ok(r.slice(from).every((s) => s.hut === 3 && s.poles === 2 && s.ribs === 12 && s.cactus === 1));
    assert.ok([6, 7, 8, 9].every((k) => r.some((s) => s.line === k)));
    assert.ok(r.some((s) => ["grandpa", "mother", "visitor1", "girl12"].every((n) => s.actors.some((a) => a.n === n && a.p === "hug"))));
    clean(r);
  }, { ...view, query: { demo: "home" }, timeout: 240000, cfg: cfg() });

  h.test("30 June morning: the ribs, then the ribbons, the lifted girl and the painting", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.n === "girl9" && a.p === "stand") && s.line === 6 && s.actors.some((a) => a.held.includes("stick") === false)) && window.__rec.some((s) => s.actors.some((a) => a.held.includes("stick"))), 150000);
    // 6
    assert.deepEqual([...new Set(r.map((s) => s.hut).filter((v) => v != null))], [0, 1, 2, 3]);
    assert.ok(r.some((s) => ["father", "grandpa"].every((n) => s.actors.some((a) => a.n === n && a.held.includes("branch")))), "two men bending branches");
    assert.ok(pose(r, "grandma", "point"), "the grandmother points to the sea");
    // the ribbons go on one by one
    for (const k of ["ribs", "line"]) { const n = r.map((s) => s[k]); assert.ok(n.every((v, i) => !i || v - n[i - 1] <= 2), k); }
    for (const n of GIRLS) assert.ok(r.some((s) => s.actors.some((a) => a.n === n && a.p === "high" && a.held.some((k) => /^ribHeld/.test(k)))), `${n} ties`);
    // 7
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "girl7" && a.lifted && a.p === "high")), "the smallest lifted");
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "girl12" && a.p === "high" && a.held.some((k) => /^ribHeld/.test(k)))));
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "mother" && a.held.includes("stick")) && s.actors.some((a) => a.n === "girl9" && a.p === "shut")));
    clean(r);
  }, { ...view, cfg: cfg({ phase: "morning", rising: true }) });

  h.test("30 June night: the song by lantern light, a child in a lap, the fire apart", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.filter((s) => s.actors.some((a) => a.n === "sleeper") && s.actors.some((a) => a.p === "sitSing")).length > 20, 60000);
    const s = r.filter((x) => x.actors.some((a) => a.n === "sleeper")).pop();
    assert.ok(s.lantern >= 2);
    assert.ok(s.fire != null);
    for (const a of s.actors) assert.ok(Math.abs(a.x - s.fire) > 64, `${a.n} ${Math.round(a.x - s.fire)}`);
    assert.ok(Math.abs(place(s, "sleeper").x - place(s, "mother2").x) < 30, "in her mother's lap");
    await p.waitForTimeout(8000); // they wake her and go, and nobody walks past the fire
    for (const x of await rec(p)) for (const a of x.actors) assert.ok(a.x < x.fire - 50, `${a.n} ${Math.round(a.x - x.fire)}`);
    assert.ok(WOMEN.every((n) => s.actors.some((a) => a.n === n && /^sit/.test(a.p))));
    clean(r);
  }, { ...view, cfg: cfg({ phase: "night", condition: "clear-night" }) });

  h.test("1 July dawn: at the water's edge, the grandmother washing", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.n === "grandma" && a.p === "bend2")), 60000);
    const s = r.find((x) => x.actors.some((a) => a.p === "bend2"));
    assert.ok(s.bay === 1 && names(s).includes("wave"), "small waves at their feet");
    assert.ok(s.actors.filter((a) => WOMEN.includes(a.n) || GIRLS.includes(a.n)).length === 7);
    clean(r);
  }, { ...view, cfg: cfg({ phase: "dawn", rising: true }, "2027-07-01") });

  h.test("1 July dusk: the pots carried away, the hut left with its ribbons", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.some((a) => a.held.includes("pot"))) && window.__rec[window.__rec.length - 1].actors.every((a) => a.n !== "mother2"), 60000);
    assert.ok(r.some((s) => s.folded === 1));
    assert.ok(r.some((s) => s.actors.some((a) => a.n === "mother" && a.held.includes("pot"))));
    assert.ok(pose(r, "grandpa", "look"));
    const last = r[r.length - 1];
    assert.deepEqual([last.hut, last.ribs > 0, last.cloth], [3, true, 0]);
    clean(r);
  }, { ...view, cfg: cfg({ phase: "dusk", condition: "partlycloudy" }, "2027-07-01") });

  h.test("1 July night: the hut alone, the pelican asleep on a low stone", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.filter((s) => s.bird).length > 30, 30000);
    assert.ok(r.every((s) => s.actors.length === 0));
    assert.deepEqual([r[r.length - 1].hut, r[r.length - 1].line], [3, 9]);
  }, { ...view, cfg: cfg({ phase: "night", condition: "clear-night" }, "2027-07-01") });

  h.test("rain: the women dance on, the girls run out with open hands", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.filter((a) => a.p === "open").length >= 3 && s.actors.filter((a) => /^step/.test(a.p)).length >= 2), 60000);
    const s = r.findLast((x) => x.actors.filter((a) => a.p === "open").length >= 3);
    assert.ok(GIRLS.every((n) => place(s, n).p === "open" && place(s, n).x > s.awn), "out from under the roof");
    assert.ok(WOMEN.every((n) => place(s, n).x > s.awn) && r.filter((x) => x.actors.filter((a) => a.p === "open").length === 3 && WOMEN.every((n) => names(x).includes(n))).every((x) => apart(x, names(x)) >= 17), "nobody before another");
    assert.ok(r.some((x) => x.actors.some((a) => a.n === "mother" && /step/.test(a.p))));
    clean(r);
  }, { ...view, query: { demo: "home" }, cfg: cfg({ condition: "rainy" }) });

  h.test("storm: everybody in and by the hut, the ribbons flat, the song", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.actors.length >= 13 && s.actors.every((a) => /^sit/.test(a.p))), 60000);
    const s = r[r.length - 1];
    for (const a of s.actors) assert.ok(a.x > s.hutX && a.x < s.awn, `${a.n} under the roof`);
    assert.ok(s.windy > 0);
    assert.ok(r.some((x) => x.notes > 0));
    assert.ok(r.every((x) => x.fire == null));
    clean(r);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });

  h.test("a phone with no wide card: the ribbon line, four dancers, children racing, a low island", async (p) => {
    await install(p);
    const r = await seen(p, () => window.__rec.some((s) => s.strip && s.actors.some((a) => a.n === "boy1")) && window.__rec.filter((s) => s.actors.some((a) => a.n === "young" && /^step/.test(a.p))).length > 30, 60000);
    const s = r.find((x) => x.strip && x.actors.some((a) => a.n === "boy1"));
    assert.deepEqual([s.poles, s.line, s.island, s.hut], [2, 6, 1, null]);
    const line = ["grandma", "girl12", "girl7", "young"], danced = r.filter((x) => line.every((n) => names(x).includes(n)) && /^step/.test(place(x, "young").p));
    assert.ok(danced.length > 30 && danced.every((x) => apart(x, line) >= 20), "the line steps, each in a place of her own");
  }, { ...view, viewport: { width: 390, height: 844 }, query: { cols: 4, stack: "0" }, cfg: cfg() });
});

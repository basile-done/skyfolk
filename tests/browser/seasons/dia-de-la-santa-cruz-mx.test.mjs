// Día de la Santa Cruz on the mock dashboard: one test for each line of the
// review links. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "dia-de-la-santa-cruz-mx";
const cfg = (wx = {}, extra = {}) => ({ ...only(ID), seasonal_preview: `${ID}:day:0`, preview: { date: "2027-05-03", temperature: 22, condition: "sunny", phase: "morning", rising: true, ...wx }, ...extra });
const view = { mode: "window", viewport: PHONE, timeout: 180000 };
// A recorder, every 80 ms: the scene, who is on screen in which pose, the cross.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  window.__in = [];
  // Whose feet are in the stack, the heap, the barrow or the sleeping dog (or a
  // barrow pushed into the stack)? A foot reaches 8 px forward and 4 px back of
  // the middle; in front of a thing it is at least 5 px nearer than its foot.
  const feet = (root, scene) => {
    const things = [...document.querySelectorAll(["stack", "heap", "barrow", "dog"].map((k) => `[data-sc="${k}"]`).join())].map((e) => [e.dataset.sc, (e.dataset.sc === "dog" ? e : e.firstElementChild).getBoundingClientRect()]);
    for (const a of root.querySelectorAll('[data-sf-actor="dog"][data-pose="sleep"]')) things.push(["dog", a.getBoundingClientRect()]);
    for (const a of root.querySelectorAll("[data-sf-actor]")) {
      const n = a.dataset.sfActor, man = ["foreman", "young", "two", "three", "boss"].includes(n);
      if (!(man || n === "barrow") || a.style.visibility === "hidden") continue;
      const q = a.getBoundingClientRect(), x = q.left + q.width / 2, back = a.querySelector(".fl").style.transform.includes("-1");
      const [l, r] = man ? [x - (back ? 8 : 4), x + (back ? 4 : 8)] : [q.left + 2, q.right - 2];
      for (const [k, b] of things) {
        const over = b.bottom;
        if (r > b.left + 2 && l < b.right - 2 && q.bottom > over - 8 && q.bottom < over + 5) __in.push(`${scene}: ${n} (${a.dataset.pose}) in the ${k}, ${Math.round(x - b.left)} of ${Math.round(b.width)}, ${Math.round(q.bottom - over)} lower`);
      }
    }
  };
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const set = document.querySelector("[data-sc-scene]");
    const seen = (a) => a.style.visibility !== "hidden" && +getComputedStyle(a.querySelector(".sq")).opacity > 0.5;
    const actors = [...root.querySelectorAll('[data-sf-actor]:not([data-sf-actor="set"])')].filter(seen).map((a) => { const r = a.getBoundingClientRect(); return { n: a.dataset.sfActor, p: a.dataset.pose, d: a.dataset.dress, sheet: a.querySelector("img.st")?.src.length, x: r.left + r.width / 2, y: r.bottom }; });
    const q = (s) => !!document.querySelector(`#skyfolk-decor [data-sc="${s}"], #skyfolk-show [data-sc="${s}"]`);
    feet(root, set?.dataset.scScene);
    __rec.push({
      things: ["stack", "heap"].filter(q).join(),
      scene: set?.dataset.scScene, actors, cross: q("cross"), sheet: q("sheet"), fog: q("fog"), walls: document.querySelector('[data-sc="walls"]')?.dataset.courses,
      dog: document.querySelector('[data-sc="dog"]')?.dataset.how, umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]'),
    });
  }, 80);
});
const seenAll = async (p, fn, ms = 120000) => { await until(p, fn, undefined, ms); return p.evaluate(() => __rec); };
// the sequence ends, the stage is empty, and the next one brings its people
const next = async (p, name) => {
  await until(p, () => !__rec[__rec.length - 1].actors.length, undefined, 60000);
  await until(p, (n) => __rec[__rec.length - 1].actors.some((a) => a.n === n), name, 60000);
};
// nobody stood in or walked through anything, from the start to now
const clear = async (p) => assert.deepEqual(await p.evaluate(() => [...new Set(__in)].slice(0, 6)), []);
const who = (s, n) => s.actors.find((a) => a.n === n);
const has = (r, n, pose) => r.some((s) => s.actors.some((a) => a.n === n && a.p === pose));
const hatsOff = () => __rec.some((s) => s.actors.filter((a) => a.p === "off" || a.p === "off2").length >= 3);
// upright wherever it is: an actor or a thing of the site, never turned
const upright = (p) => p.evaluate(() => [...document.querySelectorAll('[data-sf-actor="cross"], [data-sc="cross"]')].every((e) => { const t = getComputedStyle(e).transform; if (t === "none") return true; const m = new DOMMatrixReadOnly(t); return m.b === 0 && m.c === 0 && m.d > 0; }));

describe("Día de la Santa Cruz", () => {
  h.test("morning: the cross nailed and dressed, then climbed up and set on the corner, hats off", async (p) => {
    await install(p);
    await until(p, hatsOff, undefined, 150000);
    assert.ok(await upright(p));
    const r = await p.evaluate(() => __rec);
    assert.ok(has(r, "foreman", "hammerUp") && has(r, "foreman", "hammerDown"), "a hammer at the laths");
    assert.ok(has(r, "young", "tie") && has(r, "young", "flowers"), "flowers tied");
    assert.deepEqual([...new Set(r.flatMap((s) => s.actors.filter((a) => a.n === "cross" && a.d != null).map((a) => +a.d)))].sort(), [0, 1, 2, 3, 4, 5]);
    // the two masons are there while flowers are still being tied, the foreman is not in their way
    assert.ok(r.some((s) => who(s, "two") && who(s, "three") && +who(s, "cross")?.d < 4 && /^tie/.test(who(s, "young")?.p)), "looked on while the flowers are tied");
    assert.ok(has(r, "two", "trowel") && has(r, "two", "tie2"), "the trowel put away, a flower straightened");
    assert.ok(r.some((s) => who(s, "foreman")?.p === "holdUp" && who(s, "two")?.p === "up" && /^climb/.test(who(s, "young")?.p)), "the heads go up with him");
    // nobody climbs over anybody
    for (const s of r) { const y = who(s, "young"); if (y && /^climb/.test(y.p)) for (const a of s.actors) if (["foreman", "two", "three"].includes(a.n) && y.y < a.y - 10) assert.ok(Math.abs(a.x - y.x) >= 18, `${a.n} ${a.x - y.x}`); }
    assert.ok(has(r, "young", "climb0") && has(r, "young", "climbC1") && r.some((s) => who(s, "foreman")?.p === "hold"), "up the ladder, the ladder held");
    assert.ok(has(r, "young", "shoulder") && has(r, "young", "reachUp"));
    const up = r.find((s) => s.actors.filter((a) => a.p === "off" || a.p === "off2").length >= 3);
    const cross = who(up, "cross"), young = who(up, "young");
    assert.ok(cross.y < who(up, "foreman").y - 40 && young.y < who(up, "foreman").y - 30, "the cross on the corner, the young mason up");
    assert.equal(up.actors.filter((a) => a.n === "brick").length, 2, "a brick on each side");
    // nobody stands in somebody else
    const men = up.actors.filter((a) => ["foreman", "two", "three"].includes(a.n)).sort((a, b) => a.x - b.x);
    for (let i = 1; i < men.length; i++) assert.ok(men[i].x - men[i - 1].x >= 20);
    assert.ok(r.every((s) => !s.umbrella));
    // the second sequence came after the first
    assert.ok(r.findIndex((s) => who(s, "young")?.p === "climbC1") > r.findIndex((s) => +who(s, "cross")?.d === 0), "make, then raise");
    // the upright set on the stack, the crosspiece lifted to it and tied by hand before the hammer
    const k = (f) => r.findIndex(f);
    assert.ok(k((s) => who(s, "post")) >= 0 && k((s) => who(s, "foreman")?.p === "lift" && who(s, "bar")) >= 0);
    assert.ok(k((s) => who(s, "foreman")?.p === "tie" && who(s, "bar")) > k((s) => who(s, "foreman")?.p === "lift") && k((s) => who(s, "foreman")?.p === "hammerUp") > k((s) => who(s, "foreman")?.p === "tie"));
    await clear(p);
  }, { ...view, cfg: cfg() });

  h.test("afternoon: the basket, everybody sits, tacos and soft drinks, the dog; then the bird", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "bird") && s.actors.some((a) => a.p === "sitLean")), 150000);
    assert.ok(has(r, "boss", "basket0") || has(r, "boss", "basket"), "carried in both arms");
    assert.ok(r.some((s) => who(s, "dog")?.p === "awake"));
    const sat = r.find((s) => ["foreman", "young", "two", "three", "boss"].every((n) => /^sit/.test(who(s, n)?.p)) && s.actors.filter((a) => a.n === "bottle").length >= 3);
    assert.ok(sat && sat.cross, "five sitting under the cross with bottles");
    assert.ok(has(r, "foreman", "sitT") && has(r, "two", "sitReachB") || has(r, "two", "sitReachR"), "handed round");
    assert.ok(r.some((s) => who(s, "dog")?.p === "taco") && has(r, "young", "sitGive"));
    assert.ok(r.every((s) => !s.umbrella));
    await next(p, "boss");
    await clear(p);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });

  h.test("dawn: lower walls, bricks laid, no cross", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "barrow")) && __rec.some((s) => s.actors.some((a) => a.p === "brick")));
    assert.ok(r.every((s) => !s.cross && !who(s, "cross")));
    assert.ok(r.some((s) => s.walls === "low" && s.dog === "sleep"));
    assert.ok(has(r, "foreman", "sight"));
    await next(p, "two");
    await clear(p);
  }, { ...view, cfg: cfg({ phase: "dawn" }) });

  h.test("dusk: the crew go, the foreman last, lifting his hat; the cross stays", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.p === "tip")));
    const tip = r.find((s) => s.actors.some((a) => a.p === "tip"));
    assert.equal(tip.actors.filter((a) => ["two", "young", "three"].includes(a.n)).length, 0, "the others have gone");
    assert.ok(tip.cross && r.every((s) => !who(s, "basket")));
    await next(p, "two");
    await clear(p);
  }, { ...view, cfg: cfg({ phase: "dusk", rising: false }) });

  h.test("night: the cross against the sky with moving strips, the dog asleep; none in the small hours", async (p) => {
    await until(p, () => !!document.querySelector('[data-sc="cross"] img'), undefined, 60000);
    const at = () => p.evaluate(() => getComputedStyle(document.querySelector('[data-sc="cross"] img')).transform);
    const first = await at();
    await until(p, (was) => getComputedStyle(document.querySelector('[data-sc="cross"] img')).transform !== was, first, 10000);
    assert.equal(await p.evaluate(() => document.querySelector('[data-sc="dog"]').dataset.how), "sleep");
    assert.ok(await upright(p));
  }, { ...view, cfg: cfg({ phase: "night", rising: false, condition: "clear-night" }) });

  h.test("small hours: bare walls, the ladder, no cross", async (p) => {
    await until(p, () => !!document.querySelector('[data-sc="walls"]'), undefined, 60000);
    assert.equal(await p.evaluate(() => [!!document.querySelector('[data-sc="cross"]'), !!document.querySelector('[data-sc="ladder"]'), document.querySelector('[data-sc="walls"]').dataset.courses].join()), "false,true,low");
  }, { ...view, cfg: cfg({ phase: "night", condition: "clear-night" }) });

  h.test("rain: hoods, the cross on the highest corner, no umbrella", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "young" && a.p === "reachUp")) && __rec.some((s) => s.actors.filter((a) => a.p === "off" || a.p === "off2").length >= 3), 150000);
    assert.ok(r.every((s) => !s.umbrella));
    const up = r.find((s) => who(s, "young")?.p === "reachUp");
    assert.ok(up.actors.find((a) => a.n === "young").y < up.actors.find((a) => a.n === "foreman").y - 30);
  }, { ...view, cfg: cfg({ condition: "rainy" }) });

  h.test("storm: nobody climbs, the cross is set on the lowest wall from the ground", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.some((a) => a.n === "young" && a.p === "reachUp")) && __rec.some((s) => s.actors.filter((a) => a.p === "off").length >= 4), 150000);
    assert.ok(!r.some((s) => s.actors.some((a) => /^climb/.test(a.p))));
    assert.ok(has(r, "foreman", "brick") && has(r, "foreman", "reach"), "the foreman wedges it");
    // no brick before a face
    for (const s of r) for (const b of s.actors.filter((a) => a.n === "brick")) for (const a of s.actors) if (["foreman", "young", "two", "three"].includes(a.n)) assert.ok(Math.abs(a.x - b.x) > 13 || b.y > a.y - 24, `${a.n} ${a.x - b.x}`);
    for (const s of r) { const y = who(s, "young"), f = who(s, "foreman"); if (y && f && /^(reachUp|off)$/.test(y.p)) assert.ok(Math.abs(y.y - f.y) <= 2); }
    assert.ok(r.every((s) => !s.umbrella));
    await clear(p);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy" }) });

  h.test("a phone with no wide card: the stack with the cross on the bottom edge, five men eating in a row", async (p) => {
    await install(p);
    const r = await seenAll(p, () => __rec.some((s) => s.actors.filter((a) => /^sit(T|Bite)/.test(a.p)).length === 5), 90000);
    const row = r.find((s) => s.actors.filter((a) => /^sit(T|Bite)/.test(a.p)).length === 5);
    const men = row.actors.filter((a) => /^sit/.test(a.p)).sort((a, b) => a.x - b.x);
    for (let i = 1; i < men.length; i++) assert.ok(men[i].x - men[i - 1].x >= 24);
    assert.ok(men.every((a) => Math.abs(a.y - PHONE.height) < 20));
    assert.ok(row.cross && who(row, "dog").x > men[men.length - 1].x && men[men.length - 1].x < PHONE.width);
    // the stack, the crate and the seats stand on the line the men's feet are on
    const floor = await p.evaluate(() => [...document.querySelectorAll('[data-sf-actor="set"] [data-sc="stack"] > div')].map((e) => e.getBoundingClientRect().bottom));
    assert.ok(floor.length === 2 && Math.abs(Math.max(...floor) - men[0].y) <= 4, `${floor} ${men[0].y}`);
    assert.ok(await upright(p));
  }, { ...view, query: { cols: 4, stack: "0" }, cfg: cfg({ phase: "afternoon", rising: false }) });

  // the same story on a card of 230 px and at the edge of a narrow screen, from
  // the first scene of each time of day to the start of the one after the last
  const SIZES = { "a card of 230 px": { viewport: { width: 500, height: 800 }, query: { cols: 2, stack: "0" } }, "no wide card": { query: { cols: 4, stack: "0" } } };
  for (const [size, o] of Object.entries(SIZES)) {
    for (const [phase, rising, scenes, first] of [["dawn", true, ["work"], "two"], ["morning", true, ["make", "raise"], "foreman"], ["afternoon", false, ["meal", "look-up"], "foreman"], ["dusk", false, ["go"], "two"]]) {
      h.test(`${phase}, ${size}: nobody stands in the stack, the heap, the barrow or the dog, and the set stays`, async (p) => {
        await install(p);
        for (const scene of scenes) {
          await until(p, ([s, n]) => { const l = __rec[__rec.length - 1]; return l && l.scene === s && l.actors.some((a) => a.n === n); }, [scene, first], 90000);
          await until(p, () => !__rec[__rec.length - 1].actors.length, undefined, 90000);
        }
        const r = await p.evaluate(() => { let n = __rec.length; while (!__rec[n - 1].actors.length) n--; return __rec.slice(0, n); }); // a window of the show ends here or goes on
        await until(p, () => __rec[__rec.length - 1].actors.length > 0, undefined, 60000);
        await clear(p);
        const from = r.findIndex((s) => s.things === "stack,heap");
        assert.ok(from >= 0 && r.slice(from).every((s) => s.things === "stack,heap"), "the stack and the heap stay between the sequences");
      }, { ...view, ...o, timeout: 240000, cfg: cfg({ phase, rising }) });
    }
  }

  h.test("stopped halfway: a scroll while the boss walks in leaves no error, and the site comes back", async (p) => {
    await install(p);
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.n === "boss")), undefined, 60000);
    await p.evaluate(() => window.dispatchEvent(new Event("scroll")));
    await p.mouse.wheel(0, 200);
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="boss"]'), undefined, 15000);
    await p.mouse.wheel(0, -200);
    await until(p, () => !!document.querySelector('#skyfolk-decor [data-sc="walls"]'), undefined, 30000);
  }, { ...view, cfg: cfg({ phase: "afternoon", rising: false }) });
});

// Patriots' Day on the mock dashboard: the Sunday (the church, the parade,
// the two lanterns) and the Monday (the crowd on the green, the rider and
// the doors, the breakfast, the parade, the runners, the lantern walk), with
// the weather's changes. A whole pass is followed (pass, below): who walks must
// reach what the scene is about, on the ground. (Scrolling, dialogs, teardown, reduced motion: the
// conformance suites.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "patriots-day-us";
const cfg = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: "2026-12-01", temperature: 10, ...wx } });
const T_OUT = 120000;
const over = (a, b) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
// The box of the one thing sel finds in decoration id.
const boxOf = (p, id, sel) => p.evaluate(({ id, sel }) => { const r = __rect(T.decor(id)[0].querySelector(sel)); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }, { id, sel });
// The most degrees each element of sel turns in its swing.
const swings = (p, sel) => p.evaluate((sel) => [...document.querySelectorAll(sel)].map((e) => Math.max(0, ...e.getAnimations().flatMap((a) => a.effect.getKeyframes()).map((k) => Math.abs(parseFloat((String(k.transform).match(/rotate\(([-\d.]+)/) || [])[1] || 0))))), sel);
const actor = (name) => `#skyfolk-show [data-sf-actor="${name}"]`;
const seen = (p, name, timeout = 40000) => until(p, (s) => document.querySelector(s), actor(name), timeout);
const decor = (p, id, timeout = 20000) => until(p, (id) => T.decor(id).length === 1, id, timeout);
const count = (p, id, sel) => p.evaluate(({ id, sel }) => T.decor(id)[0].querySelectorAll(sel).length, { id, sel });
// The first pass of the actors called name, from their coming to their going:
// every frame, for each, its box { l, r, b (feet), t }, and what look(…)
// says of the page then. → { D: the decoration's box, A: [[box, …] per actor], seen: [look's answers that are not null] }
const pass = async (p, name, id, look = "() => null") => {
  await decor(p, id);
  return p.evaluate(async ({ name, id, look }) => {
    const f = (0, eval)(look), q = () => [...document.querySelectorAll(`#skyfolk-show [data-sf-actor="${name}"]`)], box = (e) => { const r = __rect(e); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; };
    if (!(await T.until(() => q().length, 60000))) return null;
    const D = box(T.decor(id)[0]), A = new Map(), seen = [], end = performance.now() + 60000;
    while (q().length && performance.now() < end) {
      for (const e of q()) { if (+getComputedStyle(e).opacity < 0.5) continue; if (!A.has(e)) A.set(e, []); A.get(e).push(box(e)); }
      const v = f(q(), D, box);
      if (v != null) seen.push(v);
      await T.frames(1);
    }
    return { D, A: [...A.values()], seen };
  }, { name, id, look });
};
// The boxes of an actor with its feet on the card the decoration stands on.
const grounded = (L, D) => L.filter((b) => Math.abs(b.b - D.b) < 4);
// It went the whole way past the decoration on the ground, never through the air above it.
const passesBy = (L, D, who) => {
  const g = grounded(L, D);
  assert.ok(g.length && Math.min(...g.map((b) => b.l)) < D.l && Math.max(...g.map((b) => b.r)) > D.r, `${who} passes on the ground: ${JSON.stringify([D, g[0], g[g.length - 1]])}`);
  for (const b of L) assert.ok(b.r < D.l || b.l > D.r || Math.abs(b.b - D.b) < 4 || L.indexOf(b) < L.indexOf(g[0]), `${who} is on the ground beside them: ${JSON.stringify(b)}`);
};
// The frames of the onlookers' arms, only while the actors are near or only while all are far.
const ARMS = (near) => `(els, D, box) => {
  const far = Math.min(...els.filter((e) => +getComputedStyle(e).opacity > 0.5).map(box).filter((b) => Math.abs(b.b - D.b) < 4).map((b) => Math.max(D.l - b.r, b.l - D.r, 0)));
  if (${near ? "!(far < 40)" : "far < 160"}) return null;
  return [...document.querySelectorAll("#skyfolk-decor [data-onlooker] img")].map((i) => i.style.transform).join();
}`;

describe("patriots-day-us, the Sunday before", () => {
  h.test("morning: the white church with a dark window and a neighbour walking past; no lanterns", async (p) => {
    await decor(p, "church");
    await seen(p, "neighbour");
    assert.equal(await count(p, "church", "[data-lamp]"), 0);
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("afternoon: the fife and drum lead a parade, onlookers watching", async (p) => {
    await decor(p, "watch");
    assert.equal(await count(p, "watch", "[data-onlooker]"), 3);
    const { D, A, seen: notes } = await pass(p, "fifer", "watch", `(els, D, box) => {
      const e = els[0], n = [...e.children].find((c) => !c.classList.contains("sq") && !c.classList.contains("glow") && +getComputedStyle(c).opacity > 0.3);
      return n ? [box(e), box(n)] : null;
    }`);
    passesBy(A[0], D, "the fifer");
    assert.ok(notes.length > 5, "notes rise");
    for (const [f, n] of notes) assert.ok(n.r > f.l - 12 && n.l < f.r + 24 && n.b > f.t - 24 && n.b < f.t + 20, `the notes leave the fife: ${JSON.stringify([f, n])}`);
    await seen(p, "drummer");
    const wave = await pass(p, "drummer", "watch", ARMS(true));
    assert.ok(new Set(wave.seen).size > 1, "they wave as the drum goes by");
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "afternoon" }), timeout: T_OUT });

  h.test("a snowy morning: snow on the church's roofs", async (p) => {
    await decor(p, "church");
    assert.equal(await count(p, "church", "img"), 2);
  }, { mode: "window", cfg: cfg("lead", { condition: "snowy", phase: "morning", temperature: -3 }), timeout: T_OUT });

  h.test("a windy night: the two lanterns swing in the steeple", async (p) => {
    await until(p, () => document.querySelectorAll("#skyfolk-decor [data-lamp]").length === 2, null, 30000);
    const deg = await swings(p, "#skyfolk-decor [data-lamp]");
    assert.ok(deg.every((d) => d >= 5), deg.join());
  }, { mode: "window", cfg: cfg("lead", { condition: "windy", phase: "night", rising: false }), timeout: T_OUT });

  h.test("dusk: two lanterns side by side in the steeple", async (p) => {
    await decor(p, "church");
    await until(p, () => T.decor("church")[0].querySelectorAll("[data-lamp]").length === 2, null, 15000);
    const [a, b] = await p.evaluate(() => [...T.decor("church")[0].querySelectorAll("[data-lamp]")].map((e) => __rect(e)));
    assert.ok(Math.abs(a.top - b.top) < 3 && Math.abs(a.left - b.left) > 6, JSON.stringify([a, b]));
  }, { mode: "window", cfg: cfg("lead", { condition: "sunny", phase: "dusk" }), timeout: T_OUT });
});

describe("patriots-day-us, the Monday", () => {
  h.test("dawn, cold and clear: the crowd on the green with figures in long coats at its far end, frost, the sun, a neighbour arriving", async (p) => {
    await decor(p, "green");
    assert.ok((await count(p, "green", '[data-person="crowd"]')) >= 6);
    assert.equal(await count(p, "green", '[data-person="coat"]'), 4);
    assert.equal(await count(p, "green", '[data-grass="frost"]'), 1);
    assert.equal(await count(p, "green", "[data-sun]"), 1);
    assert.equal(await count(p, "green", "[data-umbrella]"), 0);
    await until(p, () => __rect(T.decor("green")[0]).height > 57.9); // grown
    const [sun, folk] = await p.evaluate(() => { const g = T.decor("green")[0], box = (e) => { const r = __rect(e); return { l: r.left, r: r.right, t: r.top, b: r.bottom }; }; return [box(g.querySelector("[data-sun]")), [...g.querySelectorAll("[data-person]")].map(box)]; });
    const mid = (sun.l + sun.r) / 2;
    assert.ok(sun.r - sun.l >= 28 && sun.b - sun.t >= 28, "a sun of some size");
    for (const f of folk) assert.ok(f.r <= sun.l + 4, `it is beyond everybody, never between them: ${JSON.stringify([sun, f])}`);
    // over the hills, which are drawn before it; it neither moves nor changes
    const hills = await boxOf(p, "green", "[data-hills]"), grass = await boxOf(p, "green", "[data-grass]");
    assert.ok(sun.t < hills.t - 8 && sun.b < grass.t && mid > hills.l && mid < hills.r, JSON.stringify([sun, hills, grass]));
    const still = await p.evaluate(() => { const g = T.decor("green")[0], s = g.querySelector("[data-sun]"); return { after: !!(s.compareDocumentPosition(g.querySelector("[data-hills]")) & 4), moves: s.getAnimations().length, glows: g.querySelectorAll(".glow").length }; });
    assert.deepEqual(still, { after: true, moves: 0, glows: 0 });
    // the figures in long coats: the same two pictures facing each way, nothing else on them
    const coats = await p.evaluate(() => [...T.decor("green")[0].querySelectorAll('[data-person="coat"]')].map((e) => ({ n: e.querySelectorAll("img").length, src: e.querySelector("img").src, left: e.innerHTML.includes("scaleX(-1)") })));
    assert.ok(coats.every((c) => c.n === 1));
    const side = (left) => coats.filter((c) => c.left === left).map((c) => c.src).sort();
    assert.equal(side(true).length, 2);
    assert.deepEqual(side(true), side(false), "the two sides are not told apart");
    // breath from the crowd (small white puffs in the green's group)
    await until(p, () => { const g = T.decor("green")[0], G = __rect(g); return [...g.parentElement.children].some((e) => { if (e === g || e.contains(g)) return false; const r = __rect(e); return r.width > 0 && r.width < 12 && r.left > G.left && r.right < G.right; }); }, null, 15000);
    // the neighbour who arrives comes up to the crowd's near end and stands there
    const { D, A } = await pass(p, "neighbour", "green"), end = A[0][A[0].length - 1];
    assert.ok(Math.abs(end.b - D.b) < 4 && Math.abs((end.l + end.r) / 2 - D.l) < 30, JSON.stringify([D, end]));
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "dawn", temperature: 1 }), timeout: T_OUT });

  h.test("the small hours: fewer on the green", async (p) => {
    await decor(p, "green");
    assert.equal(await count(p, "green", '[data-person="crowd"]'), 4);
    assert.equal(await count(p, "green", "[data-sun]"), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "clear-night", phase: "night", rising: true }), timeout: T_OUT });

  h.test("dawn in the rain: umbrellas over the crowd", async (p) => {
    await decor(p, "green");
    assert.ok((await count(p, "green", "[data-umbrella]")) >= 3);
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "dawn" }), timeout: T_OUT });

  h.test("dawn in the snow: snow on every head, on the hills and the grass, no sun", async (p) => {
    await decor(p, "green");
    const g = await p.evaluate(() => { const g = T.decor("green")[0]; return { heads: [...g.querySelectorAll("[data-person]")].map((e) => e.querySelectorAll("img").length), hills: new DOMMatrixReadOnly(g.querySelector("[data-hills] img").style.transform).m41 }; });
    assert.ok(g.heads.length >= 10 && g.heads.every((n) => n === 2), g.heads.join());
    assert.ok(g.hills < 0);
    assert.equal(await count(p, "green", '[data-grass="frost"]'), 1);
    assert.equal(await count(p, "green", "[data-sun]"), 0);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "dawn", temperature: -3 }), timeout: T_OUT });

  const CALLING = `(els, D, box) => {
    const e = els[0], c = e.querySelector('[data-look="call"]');
    if (!c || getComputedStyle(c).visibility === "hidden") return null;
    const open = [...document.querySelectorAll("#skyfolk-decor [data-door] img")].filter((i) => new DOMMatrixReadOnly(i.style.transform).m41 < -1).length;
    return { me: box(e), open, table: box(document.querySelector("#skyfolk-decor [data-table]")) };
  }`;
  // He calls standing beside the doors, over neither them nor the table.
  const callsAtTheDoors = ({ D, seen: calls }) => {
    assert.ok(calls.length > 20, "he calls");
    for (const { me, table: t } of calls) {
      const gap = Math.max(D.l - me.r, me.l - D.r);
      assert.ok(Math.abs(me.b - D.b) < 4 && gap >= 0 && gap < 44, `beside the doors: ${JSON.stringify([D, me])}`);
      assert.ok(Math.abs(t.b - D.b) > 4 || me.r <= t.l || me.l >= t.r, `clear of the table: ${JSON.stringify([t, me])}`);
    }
    assert.equal(Math.max(...calls.map((c) => c.open)), 2, "both doors open");
  };
  // From his coming to his going he never touches the table or its sitters.
  const ridesClear = (A, table) => { for (const b of A[0]) assert.ok(!over(b, table), `clear of the table all the way: ${JSON.stringify([table, b])}`); };
  h.test("morning: the rider calls beside the doors, they open; then a guest at the breakfast, and the fife and drum", async (p) => {
    await decor(p, "table");
    const ride = await pass(p, "rider", "doors", CALLING);
    callsAtTheDoors(ride);
    ridesClear(ride.A, await boxOf(p, "table", "[data-table]"));
    const guest = await pass(p, "neighbour", "table", '(els, D, box) => ("sfIndoor" in els[0].dataset ? box(els[0]) : null)');
    assert.ok(guest.seen.length > 20, "he stops at the table");
    for (const b of guest.seen) { const gap = Math.max(guest.D.l - b.r, b.l - guest.D.r); assert.ok(gap > -4 && gap < 20, `at its end: ${JSON.stringify([guest.D, b])}`); }
    await seen(p, "fifer", 80000);
    await seen(p, "drummer");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: 200000 });

  h.test("a rainy morning: the parade first, the fife and drum before three figures in long coats, who have umbrellas and nothing else; it keeps off the table and the doors", async (p) => {
    await decor(p, "table");
    const { A, seen: worn } = await pass(p, "company", "doors", `(els) => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="fifer"], #skyfolk-show [data-sf-actor="drummer"]')].length + "|" + els.map((e) => [...e.querySelectorAll("[data-look]")].map((q) => q.dataset.look).sort().join("+")).join()`);
    assert.equal(A.length, 3);
    assert.ok(worn.includes("2|umbrella,umbrella,umbrella"), [...new Set(worn)].join(" "));
    assert.ok(worn.every((w) => /^\d\|(umbrella|,)*$/.test(w)), [...new Set(worn)].join(" "));
    for (const thing of [await boxOf(p, "table", "[data-table]"), await boxOf(p, "doors", '[data-door="0"]'), await boxOf(p, "doors", '[data-door="1"]')]) {
      for (const L of A) for (const b of L) assert.ok(!(over(b, thing) && Math.abs(b.b - thing.b) < 4), JSON.stringify([thing, b]));
    }
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "morning" }), timeout: T_OUT });

  h.test("morning on a phone: the rider stops beside the doors too", async (p) => {
    await decor(p, "table");
    const ride = await pass(p, "rider", "doors", CALLING);
    callsAtTheDoors(ride);
    ridesClear(ride.A, await boxOf(p, "table", "[data-table]"));
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: cfg("day", { condition: "sunny", phase: "morning" }), timeout: T_OUT });

  h.test("afternoon: runners stream past onlookers with cups, who cheer while they pass", async (p) => {
    await decor(p, "cups");
    assert.equal(await count(p, "cups", "[data-onlooker]"), 3);
    assert.equal(await count(p, "cups", "[data-umbrella]"), 0);
    const { D, A, seen: arms } = await pass(p, "runner", "cups", ARMS(true));
    assert.ok(A.length >= 8, `${A.length} runners`);
    A.forEach((L, i) => passesBy(L, D, `runner ${i}`));
    assert.ok(new Set(arms).size > 1, "arms go up and down");
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="runner"]') && [...document.querySelectorAll("#skyfolk-decor [data-onlooker] img")].every((i) => new DOMMatrixReadOnly(i.style.transform).m41 === 0), null, 8000); // at rest once they are gone
  }, { mode: "window", cfg: cfg("day", { condition: "partlycloudy", phase: "afternoon" }), timeout: T_OUT });

  h.test("afternoon in the heat: a fourth onlooker, each with a second cup", async (p) => {
    await decor(p, "cups");
    assert.equal(await count(p, "cups", "[data-onlooker]"), 4);
    const { seen: frames } = await pass(p, "runner", "cups", '() => [...document.querySelectorAll("#skyfolk-decor [data-onlooker]")].map((e) => { const i = e.querySelector("img"); return Math.round(-new DOMMatrixReadOnly(i.style.transform).m41 / e.getBoundingClientRect().width); }).join()');
    const all = new Set(frames.join().split(","));
    assert.deepEqual([...all].sort(), ["2", "3"], "the frames with two cups, at rest and cheering");
  }, { mode: "window", cfg: cfg("day", { condition: "sunny", phase: "afternoon", temperature: 32 }), timeout: T_OUT });

  // The runner's own pace, px a second, from its walk along a card.
  const pace = async (p) => {
    await decor(p, "cups");
    await seen(p, "runner");
    return p.evaluate(async () => {
      let best = 0;
      await T.until(() => {
        for (const e of document.querySelectorAll('#skyfolk-show [data-sf-actor="runner"]')) for (const a of e.getAnimations()) {
          const k = a.effect.getKeyframes().map((f) => f.transform && f.transform !== "none" ? new DOMMatrixReadOnly(f.transform) : null);
          if (k.length === 2 && k[0] && k[1] && k[0].m42 === k[1].m42 && k[0].m41 !== k[1].m41) best = (Math.abs(k[1].m41 - k[0].m41) * 1000) / a.effect.getTiming().duration;
        }
        return best;
      }, 30000);
      return best;
    });
  };
  h.test("afternoon in a storm: the runners hurry, the onlookers have umbrellas", async (p) => {
    const v = await pace(p);
    assert.ok(v > 150 && v < 190, `${v}`); // 112 in calm weather
    assert.equal(await count(p, "cups", "[data-umbrella]"), 3);
  }, { mode: "window", cfg: cfg("day", { condition: "lightning-rainy", phase: "afternoon" }), timeout: T_OUT });

  h.test("a foggy night: the glow of the lanterns in the hand is wider", async (p) => {
    await seen(p, "vigil");
    assert.equal(await p.evaluate(() => parseFloat(document.querySelector('#skyfolk-show [data-sf-actor="vigil"] .glow').style.width)), 50); // 38 without fog
  }, { mode: "window", cfg: cfg("day", { condition: "fog", phase: "night", rising: false }), timeout: T_OUT });

  h.test("a snowy night: snow on the bridge and the walkers' heads", async (p) => {
    await decor(p, "bridge");
    assert.equal(await count(p, "bridge", "img"), 2);
    await seen(p, "vigil");
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="vigil"] [data-look="snow"]').length > 0), true);
  }, { mode: "window", cfg: cfg("day", { condition: "snowy", phase: "night", rising: false, temperature: -3 }), timeout: T_OUT });

  // [the lantern's most degrees of swing, px from the umbrella's shaft (none: null)] of each walker
  const LAMPS = `(els) => els.map((e) => {
    const lamp = e.querySelector('[data-look="handlamp"]'), u = e.querySelector('[data-look="umbrella"]');
    const deg = Math.max(...lamp.getAnimations()[0].effect.getKeyframes().map((k) => Math.abs(parseFloat(k.transform.match(/rotate\\(([-\\d.]+)/)[1]))));
    return [deg, u ? Math.abs(parseFloat(u.style.left) + 18 - (parseFloat(lamp.style.left) + 5)) : null];
  })`;
  const reachTheBridge = ({ D, A }) => {
    assert.equal(A.length, 4);
    const ends = A.map((L) => L[L.length - 1]), near = Math.min(...ends.map((b) => Math.max(D.l - b.r, b.l - D.r)));
    assert.ok(near >= -4 && near < 20, `the first stands at the bridge's end: ${JSON.stringify([D, ends])}`);
    for (const L of A) for (const b of grounded(L, D)) assert.ok(b.r <= D.l + 4 || b.l >= D.r - 4, `beside it, not on it: ${JSON.stringify([D, b])}`);
    for (const L of A) assert.ok(L.slice(L.indexOf(grounded(L, D)[0])).every((b) => Math.abs(b.b - D.b) < 4), "nobody leaves through the air");
  };
  h.test("a windy night: people walk with candle lanterns to the old wooden bridge, the lanterns swinging", async (p) => {
    const r = await pass(p, "vigil", "bridge", LAMPS);
    reachTheBridge(r);
    for (const [deg, u] of r.seen[r.seen.length - 1]) { assert.ok(deg >= 10, `${deg}`); assert.equal(u, null); }
  }, { mode: "window", cfg: cfg("day", { condition: "windy", phase: "night", rising: false }), timeout: T_OUT });

  h.test("a rainy night: the umbrella is held apart from the lantern, which hangs still", async (p) => {
    const r = await pass(p, "vigil", "bridge", LAMPS);
    reachTheBridge(r);
    for (const [deg, u] of r.seen[r.seen.length - 1]) { assert.ok(deg < 3, `${deg}`); assert.ok(u >= 10, `${u}`); }
  }, { mode: "window", cfg: cfg("day", { condition: "rainy", phase: "night", rising: false }), timeout: T_OUT });

  h.test("on a phone the crowd on the green stays within the screen", async (p) => {
    await decor(p, "green");
    const b = await p.evaluate(() => __rect(T.decor("green")[0]));
    assert.ok(b.left >= 0 && b.right <= 390, JSON.stringify(b));
  }, { mode: "window", viewport: { width: 390, height: 800 }, cfg: cfg("day", { condition: "cloudy", phase: "dawn" }), timeout: T_OUT });
});

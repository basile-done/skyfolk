// mladenci-rs on the mock dashboards. The day, part by part: the night's dough;
// at dawn forty rounds eight at a time, the tray in her hands and into the
// oven; in the morning the honey row by row and a bun each, from her hand, to
// two children at the door; in the afternoon two guests with wrapped presents
// that the husband sets on the shelf; at dusk the shelf as the afternoon left
// it; in the evening one of the last buns. At the door: the umbrella, the
// snow, the ice, the wind, the sun. And the staging on wide cards, phones,
// stacks and rows of small tiles: nothing covers the table, no caller crosses
// the kitchen. Scrolling, dialogs, keep-clear and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "mladenci-rs";
const HELD = ["bun", "bite", "glass", "brush", "redGift", "tealGift", "vase", "pot", "cloth"];
const cfg = (preview) => ({ ...only(ID), seasonal_preview: `${ID}:day`, breaks: true, play_minutes: 3, preview });
const opts = (preview, o = {}) => ({ mode: "window", cfg: cfg(preview), timeout: 90000, ...o });

// Watch until `done` (code over log and seen) or ms pass. Every 40 ms, what can
// be seen: log = one entry per change: { home: { table, mask, oven, f },
// folk: [{ id, who, x, r, frame, held, load, umbrella, snow, bob }] } (only
// figures shown at 0.6 or more, x their centre).
const watch = async (p, ms, done) => {
  const out = await p.evaluate(async ([ms, done, HELD]) => {
    const log = [], ids = new Map(), t0 = performance.now();
    let last = "";
    const vis = (e) => { if (e.dataset.sfActor && e.getBoundingClientRect().bottom < 0) return false; for (let n = e; n && n.nodeType === 1; n = n.parentElement) { const s = getComputedStyle(n); if (s.visibility === "hidden" || +s.opacity < 0.6) return false; if (n.id === "skyfolk-show") break; } return true; };
    const shift = (img, w) => Math.round(-new DOMMatrix(getComputedStyle(img).transform).m41 / w);
    const until = new Function("log", `const all = log.flatMap((e) => e.folk), was = (k, v) => log.some((e) => e.home && e.home[k] === v); return ${done};`);
    while (performance.now() - t0 < ms) {
      const run = sfTest.SHOW.run, d = run && run.ml && run.ml.home, s = d && !d.dead ? d.data.s : null;
      const folk = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter(vis).map((a) => {
        if (!ids.has(a)) ids.set(a, ids.size);
        const r = a.getBoundingClientRect(), it = a.querySelector('[data-look="held"]'), w = parseFloat(a.style.width);
        const up = a.querySelector('[data-look="umbrella"]'), sn = a.querySelector('[data-look="snow"]');
        return { id: ids.get(a), who: a.dataset.sfActor, x: Math.round(r.left + r.width / 2), r: Math.round(r.right), y: Math.round(r.bottom), frame: shift(a.querySelector("img.st"), w),
          held: it ? HELD[shift(it.querySelector("img"), parseFloat(it.style.width))] : null, load: !!a.querySelector('[data-look="load"]'),
          umbrella: !!up && vis(up), snow: !!sn && vis(sn), bob: a.querySelector(".sq").getAnimations().length > 0 };
      });
      const e = { home: s && { table: s.table, mask: s.mask, oven: s.oven, f: s.f }, folk }, key = JSON.stringify(e);
      if (key !== last) { last = key; log.push(e); }
      if (until(log)) break;
      await T.sleep(40);
    }
    return log;
  }, [ms, done, HELD]);
  const states = (k) => out.map((e) => e.home && e.home[k]).filter((v, i, a) => v != null && v !== a[i - 1]);
  const all = out.flatMap((e) => e.folk);
  return { log: out, states, all, of: (who) => all.filter((a) => a.who === who), ids: (who, ok = () => true) => [...new Set(all.filter((a) => a.who === who && ok(a)).map((a) => a.id))], who: [...new Set(all.map((a) => a.who))].sort() };
};
// The things of the group as they stand on the screen: { door, side, table, end }, each [l, t, r, b].
const things = (p) => p.evaluate(() => Object.fromEntries(["door", "side", "table", "end"].map((k) => { const e = document.querySelector(`[data-sf-decor="home"] [data-${k}]`), r = e && e.getBoundingClientRect(); return [k, r && [r.left, r.top, r.right, r.bottom].map(Math.round)]; })));
const stands = (p) => until(p, () => { const b = T.decor("home")[0]; return b && !b.getAnimations().length && b.querySelector("[data-table]"); }, null, 20000);
// Every painted frame until `done` (code over out) or ms pass: what is only
// half there. out: { table: [[state, opacity]], side: the cooker's or shelf's
// best opacity, hand: [[element's number, thing, its own opacity]] }.
const frames = (p, ms, done) => p.evaluate(async ([ms, done, HELD]) => {
  const out = [], ids = new Map(), t0 = performance.now();
  const seen = (e) => { let o = 1; for (let n = e; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity; return o; };
  const until = new Function("out", `return ${done};`);
  while (performance.now() - t0 < ms) {
    await new Promise((r) => requestAnimationFrame(r));
    const home = (q) => [...document.querySelectorAll(`[data-sf-decor="home"] ${q}`)];
    out.push({
      table: home("[data-table]").map((e) => [e.dataset.table, seen(e)]),
      side: Math.max(0, ...home("[data-side]").map(seen)),
      hand: [...document.querySelectorAll('#skyfolk-show [data-sf-actor] [data-look="held"]')].map((e) => {
        if (!ids.has(e)) ids.set(e, ids.size);
        const i = e.querySelector("img"), k = Math.round(-new DOMMatrix(getComputedStyle(i).transform).m41 / parseFloat(e.style.width));
        return [ids.get(e), HELD[k], +getComputedStyle(e).opacity];
      }),
    });
    if (until(out)) break;
  }
  return out;
}, [ms, done, HELD]);
const phone = { query: { demo: "home" }, viewport: PHONE };
// The table and the cooker are whole in every frame, while the table changes.
const solid = (out, changes) => {
  const on = out.filter((f) => f.table.length);
  for (const [a, b] of changes) assert.ok(on.some((f) => f.table.length === 2 && [a, b].every((k) => f.table.some(([n]) => n === k))), `the change from ${a} to ${b} is sampled`);
  const thin = on.filter((f) => Math.max(...f.table.map(([, o]) => o)) < 0.99 || f.side < 0.99);
  assert.deepEqual(thin.slice(0, 3), [], `never see-through (${thin.length} frames)`);
};
// Each thing of this name that was in a hand: its opacity frame by frame.
const inHand = (out, name) => {
  const by = new Map();
  for (const f of out) for (const [id, n, o] of f.hand) if (n === name) by.set(id, [...(by.get(id) || []), o]);
  return [...by.values()];
};
const half = (o) => o > 0.02 && o < 0.98;
const comes = (ops) => ops.slice(0, ops.findIndex((o) => o >= 0.99)).some(half);
const goes = (ops) => ops.slice(ops.findLastIndex((o) => o >= 0.99) + 1).some(half);

// Nothing on the table, the whole group on the screen, and the table is what is
// seen there: at forty points of its top the topmost thing is the table itself,
// not a card or another decoration (the shows let every tap through, so the
// group takes them for the moment of the question).
const clearTable = async (p) => {
  const T0 = await things(p), [l, t, r, b] = T0.table, [vw, vh] = await p.evaluate(() => [innerWidth, innerHeight]);
  for (const k of ["door", "side", "end"]) if (T0[k]) assert.ok(T0[k][2] <= l || T0[k][0] >= r || T0[k][3] <= t || T0[k][1] >= b, `the ${k} is not on the table: ${JSON.stringify(T0)}`);
  for (const k of ["door", "side", "table", "end"]) if (T0[k]) assert.ok(T0[k][0] >= 0 && T0[k][2] <= vw && T0[k][1] >= 0 && T0[k][3] <= vh, `the ${k} is on the screen: ${JSON.stringify(T0)}`);
  const hidden = await p.evaluate(() => {
    const el = document.querySelector('[data-sf-decor="home"] [data-table]'), q = el.getBoundingClientRect(), all = [...document.querySelectorAll('[data-sf-decor], [data-sf-decor] *')], was = all.map((e) => e.style.pointerEvents), out = [];
    for (const e of all) e.style.pointerEvents = "auto";
    for (let y = 0; y < 5; y++) for (let x = 0; x < 8; x++) {
      const at = document.elementFromPoint(q.left + (q.width * (x + 0.5)) / 8, q.top + (q.height * 0.72 * (y + 0.5)) / 5);
      if (!el.contains(at)) out.push(`${x},${y}: ${at && at.outerHTML.slice(0, 80)}`);
    }
    all.forEach((e, i) => { e.style.pointerEvents = was[i]; });
    let o = 1;
    for (let n = el; n && n.nodeType === 1; n = n.parentElement) o *= +getComputedStyle(n).opacity;
    return o > 0.95 ? out : [...out, `opacity ${o}`];
  });
  assert.deepEqual(hidden, [], "the table is in full view");
  assert.ok(T0.door[0] >= 24, "room outside the door");
  assert.equal(await p.evaluate(() => document.querySelectorAll("[data-sf-decor]:not([data-sf-weather])").length), 1, "one group, nothing else to stand in its way");
  return T0;
};

describe("mladenci-rs", () => {
  h.test("the night: the lamp on, the wife alone at the dough bowl; it is covered and rises", async (p) => {
    await stands(p);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="home"] [data-lamp="1"]').length), 1);
    const w = await watch(p, 25000, 'was("table", "risen")');
    assert.deepEqual(w.states("table"), ["bowl", "covered", "risen"]);
    assert.ok(w.of("wife").some((a) => a.held === "cloth"), "the cloth in her hands");
    assert.deepEqual(w.who, ["wife"]);
  }, opts({ condition: "clear-night", phase: "night", rising: true }));

  h.test("dawn: forty rounds cut with the glass, eight at a time; the tray in her hands, into the empty oven", async (p) => {
    await stands(p);
    const w = await watch(p, 35000, 'was("oven", 4)');
    assert.deepEqual(w.states("table"), ["risen", "dough0", "dough1", "dough2", "dough3", "dough4", "dough5", "clear"]);
    assert.ok(w.log.filter((e) => e.home && /^dough[1-4]$/.test(e.home.table)).every((e) => e.folk.some((a) => a.held === "glass")), "the glass in her hand as she cuts");
    assert.deepEqual(w.states("oven"), [1, 2, 3, 4], "shut and empty, open, the tray in, shut");
    for (const e of w.log) if (e.home && e.home.table === "clear" && e.home.oven < 3 && e.folk.length) {
      if (e !== w.log.find((o) => o.home && o.home.table === "clear")) assert.ok(e.folk[0].load, "the tray is on the table, in her hands or in the oven");
    }
    assert.ok(w.all.some((a) => a.load) && !w.log.some((e) => e.home && e.home.oven >= 3 && e.folk.some((a) => a.load)));
    assert.deepEqual(w.who, ["wife"]);
  }, opts({ condition: "partlycloudy", phase: "dawn" }));

  const BOTH = 'new Set(all.filter((a) => a.who === "child" && a.held === "bite" && a.frame !== 10).map((a) => a.id)).size === 2';
  h.test("the morning: honeyed row by row, then a bun each, from her hand, to two children at the door, their faces to the sun", async (p) => {
    await stands(p);
    const t = await clearTable(p), w = await watch(p, 60000, `${BOTH} && new Set(all.filter((a) => a.frame === 14 && a.who === "child").map((a) => a.id)).size === 2`);
    assert.deepEqual(w.states("table"), ["baked", "honey1", "honey2", "honey3", "honey4", "honey5", "gave1", "gave2"]);
    assert.deepEqual(w.who, ["child", "wife"]);
    assert.equal(w.ids("child").length, 2, "two children");
    for (const id of w.ids("child")) {
      const seen = w.log.map((e) => ({ kid: e.folk.find((a) => a.id === id), wife: e.folk.find((a) => a.who === "wife"), f: e.home && e.home.f })).filter((e) => e.kid);
      const i = seen.findIndex((e) => e.kid.held);
      assert.equal(seen[i].kid.held, "bun", "a whole bun");
      assert.ok(seen.slice(0, i).some((e) => e.wife && e.wife.held === "bun" && Math.abs(e.wife.x - e.kid.x) < 48 && e.f === 1), "it was in her hand, in the open doorway, beside the child");
      assert.ok(seen[i].wife && !seen[i].wife.held, "and is in the child's now");
      assert.deepEqual(seen.slice(i).map((e) => e.kid.held).filter((v, k, a) => v !== a[k - 1]), ["bun", "bite"], "eaten from");
      assert.ok(seen.some((e) => e.kid.frame === 14 && e.kid.held === "bite"), "the face to the sun, the bun in hand");
    }
    for (const a of w.of("child")) assert.ok(a.x < (t.door[0] + t.door[2]) / 2, "no child goes past the door");
  }, opts({ condition: "sunny", phase: "morning" }));

  h.test("the morning in rain: the umbrella up on the way, down on the step, up again as the child leaves", async (p) => {
    await stands(p);
    const w = await watch(p, 40000, 'all.some((a) => a.who === "child" && a.held === "bite" && a.umbrella)');
    const kid = w.of("child").filter((a) => a.id === w.ids("child")[0]);
    assert.deepEqual(kid.map((a) => a.umbrella).filter((v, i, a) => v !== a[i - 1]), [true, false, true]);
    const got = kid.findIndex((a) => a.held);
    assert.equal(kid[got].umbrella, false, "down as it takes the bun");
    assert.ok(kid.every((a) => a.frame !== 14), "no sun in the rain");
  }, opts({ condition: "rainy", phase: "morning" }));

  h.test("the morning in snow: the child comes with snow on its head, and has brushed it off before the bun", async (p) => {
    await stands(p);
    const w = await watch(p, 40000, 'all.some((a) => a.who === "child" && a.held === "bite")');
    const kid = w.of("child");
    assert.equal(kid[0].snow, true, "snow on its head on the way");
    assert.ok(kid.filter((a) => a.held).every((a) => !a.snow), "none left with the bun");
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="home"] [data-snow]').length), 1, "snow on the hood");
  }, opts({ condition: "snowy", phase: "morning", temperature: -3 }));

  h.test("the morning in a dry frost: a slip on the way, and feet stamped on the step", async (p) => {
    await stands(p);
    const w = await watch(p, 40000, 'all.some((a) => a.who === "child" && a.held === "bun")');
    const kid = w.of("child"), slip = kid.findIndex((a) => a.frame === 5), got = kid.findIndex((a) => a.held);
    assert.ok(slip > 0 && slip < got, "the slip");
    assert.ok(kid.slice(slip, got).some((a) => a.frame === 6 && a.bob), "the stamping, before the bun");
  }, opts({ condition: "sunny", phase: "morning", temperature: -8 }, { query: { demo: "home" } }));

  h.test("the morning in wind: the wife holds the door while the child has its bun; no face to the sun", async (p) => {
    await stands(p);
    const w = await watch(p, 40000, 'all.some((a) => a.who === "child" && a.held === "bite" && a.frame !== 10 && a.frame !== 8)');
    const at = w.log.filter((e) => e.folk.some((a) => a.who === "child" && a.held));
    assert.ok(at.every((e) => e.home.f === 2), "the door wide, held");
    assert.ok(at.some((e) => e.folk.some((a) => a.who === "wife" && a.frame === 13)), "her arm behind her on the door");
    assert.ok(w.of("child").every((a) => a.frame !== 14));
  }, opts({ condition: "windy", phase: "morning" }));

  // A guest and the wife, both in view, are never in one another.
  const apart = (w) => {
    const near = w.log.flatMap((e) => e.folk.filter((g) => g.who === "guest").flatMap((g) => e.folk.filter((a) => a.who === "wife" && Math.abs(a.x - g.x) < 20).map((a) => [g.x, a.x])));
    assert.deepEqual(near.slice(0, 3), [], "a guest on top of the wife");
  };
  // The afternoon, on every kind of layout: the presents seen all the way; on
  // a wide card the second guest waits clear of the first.
  const afternoon = (wide = false) => async (p) => {
    await stands(p);
    const t = await clearTable(p), w = await watch(p, 55000, 'was("mask", 7) && log[log.length - 1].folk.every((a) => a.who !== "guest")');
    assert.deepEqual(w.states("mask"), [1, 3, 7], "the plates, then the vase, then the pot");
    assert.deepEqual(w.states("table"), ["shapes"], "the sheep and the chicken");
    assert.deepEqual(w.ids("guest", (a) => a.held).length, 2, "two guests, each with a present");
    for (const [gift, thing, mask] of [["redGift", "vase", 3], ["tealGift", "pot", 7]]) {
      const chain = w.log.flatMap((e) => e.folk.filter((a) => a.held === gift || a.held === thing).map((a) => `${a.who}:${a.held}`)).filter((v, i, a) => v !== a[i - 1]);
      assert.deepEqual(chain, [`guest:${gift}`, `wife:${gift}`, `husband:${gift}`, `husband:${thing}`], "from hand to hand, and unwrapped");
      const set = w.log.findIndex((e) => e.home && e.home.mask === mask), man = w.log[set].folk.find((a) => a.who === "husband");
      assert.ok(man && Math.abs(man.x - t.side[0]) < 24, "the husband at the shelf as it is set down");
    }
    if (wide) {
      const wait = w.log.map((e) => ({ f: e.home && e.home.mask, g: e.folk.filter((a) => a.who === "guest" && a.held && a.frame === 8) })).filter((e) => e.f === 1 && e.g.length === 2);
      assert.ok(wait.length && wait.every((e) => Math.abs(e.g[0].x - e.g[1].x) >= 40), "the second waits clear of the first");
    }
    apart(w);
    for (const a of w.of("guest")) assert.ok(a.x <= (t.door[0] + t.door[2]) / 2 + 8, `no guest goes past the doorway: ${a.x} ${JSON.stringify(t)}`);
    for (const a of w.all) if (a.who !== "guest" || a.frame === 8) assert.ok(Math.abs(a.y - t.table[3]) <= 6, `feet level with the table's: ${JSON.stringify([a, t])}`);
  };
  h.test("the afternoon: two guests with wrapped presents, the husband sets a vase and a pot on the shelf", afternoon(true), opts({ condition: "sunny", phase: "afternoon" }));
  h.test("the afternoon on wide cards", afternoon(true), opts({ condition: "sunny", phase: "afternoon" }, { query: { demo: "outside" } }));
  h.test("the afternoon on a 360 px phone", afternoon(), opts({ condition: "sunny", phase: "afternoon" }, { query: { demo: "home" }, viewport: { width: 360, height: 800 } }));
  h.test("the afternoon on a phone with nothing but two small tiles side by side", afternoon(), opts({ condition: "sunny", phase: "afternoon" }, { query: { stack: "0", cols: "2" }, viewport: { width: 390, height: 800 } }));

  h.test("the afternoon in rain: the guest who waits keeps the umbrella up until served", async (p) => {
    await stands(p);
    const w = await watch(p, 45000, 'was("mask", 3) && all.some((a) => a.who === "wife" && a.held === "tealGift")');
    const second = w.of("guest").filter((a) => a.id === w.ids("guest", (g) => g.held === "tealGift")[0]);
    const vase = w.log.findIndex((e) => e.home && e.home.mask === 3), then = w.log[vase].folk.find((a) => a.who === "guest");
    assert.ok(then && then.id === second[0].id && then.umbrella, "still up while the first present is set down");
    assert.equal(second[second.length - 1].umbrella, false, "down as he is served");
  }, opts({ condition: "rainy", phase: "afternoon" }));

  h.test("the night: the kitchen stays whole as the dough rises and as the scene starts again; the cloth fades into her hands", async (p) => {
    await stands(p);
    const out = await frames(p, 60000, 'out.some((f) => f.table.some(([n]) => n === "risen")) && out.at(-1).table.length === 1 && out.at(-1).table[0][0] === "bowl"');
    solid(out, [["covered", "risen"], ["risen", "bowl"]]);
    const [cloth] = inHand(out, "cloth");
    assert.ok(cloth && comes(cloth), `the cloth fades in: ${cloth && cloth.slice(0, 5)}`);
  }, opts({ condition: "clear-night", phase: "night", rising: true }, phone));

  h.test("dawn: the kitchen stays whole as the dough is rolled out; the glass fades in and out of her hand", async (p) => {
    await stands(p);
    const out = await frames(p, 40000, 'out.some((f) => f.table.some(([n]) => n === "clear"))');
    solid(out, [["risen", "dough0"]]);
    const glass = inHand(out, "glass");
    assert.equal(glass.length, 1);
    assert.ok(comes(glass[0]) && goes(glass[0]), `${glass[0].filter(half).length} frames half there`);
  }, opts({ condition: "partlycloudy", phase: "dawn" }, phone));

  h.test("the morning: one brush for all five rows, faded in and out of her hand", async (p) => {
    await stands(p);
    const out = await frames(p, 40000, 'out.some((f) => f.table.some(([n]) => n === "gave1"))');
    const brush = inHand(out, "brush");
    assert.equal(brush.length, 1, "one brush");
    assert.ok(comes(brush[0]), "it comes softly");
    assert.ok(goes(brush[0]), "and goes softly");
  }, opts({ condition: "sunny", phase: "morning", temperature: -6 }, phone));

  h.test("the afternoon in rain on a phone: no guest walks into the wife in the doorway", async (p) => {
    await stands(p);
    const w = await watch(p, 55000, 'was("mask", 7) && log[log.length - 1].folk.every((a) => a.who !== "guest")');
    apart(w);
  }, opts({ condition: "rainy", phase: "afternoon" }, phone));

  // Nobody at home alone stands before the table or the shelf.
  const beside = (w, t) => { for (const a of w.all) assert.ok(a.x - 14 >= t.side[2] - 4 && a.x + 14 <= t.table[0] + 4, `between the shelf and the table: ${JSON.stringify([a, t])}`); };
  h.test("dusk: the presents stand on the shelf as the afternoon left them; the couple beside each other look, she takes the vase down and sets it back turned", async (p) => {
    await stands(p);
    const t = await things(p), w = await watch(p, 30000, 'was("mask", 15) && all.some((a) => a.who === "husband" && a.frame === 6)');
    assert.deepEqual(w.states("mask"), [7, 5, 15], "the vase off the shelf, and back turned");
    assert.deepEqual(w.states("table"), ["few7"]);
    assert.deepEqual(w.who, ["husband", "wife"]);
    assert.ok(w.log.filter((e) => e.home && e.home.mask === 5).some((e) => e.folk.some((a) => a.who === "wife" && a.held === "vase")), "in her hands meanwhile");
    assert.ok(w.all.every((a) => !a.held || (a.who === "wife" && a.held === "vase")), "nothing else in their hands");
    beside(w, t);
  }, opts({ condition: "cloudy", phase: "dusk" }));

  const evening = async (p) => {
    await stands(p);
    const t = await things(p), w = await watch(p, 25000, 'all.some((a) => a.who === "husband" && a.held === "bite")');
    assert.deepEqual(w.states("table"), ["few3", "few2"]);
    assert.deepEqual(w.states("mask"), [15]);
    assert.deepEqual(w.all.filter((a) => a.held).map((a) => `${a.who}:${a.held}`).filter((v, i, a) => v !== a[i - 1]), ["wife:bun", "husband:bun", "husband:bite"]);
    beside(w, t);
  };
  h.test("the evening: the full shelf, one of the last buns from her to him, and he eats it, the others in view", evening, opts({ condition: "clear-night", phase: "night", rising: false }));
  h.test("the evening on a 360 px phone", evening, opts({ condition: "clear-night", phase: "night", rising: false }, { query: { demo: "home" }, viewport: { width: 360, height: 800 } }));

  // The forty in full view and the bun handed over, on other layouts.
  const morning = (vw) => async (p) => {
    await stands(p);
    const t = await clearTable(p), w = await watch(p, 45000, 'was("table", "honey5") && all.some((a) => a.who === "child" && a.held === "bun")');
    const kid = w.of("child");
    assert.ok(kid.some((a) => a.held === "bun"), "a child has a bun");
    for (const a of kid) assert.ok(a.x < (t.door[0] + t.door[2]) / 2 && a.x > 0 && a.r <= vw, `the child outside the door and on the screen: ${a.x}`);
  };
  h.test("the morning on a phone: the table, the door and the child fit one screen", morning(390), opts({ condition: "sunny", phase: "morning" }, { viewport: { width: 390, height: 800 } }));
  h.test("the morning with three columns of small cards and a stack: the whole table in full view", morning(1280), opts({ condition: "sunny", phase: "morning" }, { query: { cols: "3" } }));

  h.test("with no card to walk on the people pass along the bottom", async (p) => {
    const w = await watch(p, 30000, 'all.some((a) => a.who === "child" && a.held === "bun") && all.some((a) => a.who === "wife")');
    assert.deepEqual(w.who, ["child", "wife"]);
    const vh = await p.evaluate(() => innerHeight);
    assert.ok(w.all.every((a) => a.y >= vh - 4), "at the bottom edge");
  }, { ...opts({ condition: "sunny", phase: "morning" }), query: { tiles: "0", stack: "0" } });

  h.test("on its real date: 22 March 2027 plays", async (p) => {
    await until(p, () => T.decor("home").length === 1, null, 30000);
    assert.deepEqual(await p.evaluate(() => { const c = sfTest.SHOW.run.ctx(); return [c.season, c.part]; }), [ID, "day"]);
  }, { mode: "window", cfg: { ...only(ID), preview: { date: "2027-03-22", condition: "sunny", phase: "morning" } }, timeout: 90000 });
});

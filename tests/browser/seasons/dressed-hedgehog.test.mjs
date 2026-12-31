// The overdressed hedgehog on the mock dashboard: what it picks up, in which
// order and where; the rare ending; the weather turning. Scrolling, dialogs
// and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "clear-night", phase: "dusk", temperature: 18 };
const cfg = { ...only("dressed-hedgehog"), preview: FINE };
const F = { LOOK: 6 };

// Notes what sticks, in which order, and what still lies on the card.
const note = (p) => p.evaluate(() => {
  const log = (window.sfNote = { stuck: [], lying: 0 });
  const timer = setInterval(() => {
    const box = document.querySelector("#skyfolk-show [data-skit]");
    if (!box) { if (log.seen) clearInterval(timer); return; }
    log.seen = true;
    for (const i of box.querySelectorAll("[data-stuck]")) if (!log.stuck.includes(i.dataset.stuck)) log.stuck.push(i.dataset.stuck);
    log.lying = Math.max(log.lying, box.querySelectorAll("[data-thing]").length);
  }, 30);
});
const noted = (p) => p.evaluate(() => window.sfNote);

describe("dressed-hedgehog", () => {
  h.test("leaves, then a cherry, then a sock stick to it; it looks out and leaves at the far end", async (p) => {
    await note(p);
    const act = await watchAct(p), g = act.actors.hedgehog, n = await noted(p);
    assert.equal(n.lying, 3, "a heap, a cherry and a sock lie there");
    assert.deepEqual(n.stuck, ["orange", "yellow", "green", "cherry", "sock", "drape"]);
    assert.ok(g.some((s) => s.f === F.LOOK), "it looks at you");
    assert.ok(!act.actors.sock, "no second sock");
    assert.ok(Math.abs(g[g.length - 1].x - g[0].x) > act.r - act.l - 10, "in at one end, out at the other");
    assert.ok(g.every((s) => s.b <= act.y + 3), "never below the edge");
    assert.ok(act.ms < 27000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while the other sock comes inching after it, and follows it out", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.hedgehog, s = act.actors.sock;
    const way = Math.sign(g[g.length - 1].x - g[0].x), last = s[s.length - 1];
    assert.ok(s.some((q) => q.f === 3), "it looks up");
    assert.ok((last.x - s[0].x) * way > (act.r - act.l) * 0.8, "out the same way");
    const look = s.find((q) => q.f === 3), then = g.find((q) => q.t >= look.t);
    assert.ok((then.x - look.x) * way > 10, "behind it, looking up at its back");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: it shuffles off, still dressed", async (p) => {
    await note(p);
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 6000 }), g = act.actors.hedgehog;
    assert.ok(act.left < 7000, `${act.left} ms`);
    assert.ok((await noted(p)).stuck.includes("orange"), "dressed by then");
    assert.ok(Math.abs(g[g.length - 1].x - g[0].x) > act.r - act.l - 10, "it walks off");
  }, { mode: "window", cfg, timeout: 90000 });
});

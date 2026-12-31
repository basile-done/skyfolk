// The tortoise with a skateboard on the mock dashboard: it stops in front of
// the board, climbs on and shoots off; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "sunny", phase: "afternoon", temperature: 25 };
const cfg = { ...only("skateboard-tortoise"), preview: FINE };
const F = { HALF: 5, SHUT: 6, ONE: 7, TWO: 8, FAST: 9, BRAKE: 10 };
// It starts to rain once the tortoise, well inside the stretch, shows frame f after frame `after`.
const turnAt = (p, f, after = f) => p.evaluate(({ f, after, to }) => {
  let seen = false;
  const timer = setInterval(() => {
    const a = document.querySelector('[data-sf-actor="tortoise"]'), img = a && a.querySelector("img.st");
    if (!img) return;
    const now = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth), q = a.getBoundingClientRect(), b = a.closest("[data-skit]").getBoundingClientRect();
    seen ||= now === after;
    if (!seen || now !== f || q.left < b.left || q.right > b.right) return;
    clearInterval(timer);
    wb.setPreview(to);
  }, 30);
}, { f, after, to: { ...FINE, condition: "rainy" } });

describe("skateboard-tortoise", () => {
  h.test("it looks at the board, puts one foot on, then the other, and shoots out at the far end", async (p) => {
    const act = await watchAct(p), g = act.actors.tortoise, board = act.actors.skateboard;
    const at = (f) => g.findIndex((s) => s.f === f);
    assert.ok(at(F.SHUT) > 0 && at(F.SHUT) < at(F.ONE) && at(F.ONE) < at(F.TWO) && at(F.TWO) < at(F.FAST), "blink, one foot, the other, then fast");
    const stare = g[at(F.ONE)].t - g.find((s, i) => i && Math.abs(s.x - g[at(F.SHUT)].x) < 1).t;
    assert.ok(stare >= 2800, `it thinks: ${stare} ms`);
    assert.ok(Math.abs(board[0].x - g[at(F.SHUT)].x) >= 48, "it looks from in front of the board, not from inside it");
    const fast = g[at(F.FAST)];
    assert.ok(fast.b < act.y - 3, "on the board, above the edge");
    assert.ok(Math.abs(fast.x - board[0].x) < 8, "standing on it");
    const d = Math.sign(board[0].x - g[0].x), last = g[g.length - 1], end = board[board.length - 1];
    assert.ok((last.x - (d > 0 ? act.r : act.l)) * d > 0 && (end.x - (d > 0 ? act.r : act.l)) * d > 0, "both out at the far end");
    assert.ok(act.ms < 25000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while it comes back in at that end, backwards, and rolls the whole way", async (p) => {
    const act = await watchAct(p, { rare: true }), g = act.actors.tortoise;
    const d = Math.sign(act.actors.skateboard[0].x - g[0].x), far = d > 0 ? act.r : act.l;
    const out = g.findIndex((s) => (s.x - far) * d > 0);
    assert.ok(out > 0, "out first");
    const last = g[g.length - 1];
    assert.ok((last.x - (d > 0 ? act.l : act.r)) * d < 0, "right across and out at the end it came from");
    assert.ok(g.slice(out).every((s) => s.f !== F.FAST || (s.x - far) * d > -40), "calm on the way back");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns while it rolls: it brakes with one foot and walks off", async (p) => {
    await turnAt(p, F.HALF, F.FAST);
    const act = await watchAct(p, { rare: true }), g = act.actors.tortoise, foot = g.find((s) => s.f === F.BRAKE);
    assert.ok(foot, "one foot down");
    assert.ok(foot.x > act.l && foot.x < act.r, "where it is seen");
    assert.ok(act.ms - foot.t < 4000, `${act.ms - foot.t} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns while it shoots off: once out, it stays out", async (p) => {
    await turnAt(p, F.FAST);
    const act = await watchAct(p), g = act.actors.tortoise, d = Math.sign(act.actors.skateboard[0].x - g[0].x), far = d > 0 ? act.r : act.l;
    const out = g.findIndex((s) => (s.x - far) * d > 0);
    assert.ok(out > 0 && g.slice(out).every((s) => (s.x - far) * d > 0), "it does not come back in");
    assert.ok(g.every((s) => s.f !== F.BRAKE), "no braking where nobody sees it");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns while it plods: it is gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" } });
    assert.ok(act.left < 4500, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});

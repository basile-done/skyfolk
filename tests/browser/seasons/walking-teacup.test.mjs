// The two teacups on the mock dashboard: they bump, bow and pass; the rare
// ending; the weather turning. Scrolling, dialogs, teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const STORM = { date: "2026-07-01", condition: "pouring", phase: "afternoon", temperature: 18 };
const cfg = { ...only("walking-teacup"), preview: STORM };
const F = { BOW: 5, PEEK: 6 };

describe("walking-teacup", () => {
  h.test("they come from both ends, meet, bow twice, one leaps over the other, and each leaves at the other end", async (p) => {
    const act = await watchAct(p), a = act.actors["walking-teacup"], b = act.actors["second-teacup"];
    assert.ok(Math.sign(a[0].x - b[0].x) === -Math.sign(a[a.length - 1].x - b[b.length - 1].x), "they changed sides");
    assert.ok(Math.abs(a[a.length - 1].x - a[0].x) > act.r - act.l - 10, "in at one end, out at the other");
    const gap = a.map((s, i) => (b[i] ? Math.abs(s.x - b[i].x) : 999));
    const bump = gap.findIndex((g) => g < 40), bow = a.findIndex((s) => s.f === F.BOW);
    assert.ok(bump >= 0 && bow > bump, "a bump, then a bow");
    assert.ok(a.filter((s, i) => s.f === F.BOW && (!a[i - 1] || a[i - 1].f !== F.BOW)).length === 2, "two bows");
    assert.ok(a.every((s) => s.f !== F.PEEK), "no mouse to be seen");
    const up = (s) => a[0].b - s.b, side = Math.sign(a[0].x - b[0].x), pass = a.findIndex((s, i) => b[i] && Math.sign(s.x - b[i].x) === -side);
    const both = a.findIndex((s, i) => b[i] && up(s) > 12 && up(b[i]) > 12);
    assert.ok(both > bow && both < pass, "both hop at once between the bows");
    assert.ok(up(b[pass]) > 28 && up(a[pass]) < 2, `one leaps over the other: ${up(b[pass])}`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while one hops on the other and they leave stacked", async (p) => {
    const act = await watchAct(p, { rare: true }), a = act.actors["walking-teacup"], b = act.actors["second-teacup"];
    const la = a[a.length - 1], lb = b[b.length - 1];
    assert.ok(Math.abs(la.x - lb.x) < 8 && la.b - lb.b > 15, `on top: ${la.x - lb.x}, ${la.b - lb.b}`);
    assert.ok(a.every((s) => s.f !== F.BOW), "no apology");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the storm passes: a mouse looks out, and they are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...STORM, condition: "sunny" } });
    assert.ok(act.actors["walking-teacup"].some((s) => s.f === F.PEEK), "a mouse looks out");
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});

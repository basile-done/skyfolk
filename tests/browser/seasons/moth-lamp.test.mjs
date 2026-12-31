// The porch lamp on the mock dashboard: the moth comes with a flower, the
// lamp bows, they dance, it leaves; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const FINE = { date: "2026-07-01", condition: "cloudy", phase: "night", temperature: 18 };
const cfg = { ...only("moth-lamp"), preview: FINE };
const L = { BOW: 3, SWAY: 5, SWAY2: 6, HIDE: 8 }, M = { PREEN: 4, OFFER: 6 };
const firstAt = (a, ...frames) => { const s = a.find((q) => frames.includes(q.f)); assert.ok(s, `frame ${frames}`); return s.t; };

describe("moth-lamp", () => {
  h.test("the moth preens and offers its flower, the lamp bows, they dance, the moth leaves and the lamp sinks", async (p) => {
    const act = await watchAct(p), { lamp, moth, rival } = act.actors;
    assert.ok(!rival, "one moth only");
    const order = [firstAt(moth, M.PREEN, M.PREEN + 1), firstAt(moth, M.OFFER, M.OFFER + 1), firstAt(lamp, L.BOW), firstAt(lamp, L.SWAY), firstAt(lamp, L.SWAY2)];
    assert.deepEqual(order, [...order].sort((a, b) => a - b));
    const offer = moth.find((s) => s.f === M.OFFER), apart = Math.abs(offer.x - lamp[0].x);
    assert.ok(apart > 40 && apart < 52, `beside the lamp, not in it: ${apart}`);
    const t0 = firstAt(lamp, L.SWAY), t1 = lamp.filter((s) => s.f === L.SWAY || s.f === L.SWAY2).pop().t, dance = moth.filter((s) => s.t >= t0 && s.t <= t1);
    let over = 0, was = false;
    for (const s of dance) { const up = s.b < act.y - 28; if (up && !was) over++; was = up; }
    assert.equal(over, 2, "twice round the lamp");
    const xs = dance.map((s) => s.x - lamp[0].x);
    assert.ok(Math.min(...xs) < -30 && Math.max(...xs) > 30, "on both sides of it");
    assert.ok([...lamp, ...moth].every((s) => s.b > act.y - 60), "nothing rises high");
    assert.ok(act.marks >= 5, "hearts and notes");
    assert.equal(lamp[lamp.length - 1].up < 8, true, "the lamp sinks away");
    const last = moth[moth.length - 1];
    assert.ok(last.x > act.r || last.x < act.l, "gone past the end");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while a second moth comes, and the lamp pulls its shade down", async (p) => {
    const act = await watchAct(p, { rare: true }), { lamp, moth, rival } = act.actors;
    assert.ok(rival, "a second moth");
    assert.ok(!lamp.some((s) => s.f === L.SWAY || s.f === L.SWAY2), "no dance");
    assert.ok(firstAt(lamp, L.HIDE) > firstAt(moth, M.OFFER, M.OFFER + 1));
    assert.equal(lamp.filter((s) => s.up > 8).pop().f, L.HIDE, "and it stays down");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns in the middle: the moth flies off and the lamp goes down", async (p) => {
    const act = await watchAct(p, { stop: { ...FINE, condition: "rainy" }, after: 7000 });
    assert.ok(act.left < 6000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});

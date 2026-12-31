// The lighthouse snail on the mock dashboard: the line of followers, the look
// back, the rare meeting; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DUSK = { date: "2026-07-01", condition: "fog", phase: "dusk", temperature: 18 };
const cfg = { ...only("lighthouse-snail"), preview: DUSK };
const BACK = 3;

describe("lighthouse-snail", () => {
  h.test("in one line across the card; the snail stops and looks back and they all wait", async (p) => {
    const act = await watchAct(p), { "lighthouse-snail": s, moth, beetle, "paper-boat": boat } = act.actors;
    const d = Math.sign(s[s.length - 1].x - s[0].x);
    const look = s.filter((v) => v.f === BACK);
    assert.ok(look.length > 10, "it looks back");
    const t = look[Math.floor(look.length / 2)].t, when = (l) => l.find((v) => v.t >= t);
    for (const [a, b] of [[s, moth], [moth, beetle], [beetle, boat]]) assert.ok((when(a).x - when(b).x) * d > 15, "snail, moth, beetle, boat");
    for (const l of [s, moth, beetle, boat]) assert.ok(Math.abs(l.find((v) => v.t >= t + 500).x - when(l).x) < 1, "everyone waits");
    for (const l of [s, moth, beetle, boat]) assert.ok((l[l.length - 1].x - l[0].x) * d > act.r - act.l, "in at one end, out at the other");
    assert.ok(Object.values(act.actors).flat().every((v) => v.b <= act.y + 3 && act.y - v.b < 60), "on the edge or low above it");
    assert.ok(act.ms < 26000, `${act.ms} ms`);
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while another lighthouse comes the other way and they stop nose to nose", async (p) => {
    const act = await watchAct(p, { rare: true }), s = act.actors["lighthouse-snail"], o = act.actors["lighthouse-snail-blue"];
    assert.ok(o, "the blue one comes");
    const a = s[s.length - 1].x, b = o[o.length - 1].x;
    assert.ok(Math.abs(Math.abs(a - b) - 48) < 3, `nose to nose: ${Math.abs(a - b)}`);
    assert.ok(Math.sign(o[o.length - 1].x - o[0].x) !== Math.sign(a - s[0].x), "from the other end");
    assert.ok(act.actors.beetle.some((v) => v.f === 4), "the beetle looks over");
    assert.ok(Math.abs(act.actors.moth.at(-1).x - b) < 24, "the moth ends at the blue light");
    assert.ok(a > act.l && a < act.r && b > act.l && b < act.r, "neither gives way");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: they walk on in the dark and are gone soon", async (p) => {
    const act = await watchAct(p, { stop: { ...DUSK, condition: "rainy" }, after: 3000 });
    assert.ok(act.left > 1000 && act.left < 4000, `${act.left} ms`);
  }, { mode: "window", cfg, timeout: 90000 });
});

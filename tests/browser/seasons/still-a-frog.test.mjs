// Still a frog on the mock dashboard: the frog waits, the snail kisses it and
// leaves with the crown; the rare ending; the weather turning.
// Scrolling, dialogs and teardown: the conformance suite.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { only, watchAct } from "../lib/helpers.mjs";

const h = harness();
const DUSK = { date: "2026-07-01", condition: "rainy", phase: "dusk", temperature: 18 };
const cfg = { ...only("still-a-frog"), preview: DUSK };
const F = { SIT: 0, SHUT: 1, PEEK: 2, LEAP: 3, HANDS: 4, HANDS2: 5 };
const KISS = 4;

// Who wears a crown, noted while the act is watched.
const crowns = (p) => p.evaluate(() => {
  const seen = (window.__crowns = []), t0 = performance.now();
  setInterval(() => {
    const worn = [...document.querySelectorAll('#skyfolk-show [data-skit] [data-sf-actor]')]
      .filter((a) => { const c = a.querySelector('[data-look="crown"]'); return c && getComputedStyle(c).visibility !== "hidden"; })
      .map((a) => a.dataset.sfActor);
    seen.push({ t: performance.now() - t0, worn: worn.join() });
  }, 60);
});
const changes = (p) => p.evaluate(() => window.__crowns.map((s) => s.worn).filter((w, i, a) => w && w !== a[i - 1]));

describe("still-a-frog", () => {
  h.test("the frog hops in and waits, the snail kisses it, takes the crown and goes", async (p) => {
    await crowns(p);
    const act = await watchAct(p), f = act.actors.frog, s = act.actors.snail;
    const at = (frame) => f.find((q) => q.f === frame);
    assert.ok(f[0].x < act.l || f[0].x > act.r, "it comes in from an end");
    assert.ok(at(F.LEAP).t < at(F.SHUT).t, "it hops in, then closes its eyes");
    assert.ok(at(F.SHUT).t < at(F.PEEK).t, "it waits, and peeks");
    assert.ok(f.some((q) => q.f === F.SHUT && q.t > at(F.PEEK).t), "and closes the eye again");
    const kiss = s.find((q) => q.f === KISS), hands = at(F.HANDS);
    assert.ok(kiss && hands && at(F.PEEK).t < kiss.t && kiss.t < hands.t, "the kiss, then it looks at its hands");
    const frogX = f.find((q) => q.t >= kiss.t).x, dir = Math.sign(s[0].x - frogX);
    assert.equal(dir, -Math.sign(f[0].x - frogX), "the snail comes from the other end");
    assert.ok(Math.abs(kiss.x - frogX) > 20, "in front of it, not inside it");
    assert.ok(act.marks >= 1, "the crown is seen in the air");
    assert.deepEqual(await changes(p), ["frog", "snail"], "the crown moves to the snail");
    const end = s[s.length - 1];
    assert.ok(end.x > act.r || end.x < act.l, "the snail goes on, past the end");
    assert.ok(!act.actors.frog.some((q) => q.b > act.y + 3), "never below the edge");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("once in a while another frog with a crown is waiting at the other end", async (p) => {
    await crowns(p);
    const act = await watchAct(p, { rare: true });
    assert.deepEqual(await changes(p), ["frog", "snail", "frog"], "the second frog wears one");
    const all = act.actors.frog, one = all[0], frames = new Set(all.map((q) => q.f));
    assert.ok(one && frames.has(F.SHUT) && frames.has(F.SIT), "eyes closed, then open");
    const late = all.filter((q) => q.t > act.ms - 500);
    assert.ok(late.every((q) => q.x > act.r - 40 || q.x < act.l + 40), "both hop off, each its way");
  }, { mode: "window", cfg, timeout: 90000 });

  h.test("the weather turns: the frog hops off, crown and all", async (p) => {
    await crowns(p);
    const act = await watchAct(p, { stop: { ...DUSK, condition: "sunny" }, after: 4000 });
    assert.ok(act.left < 5000, `${act.left} ms`);
    assert.ok(!(await changes(p)).includes("snail"), "the crown stays on the frog");
    const last = act.actors.frog[act.actors.frog.length - 1];
    assert.ok(last.x < act.l + 30 || last.x > act.r - 30, "gone at an end");
  }, { mode: "window", cfg, timeout: 90000 });
});

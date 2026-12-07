// A dashboard left open: the date and the weather change under the page,
// with no reload, and the scheduler's next look picks up the new show
// (Playwright's fake clock runs through solar midnight and the pauses).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { only } from "./lib/helpers.mjs";

const h = harness();
const CLOUDY = { state: "cloudy", attributes: { temperature: 3 } };
const run = (p) => p.evaluate(() => (sfTest.SHOW.run ? { id: sfTest.SHOW.run.pick.id, part: sfTest.SHOW.run.pick.part, stage: !!T.stage() } : null));

describe("an open dashboard", () => {
  // The date changes at solar midnight (sun.sun's next_midnight), not at the
  // clock's: the mock puts it `solar` minutes from the clock's midnight.
  h.test("solar midnight after the clock's (00:40) into Christmas's lead-up: nothing at 00:10; the next look after 00:40 starts the show", async (p) => {
    await p.clock.runFor(3000);
    assert.equal(await run(p), null, "20 Dec: nothing");
    await p.clock.runFor(12 * 60000); // past the clock's midnight (00:10:30), several looks
    assert.equal(await run(p), null, "00:10 on 21 Dec is still the night of the 20th");
    await p.clock.runFor(27 * 60000); // 00:37:30
    assert.equal(await run(p), null, "00:37: still the 20th");
    await p.clock.runFor(7 * 60000); // past solar midnight and the next look (every 3 min)
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "lead", stage: true });
  }, { clock: "2026-12-20T23:58:30", mode: "window", cfg: only("craciun-ro"), wx: CLOUDY, query: { solar: "40" }, timeout: 180000 });

  h.test("solar midnight before the clock's (23:30) into Christmas's lead-up: the show starts on the clock's 20 Dec", async (p) => {
    await p.clock.runFor(3000);
    assert.equal(await run(p), null, "23:20 on 20 Dec: nothing");
    await p.clock.runFor(14 * 60000); // past solar midnight and the next look
    assert.deepEqual(await run(p), { id: "craciun-ro", part: "lead", stage: true });
    assert.equal(await p.evaluate(() => new Date().getDate()), 20, "the clock still says 20 Dec");
  }, { clock: "2026-12-20T23:20:00", mode: "window", cfg: only("craciun-ro"), wx: CLOUDY, query: { solar: "-30" } });

  h.test("snow starts: snow caps at once, the snowman soon after; snow stops: it melts away", async (p) => {
    await p.clock.runFor(3000);
    assert.equal(await run(p), null, "cloudy: nothing");
    assert.equal(await p.evaluate(() => !!T.capsEl()), false);
    await p.evaluate(() => mock.setWeather("snowy", { temperature: -2 }));
    await p.clock.runFor(2500); // an idle card looks again at once (not after the 3 min pause)
    assert.deepEqual(await run(p), { id: "snowman", part: "day", stage: true });
    assert.equal(await p.evaluate(() => !!T.capsEl()), true);
    await p.evaluate(() => mock.setWeather("cloudy", { temperature: 3 }));
    await p.clock.runFor(60000);
    assert.equal(await run(p), null, "the window ends when the snow stops");
  }, { clock: "2026-11-28T12:00:00", mode: "window", cfg: only("snowman"), wx: CLOUDY });
});

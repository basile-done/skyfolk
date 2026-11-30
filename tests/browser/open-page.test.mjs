// A dashboard left open: the date and the weather change under the page,
// with no reload, and the scheduler's next look picks up the new show
// (Playwright's fake clock runs through midnight and the pauses).
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { only } from "./lib/helpers.mjs";

const h = harness();
const CLOUDY = { state: "cloudy", attributes: { temperature: 3 } };
const run = (p) => p.evaluate(() => (sfTest.SHOW.run ? { id: sfTest.SHOW.run.pick.id, part: sfTest.SHOW.run.pick.part, stage: !!T.stage() } : null));

describe("an open dashboard", () => {
  h.test("midnight into Christmas's lead-up: the next look starts the show", async (p) => {
    await p.clock.runFor(3000);
    assert.equal(await run(p), null, "20 Dec: nothing");
    await p.clock.runFor(4 * 60000); // past midnight and the next look (every 3 min)
    assert.deepEqual(await run(p), { id: "christmas", part: "lead", stage: true });
  }, { clock: "2026-12-20T23:58:30", mode: "window", cfg: only("christmas"), wx: CLOUDY });

  h.test("snow starts: snow caps at once, the snowman at the next look; snow stops: it melts away", async (p) => {
    await p.clock.runFor(3000);
    assert.equal(await run(p), null, "cloudy: nothing");
    assert.equal(await p.evaluate(() => !!T.capsEl()), false);
    await p.evaluate(() => mock.setWeather("snowy", { temperature: -2 }));
    await p.clock.runFor(4 * 60000);
    assert.deepEqual(await run(p), { id: "snowman", part: "day", stage: true });
    assert.equal(await p.evaluate(() => !!T.capsEl()), true);
    await p.evaluate(() => mock.setWeather("cloudy", { temperature: 3 }));
    await p.clock.runFor(60000);
    assert.equal(await run(p), null, "the window ends when the snow stops");
  }, { clock: "2026-11-28T12:00:00", mode: "window", cfg: only("snowman"), wx: CLOUDY });
});

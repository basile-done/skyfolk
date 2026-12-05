// The "what's on today" card in a browser (docs/DECISIONS.md): placed on the
// mock dashboard next to the Skyfolk card, it renders its one line, fetches
// only its own file from the card's folder, opens its explanation on a tap
// (a dialog in the top layer, card-tied things hidden while it is open) with
// the five phases and what each show is about, closes, and touches no
// storage. With reduced motion it says so. With no country chosen it invites
// the user to pick one. (Its editor, which saves into the Skyfolk card, is
// tested on the mock editor page: editor.test.mjs.)
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "./lib/browser.mjs";
import { until } from "./lib/helpers.mjs";

const h = harness();
// 6 December 2026, Moș Nicolae's day, in the afternoon.
const DAY6 = { clock: "2026-12-06T14:00:00" };

// Place the today card on the view, as Home Assistant would; → the requests
// made from then on (p.reqs).
async function place(p) {
  p.reqs = [];
  p.on("request", (r) => p.reqs.push(r.url()));
  await p.evaluate(() => {
    const tag = window.sfTest.names.todayTag, c = document.createElement(tag);
    c.setConfig({ type: `custom:${tag}` });
    c.hass = window.mock.hass;
    const hc = document.createElement("hui-card");
    hc.appendChild(c);
    window.mock.wb.parentElement.after(hc);
    window.today = c;
  });
  await until(p, () => !!(window.today.shadowRoot && window.today.shadowRoot.querySelector("ha-card .s") && window.today.shadowRoot.querySelector("ha-card .s").textContent));
}

describe("the \"what's on today\" card", () => {
  h.test("renders its one line, fetches only its own file, opens on a tap with the five phases, hides card-tied things while open, stores nothing", async (p) => {
    await place(p);
    const face = await p.evaluate(() => [".t", ".s"].map((s) => window.today.shadowRoot.querySelector(s).textContent));
    assert.deepEqual(face, ["What's on today", "Moș Nicolae · the day"]);
    assert.deepEqual(p.reqs.map((u) => new URL(u).pathname + new URL(u).search), ["/tests/.build/skyfolk-today.js?v=test"], "its own file, from the card's folder, once");
    await p.evaluate((s) => window.today.shadowRoot.querySelector(s).click(), "ha-card");
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
    const got = await p.evaluate(() => {
      const r = window.today.shadowRoot;
      return {
        phases: [...r.querySelectorAll("section")].map((s) => s.dataset.phase),
        now: [...r.querySelectorAll("h3.now")].map((x) => x.textContent),
        first: r.querySelector('section[data-phase="dawn"] p').textContent,
        date: r.querySelector(".date").textContent,
        about: [r.querySelector(".ab h3").textContent, ...[...r.querySelectorAll(".ab p")].map((x) => x.textContent)],
        dialog: window.sfTest.DIALOG.open,
        modal: r.querySelector("dialog").matches(":modal"),
      };
    });
    assert.deepEqual(got.phases, ["dawn", "morning", "afternoon", "dusk", "night"]);
    assert.equal(got.now.length, 1, "the phase now is marked");
    assert.equal(got.first, "Moș Nicolae: the day itself.");
    assert.match(got.date, /6/);
    assert.equal(got.about[0], "About today");
    assert.ok(got.about.some((x) => /^Moș Nicolae\. On the night before 6 December, Romanian children polish their boots/.test(x)), "each show says what it is");
    assert.equal(got.dialog, true, "card-tied things hide while it is open (DIALOG)");
    assert.equal(got.modal, true);
    await p.evaluate(() => window.today.shadowRoot.querySelector(".foot button").click());
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open && !window.sfTest.DIALOG.open);
    assert.deepEqual(p.reqs.filter((u) => !/skyfolk-today\.js\?v=test$/.test(u)), [], "no other request");
    assert.deepEqual(await p.evaluate(() => window.__S), [], "no storage");
  }, DAY6);

  h.test("with reduced motion it renders and says that no shows play on this device; Escape closes it", async (p) => {
    await place(p);
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
    const body = await p.evaluate(() => window.today.shadowRoot.querySelector(".body").textContent);
    assert.match(body, /reduced motion/);
    await p.keyboard.press("Escape");
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open && !window.sfTest.DIALOG.open);
    assert.deepEqual(await p.evaluate(() => window.__S), [], "no storage");
  }, { ...DAY6, reduced: true });

  h.test("no country chosen: the line and the dialog invite the user to pick one in the editor", async (p) => {
    await place(p);
    assert.equal(await p.evaluate(() => window.today.shadowRoot.querySelector(".s").textContent), "No country chosen: edit this card to pick one");
    await p.evaluate(() => window.today.shadowRoot.querySelector("ha-card").click());
    await until(p, () => window.today.shadowRoot.querySelector("dialog").open);
    assert.match(await p.evaluate(() => window.today.shadowRoot.querySelector(".body").textContent), /No country is chosen, so no holiday plays.*add a country under Shows\./);
    await p.keyboard.press("Escape");
    await until(p, () => !window.today.shadowRoot.querySelector("dialog").open);
  }, { ...DAY6, cfg: { shows: { cultures: [] } } });
});

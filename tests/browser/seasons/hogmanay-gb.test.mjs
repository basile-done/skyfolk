// Hogmanay on the mock dashboard: one test for each line of the scenario's
// review links, and a scene stopped halfway. Dialogs and teardown: the
// conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { only } from "../lib/helpers.mjs";

const h = harness();
const ID = "hogmanay-gb";
const DATES = { 29: ["lead:0", "2027-12-29"], 31: ["day:0", "2027-12-31"], 1: ["day:1", "2028-01-01"] };
const cfg = (day, wx = {}) => ({ ...only(ID), breaks: false, seasonal_preview: `${ID}:${DATES[day][0]}`, preview: { date: DATES[day][1], temperature: 4, condition: "sunny", ...wx } });
const NIGHT = { phase: "night", condition: "clear-night", rising: false }, SMALL = { ...NIGHT, rising: true };

// What is on screen now: the people and things by name (pose, place), what they hold, the house and the castle.
const install = (p) => p.evaluate((ID) => {
  let names = null;
  setInterval(() => { try { const s = window.__look(); if (!window.__last || s.actors.length >= window.__last.actors.length) window.__last = s; } catch (e) { window.__last = String(e); } }, 250);
  const poses = (f) => (names || (names = Object.keys(window.sfTest.SEASONS.find((k) => k.id === ID).internals.HG_POSES)))[f];
  window.__look = () => {
    const actors = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((el) => +getComputedStyle(el).opacity > 0.6).map((el) => {
      const img = el.querySelector("img.st"), r = el.getBoundingClientRect();
      const f = Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) || 0;
      return { n: el.dataset.sfActor, pose: el.dataset.look ? poses(f) : f, look: el.dataset.look || "", x: r.left + r.width / 2, y: r.bottom, l: r.left, r: r.right,
        held: [...el.querySelectorAll("[data-look]")].filter((e) => !e.matches("[data-sf-leaving]")).map((e) => e.dataset.look) };
    });
    const d = document.querySelector("#skyfolk-decor"), q = (s) => d && d.querySelector(s);
    return { actors, hearth: q("[data-hearth]") && q("[data-hearth]").dataset.hearth, door: q("[data-door]") && q("[data-door]").dataset.door, castle: !!q("[data-castle]"),
      notes: document.querySelectorAll("#skyfolk-show .sf-note").length, steam: document.querySelectorAll("#skyfolk-show .sf-steam").length };
  };
}, ID);
const wait = async (p, what, fn, ms = 60000) => {
  try { await p.waitForFunction(`(() => { const s = window.__look(); const a = (n) => s.actors.find((k) => k.n === n); return !!(${fn}); })()`, null, { timeout: ms, polling: 80 }); }
  catch (e) { throw new Error(`${what} not seen: ${JSON.stringify(await p.evaluate(() => [window.__look(), window.__last]))}`); }
};
// The scene is over and the next one has started: an empty stage, then somebody again.
const next = async (p, who) => {
  await wait(p, "the scene over", "s.actors.length === 0", 150000);
  await wait(p, "the next scene", who || "s.actors.length > 0", 90000);
};
const test = (name, day, wx, body, o = {}) => h.test(name, async (p) => { await install(p); await body(p); await next(p, o.next); }, { mode: "window", viewport: PHONE, cfg: cfg(day, wx), timeout: 300000, ...o });

describe("Hogmanay", () => {
  test("1: the dark-haired man, one foot over the threshold, coal in hand, the girl looking at the foot", 1, SMALL, async (p) => {
    await wait(p, "foot over", 'a("ff") && a("ff").pose === "over" && a("ff").held.includes("coal") && a("ff").held.includes("basket") && a("girl").pose === "down" && s.door === "open"');
  });
  test("2: the grandmother lays the coal on the fire, and it glows deeper", 1, SMALL, async (p) => {
    await wait(p, "the coal in her hands", 'a("gran") && a("gran").held.includes("coal")');
    await wait(p, "laid on", 's.hearth === "deep" && a("gran") && !a("gran").held.includes("coal")');
  });
  test("3 and 4: five in a ring, singing with notes; arms crossed, one child turned the wrong way", 31, NIGHT, async (p) => {
    await wait(p, "the ring", 's.actors.filter((k) => k.pose === "ringS").length === 5 && s.notes > 0', 90000);
    await wait(p, "crossed", 's.actors.filter((k) => /^cross/.test(k.pose)).length === 4 && a("girl").pose === "back"', 40000);
    await wait(p, "turned round", 'a("girl") && /^cross/.test(a("girl").pose)', 30000);
  });
  test("5: the heap goes out of the door; the cat leaves paw prints", 31, { phase: "morning" }, async (p) => {
    await wait(p, "a heap before the broom", 'a("granApron") && a("granApron").held.includes("broom") && s.door === "open"');
    await wait(p, "four paw prints", 's.actors.filter((k) => k.n === "paw").length === 4 && a("cat")');
  });
  test("6: the girl leans back with the bucket", 31, { phase: "afternoon" }, async (p) => {
    await wait(p, "the bucket", 'a("girl") && /^lb/.test(a("girl").pose) && a("girl").held.includes("bucket")');
  });
  test("7: girl and cat straight before a new fire", 31, { phase: "dusk" }, async (p) => {
    await wait(p, "both sitting", 'a("girl") && a("girl").pose === "floor" && a("cat") && a("cat").pose === 2 && s.hearth === "fire" && Math.abs(a("cat").x - a("girl").x) < 50');
  });
  test("8: the steward, the box, the girl sighting along an unlit torch", 29, { phase: "afternoon" }, async (p) => {
    await wait(p, "sighting", 'a("steward") && a("box") && a("girl").pose === "sight" && a("girl").held.includes("torch") && !a("girl").held.includes("flame")');
  });
  test("9 and 10: pipers, Vikings and the hopping girl; torches put out in a tub under the castle", 29, NIGHT, async (p) => {
    // (the mock's cards are under 300 px: the piper, one Viking and the girl walk them)
    await wait(p, "the file", 'a("piper") && a("vik2") && a("girl") && a("girl").held.includes("flame") && a("piper").x > a("vik2").x && a("vik2").x > a("girl").x && a("tub")');
    await wait(p, "a torch out in the tub", 's.actors.some((k) => k.n === "spent")', 90000);
    await wait(p, "the girl last", 'a("girl") && !a("piper") && !a("uncle") && s.actors.some((k) => k.n === "spent")', 30000);
  });
  test("11: the pie, steam, misted glasses, no drink", 1, { phase: "dusk" }, async (p) => {
    await wait(p, "misted", 'a("granApron") && a("granApron").held.includes("mist") && a("pie") && s.steam > 0 && !s.actors.some((k) => k.held.includes("bottle"))');
  });
  test("12: after the first foot, a neighbour on the step with something in the hand", 1, { phase: "afternoon" }, async (p) => {
    await wait(p, "a neighbour", 'a("neighbour") && a("neighbour").held.includes("coal") && s.door === "open" && !a("ff")', 130000);
  });
  test("13: storm: hoods, flames leaning and burning, no umbrella", 29, { ...NIGHT, condition: "lightning-rainy" }, async (p) => {
    await wait(p, "hoods", 'a("girl") && a("girl").look === "girlHood" && a("girl").held.includes("flame")');
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-look="umbrella"]').length), 0);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-flame="lean"]')), "leaning");
  });
  test("14: snow: on the step and his shoulders, breath", 1, { phase: "morning", condition: "snowy", temperature: -3 }, async (p) => {
    await wait(p, "snow on him and breath", 'a("ff") && a("ff").held.includes("snow") && document.querySelector("#skyfolk-show .sf-breath")');
  });
  test("15: no wide card: he walks along the bottom with coal and basket", 1, { phase: "morning" }, async (p) => {
    await wait(p, "on the bottom", 'a("ff") && a("ff").held.includes("coal") && a("ff").held.includes("basket") && a("ff").y > innerHeight - 12');
  // (the first foot has come: the next walk is a neighbour with a tin, not the dark-haired man again)
  }, { viewport: { width: 390, height: 800 }, query: { cols: 4, stack: "0" }, next: 'a("nbW") && a("nbW").held.includes("tin") && !a("ff")' });
  test("a scene stopped halfway leaves no error", 1, SMALL, async (p) => {
    await wait(p, "somebody", "a('gran')");
    await p.evaluate(() => window.dispatchEvent(new Event("resize")));
    await p.setViewportSize({ width: 700, height: 700 });
    await p.waitForTimeout(2500);
  });
});

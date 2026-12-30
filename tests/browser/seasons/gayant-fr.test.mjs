// Fêtes de Gayant on the mock dashboard: each review line's moment (the
// parade, the dance, the kiss, the doors of the house, the skirts, the café,
// the lanterns, the way home, the fair, the peep, the feather, the weathers)
// and a scene left halfway. Scrolling, dialogs and teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "gayant-fr";
const cfg = (part, date, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date, temperature: 20, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 240000 };
const day = (i, wx) => cfg(`day:${i}`, `2027-07-${11 + i}`, wx);
const PM = { phase: "afternoon", rising: false }, DUSK = { phase: "dusk", rising: false };
// Waits for a state of the page; `what` is run in the page, on the list of actors seen.
const seen = (p, what, ms = 60000) => until(p, (what) => {
  const root = document.querySelector("#skyfolk-show");
  if (!root) return false;
  const all = (n) => [...root.querySelectorAll(`[data-sf-actor="${n}"]`)];
  const one = (n) => all(n)[0];
  const frame = (a) => { const i = a.querySelector("img.st"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(i).transform).m41 / a.offsetWidth); };
  const look = (n) => !!root.querySelector(`[data-look="${n}"]`);
  return Function("root", "all", "one", "frame", "look", `return (${what});`)(root, all, one, frame, look);
}, what, ms);

// The scene ends and the part of the day's next one starts: every figure of this one goes, a new one comes.
const nextStarts = async (p) => {
  await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").forEach((a) => { a.dataset.before = "1"; }));
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor][data-before]") && !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 120000);
};

describe("Fêtes de Gayant", () => {
  h.test("Sunday afternoon on a phone: the parade, Gayant three persons high and Binbin, no other giant, no umbrella", async (p) => {
    await seen(p, `one("gayant") && one("binbin") && one("gayant")?.getBoundingClientRect().left > 40`);
    await seen(p, `!one("marie") && !one("jacquot") && !one("fillon") && !look("umbrella") && one("gayant")?.offsetHeight >= 2.2 * one("grandpa")?.offsetHeight && one("gayant")?.getBoundingClientRect().bottom >= innerHeight - 4`);
    await seen(p, `one("grandpa") && frame(one("grandpa")) === 19`); // the tap on the shoulder
    await nextStarts(p);
  }, { ...view, cfg: day(0, PM) });
  h.test("wide: the whole family one after another, the hobby-horse bucks and people step back", async (p) => {
    await seen(p, `["binbin", "fillon", "jacquot", "marie", "gayant"].every((n) => one(n)) && one("gayant")?.offsetHeight >= 3 * one("grandpa")?.offsetHeight`);
    await seen(p, `one("fool").dataset.buck === "1" && one("grandpa").dataset.back === "1"`);
    await nextStarts(p);
  }, { ...view, viewport: { width: 1280, height: 800 }, cfg: day(0, PM) });
  h.test("Sunday morning: the dance with two giants turning, then the kiss", async (p) => {
    await seen(p, `[...root.querySelectorAll("[data-turn]")].length === 2`);
    await seen(p, `one("binbin").dataset.wrong === "1"`);
    await seen(p, `all("girl")[0]?.querySelector('[data-gy="sweet"]') && all("boy")[0]?.querySelector('[data-gy="sweet"]')`);
    await seen(p, `one("mother") && one("mother").dataset.step === "kiss"`, 90000);
    await nextStarts(p);
  }, { ...view, cfg: day(0) });
  h.test("Sunday dawn: the doors open and Gayant bends under the beam", async (p) => {
    await seen(p, `one("house") && one("house").dataset.door === "2" && one("gayant") && frame(one("gayant")) === 14`);
    await nextStarts(p);
  }, { ...view, cfg: day(0, { phase: "dawn" }) });
  h.test("Monday morning: two faces between the porters' shoes, the cap pushed out", async (p) => {
    await seen(p, `one("gayant") && one("gayant").dataset.step === "peep" && frame(one("gayant")) === 17`);
    await seen(p, `one("gayant").dataset.step === "hat" && frame(one("gayant")) === 18`);
    await seen(p, `one("boy").dataset.cap === "on"`);
    await nextStarts(p);
  }, { ...view, cfg: day(1) });
  h.test("Monday afternoon: the bonnet bumps on the lintel twice, the glass goes and comes back", async (p) => {
    await seen(p, `one("binbin") && one("lintel") && one("binbin").dataset.bump === "2"`);
    await seen(p, `one("binbin").dataset.step === "empty"`);
    await nextStarts(p);
  }, { ...view, cfg: day(1, PM) });
  h.test("Monday dusk: lanterns behind the drum, the smallest walks into the one in front", async (p) => {
    await seen(p, `one("drummer") && one("lanGirl") && one("lanBoy") && one("lanTot") && one("lanTot").dataset.bumped === "1"`);
    await nextStarts(p);
  }, { ...view, cfg: day(1, DUSK) });
  h.test("Tuesday dusk: the lean in at the door and the boos, the going in, the waving at shut doors", async (p) => {
    await seen(p, `one("gayant") && one("gayant").dataset.step === "lean" && one("house").dataset.crowd === "boo" && frame(one("grandpa")) === 8`);
    await seen(p, `one("gayant").dataset.step === "in"`);
    await seen(p, `one("gayant").style.clipPath.startsWith("inset")`);
    await seen(p, `one("house").dataset.crowd === "wave" && one("house").dataset.door === "0" && +one("gayant").style.opacity === 0`);
    await nextStarts(p);
  }, { ...view, cfg: day(2, DUSK) });
  h.test("Friday morning: a child on a wooden horse waves, the ring, the windmill", async (p) => {
    await seen(p, `one("carousel") && one("carousel").dataset.wave === "1" && one("stall")`);
    await seen(p, `one("ring") && one("windmill")`);
    await nextStarts(p);
  }, { ...view, cfg: cfg("lead", "2027-07-09") });
  h.test("Friday dusk: the eye behind the gap", async (p) => {
    await seen(p, `one("house") && one("house").dataset.door === "3"`);
    await nextStarts(p);
  }, { ...view, cfg: cfg("lead", "2027-07-09", DUSK) });
  h.test("Wednesday morning: a child with the feather", async (p) => {
    await seen(p, `one("featherKid") && one("featherKid").dataset.step === "sway"`);
    await nextStarts(p);
  }, { ...view, cfg: cfg("after", "2027-07-14") });
  h.test("night: the house shut, the cat, the snore", async (p) => {
    await seen(p, `one("cat") && one("cat").dataset.ears === "turned" && one("house")`);
    await nextStarts(p);
  }, { ...view, cfg: day(0, { phase: "night", rising: false }) });
  h.test("rain: clear capes, drooping plume, no umbrella", async (p) => {
    await seen(p, `one("gayant") && one("gayant").dataset.wx === "droop" && look("cape") && !look("umbrella")`);
    await nextStarts(p);
  }, { ...view, cfg: day(0, { ...PM, condition: "rainy" }) });
  h.test("storm: the peep, no giant in the street", async (p) => {
    await seen(p, `one("house") && one("house").dataset.door === "3"`);
    await seen(p, `!one("gayant") && !one("binbin")`);
    await nextStarts(p);
  }, { ...view, cfg: day(0, { ...PM, condition: "lightning-rainy" }) });
  h.test("wind: cape and feathers to one side", async (p) => {
    await seen(p, `one("gayant") && one("gayant").dataset.wx === "wind"`);
    await nextStarts(p);
  }, { ...view, cfg: day(0, { ...PM, condition: "windy" }) });
  h.test("snow and frost: snow on the hats, Binbin's scarf, breath", async (p) => {
    await seen(p, `one("binbin") && one("binbin").dataset.wx === "snow" && look("scarf") && look("snowcap")`);
    await nextStarts(p);
  }, { ...view, cfg: day(0, { ...PM, condition: "snowy", temperature: -3 }) });
  h.test("fog: the plume first", async (p) => {
    await seen(p, `one("gayant") && one("gayant").dataset.plume === "first"`);
    await nextStarts(p);
  }, { ...view, cfg: day(0, { ...PM, condition: "fog" }) });
  h.test("heat: the porter's head out of the skirt", async (p) => {
    await seen(p, `one("porter") && one("porter").dataset.out === "1" && +getComputedStyle(one("porter")).opacity > 0.8`);
    await nextStarts(p);
  }, { ...view, cfg: day(1, { temperature: 31 }) });
  h.test("left halfway: the fair's card scrolls away, nothing is left behind, without an error", async (p) => {
    const errors = [];
    p.on("pageerror", (e) => errors.push(String(e)));
    await seen(p, `one("carousel") && +getComputedStyle(one("carousel")).opacity > 0.9`);
    await p.evaluate(() => window.scrollBy(0, 200));
    await until(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="carousel"]'), null, 8000);
    await p.waitForTimeout(1500);
    assert.deepEqual(errors, []);
  }, { ...view, cfg: cfg("lead", "2027-07-09") });
});

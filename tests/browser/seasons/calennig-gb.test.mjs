// Calennig on the mock dashboard, one test per review link: the round at the
// blue and the green door, the wall, setting out, each weather's change and
// the file along the bottom of a screen with no wide card. Scrolling,
// dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "calennig-gb";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-01-01", temperature: 4, condition: "sunny", phase: "morning", ...wx } });
// Before the card starts: the marks the date already has (internals.FORCE).
const MARKS = (st) => {
  const t = setInterval(() => {
    const s = window.sfTest && sfTest.season && sfTest.season("calennig-gb");
    if (s && s.internals) { s.internals.FORCE.st = st; clearInterval(t); }
  }, 5);
};
const view = { mode: "window", viewport: PHONE, timeout: 120000 };
const at = (st) => ({ init: MARKS, initArg: st });
// A recorder, every 50 ms: the scene, its beat and what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const q = (s, r = root) => [...r.querySelectorAll(s)];
    const seen = (a) => +getComputedStyle(a).opacity > 0.5 && a.getBoundingClientRect().left < innerWidth && a.getBoundingClientRect().right > 0;
    const people = q("[data-sf-actor]").filter(seen).map((a) => ({
      name: a.dataset.sfActor, x: a.getBoundingClientRect().left + a.getBoundingClientRect().width / 2, bottom: a.getBoundingClientRect().bottom,
      apple: a.dataset.apple || null, dress: a.dataset.dress || "", looks: q("[data-look]", a).map((e) => e.dataset.look), tilt: a.querySelector(".sq").style.transform, fixed: "sfFixed" in a.dataset,
    }));
    const stage = root.querySelector("[data-cal-beat]") || (root.dataset.calBeat ? root : null);
    const scene = root.dataset.calScene ? root : root.querySelector("[data-cal-scene]");
    const door = document.querySelector('[data-sf-decor="cal-house"] [data-cal="door"]');
    const has = (k) => !!document.querySelector(`[data-sf-decor] [data-cal="${k}"]`);
    __rec.push({
      t: performance.now(), scene: scene ? scene.dataset.calScene : null, beat: stage ? stage.dataset.calBeat : null, people,
      door: door ? door.dataset.door : null, open: door ? door.dataset.open : null, snow: has("snow"), lamp: has("lamp"), next: has("next"), wall: has("wall"),
      notes: q(".cal-note").length, drops: q(".cal-drop").length, breath: q(".cal-breath").length,
    });
  }, 50);
});
const rec = (p) => p.evaluate(() => __rec);
const upTo = async (p, beat, ms = 60000) => {
  await install(p);
  await until(p, (b) => __rec.some((s) => s.beat === b), beat, ms);
  await p.waitForTimeout(700);
  return rec(p);
};
const who = (s, name) => s.people.find((a) => a.name === name);
const during = (r, beat) => r.filter((s) => s.beat === beat);
const whole = (r) => {
  for (const s of r) {
    const small = who(s, "smallest");
    if (small && s.scene !== "share" && s.beat !== "stands" && s.beat !== "round" && s.beat !== "set" && s.beat !== "light") assert.ok(small.apple !== "none" || who(s, "calennig"), `the apple is gone at ${s.beat}`);
    assert.ok(s.people.every((a) => !a.looks.includes("umbrella")), "no umbrella");
  }
};

describe("Calennig", () => {
  h.test("the blue door: the knock, the song with the apple held up, the coin, the finger on the sprig, the wave", async (p) => {
    const r = await upTo(p, "wave");
    const sing = during(r, "sing");
    assert.ok(sing.some((s) => s.notes > 0));
    assert.ok(sing.slice(0, 40).every((s) => s.door === "blue" && s.open === "0"));
    const row = sing.at(-1).people;
    const x = (n) => row.find((a) => a.name === n).x;
    assert.ok(x("sister") < x("brother") && x("brother") < x("smallest"), "the smallest in front");
    const gift = during(r, "gift");
    for (const s of gift.concat(during(r, "away"))) {
      const x = (n) => who(s, n).x;
      assert.ok(x("sister") < x("brother") && x("brother") < x("smallest"), "they keep their places");
    }
    assert.ok(gift.some((s) => who(s, "farmer") && who(s, "farmer").looks.includes("coin")), "in the old hand");
    assert.ok(during(r, "away").concat(gift).some((s) => who(s, "brother").looks.includes("coin")), "in the boy's");
    assert.ok(during(r, "touch").some((s) => who(s, "farmer")));
    whole(r);
    for (const s of r) assert.ok(s.people.every((a) => ["sister", "brother", "smallest", "farmer"].includes(a.name)));
  }, { ...view, cfg: cfg() });
  h.test("the green door: a yawning woman in a dressing gown, bread and cheese into the sister's bag", async (p) => {
    const r = await upTo(p, "away");
    assert.ok(during(r, "open").every((s) => s.door === "green" && !who(s, "farmer")));
    assert.ok(during(r, "open").some((s) => who(s, "woman")));
    const gift = during(r, "gift");
    assert.ok(gift.some((s) => who(s, "woman").looks.includes("bread")));
    assert.ok(gift.concat(during(r, "away")).some((s) => who(s, "sister").looks.includes("bread")));
    whole(r);
  }, { ...view, cfg: cfg(), ...at({ n: 1, doors: 1 }) });
  h.test("the third sequence: three on a wall, the apple on its own legs, a sparrow takes the crumb", async (p) => {
    const r = await upTo(p, "eat");
    assert.ok(during(r, "eat").some((s) => who(s, "sister").looks.some((l) => l.startsWith("bit"))), "to the mouth");
    const t = during(r, "sparrow").at(-1);
    assert.equal(t.scene, "share");
    assert.ok(t.wall);
    assert.ok(who(t, "calennig") && who(t, "sparrow") && who(t, "crumb"));
    assert.equal(who(t, "smallest").apple, "none");
    assert.ok(who(t, "sister") && who(t, "brother"));
    assert.ok(!who(during(r, "taken").at(-1), "crumb"));
  }, { ...view, cfg: cfg(), ...at({ n: 2, doors: 2 }) });
  h.test("dawn: the apple set on the step, the smallest round it, picked up, the door shut behind them", async (p) => {
    const r = await upTo(p, "shut");
    assert.ok(during(r, "stands").some((s) => who(s, "calennig") && who(s, "mother")));
    const round = during(r, "round").filter((s) => who(s, "smallest") && who(s, "calennig"));
    const dx = round.map((s) => who(s, "smallest").x - who(s, "calennig").x);
    assert.ok(Math.min(...dx) < -10 && Math.max(...dx) > 5, `from one side of it to the other: ${Math.min(...dx)} ${Math.max(...dx)}`);
    assert.ok(during(r, "mine").every((s) => !who(s, "calennig") && who(s, "smallest").apple !== "none"));
    assert.ok(during(r, "light").some((s) => s.open === "2"));
    assert.equal(during(r, "shut").at(-1).open, "0");
    whole(r);
  }, { ...view, cfg: cfg({ phase: "dawn" }) });
  h.test("rain: hoods, no umbrella, the apple kept", async (p) => {
    const r = await upTo(p, "sing");
    for (const n of ["sister", "brother", "smallest"]) assert.equal(who(during(r, "sing").at(-1), n).dress, "hood");
    assert.ok(during(r, "sing").every((s) => s.drops > 0), "drops off the sprig all the while");
    whole(r);
  }, { ...view, cfg: cfg({ condition: "rainy", temperature: 6 }) });
  h.test("storm: close together, the big ones leaning", async (p) => {
    const r = await upTo(p, "sing");
    const s = during(r, "sing").at(-1);
    assert.match(who(s, "sister").tilt, /rotate/);
    assert.ok(who(s, "smallest").x - who(s, "brother").x <= 24);
    assert.equal(who(s, "smallest").apple, "wind");
    whole(r);
  }, { ...view, cfg: cfg({ condition: "lightning-rainy", temperature: 6 }) });
  h.test("snow and frost: snow on hats, roof and sprig, breath, the sprig blown clean", async (p) => {
    const r = await upTo(p, "open");
    const s = during(r, "sing").at(-1);
    assert.ok(s.snow);
    assert.equal(who(s, "smallest").apple, "snow");
    assert.ok(who(s, "sister").looks.includes("snow"));
    assert.ok(during(r, "sing").some((x) => x.breath > 0));
    await until(p, () => __rec.some((x) => x.people.some((a) => a.name === "smallest" && a.apple === "plain")));
  }, { ...view, cfg: cfg({ condition: "snowy", temperature: -2 }) });
  h.test("fog: a lamp over the door, the next house a grey shape", async (p) => {
    const r = await upTo(p, "sing");
    assert.ok(during(r, "sing").every((s) => s.lamp && s.next));
  }, { ...view, cfg: cfg({ condition: "fog" }) });
  h.test("27 degrees: coats off and round the waists", async (p) => {
    const r = await upTo(p, "sing");
    for (const n of ["sister", "brother", "smallest"]) assert.equal(who(during(r, "sing").at(-1), n).dress, "hot");
  }, { ...view, cfg: cfg({ temperature: 27 }) });
  h.test("no wide card: three in file along the bottom, the smallest in the middle", async (p) => {
    const r = await upTo(p, "sing");
    const s = during(r, "sing").at(-1);
    assert.ok(s.people.every((a) => a.fixed));
    assert.ok(who(s, "brother").x < who(s, "smallest").x && who(s, "smallest").x < who(s, "sister").x);
  }, { ...view, cfg: cfg(), query: { cols: "4", stack: "0" } });
});

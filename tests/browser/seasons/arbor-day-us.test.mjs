// Arbor Day on the mock dashboard: one test for each review link. What is on
// screen is sampled every 80 ms (the actors with their poses and what they
// hold, the yard on the card). Scrolling, dialogs, teardown: the conformance
// suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "arbor-day-us";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-04-30", temperature: 14, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
const PM = { phase: "afternoon", rising: false };
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  const names = Object.keys(sfTest.season("arbor-day-us").internals.FRAMES);
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const yard = document.querySelector('[data-sf-decor="ad-yard"]');
    const has = (k) => !!(yard && yard.querySelector(`[data-ad="${k}"]`));
    const tree = yard && yard.querySelector('[data-ad="tree"]');
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      return {
        n: a.dataset.sfActor, pose: img ? names[Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth)] : null,
        x: r.left + r.width / 2, b: r.bottom, h: r.height, fixed: "sfFixed" in a.dataset,
        looks: [...a.querySelectorAll("[data-look]")].filter((e) => !("sfLeaving" in e.dataset)).map((e) => e.dataset.look),
      };
    });
    // the twig under the bird's feet, when it sits
    const bird = root.querySelector('[data-sf-actor="bird"]');
    let perch = null;
    if (bird && yard && +getComputedStyle(bird).opacity > 0.5) {
      const r = bird.getBoundingClientRect(), x = r.left + r.width / 2, foot = r.bottom - 4;
      for (const e of yard.querySelectorAll('[data-ad^="twig"]')) { const t = e.getBoundingClientRect(); if (Math.abs(foot - t.top) <= 2 && x > t.left && x < t.right) perch = e.dataset.ad; }
    }
    __rec.push({
      perch, actors, yard: !!yard, rot: tree ? +tree.dataset.rot : null, face: tree ? tree.dataset.face : null, lift: tree ? tree.dataset.lift : null,
      stake: has("stake"), band: has("band"), hole: has("hole"), heap: has("heap"), snow: !!(yard && yard.querySelector('[data-ad="grass"][data-snow="1"]')), cap: has("cap"),
      straw: has("straw"), fork: has("fork"), stakeAlone: has("stake") && !has("band"), sprout: has("sprout"), can: has("can"), text: [...root.querySelectorAll("[data-sf-actor]"), ...(yard ? [yard] : [])].map((e) => e.textContent).join("").trim(),
    });
  }, 80);
});
// Waits until a sample meets ok (a function of the sample), then checks that
// nothing held an umbrella or showed a letter. → the samples.
async function see(p, ok, ms = 120000) {
  await install(p);
  await until(p, (src) => __rec.some(new Function("s", `const A = (n) => s.actors.filter((a) => a.n === n); const kids = s.actors.filter((a) => ["bow", "boy", "small"].includes(a.n)); return (${src});`)), ok, ms);
  const r = await p.evaluate(() => __rec);
  assert.ok(r.every((s) => !s.text), "no letters");
  assert.ok(r.every((s) => (s.rot === null ? 0 : 1) + s.actors.filter((a) => a.looks.includes("tree")).length <= 1), "one tree at every moment");
  assert.ok(r.every((s) => !s.actors.some((a) => a.n === "reader") || s.actors.every((a) => !a.looks.includes("pot") || a.looks.includes("grip"))), "a hand on every pot handed out");
  assert.ok(r.every((s) => s.actors.every((a) => !a.looks.includes("umbrella"))), "no umbrella");
  return r;
}

describe("Arbor Day", () => {
  h.test("1: a child stands on a spade taller than herself", (p) => see(p, `s.actors.some((a) => a.n === "bow" && a.pose === "perch") && A("spade").some((sp) => sp.h > A("bow")[0].h - 14 && A("bow")[0].b < sp.b - 8 && Math.abs(A("bow")[0].x - sp.x) < 20)`), { ...view, cfg: cfg() });
  h.test("2: the tree askew, the smallest girl's head tilted", (p) => see(p, `s.rot >= 12 && A("small").some((a) => a.pose === "tilt")`), { ...view, cfg: cfg({ condition: "partlycloudy" }) });
  h.test("3: the tree upright and smiling, the children clapping", (p) => see(p, `s.rot === 0 && s.face === "smile" && kids.filter((a) => /^clap/.test(a.pose)).length >= 2`), { ...view, cfg: cfg({ temperature: 15 }) });
  h.test("4: the root ball in the teacher's arms, a boy's fingers at the top", (p) => see(p, `A("teacher").some((t) => t.looks.includes("tree") && A("boy").some((b) => /^t[01]$/.test(b.pose) && b.x > t.x && b.x - t.x < 70))`), { ...view, cfg: cfg({ temperature: 13 }) });
  h.test("5: a sheet of paper turned towards a leaning tree", (p) => see(p, `s.rot < -8 && A("reader").some((a) => a.pose === "show" && a.looks.includes("paper"))`), { ...view, cfg: cfg({ ...PM, temperature: 15 }) });
  h.test("6: a small pot held up to the tree", (p) => see(p, `s.rot !== null && A("small").some((a) => a.pose === "offer" && a.looks.includes("pot") && a.looks.includes("grip"))`), { ...view, cfg: cfg(PM) });
  h.test("7: the girl flat on her belly before the seedling", (p) => see(p, `s.sprout && A("lie").length === 1 && A("small").length === 0`), { ...view, cfg: cfg({ condition: "partlycloudy", phase: "dusk", rising: false, temperature: 13 }) });
  h.test("8: a bird with a straw, the tree holding still", (p) => see(p, `s.straw && s.fork && s.face === "wide" && s.rot === 0 && A("bird").length === 1`), { ...view, cfg: cfg({ condition: "clear-night", phase: "night", rising: false, temperature: 12 }) });
  const NIGHT = { condition: "clear-night", phase: "night", rising: false, temperature: 12 };
  h.test("8: the bird rests on a twig while the tree shuts its eyes", async (p) => {
    const r = await see(p, `s.face === "shut" && s.perch === "twig-a"`);
    assert.ok(r.some((s) => s.perch === "twig-b"), "it tried the other branch");
    assert.ok(r.some((s) => s.face === "half"), "half shut on the way");
  }, { ...view, cfg: cfg(NIGHT) });
  h.test("a storm at night: the bird stays close at the stem", (p) => see(p, `s.straw && s.face === "shut" && s.perch === "twig-b"`), { ...view, cfg: cfg({ ...NIGHT, condition: "lightning-rainy" }) });
  h.test("9: the sapling looks at the spade from the corner of its eye", (p) => see(p, `s.face === "side"`), { ...view, cfg: cfg({ phase: "dawn", temperature: 10 }) });
  h.test("10: rain: the tree's face up, hoods, a wet hole", (p) => see(p, `s.face === "rain" && s.hole && s.actors.some((a) => a.n === "teacher")`), { ...view, cfg: cfg({ condition: "rainy", temperature: 13 }) });
  h.test("11: storm: the teacher carries the stake in, then ties the cloth band", async (p) => {
    const r = await see(p, `s.stake && s.band`);
    assert.ok(r.some((x) => x.actors.some((a) => a.n === "teacher" && a.looks.includes("stake"))), "carried in");
    assert.ok(r.some((x) => x.stakeAlone), "pushed in before the band");
  }, { ...view, cfg: cfg({ condition: "lightning-rainy", temperature: 13 }) });
  h.test("12: snow and frost: dark earth in the snow, a cap, snow on heads", (p) => see(p, `s.snow && s.hole && s.heap && kids.some((a) => a.looks.includes("snowcap"))`), { ...view, cfg: cfg({ condition: "snowy", temperature: -3 }) });
  h.test("13: strong wind: two arms round the stem", (p) => see(p, `s.rot !== null && A("small").some((a) => a.pose === "hug")`), { ...view, cfg: cfg({ condition: "windy", temperature: 13 }) });
  h.test("14: 27 degrees: a can and lifted leaves", (p) => see(p, `s.lift === "1" && A("bow").some((a) => a.looks.includes("can"))`), { ...view, cfg: cfg({ ...PM, temperature: 27 }) });
  h.test("15: no card wide enough: the sapling carried along the bottom", async (p) => {
    const r = await see(p, `A("teacher").some((t) => t.fixed && t.looks.includes("tree") && t.x > 60 && t.x < 330)`);
    assert.ok(r.every((s) => !s.yard));
  }, { ...view, cfg: cfg({ temperature: 16 }), query: { cols: "4", stack: "0" } });
  h.test("a scene stopped halfway leaves no error and no person behind", async (p) => {
    await see(p, `s.actors.some((a) => a.n === "bow" && a.pose === "perch")`);
    await p.evaluate(() => T.hide(true));
    await p.waitForTimeout(3000);
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor]').length), 0);
    await p.evaluate(() => T.hide(false));
    await p.waitForTimeout(1500);
  }, { ...view, cfg: cfg() });
});

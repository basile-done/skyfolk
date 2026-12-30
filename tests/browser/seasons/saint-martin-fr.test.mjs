// La Saint-Martin on the mock dashboard: the beets and the cat, the carving,
// the sill, the show of lanterns, the search, the buns, each weather, the walk
// along the bottom of a screen with no wide card. Scrolling, dialogs and
// teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "saint-martin-fr";
const day = (part, wx) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: part === "lead" ? "2027-11-09" : "2027-11-10", temperature: 7, condition: "partlycloudy", phase: "dusk", ...wx } });
const view = (part, wx) => ({ mode: "window", viewport: PHONE, timeout: 150000, cfg: day(part, wx) });
// A recorder, every 100 ms: who is on screen, in which frame and step.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    if (!root) return;
    const seen = (a) => +getComputedStyle(a).opacity > 0.5;
    const actors = [...root.querySelectorAll("[data-sf-actor]")].filter(seen).map((a) => {
      const img = a.querySelector("img.st"), r = a.getBoundingClientRect();
      return { n: a.dataset.sfActor, step: a.dataset.step || "", f: img ? Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth) : -1,
        x: r.left + r.width / 2, b: r.bottom, l: r.left, r: r.right, bun: !!a.querySelector('[data-look="bun"]'), breath: !!a.querySelector('[data-look="breath"]') };
    });
    __rec.push({ actors, rope: !!root.querySelector('[data-sm="rope"]'), fog: !!root.querySelector('[data-sm="glow"][data-fog]'),
      glow: root.querySelectorAll('[data-sm="glow"]').length, umbrella: !!root.querySelector('[data-look="umbrella"]') });
  }, 100);
});
const rec = (p) => p.evaluate(() => __rec);
const names = (s) => s.actors.map((a) => a.n);
const last = async (p) => (await rec(p)).at(-1);
// the scene is over (nobody left) and the next one begins
const again = async (p, name) => {
  const from = (await rec(p)).length;
  await until(p, ([n, f]) => { const gap = __rec.findIndex((s, i) => i >= f && !s.actors.length); return gap >= 0 && __rec.slice(gap).some((s) => s.actors.some((a) => a.n === n)); }, [name, from], 90000);
};
const start = async (p, name) => { await install(p); await until(p, (n) => __rec.some((s) => s.actors.some((a) => a.n === n)), name, 30000); };

describe(ID, () => {
  h.test("lead, small hours: four beets on the table and a cat at the end of the row", async (p) => {
    await start(p, "cat");
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.n === "cat" && a.f === 2)), null, 20000);
    const s = await last(p);
    assert.deepEqual(names(s).sort(), ["cat", "table"]);
    await again(p, "cat");
  }, view("lead", { condition: "clear-night", phase: "night", rising: true }));

  h.test("lead, morning: the carving from a whole beet through the curl and the star to the face behind it", async (p) => {
    await start(p, "carve");
    for (const f of [0, 1, 2, 3, 4, 5, 8, 6]) await until(p, (n) => __rec.some((s) => s.actors.some((a) => a.n === "carve" && a.f === n)), f, 40000);
    const cuts = (await rec(p)).flatMap((s) => s.actors.filter((a) => a.n === "carve" && [4, 5, 8, 6].includes(a.f)).map((a) => a.f)).filter((f, i, l) => f !== l[i - 1]);
    assert.deepEqual(cuts.slice(0, 4), [4, 5, 8, 6], "the star grows once and stays");
    await again(p, "carve");
  }, view("lead", { phase: "morning", condition: "sunny", rising: true }));

  h.test("lead, dusk: the boy comes to the sill, nose to the lantern, makes its face and goes", async (p) => {
    await start(p, "window");
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.n === "sleeper" && a.step === "mimic")), null, 30000);
    const r = await rec(p), nose = r.find((s) => s.actors.some((a) => a.step === "nose"));
    const boy = nose.actors.find((a) => a.n === "sleeper"), win = nose.actors.find((a) => a.n === "window");
    assert.ok(boy.r > win.l && boy.x < win.l + 12, "nose to nose with the lantern on the sill's end");
    await until(p, () => !__rec.at(-1).actors.some((a) => a.n === "sleeper"), null, 30000);
    await again(p, "window");
  }, view("lead"));

  h.test("10 November, morning: four lanterns, the grandfather bends to each and shakes each hand", async (p) => {
    await start(p, "gran");
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.step === "shake")), null, 60000);
    const r = await rec(p);
    assert.ok(r.some((s) => s.actors.filter((a) => a.n === "lantern").length === 4 && ["girl", "small", "tall", "specs"].every((n) => names(s).includes(n))));
    assert.ok(r.some((s) => s.actors.some((a) => a.step === "bend")));
    await again(p, "gran");
  }, view("day", { phase: "morning", condition: "sunny", rising: true }));

  h.test("dusk: the search, the ears, the donkey on the crest, the bray, the rope; then the buns", async (p) => {
    await start(p, "girl");
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.step === "led")) && __rec.at(-1).rope, null, 60000);
    let r = await rec(p);
    const at = (step) => r.findIndex((s) => s.actors.some((a) => a.step === step));
    assert.ok(at("look") >= 0 && at("ears") > at("look") && at("pull") > at("ears") && at("crest") > at("pull") && at("watch") > at("crest") && at("bray") > at("watch") && at("led") > at("bray"));
    const ears = r[at("ears")];
    assert.equal(ears.actors.filter((a) => ["girl", "small", "tall", "specs"].includes(a.n)).length, 4);
    assert.ok(names(ears).includes("dune") && names(ears).includes("donkey"));
    assert.ok(r.every((s) => !s.umbrella));
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.step === "neck")), null, 90000);
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.step === "off")), null, 60000);
    r = await rec(p);
    const give = r.find((s) => s.actors.some((a) => a.step === "give"));
    assert.ok(give.actors.some((a) => a.n !== "neighbour" && a.bun), "a bun in a child's hand");
    const [nb, tall] = ["neighbour", "tall"].map((n) => give.actors.find((a) => a.n === n));
    assert.ok(Math.abs(nb.x - tall.x) >= 60, "the neighbour stands clear of the tall one");
    for (const step of ["sniff", "donkey", "bun", "shrug", "share", "off"]) assert.ok(r.some((s) => s.actors.some((a) => a.step === step)), step);
    assert.ok(!r.some((s) => s.actors.some((a) => a.n === "dune") && s.actors.some((a) => a.n === "neighbour")));
    assert.ok(r.some((s) => names(s).includes("lamp")), "the lantern set down while he breaks the bun");
    await again(p, "dune");
  }, { ...view("day"), cfg: { ...day("day"), play_minutes: 10 }, timeout: 300000 });

  h.test("rain: no umbrella, lanterns glowing on", async (p) => {
    await start(p, "girl");
    await until(p, () => __rec.some((s) => s.glow >= 4), null, 30000);
    assert.ok((await rec(p)).every((s) => !s.umbrella));
    await again(p, "neighbour");
  }, view("day", { condition: "rainy" }));

  h.test("storm: the buns at an open door, no dune", async (p) => {
    await start(p, "neighbour");
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.step === "give")), null, 30000);
    const r = await rec(p);
    assert.ok(r.some((s) => names(s).includes("door")) && !r.some((s) => names(s).includes("dune")));
    await again(p, "neighbour");
  }, view("day", { condition: "lightning-rainy" }));

  h.test("freezing: breath from the children and the donkey", async (p) => {
    await start(p, "girl");
    await until(p, () => __rec.some((s) => s.actors.some((a) => a.n === "donkey" && a.breath)), null, 60000);
    assert.ok((await rec(p)).at(-1).actors.filter((a) => a.breath).length >= 4);
    await again(p, "neighbour");
  }, view("day", { condition: "snowy", phase: "night", temperature: -3 }));

  h.test("fog: wide soft discs", async (p) => {
    await start(p, "girl");
    await until(p, () => __rec.some((s) => s.fog), null, 30000);
    await again(p, "neighbour");
  }, view("day", { condition: "fog", phase: "night" }));

  h.test("no wide card: two children and the donkey along the bottom, whole inside the screen", async (p) => {
    await start(p, "donkey");
    await until(p, () => __rec.some((s) => s.actors.length === 3 && s.rope), null, 30000);
    const r = await rec(p);
    assert.ok(r.every((s) => s.actors.every((a) => a.l >= -2 && a.r <= PHONE.width + 2)));
    await again(p, "donkey");
  }, { mode: "window", viewport: PHONE, timeout: 90000, cfg: day("day"), query: { cols: 4, stack: "0" } });
});

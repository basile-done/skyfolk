// Eid al-Fitr on the mock dashboard: the lines of the review links, and a
// scene stopped halfway leaving nothing and no error.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "eid-al-fitr-us";
const ON = { ...only(ID), shows: { cultures: ["usa"] } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day`, preview: { date: "2027-03-09", temperature: 14, condition: "sunny", ...wx } });
const MORNING = { phase: "morning", rising: true }, DAWN = { phase: "dawn", rising: true }, NOON = { phase: "afternoon", rising: false };
// A long window, so that both scenes of a part and the first again play in it.
const LONG = { breaks: true, play_minutes: 6 };
const SMALL = { phase: "night", rising: true, condition: "clear-night" }, NIGHT = { phase: "night", rising: false, condition: "clear-night" }, DUSK = { phase: "dusk", rising: false };

// Watch every frame and note what was seen.
const install = (p) => p.evaluate(() => {
  const W = (window.__w = { actors: new Set(), poses: new Set(), things: new Set(), looks: new Set(), decor: new Set(), boyNear: 999, breath: 0, umbrella: 0, text: "", stars: "", sheets: new Set() });
  const tick = () => {
    for (const a of document.querySelectorAll("#skyfolk-show [data-sf-actor]")) {
      if (+getComputedStyle(a).opacity < 0.5) continue;
      const who = a.dataset.sfActor;
      W.actors.add(who);
      if (a.dataset.pose) W.poses.add(`${who}:${a.dataset.pose}`);
      if (a.dataset.sheet !== undefined) W.sheets.add(`${who}:${a.dataset.sheet}`);
      for (const e of a.querySelectorAll("[data-eid]:not([data-sf-leaving])")) W.things.add(`${who}:${e.dataset.eid}${e.dataset.on ? `:${e.dataset.on}` : ""}`);
      for (const e of a.querySelectorAll("[data-look]")) if (getComputedStyle(e).display !== "none") W.looks.add(`${who}:${e.dataset.look}`);
      if (a.querySelector('[data-look="umbrella"]')) W.umbrella++;
    }
    const boy = document.querySelector('#skyfolk-show [data-sf-actor="boy"]'), gran = document.querySelector('#skyfolk-show [data-sf-actor="grandmother"]');
    if (boy && gran) W.boyNear = Math.min(W.boyNear, Math.abs(boy.getBoundingClientRect().x - gran.getBoundingClientRect().x));
    W.breath += document.querySelectorAll("#skyfolk-show [data-eid-breath]").length;
    for (const id of ["eid-room", "eid-door", "eid-stand"]) for (const d of T.decor(id)) {
      W.decor.add(id);
      W.text += d.textContent.trim();
      for (const e of d.querySelectorAll("[data-door]")) W.decor.add(`door:${e.dataset.door}`);
      for (const e of d.querySelectorAll("[data-hanger]")) W.decor.add(`hanger:${e.dataset.hanger}`);
      const s = d.querySelector("[data-stars]");
      if (s && s.style.transform) W.stars = s.style.transform;
    }
    requestAnimationFrame(tick);
  };
  tick();
});
const W = (p) => p.evaluate(() => Object.fromEntries(Object.entries(window.__w).map(([k, v]) => [k, v instanceof Set ? [...v] : v])));
const seen = (p, set, v, ms = 90000) => until(p, ([s, x]) => window.__w[s].has(x), [set, v], ms);

// The scene ends (nobody left) and the next one starts.
const nextScene = async (p) => {
  await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 150000);
  await until(p, () => !!document.querySelector("#skyfolk-show [data-sf-actor]"), null, 30000);
};

describe("Eid al-Fitr", () => {
  h.test("morning: bread for everybody, then the grandmother's door: the boy runs into her arms, two closed hands, a note each", async (p) => {
    await install(p);
    for (const who of ["girl", "boy", "mother", "father"]) await seen(p, "things", `${who}:piece`);
    await seen(p, "poses", "grandmother:knW");
    await seen(p, "poses", "boy:hug");
    await seen(p, "poses", "grandmother:fists");
    await seen(p, "poses", "girl:reachHi");
    await seen(p, "poses", "grandmother:open");
    await seen(p, "things", "girl:note");
    await seen(p, "things", "boy:note");
    const w = await W(p);
    assert.ok(w.things.includes("mother:teapot") && w.things.includes("father:bread"));
    assert.ok(w.decor.includes("eid-door") && w.decor.includes("door:blue"));
    assert.ok(w.boyNear < 40, `${w.boyNear}`);
    assert.equal(w.umbrella, 0);
    assert.equal(w.text, "", "no letters of any script");
    await nextScene(p);
  }, { cfg: { ...cfg(MORNING), ...LONG }, timeout: 180000 });

  h.test("dawn: sleeves far too long, turned up twice; the girl spins", async (p) => {
    await install(p);
    await seen(p, "poses", "girl:spin0");
    const w = await W(p);
    assert.deepEqual(w.sheets.filter((s) => s.startsWith("boy:")), ["boy:Long", "boy:Half", "boy:"]);
    assert.ok(w.poses.includes("father:knR"));
    assert.ok(!w.decor.some((d) => d.startsWith("hanger")), "the door is bare");
    await nextScene(p);
  }, { cfg: cfg(DAWN), timeout: 180000 });

  h.test("small hours: two new things on the door, the boy at a sleeve", async (p) => {
    await install(p);
    await seen(p, "poses", "boy:held");
    const w = await W(p);
    assert.ok(w.decor.includes("hanger:shirt") && w.decor.includes("hanger:dress"));
    assert.deepEqual(w.actors, ["boy"]);
    assert.equal(await p.evaluate(() => T.decor("eid-room")[0].querySelector("[data-lamp]").dataset.lamp), "low");
    await nextScene(p);
  }, { cfg: cfg(SMALL), timeout: 180000 });

  h.test("afternoon: a visit, then the fair: the dog led along, the hat down to his nose", async (p) => {
    await install(p);
    await seen(p, "things", "boy:hat:nose", 150000);
    const w = await W(p);
    assert.ok(w.things.includes("girl:dog") && w.things.includes("girl:fist"), "her hand on its tail");
    assert.ok(w.actors.includes("balloon-man"));
    assert.ok(w.poses.includes("boy:ears"));
    await nextScene(p);
  }, { cfg: { ...cfg(NOON), ...LONG }, timeout: 180000 });

  h.test("night: the boy asleep, his father with the half cookie", async (p) => {
    await install(p);
    await seen(p, "things", "father:cookie");
    const w = await W(p);
    assert.ok(w.poses.includes("boy:sleep") && w.things.includes("boy:cookie"));
    await seen(p, "things", "father:lipSugar");
    await nextScene(p);
  }, { cfg: cfg(NIGHT), timeout: 180000 });

  h.test("dusk in rain: clear capes, no umbrella", async (p) => {
    await install(p);
    await seen(p, "poses", "boy:hug");
    const w = await W(p);
    for (const who of ["girl", "boy", "mother", "father"]) assert.ok(w.looks.includes(`${who}:cape`), who);
    assert.equal(w.umbrella, 0);
    await nextScene(p);
  }, { cfg: cfg({ ...DUSK, condition: "rainy" }), timeout: 180000 });

  h.test("storm in the afternoon: at the door, the father holds the boy's hand, no balloon man", async (p) => {
    await install(p);
    await seen(p, "poses", "father:handF");
    await seen(p, "poses", "boy:hug");
    const w = await W(p);
    assert.ok(!w.actors.includes("balloon-man"));
    await nextScene(p);
  }, { cfg: cfg({ ...NOON, condition: "lightning-rainy" }), timeout: 180000 });

  h.test("snow at -4: nothing of it on the people indoors; coats, mittens and breath at the door", async (p) => {
    await install(p);
    await seen(p, "poses", "boy:sitBoth");
    const inside = await W(p);
    assert.deepEqual(inside.looks.filter((l) => /:(coat|mitt|snow|cape|wind.)$/.test(l)), []);
    assert.equal(inside.breath, 0);
    await seen(p, "poses", "boy:hug");
    const w = await W(p);
    for (const who of ["girl", "boy", "mother", "father"]) for (const l of ["coat", "mitt", "snow"]) assert.ok(w.looks.includes(`${who}:${l}`), `${who} ${l}`);
    assert.ok(w.breath > 0);
    await nextScene(p);
  }, { cfg: { ...cfg({ ...MORNING, condition: "snowy", temperature: -4 }), ...LONG }, timeout: 180000 });

  h.test("strong wind: still indoors; at the door hems and the paper stars to one side", async (p) => {
    await install(p);
    await seen(p, "things", "boy:piece");
    assert.equal((await W(p)).stars, "");
    await seen(p, "poses", "boy:hug");
    const w = await W(p);
    assert.ok(w.looks.includes("mother:windF") || w.looks.includes("mother:windB"));
    assert.match(w.stars, /translateX/);
    await nextScene(p);
  }, { cfg: { ...cfg({ ...MORNING, condition: "windy" }), ...LONG }, timeout: 180000 });

  h.test("on a phone with no wide card: the family along the bottom with a plate", async (p) => {
    await install(p);
    await seen(p, "looks", "mother:cookies");
    const w = await W(p);
    assert.deepEqual(w.actors.sort(), ["boy", "father", "girl", "mother"]);
    assert.deepEqual(w.decor, []);
    await nextScene(p);
  }, { viewport: PHONE, cfg: cfg(MORNING), mode: "window", query: { cols: 4, stack: "0" }, timeout: 180000 });

  h.test("a scene stopped halfway leaves nothing and no error", async (p) => {
    await install(p);
    await seen(p, "things", "father:bread");
    await p.evaluate(() => T.scrollBy(300));
    await until(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), null, 10000);
  }, { cfg: cfg(MORNING) });
});

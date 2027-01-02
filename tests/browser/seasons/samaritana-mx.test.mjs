// La Samaritana on the mock dashboard: one test for each review link.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "samaritana-mx";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-03-05", temperature: 22, condition: "sunny", phase: "afternoon", rising: false, ...wx } });
const view = { mode: "window", viewport: { width: 1280, height: 900 }, timeout: 260000 };
// Every 100 ms, what is on screen.
const install = (p) => p.evaluate(() => {
  window.__rec = [];
  window.sfTest.SHOW.MINUTE = 900000; // one window, so that a third scene comes
  // how far the washed tumbler is from the middle of the bucket, px
  const dipOf = (d, seen) => {
    const a = seen.find((e) => e.dataset.sfActor === "traveller"), b = d.querySelector('[data-sm="pail"]');
    if (!a || !b) return null;
    const r = a.getBoundingClientRect(), q = b.getBoundingClientRect();
    return Math.abs(r.left + r.width / 2 - 16 - (q.left + q.width / 2));
  };
  setInterval(() => {
    const root = document.querySelector("#skyfolk-show");
    const d = document.querySelector('[data-sf-decor="sam-stall"]');
    if (!root || !d) return;
    const q = (s) => [...d.querySelectorAll(`[data-sm="${s}"]`)];
    const frame = (a) => { const img = a.querySelector("img.st"); return Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth); };
    const frame2 = (a) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(a.querySelector("img")).transform).m41 / a.offsetWidth);
    const seen = [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
    __rec.push({
      act: Object.fromEntries(seen.map((a) => [a.dataset.sfActor, frame(a)])),
      n: seen.length, seq: (d.querySelector("[data-seq]") || { dataset: {} }).dataset.seq || "0:",
      sv: Object.fromEntries(q("server").map((e) => [e.dataset.k, e.dataset.pose])),
      pots: q("pot").map((e) => `${e.dataset.c}:${e.dataset.level}:${e.dataset.tip}`),
      arch: q("arch").length, flags: q("flags").map((e) => e.dataset.f)[0], well: q("well").length, cup: q("cup").length, cat: q("cat").length, catf: q("cat").map((e) => e.dataset.f)[0], wall: q("wall").length, guy: q("guy").length, feet: q("server").map((e) => e.dataset.y).join(), bundle: q("bundle").length,
      door: q("door").length, sheet: q("sheet").length, shade: q("shade").length, half: q("tub").map((e) => e.dataset.half)[0], shelf: q("shelf").map((e) => e.dataset.off)[0],
      table: q("table").length, strung: q("flags").map((e) => +e.dataset.w)[0], cord: q("cord").map((e) => e.dataset.tied).join(""), lids: q("lid").length, pail: q("pail").length,
      dip: dipOf(d, seen), cloth: q("table").map((e) => e.dataset.cloth)[0], broom: q("broom").length,
      jug: q("jug").length, finger: q("finger").length, petal: q("petal").length, blooms: q("blooms").map((e) => e.dataset.n)[0], fl: q("arch").map((a) => frame2(a)), breath: root.querySelectorAll('[data-sm="breath"]').length,
      atWell: q("well").some((w) => { const r = w.getBoundingClientRect(); return [...q("server"), ...seen].some((e) => { const b = e.getBoundingClientRect(), x = b.left + b.width / 2; return b.bottom > r.top && b.top < r.bottom && x > r.left && x < r.right; }); }),
      umbrella: root.querySelectorAll('[data-look="umbrella"]').length,
    });
  }, 100);
});
const seenAll = async (p, fn, arg, ms = 90000) => { await until(p, fn, arg, ms); };
const has = (p, src, ms) => until(p, (s) => { const f = new Function("s", `return ${s}`); return __rec.some((r) => f(r)); }, src, ms || 90000);
const play = (name, wx, steps, o = {}) => h.test(name, async (p) => {
  await install(p);
  for (const s of steps) await has(p, s);
  // and the next scene starts
  await until(p, (n) => __rec.some((r) => +r.seq.split(":")[0] >= n), o.next || 1, 120000);
  assert.equal(await p.evaluate(() => __rec.some((r) => r.atWell)), false, "somebody at the well");
  if (wx.phase !== "dawn") assert.equal(await p.evaluate(() => __rec.every((r) => /^[0,]*$/.test(r.feet))), true, "feet off the ground");
}, { ...view, cfg: cfg(wx), ...o });

describe("La Samaritana on the dashboard", () => {
  play("beats 3 to 5: the ladle, the toddler's water, the pocket waved off, the tumbler washed", {}, [
    "s.sv.g === 'pour-red' && s.act.traveller === 10 && s.pots.length === 5 && s.well === 1 && s.arch === 2",
    "s.act.traveller === 8 && (s.sv.t === 'wave1' || s.sv.t === 'wave2')",
    "s.act.traveller === 16 && s.shelf === '1' && s.dip <= 4", "s.act.traveller === 10 && s.shelf === '0' && s.sv.t",
    "s.act.toddler === 5 && s.sv.g === 'jugpour' && s.jug === 0", "s.act.toddler !== undefined && s.jug === 1 && s.sv.g === 'idle'",
  ]);
  play("morning: a bucket into a pot, ice chipped, a finger in the pink", { phase: "morning", rising: true }, [
    "s.sv.t === 'carry0' && s.pail === 0", "s.sv.t && s.sv.t.startsWith('bucket') && s.pots.some((x) => x.endsWith(':5:0'))", "s.sv.b === 'chip'", "s.sv.b === 'finger' && s.finger === 1", "s.sv.b === 'mouth'",
  ]);
  play("morning, the second sequence: the sweeper's mug, his broom at the wall", { phase: "morning", rising: true }, ["s.broom === 1 && s.act.sweeper === 6"], { next: 2 });
  play("dawn: the arch bent and the cut paper turned round", { phase: "dawn", rising: true }, ["s.blooms === '3' && s.arch === 2", "s.fl[0] === 4", "s.blooms === '0' && s.fl.join() === '7,7'", "s.flags === '1' && s.strung < 0.35 && s.sv.b === 'string'", "s.flags === '1' && s.strung > 0.4 && s.strung < 0.8", "s.flags === '1' && s.strung === 1", "s.flags === '4' && s.cloth === '0'", "s.flags === '0'", "+s.cloth > 0 && +s.cloth < 1", "s.cloth === '1'"]);
  play("the queue in turn: a letter read, the dog patted", {}, ["s.act.postman === 12 && s.act.dog !== undefined", "Object.values(s.act).includes(18)"], { next: 2 });
  play("dusk: the white pot empty and shown, the cloth untied, a dog at its bowl", { phase: "dusk" }, ["s.pots.includes('white:5:1') && s.act.dog !== undefined", "s.sv.b === 'pot' && !s.pots.some((x) => x.startsWith('white'))", "+s.cloth > 0 && +s.cloth < 1", "s.cloth === '0'"]);
  play("night: bare table, well, a cup and a cat that blinks", { phase: "night", condition: "clear-night" }, ["s.table === 1 && s.well === 1 && s.cup === 1 && s.cat === 1 && s.pots.length === 0 && s.arch === 0 && s.wall === 1", "s.catf === '2'"]);
  play("small hours: the fronds tied along the wall, a cat", { phase: "night", condition: "clear-night", rising: true }, ["s.bundle === 1 && s.cat === 1 && s.table === 0"]);
  play("hot: a wall's shade, half a block, a longer queue", { temperature: 29 }, ["s.shade === 1 && s.half === '1' && s.n >= 7"], { viewport: { width: 400, height: 844 }, query: { cols: "1" } });
  play("rain: a sheet and umbrellas", { condition: "rainy" }, ["s.sheet === 1 && s.guy === 2 && s.umbrella >= 1"]);
  play("wind: petals in the pots, fished out with the ladle", { condition: "windy" }, ["s.petal === 3", "Object.values(s.sv).includes('fish')", "s.petal === 0", "s.cord === '0' && s.sv.t === 'cord'", "s.cord === '1'"]);
  play("rain in the morning: the pots are filled without their plates, and the one the finger goes into is open", { phase: "morning", rising: true, condition: "rainy" }, ["s.sv.t && s.sv.t.startsWith('bucket') && s.lids === 0", "s.finger === 1 && s.lids === 4"]);
  play("frost: breath", { temperature: -3 }, ["s.breath > 1 && s.act.toddler !== undefined"]);
  play("storm: the doorway", { condition: "lightning-rainy" }, ["s.door === 1 && s.act.traveller !== undefined"]);
  h.test("no wide card: the girl with the jug and the boy with the tray", async (p) => {
    await until(p, () => ["girl", "boy", "traveller"].every((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)), null, 60000);
    // everybody is given red from her jug, the old woman too
    await until(p, () => [...document.querySelectorAll('#skyfolk-show [data-sf-actor="old"] img.st')].some((i) => i.src === window.sfTest.season("samaritana-mx").internals.sprites().old_red_.url), null, 60000);
  }, { ...view, viewport: { width: 390, height: 780 }, query: { cols: "4", stack: "0" }, cfg: cfg({}) });
});

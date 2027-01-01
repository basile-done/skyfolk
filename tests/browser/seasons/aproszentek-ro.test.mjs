// Aprószentek on the mock dashboard: the round with its one light touch and the
// ribbon, the count, the switch by the door at dusk and at night, the plaiting
// at dawn, snow, rain, storm and the walk along the bottom of the screen.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "aproszentek-ro";
const ON = { ...only(ID), shows: { cultures: ["romania"], holidays: { [ID]: true } } };
const cfg = (wx) => ({ ...ON, seasonal_preview: `${ID}:day:0`, preview: { date: "2027-12-28", temperature: 2, ...wx } });
const MORNING = { condition: "sunny", phase: "morning", rising: true }, AFTERNOON = { condition: "sunny", phase: "afternoon" };

// Watches every frame from now on. __log: one entry each time who is there or
// what they do changes: { t, figures: [[who, wear, pose, top, left]] }.
const install = (p) => p.evaluate((id) => {
  const I = sfTest.season(id).internals, S = I.sprites();
  const frameOf = (img) => Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / img.parentElement.offsetWidth) + 0;
  const sheetOf = (img) => Object.keys(I.ART).find((k) => S[k].url === img.getAttribute("src"));
  window.__poses = () => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => a.dataset.sfActor !== "cat" && +getComputedStyle(a).opacity > 0.5).map((a) => {
    const imgs = [...a.querySelectorAll("img")], body = imgs.find((i) => /^(boy|small|g10|g16|gran|man)_/.test(sheetOf(i) || ""));
    const [who, wear] = sheetOf(body).split("_"), t = I.POSES[who].at, f = frameOf(body);
    const pose = Object.keys(t).filter((k) => t[k] <= f).sort((x, y) => t[y] - t[x])[0];
    const sw = imgs.find((i) => /^sw\d_/.test(sheetOf(i) || ""));
    const r = a.getBoundingClientRect();
    return { who, wear, pose, ribbons: sw ? +sheetOf(sw)[2] : null, sameFrame: sw ? frameOf(sw) === f : true, top: r.top, left: r.left, mid: r.left + r.width / 2 };
  });
  window.__log = [];
  let last = "";
  const tick = () => {
    const figures = __poses(), key = figures.map((q) => [q.who, q.pose, q.ribbons].join()).join(";");
    if (key !== last) { last = key; __log.push({ t: performance.now(), figures, umbrella: !!document.querySelector('#skyfolk-show [data-look="umbrella"]') }); }
    requestAnimationFrame(tick);
  };
  tick();
  window.__on = (who, ...poses) => __poses().some((q) => q.who === who && (!poses.length || poses.includes(q.pose)));
  window.__stood = () => T.decor("aproszentek-shed").some((box) => [...box.querySelectorAll("img")].some((i) => i.getAttribute("src") === S.stood.url));
  window.__ribbons = () => { const b = __poses().find((q) => q.who === "boy"); return b ? b.ribbons : null; };
}, ID);
const wait = (p, f, ms = 90000) => until(p, f, null, ms);
const log = (p) => p.evaluate(() => __log);
const play = (name, wx, body, extra = {}) => h.test(name, async (p) => { await install(p); await body(p); }, { mode: "window", cfg: cfg(wx), timeout: 200000, ...extra });

// Each time `who` starts one of `poses`.
const starts = (entries, who, poses) => {
  const out = [];
  let was = false;
  for (const e of entries) {
    const f = e.figures.find((q) => q.who === who), is = !!f && poses.includes(f.pose);
    if (is && !was) out.push(e);
    was = is;
  }
  return out;
};
const TOUCHES = ["touch10", "touch16", "touchgran"].flatMap((k) => [k, k + "_n"]);
// The switch's rule, over everything watched: it is drawn in step with the boy
// (so every pixel of it is where the unit tests hold it), the touch comes after
// her smile, nod and turned shoulder, rests half a second, and nobody flinches.
function rules(entries) {
  for (const e of entries) {
    for (const f of e.figures) assert.ok(f.sameFrame, `the switch out of step with ${f.who} ${f.pose}`);
    assert.equal(e.umbrella, false);
  }
  const touched = starts(entries, "boy", TOUCHES);
  assert.ok(touched.length >= 1, "a touch was seen");
  for (const t of touched) {
    const i = entries.indexOf(t), girl = t.figures.find((q) => /^(g10|g16|gran)$/.test(q.who)), boy = t.figures.find((q) => q.who === "boy");
    assert.ok(girl, "the girl is there");
    assert.ok(girl.pose === "turn" || girl.pose === "armOut", `she turns her shoulder: ${girl.pose}`);
    const before = entries.slice(0, i).map((e) => e.figures.find((q) => q.who === girl.who)?.pose);
    assert.ok(before.includes("smile") && before.includes("nod"), "she smiled and nodded first");
    const after = entries.slice(i).find((e) => e.figures.find((q) => q.who === "boy")?.pose !== boy.pose);
    assert.ok(after.t - t.t >= 500, `it rests ${Math.round(after.t - t.t)} ms`);
    // feet still: neither of them moves while it comes down and rests
    const was = entries[i - 1].figures;
    for (const who of ["boy", girl.who]) assert.ok(Math.abs(was.find((q) => q.who === who).mid - t.figures.find((q) => q.who === who).mid) <= 1, who + " stands still");
  }
  return touched;
}

describe("Aprószentek", () => {
  play("morning: knock, caps off, rhyme, one touch, a ribbon on a bare switch, bread for both", MORNING, async (p) => {
    await wait(p, () => __on("small", "knock", "knock2"));
    assert.equal(await p.evaluate(() => __ribbons()), 0);
    await wait(p, () => __on("boy", "capLift", "capLift_n") && __on("small", "capLift"));
    await wait(p, () => __on("boy", "say_n") && __on("small", "say_n", "say"));
    await wait(p, () => __on("boy", "tie", "tie_n") && __on("g10", "tie", "tie2"));
    await wait(p, () => __ribbons() === 1);
    await wait(p, () => __on("boy", "bread") && __on("small", "bread"));
    await wait(p, () => __on("boy", "breadWalk") && !__on("g10"));
    const entries = await log(p);
    assert.equal(rules(entries).length, 1);
    assert.equal(starts(entries, "g10", ["choose"]).length, 1);
    assert.equal(await p.evaluate(() => T.decor("aproszentek-door").length + T.decor("aproszentek-door1").length >= 1), true);
  });
  play("morning, the third door: the grandmother holds her arm out, then her finger on the small boy's head", MORNING, async (p) => {
    await wait(p, () => __on("gran", "armOut") && __on("boy", "touchgran", "touchgran_n"), 170000);
    await wait(p, () => __on("gran", "finger"), 40000);
    const entries = await log(p);
    assert.equal(rules(entries).length, 3, "one touch for each of them");
  }, { cfg: { ...cfg(MORNING), breaks: false } });
  play("afternoon: three ribbons on the first switch, then the small boy counts them", AFTERNOON, async (p) => {
    await wait(p, () => __on("boy"));
    assert.equal(await p.evaluate(() => __ribbons()), 3);
    await wait(p, () => __on("small", "count1", "count2", "count3") && __on("boy", "show", "show_n", "show2", "show2_n"), 150000);
    const e = await log(p), counting = e.filter((x) => x.figures.some((q) => q.who === "small" && /^count/.test(q.pose)));
    // the count is no touching matter: well apart
    for (const x of counting) {
      const b = x.figures.find((q) => q.who === "boy"), s = x.figures.find((q) => q.who === "small");
      if (b) assert.ok(Math.abs(b.mid - s.mid) >= 38, `${Math.abs(b.mid - s.mid)} px`);
      if (b) assert.ok(/^(show|low)/.test(b.pose) || /^(walk|carry)/.test(b.pose), `the switch is hung or carried beside the small one: ${b.pose}`);
    }
  });
  play("dusk: the switch stands by the door and the old man lifts a ribbon", { condition: "partlycloudy", phase: "dusk" }, async (p) => {
    await wait(p, () => __on("man", "lift") && __stood() && !__on("boy", "carry"));
    assert.equal(await p.evaluate(() => __ribbons()), null, "no longer in his hand");
  });
  play("dawn: the old man plaits and the bigger boy watches", { condition: "sunny", phase: "dawn", rising: true }, async (p) => {
    await wait(p, () => __on("man", "a1", "b1") && __on("boy", "sit"));
    assert.equal(await p.evaluate(() => __ribbons()), null);
    await wait(p, () => __on("man", "a3"));
  });
  play("night: the switch by the door, a cat at the lowest ribbon", { condition: "clear-night", phase: "night" }, async (p) => {
    await wait(p, () => document.querySelector('#skyfolk-show [data-sf-actor="cat"]') && T.decor("aproszentek-shed").length > 0);
    assert.equal(await p.evaluate(() => __poses().length), 0, "nobody about");
  });
  play("snow: boot prints, snow on shoulders, caps still taken off", { condition: "snowy", temperature: -3, phase: "morning", rising: true }, async (p) => {
    await wait(p, () => __on("boy") && T.decor("aproszentek-prints").length > 0);
    await wait(p, () => __on("boy", "capLift", "capLift_n"));
    assert.equal(await p.evaluate(() => __poses().every((q) => q.wear === "s" || /^(g10|g16|gran)$/.test(q.who))), true);
  });
  play("rain: hoods up, no cap taken off, no umbrella, the ribbon tied", { condition: "rainy", temperature: 4, phase: "morning", rising: true }, async (p) => {
    await wait(p, () => __on("boy", "tie", "tie_n") && __on("g10", "tie", "tie2"));
    const e = await log(p);
    rules(e);
    assert.equal(starts(e, "boy", ["capLift", "capLift_n"]).length, 0);
    assert.equal(e.every((x) => x.figures.every((q) => q.wear === (/^(boy|small)$/.test(q.who) ? "h" : "c"))), true);
  });
  play("storm: the switch low in both hands on the way and in the rhyme, then the same slow touch", { condition: "lightning-rainy", temperature: 4, phase: "morning", rising: true }, async (p) => {
    await wait(p, () => __on("boy", "lowWalk"));
    await wait(p, () => __on("boy", "lowSay"));
    await wait(p, () => __on("boy", "tie", "tie_n") && __on("g10", "tie", "tie2"));
    rules(await log(p));
  });
  play("no wide card: the walk along the bottom, one touch, one ribbon", MORNING, async (p) => {
    await wait(p, () => __on("g16") && __on("boy") && __on("small"));
    await wait(p, () => __on("g16", "tie", "tie2"));
    await wait(p, () => __ribbons() === 1);
    assert.equal(rules(await log(p)).length, 1);
    assert.equal(await p.evaluate(() => ["aproszentek-door", "aproszentek-door1", "aproszentek-door2", "aproszentek-shed"].reduce((n, id) => n + T.decor(id).length, 0)), 0);
  }, { viewport: PHONE, query: { cols: 4, stack: "0" } });
});

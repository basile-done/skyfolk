// Jueves de Corpus on the mock dashboard: the stall of husk mules and the sale, the plaiting, the gift and the
// lapel, the setting up and packing, the window sill, each weather's change, a narrow card and no wide card.
// Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "jueves-de-corpus-mx";
const cfg = (wx) => ({ ...only(ID), seasonal_preview: `${ID}:day`, preview: { date: "2027-05-27", temperature: 21, condition: "sunny", phase: "morning", ...wx } });
const view = (more = {}) => ({ mode: "window", viewport: PHONE, timeout: 240000, ...more });
const Q = '#skyfolk-show [data-sf-actor="';
// what is on the screen now
const look = (p) => p.evaluate(() => {
  const root = document.querySelector("#skyfolk-show"), stall = document.querySelector('[data-sf-decor="jc-stall"]');
  const actor = (n) => root && root.querySelector(`[data-sf-actor="${n}"]`);
  const held = (n, k) => !!(actor(n) && actor(n).querySelector(`[data-look="${k}"]:not([data-sf-leaving])`));
  return {
    mules: stall ? [...stall.querySelectorAll("[data-mule]")].map((m) => m.dataset.size).sort().join("") : "",
    roof: stall && stall.querySelector('[data-jc="stall"]')?.dataset.roof,
    cloth: stall && stall.querySelector('[data-jc="stall"]')?.dataset.cloth,
    pose: Object.fromEntries(["stallholder", "girl", "grandfather", "young-man", "woman"].map((n) => [n, actor(n)?.dataset.pose || ""])),
    wear: Object.fromEntries(["stallholder", "girl", "grandfather"].map((n) => [n, actor(n)?.dataset.wear || ""])),
    coin: held("girl", "coin"), girlMule: held("girl", "mule"), holderMule: held("stallholder", "mule"), lapel: held("grandfather", "lapel"),
    tucked: /^(inside|hug|clutch)/.test(actor("girl")?.dataset.pose || ""), sheet: stall && stall.querySelector('[data-jc="sheet"]')?.dataset.f, half: held("stallholder", "half"), basket: /^bask/.test(actor("stallholder")?.dataset.pose || ""), tray: held("stallholder", "tray"),
    hat: held("grandfather", "hat"), text: (stall ? stall.textContent : "") + (root ? [...root.querySelectorAll("[data-sf-actor]")].map((a) => a.textContent).join("") : ""),
    umbrella: !!document.querySelector('[data-look="umbrella"]'),
  };
});
const wait = (p, fn, ms = 60000) => until(p, fn, null, ms);
const posed = (who, pose, ms) => (p) => until(p, ([who, pose]) => document.querySelector(`#skyfolk-show [data-sf-actor="${who}"]`)?.dataset.pose === pose, [who, pose], ms || 60000);
// the scene is over (she sits in the picture of the stall), then the next one has begun (she is an actor again)
const next = async (p) => {
  await wait(p, () => document.querySelector('[data-sf-decor="jc-stall"] [data-jc="seated"]') && !document.querySelector('#skyfolk-show [data-sf-actor="stallholder"]'), 90000);
  await wait(p, () => document.querySelector('#skyfolk-show [data-sf-actor="stallholder"]'), 60000);
};
const count = (s, c) => [...s].filter((x) => x === c).length;

describe(ID, () => {
  h.test("A1 A2 A3 A4 morning: the stall of mules, the smallest on her hand, the coin, the girl's eyes, an empty place", async (p) => {
    await posed("girl", "palm")(p);
    let s = await look(p);
    assert.equal(count(s.mules, "L"), 2);
    assert.equal(count(s.mules, "M"), 3);
    assert.equal(count(s.mules, "S"), 3); // one is on her hand
    assert.ok(s.holderMule && s.coin);
    assert.equal(s.text.trim(), "");
    assert.equal(s.umbrella, false);
    await posed("girl", "eyes")(p);
    s = await look(p);
    assert.ok(s.girlMule && !s.holderMule);
    assert.equal(s.mules.length, 8);
    assert.equal(count(s.mules, "S"), 3); // the empty place is on the top shelf
    await wait(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="girl"]'));
    // the second sequence: plaiting
    await wait(p, () => document.querySelector('#skyfolk-show [data-look="half"][data-stage="2"]'));
    s = await look(p);
    assert.ok(s.half);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-jc="basket"]')));
    // the third: the young man with a large one under his arm
    await posed("young-man", "armS", 90000)(p);
    s = await look(p);
    assert.equal(count(s.mules, "L"), 1);
    assert.ok(await p.evaluate((q) => !!document.querySelector(q + 'young-man"] [data-look="mule"]'), Q));
    await posed("woman", "laugh")(p);
  }, view({ cfg: cfg() }));

  h.test("A5 A6 A7 afternoon: the gift on the doorstep, the hat, then the two hand in hand past the stall", async (p) => {
    await p.evaluate(() => { window.sfTest.SHOW.MINUTE = 900000; }); // one long window, so that the fourth sequence comes
    await posed("girl", "tip")(p);
    assert.ok((await look(p)).girlMule);
    // the very same picture from her hand to his lapel, in the same place, and never two of it
    const mule = () => p.evaluate((q) => [...document.querySelectorAll(`${q}girl"] [data-look="mule"], ${q}grandfather"] [data-look="lapel"]`)].map((e) => { const r = e.getBoundingClientRect(); return [e.querySelector("img").src.length, Math.round(r.x), Math.round(r.y), r.width].join(); }), Q);
    await p.waitForTimeout(500);
    const inHand = await mule();
    await wait(p, () => document.querySelector('#skyfolk-show [data-look="lapel"]'));
    assert.equal(inHand.length, 1);
    assert.deepEqual(await mule(), inHand);
    await posed("grandfather", "tall")(p);
    let s = await look(p);
    assert.ok(s.lapel && !s.girlMule && !s.hat);
    assert.equal(s.mules.length, 7);
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-jc="doorstep"]')));
    await wait(p, () => /^hatF/.test(document.querySelector('#skyfolk-show [data-sf-actor="grandfather"]')?.dataset.pose || ""), 160000);
    s = await look(p);
    assert.ok(s.lapel && s.pose.girl);
    assert.ok(/^(plait|nod|smile)/.test(s.pose.stallholder), s.pose.stallholder);
    // never before the stallholder or her basket
    assert.ok(await p.evaluate((q) => {
      const r = (n) => document.querySelector(`${q}${n}"]`).getBoundingClientRect(), b = document.querySelector('[data-jc="basket"]').getBoundingClientRect();
      return r("girl").right - 18 <= b.left && r("grandfather").right < r("girl").right;
    }, Q));
    // they turn back, and do not come again
    await wait(p, () => !document.querySelector('#skyfolk-show [data-sf-actor="grandfather"]'));
    await next(p);
    await wait(p, () => document.querySelector('#skyfolk-show [data-sf-actor="young-man"]'));
  }, view({ cfg: cfg({ phase: "afternoon" }) }));

  h.test("A8 dawn: the cloth, then the mules out of the basket on to the shelves", async (p) => {
    await wait(p, () => document.querySelector('[data-jc="stall"]')?.dataset.cloth === "0");
    assert.equal((await look(p)).mules, "");
    await wait(p, () => document.querySelectorAll('[data-sf-decor="jc-stall"] [data-mule]').length === 4);
    assert.equal(await p.evaluate(() => !!document.querySelector('[data-jc="basket"]')), false); // at her hip
    await wait(p, () => document.querySelectorAll('[data-sf-decor="jc-stall"] [data-mule]').length === 9);
    await next(p);
    assert.equal((await look(p)).mules.length, 9); // all still there
  }, view({ cfg: cfg({ phase: "dawn" }) }));

  h.test("A9 dusk: back into the basket, the smallest left on the ledge; no girl, no grandfather", async (p) => {
    await wait(p, () => document.querySelector('[data-jc="ledge"]'));
    const s = await look(p);
    assert.equal(s.mules, "");
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-jc="basket"][data-full="1"]')));
    assert.equal(s.pose.girl + s.pose.grandfather, "");
    await next(p);
    assert.equal((await look(p)).mules, ""); // packed is packed
    assert.ok(await p.evaluate(() => !!document.querySelector('[data-jc="ledge"]')));
  }, view({ cfg: cfg({ phase: "dusk" }) }));

  h.test("A10 night: one small mule on the sill beside the cat, which moves over", async (p) => {
    await wait(p, () => document.querySelector('[data-jc="sill-mule"]'));
    await wait(p, () => +document.querySelector('[data-jc="cat"]')?.dataset.x < 12);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-jc="sill-mule"]').length), 1);
  }, view({ cfg: cfg({ phase: "night", condition: "clear-night" }) }));

  h.test("A11 rain: the roof sags, hoods up, the mule inside the jacket with its ears out", async (p) => {
    await posed("girl", "inside")(p);
    const s = await look(p);
    assert.equal(s.roof, "sag");
    await wait(p, () => document.querySelector('[data-jc="drip"]'));
    assert.equal(s.wear.girl, "w");
    assert.ok(s.tucked && !s.girlMule);
    assert.equal(s.umbrella, false);
  }, view({ cfg: cfg({ condition: "rainy" }) }));

  h.test("A12 storm: a sheet of plastic hangs before the mules and its corner is lifted", async (p) => {
    await wait(p, () => document.querySelector('[data-sf-decor="jc-stall"] [data-jc="sheet"]')?.dataset.f === "3");
    assert.ok((await look(p)).mules.length > 4);
    await wait(p, () => document.querySelector('#skyfolk-show [data-look="half"][data-stage="2"]')); // the plaiting, in the same storm
    assert.equal((await look(p)).sheet, "2");
  }, view({ cfg: cfg({ condition: "lightning-rainy" }) }));

  h.test("wind: the roof bellies and a fallen mule is stood up", async (p) => {
    await wait(p, () => document.querySelector("[data-mule][data-fallen]"));
    assert.equal((await look(p)).roof, "belly");
    await wait(p, () => !document.querySelector("[data-mule][data-fallen]"));
  }, view({ cfg: cfg({ condition: "windy" }) }));

  h.test("snow: white on the roof, scarves, gloves", async (p) => {
    await wait(p, () => document.querySelector('#skyfolk-show [data-sf-actor="stallholder"]')?.dataset.pose.startsWith("glove"));
    const s = await look(p);
    assert.equal(s.roof, "snow");
    assert.equal(s.wear.stallholder, "c");
  }, view({ cfg: cfg({ condition: "snowy", temperature: -3 }) }));

  h.test("heat: she fans herself with a husk", async (p) => {
    await wait(p, () => document.querySelector('#skyfolk-show [data-look="fan"]'));
  }, view({ cfg: cfg({ temperature: 31 }) }));

  h.test("A13 no mule moves by itself, no child has a crate or a basket, nobody is in costume", async (p) => {
    await posed("girl", "point")(p);
    const places = () => p.evaluate(() => [...document.querySelectorAll('[data-sf-decor="jc-stall"] [data-mule]')].map((m) => [m.dataset.mule, m.style.left, m.style.top, m.getAnimations().length].join()));
    const a = await places();
    await p.waitForTimeout(700);
    assert.deepEqual(await places(), a);
    assert.ok(a.length === 9 && a.every((m) => m.endsWith(",0")));
    assert.equal(await p.evaluate(() => document.querySelectorAll('#skyfolk-show [data-sf-actor="girl"] [data-look="basket"], #skyfolk-show [data-sf-actor="girl"] [data-look="tray"]').length), 0);
    assert.deepEqual(await p.evaluate(() => [...new Set([...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].map((a) => a.dataset.sfActor))].filter((n) => !["stallholder", "girl", "stall-front"].includes(n))), []);
  }, view({ cfg: cfg() }));

  h.test("behind the stall: she is drawn before its front, her work in her hands; between two scenes she and the stall stay", async (p) => {
    await wait(p, () => document.querySelector('#skyfolk-show [data-look="half"]'));
    assert.equal(await p.evaluate(() => {
      const [h, f] = ["stallholder", "stall-front"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`));
      return !!(h.compareDocumentPosition(f) & Node.DOCUMENT_POSITION_FOLLOWING);
    }), true);
    assert.ok(await p.evaluate(() => !!document.querySelector('#skyfolk-show [data-look="strands"]')));
    // from here to the second scene: never a moment without her or without the stall
    await p.evaluate(() => {
      window.jcGone = 0;
      const tick = () => {
        const s = document.querySelector('[data-sf-decor="jc-stall"]');
        if (!s || !(document.querySelector('#skyfolk-show [data-sf-actor="stallholder"]') || s.querySelector('[data-jc="seated"]'))) window.jcGone++;
        requestAnimationFrame(tick);
      };
      tick();
    });
    await wait(p, () => document.querySelector('[data-sf-decor="jc-stall"] [data-jc="seated"]'), 90000);
    await wait(p, () => document.querySelector('#skyfolk-show [data-look="half"][data-stage="1"]'), 60000);
    assert.equal(await p.evaluate(() => window.jcGone), 0);
  }, view({ cfg: cfg() }));

  h.test("she comes in at the card's end and walks from there; the crossing takes seconds on a wide card", async (p) => {
    await wait(p, () => document.querySelector('#skyfolk-show [data-sf-actor="girl"]'));
    const x = () => p.evaluate(() => document.querySelector('#skyfolk-show [data-sf-actor="girl"]').getBoundingClientRect().x);
    const first = await x();
    await posed("girl", "palm", 30000)(p);
    assert.ok((await x()) < first - 4, `${first} ${await x()}`); // in at the card's end, then towards her
  }, view({ cfg: cfg(), viewport: { width: 1280, height: 800 } }));

  h.test("a scene stopped halfway leaves nothing behind and no error; it plays again", async (p) => {
    await posed("girl", "point")(p);
    await p.evaluate(() => window.sfTest.SHOW.stop());
    await wait(p, () => !document.querySelector("#skyfolk-show [data-sf-actor]"), 10000);
    await p.waitForTimeout(2000);
    assert.equal(await p.evaluate(() => document.querySelectorAll("#skyfolk-show [data-sf-actor]").length), 0);
    await p.evaluate((id) => { window.wb.playSeasonal(`${id}:day`); }, ID); // not awaited: it resolves when the scene is over
    await wait(p, () => document.querySelector('#skyfolk-show [data-sf-actor="stallholder"]'));
  }, view({ cfg: cfg() }));

  h.test("A14 a 200 px card: one shelf, the stallholder and a girl with a coin", async (p) => {
    await posed("girl", "palm")(p);
    const s = await look(p);
    assert.ok(s.coin && s.mules.length >= 2 && s.mules.length <= 4, s.mules);
  }, view({ cfg: cfg(), viewport: { width: 440, height: 800 }, query: { cols: 2, stack: "0" } }));

  h.test("A15 no wide card: a tray from her neck and a girl who buys the smallest", async (p) => {
    await posed("girl", "palm")(p);
    assert.ok((await look(p)).tray);
    await posed("grandfather", "bend")(p); // she shows it to him, and walks on with it
    await wait(p, () => { const [g, gp] = ["girl", "grandfather"].map((n) => document.querySelector(`#skyfolk-show [data-sf-actor="${n}"]`)?.getBoundingClientRect().x); return g > gp + 20; });
    const s = await look(p);
    assert.ok(s.girlMule && !s.lapel);
    assert.equal(await p.evaluate(() => document.querySelectorAll('[data-sf-decor="jc-stall"]').length), 0);
  }, view({ cfg: cfg(), query: { cols: 4, stack: "0" } }));

  h.test("no wide card, afternoon: pinned on him once; the next to buy is a grown-up, then he passes with it on", async (p) => {
    await p.evaluate(() => { window.sfTest.SHOW.MINUTE = 900000; });
    await posed("girl", "tip")(p);
    await wait(p, () => document.querySelector('#skyfolk-show [data-sf-actor="grandfather"] [data-look="lapel"]'));
    await posed("woman", "palmS", 90000)(p);
    assert.equal((await look(p)).pose.grandfather, "");
    await posed("grandfather", "hatF0", 90000)(p);
    assert.ok((await look(p)).lapel);
  }, view({ cfg: cfg({ phase: "afternoon" }), query: { cols: 4, stack: "0" } }));
});

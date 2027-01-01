// Crăciun pe rit vechi on the mock dashboard: the children's carol and the
// gifts from hand to hand, the table laid and the supper, Christmas Day's
// table, the guest, the grown-ups' carol, the family home with the child
// asleep, snow, frost and rain, the walk on a narrow screen, and a scene
// stopped halfway. Scrolling, dialogs and teardown: the conformance suites.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "craciunul-batran-ro";
const ON = { ...only(ID), shows: { cultures: ["romania"], holidays: { [ID]: true } } };
const cfg = (part, wx) => ({ ...ON, seasonal_preview: `${ID}:${part}:0`, preview: { date: `2027-01-0${part === "lead" ? 6 : 7}`, temperature: 2, condition: "partlycloudy", ...wx } });
const DUSK = { phase: "dusk" }, MORNING = { phase: "morning", rising: true }, AFTERNOON = { phase: "afternoon" }, SMALL = { phase: "night", rising: true };

// __on(who, pose…): such a figure is on screen; __far(a, b): their distance;
// __room(): the room's table and who stands at it.
const install = (p) => p.evaluate(() => {
  const figs = () => [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5);
  const mid = (e) => { const r = e.getBoundingClientRect(); return r.left + r.width / 2; };
  window.__figs = () => figs().map((a) => ({ who: a.dataset.cb, pose: a.dataset.pose, bag: a.dataset.bag, x: mid(a) }));
  window.__on = (who, ...poses) => __figs().some((f) => f.who === who && poses.includes(f.pose));
  window.__far = (a, b) => { const f = __figs(), x = f.find((v) => v.who === a), y = f.find((v) => v.who === b); return x && y ? Math.abs(x.x - y.x) : null; };
  window.__room = () => {
    const box = T.decor("batran-room")[0];
    if (!box) return null;
    const table = box.querySelector(".cb-table"), at = {};
    for (const who of ["gran", "ma", "pa", "child"]) at[who] = box.querySelector(`.cb-${who}`)?.dataset.pose;
    return { ...table.dataset, ...at, cloth_: table.dataset.cloth, air: !!box.querySelector(".cb-cloth") && +getComputedStyle(box.querySelector(".cb-cloth")).opacity > 0.5 };
  };
});
const wait = (p, f, ms = 90000) => until(p, f, null, ms);
const opts = (part, wx, extra = {}) => ({ mode: "window", cfg: cfg(part, wx), timeout: 200000, ...extra });
const play = (name, part, wx, body, extra) => h.test(name, async (p) => { await install(p); await body(p); }, opts(part, wx, extra));

describe("Crăciun pe rit vechi", () => {
  play("eve, dusk: three children, notes, the host at the gate, each gift from hand to hand and into the bag", "lead", DUSK, async (p) => {
    await wait(p, () => __figs().filter((f) => ["eldest", "middle", "small"].includes(f.who)).length === 3);
    assert.equal(await p.evaluate(() => T.decor("batran-gate")[0].querySelector(".cb-gate") !== null), true);
    await wait(p, () => T.decor("batran-gate")[0].querySelector('.cb-house[data-door="1"]') && __on("woman", "hostWalk"));
    await wait(p, () => __on("woman", "fold"));
    await wait(p, () => __on("small", "apple") && __on("woman", "giveA", "giveA0"));
    const gap = await p.evaluate(() => __far("small", "woman"));
    assert.ok(gap <= 30, `the hands meet: ${gap} px apart`);
    await wait(p, () => __on("middle", "loafIn"));
    await wait(p, () => __on("eldest", "cupNuts", "cupSome", "cup"));
    await wait(p, () => __on("eldest", "bagIn", "bagNuts", "picked"));
  });

  play("eve, morning: hay on the bare table, the cloth through the air, four dishes", "lead", MORNING, async (p) => {
    await wait(p, () => __room()?.air);
    assert.equal(await p.evaluate(() => +__room().dishes || 0), 0);
    await wait(p, () => __room()?.cloth === "1" && __room()?.dishes === "4");
    assert.equal(await p.evaluate(() => __room().hay), "1");
    assert.notEqual(await p.evaluate(() => __room().roast), "1");
  });

  play("eve, night: the carol, then the supper behind twelve dishes and no roast", "lead", { phase: "night" }, async (p) => {
    await wait(p, () => __room()?.dishes === "12", 150000);
    await wait(p, () => T.decor("batran-room")[0]?.querySelector(".cb-finger"), 60000);
    await wait(p, () => T.decor("batran-room")[0]?.querySelector(".cb-outside .cb-passers"), 60000); // carollers outside the pane
    assert.notEqual(await p.evaluate(() => __room().roast), "1");
  }, { timeout: 220000 });

  play("day, morning: the roast on the table, the father carving, the child's plate held up", "day", MORNING, async (p) => {
    await wait(p, () => __room()?.roast === "1" && ["carve", "carve2"].includes(__room().pa));
    await wait(p, () => __room()?.child === "askUp");
  });

  play("day, dusk: two men and a woman sing, the old man cap in hand, three children watch", "day", DUSK, async (p) => {
    await wait(p, () => __on("oldman", "capHeld"));
    const who = await p.evaluate(() => __figs().map((f) => f.who));
    for (const w of ["man1", "man2", "lady", "eldest", "middle", "small"]) assert.ok(who.includes(w), w);
    await wait(p, () => __on("oldman", "adultGive", "adultGive0"));
  }, { viewport: PHONE }); // (a card wide enough for the watching children)

  play("day, small hours: the family comes in walking, the child asleep on a shoulder", "day", SMALL, async (p) => {
    await wait(p, () => __on("pa", "carry", "carryStand"));
    assert.ok(await p.evaluate(() => __figs().some((f) => f.who === "ma")));
  });

  play("snow: small footprints by the gates", "lead", { phase: "dusk", condition: "snowy", temperature: -3 }, async (p) => {
    await wait(p, () => T.decor("batran-prints").some((b) => new Set([...b.querySelectorAll(".cb-print")].map((e) => e.style.top)).size === 3));
    // only over the card: none hangs past the box, which is as wide as the card
    assert.ok(await p.evaluate(() => T.decor("batran-prints").every((b) => { const r = b.getBoundingClientRect(); return [...b.querySelectorAll(".cb-print")].every((e) => { const q = e.getBoundingClientRect(); return q.left >= r.left - 2 && q.right <= r.right + 2; }); })), "a print beyond the card");
  });

  play("frost: the host rubs the smallest's mittens", "lead", { phase: "dusk", temperature: -12 }, async (p) => {
    await wait(p, () => __on("woman", "rub", "rub2") && __on("small", "rubbed"));
  });

  play("a phone with no wide card: the children walk, sing and are given the apple", "lead", DUSK, async (p) => {
    await wait(p, () => __on("small", "apple") && __on("woman", "giveA", "giveA0"));
    assert.equal(await p.evaluate(() => T.decor("batran-gate").length + T.decor("batran-room").length), 0);
  }, { viewport: PHONE, query: { cols: 4, stack: "0" } });

  play("stopped halfway by a change of weather: no error from anything left running", "lead", DUSK, async (p) => {
    await wait(p, () => __on("small", "apple"));
    await p.evaluate(() => { window.__old = [...document.querySelectorAll("#skyfolk-show [data-sf-actor]")]; wb.setPreview({ condition: "rainy", phase: "dusk", temperature: 3 }); });
    await wait(p, () => __old.every((a) => !a.isConnected), 30000);
    await p.waitForTimeout(3000);
  });
});

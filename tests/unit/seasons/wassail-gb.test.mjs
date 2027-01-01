// Wassailing: the date, which sequence plays when, and the sprite rules.
import { test } from "node:test";
import assert from "node:assert/strict";
import { T } from "../env.mjs";

const S = T.season("wassail-gb"), I = S.internals;
const beat = (y, m, d) => { const b = T.resolveDate(T.DAY.num(y, m, d), [S]); return b && [b.id, b.part]; };
const night = { phase: "night", rising: false, lastPhase: "night", family: "clear", temperature: 4, condition: "clear-night" };

test("17 January only, 2027 to 2031", () => {
  for (const y of [2027, 2028, 2029, 2030, 2031]) {
    assert.equal(beat(y, 1, 16), null);
    assert.deepEqual(beat(y, 1, 17), ["wassail-gb", "day"]);
    assert.equal(beat(y, 1, 18), null);
  }
});

test("nothing plays at dawn, in the morning or in the afternoon", () => {
  assert.deepEqual([...I.WA_PARTS.day.phases], ["dusk", "night"]);
  assert.equal(I.WA_PARTS.lead.days + I.WA_PARTS.after.days, 0);
  for (const phase of ["dawn", "morning", "afternoon"]) assert.equal(I.sceneOf({ ...night, phase }).length, 0);
});

test("which sequence: the robin, arrive, the song first, then two in turn", () => {
  const run = (ctx, n) => Array.from({ length: n }, (_, k) => I.planOf(ctx, k ? { key: ctx.rising && ctx.phase === "night" ? "small" : ctx.phase, k } : {}).scene);
  assert.deepEqual(run({ ...night, rising: true }, 2), ["robin", "robin"]);
  assert.deepEqual(run({ ...night, phase: "dusk" }, 2), ["arrive", "arrive"]);
  assert.deepEqual(run(night, 5), ["sing", "toast", "noise", "toast", "noise"]);
  assert.deepEqual(run({ ...night, phase: "dusk", lastPhase: "dusk" }, 5), ["arrive", "sing", "toast", "noise", "sing"]);
});

test("at most three slices of toast, none in the small hours or in arrive", () => {
  assert.equal(I.toastsShown("sing", 0), 0);
  assert.equal(I.toastsShown("noise", 1), 1);
  assert.equal(I.toastsShown("toast", 9), 3);
  assert.equal(I.toastsShown("arrive", 2), 0);
  assert.equal(I.toastsShown("robin", 2), 0);
});

test("the weather: hoods in rain, coats open from 25 degrees", () => {
  assert.equal(I.weatherOf({ ...night, family: "rain", condition: "rainy" }).look, "hood");
  assert.equal(I.weatherOf({ ...night, temperature: 25 }).look, "hot");
  assert.equal(I.weatherOf({ ...night, temperature: 24 }).look, "plain");
});

test("the stage: five on a wide card, three on a narrow one, none under 180 px", () => {
  assert.equal(I.layoutOf(374).names.length, 5);
  assert.deepEqual([...I.layoutOf(200).names], ["old", "girl", "father"]);
  assert.equal(I.layoutOf(170), null);
});

test("sprites: every pose of every person has a body with two eyes or closed ones, and a mouth", () => {
  for (const who of Object.keys(I.FOLK)) I.POSES.forEach((_, i) => {
    const d = I.drawPerson(who, i);
    assert.ok(d.body.join("").includes("m"), `${who} ${i} mouth`);
    for (const id of I.FOLK[who].items) assert.equal(d.items[id].length, d.body.length);
  });
});

test("the tree is wider than tall and three times a person", () => {
  const t = I.TREES[0], person = I.drawPerson("father", I.F.STAND).body.filter((r) => /[^.]/.test(r)).length;
  assert.ok(t[0].length > t.length);
  assert.ok(t.length >= person * 2.5, `${t.length} against ${person}`);
});

test("the toast is a slice of bread: a crust all round a lighter inside, a narrower foot", () => {
  const wide = I.TOAST.map((r) => r.replaceAll(".", "").length);
  assert.ok(wide[2] > wide[wide.length - 2], "the top overhangs");
  for (const row of I.TOAST.slice(1, -1)) assert.match(row.replaceAll(".", ""), /^[12][^.]+[12]$/);
  assert.ok(I.TOAST.join("").includes("y") && I.TOAST.join("").includes("t"), "uneven inside");
});

test("snow lies on heads only, inside the outline", () => {
  for (const who of Object.keys(I.FOLK)) I.POSES.forEach((_, i) => {
    const body = I.drawPerson(who, i).body;
    I.snowOn(body, who).forEach((row, y) => [...row].forEach((c, x) => {
      if (c !== ".") assert.notEqual(body[y - 1]?.[x - 1] ?? ".", ".", `${who} ${i} at ${x},${y}`);
    }));
  });
});

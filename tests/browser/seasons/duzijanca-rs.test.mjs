// Dužijanca on the mock dashboard: one test per review link.
import { describe } from "node:test";
import assert from "node:assert/strict";
import { harness, PHONE } from "../lib/browser.mjs";
import { until, only } from "../lib/helpers.mjs";

const h = harness();
const ID = "duzijanca-rs";
const DATES = { "lead:0": "2027-08-13", "lead:1": "2027-08-14", day: "2027-08-15" };
const cfg = (part, wx = {}) => ({ ...only(ID), seasonal_preview: `${ID}:${part}`, preview: { date: DATES[part], temperature: 21, condition: "sunny", phase: "morning", rising: true, ...wx } });
const view = { mode: "window", viewport: PHONE, timeout: 150000 };
const DAY = (wx) => cfg("day", wx);
const dusk = { phase: "dusk", rising: false, condition: "partlycloudy" };
const night = { phase: "night", rising: false, condition: "clear-night" };
const aft = { phase: "afternoon", rising: false };
// What is on the stage: every figure with its pose and what it carries.
const now = () => {
  const root = document.querySelector("#skyfolk-show");
  if (!root) return [];
  return [...root.querySelectorAll("[data-sf-actor]")].filter((a) => +getComputedStyle(a).opacity > 0.5).map((a) => {
    const r = a.getBoundingClientRect(), img = a.querySelector("img.st");
    return {
      n: a.dataset.sfActor, pose: a.dataset.pose || "", f: Math.round(-new DOMMatrixReadOnly(getComputedStyle(img).transform).m41 / a.offsetWidth),
      x: r.left + r.width / 2, y: r.bottom, worn: [...a.querySelectorAll("[data-look]")].filter((e) => !e.dataset.sfLeaving).map((e) => e.dataset.look),
    };
  });
};
const see = (p, ok, ms = 60000) => until(p, `(() => { const s = (${now})(); const all = (n) => s.filter((a) => a.n === n), one = (n) => all(n)[0]; return !!(${ok}); })()`, null, ms);
const scene = async (p, ok, ms) => { await see(p, ok, ms); assert.ok(!(await p.evaluate(() => document.querySelector('#skyfolk-show [data-look="umbrella"]'))), "no umbrella"); };

describe("Dužijanca", () => {
  h.test("1 loaf: the couple hold it out high behind the table, the boy beside it", (p) => scene(p, "one('du-loaf') && one('du-table') && one('bride')?.pose === 'fr' && one('bandas')?.pose === 'fl' && one('boy')?.pose === 'st' && one('du-loaf').y < one('du-table').y - 20"), { ...view, cfg: DAY(dusk) });
  h.test("2 late: the grey horse's nose in the boy's hair, the loaf whole", (p) => scene(p, "one('du-horse') && one('du-loaf') && one('boy')?.pose === 'lean' && Math.abs(one('du-horse').x + 30 - one('boy').x) < 16", 120000), { ...view, cfg: DAY(dusk) });
  h.test("3 kolo: led by the bandašica, the boy off the ground", (p) => scene(p, "one('bride') && one('boy')?.pose.endsWith('j') && one('boy').y < one('bride').y - 8"), { ...view, cfg: DAY(night) });
  h.test("4 home: the carriage with its lamps, the boy asleep", (p) => scene(p, "one('du-carriage') && one('du-horse') && one('boy')?.pose === 'rsleep'", 120000), { ...view, cfg: DAY(night) });
  h.test("5 pins: a man bent, the boy pinning", (p) => scene(p, "one('gm')?.pose === 'bow' && one('boy')?.pose.startsWith('pin') && one('boy').worn.includes('o')"), { ...view, cfg: DAY(aft) });
  h.test("6 procession: the grey horse stands with the untidy ornament", (p) => scene(p, "one('du-horse')?.pose === 'orn' && one('du-horse').f === 5", 150000), { ...view, cfg: DAY(aft) });
  h.test("7 hat at 28 degrees: the wreath round the crown, no capes", (p) => scene(p, "one('bride')?.pose.match(/pin1|rb/) && one('bandas')?.worn.includes('hat') && one('du-neat')"), { ...view, cfg: DAY({ temperature: 28 }) });
  h.test("8 brush: the ornament on the bridle, the horse reaches", (p) => scene(p, "one('du-horse')?.pose === 'orn' && one('du-horse').f === 11"), { ...view, cfg: DAY({ phase: "dawn" }) });
  h.test("9 stable: the horse asleep, no ornament", (p) => scene(p, "one('du-horse')?.f === 7 && one('du-horse').pose !== 'orn' && !one('du-wild')"), { ...view, cfg: DAY(night.phase && { ...night, rising: true }) });
  h.test("10 straw: two neat ornaments and the untidy one", (p) => scene(p, "all('du-neat').length === 2 && s.some((a) => a.worn.includes('wild'))"), { ...view, cfg: cfg("lead:0") });
  h.test("11 pumpkin: down at the boy's knees", (p) => scene(p, "one('boy')?.pose.startsWith('pk') && one('boy').worn.includes('pk')"), { ...view, cfg: cfg("lead:0", dusk) });
  h.test("12 bake: the steaming loaf, a chin at the table", (p) => scene(p, "one('du-loaf') && one('boy')?.pose === 'chin'"), { ...view, cfg: cfg("lead:1") });
  h.test("13 guard: two arms round the loaf, the sparrow", (p) => scene(p, "one('du-ringArm') && one('du-sparrow') && one('boy')?.pose === 'kneel'"), { ...view, cfg: cfg("lead:1", aft) });
  h.test("14 plait: the wreath down over the boy's ears", (p) => scene(p, "one('boy')?.pose === 'look' && one('boy').worn.includes('wr')"), { ...view, cfg: cfg("lead:1", dusk) });
  h.test("15 watch: the loaf in its cloth, a lamp, the boy asleep", (p) => scene(p, "one('du-wrap') && all('du-lamp').length === 1 && one('boy')?.pose === 'sleep'"), { ...view, cfg: cfg("lead:1", night) });
  h.test("16 stooks: a hare between them", (p) => scene(p, "all('du-stook').length === 3 && one('du-hare')"), { ...view, cfg: cfg("lead:0", { ...night, rising: true }) });
  h.test("17 loaf in rain: uncovered under the shelter, the cloth over the boy's arm", (p) => scene(p, "one('du-shelter') && one('du-loaf') && !one('du-cover') && one('boy')?.worn.includes('cloth') && one('bride')?.pose === 'fr'"), { ...view, cfg: DAY({ ...dusk, condition: "rainy", temperature: 17 }) });
  h.test("18 snow, no wide card: the boy with the cloth, the couple with the loaf behind him", (p) => scene(p, "one('boy')?.worn.includes('cloth') && one('du-loaf') && one('bride') && one('boy').x > one('bandas').x"), { ...view, cfg: DAY({ ...dusk, condition: "snowy", temperature: -2 }), query: { cols: "4", stack: "0" } });
});

// The main test build is written again only when what it reads changed
// (dev/build.mjs, ensureMainTestBuild; tools/shoot.mjs and
// tools/readme-shots.mjs use it). A stand-in build in a temporary folder
// (a few files made from a tiny src/), so nothing here builds the card or
// touches tests/.build/.
import { test, describe } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { ensureMainTestBuild, writeMainTestBuild, mainTestInputs, writeFiles, INPUTS_FILE, LOCAL_IMPORT, ROOT, SRC, SELFTEST } from "../../dev/build.mjs";

// A temporary src/ and build folder, and a stand-in build of that src/.
function rig() {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "sf-main-build-")), src = path.join(tmp, "src"), dir = path.join(tmp, "build");
  fs.mkdirSync(path.join(src, "seasons"), { recursive: true });
  fs.writeFileSync(path.join(src, "core.js"), "const A = 1;\n");
  fs.writeFileSync(path.join(src, "seasons", "a.js"), "// a: one\n");
  const inputs = () => fs.readdirSync(src, { recursive: true }).map((f) => path.join(src, f)).filter((f) => fs.statSync(f).isFile());
  const files = () => [
    { name: "skyfolk.js", text: `// core\n${fs.readFileSync(path.join(src, "core.js"), "utf8")}`, channel: "release" },
    ...fs.readdirSync(path.join(src, "seasons")).map((f) => ({ name: `skyfolk-show-${f}`, text: fs.readFileSync(path.join(src, "seasons", f), "utf8") })),
  ];
  let puts = 0;
  const put = (d) => { puts++; const fl = files(); writeFiles(d, fl); return fl; };
  const o = { dir, inputs, put };
  const ensure = () => ensureMainTestBuild(o).built;
  const current = () => { for (const f of files()) assert.equal(fs.readFileSync(path.join(dir, f.name), "utf8"), f.text, `${f.name} is of the current src/`); };
  return { tmp, src, dir, o, ensure, current, puts: () => puts, files, done: () => fs.rmSync(tmp, { recursive: true, force: true }) };
}

describe("the main test build, reused while its inputs are unchanged", () => {
  test("the first call builds, the next reuses; a change in src/ builds again", (t) => {
    const r = rig();
    t.after(r.done);
    assert.equal(r.ensure(), true, "nothing built yet");
    assert.ok(fs.existsSync(path.join(r.dir, INPUTS_FILE)), "the stamp is written");
    assert.equal(r.ensure(), false, "nothing changed");
    assert.equal(r.puts(), 1);
    fs.appendFileSync(path.join(r.src, "core.js"), "// a comment\n");
    assert.equal(r.ensure(), true, "a file of src/ changed");
    r.current();
    fs.writeFileSync(path.join(r.src, "seasons", "b.js"), "// b: two\n");
    assert.equal(r.ensure(), true, "a file added to src/");
    r.current();
    assert.equal(r.ensure(), false);
    assert.equal(ensureMainTestBuild(r.o).main, path.join(r.dir, "skyfolk.js"));
  });

  test("a built file edited, removed or left over builds again", (t) => {
    const r = rig();
    t.after(r.done);
    r.ensure();
    fs.appendFileSync(path.join(r.dir, "skyfolk.js"), "// by hand\n");
    assert.equal(r.ensure(), true, "an output edited by hand");
    r.current();
    fs.rmSync(path.join(r.dir, "skyfolk-show-a.js"));
    assert.equal(r.ensure(), true, "an output removed");
    fs.writeFileSync(path.join(r.dir, "skyfolk-show-old.js"), "// left over\n");
    assert.equal(r.ensure(), true, "a show file the build does not write");
    assert.ok(!fs.existsSync(path.join(r.dir, "skyfolk-show-old.js")), "removed by the build");
    fs.writeFileSync(path.join(r.dir, "notes.txt"), "not a built file\n");
    fs.writeFileSync(path.join(r.dir, "skyfolk-dev-show-x.js"), "// the dev build's\n");
    assert.equal(r.ensure(), false, "files that are not the release's own do not count");
    fs.writeFileSync(path.join(r.dir, INPUTS_FILE), "{ not json");
    assert.equal(r.ensure(), true, "a broken stamp");
    fs.rmSync(path.join(r.dir, INPUTS_FILE));
    assert.equal(r.ensure(), true, "no stamp");
  });

  test("another writer of the folder never leaves a stamp that lies", (t) => {
    const r = rig(), core = path.join(r.src, "core.js"), was = fs.readFileSync(core, "utf8");
    t.after(r.done);
    r.ensure();
    // writeMainTestBuild (writeTestBuilds, in the unit and browser runs) of an edited src/, then the edit undone
    fs.writeFileSync(core, "const A = 2;\n");
    writeMainTestBuild(r.o);
    fs.writeFileSync(core, was);
    assert.equal(r.ensure(), true, "built from the edit: built again");
    r.current();
    // a writer without a stamp (node dev/build.mjs --out …), then the edit undone
    fs.writeFileSync(core, "const A = 3;\n");
    writeFiles(r.dir, r.files());
    fs.writeFileSync(core, was);
    assert.equal(r.ensure(), true, "the files differ from the stamp's");
    r.current();
    assert.equal(r.ensure(), false);
  });

  test("src/ edited during the build: no stamp, so the next call builds", (t) => {
    const r = rig(), core = path.join(r.src, "core.js");
    t.after(r.done);
    const put = r.o.put;
    writeMainTestBuild({ ...r.o, put: (d) => { const fl = put(d); fs.appendFileSync(core, "// meanwhile\n"); return fl; } });
    assert.ok(!fs.existsSync(path.join(r.dir, INPUTS_FILE)));
    assert.equal(r.ensure(), true);
    r.current();
  });

  test("the inputs: every file of src/, the self-test, package.json, the build code and what it imports", () => {
    const got = new Set(mainTestInputs()), want = [];
    const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) if (e.isDirectory()) walk(path.join(d, e.name)); else want.push(path.join(d, e.name)); };
    walk(SRC);
    want.push(SELFTEST, path.join(ROOT, "package.json"), path.join(ROOT, "dev", "build.mjs"), path.join(ROOT, "dev", "builder-digest.mjs"));
    for (const f of want) assert.ok(got.has(f), `${path.relative(ROOT, f)} is an input`);
    // every relative path written anywhere in the build code is an input
    const code = [...got].filter((f) => f.endsWith(".mjs"));
    for (const f of code) for (const m of fs.readFileSync(f, "utf8").matchAll(/["'](\.{1,2}\/[^"']+)["']/g)) assert.ok(got.has(path.resolve(path.dirname(f), m[1])), `${m[1]}, named in ${path.relative(ROOT, f)}`);
  });

  test("every form of a local import is found", () => {
    const text = 'import a from "./a.mjs";\nimport {\n  b,\n} from \'./b.mjs\';\nexport { c } from "../c.mjs";\nimport "./d.mjs";\nconst e = await import("./e.mjs");\nimport fs from "node:fs";\n';
    assert.deepEqual([...text.matchAll(LOCAL_IMPORT)].map((m) => m[1] || m[2] || m[3]), ["./a.mjs", "./b.mjs", "../c.mjs", "./d.mjs", "./e.mjs"]);
  });

  test("an edit made and undone while the build runs leaves no stamp", (t) => {
    const r = rig();
    t.after(r.done);
    const file = path.join(r.src, "core.js"), text = fs.readFileSync(file, "utf8");
    const put = (d) => { fs.writeFileSync(file, "const A = 2;\n"); const fl = r.files(); writeFiles(d, fl); fs.writeFileSync(file, text); fs.utimesSync(file, new Date(), new Date(Date.now() + 5000)); return fl; };
    writeMainTestBuild({ ...r.o, put });
    assert.ok(!fs.existsSync(path.join(r.dir, INPUTS_FILE)), "no stamp over files of the edited text");
    assert.equal(r.ensure(), true);
    r.current();
  });

  test("a stamp without the core, or naming a folder, is not trusted", (t) => {
    const r = rig();
    t.after(r.done);
    r.ensure();
    const stamp = path.join(r.dir, INPUTS_FILE), s = JSON.parse(fs.readFileSync(stamp, "utf8"));
    delete s.files["skyfolk.js"];
    fs.writeFileSync(stamp, JSON.stringify(s));
    assert.equal(r.ensure(), true, "no core in the stamp");
    const s2 = JSON.parse(fs.readFileSync(stamp, "utf8"));
    fs.mkdirSync(path.join(r.dir, "sub"));
    s2.files.sub = "x";
    fs.writeFileSync(stamp, JSON.stringify(s2));
    assert.equal(r.ensure(), true, "a folder in the stamp");
  });
});
